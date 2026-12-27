(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  app.components.diagrams = app.components.diagrams || {};

  function lineBetween(x1, y1, x2, y2, isDouble, extraClass) {
    if (!isDouble) {
      return app.svgEl("line", { x1: x1, y1: y1, x2: x2, y2: y2, className: "erd-link " + (extraClass || "") });
    }
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = (-dy / len) * 3.5;
    var ny = (dx / len) * 3.5;
    return app.svgEl("g", null, [
      app.svgEl("line", { x1: x1 + nx, y1: y1 + ny, x2: x2 + nx, y2: y2 + ny, className: "erd-link erd-link-total" }),
      app.svgEl("line", { x1: x1 - nx, y1: y1 - ny, x2: x2 - nx, y2: y2 - ny, className: "erd-link erd-link-total" })
    ]);
  }

  function haloBadge(cx, cy, label, isWarn) {
    var w = label.length > 1 ? 30 : 24;
    return app.svgEl("g", null, [
      app.svgEl("rect", {
        x: cx - w / 2, y: cy - 12, width: w, height: 24, rx: "6",
        className: isWarn ? "erd-badge-bg erd-attr-discrepancy" : "erd-badge-bg"
      }),
      app.svgEl("text", { x: cx, y: cy + 5, "text-anchor": "middle", className: "erd-text-card", direction: "ltr" }, label)
    ]);
  }

  function buildSvg(mode, selectedId, onSelect) {
    var data = app.data.pccErd;
    var entMap = {};
    data.entities.forEach(function (e) { entMap[e.id] = e; });

    var edges = [];
    var badges = [];
    var nodes = [];

    data.relationships.forEach(function (r) {
      var eFrom = entMap[r.from];
      var eTo = entMap[r.to];
      var xFromStart = eFrom.x - eFrom.w / 2;
      var xRelRight = r.x + r.hw;
      var xRelLeft = r.x - r.hw;
      var xToEnd = eTo.x + eTo.w / 2;
      var yToOffset = r.id === "owns" ? -16 : r.id === "treats" ? 16 : 0;

      edges.push(lineBetween(xFromStart, eFrom.y, xRelRight, r.y, false));
      edges.push(lineBetween(xRelLeft, r.y, xToEnd, eTo.y + yToOffset, r.totalTo));

      badges.push(haloBadge((xFromStart + xRelRight) / 2, r.y, r.cardFrom, false));
      var toLabel = mode === "p10" ? (r.cardToP10 || r.cardTo) : (r.cardToP12 || r.cardTo);
      badges.push(haloBadge((xRelLeft + xToEnd) / 2, (r.y + eTo.y + yToOffset) / 2, toLabel, mode === "p12" && Boolean(r.discrepancy)));
    });

    data.attributes.forEach(function (a) {
      var ent = entMap[a.entity];
      edges.push(lineBetween(a.x, a.y, ent.x, ent.y, false));
    });

    data.entities.forEach(function (e) {
      var label = mode === "p10" && e.labelP10 ? e.labelP10 : e.label;
      var g = app.svgEl("g", {
        className: "erd-node" + (selectedId === e.id ? " is-selected" : ""),
        role: "button",
        tabindex: "0",
        "aria-label": label,
        onClick: function () { onSelect({ kind: "entity", item: e, displayLabel: label }); },
        onKeydown: function (ev) {
          if (ev.code === "Enter" || ev.code === "Space") { ev.preventDefault(); onSelect({ kind: "entity", item: e, displayLabel: label }); }
        }
      }, [
        app.svgEl("rect", { x: e.x - e.w / 2, y: e.y - e.h / 2, width: e.w, height: e.h, rx: "4", className: "erd-shape erd-entity-rect" }),
        app.svgEl("text", { x: e.x, y: e.y + 6, "text-anchor": "middle", className: "erd-text-inverse" }, label)
      ]);
      nodes.push(g);
    });

    data.relationships.forEach(function (r) {
      var pts = r.x + "," + (r.y - r.hh) + " " + (r.x + r.hw) + "," + r.y + " " + r.x + "," + (r.y + r.hh) + " " + (r.x - r.hw) + "," + r.y;
      var g = app.svgEl("g", {
        className: "erd-node" + (selectedId === r.id ? " is-selected" : ""),
        role: "button",
        tabindex: "0",
        "aria-label": r.label,
        onClick: function () { onSelect({ kind: "relationship", item: r, displayLabel: r.label }); },
        onKeydown: function (ev) {
          if (ev.code === "Enter" || ev.code === "Space") { ev.preventDefault(); onSelect({ kind: "relationship", item: r, displayLabel: r.label }); }
        }
      }, [
        app.svgEl("polygon", { points: pts, className: "erd-shape erd-rel-poly" }),
        app.svgEl("text", { x: r.x, y: r.y + 5, "text-anchor": "middle", className: "erd-text-rel" }, r.label)
      ]);
      nodes.push(g);
    });

    data.attributes.forEach(function (a) {
      var kind = mode === "p10" ? (a.kindP10 || a.kind) : (a.kindP12 || a.kind);
      var label = mode === "p10" ? (a.labelP10 || a.label) : (a.labelP12 || a.label);
      var cls = "erd-shape erd-attr-oval";
      if (kind === "derived") cls += " erd-attr-derived";
      if (a.discrepancy) cls += " erd-attr-discrepancy";
      var children = [app.svgEl("ellipse", { cx: a.x, cy: a.y, rx: a.rx, ry: a.ry, className: cls })];
      if (kind === "multi") {
        children.push(app.svgEl("ellipse", { cx: a.x, cy: a.y, rx: a.rx - 7, ry: a.ry - 6, className: "erd-attr-oval" }));
      }
      children.push(app.svgEl("text", {
        x: a.x, y: a.y + 5, "text-anchor": "middle",
        className: "erd-text-attr",
        direction: a.ltr ? "ltr" : null
      }, label));
      if (kind === "pk") {
        var halfLine = a.ltr ? 16 : Math.max(14, label.length * 4.5);
        children.push(app.svgEl("line", { x1: a.x - halfLine, y1: a.y + 9, x2: a.x + halfLine, y2: a.y + 9, className: "erd-pk-line" }));
      }
      if (a.discrepancy) {
        children.push(app.svgEl("text", { x: a.x, y: a.y - a.ry - 4, "text-anchor": "middle", className: "erd-diff-tag" }, "!"));
      }
      nodes.push(app.svgEl("g", {
        className: "erd-node" + (selectedId === a.id ? " is-selected" : ""),
        role: "button",
        tabindex: "0",
        "aria-label": label,
        onClick: function () { onSelect({ kind: "attribute", item: a, displayLabel: label, activeKind: kind }); },
        onKeydown: function (ev) {
          if (ev.code === "Enter" || ev.code === "Space") { ev.preventDefault(); onSelect({ kind: "attribute", item: a, displayLabel: label, activeKind: kind }); }
        }
      }, children));
    });

    return app.svgEl("svg", {
      viewBox: "0 0 " + data.viewBox.w + " " + data.viewBox.h,
      className: "erd-svg",
      role: "img",
      "aria-label": app.data.STRINGS.erd.title
    }, edges.concat(nodes, badges));
  }

  function createInteractiveViewer(isFullscreen, initialMode) {
    var st = app.data.STRINGS.erd;
    var state = { mode: initialMode || "p12", scale: 1, tx: 0, ty: 0, selected: null };
    var stage = app.el("div", { className: "erd-stage" });
    var viewport = app.el("div", { className: "erd-viewport" + (isFullscreen ? " is-fullscreen" : "") }, stage);
    var inspector = app.el("div", { className: "erd-inspector", "aria-live": "polite" });
    var modeP12Btn, modeP10Btn;

    function applyTransform() {
      stage.style.transform = "translate(" + state.tx + "px," + state.ty + "px) scale(" + state.scale + ")";
    }

    function renderInspector() {
      app.clearNode(inspector);
      inspector.appendChild(app.el("h4", null, st.inspectorTitle));
      if (!state.selected) {
        inspector.appendChild(app.el("p", { className: "field-label" }, st.inspectorEmpty));
        return;
      }
      var sel = state.selected;
      var typeMap = { entity: st.entity, relationship: st.relationship, pk: st.primaryKey, multi: st.multivalued, derived: st.derived, simple: st.attribute };
      var badgeLabel = sel.kind === "attribute" ? (typeMap[sel.activeKind] || st.attribute) : typeMap[sel.kind];
      inspector.appendChild(app.el("div", { className: "lecture-meta" }, [
        app.el("span", { className: "badge badge-accent" }, badgeLabel),
        sel.item.discrepancy ? app.el("span", { className: "badge badge-warning" }, st.discrepancy) : null
      ]));
      inspector.appendChild(app.el("strong", null, sel.displayLabel));
      inspector.appendChild(app.el("p", null, sel.item.info || ""));
    }

    function refreshSvg() {
      app.clearNode(stage);
      stage.appendChild(buildSvg(state.mode, state.selected ? state.selected.item.id : null, function (sel) {
        state.selected = sel;
        refreshSvg();
        renderInspector();
      }));
      if (modeP12Btn) modeP12Btn.setAttribute("aria-pressed", state.mode === "p12" ? "true" : "false");
      if (modeP10Btn) modeP10Btn.setAttribute("aria-pressed", state.mode === "p10" ? "true" : "false");
      applyTransform();
    }

    function zoomBy(delta) {
      state.scale = Math.max(0.65, Math.min(2.6, Math.round((state.scale + delta) * 100) / 100));
      applyTransform();
    }

    var dragging = false;
    var startX = 0;
    var startY = 0;
    function onPointerDown(ev) {
      if (ev.target.closest && ev.target.closest(".erd-node")) return;
      dragging = true;
      startX = ev.clientX - state.tx;
      startY = ev.clientY - state.ty;
      viewport.classList.add("is-dragging");
      if (viewport.setPointerCapture) viewport.setPointerCapture(ev.pointerId);
    }
    function onPointerMove(ev) {
      if (!dragging) return;
      state.tx = ev.clientX - startX;
      state.ty = ev.clientY - startY;
      applyTransform();
    }
    function onPointerUp(ev) {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("is-dragging");
      if (viewport.releasePointerCapture) {
        try { viewport.releasePointerCapture(ev.pointerId); } catch (ignore) { /* noop */ }
      }
    }
    function onWheel(ev) {
      if (!isFullscreen && !ev.ctrlKey) return;
      ev.preventDefault();
      zoomBy(ev.deltaY < 0 ? 0.15 : -0.15);
    }

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("wheel", onWheel, { passive: false });

    modeP12Btn = app.el("button", { type: "button", className: "btn btn-sm erd-mode-btn", "aria-pressed": "true", onClick: function () { state.mode = "p12"; state.selected = null; refreshSvg(); renderInspector(); } }, st.modeP12);
    modeP10Btn = app.el("button", { type: "button", className: "btn btn-sm erd-mode-btn", "aria-pressed": "false", onClick: function () { state.mode = "p10"; state.selected = null; refreshSvg(); renderInspector(); } }, st.modeP10);

    var openFullBtn = !isFullscreen ? app.el("button", {
      type: "button",
      className: "btn btn-sm btn-primary",
      dataset: { testid: "erd-fullscreen-btn" },
      onClick: function () { openFullscreenModal(state.mode, openFullBtn); }
    }, st.fullscreen) : null;

    var toolbar = app.el("div", { className: "erd-toolbar" }, [
      app.el("div", { className: "erd-tool-group" }, [modeP12Btn, modeP10Btn]),
      app.el("div", { className: "erd-tool-group" }, [
        app.el("button", { type: "button", className: "btn btn-sm", "aria-label": st.zoomIn, onClick: function () { zoomBy(0.2); } }, "+"),
        app.el("button", { type: "button", className: "btn btn-sm", "aria-label": st.zoomOut, onClick: function () { zoomBy(-0.2); } }, "−"),
        app.el("button", { type: "button", className: "btn btn-sm", onClick: function () { state.scale = 1; state.tx = 0; state.ty = 0; applyTransform(); } }, st.reset),
        openFullBtn,
        !isFullscreen ? app.el("span", { className: "erd-hint" }, st.wheelHint) : null
      ])
    ]);

    var legend = app.el("div", { className: "erd-legend" }, [
      app.el("span", { className: "erd-legend-item" }, st.entity),
      app.el("span", { className: "erd-legend-item" }, st.relationship),
      app.el("span", { className: "erd-legend-item" }, st.primaryKey),
      app.el("span", { className: "erd-legend-item" }, st.multivalued),
      app.el("span", { className: "erd-legend-item" }, st.derived),
      app.el("span", { className: "erd-legend-item" }, st.totalPart),
      app.el("span", { className: "erd-legend-item" }, "! " + st.discrepancy)
    ]);

    refreshSvg();
    renderInspector();

    return {
      rootEl: app.el("div", { className: isFullscreen ? "erd-modal-layout" : "erd-shell" }, [
        toolbar,
        viewport,
        app.el("div", { className: "erd-bottom-bar" }, [inspector, legend])
      ]),
      cleanup: function () {
        viewport.removeEventListener("pointerdown", onPointerDown);
        viewport.removeEventListener("pointermove", onPointerMove);
        viewport.removeEventListener("pointerup", onPointerUp);
        viewport.removeEventListener("pointercancel", onPointerUp);
        viewport.removeEventListener("wheel", onWheel);
      }
    };
  }

  function openFullscreenModal(mode, returnFocusEl) {
    var modalRoot = root.document.getElementById("modal-root");
    if (!modalRoot) return;
    var st = app.data.STRINGS.erd;
    var inner = createInteractiveViewer(true, mode);

    function close() {
      inner.cleanup();
      root.document.removeEventListener("keydown", onEsc);
      app.clearNode(modalRoot);
      if (returnFocusEl && returnFocusEl.focus) returnFocusEl.focus();
    }
    function onEsc(ev) {
      if (ev.code === "Escape") close();
    }

    var dialog = app.el("div", {
      className: "modal-dialog is-fullscreen",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "erd-modal-title",
      "aria-describedby": "erd-modal-desc"
    }, [
      app.el("div", { className: "modal-head" }, [
        app.el("div", null, [
          app.el("h3", { id: "erd-modal-title", style: "margin:0" }, st.title),
          app.el("span", { id: "erd-modal-desc", className: "sr-only" }, st.inspectorEmpty)
        ]),
        app.el("button", { type: "button", className: "btn btn-sm", onClick: close }, st.exitFullscreen)
      ]),
      app.el("div", { className: "modal-body", style: "display:flex;flex-direction:column;" }, inner.rootEl)
    ]);

    app.clearNode(modalRoot);
    modalRoot.appendChild(app.el("div", {
      className: "modal-overlay",
      onClick: function (ev) { if (ev.target === ev.currentTarget) close(); }
    }, dialog));
    root.document.addEventListener("keydown", onEsc);
  }

  app.components.diagrams["pcc-erd"] = function (caption) {
    var viewer = createInteractiveViewer(false, "p12");
    return app.el("figure", { className: "diagram-figure" }, [
      viewer.rootEl,
      caption ? app.el("figcaption", null, caption) : null
    ]);
  };
})(typeof window !== "undefined" ? window : globalThis);
