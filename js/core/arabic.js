(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;
  var SINGLE_DIACRITIC_RE = /[\u064B-\u065F\u0670\u0640]/;
  var SPACE_RE = /\s+/g;

  function normalizeChar(ch) {
    if (ch === "\u0623" || ch === "\u0625" || ch === "\u0622" || ch === "\u0671") return "\u0627";
    if (ch === "\u0649") return "\u064A";
    if (ch === "\u0629") return "\u0647";
    if (ch === "\u0624") return "\u0648";
    if (ch === "\u0626") return "\u064A";
    return ch.toLowerCase();
  }

  function normalizeArabic(input) {
    if (!input) return "";
    var cleaned = String(input).replace(DIACRITICS_RE, "");
    var out = "";
    for (var i = 0; i < cleaned.length; i++) {
      out += normalizeChar(cleaned.charAt(i));
    }
    return out.replace(SPACE_RE, " ").trim();
  }

  function buildNormalizedMap(source) {
    var norm = "";
    var map = [];
    var prevSpace = true;
    for (var i = 0; i < source.length; i++) {
      var ch = source.charAt(i);
      if (SINGLE_DIACRITIC_RE.test(ch)) continue;
      var isSpace = ch === " " || ch === "\n" || ch === "\r" || ch === "\t";
      if (isSpace) {
        if (!prevSpace) {
          norm += " ";
          map.push(i);
          prevSpace = true;
        }
        continue;
      }
      prevSpace = false;
      norm += normalizeChar(ch);
      map.push(i);
    }
    if (norm.endsWith(" ")) {
      norm = norm.slice(0, -1);
      map.pop();
    }
    return { norm: norm, map: map };
  }

  function findSegments(text, query) {
    var source = String(text || "");
    var q = normalizeArabic(query);
    if (!q) return [{ text: source, match: false }];
    var info = buildNormalizedMap(source);
    var idx = info.norm.indexOf(q);
    if (idx === -1) return [{ text: source, match: false }];
    var segments = [];
    var cursor = 0;
    while (idx !== -1) {
      var origStart = info.map[idx];
      var lastNormIdx = idx + q.length - 1;
      var origEnd = lastNormIdx + 1 < info.map.length ? info.map[lastNormIdx + 1] : source.length;
      if (origStart > cursor) segments.push({ text: source.slice(cursor, origStart), match: false });
      segments.push({ text: source.slice(origStart, origEnd), match: true });
      cursor = origEnd;
      idx = info.norm.indexOf(q, idx + q.length);
    }
    if (cursor < source.length) segments.push({ text: source.slice(cursor), match: false });
    return segments;
  }

  function containsQuery(haystack, query) {
    var q = normalizeArabic(query);
    if (!q) return false;
    return normalizeArabic(haystack).indexOf(q) !== -1;
  }

  function token(text) {
    return app.el("span", { className: "ltr-token", dir: "ltr" }, String(text));
  }

  app.core.arabic = {
    normalize: normalizeArabic,
    containsQuery: containsQuery,
    findSegments: findSegments,
    token: token
  };
})(typeof window !== "undefined" ? window : globalThis);
