(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  app.components.diagrams = app.components.diagrams || {};

  function markerDef(id) {
    return app.svgEl("defs", null, app.svgEl("marker", {
      id: id,
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "7",
      markerHeight: "7",
      orient: "auto-start-reverse"
    }, app.svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "var(--color-erd-line)" })));
  }

  function svgBox(x, y, w, h, title, sub, isEntity) {
    return app.svgEl("g", null, [
      app.svgEl("rect", {
        x: x, y: y, width: w, height: h, rx: "10",
        fill: isEntity ? "var(--color-erd-entity-fill)" : "var(--color-erd-attr-fill)",
        stroke: isEntity ? "var(--color-erd-entity-stroke)" : "var(--color-erd-attr-stroke)",
        "stroke-width": "2"
      }),
      app.svgEl("text", {
        x: x + w / 2, y: y + (sub ? h / 2 - 4 : h / 2 + 5),
        "text-anchor": "middle",
        fill: isEntity ? "var(--color-text-inverse)" : "var(--color-text-primary)",
        "font-size": "15", "font-weight": "700"
      }, title),
      sub ? app.svgEl("text", {
        x: x + w / 2, y: y + h / 2 + 16,
        "text-anchor": "middle",
        fill: isEntity ? "var(--color-text-inverse)" : "var(--color-text-secondary)",
        "font-size": "12"
      }, sub) : null
    ]);
  }

  function renderCycle(caption) {
    var svg = app.svgEl("svg", {
      viewBox: "0 0 760 220",
      role: "img",
      "aria-label": caption || "دورة مكونات نظام المعلومات",
      style: "width:100%;max-width:46rem;margin:0 auto;"
    }, [
      markerDef("l1-cycle-arrow"),
      svgBox(530, 42, 185, 76, "المدخلات", "Inputs: البيانات الخام", true),
      svgBox(285, 42, 190, 76, "المعالجة", "Processing: التحويل", true),
      svgBox(40, 42, 190, 76, "المخرجات", "Outputs: التقارير", true),
      app.svgEl("line", { x1: "530", y1: "80", x2: "479", y2: "80", stroke: "var(--color-erd-line)", "stroke-width": "2.5", "marker-end": "url(#l1-cycle-arrow)" }),
      app.svgEl("line", { x1: "285", y1: "80", x2: "234", y2: "80", stroke: "var(--color-erd-line)", "stroke-width": "2.5", "marker-end": "url(#l1-cycle-arrow)" }),
      app.svgEl("path", {
        d: "M 135 118 L 135 178 L 622 178 L 622 122",
        fill: "none", stroke: "var(--color-erd-attr-derived)", "stroke-width": "2.5",
        "stroke-dasharray": "7 4", "marker-end": "url(#l1-cycle-arrow)"
      }),
      app.svgEl("rect", { x: "260", y: "156", width: "240", height: "42", rx: "20", fill: "var(--color-erd-badge-bg)", stroke: "var(--color-erd-attr-derived)", "stroke-width": "2" }),
      app.svgEl("text", { x: "380", y: "182", "text-anchor": "middle", fill: "var(--color-text-primary)", "font-size": "13.5", "font-weight": "700" }, "التغذية الراجعة: تصحيح وتحديث")
    ]);
    return app.el("figure", { className: "diagram-figure" }, [
      svg,
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  function renderDataInfo(caption) {
    var svg = app.svgEl("svg", {
      viewBox: "0 0 760 140",
      role: "img",
      "aria-label": caption || "تحويل البيانات إلى معلومات",
      style: "width:100%;max-width:46rem;margin:0 auto;"
    }, [
      markerDef("l1-data-arrow"),
      svgBox(515, 28, 210, 82, "البيانات", "أرقام المبيعات اليومية", false),
      svgBox(295, 38, 170, 62, "المعالجة", "تحليل وتنظيم", true),
      svgBox(35, 28, 210, 82, "المعلومات", "تقرير الاتجاه العام", false),
      app.svgEl("line", { x1: "515", y1: "69", x2: "469", y2: "69", stroke: "var(--color-erd-line)", "stroke-width": "2.5", "marker-end": "url(#l1-data-arrow)" }),
      app.svgEl("line", { x1: "295", y1: "69", x2: "249", y2: "69", stroke: "var(--color-erd-line)", "stroke-width": "2.5", "marker-end": "url(#l1-data-arrow)" })
    ]);
    return app.el("figure", { className: "diagram-figure" }, [
      svg,
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  function renderPyramid(caption) {
    var layers = [
      { pts: "380,18 475,78 285,78", label: "ESS", sub: "الإدارة العليا", fill: "var(--color-erd-entity-fill)", inv: true },
      { pts: "281,84 479,84 542,140 218,140", label: "DSS", sub: "دعم القرار", fill: "var(--color-erd-rel-fill)", inv: true },
      { pts: "214,146 546,146 610,202 150,202", label: "MIS", sub: "المعلومات الإدارية", fill: "var(--color-accent-soft)", inv: false },
      { pts: "146,208 614,208 678,264 82,264", label: "TPS", sub: "نظم تشغيلية", fill: "var(--color-erd-attr-fill)", inv: false }
    ];
    var children = layers.map(function (l, idx) {
      var cy = 62 + idx * 62;
      var textFill = l.inv ? "var(--color-text-inverse)" : "var(--color-text-primary)";
      return app.svgEl("g", null, [
        app.svgEl("polygon", { points: l.pts, fill: l.fill, stroke: "var(--color-erd-entity-stroke)", "stroke-width": "2" }),
        app.svgEl("text", { x: "380", y: cy - (idx === 0 ? 4 : 8), "text-anchor": "middle", fill: textFill, "font-size": "14", "font-weight": "700", direction: "ltr" }, l.label),
        app.svgEl("text", { x: "380", y: cy + (idx === 0 ? 11 : 12), "text-anchor": "middle", fill: textFill, "font-size": "13", "font-weight": "600" }, l.sub)
      ]);
    });
    var svg = app.svgEl("svg", {
      viewBox: "0 0 760 280",
      role: "img",
      "aria-label": caption || "هرم أنواع نظم المعلومات",
      style: "width:100%;max-width:44rem;margin:0 auto;"
    }, children);
    return app.el("figure", { className: "diagram-figure" }, [
      svg,
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  app.components.diagrams["l1-cycle"] = renderCycle;
  app.components.diagrams["l1-data-info"] = renderDataInfo;
  app.components.diagrams["l1-pyramid"] = renderPyramid;
})(typeof window !== "undefined" ? window : globalThis);
