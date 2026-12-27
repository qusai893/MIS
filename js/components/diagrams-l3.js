(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  app.components.diagrams = app.components.diagrams || {};

  function renderAccessUiMap(caption) {
    var regions = [
      { id: "title", x: 18, y: 12, w: 724, h: 36, label: "شريط العنوان (حفظ وتراجع | الاسم | إغلاق وتصغير)", fill: "var(--color-erd-entity-fill)", inv: true, desc: "ص2: ينقسم لثلاثة أجزاء — أيمن للوصول السريع، أوسط لاسم البرنامج والقاعدة، أيسر لأزرار النافذة." },
      { id: "tabs", x: 18, y: 52, w: 724, h: 32, label: "شريط التبويب: ملف | الرئيسية | إنشاء | بيانات خارجية | أدوات | وظائف إضافية", fill: "var(--color-erd-rel-fill)", inv: true, desc: "ص2: مرتبط ارتباطاً كاملاً بشريط المجموعات ويحتوي زر المساعدة وسهم الإظهار/الإخفاء." },
      { id: "groups", x: 18, y: 88, w: 724, h: 52, label: "شريط المجموعات (يتغير حسب التبويب النشط)", fill: "var(--color-accent-soft)", inv: false, desc: "ص2: أمثلة في الصفحة الرئيسية: طرق عرض، الحافظة، فرز وتصفية، سجلات، بحث، تنسيق النص." },
      { id: "nav", x: 562, y: 146, w: 180, h: 162, label: "جزء التنقل", sub: "الكائنات الـ 6", fill: "var(--color-erd-attr-fill)", inv: false, desc: "ص3–4: الجداول، الاستعلامات، النماذج، التقارير، وحدات الماكرو، وحدات نمطية." },
      { id: "work", x: 18, y: 146, w: 536, h: 162, label: "منطقة العمل على الكائنات", sub: "فتح الجداول والاستعلامات والنماذج والتقارير", fill: "var(--color-bg-surface)", inv: false, desc: "ص3: المساحة التي يُعرض ويُعدّل فيها أي كائن تختاره من جزء التنقل." },
      { id: "status", x: 18, y: 312, w: 724, h: 28, label: "شريط الحالة (Num Lock + أزرار طرق العرض)", fill: "var(--color-bg-subtle)", inv: false, desc: "ص4: يعرض مؤشرات الحالة والتبديل السريع بين طرق العرض." }
    ];
    var infoBox = app.el("div", { className: "info-card", style: "margin-top:0.75rem;", "aria-live": "polite" }, regions[0].desc);
    var svgNodes = regions.map(function (r) {
      var fillTxt = r.inv ? "var(--color-text-inverse)" : "var(--color-text-primary)";
      var group = app.svgEl("g", {
        className: "erd-node",
        role: "button",
        tabindex: "0",
        "aria-label": r.label,
        onClick: function () { infoBox.textContent = r.desc; },
        onKeydown: function (ev) { if (ev.code === "Enter" || ev.code === "Space") { ev.preventDefault(); infoBox.textContent = r.desc; } }
      }, [
        app.svgEl("rect", { x: r.x, y: r.y, width: r.w, height: r.h, rx: "6", fill: r.fill, stroke: "var(--color-erd-entity-stroke)", "stroke-width": "1.8", className: "erd-shape" }),
        app.svgEl("text", { x: r.x + r.w / 2, y: r.y + (r.sub ? r.h / 2 - 4 : r.h / 2 + 5), "text-anchor": "middle", fill: fillTxt, "font-size": "13.5", "font-weight": "700" }, r.label),
        r.sub ? app.svgEl("text", { x: r.x + r.w / 2, y: r.y + r.h / 2 + 16, "text-anchor": "middle", fill: "var(--color-text-secondary)", "font-size": "12" }, r.sub) : null
      ]);
      return group;
    });
    return app.el("figure", { className: "diagram-figure" }, [
      app.svgEl("svg", { viewBox: "0 0 760 352", role: "img", "aria-label": caption || "واجهة Access 2010", style: "width:100%;max-width:48rem;margin:0 auto;" }, svgNodes),
      infoBox,
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  function stepNode(x, y, w, h, title, sub, strong) {
    return app.svgEl("g", null, [
      app.svgEl("rect", { x: x, y: y, width: w, height: h, rx: "8", fill: strong ? "var(--color-erd-entity-fill)" : "var(--color-erd-attr-fill)", stroke: "var(--color-erd-entity-stroke)", "stroke-width": "2" }),
      app.svgEl("text", { x: x + w / 2, y: y + (sub ? 24 : h / 2 + 5), "text-anchor": "middle", fill: strong ? "var(--color-text-inverse)" : "var(--color-text-primary)", "font-size": "13", "font-weight": "700" }, title),
      sub ? app.svgEl("text", { x: x + w / 2, y: y + 44, "text-anchor": "middle", fill: strong ? "var(--color-text-inverse)" : "var(--color-text-secondary)", "font-size": "11.5" }, sub) : null
    ]);
  }

  function arrowDef(id) {
    return app.svgEl("defs", null, app.svgEl("marker", { id: id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, app.svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "var(--color-erd-line)" })));
  }

  function renderQueryTree(caption) {
    var nodes = [
      arrowDef("l3-q-arrow"),
      stepNode(255, 14, 250, 48, "ما المطلوب من الاستعلام؟", "", true),
      app.svgEl("line", { x1: "380", y1: "62", x2: "380", y2: "86", stroke: "var(--color-erd-line)", "stroke-width": "2" }),
      app.svgEl("line", { x1: "98", y1: "86", x2: "662", y2: "86", stroke: "var(--color-erd-line)", "stroke-width": "2" }),
      app.svgEl("line", { x1: "662", y1: "86", x2: "662", y2: "110", stroke: "var(--color-erd-line)", "stroke-width": "2", "marker-end": "url(#l3-q-arrow)" }),
      app.svgEl("line", { x1: "474", y1: "86", x2: "474", y2: "110", stroke: "var(--color-erd-line)", "stroke-width": "2", "marker-end": "url(#l3-q-arrow)" }),
      app.svgEl("line", { x1: "286", y1: "86", x2: "286", y2: "110", stroke: "var(--color-erd-line)", "stroke-width": "2", "marker-end": "url(#l3-q-arrow)" }),
      app.svgEl("line", { x1: "98", y1: "86", x2: "98", y2: "110", stroke: "var(--color-erd-line)", "stroke-width": "2", "marker-end": "url(#l3-q-arrow)" }),
      stepNode(578, 114, 168, 64, "البسيطة", "عرض حقول محددة", false),
      stepNode(390, 114, 168, 64, "الجدولية Crosstab", "صفوف وأعمدة + دالة", false),
      stepNode(202, 114, 168, 64, "البحث عن تكرار", "قيم متكررة بجدول", false),
      stepNode(14, 114, 168, 64, "غير المتطابقات", "سجلات بلا ارتباط (<=>)", false),
      app.svgEl("rect", { x: "180", y: "194", width: "400", height: "40", rx: "20", fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", "stroke-width": "1.6" }),
      app.svgEl("text", { x: "380", y: "219", "text-anchor": "middle", fill: "var(--color-accent-text)", "font-size": "12.5", "font-weight": "700" }, "لربط عدة جداول بعلاقاتها: استخدم تصميم الاستعلامات (ص15)")
    ];
    return app.el("figure", { className: "diagram-figure" }, [
      app.svgEl("svg", { viewBox: "0 0 760 248", role: "img", "aria-label": caption || "اختيار نوع الاستعلام", style: "width:100%;max-width:48rem;margin:0 auto;" }, nodes),
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  function renderFinalizeFlow(caption) {
    var nodes = [
      arrowDef("l3-f-arrow"),
      stepNode(566, 28, 174, 66, "1. الخيارات (1–10)", "قاعدة البيانات الحالية", true),
      stepNode(294, 28, 198, 66, "2. دون إغلاق القاعدة", "ملف ← حفظ ونشر ← ACCDE", false),
      stepNode(22, 28, 198, 66, "3. حفظ وإغلاق نهائي", "ملف .accde جديد", true),
      app.svgEl("line", { x1: "566", y1: "61", x2: "496", y2: "61", stroke: "var(--color-erd-line)", "stroke-width": "2.4", "marker-end": "url(#l3-f-arrow)" }),
      app.svgEl("line", { x1: "294", y1: "61", x2: "224", y2: "61", stroke: "var(--color-erd-line)", "stroke-width": "2.4", "marker-end": "url(#l3-f-arrow)" })
    ];
    return app.el("figure", { className: "diagram-figure" }, [
      app.svgEl("svg", { viewBox: "0 0 760 122", role: "img", "aria-label": caption || "مسار ACCDE", style: "width:100%;max-width:48rem;margin:0 auto;" }, nodes),
      caption ? app.el("figcaption", null, caption) : null
    ]);
  }

  app.components.diagrams["l3-ui-map"] = renderAccessUiMap;
  app.components.diagrams["l3-query-tree"] = renderQueryTree;
  app.components.diagrams["l3-finalize-flow"] = renderFinalizeFlow;
})(typeof window !== "undefined" ? window : globalThis);
