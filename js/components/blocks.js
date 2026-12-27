(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  app.components.diagrams = app.components.diagrams || {};

  function getStrings() {
    return app.data.STRINGS.blocks;
  }

  function renderRichParts(content) {
    if (content === undefined || content === null) return "";
    if (typeof content === "string" || typeof content === "number") return String(content);
    if (Array.isArray(content)) {
      return content.map(function (part) {
        if (typeof part === "string" || typeof part === "number") return String(part);
        if (part && part.ltr) {
          return app.el("span", { className: "ltr-token", dir: "ltr" }, part.ltr);
        }
        if (part && part.bold) {
          return app.el("strong", null, renderRichParts(part.bold));
        }
        if (part && part.code) {
          return app.el("code", { className: "ltr-token", dir: "ltr" }, part.code);
        }
        return "";
      });
    }
    return renderRichParts([content]);
  }

  function iconSvg(kind) {
    var paths = {
      important: "M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21 8 13.8 2 9.4h7.6z",
      warning: "M12 3L2 20h20L12 3zm0 6v5m0 3h.01",
      example: "M9 18h6m-5 3h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2z",
      info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 8v6m0-9h.01",
      danger: "M12 2L2 19h20L12 2zm0 7v4m0 3h.01",
      check: "M5 12l5 5L20 7",
      chevron: "M6 9l6 6 6-6"
    };
    var d = paths[kind] || paths.info;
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
    }, app.svgEl("path", { d: d }));
  }

  function renderList(items, ordered) {
    var tag = ordered ? "ol" : "ul";
    return app.el(tag, null, (items || []).map(function (item) {
      if (item && typeof item === "object" && !Array.isArray(item) && item.lead) {
        return app.el("li", null, [
          app.el("strong", null, renderRichParts(item.lead)),
          item.text ? " " : "",
          item.text ? renderRichParts(item.text) : ""
        ]);
      }
      return app.el("li", null, renderRichParts(item));
    }));
  }

  function renderCards(block) {
    return app.el("div", { className: "card-grid" }, (block.items || []).map(function (item) {
      return app.el("article", { className: "info-card" }, [
        item.badge ? app.el("span", { className: "badge badge-accent" }, item.badge) : null,
        item.title ? app.el("h3", null, renderRichParts(item.title)) : null,
        item.text ? app.el("p", null, renderRichParts(item.text)) : null,
        item.bullets ? renderList(item.bullets, false) : null
      ]);
    }));
  }

  function renderTable(block) {
    var st = getStrings();
    var headRow = app.el("tr", null, (block.headers || []).map(function (h) {
      return app.el("th", { scope: "col" }, renderRichParts(h));
    }));
    var bodyRows = (block.rows || []).map(function (row) {
      return app.el("tr", null, row.map(function (cell, idx) {
        var tag = idx === 0 && block.firstColHeader ? "th" : "td";
        var attrs = tag === "th" ? { scope: "row" } : null;
        return app.el(tag, attrs, renderRichParts(cell));
      }));
    });
    return app.el("div", null, [
      block.caption ? app.el("p", { className: "field-label" }, block.caption) : null,
      app.el("div", { className: "table-wrap", role: "region", "aria-label": block.caption || st.compareTitle, tabindex: "0" }, [
        app.el("table", { className: "data-table" }, [
          app.el("thead", null, headRow),
          app.el("tbody", null, bodyRows)
        ])
      ])
    ]);
  }

  function renderCallout(block) {
    var st = getStrings();
    var variant = block.variant || "info";
    var defaultTitles = {
      important: st.important,
      warning: st.sourceNote,
      example: st.example,
      danger: st.warning,
      info: st.examTip
    };
    return app.el("aside", { className: "callout callout--" + variant }, [
      app.el("div", { className: "callout-title" }, [
        iconSvg(variant),
        app.el("span", null, block.title || defaultTitles[variant] || st.important)
      ]),
      block.text ? app.el("p", null, renderRichParts(block.text)) : null,
      block.bullets ? renderList(block.bullets, false) : null
    ]);
  }

  function renderProcess(block) {
    var st = getStrings();
    var metaItems = [];
    if (block.role) metaItems.push([st.stepRole, block.role]);
    if (block.goal) metaItems.push([st.stepGoal, block.goal]);
    if (block.access) metaItems.push([st.stepAccess, block.access]);
    return app.el("div", { className: "process-card" }, [
      block.title ? app.el("h3", null, renderRichParts(block.title)) : null,
      metaItems.length ? app.el("div", { className: "process-meta" }, metaItems.map(function (pair) {
        return app.el("div", { className: "info-card" }, [
          app.el("span", { className: "field-label" }, pair[0]),
          app.el("p", null, renderRichParts(pair[1]))
        ]);
      })) : null,
      block.steps ? app.el("ol", { className: "process-steps" }, block.steps.map(function (s) {
        return app.el("li", null, app.el("span", null, renderRichParts(s)));
      })) : null,
      block.result ? app.el("aside", { className: "callout callout--example" }, [
        app.el("div", { className: "callout-title" }, [iconSvg("check"), app.el("span", null, st.stepResult)]),
        app.el("p", null, renderRichParts(block.result))
      ]) : null
    ]);
  }

  function renderAccordion(block, uniqueId, isRecall) {
    var st = getStrings();
    var panelId = "acc-panel-" + uniqueId;
    var labelOpen = isRecall ? st.hideAnswer : block.title;
    var labelClosed = isRecall ? st.showAnswer : block.title;
    var labelSpan = app.el("span", null, block.defaultOpen ? labelOpen : labelClosed);
    var panel = app.el("div", { className: "accordion-panel", id: panelId, hidden: !block.defaultOpen }, [
      block.answer ? app.el("p", null, renderRichParts(block.answer)) : null,
      block.text ? app.el("p", null, renderRichParts(block.text)) : null,
      block.bullets ? renderList(block.bullets, false) : null
    ]);
    var btn = app.el("button", {
      type: "button",
      className: "accordion-trigger",
      "aria-expanded": block.defaultOpen ? "true" : "false",
      "aria-controls": panelId,
      onClick: function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.hidden = expanded;
        labelSpan.textContent = expanded ? labelClosed : labelOpen;
      }
    }, [labelSpan, iconSvg("chevron")]);

    return app.el("div", { className: "accordion-item" }, [
      isRecall ? app.el("div", { className: "info-card" }, [
        app.el("span", { className: "badge badge-accent" }, st.recallTitle),
        app.el("p", null, renderRichParts(block.question))
      ]) : null,
      btn,
      panel
    ]);
  }

  function renderBlock(block, keySuffix) {
    if (!block || !block.type) return null;
    if (block.type === "paragraph") return app.el("p", null, renderRichParts(block.text));
    if (block.type === "heading") return app.el("h3", null, renderRichParts(block.text));
    if (block.type === "bullets") return renderList(block.items, false);
    if (block.type === "numbered") return renderList(block.items, true);
    if (block.type === "cards") return renderCards(block);
    if (block.type === "table") return renderTable(block);
    if (block.type === "callout") return renderCallout(block);
    if (block.type === "process") return renderProcess(block);
    if (block.type === "recall") return renderAccordion(block, keySuffix, true);
    if (block.type === "accordion") return renderAccordion(block, keySuffix, false);
    if (block.type === "diagram") {
      var fn = app.components.diagrams[block.id];
      if (typeof fn === "function") return fn(block.caption || "");
      return null;
    }
    return null;
  }

  app.components.blocks = {
    renderBlock: renderBlock,
    renderRichParts: renderRichParts,
    iconSvg: iconSvg
  };
})(typeof window !== "undefined" ? window : globalThis);
