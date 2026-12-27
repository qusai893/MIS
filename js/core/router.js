(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var ALLOWED_VIEWS = ["lecture-1", "lecture-2", "lecture-3", "exams"];
  var listeners = [];
  var started = false;

  function parseHash(rawHash) {
    var cleaned = String(rawHash || "").replace(/^#\/?/, "");
    if (!cleaned) return { view: "lecture-1", section: "", params: {} };
    var qPos = cleaned.indexOf("?");
    var pathPart = qPos === -1 ? cleaned : cleaned.slice(0, qPos);
    var queryPart = qPos === -1 ? "" : cleaned.slice(qPos + 1);
    var parts = pathPart.split("/").filter(Boolean);
    var view = ALLOWED_VIEWS.indexOf(parts[0]) !== -1 ? parts[0] : "lecture-1";
    var section = parts[1] ? decodeURIComponent(parts[1]) : "";
    var params = {};
    if (queryPart && typeof URLSearchParams !== "undefined") {
      var sp = new URLSearchParams(queryPart);
      sp.forEach(function (v, k) { params[k] = v; });
    }
    return { view: view, section: section, params: params };
  }

  function buildHash(view, section, params) {
    var safeView = ALLOWED_VIEWS.indexOf(view) !== -1 ? view : "lecture-1";
    var hash = "#" + safeView;
    if (section) hash += "/" + encodeURIComponent(section);
    if (params && typeof params === "object") {
      var keys = Object.keys(params).filter(function (k) {
        return params[k] !== undefined && params[k] !== null && params[k] !== "";
      });
      if (keys.length && typeof URLSearchParams !== "undefined") {
        var sp = new URLSearchParams();
        keys.forEach(function (k) { sp.set(k, String(params[k])); });
        hash += "?" + sp.toString();
      }
    }
    return hash;
  }

  function emit(route) {
    listeners.slice().forEach(function (fn) { fn(route); });
  }

  function onHashChange() {
    emit(parseHash(root.location.hash));
  }

  function navigate(view, section, params, options) {
    var nextHash = buildHash(view, section, params);
    var opts = options || {};
    if (root.location.hash === nextHash) {
      emit(parseHash(nextHash));
      return;
    }
    if (opts.replace && root.history && root.history.replaceState) {
      root.history.replaceState(null, "", nextHash);
      emit(parseHash(nextHash));
    } else {
      root.location.hash = nextHash;
    }
  }

  function start(fallbackRoute) {
    if (!started) {
      root.addEventListener("hashchange", onHashChange);
      started = true;
    }
    if (!root.location.hash && fallbackRoute && fallbackRoute.view) {
      navigate(fallbackRoute.view, fallbackRoute.section || "", null, { replace: true });
      return parseHash(root.location.hash);
    }
    return parseHash(root.location.hash);
  }

  app.core.router = {
    ALLOWED_VIEWS: ALLOWED_VIEWS,
    parseHash: parseHash,
    buildHash: buildHash,
    getCurrent: function () { return parseHash(root.location.hash); },
    navigate: navigate,
    start: start,
    onChange: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (x) { return x !== fn; });
      };
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
