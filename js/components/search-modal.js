(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var cachedIndex = null;

  function flattenRich(val) {
    if (!val) return "";
    if (typeof val === "string" || typeof val === "number") return String(val);
    if (Array.isArray(val)) return val.map(flattenRich).join(" ");
    if (val.ltr) return val.ltr;
    if (val.bold) return flattenRich(val.bold);
    if (val.code) return val.code;
    if (val.lead) return flattenRich(val.lead) + " " + flattenRich(val.text);
    if (val.title) return flattenRich(val.title) + " " + flattenRich(val.text);
    if (val.text) return flattenRich(val.text);
    return "";
  }

  function extractBlockText(b) {
    if (!b) return "";
    var parts = [b.title, b.text, b.caption, b.question, b.answer, b.role, b.goal, b.access, b.result];
    if (b.items) parts.push(b.items.map(function (it) { return flattenRich(it) + " " + (it && it.bullets ? flattenRich(it.bullets) : ""); }).join(" "));
    if (b.bullets) parts.push(flattenRich(b.bullets));
    if (b.steps) parts.push(flattenRich(b.steps));
    if (b.headers) parts.push(flattenRich(b.headers));
    if (b.rows) parts.push(b.rows.map(flattenRich).join(" "));
    return parts.map(flattenRich).join(" ").replace(/\s+/g, " ").trim();
  }

  function buildIndex() {
    if (cachedIndex) return cachedIndex;
    var items = [];
    ["lecture-1", "lecture-2", "lecture-3"].forEach(function (lecId) {
      var lec = app.data.lectures[lecId];
      if (!lec) return;
      (lec.sections || []).forEach(function (sec) {
        var text = (sec.blocks || []).map(extractBlockText).join(" ").trim();
        items.push({
          lectureId: lecId,
          lectureLabel: app.data.STRINGS.lectures[lecId].short + " · " + sec.pageRef,
          sectionId: sec.id,
          title: sec.title,
          text: text
        });
      });
    });
    cachedIndex = items;
    return items;
  }

  function highlightedNode(text, query) {
    var segs = app.core.arabic.findSegments(text, query);
    return segs.map(function (s) {
      return s.match ? app.el("mark", { className: "search-mark" }, s.text) : s.text;
    });
  }

  function searchItems(query) {
    var ar = app.core.arabic;
    var q = ar.normalize(query);
    if (!q) return [];
    return buildIndex().filter(function (it) {
      return ar.containsQuery(it.title, q) || ar.containsQuery(it.text, q);
    }).slice(0, 18);
  }

  function makeSnippet(text, query) {
    var clean = text || "";
    var segs = app.core.arabic.findSegments(clean, query);
    var firstMatch = segs.findIndex(function (s) { return s.match; });
    if (firstMatch === -1) return clean.slice(0, 110);
    var prefixLen = segs.slice(0, firstMatch).reduce(function (sum, s) { return sum + s.text.length; }, 0);
    var start = Math.max(0, prefixLen - 35);
    return (start > 0 ? "…" : "") + clean.slice(start, start + 130) + (start + 130 < clean.length ? "…" : "");
  }

  function open() {
    if (app.components.modal.getActiveId() === "search") return;
    var st = app.data.STRINGS;
    var resultsBox = app.el("div", { "aria-live": "polite" });

    function renderResults(query) {
      app.clearNode(resultsBox);
      if (!app.core.arabic.normalize(query)) {
        resultsBox.appendChild(app.el("div", { className: "empty-state" }, st.search.emptyPrompt));
        return;
      }
      var hits = searchItems(query);
      if (!hits.length) {
        resultsBox.appendChild(app.el("div", { className: "empty-state" }, st.search.noResults));
        return;
      }
      resultsBox.appendChild(app.el("p", { className: "field-label" }, st.search.resultCount + ": " + hits.length));
      hits.forEach(function (hit) {
        var snippet = makeSnippet(hit.text, query);
        resultsBox.appendChild(app.el("button", {
          type: "button",
          className: "search-result",
          onClick: function () {
            app.core.store.setState({ searchOpen: false }, true);
            app.core.router.navigate(hit.lectureId, hit.sectionId);
          }
        }, [
          app.el("div", { className: "quiz-meta-row search-hit-head" }, [
            app.el("strong", null, highlightedNode(hit.title, query)),
            app.el("span", { className: "badge badge-accent" }, hit.lectureLabel)
          ]),
          app.el("p", { className: "search-hit-snippet" }, highlightedNode(snippet, query))
        ]));
      });
    }

    var input = app.el("input", {
      type: "search",
      className: "search-input",
      placeholder: st.search.placeholder,
      "aria-label": st.search.placeholder,
      dataset: { testid: "search-input" },
      onInput: function (ev) { renderResults(ev.target.value); }
    });

    renderResults("");
    app.components.modal.open({
      id: "search",
      title: st.search.title,
      description: st.search.emptyPrompt,
      closeLabel: st.nav.close,
      initialFocus: input,
      content: [input, resultsBox],
      onClose: function () { app.core.store.setState({ searchOpen: false }, true); }
    });
  }

  function close() {
    app.components.modal.close("search");
  }

  app.components.searchModal = { open: open, close: close, searchItems: searchItems };
})(typeof window !== "undefined" ? window : globalThis);
