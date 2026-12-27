(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var LEITNER_INTERVALS = { 1: 0, 2: 86400000, 3: 259200000 };
  var storage = app.core.storage;
  var initial = storage.loadState();

  var state = {
    theme: initial.theme,
    view: initial.lastRoute.view || "lecture-1",
    section: initial.lastRoute.section || "",
    params: {},
    searchOpen: false,
    tocDrawerOpen: false,
    tocCollapsed: initial.tocCollapsed,
    storagePersistent: storage.isPersistent(),
    progress: initial.progress,
    quizHistory: initial.quizHistory,
    leitner: initial.leitner
  };

  var subscribers = [];

  function persist() {
    var ok = storage.saveState({
      theme: state.theme,
      progress: state.progress,
      quizHistory: state.quizHistory,
      leitner: state.leitner,
      lastRoute: { view: state.view, section: state.section },
      tocCollapsed: state.tocCollapsed
    });
    state.storagePersistent = ok;
  }

  function applyThemeToDom(theme) {
    if (root.document && root.document.documentElement) {
      root.document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    }
  }

  function notify(changedKeys) {
    subscribers.slice().forEach(function (sub) {
      if (!sub.keys || changedKeys.some(function (k) { return sub.keys.indexOf(k) !== -1; })) {
        sub.fn(state, changedKeys);
      }
    });
  }

  function setState(patch, skipPersist) {
    var changed = [];
    Object.keys(patch).forEach(function (k) {
      if (state[k] !== patch[k]) {
        state[k] = patch[k];
        changed.push(k);
      }
    });
    if (!changed.length) return;
    if (changed.indexOf("theme") !== -1) applyThemeToDom(state.theme);
    if (!skipPersist) persist();
    notify(changed);
  }

  function toggleTheme() {
    setState({ theme: state.theme === "dark" ? "light" : "dark" });
  }

  function markReviewed(sectionId, done) {
    var next = Object.assign({}, state.progress);
    if (done) next[sectionId] = true;
    else delete next[sectionId];
    setState({ progress: next });
  }

  function recordQuizResult(entry) {
    var next = [entry].concat(state.quizHistory).slice(0, 30);
    setState({ quizHistory: next });
  }

  function updateLeitner(cardId, quality) {
    var current = state.leitner[cardId] || { box: 1, correct: 0, wrong: 0 };
    var nextBox = quality === "again" ? 1 : quality === "easy" ? 3 : Math.min(3, current.box + 1);
    var next = Object.assign({}, state.leitner);
    next[cardId] = {
      box: nextBox,
      nextReview: Date.now() + LEITNER_INTERVALS[nextBox],
      correct: current.correct + (quality === "again" ? 0 : 1),
      wrong: current.wrong + (quality === "again" ? 1 : 0)
    };
    setState({ leitner: next });
  }

  function resetLeitner() {
    setState({ leitner: {} });
  }

  applyThemeToDom(state.theme);

  app.core.store = {
    getState: function () { return state; },
    setState: setState,
    subscribe: function (keys, fn) {
      var entry = { keys: keys, fn: fn };
      subscribers.push(entry);
      return function () { subscribers = subscribers.filter(function (s) { return s !== entry; }); };
    },
    toggleTheme: toggleTheme,
    markReviewed: markReviewed,
    isReviewed: function (id) { return Boolean(state.progress[id]); },
    recordQuizResult: recordQuizResult,
    updateLeitner: updateLeitner,
    resetLeitner: resetLeitner
  };
})(typeof window !== "undefined" ? window : globalThis);
