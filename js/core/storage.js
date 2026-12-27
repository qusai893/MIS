(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var STATE_KEY = "mis_study_state_v1";
  var THEME_KEY = "mis_study_theme";
  var SCHEMA_VERSION = 1;
  var memoryStore = new Map();

  function probeLocalStorage() {
    try {
      if (!root.localStorage) return false;
      var k = "__mis_probe__";
      root.localStorage.setItem(k, "1");
      root.localStorage.removeItem(k);
      return true;
    } catch (err) {
      return false;
    }
  }

  var persistent = probeLocalStorage();

  function rawGet(key) {
    if (persistent) {
      try {
        return root.localStorage.getItem(key);
      } catch (err) {
        persistent = false;
      }
    }
    return memoryStore.has(key) ? memoryStore.get(key) : null;
  }

  function rawSet(key, value) {
    if (persistent) {
      try {
        root.localStorage.setItem(key, value);
        return true;
      } catch (err) {
        persistent = false;
      }
    }
    memoryStore.set(key, value);
    return false;
  }

  function defaultData() {
    return {
      version: SCHEMA_VERSION,
      theme: "light",
      progress: {},
      quizHistory: [],
      leitner: {},
      lastRoute: { view: "lecture-1", section: "" },
      tocCollapsed: false
    };
  }

  function loadState() {
    var base = defaultData();
    var savedTheme = rawGet(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") base.theme = savedTheme;
    var raw = rawGet(STATE_KEY);
    if (!raw) return base;
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || parsed.version !== SCHEMA_VERSION) {
        return base;
      }
      base.theme = parsed.theme === "dark" || parsed.theme === "light" ? parsed.theme : base.theme;
      base.progress = parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {};
      base.quizHistory = Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 30) : [];
      base.leitner = parsed.leitner && typeof parsed.leitner === "object" ? parsed.leitner : {};
      if (parsed.lastRoute && typeof parsed.lastRoute.view === "string") {
        base.lastRoute = {
          view: parsed.lastRoute.view,
          section: typeof parsed.lastRoute.section === "string" ? parsed.lastRoute.section : ""
        };
      }
      base.tocCollapsed = Boolean(parsed.tocCollapsed);
      return base;
    } catch (err) {
      return base;
    }
  }

  function saveState(partial) {
    var next = defaultData();
    Object.keys(next).forEach(function (k) {
      if (k !== "version" && partial[k] !== undefined) next[k] = partial[k];
    });
    next.version = SCHEMA_VERSION;
    rawSet(THEME_KEY, next.theme === "dark" ? "dark" : "light");
    rawSet(STATE_KEY, JSON.stringify(next));
    return persistent;
  }

  app.core.storage = {
    STATE_KEY: STATE_KEY,
    THEME_KEY: THEME_KEY,
    isPersistent: function () { return persistent; },
    loadState: loadState,
    saveState: saveState,
    resetForTest: function () {
      memoryStore.clear();
      persistent = probeLocalStorage();
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
