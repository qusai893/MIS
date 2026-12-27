(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  function navIcon(kind) {
    var paths = {
      search: "M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z",
      moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
      sun: "M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
      menu: "M4 6h16M4 12h16M4 18h16"
    };
    return app.svgEl("svg", {
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, app.svgEl("path", { d: paths[kind] || paths.menu }));
  }

  function hydrateChrome() {
    var st = app.data.STRINGS;
    root.document.title = st.app.title;
    var skip = root.document.getElementById("skip-link");
    if (skip) skip.textContent = st.app.skipLink;

    var footer = root.document.getElementById("app-footer");
    if (footer) {
      app.clearNode(footer);
      footer.appendChild(app.el("div", { className: "footer-inner" }, [
        app.el("span", null, st.app.footerNote),
        app.el("span", null, st.shortcuts.hint)
      ]));
    }
  }

  function renderStorageBanner() {
    var banner = root.document.getElementById("storage-banner");
    if (!banner) return;
    var state = app.core.store.getState();
    banner.hidden = state.storagePersistent;
    banner.textContent = state.storagePersistent ? "" : app.data.STRINGS.app.storageFallback;
  }

  function renderHeader() {
    var host = root.document.getElementById("app-header");
    if (!host) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();
    var navItems = [
      { id: "lecture-1", label: st.nav.lecture1 },
      { id: "lecture-2", label: st.nav.lecture2 },
      { id: "lecture-3", label: st.nav.lecture3 },
      { id: "exams", label: st.nav.exams }
    ];

    var isLecture = state.view !== "exams";
    var isDark = state.theme === "dark";

    app.clearNode(host);
    host.appendChild(app.el("div", { className: "header-inner" }, [
      app.el("button", {
        type: "button",
        className: "brand-btn",
        "aria-label": st.app.title,
        onClick: function () { app.core.router.navigate("lecture-1", ""); }
      }, [
        app.el("span", { className: "brand-mark" }, st.app.brandShort),
        app.el("span", { className: "brand-text" }, st.app.title)
      ]),
      app.el("nav", { className: "main-nav", "aria-label": st.nav.label }, navItems.map(function (item) {
        var active = state.view === item.id;
        return app.el("button", {
          type: "button",
          className: "nav-tab",
          dataset: { testid: "nav-" + item.id },
          "aria-current": active ? "page" : null,
          onClick: function () {
            app.core.store.setState({ tocDrawerOpen: false });
            app.core.router.navigate(item.id, "");
          }
        }, item.label);
      })),
      app.el("div", { className: "header-actions" }, [
        isLecture ? app.el("button", {
          type: "button",
          className: "btn btn-icon mobile-toc-btn",
          "aria-label": st.nav.menu,
          "aria-expanded": state.tocDrawerOpen ? "true" : "false",
          "aria-controls": "app-toc",
          dataset: { testid: "mobile-toc-btn" },
          onClick: function () { app.core.store.setState({ tocDrawerOpen: !state.tocDrawerOpen }); }
        }, navIcon("menu")) : null,
        app.el("button", {
          type: "button",
          className: "btn",
          "aria-label": st.nav.search,
          dataset: { testid: "open-search-btn" },
          onClick: function () { app.core.store.setState({ searchOpen: true }); }
        }, [navIcon("search"), app.el("span", { className: "action-label" }, st.nav.search)]),
        app.el("button", {
          type: "button",
          className: "btn",
          "aria-label": isDark ? st.nav.themeLight : st.nav.themeDark,
          "aria-pressed": isDark ? "true" : "false",
          dataset: { testid: "theme-toggle-btn" },
          onClick: function () { app.core.store.toggleTheme(); }
        }, [navIcon(isDark ? "sun" : "moon"), app.el("span", { className: "action-label" }, isDark ? st.nav.themeLight : st.nav.themeDark)])
      ])
    ]));

    renderStorageBanner();
  }

  app.components.header = {
    hydrateChrome: hydrateChrome,
    render: renderHeader
  };
})(typeof window !== "undefined" ? window : globalThis);
