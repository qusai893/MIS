(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  var lastRenderedView = "";
  var lastRenderedSection = "";

  function renderError(host, message) {
    var st = app.data.STRINGS.app;
    if (app.components.lectureView && app.components.lectureView.cleanup) {
      app.components.lectureView.cleanup();
    }
    app.clearNode(host);
    host.appendChild(app.el("div", { className: "callout callout--danger" }, [
      app.el("div", { className: "callout-title" }, st.errorTitle),
      app.el("p", null, message || st.errorBody),
      app.el("button", {
        type: "button",
        className: "btn btn-sm btn-primary",
        onClick: function () { renderMain(true); }
      }, st.errorRetry)
    ]));
  }

  function renderMain(forceScroll) {
    var main = root.document.getElementById("app-main");
    if (!main) return;
    var state = app.core.store.getState();

    try {
      if (state.view === "exams") {
        app.components.lectureView.cleanup();
        app.components.toc.render(null);
        app.components.quizView.render(main, state.params);
        if (lastRenderedView !== "exams" && root.scrollTo) root.scrollTo({ top: 0, behavior: "auto" });
      } else {
        var lecture = app.data.lectures[state.view] || app.data.lectures["lecture-1"];
        app.components.lectureView.render(main, lecture, state.section, Boolean(forceScroll));
        app.components.toc.render(lecture);
      }
      lastRenderedView = state.view;
      lastRenderedSection = state.section;
    } catch (err) {
      renderError(main, err && err.message ? err.message : "");
    }
  }

  function handleStateUpdate(state, changed) {
    if (state.view === "exams") {
      if (changed.indexOf("view") !== -1 || changed.indexOf("params") !== -1) {
        renderMain(true);
      }
      return;
    }

    var lecture = app.data.lectures[state.view] || app.data.lectures["lecture-1"];
    var viewChanged = changed.indexOf("view") !== -1 || lastRenderedView !== state.view;
    var sectionChanged = changed.indexOf("section") !== -1;
    var progressChanged = changed.indexOf("progress") !== -1;

    if (viewChanged) {
      renderMain(true);
      return;
    }
    if (progressChanged) {
      app.components.lectureView.syncProgress(state.progress, lecture);
      app.components.toc.syncProgress(lecture);
    }
    if (sectionChanged && state.section !== lastRenderedSection) {
      var activeId = state.section || (lecture.sections && lecture.sections[0] ? lecture.sections[0].id : "");
      app.components.toc.setActive(activeId);
      app.components.lectureView.scrollToSection(state.section);
      lastRenderedSection = state.section;
    }
  }

  function syncRoute(route) {
    app.core.store.setState({
      view: route.view,
      section: route.section || "",
      params: route.params || {}
    });
  }

  function boot() {
    var store = app.core.store;
    var router = app.core.router;
    app.components.header.hydrateChrome();
    app.components.header.render();

    var initial = router.start({ view: store.getState().view, section: store.getState().section });
    syncRoute(initial);

    router.onChange(syncRoute);

    store.subscribe(["theme", "view", "tocDrawerOpen", "storagePersistent"], function () {
      app.components.header.render();
    });

    store.subscribe(["view", "section", "params", "progress"], handleStateUpdate);

    store.subscribe(["tocCollapsed"], function (st) {
      if (st.view !== "exams") {
        app.components.toc.syncCollapsed(app.data.lectures[st.view]);
      }
    });

    store.subscribe(["tocDrawerOpen"], function (st) {
      app.components.toc.syncDrawer(st.view === "exams" ? null : app.data.lectures[st.view]);
    });

    store.subscribe(["searchOpen"], function (st) {
      if (st.searchOpen) app.components.searchModal.open();
      else app.components.searchModal.close();
    });

    app.core.shortcuts.bind({
      onNavigate: function (view) { router.navigate(view, ""); },
      onToggleTheme: function () { store.toggleTheme(); },
      onSearch: function () { store.setState({ searchOpen: true }, true); },
      onEscape: function () {
        if (store.getState().searchOpen) store.setState({ searchOpen: false }, true);
        else if (store.getState().tocDrawerOpen) store.setState({ tocDrawerOpen: false }, true);
      },
      onArrow: function (code) {
        if (store.getState().view === "exams" && !store.getState().searchOpen) {
          app.components.quizView.handleArrow(code);
        }
      }
    });

    renderMain(true);
  }

  if (root.document.readyState === "loading") {
    root.document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
