(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var cleanups = [];
  var renderedLectureId = "";

  function registerCleanup(fn) {
    if (typeof fn === "function") cleanups.push(fn);
  }

  function cleanup() {
    while (cleanups.length) {
      var fn = cleanups.pop();
      try { fn(); } catch (ignore) { /* noop */ }
    }
    renderedLectureId = "";
  }

  function renderSectionCard(sec, lecId, idx, total, sections, state) {
    var st = app.data.STRINGS.toc;
    var blocksApi = app.components.blocks;
    var reviewed = Boolean(state.progress[sec.id]);
    var prevSec = idx > 0 ? sections[idx - 1] : null;
    var nextSec = idx < total - 1 ? sections[idx + 1] : null;

    var blockNodes = (sec.blocks || []).map(function (blk, bIdx) {
      return blocksApi.renderBlock(blk, sec.id + "-" + bIdx);
    });

    var markBtn = app.el("button", {
      type: "button",
      className: "btn btn-sm " + (reviewed ? "btn-primary" : ""),
      dataset: { testid: "review-btn-" + sec.id },
      "aria-pressed": reviewed ? "true" : "false",
      onClick: function () {
        app.core.store.markReviewed(sec.id, !app.core.store.isReviewed(sec.id));
      }
    }, reviewed ? st.unmarkReviewed : st.markReviewed);

    var footerNav = app.el("div", { className: "topic-footer-nav" }, [
      prevSec ? app.el("button", {
        type: "button",
        className: "btn btn-sm",
        title: prevSec.title,
        "aria-label": st.prevTopic + ": " + prevSec.title,
        onClick: function () { app.core.router.navigate(lecId, prevSec.id); }
      }, st.prevTopic) : app.el("span"),
      nextSec ? app.el("button", {
        type: "button",
        className: "btn btn-sm btn-primary",
        title: nextSec.title,
        "aria-label": st.nextTopic + ": " + nextSec.title,
        onClick: function () { app.core.router.navigate(lecId, nextSec.id); }
      }, st.nextTopic) : app.el("button", {
        type: "button",
        className: "btn btn-sm btn-primary",
        onClick: function () { app.core.router.navigate("exams", "", { lecture: lecId }); }
      }, st.goExam)
    ]);

    return app.el("section", {
      id: "section-" + sec.id,
      className: "topic-section",
      dataset: { sectionId: sec.id }
    }, [
      app.el("div", { className: "topic-head" }, [
        app.el("div", null, [
          app.el("h2", null, sec.title),
          sec.pageRef ? app.el("span", { className: "badge" }, sec.pageRef) : null
        ]),
        markBtn
      ]),
      blockNodes,
      footerNav
    ]);
  }

  function scrollToSection(targetSectionId) {
    var prefersReduced = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var behavior = prefersReduced ? "auto" : "smooth";
    if (targetSectionId) {
      var el = root.document.getElementById("section-" + targetSectionId);
      if (el && el.scrollIntoView) {
        el.scrollIntoView({ behavior: behavior, block: "start" });
        return;
      }
    }
    if (root.scrollTo) root.scrollTo({ top: 0, behavior: behavior });
  }

  function syncProgress(progress, lecture) {
    if (!lecture) return;
    var st = app.data.STRINGS.toc;
    var sections = lecture.sections || [];
    var done = 0;
    sections.forEach(function (sec) {
      var reviewed = Boolean(progress && progress[sec.id]);
      if (reviewed) done += 1;
      var btn = root.document.querySelector && root.document.querySelector("[data-testid='review-btn-" + sec.id + "']");
      if (!btn) return;
      btn.setAttribute("aria-pressed", reviewed ? "true" : "false");
      btn.textContent = reviewed ? st.unmarkReviewed : st.markReviewed;
      btn.classList.toggle("btn-primary", reviewed);
    });
    var heroBadge = root.document.querySelector && root.document.querySelector("[data-testid='hero-progress-badge']");
    if (heroBadge) heroBadge.textContent = st.progress + ": " + done + "/" + sections.length;
  }

  function renderLecture(host, lecture, targetSectionId, shouldScroll) {
    if (!host || !lecture) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();
    var sections = lecture.sections || [];
    var done = sections.filter(function (s) { return Boolean(state.progress[s.id]); }).length;

    cleanup();
    app.clearNode(host);
    host.classList.remove("is-wide");
    host.classList.toggle("is-toc-collapsed", Boolean(state.tocCollapsed) && !(root.matchMedia && root.matchMedia("(max-width: 1024px)").matches));

    var wrapper = app.el("div", { className: "view-enter" }, [
      app.el("header", { className: "lecture-hero" }, [
        app.el("h1", null, lecture.title),
        app.el("p", null, lecture.subtitle),
        app.el("div", { className: "lecture-meta" }, [
          app.el("span", { className: "badge badge-accent" }, lecture.sourceLabel),
          app.el("span", {
            className: "badge badge-success",
            dataset: { testid: "hero-progress-badge" }
          }, st.toc.progress + ": " + done + "/" + sections.length),
          app.el("button", {
            type: "button",
            className: "btn btn-sm btn-primary",
            onClick: function () { app.core.router.navigate("exams", "", { lecture: lecture.id }); }
          }, st.toc.goExam)
        ])
      ]),
      sections.map(function (sec, idx) {
        return renderSectionCard(sec, lecture.id, idx, sections.length, sections, state);
      })
    ]);

    host.appendChild(wrapper);
    renderedLectureId = lecture.id;

    if (shouldScroll) scrollToSection(targetSectionId);
  }

  app.components.lectureView = {
    render: renderLecture,
    syncProgress: syncProgress,
    scrollToSection: scrollToSection,
    registerCleanup: registerCleanup,
    cleanup: cleanup,
    getRenderedLectureId: function () { return renderedLectureId; }
  };
})(typeof window !== "undefined" ? window : globalThis);
