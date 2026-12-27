(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var handler = null;
  var bound = false;

  function isEditable(target) {
    if (!target || !target.tagName) return false;
    var tag = target.tagName.toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || Boolean(target.isContentEditable);
  }

  function onKeyDown(event) {
    if (!handler) return;
    var code = event.code;
    if (!code) return;
    var editable = isEditable(event.target);

    var modalOpen = Boolean(
      (app.components && app.components.modal && app.components.modal.isOpen && app.components.modal.isOpen()) ||
      (root.document && root.document.getElementById && root.document.getElementById("modal-root") && root.document.getElementById("modal-root").firstChild)
    );

    if (code === "Escape") {
      if (!modalOpen) handler.onEscape && handler.onEscape(event);
      return;
    }

    if ((event.ctrlKey || event.metaKey) && !event.altKey && code === "KeyK") {
      event.preventDefault();
      handler.onSearch && handler.onSearch();
      return;
    }

    if (modalOpen || editable || event.ctrlKey || event.metaKey || event.altKey) return;

    if (code === "Slash" && !event.shiftKey) {
      event.preventDefault();
      handler.onSearch && handler.onSearch();
      return;
    }
    if (code === "Digit1") { handler.onNavigate && handler.onNavigate("lecture-1"); return; }
    if (code === "Digit2") { handler.onNavigate && handler.onNavigate("lecture-2"); return; }
    if (code === "Digit3") { handler.onNavigate && handler.onNavigate("lecture-3"); return; }
    if (code === "Digit4") { handler.onNavigate && handler.onNavigate("exams"); return; }
    if (code === "KeyD") { handler.onToggleTheme && handler.onToggleTheme(); return; }
    if (code === "ArrowLeft" || code === "ArrowRight") {
      handler.onArrow && handler.onArrow(code);
    }
  }

  app.core.shortcuts = {
    bind: function (callbacks) {
      handler = callbacks || null;
      if (!bound) {
        root.document.addEventListener("keydown", onKeyDown);
        bound = true;
      }
    },
    unbind: function () {
      handler = null;
      if (bound) {
        root.document.removeEventListener("keydown", onKeyDown);
        bound = false;
      }
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
