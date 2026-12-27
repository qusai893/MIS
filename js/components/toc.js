(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var backdropEl = null;
  var observer = null;
  var lastDrawerOpen = false;
  var currentLectureId = "";

  function isMobile() {
    return Boolean(root.matchMedia && root.matchMedia("(max-width: 1024px)").matches);
  }

  function iconSvg(kind) {
    var paths = {
      check: "M5 12l5 5L20 7",
      collapse: "M9 6l6 6-6 6",
      expand: "M15 6l-6 6 6 6"
    };
    return app.svgEl("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2.2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, app.svgEl("path", { d: paths[kind] || paths.check }));
  }

  function removeBackdrop() {
    if (backdropEl && backdropEl.parentNode) {
      backdropEl.parentNode.removeChild(backdropEl);
    }
    backdropEl = null;
  }

  function ensureBackdrop() {
    if (backdropEl) return;
    backdropEl = app.el("div", {
      className: "toc-backdrop",
      onClick: function () { app.core.store.setState({ tocDrawerOpen: false }); }
    });
    if (root.document && root.document.body) {
      root.document.body.appendChild(backdropEl);
    }
  }

  function destroyObserver() {
    if (observer && typeof observer.disconnect === "function") {
      observer.disconnect();
    }
    observer = null;
  }

  function setActive(sectionId) {
    var host = root.document && root.document.getElementById("app-toc");
    if (!host || !sectionId) return;
    var buttons = host.querySelectorAll ? host.querySelectorAll(".toc-link") : [];
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var match = btn.dataset && btn.dataset.sectionId === sectionId;
      btn.classList.toggle("is-active", Boolean(match));
      if (match) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    }
  }

  function setupScrollSpy(lecture) {
    destroyObserver();
    if (!lecture || typeof root.IntersectionObserver !== "function") return;
    var main = root.document && root.document.getElementById("app-main");
    if (!main || typeof main.querySelectorAll !== "function") return;
    var nodes = main.querySelectorAll("[data-section-id]");
    if (!nodes.length) return;

    var visible = new Map();
    observer = new root.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target && entry.target.dataset ? entry.target.dataset.sectionId : "";
        if (!id) return;
        if (entry.isIntersecting) visible.set(id, entry.boundingClientRect.top);
        else visible.delete(id);
      });
      if (!visible.size) return;
      var bestId = "";
      var bestDist = Infinity;
      visible.forEach(function (top, id) {
        var dist = Math.abs(top - 96);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      });
      if (bestId) setActive(bestId);
    }, { rootMargin: "-16% 0px -60% 0px", threshold: [0, 0.2, 0.5] });

    for (var i = 0; i < nodes.length; i++) {
      observer.observe(nodes[i]);
    }
  }

  function applyCollapsedClasses(host, collapsed) {
    var main = root.document && root.document.getElementById("app-main");
    var isCollapsed = Boolean(collapsed) && !isMobile();
    host.classList.toggle("is-collapsed", isCollapsed);
    if (main) main.classList.toggle("is-toc-collapsed", isCollapsed);
  }

  function applyDrawerState(host, isOpen, manageFocus) {
    var mobile = isMobile();
    host.classList.toggle("is-drawer-open", Boolean(isOpen));
    if (mobile && !isOpen) host.setAttribute("aria-hidden", "true");
    else host.removeAttribute("aria-hidden");

    if (isOpen) ensureBackdrop();
    else removeBackdrop();

    if (manageFocus && mobile) {
      if (isOpen && !lastDrawerOpen) {
        var closeBtn = host.querySelector && host.querySelector(".toc-close-btn");
        if (closeBtn && closeBtn.focus) root.setTimeout(function () { closeBtn.focus(); }, 20);
      } else if (!isOpen && lastDrawerOpen) {
        var trigger = root.document.querySelector && root.document.querySelector("[data-testid='mobile-toc-btn']");
        if (trigger && trigger.focus) trigger.focus();
      }
    }
    lastDrawerOpen = Boolean(isOpen);
  }

  function syncProgress(lecture) {
    var host = root.document && root.document.getElementById("app-toc");
    if (!host || !lecture) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();
    var sections = lecture.sections || [];
    var doneCount = sections.filter(function (s) { return Boolean(state.progress[s.id]); }).length;
    var pct = sections.length ? Math.round((doneCount / sections.length) * 100) : 0;

    var bar = host.querySelector && host.querySelector(".toc-progress-bar");
    var fill = host.querySelector && host.querySelector(".toc-progress-fill");
    var pctBadge = host.querySelector && host.querySelector(".toc-pct");
    if (bar) bar.setAttribute("aria-valuenow", String(pct));
    if (fill) fill.style.width = pct + "%";
    if (pctBadge) pctBadge.textContent = pct + "%";

    sections.forEach(function (sec) {
      var btn = host.querySelector && host.querySelector("[data-testid='toc-" + sec.id + "']");
      if (!btn) return;
      var reviewed = Boolean(state.progress[sec.id]);
      var badge = btn.querySelector ? btn.querySelector(".toc-check-badge") : null;
      if (reviewed && !badge) {
        btn.appendChild(app.el("span", {
          className: "badge badge-success toc-check-badge",
          "aria-label": st.toc.reviewed
        }, iconSvg("check")));
      } else if (!reviewed && badge && badge.parentNode) {
        badge.parentNode.removeChild(badge);
      }
    });
  }

  function syncCollapsed(lecture) {
    var host = root.document && root.document.getElementById("app-toc");
    if (!host || !lecture) return;
    var st = app.data.STRINGS.toc;
    var collapsed = Boolean(app.core.store.getState().tocCollapsed);
    applyCollapsedClasses(host, collapsed);
    var toggleBtn = host.querySelector && host.querySelector(".toc-collapse-btn");
    if (toggleBtn) {
      var label = collapsed ? st.expand : st.collapse;
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
      toggleBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
      app.clearNode(toggleBtn);
      toggleBtn.appendChild(iconSvg(collapsed ? "expand" : "collapse"));
    }
  }

  function syncDrawer(lecture) {
    var host = root.document && root.document.getElementById("app-toc");
    if (!host) return;
    if (!lecture) {
      applyDrawerState(host, false, false);
      return;
    }
    applyDrawerState(host, Boolean(app.core.store.getState().tocDrawerOpen), true);
  }

  function renderToc(lecture) {
    var host = root.document && root.document.getElementById("app-toc");
    if (!host) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();

    if (!lecture || state.view === "exams") {
      destroyObserver();
      currentLectureId = "";
      host.hidden = true;
      host.classList.remove("is-collapsed");
      applyDrawerState(host, false, false);
      app.clearNode(host);
      var main = root.document.getElementById("app-main");
      if (main) main.classList.remove("is-toc-collapsed");
      return;
    }

    host.hidden = false;
    host.setAttribute("aria-label", st.toc.title);

    var sections = lecture.sections || [];
    var doneCount = sections.filter(function (s) { return Boolean(state.progress[s.id]); }).length;
    var pct = sections.length ? Math.round((doneCount / sections.length) * 100) : 0;
    var activeId = state.section || (sections[0] ? sections[0].id : "");
    var collapsed = Boolean(state.tocCollapsed);
    var collapseLabel = collapsed ? st.toc.expand : st.toc.collapse;

    app.clearNode(host);
    host.appendChild(app.el("div", { className: "toc-header" }, [
      app.el("h2", { className: "toc-title" }, st.toc.title),
      app.el("div", { className: "toc-head-actions" }, [
        app.el("span", { className: "badge badge-accent toc-pct" }, pct + "%"),
        app.el("button", {
          type: "button",
          className: "btn btn-sm btn-ghost btn-icon toc-collapse-btn",
          dataset: { testid: "toc-collapse-btn" },
          "aria-label": collapseLabel,
          "aria-expanded": collapsed ? "false" : "true",
          title: collapseLabel,
          onClick: function () { app.core.store.setState({ tocCollapsed: !app.core.store.getState().tocCollapsed }); }
        }, iconSvg(collapsed ? "expand" : "collapse")),
        app.el("button", {
          type: "button",
          className: "btn btn-sm btn-ghost toc-close-btn",
          onClick: function () { app.core.store.setState({ tocDrawerOpen: false }); }
        }, st.nav.close)
      ])
    ]));

    host.appendChild(app.el("div", {
      className: "toc-progress-bar",
      role: "progressbar",
      "aria-label": st.toc.progress,
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": String(pct)
    }, app.el("div", { className: "toc-progress-fill", style: "width:" + pct + "%" })));

    host.appendChild(app.el("ul", { className: "toc-list" }, sections.map(function (sec) {
      var reviewed = Boolean(state.progress[sec.id]);
      var active = sec.id === activeId;
      return app.el("li", null, app.el("button", {
        type: "button",
        className: "toc-link" + (active ? " is-active" : ""),
        dataset: { testid: "toc-" + sec.id, sectionId: sec.id },
        "aria-current": active ? "true" : null,
        onClick: function () {
          app.core.store.setState({ tocDrawerOpen: false });
          app.core.router.navigate(lecture.id, sec.id);
        }
      }, [
        app.el("span", null, sec.title),
        reviewed ? app.el("span", {
          className: "badge badge-success toc-check-badge",
          "aria-label": st.toc.reviewed
        }, iconSvg("check")) : null
      ]));
    })));

    applyCollapsedClasses(host, collapsed);
    applyDrawerState(host, Boolean(state.tocDrawerOpen), false);
    if (currentLectureId !== lecture.id) {
      currentLectureId = lecture.id;
    }
    setupScrollSpy(lecture);
  }

  app.components.toc = {
    render: renderToc,
    syncProgress: syncProgress,
    syncCollapsed: syncCollapsed,
    syncDrawer: syncDrawer,
    setActive: setActive,
    destroyObserver: destroyObserver,
    closeDrawer: removeBackdrop
  };
})(typeof window !== "undefined" ? window : globalThis);
