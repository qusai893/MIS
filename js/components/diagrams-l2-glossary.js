(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  app.components.diagrams = app.components.diagrams || {};

  function miniCard(title, svgBody, note) {
    return app.el("div", { className: "info-card" }, [
      app.el("h3", null, title),
      app.svgEl("svg", { viewBox: "0 0 260 98", role: "img", "aria-label": title, style: "width:100%;max-width:17rem;margin:0.4rem auto;" }, svgBody),
      app.el("p", { className: "field-label" }, note)
    ]);
  }

  function ovalNode(cx, cy, rx, ry, label, extraClass) {
    return app.svgEl("g", null, [
      app.svgEl("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry, className: "erd-attr-oval " + (extraClass || "") }),
      app.svgEl("text", { x: cx, y: cy + 5, "text-anchor": "middle", className: "erd-text-attr" }, label)
    ]);
  }

  function rectNode(x, y, w, h, label, isWeak) {
    var nodes = [app.svgEl("rect", { x: x, y: y, width: w, height: h, className: "erd-entity-rect" })];
    if (isWeak) nodes.push(app.svgEl("rect", { x: x + 5, y: y + 5, width: w - 10, height: h - 10, fill: "none", stroke: "var(--color-text-inverse)", "stroke-width": "1.6" }));
    nodes.push(app.svgEl("text", { x: x + w / 2, y: y + h / 2 + 5, "text-anchor": "middle", className: "erd-text-inverse", "font-size": "13" }, label));
    return app.svgEl("g", null, nodes);
  }

  function diamondNode(cx, cy, hw, hh, label) {
    var pts = cx + "," + (cy - hh) + " " + (cx + hw) + "," + cy + " " + cx + "," + (cy + hh) + " " + (cx - hw) + "," + cy;
    return app.svgEl("g", null, [
      app.svgEl("polygon", { points: pts, className: "erd-rel-poly" }),
      app.svgEl("text", { x: cx, y: cy + 5, "text-anchor": "middle", className: "erd-text-rel", "font-size": "12.5" }, label)
    ]);
  }

  function renderAttributesGlossary(caption) {
    var grid = app.el("div", { className: "erd-glossary-grid" }, [
      miniCard("1. صفة بسيطة", [
        app.svgEl("line", { x1: "90", y1: "49", x2: "152", y2: "49", className: "erd-link" }),
        rectNode(152, 29, 92, 40, "مالك"),
        ovalNode(58, 49, 36, 22, "اسم")
      ], "قيمة غير متفرعة (اسم / عنوان)."),
      miniCard("2. صفة مركبة", [
        app.svgEl("line", { x1: "130", y1: "46", x2: "100", y2: "74", className: "erd-link" }),
        app.svgEl("line", { x1: "130", y1: "46", x2: "178", y2: "74", className: "erd-link" }),
        app.svgEl("line", { x1: "130", y1: "28", x2: "68", y2: "28", className: "erd-link" }),
        rectNode(12, 10, 62, 34, "مالك"),
        ovalNode(130, 28, 38, 18, "اسم"),
        ovalNode(92, 76, 40, 17, "أول"),
        ovalNode(184, 76, 40, 17, "كنية")
      ], "تتفرع إلى أجزاء (الاسم الأول + الكنية)."),
      miniCard("3. متعددة القيم", [
        app.svgEl("line", { x1: "110", y1: "49", x2: "156", y2: "49", className: "erd-link" }),
        rectNode(156, 29, 90, 40, "مالك"),
        app.svgEl("ellipse", { cx: "66", cy: "49", rx: "48", ry: "26", className: "erd-attr-oval" }),
        app.svgEl("ellipse", { cx: "66", cy: "49", rx: "41", ry: "20", className: "erd-attr-oval" }),
        app.svgEl("text", { x: "66", y: "54", "text-anchor": "middle", className: "erd-text-attr" }, "هاتف")
      ], "بيضاوي مزدوج الحدود (ص5)."),
      miniCard("4. صفة مشتقة", [
        app.svgEl("line", { x1: "108", y1: "49", x2: "156", y2: "49", className: "erd-link" }),
        rectNode(156, 29, 90, 40, "حيوان"),
        ovalNode(64, 49, 46, 24, "عمر", "erd-attr-derived")
      ], "بيضاوي متقطع (تُحسب من الميلاد).")
    ]);
    return app.el("figure", { className: "diagram-figure" }, [grid, caption ? app.el("figcaption", null, caption) : null]);
  }

  function relCard(title, leftEnt, rel, rightEnt, cLeft, cRight, note) {
    return miniCard(title, [
      app.svgEl("line", { x1: "76", y1: "49", x2: "98", y2: "49", className: "erd-link" }),
      app.svgEl("line", { x1: "162", y1: "49", x2: "184", y2: "49", className: "erd-link" }),
      rectNode(12, 30, 64, 38, leftEnt),
      diamondNode(130, 49, 34, 24, rel),
      rectNode(184, 30, 64, 38, rightEnt),
      app.svgEl("text", { x: "86", y: "39", "text-anchor": "middle", className: "erd-text-card", direction: "ltr" }, cLeft),
      app.svgEl("text", { x: "174", y: "39", "text-anchor": "middle", className: "erd-text-card", direction: "ltr" }, cRight)
    ], note);
  }

  function renderCardinalities(caption) {
    var grid = app.el("div", { className: "erd-glossary-grid" }, [
      relCard("1:1 واحد إلى واحد", "قفص", "يملك", "حيوان", "1", "1", "كل وحدة تقابل وحدة واحدة فقط (ص7)."),
      relCard("1:N واحد إلى كثير", "حيوان", "يعالج", "طبيب", "N", "1", "الطبيب يعالج عدة حيوانات (ص7)."),
      relCard("M:N كثير إلى كثير", "مادة", "يدرس", "طالب", "M", "N", "طالب يدرس مواد، ومادة يدرسها طلاب.")
    ]);
    return app.el("figure", { className: "diagram-figure" }, [grid, caption ? app.el("figcaption", null, caption) : null]);
  }

  function renderConstraints(caption) {
    var grid = app.el("div", { className: "erd-glossary-grid" }, [
      miniCard("اشتراك كلي وجزئي (ص8)", [
        app.svgEl("line", { x1: "80", y1: "45", x2: "102", y2: "45", className: "erd-link" }),
        app.svgEl("line", { x1: "80", y1: "53", x2: "102", y2: "53", className: "erd-link" }),
        app.svgEl("line", { x1: "160", y1: "49", x2: "184", y2: "49", className: "erd-link" }),
        rectNode(8, 30, 72, 38, "سجل طبي"),
        diamondNode(130, 49, 32, 24, "يملك"),
        rectNode(184, 30, 68, 38, "طالب"),
        app.svgEl("text", { x: "90", y: "34", "text-anchor": "middle", className: "erd-text-card" }, "1"),
        app.svgEl("text", { x: "172", y: "34", "text-anchor": "middle", className: "erd-text-card" }, "1")
      ], "خط مزدوج جهة السجل (كلي)، ومفرد جهة الطالب (جزئي)."),
      miniCard("كيان ضعيف (ص9)", [
        app.svgEl("line", { x1: "72", y1: "49", x2: "172", y2: "49", className: "erd-link" }),
        rectNode(12, 28, 86, 42, "كيان ضعيف", true),
        ovalNode(196, 49, 52, 24, "مفتاح جزئي"),
        app.svgEl("line", { x1: "166", y1: "56", x2: "226", y2: "56", className: "erd-pk-line", "stroke-dasharray": "4 3" })
      ], "مستطيل مزدوج الحدود + مفتاح جزئي منقط.")
    ]);
    return app.el("figure", { className: "diagram-figure" }, [grid, caption ? app.el("figcaption", null, caption) : null]);
  }

  app.components.diagrams["l2-attributes"] = renderAttributesGlossary;
  app.components.diagrams["l2-cardinalities"] = renderCardinalities;
  app.components.diagrams["l2-constraints"] = renderConstraints;
})(typeof window !== "undefined" ? window : globalThis);
