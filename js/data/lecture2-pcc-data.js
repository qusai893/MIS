(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};

  var ENTITIES = [
    { id: "owner", label: "مالك الحيوان", x: 830, y: 175, w: 156, h: 58, info: "كيان قوي يمثل صاحب الحيوان في المركز. مفتاحه الأساسي: رقم.", source: "ص 10 و12" },
    { id: "supervisor", label: "مسؤول", labelP10: "مسؤول عن الحيوان", x: 830, y: 360, w: 172, h: 58, info: "كيان قوي يمثل المشرف المسؤول عن الحيوانات. مفتاحه الأساسي: رقم.", source: "ص 10 (الاسم الكامل) وص 12 (مسؤول)" },
    { id: "doctor", label: "طبيب", x: 830, y: 545, w: 156, h: 58, info: "كيان قوي يمثل الطبيب البيطري المعالج. مفتاحه الأساسي: رقم.", source: "ص 10 و12" },
    { id: "animal", label: "حيوان", x: 285, y: 360, w: 156, h: 58, info: "كيان قوي (له مفتاحه Tag) رغم اشتراكه الكلي مع المالك لأنه لا يُقبل حيوان دون مالك.", source: "ص 10 و12" }
  ];

  var RELATIONSHIPS = [
    { id: "owns", label: "يملك", x: 565, y: 175, hw: 58, hh: 38, from: "owner", to: "animal", cardFrom: "1", cardTo: "N", totalTo: true, info: "المالك الواحد قد يملك عدة حيوانات (1:N)، وكل حيوان لا بد أن يرتبط بمالك (اشتراك كلي من جهة الحيوان بخط مزدوج).", source: "ص 10 و12" },
    { id: "supervises", label: "يشرف", x: 565, y: 360, hw: 58, hh: 38, from: "supervisor", to: "animal", cardFrom: "1", cardTo: "M", totalTo: false, info: "المسؤول الواحد يشرف على عدة حيوانات (1:M في رسم ص12). الخط مفرد من الجهتين.", source: "ص 10 و12" },
    { id: "treats", label: "يعالج", x: 565, y: 545, hw: 58, hh: 38, from: "doctor", to: "animal", cardFrom: "1", cardToP12: "N1", cardToP10: "N", totalTo: false, discrepancy: true, info: "الطبيب الواحد يعالج عدة حيوانات (1:N كما في ص7). رسم ص12 كتب «N1» وهو سهو مطبعي واضح عن «N».", source: "ص 7 وص 12" }
  ];

  var ATTRIBUTES = [
    { id: "owner-id", entity: "owner", label: "رقم", x: 735, y: 68, rx: 52, ry: 26, kind: "pk", info: "مفتاح أساسي يميز كل مالك حيوان بطريقة وحيدة." },
    { id: "owner-name", entity: "owner", label: "اسم", x: 865, y: 68, rx: 52, ry: 26, kind: "simple", info: "صفة بسيطة تمثل اسم المالك." },
    { id: "owner-addr", entity: "owner", label: "عنوان", x: 1025, y: 118, rx: 54, ry: 26, kind: "simple", info: "صفة بسيطة تمثل عنوان المالك (كما رُسمت في ص4 وص12)." },
    { id: "owner-phone", entity: "owner", label: "هاتف", labelP10: "رقم هاتف", x: 1035, y: 205, rx: 60, ry: 31, kind: "multi", info: "صفة متعددة القيم (بيضاوي مزدوج) لأن المالك قد يملك أكثر من رقم هاتف." },

    { id: "sup-id", entity: "supervisor", label: "رقم", x: 1025, y: 298, rx: 52, ry: 26, kind: "pk", info: "مفتاح أساسي يميز كل مسؤول عن الحيوان." },
    { id: "sup-name", entity: "supervisor", label: "اسم", x: 1025, y: 368, rx: 52, ry: 26, kind: "simple", info: "صفة بسيطة تمثل اسم المسؤول." },
    { id: "sup-salary", entity: "supervisor", label: "راتب", x: 1025, y: 438, rx: 52, ry: 26, kindP12: "derived", kindP10: "simple", discrepancy: true, info: "تباين مصدري: رُسمت في ص12 ببيضاوي منقط (مشتقة) دون بيان سبب الاشتقاق، بينما وردت كصفة عادية في نص ص10." },

    { id: "doc-id", entity: "doctor", label: "رقم", x: 735, y: 648, rx: 52, ry: 26, kind: "pk", info: "مفتاح أساسي يميز كل طبيب." },
    { id: "doc-name", entity: "doctor", label: "اسم", x: 865, y: 648, rx: 52, ry: 26, kind: "simple", info: "صفة بسيطة تمثل اسم الطبيب." },
    { id: "doc-spec", entity: "doctor", label: "اختصاص", x: 1025, y: 578, rx: 54, ry: 26, kind: "simple", info: "صفة بسيطة تمثل اختصاص الطبيب البيطري." },

    { id: "ani-tag", entity: "animal", label: "Tag", x: 220, y: 215, rx: 54, ry: 26, kind: "pk", ltr: true, info: "مفتاح أساسي (Tag) يميز كل حيوان في المركز بطريقة وحيدة." },
    { id: "ani-name", entity: "animal", label: "اسم", x: 350, y: 215, rx: 52, ry: 26, kind: "simple", info: "صفة بسيطة تمثل اسم الحيوان." },
    { id: "ani-cage", entity: "animal", label: "رقم قفص", x: 105, y: 290, rx: 56, ry: 26, kind: "simple", info: "صفة للحيوان في PCC (بخلاف ص7 التي عرضت القفص ككيان مستقل)." },
    { id: "ani-age", entity: "animal", label: "عمر", x: 105, y: 415, rx: 52, ry: 26, kind: "derived", info: "صفة مشتقة (بيضاوي منقط) تُحسب من تاريخ ميلاد الحيوان (ص5)." },
    { id: "ani-extra", entity: "animal", labelP12: "بلاد المنشأ", labelP10: "تاريخ ميلاد", x: 220, y: 505, rx: 60, ry: 28, kind: "simple", discrepancy: true, info: "تباين مصدري: رسم ص12 يعرض «بلاد المنشأ» ولا يرسم «تاريخ ميلاد» رغم وجود «تاريخ ميلاد» في نص ص10 لاشتقاق العمر!" }
  ];

  app.data.pccErd = {
    viewBox: { w: 1160, h: 720 },
    entities: ENTITIES,
    relationships: RELATIONSHIPS,
    attributes: ATTRIBUTES
  };
})(typeof window !== "undefined" ? window : globalThis);
