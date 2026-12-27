(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var FOCUSABLE_SEL = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])"
  ].join(",");

  var active = null;

  function getModalRoot() {
    return root.document ? root.document.getElementById("modal-root") : null;
  }

  function getFocusables(container) {
    if (!container || typeof container.querySelectorAll !== "function") return [];
    var list = container.querySelectorAll(FOCUSABLE_SEL);
    var result = [];
    for (var i = 0; i < list.length; i++) {
      var node = list[i];
      if (!node.hidden && node.getAttribute && node.getAttribute("aria-hidden") !== "true") {
        result.push(node);
      }
    }
    return result;
  }

  function setBodyLocked(locked) {
    var body = root.document && root.document.body;
    if (body && body.classList) {
      if (locked) body.classList.add("is-modal-open");
      else body.classList.remove("is-modal-open");
    }
  }

  function onKeyDown(ev) {
    if (!active) return;
    if (ev.code === "Escape") {
      ev.preventDefault();
      if (typeof ev.stopPropagation === "function") ev.stopPropagation();
      close();
      return;
    }
    if (ev.code === "Tab") {
      var items = getFocusables(active.dialog);
      if (!items.length) {
        ev.preventDefault();
        if (active.dialog && active.dialog.focus) active.dialog.focus();
        return;
      }
      var first = items[0];
      var last = items[items.length - 1];
      var current = root.document.activeElement;
      if (ev.shiftKey) {
        if (current === first || !active.dialog.contains || !active.dialog.contains(current)) {
          ev.preventDefault();
          if (last.focus) last.focus();
        }
      } else if (current === last || !active.dialog.contains || !active.dialog.contains(current)) {
        ev.preventDefault();
        if (first.focus) first.focus();
      }
    }
  }

  function close(expectedId) {
    if (!active) return;
    if (expectedId && active.id !== expectedId) return;

    var closing = active;
    active = null;

    if (root.document && root.document.removeEventListener) {
      root.document.removeEventListener("keydown", onKeyDown, true);
    }
    setBodyLocked(false);

    var host = getModalRoot();
    if (host) app.clearNode(host);

    if (typeof closing.onClose === "function") {
      closing.onClose();
    }

    if (closing.returnFocusEl && typeof closing.returnFocusEl.focus === "function") {
      closing.returnFocusEl.focus();
    }
  }

  function open(opts) {
    var host = getModalRoot();
    if (!host || !opts) return null;

    if (active) close();
    else app.clearNode(host);

    var modalId = opts.id || "dialog";
    var titleId = modalId + "-modal-title";
    var descId = modalId + "-modal-desc";
    var closeLabel = opts.closeLabel || (app.data.STRINGS && app.data.STRINGS.nav ? app.data.STRINGS.nav.close : "");
    var returnFocusEl = opts.returnFocusEl || (root.document ? root.document.activeElement : null);

    var closeBtn = app.el("button", {
      type: "button",
      className: "btn btn-sm",
      dataset: { testid: modalId + "-close-btn" },
      onClick: function () { close(modalId); }
    }, closeLabel);

    var bodyEl = app.el("div", {
      className: "modal-body" + (opts.bodyClassName ? " " + opts.bodyClassName : "")
    }, opts.content || null);

    var dialog = app.el("div", {
      className: "modal-dialog" + (opts.dialogClassName ? " " + opts.dialogClassName : ""),
      role: "dialog",
      tabindex: "-1",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      "aria-describedby": descId
    }, [
      app.el("div", { className: "modal-head" }, [
        app.el("div", null, [
          app.el("h3", { id: titleId, className: "modal-title" }, opts.title || ""),
          app.el("span", { id: descId, className: "sr-only" }, opts.description || opts.title || "")
        ]),
        closeBtn
      ]),
      bodyEl
    ]);

    var overlay = app.el("div", {
      className: "modal-overlay",
      dataset: { modal: modalId },
      onClick: function (ev) {
        if (ev.target === ev.currentTarget) close(modalId);
      }
    }, dialog);

    active = {
      id: modalId,
      dialog: dialog,
      returnFocusEl: returnFocusEl,
      onClose: opts.onClose || null
    };

    host.appendChild(overlay);
    setBodyLocked(true);

    if (root.document && root.document.addEventListener) {
      root.document.addEventListener("keydown", onKeyDown, true);
    }

    var focusTarget = opts.initialFocus || closeBtn;
    if (root.setTimeout) {
      root.setTimeout(function () {
        if (active && active.id === modalId && focusTarget && focusTarget.focus) {
          focusTarget.focus();
        }
      }, 15);
    } else if (focusTarget && focusTarget.focus) {
      focusTarget.focus();
    }

    return {
      close: function () { close(modalId); },
      dialogEl: dialog,
      bodyEl: bodyEl
    };
  }

  function isOpen() {
    if (active) return true;
    var host = getModalRoot();
    return Boolean(host && host.firstChild);
  }

  app.components.modal = {
    open: open,
    close: close,
    isOpen: isOpen,
    getActiveId: function () { return active ? active.id : null; }
  };
})(typeof window !== "undefined" ? window : globalThis);
