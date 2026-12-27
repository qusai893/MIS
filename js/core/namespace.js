(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.VERSION = "1.0.0";
  app.core = app.core || {};
  app.data = app.data || { lectures: {}, quizzes: {}, flashcards: [] };
  app.components = app.components || {};

  var SVG_NS = "http://www.w3.org/2000/svg";

  function applyAttrs(node, attrs) {
    if (!attrs) return;
    Object.keys(attrs).forEach(function (key) {
      var val = attrs[key];
      if (val === undefined || val === null || val === false) return;
      if (key === "className") {
        node.setAttribute("class", String(val));
      } else if (key === "dataset" && typeof val === "object") {
        Object.keys(val).forEach(function (dk) {
          if (val[dk] !== undefined && val[dk] !== null) {
            node.dataset[dk] = String(val[dk]);
          }
        });
      } else if (key.indexOf("on") === 0 && typeof val === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else if (key === "selected") {
        node.selected = Boolean(val);
        if (val) node.setAttribute("selected", "");
      } else if (val === true) {
        node.setAttribute(key, key === "hidden" || key === "disabled" ? "" : "true");
      } else {
        node.setAttribute(key, String(val));
      }
    });
  }

  function appendChildSafe(parent, child) {
    if (child === undefined || child === null || child === false) return;
    if (Array.isArray(child)) {
      child.forEach(function (c) { appendChildSafe(parent, c); });
    } else if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(root.document.createTextNode(String(child)));
    } else {
      parent.appendChild(child);
    }
  }

  app.el = function (tag, attrs, children) {
    var node = root.document.createElement(tag);
    applyAttrs(node, attrs);
    appendChildSafe(node, children);
    return node;
  };

  app.svgEl = function (tag, attrs, children) {
    var node = root.document.createElementNS(SVG_NS, tag);
    applyAttrs(node, attrs);
    appendChildSafe(node, children);
    return node;
  };

  app.clearNode = function (node) {
    if (!node) return;
    while (node.firstChild) node.removeChild(node.firstChild);
  };

  app.showToast = function (message, durationMs) {
    var host = root.document && root.document.getElementById("toast-root");
    if (!host || !message) return;
    var node = app.el("div", { className: "toast" }, message);
    host.appendChild(node);
    root.setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, durationMs || 2600);
  };
})(typeof window !== "undefined" ? window : globalThis);
