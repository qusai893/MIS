# نظم معلومات

- **تاريخ الجمع:** `2026-12-27 17:42:10`
- **الملفات المضمّنة:** 41 | **الأسطر:** 5,633 | **الحجم:** 271,141 بايت
- **الملفات المستبعدة:** file_too_large: 3، self_or_symlink: 1

## هيكل المشروع
```text
├── css/
│   ├── base.css
│   ├── components.css
│   ├── erd.css
│   ├── layout.css
│   ├── motion.css
│   ├── quiz.css
│   └── tokens.css
├── js/
│   ├── components/
│   │   ├── blocks.js
│   │   ├── diagrams-l1.js
│   │   ├── diagrams-l2-glossary.js
│   │   ├── diagrams-l3.js
│   │   ├── erd-viewer.js
│   │   ├── header.js
│   │   ├── lecture-view.js
│   │   ├── quiz-engine.js
│   │   ├── quiz-view.js
│   │   ├── search-modal.js
│   │   └── toc.js
│   ├── core/
│   │   ├── arabic.js
│   │   ├── namespace.js
│   │   ├── router.js
│   │   ├── shortcuts.js
│   │   ├── storage.js
│   │   └── store.js
│   ├── data/
│   │   ├── flashcards.js
│   │   ├── lecture1.js
│   │   ├── lecture2-pcc-data.js
│   │   ├── lecture2.js
│   │   ├── lecture3-part1.js
│   │   ├── lecture3-part2.js
│   │   ├── quiz-lecture1.js
│   │   ├── quiz-lecture2.js
│   │   ├── quiz-lecture3.js
│   │   └── strings.js
│   └── app.js
├── tests/
│   ├── test_core.js
│   ├── test_erd.js
│   ├── test_quiz.js
│   └── verify_static.py
├── index.html
└── README.md
```

## الأكواد

### `README.md` (39 سطر)
````markdown
# ملخص نظم المعلومات — موقع دراسي تفاعلي

تطبيق ويب عربي من صفحة واحدة (SPA) يعمل مباشرةً من المتصفح دون خادم خلفي أو خطوة بناء أو إنترنت، ويغطي المحاضرات الثلاث الكاملة (48 صفحة):

1. **المحاضرة الأولى (16 صفحة):** نظم المعلومات الإدارية (MIS).
2. **المحاضرة الثانية (13 صفحة):** مخطط الكيانات والعلاقات (ERD) + **مخطط PCC التفاعلي اليدوي (SVG)**.
3. **المحاضرة الثالثة (19 صفحة):** Microsoft Access 2010 + خطوات عملية + مقارنة `.accdb` و `.accde`.
4. **الاختبارات والمراجعة:** 54 سؤالاً (اختيار متعدد، صح/خطأ، كلاسيكي، تطبيقي) بـ 3 مستويات صعوبة + 21 بطاقة مراجعة متباعدة (Leitner).

## طريقة التشغيل

افتح الملف `index.html` مباشرةً بنقرتين في أي متصفح حديث (Chrome / Edge / Firefox).

## اختصارات لوحة المفاتيح

| الاختصار | الوظيفة |
|---|---|
| `1` / `2` / `3` / `4` | التنقل بين المحاضرات والاختبارات |
| `D` | التبديل بين الوضع الفاتح والداكن |
| `Ctrl + K` أو `/` | فتح البحث السريع |
| `Esc` | إغلاق النوافذ أو درج الفهرس |
| `←` / `→` | التنقل بين الأسئلة داخل الاختبار |

## بنية المشروع

* `css/`: المتغيرات اللونية (`tokens.css`) والأنماط العامة (`base`, `layout`, `components`, `erd`, `quiz`, `motion`).
* `js/core/`: النطاق العام، التخزين الآمن، تطبيع العربية، التوجيه، الاختصارات، وإدارة الحالة.
* `js/data/`: النصوص المركزية، بيانات المحاضرات الثلاث، إحداثيات PCC، بنوك الأسئلة، والبطاقات.
* `js/components/`: المكونات التفاعلية ومخططات SVG والاختبارات والبحث.
* `tests/`: فحوصات الجودة الساكنة واختبارات الوحدة.

## التحقق والاختبار

```bash
python tests/verify_static.py --phase 5
node tests/test_core.js
node tests/test_erd.js
node tests/test_quiz.js
```
````

### `index.html` (61 سطر)
```html
<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MIS · ERD · Access 2010</title>
  <meta name="description" content="MIS, ERD, Microsoft Access 2010">
  <script>try{var t=localStorage.getItem('mis_study_theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/erd.css">
  <link rel="stylesheet" href="css/quiz.css">
  <link rel="stylesheet" href="css/motion.css">
</head>
<body>
  <a id="skip-link" class="skip-link" href="#app-main"></a>
  <header id="app-header" class="site-header" role="banner"></header>
  <div id="storage-banner" class="notice-strip" role="status" aria-live="polite" hidden></div>
  <div class="app-shell">
    <aside id="app-toc" class="toc-sidebar" aria-label="TOC" hidden></aside>
    <main id="app-main" class="main-content" tabindex="-1" role="main"></main>
  </div>
  <footer id="app-footer" class="site-footer" role="contentinfo"></footer>
  <div id="modal-root"></div>
  <div id="toast-root" class="toast-region" role="status" aria-live="polite"></div>

  <script src="js/core/namespace.js"></script>
  <script src="js/core/storage.js"></script>
  <script src="js/core/arabic.js"></script>
  <script src="js/core/router.js"></script>
  <script src="js/core/shortcuts.js"></script>
  <script src="js/core/store.js"></script>
  <script src="js/data/strings.js"></script>
  <script src="js/data/lecture1.js"></script>
  <script src="js/data/lecture2.js"></script>
  <script src="js/data/lecture2-pcc-data.js"></script>
  <script src="js/data/lecture3-part1.js"></script>
  <script src="js/data/lecture3-part2.js"></script>
  <script src="js/data/quiz-lecture1.js"></script>
  <script src="js/data/quiz-lecture2.js"></script>
  <script src="js/data/quiz-lecture3.js"></script>
  <script src="js/data/flashcards.js"></script>
  <script src="js/components/blocks.js"></script>
  <script src="js/components/header.js"></script>
  <script src="js/components/toc.js"></script>
  <script src="js/components/diagrams-l1.js"></script>
  <script src="js/components/diagrams-l2-glossary.js"></script>
  <script src="js/components/erd-viewer.js"></script>
  <script src="js/components/diagrams-l3.js"></script>
  <script src="js/components/lecture-view.js"></script>
  <script src="js/components/quiz-engine.js"></script>
  <script src="js/components/quiz-view.js"></script>
  <script src="js/components/search-modal.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### `css/base.css` (133 سطر)
```css
/* Base reset, RTL typography, BiDi isolation, and focus accessibility */
*, *::before, *::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--header-height) + var(--space-5));
  background-color: var(--color-bg-canvas);
  color: var(--color-text-primary);
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  background-color: var(--color-bg-canvas);
  color: var(--color-text-primary);
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

h1, h2, h3, h4 {
  margin: 0 0 var(--space-3);
  line-height: var(--leading-tight);
  font-weight: 700;
  color: var(--color-text-primary);
}

p {
  margin: 0 0 var(--space-3);
  color: var(--color-text-secondary);
}

ul, ol {
  margin: 0 0 var(--space-3);
  padding-inline-start: var(--space-6);
}

li {
  margin-bottom: var(--space-2);
}

a {
  color: var(--color-accent-text);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

button, input, select, textarea {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

img, svg {
  max-width: 100%;
  display: block;
}

:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.ltr-token {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.9em;
  padding: 0 0.28em;
  border-radius: var(--radius-sm);
  background-color: var(--color-bg-code);
  color: var(--color-text-primary);
  white-space: nowrap;
}

.ltr-inline {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
}

.skip-link {
  position: fixed;
  top: -100px;
  inset-inline-start: var(--space-4);
  z-index: var(--z-toast);
  background-color: var(--color-accent);
  color: var(--color-text-inverse);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font-weight: 600;
}

.skip-link:focus {
  top: var(--space-3);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

* {
  scrollbar-width: thin;
  scrollbar-color: var(--color-scrollbar-thumb) var(--color-scrollbar-track);
}
```

### `css/components.css` (340 سطر)
```css
/* Reusable UI primitives: buttons, cards, tables, callouts, steps, modal, print */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
}

.btn:hover { background-color: var(--color-bg-subtle); }

.btn-primary {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-text-inverse);
}

.btn-primary:hover { background-color: var(--color-accent-hover); }

.btn-icon {
  min-width: 2.5rem;
  padding: var(--space-2);
}

.btn-ghost {
  border-color: transparent;
  background: transparent;
}

.btn-sm {
  min-height: 2.1rem;
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-xs);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0.15rem var(--space-2);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: 600;
  background-color: var(--color-bg-subtle);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
}

.badge-accent { background-color: var(--color-accent-soft); color: var(--color-accent-text); border-color: transparent; }
.badge-success { background-color: var(--color-success-soft); color: var(--color-success); border-color: transparent; }
.badge-warning { background-color: var(--color-warning-soft); color: var(--color-warning); border-color: transparent; }

.lecture-hero {
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  margin-bottom: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.lecture-hero h1 { font-size: var(--text-2xl); margin-bottom: var(--space-2); }
.lecture-meta { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-3); }

.topic-section {
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  margin-bottom: var(--space-5);
  box-shadow: var(--shadow-sm);
}

.topic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.topic-head h2 { font-size: var(--text-xl); margin: 0; }

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: var(--space-4);
  margin: var(--space-4) 0;
}

.info-card {
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}

.info-card h3 { font-size: var(--text-md); margin-bottom: var(--space-2); color: var(--color-accent-text); }
.info-card p:last-child, .info-card ul:last-child { margin-bottom: 0; }

.callout {
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin: var(--space-4) 0;
  border: 1px solid var(--color-border);
  border-inline-start: 4px solid var(--color-info);
  background-color: var(--color-info-soft);
}

.callout-title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: 700;
  font-size: var(--text-sm);
  margin-bottom: var(--space-2);
  color: var(--color-text-primary);
}

.callout p:last-child, .callout ul:last-child { margin-bottom: 0; }
.callout--important { border-inline-start-color: var(--color-accent); background-color: var(--color-accent-soft); }
.callout--warning { border-inline-start-color: var(--color-warning); background-color: var(--color-warning-soft); }
.callout--example { border-inline-start-color: var(--color-success); background-color: var(--color-success-soft); }
.callout--danger { border-inline-start-color: var(--color-danger); background-color: var(--color-danger-soft); }

.table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin: var(--space-4) 0;
  background-color: var(--color-bg-surface);
}

.data-table { width: 100%; border-collapse: collapse; min-width: 30rem; font-size: var(--text-sm); }
.data-table th, .data-table td {
  padding: var(--space-3) var(--space-4);
  text-align: start;
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}
.data-table thead th {
  background-color: var(--color-bg-subtle);
  color: var(--color-text-primary);
  font-weight: 700;
  white-space: nowrap;
}
.data-table tbody tr:nth-child(even) { background-color: var(--color-table-stripe); }
.data-table tbody tr:hover { background-color: var(--color-table-hover); }
.data-table tbody tr:last-child td { border-bottom: 0; }

.process-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin: var(--space-4) 0;
  background-color: var(--color-bg-canvas);
}

.process-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.process-steps { counter-reset: step; list-style: none; padding: 0; margin: var(--space-3) 0; }
.process-steps li {
  counter-increment: step;
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-2) 0;
}
.process-steps li::before {
  content: counter(step);
  width: 1.65rem;
  height: 1.65rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-accent);
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.accordion-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin: var(--space-3) 0;
  background-color: var(--color-bg-surface);
  overflow: hidden;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 0;
  background-color: var(--color-bg-subtle);
  font-weight: 600;
  text-align: start;
}

.accordion-panel { padding: var(--space-4); border-top: 1px solid var(--color-border); }
.accordion-panel[hidden] { display: none; }

.topic-footer-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: var(--color-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.modal-dialog {
  width: min(100%, 42rem);
  max-height: 86vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.modal-dialog.is-fullscreen { width: 96vw; height: 92vh; max-height: 92vh; }
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.modal-body { padding: var(--space-4); overflow-y: auto; flex: 1; }

.search-input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  margin-bottom: var(--space-3);
}

.search-result {
  width: 100%;
  text-align: start;
  display: block;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-surface);
  margin-bottom: var(--space-2);
}
.search-result:hover { background-color: var(--color-accent-soft); border-color: var(--color-accent); }
.search-mark { background-color: var(--color-highlight-bg); color: var(--color-highlight-text); padding: 0 2px; border-radius: 2px; }

.toast-region {
  position: fixed;
  bottom: var(--space-5);
  inset-inline-start: var(--space-5);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  pointer-events: none;
}

.toast {
  background-color: var(--color-text-primary);
  color: var(--color-bg-surface);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  box-shadow: var(--shadow-md);
}

.diagram-figure {
  margin: var(--space-4) 0;
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-erd-bg);
  overflow-x: auto;
}
.diagram-figure figcaption { margin-top: var(--space-2); font-size: var(--text-xs); color: var(--color-text-muted); text-align: center; }

.empty-state {
  text-align: center;
  padding: var(--space-8) var(--space-4);
  color: var(--color-text-muted);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
}

@media (max-width: 640px) {
  .lecture-hero, .topic-section { padding: var(--space-4); }
  .lecture-hero h1 { font-size: var(--text-xl); }
}

@media print {
  .site-header, .toc-sidebar, .site-footer, .topic-footer-nav, .mobile-toc-btn, .toast-region, .modal-overlay, .erd-toolbar { display: none !important; }
  body { background-color: var(--color-print-bg); color: var(--color-print-ink); }
  .app-shell { display: block; padding: 0; max-width: none; }
  .topic-section, .lecture-hero { box-shadow: none; break-inside: avoid; border-color: var(--color-print-ink); }
}
```

### `css/erd.css` (173 سطر)
```css
/* Interactive SVG ERD viewer, notation cards, legend, and inspector */
.erd-shell {
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  background-color: var(--color-erd-bg);
  overflow: hidden;
  margin: var(--space-4) 0;
}

.erd-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3);
  background-color: var(--color-bg-subtle);
  border-bottom: 1px solid var(--color-border);
}

.erd-tool-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.erd-mode-btn[aria-pressed="true"] {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-text-inverse);
}

.erd-hint {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-inline-start: var(--space-2);
}

.erd-viewport {
  position: relative;
  width: 100%;
  height: 29rem;
  overflow: hidden;
  touch-action: none;
  cursor: grab;
  background-color: var(--color-erd-bg);
  background-image:
    linear-gradient(to right, var(--color-erd-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--color-erd-grid) 1px, transparent 1px);
  background-size: 28px 28px;
}

.erd-viewport.is-dragging { cursor: grabbing; }
.erd-viewport.is-fullscreen { height: 100%; min-height: 24rem; flex: 1; }

.erd-stage {
  width: 100%;
  height: 100%;
  transform-origin: center center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.erd-svg {
  width: 100%;
  height: 100%;
  max-width: none;
  user-select: none;
}

.erd-node { cursor: pointer; }
.erd-node:focus-visible { outline: none; }
.erd-node:focus-visible .erd-shape,
.erd-node.is-selected .erd-shape {
  stroke: var(--color-erd-selected);
  stroke-width: 3.5;
}

.erd-entity-rect {
  fill: var(--color-erd-entity-fill);
  stroke: var(--color-erd-entity-stroke);
  stroke-width: 2;
}

.erd-rel-poly {
  fill: var(--color-erd-rel-fill);
  stroke: var(--color-erd-rel-stroke);
  stroke-width: 2;
}

.erd-attr-oval {
  fill: var(--color-erd-attr-fill);
  stroke: var(--color-erd-attr-stroke);
  stroke-width: 2;
}

.erd-attr-derived {
  stroke: var(--color-erd-attr-derived);
  stroke-dasharray: 6 4;
}

.erd-attr-discrepancy {
  stroke: var(--color-warning);
  stroke-dasharray: 4 3;
  stroke-width: 2.5;
}

.erd-link {
  stroke: var(--color-erd-line);
  stroke-width: 2;
  fill: none;
}

.erd-link-total { stroke-width: 2.2; }

.erd-badge-bg {
  fill: var(--color-erd-badge-bg);
  stroke: var(--color-border-strong);
  stroke-width: 1;
}

.erd-text-inverse { fill: var(--color-text-inverse); font-weight: 700; font-size: 16px; }
.erd-text-rel { fill: var(--color-text-inverse); font-weight: 700; font-size: 15px; }
.erd-text-attr { fill: var(--color-text-primary); font-weight: 600; font-size: 13.5px; }
.erd-text-card { fill: var(--color-text-primary); font-weight: 700; font-size: 13px; }
.erd-pk-line { stroke: var(--color-text-primary); stroke-width: 1.5; }
.erd-diff-tag { fill: var(--color-warning); font-weight: 700; font-size: 11px; }

.erd-bottom-bar {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: var(--space-4);
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.erd-inspector {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3);
  background-color: var(--color-bg-subtle);
}

.erd-inspector h4 { font-size: var(--text-sm); margin-bottom: var(--space-2); }
.erd-legend { display: flex; flex-wrap: wrap; gap: var(--space-2); align-content: flex-start; }
.erd-legend-item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg-canvas);
}

.erd-glossary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: var(--space-3);
  margin: var(--space-4) 0;
}

.erd-modal-layout { display: flex; flex-direction: column; height: 100%; gap: var(--space-3); }

@media (max-width: 820px) {
  .erd-bottom-bar { grid-template-columns: 1fr; }
  .erd-viewport { height: 22rem; }
}
```

### `css/layout.css` (251 سطر)
```css
/* Responsive shell: sticky header, collapsible desktop TOC, mobile drawer */
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  min-height: var(--header-height);
  background-color: var(--color-bg-header);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.header-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-2) var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: var(--header-height);
}

.brand-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border: 0;
  background: transparent;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: var(--text-md);
  color: var(--color-text-primary);
  white-space: nowrap;
}

.brand-mark {
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-md);
  background-color: var(--color-accent);
  color: var(--color-text-inverse);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: var(--text-xs);
  flex-shrink: 0;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 1px;
}

.main-nav::-webkit-scrollbar { display: none; }

.nav-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-3);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-secondary);
  font-weight: 600;
  font-size: var(--text-sm);
  white-space: nowrap;
  flex-shrink: 0;
}

.nav-tab:hover {
  background-color: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.nav-tab[aria-current="page"] {
  background-color: var(--color-accent-soft);
  color: var(--color-accent-text);
  border-color: var(--color-border-strong);
}

.header-actions {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
}

.app-shell {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: var(--space-6);
  padding: var(--space-5) var(--space-4) var(--space-10);
}

.toc-sidebar {
  position: sticky;
  top: calc(var(--header-height) + var(--space-4));
  width: var(--toc-width);
  flex-shrink: 0;
  max-height: calc(100vh - var(--header-height) - var(--space-8));
  overflow-y: auto;
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  box-shadow: var(--shadow-sm);
}

.toc-sidebar[hidden] { display: none; }

.toc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.toc-title { font-size: var(--text-sm); margin: 0; }

.toc-progress-bar {
  height: 0.45rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-bg-subtle);
  overflow: hidden;
  margin-bottom: var(--space-3);
}

.toc-progress-fill {
  height: 100%;
  background-color: var(--color-accent);
  border-radius: var(--radius-pill);
}

.toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.toc-link {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  text-align: start;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  min-height: 2.35rem;
}

.toc-link:hover {
  background-color: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.toc-link.is-active {
  background-color: var(--color-accent-soft);
  color: var(--color-accent-text);
  font-weight: 600;
  border-color: var(--color-border-strong);
}

.main-content {
  flex: 1;
  min-width: 0;
  max-width: var(--content-max);
  width: 100%;
}

.main-content.is-wide { max-width: 100%; }

.site-footer {
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.footer-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.notice-strip {
  background-color: var(--color-warning-soft);
  color: var(--color-warning);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-sm);
  text-align: center;
}

.mobile-toc-btn { display: none; }

@media (max-width: 1024px) {
  .app-shell { flex-direction: column; gap: var(--space-4); padding: var(--space-4) var(--space-3) var(--space-8); }
  .mobile-toc-btn { display: inline-flex; }
  .toc-sidebar {
    position: fixed;
    top: 0;
    inset-inline-start: 0;
    bottom: 0;
    z-index: var(--z-drawer);
    width: min(86vw, 20rem);
    max-height: 100vh;
    border-radius: 0;
    box-shadow: var(--shadow-lg);
    transform: translateX(100%);
  }
  .toc-sidebar.is-drawer-open { display: block; transform: translateX(0); }
  .toc-backdrop {
    position: fixed;
    inset: 0;
    z-index: calc(var(--z-drawer) - 1);
    background-color: var(--color-backdrop);
  }
}

@media (max-width: 720px) {
  .header-inner { flex-wrap: wrap; padding: var(--space-2) var(--space-3); }
  .main-nav { order: 3; width: 100%; border-top: 1px solid var(--color-border); padding-top: var(--space-2); }
  .action-label { display: none; }
}
```

### `css/motion.css` (53 سطر)
```css
/* Subtle, functional transitions respecting prefers-reduced-motion */
.nav-tab,
.toc-link,
.btn,
.search-result,
.quiz-option,
.info-card,
.accordion-trigger {
  transition: background-color var(--duration-fast) var(--ease-standard),
              border-color var(--duration-fast) var(--ease-standard),
              color var(--duration-fast) var(--ease-standard),
              transform var(--duration-fast) var(--ease-standard),
              box-shadow var(--duration-fast) var(--ease-standard);
}

.toc-sidebar {
  transition: transform var(--duration-normal) var(--ease-standard);
}

.toc-progress-fill {
  transition: width var(--duration-normal) var(--ease-standard);
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

@keyframes viewEnter {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.view-enter {
  animation: viewEnter var(--duration-normal) var(--ease-standard);
}

.modal-overlay {
  animation: fadeIn var(--duration-fast) var(--ease-standard);
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### `css/quiz.css` (184 سطر)
```css
/* Exam workspace, filter bar, interactive options, results, and Leitner cards */
.quiz-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-3);
}

.quiz-tab[aria-selected="true"] {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-text-inverse);
}

.quiz-filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-5);
}

.field-group { display: flex; flex-direction: column; gap: var(--space-1); }
.field-label { font-size: var(--text-xs); font-weight: 700; color: var(--color-text-secondary); }

.field-select {
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-canvas);
  color: var(--color-text-primary);
}

.quiz-card {
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.quiz-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.quiz-prompt { font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-4); line-height: var(--leading-normal); }

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.quiz-option {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-canvas);
  text-align: start;
  font-weight: 500;
  min-height: 3rem;
}

.quiz-option:hover:not(:disabled) {
  border-color: var(--color-accent);
  background-color: var(--color-accent-soft);
}

.quiz-option.is-selected { border-color: var(--color-accent); background-color: var(--color-accent-soft); }
.quiz-option.is-correct { border-color: var(--color-success); background-color: var(--color-success-soft); color: var(--color-success); font-weight: 700; }
.quiz-option.is-wrong { border-color: var(--color-danger); background-color: var(--color-danger-soft); color: var(--color-danger); font-weight: 700; }

.quiz-status-tag {
  font-size: var(--text-xs);
  font-weight: 700;
  padding: 0.15rem var(--space-2);
  border-radius: var(--radius-pill);
  border: 1px solid currentColor;
  flex-shrink: 0;
}

.quiz-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.quiz-progress-track {
  height: 0.5rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-bg-subtle);
  overflow: hidden;
  margin-bottom: var(--space-4);
}

.quiz-progress-bar { height: 100%; background-color: var(--color-accent); }

.score-panel {
  text-align: center;
  padding: var(--space-6);
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-5);
}

.score-number { font-size: var(--text-2xl); font-weight: 700; color: var(--color-accent-text); margin: var(--space-2) 0; }

.review-item {
  border: 1px solid var(--color-border);
  border-inline-start: 4px solid var(--color-danger);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  background-color: var(--color-bg-surface);
  margin-bottom: var(--space-3);
}

.flashcard-wrap {
  max-width: 42rem;
  margin: 0 auto;
}

.flashcard-box {
  min-height: 16rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: var(--space-6);
  border: 2px solid var(--color-border-strong);
  border-radius: var(--radius-xl);
  background-color: var(--color-bg-surface);
  box-shadow: var(--shadow-md);
  margin-bottom: var(--space-4);
}

.flashcard-box.is-flipped { border-color: var(--color-accent); background-color: var(--color-accent-soft); }
.flashcard-text { font-size: var(--text-lg); font-weight: 700; text-align: center; margin: var(--space-5) 0; line-height: var(--leading-relaxed); }

.flashcard-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.history-list { display: flex; flex-direction: column; gap: var(--space-2); margin-top: var(--space-3); }
.history-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-subtle);
  font-size: var(--text-sm);
}

@media (max-width: 640px) {
  .quiz-card, .score-panel, .flashcard-box { padding: var(--space-4); }
  .quiz-prompt { font-size: var(--text-md); }
}
```

### `css/tokens.css` (161 سطر)
```css
/* Single source of truth for all colors, typography, spacing, radii, and elevation */
:root {
  color-scheme: light;
  --color-bg-canvas: #F6F7F4;
  --color-bg-surface: #FFFFFF;
  --color-bg-elevated: #FFFFFF;
  --color-bg-subtle: #ECEFE9;
  --color-bg-header: rgba(255, 255, 255, 0.94);
  --color-bg-code: #EEF2F5;
  --color-backdrop: rgba(19, 30, 38, 0.56);

  --color-text-primary: #1C2933;
  --color-text-secondary: #435461;
  --color-text-muted: #5A6B78;
  --color-text-inverse: #FFFFFF;

  --color-border: #D7DDD6;
  --color-border-strong: #B4C0B7;

  --color-accent: #1B5E73;
  --color-accent-hover: #14495A;
  --color-accent-soft: #E3F0F4;
  --color-accent-text: #144B5C;

  --color-success: #1E6B47;
  --color-success-soft: #E3F2EA;
  --color-warning: #8A5300;
  --color-warning-soft: #FBF1DF;
  --color-danger: #A62C2B;
  --color-danger-soft: #FBE7E7;
  --color-info: #1E5786;
  --color-info-soft: #E5EFF8;

  --color-focus-ring: #1E6FA8;
  --color-table-stripe: #F2F5F1;
  --color-table-hover: #E7EEF0;
  --color-highlight-bg: #FDE99E;
  --color-highlight-text: #1C2933;
  --color-scrollbar-track: #ECEFE9;
  --color-scrollbar-thumb: #B6C2BC;

  --color-erd-bg: #FAFBF8;
  --color-erd-grid: #E3E8E1;
  --color-erd-entity-fill: #1B5E73;
  --color-erd-entity-stroke: #124050;
  --color-erd-rel-fill: #2A6F85;
  --color-erd-rel-stroke: #164757;
  --color-erd-attr-fill: #FFFFFF;
  --color-erd-attr-stroke: #2A6F85;
  --color-erd-attr-derived: #8A5300;
  --color-erd-line: #334A59;
  --color-erd-badge-bg: #FAFBF8;
  --color-erd-selected: #B86B00;

  --color-print-bg: #FFFFFF;
  --color-print-ink: #111111;

  --font-sans: "IBM Plex Sans Arabic", "Tajawal", "Segoe UI", Tahoma, Arial, sans-serif;
  --font-mono: ui-monospace, "Cascadia Code", Consolas, "Courier New", monospace;

  --text-xs: 0.78rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-md: 1.0625rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 1.85rem;

  --leading-tight: 1.3;
  --leading-normal: 1.65;
  --leading-relaxed: 1.8;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;

  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-lg: 0.875rem;
  --radius-xl: 1.125rem;
  --radius-pill: 9999px;

  --shadow-sm: 0 1px 2px rgba(20, 32, 42, 0.06);
  --shadow-md: 0 4px 12px rgba(20, 32, 42, 0.09);
  --shadow-lg: 0 14px 32px rgba(15, 25, 34, 0.16);

  --header-height: 4rem;
  --toc-width: 17.5rem;
  --content-max: 58rem;
  --container-max: 84rem;

  --z-base: 1;
  --z-sticky: 20;
  --z-header: 40;
  --z-drawer: 60;
  --z-modal: 80;
  --z-toast: 100;

  --ease-standard: cubic-bezier(0.22, 0.61, 0.36, 1);
  --duration-fast: 150ms;
  --duration-normal: 240ms;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --color-bg-canvas: #121920;
  --color-bg-surface: #19222C;
  --color-bg-elevated: #212D3A;
  --color-bg-subtle: #1D2833;
  --color-bg-header: rgba(25, 34, 44, 0.94);
  --color-bg-code: #243241;
  --color-backdrop: rgba(6, 10, 15, 0.72);

  --color-text-primary: #E7EEF3;
  --color-text-secondary: #B4C3CF;
  --color-text-muted: #8FA1B0;
  --color-text-inverse: #0D1820;

  --color-border: #2C3A48;
  --color-border-strong: #405264;

  --color-accent: #63B6CF;
  --color-accent-hover: #7DC6DC;
  --color-accent-soft: #1B3745;
  --color-accent-text: #8AD0E5;

  --color-success: #5DC48E;
  --color-success-soft: #173327;
  --color-warning: #E5B257;
  --color-warning-soft: #382B14;
  --color-danger: #EC8280;
  --color-danger-soft: #3D1F21;
  --color-info: #74B4E8;
  --color-info-soft: #183047;

  --color-focus-ring: #7AC8E6;
  --color-table-stripe: #1D2834;
  --color-table-hover: #253443;
  --color-highlight-bg: #6C5214;
  --color-highlight-text: #F9EBB4;
  --color-scrollbar-track: #18212B;
  --color-scrollbar-thumb: #394A5A;

  --color-erd-bg: #161F28;
  --color-erd-grid: #222F3C;
  --color-erd-entity-fill: #275B70;
  --color-erd-entity-stroke: #63B6CF;
  --color-erd-rel-fill: #1F4B5D;
  --color-erd-rel-stroke: #79C4DA;
  --color-erd-attr-fill: #1D2935;
  --color-erd-attr-stroke: #6CBBD2;
  --color-erd-attr-derived: #E5B257;
  --color-erd-line: #93A9B9;
  --color-erd-badge-bg: #161F28;
  --color-erd-selected: #F0B64B;
}
```

### `js/app.js` (103 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  var lastRenderedView = "";
  var lastRenderedSection = "";

  function renderError(host, message) {
    var st = app.data.STRINGS.app;
    app.clearNode(host);
    host.appendChild(app.el("div", { className: "callout callout--danger" }, [
      app.el("div", { className: "callout-title" }, st.errorTitle),
      app.el("p", null, message || st.errorBody),
      app.el("button", { type: "button", className: "btn btn-sm btn-primary", onClick: function () { renderMain(true); } }, st.errorRetry)
    ]));
  }

  function renderMain(forceScroll) {
    var main = root.document.getElementById("app-main");
    if (!main) return;
    var state = app.core.store.getState();

    try {
      if (state.view === "exams") {
        app.components.toc.render(null);
        app.components.quizView.render(main, state.params);
        if (lastRenderedView !== "exams" && root.scrollTo) root.scrollTo({ top: 0, behavior: "auto" });
      } else {
        var lecture = app.data.lectures[state.view] || app.data.lectures["lecture-1"];
        app.components.toc.render(lecture);
        var sectionChanged = state.section !== lastRenderedSection;
        var viewChanged = state.view !== lastRenderedView;
        app.components.lectureView.render(main, lecture, state.section, Boolean(forceScroll || viewChanged || sectionChanged));
      }
      lastRenderedView = state.view;
      lastRenderedSection = state.section;
    } catch (err) {
      renderError(main, err && err.message ? err.message : "");
    }
  }

  function syncRoute(route) {
    app.core.store.setState({
      view: route.view,
      section: route.section || "",
      params: route.params || {}
    });
  }

  function boot() {
    var store = app.core.store;
    var router = app.core.router;
    app.components.header.hydrateChrome();
    app.components.header.render();

    var initial = router.start({ view: store.getState().view, section: store.getState().section });
    syncRoute(initial);

    router.onChange(syncRoute);

    store.subscribe(["theme", "view", "tocDrawerOpen", "storagePersistent"], function () {
      app.components.header.render();
    });

    store.subscribe(["view", "section", "params", "progress"], function (st, changed) {
      var scrollNow = changed.indexOf("view") !== -1 || changed.indexOf("section") !== -1;
      renderMain(scrollNow);
    });

    store.subscribe(["tocDrawerOpen"], function () {
      var view = store.getState().view;
      app.components.toc.render(view === "exams" ? null : app.data.lectures[view]);
    });

    store.subscribe(["searchOpen"], function (st) {
      if (st.searchOpen) app.components.searchModal.open();
      else app.components.searchModal.close();
    });

    app.core.shortcuts.bind({
      onNavigate: function (view) { router.navigate(view, ""); },
      onToggleTheme: function () { store.toggleTheme(); },
      onSearch: function () { store.setState({ searchOpen: true }, true); },
      onEscape: function () {
        if (store.getState().searchOpen) store.setState({ searchOpen: false }, true);
        else if (store.getState().tocDrawerOpen) store.setState({ tocDrawerOpen: false }, true);
      },
      onArrow: function (code) {
        if (store.getState().view === "exams" && !store.getState().searchOpen) {
          app.components.quizView.handleArrow(code);
        }
      }
    });

    renderMain(true);
  }

  if (root.document.readyState === "loading") {
    root.document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/blocks.js` (208 سطر)
```javascript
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
```

### `js/components/diagrams-l1.js` (121 سطر)
```javascript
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
```

### `js/components/diagrams-l2-glossary.js` (116 سطر)
```javascript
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
```

### `js/components/diagrams-l3.js` (94 سطر)
```javascript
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
```

### `js/components/erd-viewer.js` (325 سطر)
```javascript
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
```

### `js/components/header.js` (123 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  function navIcon(kind) {
    var paths = {
      search: "M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z",
      moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
      sun: "M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
      menu: "M4 6h16M4 12h16M4 18h16"
    };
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
    }, app.svgEl("path", { d: paths[kind] || paths.menu }));
  }

  function hydrateChrome() {
    var st = app.data.STRINGS;
    root.document.title = st.app.title;
    var skip = root.document.getElementById("skip-link");
    if (skip) skip.textContent = st.app.skipLink;

    var footer = root.document.getElementById("app-footer");
    if (footer) {
      app.clearNode(footer);
      footer.appendChild(app.el("div", { className: "footer-inner" }, [
        app.el("span", null, st.app.footerNote),
        app.el("span", null, st.shortcuts.hint)
      ]));
    }
  }

  function renderStorageBanner() {
    var banner = root.document.getElementById("storage-banner");
    if (!banner) return;
    var state = app.core.store.getState();
    banner.hidden = state.storagePersistent;
    banner.textContent = state.storagePersistent ? "" : app.data.STRINGS.app.storageFallback;
  }

  function renderHeader() {
    var host = root.document.getElementById("app-header");
    if (!host) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();
    var navItems = [
      { id: "lecture-1", label: st.nav.lecture1 },
      { id: "lecture-2", label: st.nav.lecture2 },
      { id: "lecture-3", label: st.nav.lecture3 },
      { id: "exams", label: st.nav.exams }
    ];

    var isLecture = state.view !== "exams";
    var isDark = state.theme === "dark";

    app.clearNode(host);
    host.appendChild(app.el("div", { className: "header-inner" }, [
      app.el("button", {
        type: "button",
        className: "brand-btn",
        "aria-label": st.app.title,
        onClick: function () { app.core.router.navigate("lecture-1", ""); }
      }, [
        app.el("span", { className: "brand-mark" }, st.app.brandShort),
        app.el("span", null, st.app.title)
      ]),
      app.el("nav", { className: "main-nav", "aria-label": st.nav.label }, navItems.map(function (item) {
        var active = state.view === item.id;
        return app.el("button", {
          type: "button",
          className: "nav-tab",
          dataset: { testid: "nav-" + item.id },
          "aria-current": active ? "page" : null,
          onClick: function () {
            app.core.store.setState({ tocDrawerOpen: false });
            app.core.router.navigate(item.id, "");
          }
        }, item.label);
      })),
      app.el("div", { className: "header-actions" }, [
        isLecture ? app.el("button", {
          type: "button",
          className: "btn btn-icon mobile-toc-btn",
          "aria-label": st.nav.menu,
          dataset: { testid: "mobile-toc-btn" },
          onClick: function () { app.core.store.setState({ tocDrawerOpen: !state.tocDrawerOpen }); }
        }, navIcon("menu")) : null,
        app.el("button", {
          type: "button",
          className: "btn",
          "aria-label": st.nav.search,
          dataset: { testid: "open-search-btn" },
          onClick: function () { app.core.store.setState({ searchOpen: true }); }
        }, [navIcon("search"), app.el("span", { className: "action-label" }, st.nav.search)]),
        app.el("button", {
          type: "button",
          className: "btn",
          "aria-label": isDark ? st.nav.themeLight : st.nav.themeDark,
          "aria-pressed": isDark ? "true" : "false",
          dataset: { testid: "theme-toggle-btn" },
          onClick: function () { app.core.store.toggleTheme(); }
        }, [navIcon(isDark ? "sun" : "moon"), app.el("span", { className: "action-label" }, isDark ? st.nav.themeLight : st.nav.themeDark)])
      ])
    ]));

    renderStorageBanner();
  }

  app.components.header = {
    hydrateChrome: hydrateChrome,
    render: renderHeader
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/lecture-view.js` (108 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  function renderSectionCard(sec, lecId, idx, total, sections, state) {
    var st = app.data.STRINGS.toc;
    var blocksApi = app.components.blocks;
    var reviewed = Boolean(state.progress[sec.id]);
    var prevSec = idx > 0 ? sections[idx - 1] : null;
    var nextSec = idx < total - 1 ? sections[idx + 1] : null;

    var blockNodes = (sec.blocks || []).map(function (blk, bIdx) {
      return blocksApi.renderBlock(blk, sec.id + "-" + bIdx);
    });

    var markBtn = app.el("button", {
      type: "button",
      className: "btn btn-sm " + (reviewed ? "btn-primary" : ""),
      dataset: { testid: "review-btn-" + sec.id },
      "aria-pressed": reviewed ? "true" : "false",
      onClick: function () {
        app.core.store.markReviewed(sec.id, !app.core.store.isReviewed(sec.id));
      }
    }, reviewed ? st.unmarkReviewed : st.markReviewed);

    var footerNav = app.el("div", { className: "topic-footer-nav" }, [
      prevSec ? app.el("button", {
        type: "button",
        className: "btn btn-sm",
        onClick: function () { app.core.router.navigate(lecId, prevSec.id); }
      }, st.prevTopic + ": " + prevSec.title) : app.el("span"),
      nextSec ? app.el("button", {
        type: "button",
        className: "btn btn-sm btn-primary",
        onClick: function () { app.core.router.navigate(lecId, nextSec.id); }
      }, st.nextTopic + ": " + nextSec.title) : app.el("button", {
        type: "button",
        className: "btn btn-sm btn-primary",
        onClick: function () { app.core.router.navigate("exams", "", { lecture: lecId }); }
      }, st.goExam)
    ]);

    return app.el("section", {
      id: "section-" + sec.id,
      className: "topic-section",
      dataset: { sectionId: sec.id }
    }, [
      app.el("div", { className: "topic-head" }, [
        app.el("div", null, [
          app.el("h2", null, sec.title),
          sec.pageRef ? app.el("span", { className: "badge" }, sec.pageRef) : null
        ]),
        markBtn
      ]),
      blockNodes,
      footerNav
    ]);
  }

  function renderLecture(host, lecture, targetSectionId, shouldScroll) {
    if (!host || !lecture) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();
    var sections = lecture.sections || [];
    var done = sections.filter(function (s) { return Boolean(state.progress[s.id]); }).length;

    app.clearNode(host);
    host.classList.remove("is-wide");

    var wrapper = app.el("div", { className: "view-enter" }, [
      app.el("header", { className: "lecture-hero" }, [
        app.el("h1", null, lecture.title),
        app.el("p", null, lecture.subtitle),
        app.el("div", { className: "lecture-meta" }, [
          app.el("span", { className: "badge badge-accent" }, lecture.sourceLabel),
          app.el("span", { className: "badge badge-success" }, st.toc.progress + ": " + done + "/" + sections.length),
          app.el("button", {
            type: "button",
            className: "btn btn-sm btn-primary",
            onClick: function () { app.core.router.navigate("exams", "", { lecture: lecture.id }); }
          }, st.toc.goExam)
        ])
      ]),
      sections.map(function (sec, idx) {
        return renderSectionCard(sec, lecture.id, idx, sections.length, sections, state);
      })
    ]);

    host.appendChild(wrapper);

    if (shouldScroll) {
      var prefersReduced = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var behavior = prefersReduced ? "auto" : "smooth";
      if (targetSectionId) {
        var el = root.document.getElementById("section-" + targetSectionId);
        if (el && el.scrollIntoView) {
          el.scrollIntoView({ behavior: behavior, block: "start" });
          return;
        }
      }
      if (root.scrollTo) root.scrollTo({ top: 0, behavior: behavior });
    }
  }

  app.components.lectureView = { render: renderLecture };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/quiz-engine.js` (123 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  function collectAll(quizzesMap) {
    var all = [];
    ["lecture-1", "lecture-2", "lecture-3"].forEach(function (lecId) {
      var list = quizzesMap && quizzesMap[lecId];
      if (Array.isArray(list)) all = all.concat(list);
    });
    return all;
  }

  function filterQuestions(quizzesMap, filters) {
    var f = filters || {};
    var pool = collectAll(quizzesMap);
    return pool.filter(function (q) {
      if (f.lecture && f.lecture !== "all" && q.lecture !== f.lecture) return false;
      if (f.difficulty && f.difficulty !== "all" && q.difficulty !== f.difficulty) return false;
      if (f.type && f.type !== "all" && q.type !== f.type) return false;
      return true;
    });
  }

  function isObjective(question) {
    return question && (question.type === "tf" || Array.isArray(question.options));
  }

  function createSession(questions) {
    return {
      questions: (questions || []).slice(),
      index: 0,
      selected: {},
      checked: {},
      revealed: {},
      finished: false,
      recorded: false
    };
  }

  function selectAnswer(session, qId, value) {
    if (!session || session.checked[qId]) return false;
    session.selected[qId] = value;
    return true;
  }

  function checkAnswer(session, question) {
    if (!session || !question || !isObjective(question)) return null;
    if (session.selected[question.id] === undefined) return null;
    session.checked[question.id] = true;
    return isCorrectAnswer(question, session.selected[question.id]);
  }

  function revealSolution(session, qId) {
    if (!session) return;
    session.revealed[qId] = true;
  }

  function isCorrectAnswer(question, chosen) {
    if (!question || chosen === undefined) return false;
    if (question.type === "tf") return Boolean(chosen) === question.correctBool;
    if (Array.isArray(question.options)) return Number(chosen) === question.correctIndex;
    return false;
  }

  function gradeSession(session) {
    var questions = session.questions || [];
    var autoTotal = 0;
    var correct = 0;
    var classicCount = 0;
    var wrongItems = [];

    questions.forEach(function (q) {
      if (!isObjective(q)) {
        classicCount += 1;
        return;
      }
      autoTotal += 1;
      var chosen = session.selected[q.id];
      var revealedOnly = Boolean(session.revealed[q.id] && !session.checked[q.id]);
      if (!revealedOnly && isCorrectAnswer(q, chosen)) {
        correct += 1;
      } else {
        wrongItems.push({ question: q, chosen: chosen, revealedOnly: revealedOnly });
      }
    });

    return {
      total: questions.length,
      autoTotal: autoTotal,
      classicCount: classicCount,
      correct: correct,
      wrong: wrongItems.length,
      pct: autoTotal > 0 ? Math.round((correct / autoTotal) * 100) : null,
      wrongItems: wrongItems
    };
  }

  function getDueFlashcards(cards, leitnerMap, nowMs, showAll) {
    var now = nowMs || Date.now();
    var map = leitnerMap || {};
    return (cards || []).filter(function (card) {
      if (showAll) return true;
      var entry = map[card.id];
      if (!entry || !entry.nextReview) return true;
      return entry.nextReview <= now;
    });
  }

  app.components.quizEngine = {
    filterQuestions: filterQuestions,
    isObjective: isObjective,
    createSession: createSession,
    selectAnswer: selectAnswer,
    checkAnswer: checkAnswer,
    revealSolution: revealSolution,
    isCorrectAnswer: isCorrectAnswer,
    gradeSession: gradeSession,
    getDueFlashcards: getDueFlashcards
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/quiz-view.js` (331 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var uiState = {
    tab: "quiz",
    filters: { lecture: "all", difficulty: "all", type: "all" },
    session: null,
    cardShowAll: false,
    cardIndex: 0,
    cardFlipped: false
  };

  var lastHost = null;

  function diffLabel(d, st) {
    return d === "easy" ? st.diffEasy : d === "medium" ? st.diffMedium : st.diffHard;
  }

  function typeLabel(t, st) {
    return t === "mcq" ? st.typeMcq : t === "tf" ? st.typeTf : t === "classic" ? st.typeClassic : st.typeApplied;
  }

  function optionDisplayText(q, val, st) {
    if (val === undefined) return "—";
    if (q.type === "tf") return val ? st.trueLabel : st.falseLabel;
    return Array.isArray(q.options) ? (q.options[val] || "—") : "—";
  }

  function selectField(id, label, value, options, onChange) {
    return app.el("div", { className: "field-group" }, [
      app.el("label", { className: "field-label", for: id }, label),
      app.el("select", {
        id: id, className: "field-select",
        onChange: function (ev) { onChange(ev.target.value); }
      }, options.map(function (o) {
        return app.el("option", { value: o[0], selected: o[0] === value }, o[1]);
      }))
    ]);
  }

  function buildFiltersBar(st, rerender) {
    var lecSt = app.data.STRINGS.nav;
    var matching = app.components.quizEngine.filterQuestions(app.data.quizzes, uiState.filters).length;
    return app.el("div", { className: "quiz-filters" }, [
      selectField("qf-lec", st.lectureFilter, uiState.filters.lecture, [
        ["all", st.all], ["lecture-1", lecSt.lecture1], ["lecture-2", lecSt.lecture2], ["lecture-3", lecSt.lecture3]
      ], function (v) { uiState.filters.lecture = v; uiState.session = null; rerender(); }),
      selectField("qf-diff", st.diffFilter, uiState.filters.difficulty, [
        ["all", st.all], ["easy", st.diffEasy], ["medium", st.diffMedium], ["hard", st.diffHard]
      ], function (v) { uiState.filters.difficulty = v; uiState.session = null; rerender(); }),
      selectField("qf-type", st.typeFilter, uiState.filters.type, [
        ["all", st.all], ["mcq", st.typeMcq], ["tf", st.typeTf], ["classic", st.typeClassic], ["applied", st.typeApplied]
      ], function (v) { uiState.filters.type = v; uiState.session = null; rerender(); }),
      app.el("div", { className: "field-group", style: "justify-content:flex-end;" }, [
        app.el("span", { className: "badge badge-accent" }, st.questionCount + ": " + matching),
        app.el("button", {
          type: "button",
          className: "btn btn-primary",
          dataset: { testid: "start-quiz-btn" },
          disabled: matching === 0,
          onClick: function () {
            var pool = app.components.quizEngine.filterQuestions(app.data.quizzes, uiState.filters);
            uiState.session = app.components.quizEngine.createSession(pool);
            rerender();
          }
        }, st.start)
      ])
    ]);
  }

  function renderResults(st, session, rerender) {
    var eng = app.components.quizEngine;
    var res = eng.gradeSession(session);
    if (!session.recorded && res.autoTotal > 0) {
      session.recorded = true;
      app.core.store.recordQuizResult({
        date: new Date().toLocaleDateString("ar-EG"),
        lecture: uiState.filters.lecture,
        correct: res.correct,
        total: res.autoTotal,
        pct: res.pct
      });
    }
    var summary = app.el("div", { className: "score-panel", dataset: { testid: "quiz-score-panel" } }, [
      app.el("h2", null, st.scoreTitle),
      res.pct !== null ? app.el("div", { className: "score-number" }, res.pct + "%") : null,
      res.autoTotal > 0 ? app.el("p", null, res.correct + " / " + res.autoTotal) : app.el("p", null, st.classicNote),
      app.el("button", {
        type: "button", className: "btn btn-primary",
        onClick: function () { uiState.session = eng.createSession(session.questions); rerender(); }
      }, st.retry)
    ]);

    var reviewNodes = [];
    if (res.autoTotal > 0) {
      reviewNodes.push(app.el("h3", null, st.wrongReview));
      if (!res.wrongItems.length) {
        reviewNodes.push(app.el("div", { className: "callout callout--example" }, app.el("p", null, st.noWrong)));
      } else {
        res.wrongItems.forEach(function (item) {
          var q = item.question;
          var correctVal = q.type === "tf" ? q.correctBool : q.correctIndex;
          reviewNodes.push(app.el("article", { className: "review-item" }, [
            app.el("p", null, app.el("strong", null, q.prompt)),
            app.el("p", { className: "field-label" }, st.wrong + ": " + optionDisplayText(q, item.chosen, st)),
            app.el("p", { className: "field-label" }, st.correct + ": " + optionDisplayText(q, correctVal, st)),
            app.el("p", null, st.explanation + ": " + q.explanation)
          ]));
        });
      }
    }
    return app.el("div", null, [summary, reviewNodes]);
  }

  function renderActiveQuestion(st, session, rerender) {
    var eng = app.components.quizEngine;
    var q = session.questions[session.index];
    var obj = eng.isObjective(q);
    var checked = Boolean(session.checked[q.id]);
    var revealed = Boolean(session.revealed[q.id]);
    var chosen = session.selected[q.id];
    var pct = Math.round(((session.index + 1) / session.questions.length) * 100);
    var correctVal = q.type === "tf" ? q.correctBool : q.correctIndex;

    var optionsNode = null;
    if (obj) {
      var choices = q.type === "tf"
        ? [{ val: true, text: st.trueLabel }, { val: false, text: st.falseLabel }]
        : q.options.map(function (t, i) { return { val: i, text: t }; });

      optionsNode = app.el("div", { className: "quiz-options" }, choices.map(function (c, idx) {
        var selected = chosen === c.val;
        var cls = "quiz-option";
        var tag = null;
        if (checked || revealed) {
          if (c.val === correctVal) { cls += " is-correct"; tag = st.correct; }
          else if (selected && checked) { cls += " is-wrong"; tag = st.wrong; }
        } else if (selected) {
          cls += " is-selected";
        }
        return app.el("button", {
          type: "button",
          className: cls,
          disabled: checked,
          dataset: { testid: "quiz-opt-" + idx },
          "aria-pressed": selected ? "true" : "false",
          onClick: function () { eng.selectAnswer(session, q.id, c.val); rerender(); }
        }, [
          app.el("span", null, c.text),
          tag ? app.el("span", { className: "quiz-status-tag" }, tag) : null
        ]);
      }));
    }

    var feedbackNode = null;
    if (checked || revealed) {
      var isRight = obj && checked && eng.isCorrectAnswer(q, chosen);
      var variant = !obj ? "info" : isRight ? "example" : "danger";
      var headText = !obj ? st.modelAnswer : isRight ? st.correct : (checked ? st.wrong : st.explanation);
      feedbackNode = app.el("aside", { className: "callout callout--" + variant, "aria-live": "polite" }, [
        app.el("div", { className: "callout-title" }, headText),
        !obj ? app.el("p", null, q.modelAnswer) : null,
        app.el("p", null, st.explanation + ": " + q.explanation)
      ]);
    }

    var isLast = session.index === session.questions.length - 1;
    return app.el("div", { className: "quiz-card", dataset: { testid: "quiz-active-card" } }, [
      app.el("div", { className: "quiz-progress-track" }, app.el("div", { className: "quiz-progress-bar", style: "width:" + pct + "%" })),
      app.el("div", { className: "quiz-meta-row" }, [
        app.el("div", { className: "lecture-meta", style: "margin:0;" }, [
          app.el("span", { className: "badge badge-accent" }, typeLabel(q.type, st)),
          app.el("span", { className: "badge" }, diffLabel(q.difficulty, st)),
          q.sourcePage ? app.el("span", { className: "badge" }, q.sourcePage) : null
        ]),
        app.el("span", { className: "field-label" }, (session.index + 1) + " / " + session.questions.length)
      ]),
      app.el("p", { className: "quiz-prompt" }, q.prompt),
      optionsNode,
      feedbackNode,
      app.el("div", { className: "quiz-actions" }, [
        app.el("div", { className: "erd-tool-group" }, [
          app.el("button", { type: "button", className: "btn btn-sm", disabled: session.index === 0, onClick: function () { session.index -= 1; rerender(); } }, st.prev),
          obj && !checked ? app.el("button", {
            type: "button", className: "btn btn-sm btn-primary",
            disabled: chosen === undefined,
            dataset: { testid: "quiz-check-btn" },
            onClick: function () { eng.checkAnswer(session, q); rerender(); }
          }, st.check) : null,
          !checked ? app.el("button", {
            type: "button", className: "btn btn-sm",
            dataset: { testid: "quiz-reveal-btn" },
            onClick: function () {
              if (revealed && !obj) delete session.revealed[q.id];
              else eng.revealSolution(session, q.id);
              rerender();
            }
          }, revealed && !obj ? st.hideSolution : st.showSolution) : null
        ]),
        app.el("button", {
          type: "button", className: "btn btn-sm btn-primary",
          dataset: { testid: isLast ? "quiz-finish-btn" : "quiz-next-btn" },
          onClick: function () {
            if (isLast) session.finished = true;
            else session.index += 1;
            rerender();
          }
        }, isLast ? st.finish : st.next)
      ])
    ]);
  }

  function renderFlashcards(rerender) {
    var st = app.data.STRINGS.cards;
    var store = app.core.store;
    var leitner = store.getState().leitner;
    var allCards = app.data.flashcards || [];
    var due = app.components.quizEngine.getDueFlashcards(allCards, leitner, Date.now(), uiState.cardShowAll);

    var counts = { 1: 0, 2: 0, 3: 0 };
    allCards.forEach(function (c) { var b = (leitner[c.id] && leitner[c.id].box) || 1; counts[b] += 1; });

    var header = app.el("div", { className: "flashcard-stats" }, [
      app.el("span", { className: "badge badge-accent" }, st.dueNow + ": " + app.components.quizEngine.getDueFlashcards(allCards, leitner, Date.now(), false).length),
      app.el("span", { className: "badge" }, st.boxLabel + " 1: " + counts[1]),
      app.el("span", { className: "badge" }, st.boxLabel + " 2: " + counts[2]),
      app.el("span", { className: "badge badge-success" }, st.boxLabel + " 3: " + counts[3]),
      app.el("button", { type: "button", className: "btn btn-sm", onClick: function () { uiState.cardShowAll = !uiState.cardShowAll; uiState.cardIndex = 0; uiState.cardFlipped = false; rerender(); } }, uiState.cardShowAll ? st.dueNow : st.showAll),
      app.el("button", { type: "button", className: "btn btn-sm", onClick: function () { store.resetLeitner(); uiState.cardIndex = 0; uiState.cardFlipped = false; rerender(); } }, st.resetCards)
    ]);

    if (!due.length) {
      return app.el("div", { className: "flashcard-wrap" }, [header, app.el("div", { className: "empty-state" }, st.allDone)]);
    }
    if (uiState.cardIndex >= due.length) uiState.cardIndex = 0;
    var card = due[uiState.cardIndex];
    var box = (leitner[card.id] && leitner[card.id].box) || 1;

    return app.el("div", { className: "flashcard-wrap" }, [
      header,
      app.el("div", { className: "flashcard-box" + (uiState.cardFlipped ? " is-flipped" : "") }, [
        app.el("div", { className: "quiz-meta-row" }, [
          app.el("span", { className: "badge badge-accent" }, uiState.cardFlipped ? st.answerLabel : st.questionLabel),
          app.el("span", { className: "badge" }, st.boxLabel + " " + box + " · " + (uiState.cardIndex + 1) + "/" + due.length)
        ]),
        app.el("p", { className: "flashcard-text" }, uiState.cardFlipped ? card.a : card.q),
        app.el("div", { className: "erd-tool-group", style: "justify-content:center;" }, uiState.cardFlipped ? [
          app.el("button", { type: "button", className: "btn btn-sm", onClick: function () { store.updateLeitner(card.id, "again"); uiState.cardFlipped = false; uiState.cardIndex = (uiState.cardIndex + 1) % Math.max(1, due.length); rerender(); } }, st.again),
          app.el("button", { type: "button", className: "btn btn-sm btn-primary", onClick: function () { store.updateLeitner(card.id, "good"); uiState.cardFlipped = false; uiState.cardIndex = 0; rerender(); } }, st.good),
          app.el("button", { type: "button", className: "btn btn-sm", onClick: function () { store.updateLeitner(card.id, "easy"); uiState.cardFlipped = false; uiState.cardIndex = 0; rerender(); } }, st.easy)
        ] : [
          app.el("button", { type: "button", className: "btn btn-primary", dataset: { testid: "flip-card-btn" }, onClick: function () { uiState.cardFlipped = true; rerender(); } }, st.flip)
        ])
      ])
    ]);
  }

  function renderHistory(st) {
    var list = app.core.store.getState().quizHistory || [];
    if (!list.length) return null;
    return app.el("section", { className: "topic-section", style: "margin-top:1.25rem;" }, [
      app.el("h3", null, st.historyTitle),
      app.el("div", { className: "history-list" }, list.slice(0, 5).map(function (h) {
        return app.el("div", { className: "history-row" }, [
          app.el("span", null, h.date || ""),
          app.el("span", { className: "badge badge-accent" }, h.correct + "/" + h.total + " (" + h.pct + "%)")
        ]);
      }))
    ]);
  }

  function render(host, params) {
    if (!host) return;
    lastHost = host;
    var st = app.data.STRINGS.quiz;
    if (params && params.lecture && ["lecture-1", "lecture-2", "lecture-3"].indexOf(params.lecture) !== -1) {
      uiState.filters.lecture = params.lecture;
      uiState.tab = "quiz";
    }
    if (params && params.tab === "cards") uiState.tab = "cards";

    function rerender() { render(host, null); }

    app.clearNode(host);
    host.classList.add("is-wide");

    var tabs = app.el("div", { className: "quiz-tabs", role: "tablist" }, [
      app.el("button", { type: "button", role: "tab", className: "btn quiz-tab", "aria-selected": uiState.tab === "quiz" ? "true" : "false", dataset: { testid: "tab-quiz" }, onClick: function () { uiState.tab = "quiz"; rerender(); } }, st.tabQuiz),
      app.el("button", { type: "button", role: "tab", className: "btn quiz-tab", "aria-selected": uiState.tab === "cards" ? "true" : "false", dataset: { testid: "tab-cards" }, onClick: function () { uiState.tab = "cards"; rerender(); } }, st.tabCards)
    ]);

    var body = null;
    if (uiState.tab === "cards") {
      body = renderFlashcards(rerender);
    } else if (uiState.session) {
      body = uiState.session.finished
        ? renderResults(st, uiState.session, rerender)
        : (uiState.session.questions.length ? renderActiveQuestion(st, uiState.session, rerender) : app.el("div", { className: "empty-state" }, st.emptyState));
    } else {
      body = app.el("div", null, [
        app.el("div", { className: "empty-state" }, st.classicNote),
        renderHistory(st)
      ]);
    }

    host.appendChild(app.el("div", { className: "view-enter" }, [
      app.el("header", { className: "lecture-hero" }, [
        app.el("h1", null, st.title),
        tabs
      ]),
      uiState.tab === "quiz" ? buildFiltersBar(st, rerender) : null,
      app.el("div", { role: "tabpanel" }, body)
    ]));
  }

  function handleArrow(code) {
    if (!lastHost || uiState.tab !== "quiz" || !uiState.session || uiState.session.finished) return;
    if (code === "ArrowLeft" && uiState.session.index < uiState.session.questions.length - 1) {
      uiState.session.index += 1;
      render(lastHost, null);
    } else if (code === "ArrowRight" && uiState.session.index > 0) {
      uiState.session.index -= 1;
      render(lastHost, null);
    }
  }

  app.components.quizView = { render: render, handleArrow: handleArrow };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/search-modal.js` (171 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};

  var cachedIndex = null;
  var returnFocusEl = null;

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
    var modalRoot = root.document.getElementById("modal-root");
    if (!modalRoot) return;
    if (modalRoot.firstChild && modalRoot.firstChild.dataset && modalRoot.firstChild.dataset.modal === "search") return;

    returnFocusEl = root.document.activeElement;
    var st = app.data.STRINGS;
    var resultsBox = app.el("div", { "aria-live": "polite" });

    function close() {
      app.core.store.setState({ searchOpen: false }, true);
    }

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
          app.el("div", { className: "quiz-meta-row", style: "margin-bottom:0.25rem;" }, [
            app.el("strong", null, highlightedNode(hit.title, query)),
            app.el("span", { className: "badge badge-accent" }, hit.lectureLabel)
          ]),
          app.el("p", { style: "margin:0;font-size:0.875rem;" }, highlightedNode(snippet, query))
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

    var dialog = app.el("div", {
      className: "modal-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "search-modal-title",
      "aria-describedby": "search-modal-desc"
    }, [
      app.el("div", { className: "modal-head" }, [
        app.el("div", null, [
          app.el("h3", { id: "search-modal-title", style: "margin:0;" }, st.search.title),
          app.el("span", { id: "search-modal-desc", className: "sr-only" }, st.search.emptyPrompt)
        ]),
        app.el("button", { type: "button", className: "btn btn-sm", onClick: close }, st.nav.close)
      ]),
      app.el("div", { className: "modal-body" }, [input, resultsBox])
    ]);

    app.clearNode(modalRoot);
    modalRoot.appendChild(app.el("div", {
      className: "modal-overlay",
      dataset: { modal: "search" },
      onClick: function (ev) { if (ev.target === ev.currentTarget) close(); }
    }, dialog));

    renderResults("");
    root.setTimeout(function () { if (input.focus) input.focus(); }, 20);
  }

  function close() {
    var modalRoot = root.document.getElementById("modal-root");
    if (modalRoot && modalRoot.firstChild && modalRoot.firstChild.dataset && modalRoot.firstChild.dataset.modal === "search") {
      app.clearNode(modalRoot);
      if (returnFocusEl && returnFocusEl.focus) returnFocusEl.focus();
      returnFocusEl = null;
    }
  }

  app.components.searchModal = { open: open, close: close, searchItems: searchItems };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/components/toc.js` (105 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.components = app.components || {};
  var backdropEl = null;

  function removeBackdrop() {
    if (backdropEl && backdropEl.parentNode) {
      backdropEl.parentNode.removeChild(backdropEl);
    }
    backdropEl = null;
  }

  function ensureBackdrop() {
    if (backdropEl) return;
    backdropEl = app.el("div", {
      className: "toc-backdrop",
      onClick: function () { app.core.store.setState({ tocDrawerOpen: false }); }
    });
    root.document.body.appendChild(backdropEl);
  }

  function checkMark() {
    return app.svgEl("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2.5",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, app.svgEl("path", { d: "M5 12l5 5L20 7" }));
  }

  function renderToc(lecture) {
    var host = root.document.getElementById("app-toc");
    if (!host) return;
    var st = app.data.STRINGS;
    var state = app.core.store.getState();

    if (!lecture || state.view === "exams") {
      host.hidden = true;
      host.classList.remove("is-drawer-open");
      removeBackdrop();
      app.clearNode(host);
      return;
    }

    host.hidden = false;
    host.setAttribute("aria-label", st.toc.title);
    host.classList.toggle("is-drawer-open", state.tocDrawerOpen);
    if (state.tocDrawerOpen) ensureBackdrop();
    else removeBackdrop();

    var sections = lecture.sections || [];
    var doneCount = sections.filter(function (s) { return Boolean(state.progress[s.id]); }).length;
    var pct = sections.length ? Math.round((doneCount / sections.length) * 100) : 0;
    var activeId = state.section || (sections[0] ? sections[0].id : "");

    app.clearNode(host);
    host.appendChild(app.el("div", { className: "toc-header" }, [
      app.el("h2", { className: "toc-title" }, st.toc.title),
      state.tocDrawerOpen ? app.el("button", {
        type: "button",
        className: "btn btn-sm btn-ghost",
        onClick: function () { app.core.store.setState({ tocDrawerOpen: false }); }
      }, st.nav.close) : app.el("span", { className: "badge badge-accent" }, pct + "%")
    ]));

    host.appendChild(app.el("div", {
      className: "toc-progress-bar",
      role: "progressbar",
      "aria-label": st.toc.progress,
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": String(pct)
    }, app.el("div", { className: "toc-progress-fill", style: "width:" + pct + "%" })));

    host.appendChild(app.el("ul", { className: "toc-list" }, sections.map(function (sec) {
      var reviewed = Boolean(state.progress[sec.id]);
      var active = sec.id === activeId;
      return app.el("li", null, app.el("button", {
        type: "button",
        className: "toc-link" + (active ? " is-active" : ""),
        dataset: { testid: "toc-" + sec.id },
        "aria-current": active ? "true" : null,
        onClick: function () {
          app.core.store.setState({ tocDrawerOpen: false });
          app.core.router.navigate(lecture.id, sec.id);
        }
      }, [
        app.el("span", null, sec.title),
        reviewed ? app.el("span", { className: "badge badge-success", "aria-label": st.toc.reviewed }, checkMark()) : null
      ]));
    })));
  }

  app.components.toc = {
    render: renderToc,
    closeDrawer: removeBackdrop
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/core/arabic.js` (97 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;
  var SPACE_RE = /\s+/g;

  function normalizeChar(ch) {
    if (ch === "\u0623" || ch === "\u0625" || ch === "\u0622" || ch === "\u0671") return "\u0627";
    if (ch === "\u0649") return "\u064A";
    if (ch === "\u0629") return "\u0647";
    if (ch === "\u0624") return "\u0648";
    if (ch === "\u0626") return "\u064A";
    return ch.toLowerCase();
  }

  function normalizeArabic(input) {
    if (!input) return "";
    var cleaned = String(input).replace(DIACRITICS_RE, "");
    var out = "";
    for (var i = 0; i < cleaned.length; i++) {
      out += normalizeChar(cleaned.charAt(i));
    }
    return out.replace(SPACE_RE, " ").trim();
  }

  function buildNormalizedMap(source) {
    var norm = "";
    var map = [];
    var prevSpace = true;
    for (var i = 0; i < source.length; i++) {
      var ch = source.charAt(i);
      if (DIACRITICS_RE.test(ch)) {
        DIACRITICS_RE.lastIndex = 0;
        continue;
      }
      var isSpace = ch === " " || ch === "\n" || ch === "\t";
      if (isSpace) {
        if (!prevSpace) {
          norm += " ";
          map.push(i);
          prevSpace = true;
        }
        continue;
      }
      prevSpace = false;
      norm += normalizeChar(ch);
      map.push(i);
    }
    if (norm.endsWith(" ")) {
      norm = norm.slice(0, -1);
      map.pop();
    }
    return { norm: norm, map: map };
  }

  function findSegments(text, query) {
    var source = String(text || "");
    var q = normalizeArabic(query);
    if (!q) return [{ text: source, match: false }];
    var info = buildNormalizedMap(source);
    var idx = info.norm.indexOf(q);
    if (idx === -1) return [{ text: source, match: false }];
    var segments = [];
    var cursor = 0;
    while (idx !== -1) {
      var origStart = info.map[idx];
      var lastNormIdx = idx + q.length - 1;
      var origEnd = lastNormIdx + 1 < info.map.length ? info.map[lastNormIdx + 1] : source.length;
      if (origStart > cursor) segments.push({ text: source.slice(cursor, origStart), match: false });
      segments.push({ text: source.slice(origStart, origEnd), match: true });
      cursor = origEnd;
      idx = info.norm.indexOf(q, idx + q.length);
    }
    if (cursor < source.length) segments.push({ text: source.slice(cursor), match: false });
    return segments;
  }

  function containsQuery(haystack, query) {
    var q = normalizeArabic(query);
    if (!q) return false;
    return normalizeArabic(haystack).indexOf(q) !== -1;
  }

  function token(text) {
    return app.el("span", { className: "ltr-token", dir: "ltr" }, String(text));
  }

  app.core.arabic = {
    normalize: normalizeArabic,
    containsQuery: containsQuery,
    findSegments: findSegments,
    token: token
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/core/namespace.js` (74 سطر)
```javascript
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
```

### `js/core/router.js` (94 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var ALLOWED_VIEWS = ["lecture-1", "lecture-2", "lecture-3", "exams"];
  var listeners = [];
  var started = false;

  function parseHash(rawHash) {
    var cleaned = String(rawHash || "").replace(/^#\/?/, "");
    if (!cleaned) return { view: "lecture-1", section: "", params: {} };
    var qPos = cleaned.indexOf("?");
    var pathPart = qPos === -1 ? cleaned : cleaned.slice(0, qPos);
    var queryPart = qPos === -1 ? "" : cleaned.slice(qPos + 1);
    var parts = pathPart.split("/").filter(Boolean);
    var view = ALLOWED_VIEWS.indexOf(parts[0]) !== -1 ? parts[0] : "lecture-1";
    var section = parts[1] ? decodeURIComponent(parts[1]) : "";
    var params = {};
    if (queryPart && typeof URLSearchParams !== "undefined") {
      var sp = new URLSearchParams(queryPart);
      sp.forEach(function (v, k) { params[k] = v; });
    }
    return { view: view, section: section, params: params };
  }

  function buildHash(view, section, params) {
    var safeView = ALLOWED_VIEWS.indexOf(view) !== -1 ? view : "lecture-1";
    var hash = "#" + safeView;
    if (section) hash += "/" + encodeURIComponent(section);
    if (params && typeof params === "object") {
      var keys = Object.keys(params).filter(function (k) {
        return params[k] !== undefined && params[k] !== null && params[k] !== "";
      });
      if (keys.length && typeof URLSearchParams !== "undefined") {
        var sp = new URLSearchParams();
        keys.forEach(function (k) { sp.set(k, String(params[k])); });
        hash += "?" + sp.toString();
      }
    }
    return hash;
  }

  function emit(route) {
    listeners.slice().forEach(function (fn) { fn(route); });
  }

  function onHashChange() {
    emit(parseHash(root.location.hash));
  }

  function navigate(view, section, params, options) {
    var nextHash = buildHash(view, section, params);
    var opts = options || {};
    if (root.location.hash === nextHash) {
      emit(parseHash(nextHash));
      return;
    }
    if (opts.replace && root.history && root.history.replaceState) {
      root.history.replaceState(null, "", nextHash);
      emit(parseHash(nextHash));
    } else {
      root.location.hash = nextHash;
    }
  }

  function start(fallbackRoute) {
    if (!started) {
      root.addEventListener("hashchange", onHashChange);
      started = true;
    }
    if (!root.location.hash && fallbackRoute && fallbackRoute.view) {
      navigate(fallbackRoute.view, fallbackRoute.section || "", null, { replace: true });
      return parseHash(root.location.hash);
    }
    return parseHash(root.location.hash);
  }

  app.core.router = {
    ALLOWED_VIEWS: ALLOWED_VIEWS,
    parseHash: parseHash,
    buildHash: buildHash,
    getCurrent: function () { return parseHash(root.location.hash); },
    navigate: navigate,
    start: start,
    onChange: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (x) { return x !== fn; });
      };
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/core/shortcuts.js` (66 سطر)
```javascript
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

    if (code === "Escape") {
      handler.onEscape && handler.onEscape(event);
      return;
    }

    if ((event.ctrlKey || event.metaKey) && !event.altKey && code === "KeyK") {
      event.preventDefault();
      handler.onSearch && handler.onSearch();
      return;
    }

    if (editable || event.ctrlKey || event.metaKey || event.altKey) return;

    if (code === "Slash") {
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
```

### `js/core/storage.js` (112 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var STATE_KEY = "mis_study_state_v1";
  var THEME_KEY = "mis_study_theme";
  var SCHEMA_VERSION = 1;
  var memoryStore = new Map();

  function probeLocalStorage() {
    try {
      if (!root.localStorage) return false;
      var k = "__mis_probe__";
      root.localStorage.setItem(k, "1");
      root.localStorage.removeItem(k);
      return true;
    } catch (err) {
      return false;
    }
  }

  var persistent = probeLocalStorage();

  function rawGet(key) {
    if (persistent) {
      try {
        return root.localStorage.getItem(key);
      } catch (err) {
        persistent = false;
      }
    }
    return memoryStore.has(key) ? memoryStore.get(key) : null;
  }

  function rawSet(key, value) {
    if (persistent) {
      try {
        root.localStorage.setItem(key, value);
        return true;
      } catch (err) {
        persistent = false;
      }
    }
    memoryStore.set(key, value);
    return false;
  }

  function defaultData() {
    return {
      version: SCHEMA_VERSION,
      theme: "light",
      progress: {},
      quizHistory: [],
      leitner: {},
      lastRoute: { view: "lecture-1", section: "" },
      tocCollapsed: false
    };
  }

  function loadState() {
    var base = defaultData();
    var savedTheme = rawGet(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") base.theme = savedTheme;
    var raw = rawGet(STATE_KEY);
    if (!raw) return base;
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || parsed.version !== SCHEMA_VERSION) {
        return base;
      }
      base.theme = parsed.theme === "dark" || parsed.theme === "light" ? parsed.theme : base.theme;
      base.progress = parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {};
      base.quizHistory = Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 30) : [];
      base.leitner = parsed.leitner && typeof parsed.leitner === "object" ? parsed.leitner : {};
      if (parsed.lastRoute && typeof parsed.lastRoute.view === "string") {
        base.lastRoute = {
          view: parsed.lastRoute.view,
          section: typeof parsed.lastRoute.section === "string" ? parsed.lastRoute.section : ""
        };
      }
      base.tocCollapsed = Boolean(parsed.tocCollapsed);
      return base;
    } catch (err) {
      return base;
    }
  }

  function saveState(partial) {
    var next = defaultData();
    Object.keys(next).forEach(function (k) {
      if (k !== "version" && partial[k] !== undefined) next[k] = partial[k];
    });
    next.version = SCHEMA_VERSION;
    rawSet(THEME_KEY, next.theme === "dark" ? "dark" : "light");
    rawSet(STATE_KEY, JSON.stringify(next));
    return persistent;
  }

  app.core.storage = {
    STATE_KEY: STATE_KEY,
    THEME_KEY: THEME_KEY,
    isPersistent: function () { return persistent; },
    loadState: loadState,
    saveState: saveState,
    resetForTest: function () {
      memoryStore.clear();
      persistent = probeLocalStorage();
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/core/store.js` (117 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.core = app.core || {};

  var LEITNER_INTERVALS = { 1: 0, 2: 86400000, 3: 259200000 };
  var storage = app.core.storage;
  var initial = storage.loadState();

  var state = {
    theme: initial.theme,
    view: initial.lastRoute.view || "lecture-1",
    section: initial.lastRoute.section || "",
    params: {},
    searchOpen: false,
    tocDrawerOpen: false,
    tocCollapsed: initial.tocCollapsed,
    storagePersistent: storage.isPersistent(),
    progress: initial.progress,
    quizHistory: initial.quizHistory,
    leitner: initial.leitner
  };

  var subscribers = [];

  function persist() {
    var ok = storage.saveState({
      theme: state.theme,
      progress: state.progress,
      quizHistory: state.quizHistory,
      leitner: state.leitner,
      lastRoute: { view: state.view, section: state.section },
      tocCollapsed: state.tocCollapsed
    });
    state.storagePersistent = ok;
  }

  function applyThemeToDom(theme) {
    if (root.document && root.document.documentElement) {
      root.document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    }
  }

  function notify(changedKeys) {
    subscribers.slice().forEach(function (sub) {
      if (!sub.keys || changedKeys.some(function (k) { return sub.keys.indexOf(k) !== -1; })) {
        sub.fn(state, changedKeys);
      }
    });
  }

  function setState(patch, skipPersist) {
    var changed = [];
    Object.keys(patch).forEach(function (k) {
      if (state[k] !== patch[k]) {
        state[k] = patch[k];
        changed.push(k);
      }
    });
    if (!changed.length) return;
    if (changed.indexOf("theme") !== -1) applyThemeToDom(state.theme);
    if (!skipPersist) persist();
    notify(changed);
  }

  function toggleTheme() {
    setState({ theme: state.theme === "dark" ? "light" : "dark" });
  }

  function markReviewed(sectionId, done) {
    var next = Object.assign({}, state.progress);
    if (done) next[sectionId] = true;
    else delete next[sectionId];
    setState({ progress: next });
  }

  function recordQuizResult(entry) {
    var next = [entry].concat(state.quizHistory).slice(0, 30);
    setState({ quizHistory: next });
  }

  function updateLeitner(cardId, quality) {
    var current = state.leitner[cardId] || { box: 1, correct: 0, wrong: 0 };
    var nextBox = quality === "again" ? 1 : quality === "easy" ? 3 : Math.min(3, current.box + 1);
    var next = Object.assign({}, state.leitner);
    next[cardId] = {
      box: nextBox,
      nextReview: Date.now() + LEITNER_INTERVALS[nextBox],
      correct: current.correct + (quality === "again" ? 0 : 1),
      wrong: current.wrong + (quality === "again" ? 1 : 0)
    };
    setState({ leitner: next });
  }

  function resetLeitner() {
    setState({ leitner: {} });
  }

  applyThemeToDom(state.theme);

  app.core.store = {
    getState: function () { return state; },
    setState: setState,
    subscribe: function (keys, fn) {
      var entry = { keys: keys, fn: fn };
      subscribers.push(entry);
      return function () { subscribers = subscribers.filter(function (s) { return s !== entry; }); };
    },
    toggleTheme: toggleTheme,
    markReviewed: markReviewed,
    isReviewed: function (id) { return Boolean(state.progress[id]); },
    recordQuizResult: recordQuizResult,
    updateLeitner: updateLeitner,
    resetLeitner: resetLeitner
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/flashcards.js` (32 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};

  app.data.flashcards = [
    { id: "fc-101", lecture: "lecture-1", q: "ما تعريف نظم المعلومات الإدارية (MIS)؟", a: "نظام يوفر المعلومات الدقيقة والمناسبة وفي الوقت المناسب لدعم القرار، ويجمع بين العنصر البشري والتقنيات والعمليات الإدارية (ص3)." },
    { id: "fc-102", lecture: "lecture-1", q: "اذكر مكونات نظام المعلومات العملية (ص4).", a: "المدخلات (Inputs)، المعالجة (Processing)، المخرجات (Outputs)، التغذية الراجعة (Feedback)." },
    { id: "fc-103", lecture: "lecture-1", q: "اذكر مكونات MIS الخمسة (ص10).", a: "الموارد البشرية، البرمجيات، العتاد (الأجهزة)، قواعد البيانات، إجراءات التشغيل." },
    { id: "fc-104", lecture: "lecture-1", q: "ما الفرق بين البيانات والمعلومات؟", a: "البيانات: حقائق خام (أرقام المبيعات اليومية). المعلومات: بيانات معالجة (تقرير الاتجاه العام للمبيعات)." },
    { id: "fc-105", lecture: "lecture-1", q: "عدد أنواع نظم المعلومات الأربعة واختصاراتها (ص7).", a: "TPS (تشغيلية)، DSS (دعم القرار)، ESS (دعم الإدارة العليا)، MIS (المعلومات الإدارية)." },
    { id: "fc-106", lecture: "lecture-1", q: "اذكر خصائص MIS الأربع (ص9).", a: "دقة المعلومات، التكامل بين الأقسام، المرونة، السرعة في معالجة البيانات." },
    { id: "fc-107", lecture: "lecture-1", q: "ما أبرز التحديات (ص13) والتوجهات المستقبلية (ص14)؟", a: "التحديات: أمن المعلومات، مقاومة التغيير، التكاليف والصيانة، التحديث المستمر. المستقبل: الذكاء الاصطناعي والبيانات الضخمة، السحابة، IoT." },

    { id: "fc-201", lecture: "lecture-2", q: "ما الغرض من ERD وما مكوناته الثلاثة؟", a: "عرض بنية البيانات أثناء التصميم المفاهيمي. مكوناته: الكيان (Entity)، الصفة (Attribute)، العلاقة (Relationship)." },
    { id: "fc-202", lecture: "lecture-2", q: "ما الفرق بين الكيان الفعلي والمنطقي؟", a: "الفعلي ملموس (حيوان، مالك، موظف)، والمنطقي غير ملموس (شركة خارجية، مادة)." },
    { id: "fc-203", lecture: "lecture-2", q: "كيف نميز بصرياً الصفة متعددة القيم والمشتقة والمفتاح؟", a: "متعددة القيم: بيضاوي مزدوج. مشتقة: بيضاوي متقطع. المفتاح الأساسي: خط تحت اسم الصفة." },
    { id: "fc-204", lecture: "lecture-2", q: "اذكر أمثلة ص7 للعلاقات 1:1 و1:N وM:N.", a: "1:1 قفص—حيوان | 1:N طبيب—حيوان | M:N طالب—مادة." },
    { id: "fc-205", lecture: "lecture-2", q: "ما الاسم الآخر للاشتراك الكلي وما مثاله؟", a: "ارتباط وجود (خط مزدوج)؛ مثال: السجل الطبي لا يوجد دون طالب، والحيوان في PCC لا يوجد دون مالك." },
    { id: "fc-206", lecture: "lecture-2", q: "ما مفتاح الكيان الضعيف؟ وهل كل اشتراك كلي كيان ضعيف؟", a: "مفتاحه = مفتاح الكيان القوي + مفتاحه الجزئي. ولا يُعد كل كيان باشتراك كلي كياناً ضعيفاً (ص9)." },
    { id: "fc-207", lecture: "lecture-2", q: "كيف نصدر مخطط ERD كصورة في Dia؟", a: "من: ملف ← تصدير ← ثم اختيار مكان حفظ الصورة (ص13)." },

    { id: "fc-301", lecture: "lecture-3", q: "ما القاعدة التي تميز Access عن بقية برامج أوفيس؟", a: "يجب إنشاء الملف وتسميته أولاً قبل البدء بالعمل عليه (ص1)." },
    { id: "fc-302", lecture: "lecture-3", q: "اذكر الكائنات الستة في جزء التنقل بـ Access.", a: "الجداول، الاستعلامات، النماذج، التقارير، وحدات الماكرو، الوحدات النمطية." },
    { id: "fc-303", lecture: "lecture-3", q: "ما صفتا المفتاح الأساسي وكيف نعين مفتاحاً مركباً؟", a: "يعرّف كل صف فريداً ولا يكون فارغاً. للمركب: نحدد الأول ثم Ctrl + الثاني ← مفتاح أساسي." },
    { id: "fc-304", lecture: "lecture-3", q: "اذكر أنواع معالجات الاستعلامات الأربعة.", a: "البسيطة، الجدولية (Crosstab)، البحث عن تكرار، البحث عن غير المتطابقات (بزر <=>)." },
    { id: "fc-305", lecture: "lecture-3", q: "ما الفرق الأساسي بين النموذج والتقرير؟", a: "النموذج للتعامل عبر الشاشات وإدخال/تحرير البيانات ومنع الخطأ، والتقرير للطباعة الورقية." },
    { id: "fc-306", lecture: "lecture-3", q: "ما وظيفة الماكرو في Access 2010؟", a: "تنفيذ المهام تلقائياً وإضافة وظائف للأزرار والنماذج والتقارير (ص17)." },
    { id: "fc-307", lecture: "lecture-3", q: "ما الفرق بين .accdb و .accde وفق المحاضرة (ص19)؟", a: "accdb يحتاج برنامج Access 2010 لفتحه وتشغيله، أما accde فتصفه المحاضرة بأنه تنفيذي ذاتي التشغيل ويُحفظ دون إغلاق القاعدة أولاً." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/lecture1.js` (161 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.lectures = app.data.lectures || {};

  app.data.lectures["lecture-1"] = {
    id: "lecture-1",
    title: "المحاضرة الأولى: نظم المعلومات الإدارية",
    subtitle: "مفاهيم أساسية، المكونات، الأنواع، الفرق بين البيانات والمعلومات، التحديات والمستقبل.",
    sourceLabel: "PDF 1 — 16 صفحة",
    sections: [
      {
        id: "l1-intro",
        title: "مقدمة وتعريف MIS",
        pageRef: "ص 2–3",
        blocks: [
          { type: "paragraph", text: ["في عصر المعلومات أصبحت البيانات مورداً أساسياً في المؤسسات. تعتمد المنظمات الحديثة على نظم تساعد في جمع المعلومات وتحليلها لدعم القرار الإداري، ومن هنا نشأ مفهوم نظم المعلومات الإدارية ", { ltr: "MIS" }, "."] },
          { type: "callout", variant: "important", title: "تعريف نظم المعلومات الإدارية", text: ["نظام يهدف إلى توفير المعلومات الدقيقة والمناسبة وفي الوقت المناسب لدعم عملية اتخاذ القرار في المنظمة، ويجمع بين العنصر البشري والتقنيات والعمليات الإدارية."] },
          { type: "cards", items: [
            { title: "العنصر البشري", text: "المستخدمون والإدارة والمشغلون للنظام." },
            { title: "التقنيات", text: "الأجهزة والبرمجيات وقواعد البيانات." },
            { title: "العمليات الإدارية", text: "إجراءات العمل وتدفق القرارات داخل المنظمة." }
          ] },
          { type: "callout", variant: "warning", title: "ملاحظة حول نص الملف الأصلي", text: ["تظهر علامات استفهام صغيرة بجانب بعض النقاط في شرائح المحاضرة الأصلية (ص2–15)؛ وهي أثر تصدير اتجاه الكتابة والخط وليست أسئلة علمية."] },
          { type: "recall", question: "ما الركائز الثلاث التي يجمع بينها تعريف نظم المعلومات الإدارية؟", answer: "العنصر البشري، والتقنيات، والعمليات الإدارية — بهدف توفير معلومات دقيقة ومناسبة وفي الوقت المناسب لدعم القرار." }
        ]
      },
      {
        id: "l1-components-cycle",
        title: "مكونات نظام المعلومات",
        pageRef: "ص 4",
        blocks: [
          { type: "paragraph", text: "يتكون أي نظام معلومات من أربع مراحل مترابطة تحوّل البيانات الخام إلى معلومات مفيدة مع حلقة تصحيح مستمرة:" },
          { type: "diagram", id: "l1-cycle", caption: "دورة عمل نظام المعلومات: مدخلات ثم معالجة ثم مخرجات مع تغذية راجعة." },
          { type: "table", caption: "العناصر العملية الأربعة (ص 4)", firstColHeader: true, headers: ["العنصر", "المصطلح", "الدور في النظام"], rows: [
            ["المدخلات", { ltr: "Inputs" }, "البيانات الخام الداخلة للنظام."],
            ["المعالجة", { ltr: "Processing" }, "تحويل البيانات الخام إلى معلومات."],
            ["المخرجات", { ltr: "Outputs" }, "التقارير والمعلومات النهائية."],
            ["التغذية الراجعة", { ltr: "Feedback" }, "تصحيح وتحديث النظام بناءً على النتائج."]
          ] },
          { type: "callout", variant: "info", title: "تمييز امتحاني مهم", text: "فرّق بين «مكونات نظم المعلومات» الأربعة هنا (ص4: مدخلات، معالجة، مخرجات، تغذية راجعة) وبين «مكونات نظم المعلومات الإدارية» الخمسة المادية والبشرية في (ص10)." }
        ]
      },
      {
        id: "l1-goals-importance",
        title: "الأهداف والأهمية والإدارة",
        pageRef: "ص 4–6",
        blocks: [
          { type: "cards", items: [
            { title: "أهداف MIS (ص 4)", bullets: ["تحسين عملية اتخاذ القرار.", "تسهيل الاتصال داخل المؤسسة.", "زيادة الكفاءة التشغيلية.", "دعم التخطيط والرقابة."] },
            { title: "أهمية MIS (ص 5)", bullets: ["توفر الوقت والجهد في معالجة البيانات.", "تقلل الأخطاء الإدارية.", "ترفع من جودة القرارات.", "تدعم التنافسية المؤسسية."] }
          ] },
          { type: "heading", text: "العلاقة بين نظم المعلومات والإدارة (ص 6)" },
          { type: "bullets", items: [
            "الإدارة تحتاج إلى المعلومات لاتخاذ قرارات فعالة.",
            "نظم المعلومات توفر هذه المعلومات بشكل منظم وسريع.",
            "العلاقة تكاملية: الإدارة تمثل المستخدم، والنظام يمثل مصدر المعلومات."
          ] },
          { type: "recall", question: "اذكر فرقاً مختصراً بين أهداف MIS وأهميتها كما وردا في المحاضرة.", answer: "الأهداف هي ما يسعى النظام لتحقيقه (اتخاذ القرار، الاتصال، الكفاءة، التخطيط والرقابة). والأهمية هي الأثر الناتج عنه للمؤسسة (توفير الوقت والجهد، تقليل الأخطاء، جودة القرارات، التنافسية)." }
        ]
      },
      {
        id: "l1-types",
        title: "أنواع نظم المعلومات",
        pageRef: "ص 7",
        blocks: [
          { type: "paragraph", text: "تذكر المحاضرة أربعة أنواع رئيسية لنظم المعلومات وفق المستوى الإداري وطبيعة القرار:" },
          { type: "diagram", id: "l1-pyramid", caption: "تصور تنظيمي لأنواع نظم المعلومات الأربعة الواردة في ص7." },
          { type: "table", caption: "مقارنة الأنواع الأربعة", firstColHeader: true, headers: ["الاختصار", "الاسم في المحاضرة", "التمييز الأساسي"], rows: [
            [{ ltr: "TPS" }, "نظم تشغيلية", "وردت في الشريحة بهذا الاسم (وتُعرف أيضاً بنظم معالجة العمليات) لتسيير العمل اليومي."],
            [{ ltr: "MIS" }, "نظم المعلومات الإدارية", "توفر تقارير ومعلومات منظمة لدعم القرار الإداري والتخطيط والرقابة."],
            [{ ltr: "DSS" }, "نظم دعم القرار", "مخصصة لمساعدة الإداريين في تحليل البدائل ودعم القرار."],
            [{ ltr: "ESS" }, "نظم دعم الإدارة العليا", "مخصصة لاحتياجات الإدارة العليا من المعلومات."]
          ] },
          { type: "callout", variant: "warning", title: "تنبيه مصدري", text: ["اكتفت شريحة ص7 بذكر الأسماء والاختصارات الأربعة دون شرح تفصيلي لكل نوع؛ والتوضيح في العمود الثالث مختصر للمساعدة على التمييز دون إضافة تفاصيل خارج نطاق المحاضرة على أنها منها."] }
        ]
      },
      {
        id: "l1-data-info",
        title: "البيانات مقابل المعلومات",
        pageRef: "ص 8",
        blocks: [
          { type: "diagram", id: "l1-data-info", caption: "تحويل أرقام المبيعات اليومية إلى تقرير يوضح الاتجاه العام." },
          { type: "table", caption: "الفرق بين البيانات والمعلومات (ص 8)", firstColHeader: true, headers: ["وجه المقارنة", "البيانات (Data)", "المعلومات (Information)"], rows: [
            ["التعريف", "حقائق خام غير معالجة.", "بيانات تمت معالجتها فأصبحت مفيدة."],
            ["المثال (من الملف)", "أرقام المبيعات اليومية.", "تقرير يوضح الاتجاه العام للمبيعات."],
            ["الموقع في الدورة", "تُمثّل المدخلات.", "تُمثّل المخرجات."]
          ] },
          { type: "recall", question: "صنّف: «تقرير يوضح ارتفاع المبيعات 12%» هل هو بيانات أم معلومات؟", answer: "معلومات؛ لأنه ناتج عن معالجة أرقام المبيعات اليومية لإظهار الاتجاه العام." }
        ]
      },
      {
        id: "l1-characteristics",
        title: "خصائص MIS",
        pageRef: "ص 9",
        blocks: [
          { type: "cards", items: [
            { badge: "1", title: "دقة المعلومات", text: "إخراج معلومات صحيحة يُعتمد عليها في القرار." },
            { badge: "2", title: "التكامل بين الأقسام", text: "ربط بيانات أقسام المؤسسة ضمن منظومة واحدة." },
            { badge: "3", title: "المرونة", text: "القدرة على التكيف مع التغيرات المحيطة." },
            { badge: "4", title: "السرعة", text: "معالجة البيانات بسرعة لتوفير المعلومة في وقتها." }
          ] }
        ]
      },
      {
        id: "l1-mis-resources",
        title: "مكونات MIS الخمسة",
        pageRef: "ص 10",
        blocks: [
          { type: "paragraph", text: "تحدد الشريحة العاشرة خمسة مكونات رئيسية تقوم عليها نظم المعلومات الإدارية:" },
          { type: "numbered", items: [
            { lead: "الموارد البشرية:", text: "الأفراد الذين يديرون النظام ويستخدمون مخرجاته." },
            { lead: "البرمجيات:", text: "البرامج والتطبيقات التي تنفذ عمليات المعالجة." },
            { lead: "العتاد (الأجهزة):", text: "الحواسيب والمعدات المادية للنظام." },
            { lead: "قواعد البيانات:", text: "مخزن البيانات المنظم الذي يعتمد عليه النظام." },
            { lead: "إجراءات التشغيل:", text: "الخطوات والقواعد المنظمة لتشغيل النظام واستخدامه." }
          ] },
          { type: "callout", variant: "important", title: "احفظ العدد والفرق", text: "مكونات نظام المعلومات (العملية — ص4) = 4 عناصر. مكونات نظم المعلومات الإدارية (الموارد — ص10) = 5 مكونات." }
        ]
      },
      {
        id: "l1-examples",
        title: "أمثلة الاستخدام",
        pageRef: "ص 11",
        blocks: [
          { type: "paragraph", text: "من التطبيقات العملية لنظم المعلومات الإدارية كما وردت في المحاضرة:" },
          { type: "cards", items: [
            { title: "إدارة الموارد البشرية", text: "تنظيم شؤون الموظفين ومتابعة بياناتهم." },
            { title: "مراقبة المخزون", text: "متابعة الكميات المتوفرة وحركة المواد." },
            { title: "المبيعات والإنتاج", text: "متابعة عمليات البيع ومراحل الإنتاج." },
            { title: "التقارير الإدارية", text: "إعداد التقارير الداعمة للمتابعة والقرار." }
          ] }
        ]
      },
      {
        id: "l1-challenges-future",
        title: "التحديات والمستقبل",
        pageRef: "ص 12–15",
        blocks: [
          { type: "heading", text: "المخاطر والتحديات الشائعة (ص 13)" },
          { type: "bullets", items: [
            "أمن المعلومات وحمايتها.",
            "مقاومة التغيير داخل المؤسسة.",
            "تكاليف التطبيق والصيانة.",
            "تحديث الأنظمة باستمرار."
          ] },
          { type: "heading", text: "مستقبل نظم المعلومات الإدارية (ص 14)" },
          { type: "cards", items: [
            { title: "الذكاء الاصطناعي والبيانات الضخمة", text: "الاعتماد على التحليل الذكي للكميات الكبيرة من البيانات." },
            { title: "الأنظمة السحابية", text: "التحول نحو تشغيل الأنظمة عبر السحابة." },
            { title: ["إنترنت الأشياء ", { ltr: "IoT" }], text: "تكامل نظم المعلومات مع الأجهزة المتصلة." }
          ] },
          { type: "callout", variant: "example", title: "خلاصة المحاضرة (ص 15)", text: "نظم المعلومات الإدارية أصبحت عنصراً حيوياً في نجاح أي مؤسسة، لأنها توفر الأساس لاتخاذ قرارات مبنية على بيانات دقيقة، وتمهد للتعمق في أنواع النظم ومكوناتها وتطبيقاتها العملية في المحاضرات القادمة." },
          { type: "callout", variant: "warning", title: "ملاحظة قراءة", text: "نص ص15 في الملف الأصلي مكتوب بلون رمادي داكن جداً على خلفية سوداء فكاد يكون غير مرئي؛ وقد استُخرج كاملاً هنا." }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/lecture2-pcc-data.js` (47 سطر)
```javascript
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
```

### `js/data/lecture2.js` (137 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.lectures = app.data.lectures || {};

  app.data.lectures["lecture-2"] = {
    id: "lecture-2",
    title: "المحاضرة الثانية: مخطط الكيانات والعلاقات",
    subtitle: "إعداد م. لمى السبع — ERD، الكيانات، الصفات، العلاقات، القيود، الكيان الضعيف، Dia، وحل مسألة PCC.",
    sourceLabel: "PDF 2 — 13 صفحة",
    sections: [
      {
        id: "l2-intro",
        title: "تعريف ERD ومكوناته",
        pageRef: "ص 1–2",
        blocks: [
          { type: "callout", variant: "important", title: "تعريف مخطط ERD", text: ["نموذج يعرض بنية البيانات ويُستخدم أثناء مرحلة التصميم المفاهيمي، وينتج عنه النموذج الأولي لقاعدة البيانات الذي نصمم عبره مخطط قاعدة البيانات."] },
          { type: "cards", items: [
            { badge: "1", title: ["الكيان ", { ltr: "Entity" }], text: "الوحدة الأساسية التي تمثل شيئاً فعلياً أو منطقياً." },
            { badge: "2", title: ["الصفة ", { ltr: "Attribute" }], text: "خاصية تصف الكيان وتكون تابعة له." },
            { badge: "3", title: ["العلاقة ", { ltr: "Relationship" }], text: "ارتباط يجمع بين الكيانات ويُكتب بصيغة فعل." }
          ] }
        ]
      },
      {
        id: "l2-entity",
        title: "الكيان والوحدة والمفتاح",
        pageRef: "ص 3",
        blocks: [
          { type: "paragraph", text: "الكيان هو الوحدة الأساسية في مخطط ERD، ويُمثَّل لاحقاً بجدول (مثل جدول الطلاب)، ويشمل نوعين:" },
          { type: "cards", items: [
            { title: "وجود فعلي", text: "أشياء ملموسة مثل: حيوان، مالك الحيوان، الموظف." },
            { title: "وجود منطقي", text: "مفاهيم غير ملموسة مثل: شركة خارجية، مادة." }
          ] },
          { type: "table", caption: "الوحدة (الحالة) مقابل مفتاح الكيان", firstColHeader: true, headers: ["المفهوم", "المعنى", "المثال من المحاضرة"], rows: [
            ["الوحدة (الحالة)", "فرد أو حالة واحدة من الكيان؛ تتحول لاحقاً إلى سجل في الجدول.", "في كيان الطلاب: بيان، فاطمة، موفق، يحيى."],
            ["مفتاح الكيان", "صفة أو مجموعة صفات تميز وحدات الكيان بطريقة وحيدة.", "رقم اكتتاب طالب الجامعة؛ أو (اسم + كنية + اسم أب) لطالب المدرسة."]
          ] },
          { type: "recall", question: "لماذا استخدمت المحاضرة (الاسم والكنية واسم الأب) معاً كمثال لمفتاح طالب المدرسة؟", answer: "لأن الاسم وحده قد يتكرر بين أكثر من طالب، فجُمعت ثلاث صفات معاً لتمييز كل وحدة بصورة وحيدة (مفتاح مركب)." }
        ]
      },
      {
        id: "l2-attributes",
        title: "أنواع الصفات",
        pageRef: "ص 4–5",
        blocks: [
          { type: "paragraph", text: "الصفة هي خاصية معينة تصف كياناً وتتبعه (مثل اسم مالك الحيوان وعمر الحيوان). تنقسم في المحاضرة إلى أربعة أنواع:" },
          { type: "diagram", id: "l2-attributes", caption: "الرموز القياسية لأنواع الصفات الأربعة كما وردت في ص4–5." },
          { type: "table", caption: "مقارنة أنواع الصفات", firstColHeader: true, headers: ["النوع", "التمثيل البصري", "المثال من الملف", "الشرح"], rows: [
            ["بسيطة", "بيضاوي عادي", "اسم، عنوان (لمالك الحيوان)", "صفة لا تتفرع إلى صفات أصغر."],
            ["مركبة", "بيضاوي يتفرع منه بيضاويات", "اسم ← الاسم الأول + الكنية", "صفة تتكون من أجزاء فرعية."],
            ["أحادية / متعددة القيم", "متعددة القيم: بيضاوي مزدوج", "رقم هاتف (لمالك الحيوان)", "قد يحمل الشخص أكثر من رقم هاتف."],
            ["مشتقة", "بيضاوي متقطع الحدود", "عمر الحيوان (من تاريخ الميلاد)", "تُستنتج حسابياً من صفة أخرى."]
          ] }
        ]
      },
      {
        id: "l2-relationships",
        title: "العلاقات ودرجتها وأنواعها",
        pageRef: "ص 6–7",
        blocks: [
          { type: "bullets", items: [
            "العلاقات هي مجموعة ارتباطات بين الكيانات.",
            "شكلها معين يُكتب داخله اسم العلاقة بصيغة فعل (مثل: يملك، يعالج، يدرس).",
            "تتحول العلاقة لاحقاً إلى حقل في جدول أو إلى جدول منفصل حسب نوعها ودرجتها.",
            "درجة العلاقة تتحدد بعدد الكيانات المرتبطة بها؛ وفي مثال ص6: علاقة ثنائية (كيانان)."
          ] },
          { type: "diagram", id: "l2-cardinalities", caption: "أنواع العلاقات الثلاثة مع أمثلة ص7 الأصلية." },
          { type: "table", caption: "مقارنة أنواع العلاقات (Cardinality)", firstColHeader: true, headers: ["النوع", "الرمز", "المعنى", "المثال من ص7"], rows: [
            ["واحد إلى واحد", { ltr: "1:1" }, "وحدة واحدة من الأول ترتبط بوحدة واحدة فقط من الثاني.", "قفص — يملك — حيوان"],
            ["واحد إلى كثير", { ltr: "1:N" }, "وحدة من الأول ترتبط بعدة وحدات من الثاني، والعكس بوحدة واحدة.", "طبيب (1) — يعالج — حيوان (N)"],
            ["كثير إلى كثير", { ltr: "M:N" }, "عدة وحدات من الأول ترتبط بعدة وحدات من الثاني.", "طالب (N) — يدرس — مادة (M)"]
          ] },
          { type: "callout", variant: "warning", title: "ملاحظة حول «قفص»", text: "في ص7 عُرض «قفص» ككيان مستقل بعلاقة 1:1 مع «حيوان»، بينما في مسألة PCC (ص10 وص12) وُضع «رقم قفص» كصفة داخل كيان «حيوان». انتبه لطريقة صياغة السؤال في الامتحان." }
        ]
      },
      {
        id: "l2-constraints-weak",
        title: "قيود المشاركة والكيان الضعيف",
        pageRef: "ص 8–9",
        blocks: [
          { type: "diagram", id: "l2-constraints", caption: "المشاركة الكلية (خط مزدوج) مقابل الجزئية (خط مفرد) ورمز الكيان الضعيف." },
          { type: "table", caption: "الاشتراك الكلي مقابل الاشتراك الجزئي", firstColHeader: true, headers: ["القيد", "الرمز", "التعريف", "مثال الطالب والسجل الطبي"], rows: [
            ["اشتراك كلي (ارتباط وجود)", "خط مزدوج", "كل وحدة من الكيان يجب أن ترتبط بوحدة من الكيان الآخر.", "السجل الطبي لا يوجد دون طالب."],
            ["اشتراك جزئي", "خط مفرد", "بعض وحدات الكيان ترتبط والأخرى قد لا ترتبط.", "الطالب قد يوجد وليس لديه سجل طبي."]
          ] },
          { type: "callout", variant: "important", title: "الكيان الضعيف (ص 9)", bullets: [
            "لا يحتوي على مفتاح لذاته، ويجب أن يرتبط بكيان قوي معرِّف له.",
            "مفتاح الكيان الضعيف = مفتاح الكيان القوي المعرِّف له + مفتاحه الجزئي.",
            "يرتبط الكيان الضعيف دائماً بعلاقة اشتراك كلي مع العلاقة المعرِّفة له."
          ] },
          { type: "callout", variant: "danger", title: "ملاحظة امتحانية حاسمة (ص 9)", text: "ليس بالضرورة أن يكون كل كيان يشترك بعلاقة اشتراك كلي مع كيان آخر هو كيان ضعيف. (مثال: الحيوان في PCC يشترك كلياً لكنه يملك مفتاحه Tag فهو كيان قوي)." }
        ]
      },
      {
        id: "l2-steps-dia",
        title: "خطوات الرسم وبرنامج Dia",
        pageRef: "ص 10–11 و13",
        blocks: [
          { type: "process", title: "خطوات بناء مخطط ERD (ص 10)", role: "ترتيب منهجي لنمذجة أي مسألة قبل التحويل إلى جداول.", steps: [
            "نحدد الكيانات.",
            "نحدد العلاقات.",
            "نرسم المخطط.",
            "نحدد نوع العلاقة (1:1 أو 1:N أو M:N).",
            "نحدد نوع قيود الاشتراك (كلي أو جزئي)."
          ] },
          { type: "process", title: "رسم وتصدير المخطط ببرنامج Dia (ص 11 و13)", access: ["الأشكال ← الصفحات الأخرى ← ", { ltr: "ER" }], steps: [
            ["إنشاء كيان: نسحب أيقونة الكيان (", { ltr: "E" }, ")، وبالنقر مرتين نعدل الاسم أو نجعله كياناً ضعيفاً."],
            ["إنشاء علاقة: نسحب أيقونة العلاقة (", { ltr: "R" }, " — معين) إلى المخطط."],
            ["إنشاء صفة: نسحب الشكل البيضوي (", { ltr: "A" }, ") وبالنقر عليه نحددها كمفتاح أساسي أو مشتقة أو متعددة القيم."],
            ["المشاركة الكلية: أيقونة الخط المزدوج (", { ltr: "||" }, ") ظاهرة في شريط أدوات ER بالصورة."],
            ["تصدير كصورة (ص13): ملف ← تصدير ← اختيار مكان حفظ الصورة."]
          ], result: "ملف مخطط ERD محفوظ ومصدَّر كصورة جاهزة للإدراج في التقارير أو التسليم." },
          { type: "callout", variant: "warning", title: "تنبيه حول نص ص 11", text: ["ورد في ص11 قفز في الترقيم (بند بلا رقم ثم 1 ثم 3 ثم 4) وجملة «ولرسم أسهم العلاقة نختار شكل العلاقة (معين)»؛ بينما تظهر أيقونة الخط المزدوج ", { ltr: "||" }, " بوضوح في لقطة الشاشة المرفقة لنفس الشريحة."] }
        ]
      },
      {
        id: "l2-pcc-erd",
        title: "تطبيق مسألة PCC التفاعلي",
        pageRef: "ص 10 و12",
        blocks: [
          { type: "paragraph", text: "استخدم زرَي التبديل في المخطط التالي للمقارنة بين الرسم الفعلي في شريحة ص12 وبين نص المسألة في شريحة ص10، وانقر أي كيان أو علاقة أو صفة لعرض تفسيرها:" },
          { type: "diagram", id: "pcc-erd", caption: "مخطط ERD اليدوي التفاعلي لمسألة PCC — يدعم التكبير والسحب وملء الشاشة." },
          { type: "table", caption: "تباينات موثّقة بين نص ص10 ورسم ص12", firstColHeader: true, headers: ["الموضع", "في نص ص 10", "في رسم ص 12", "التعامل الصحيح"], rows: [
            ["صفات الحيوان", "تاريخ ميلاد (مذكورة)، بلاد المنشأ (غير مذكورة).", "بلاد المنشأ (مرسومة)، تاريخ ميلاد (غير مرسومة).", "انتبه للاثنتين؛ تاريخ الميلاد لازم لاشتقاق العمر."],
            ["صفة الراتب", "مذكورة كصفة عادية للمسؤول.", "مرسومة ببيضاوي منقط (مشتقة) بلا توضيح!", "اعتمد دلالتها في ص12 بحذر مع سؤال أستاذ المادة إن لزم."],
            ["اسم الكيان الثالث", "مسؤول عن الحيوان", "مسؤول", "الكيان نفسه باسم مختصر داخل الرسم."],
            ["رمز علاقة يعالج", "لم يُكتب الرمز", ["مكتوب ", { ltr: "N1" }, " جهة الحيوان"], ["سهو مطبعي واضح عن ", { ltr: "N" }, " كما يؤكد رسم ص7."]]
          ] },
          { type: "callout", variant: "important", title: "سبب الاشتراك الكلي في PCC (ص 12)", text: "الكيان «حيوان» يرتبط بعلاقة اشتراك كلي (خط مزدوج) مع «مالك الحيوان» لأنه لا يمكن أن يكون هناك حيوان بالمركز دون أن يكون له مالك." }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/lecture3-part1.js` (138 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.lectures = app.data.lectures || {};

  app.data.lectures["lecture-3"] = {
    id: "lecture-3",
    title: "المحاضرة الثالثة: Microsoft Access 2010",
    subtitle: "الواجهة، الكائنات الستة، الجداول والمفاتيح، أنواع البيانات، الاستعلامات الأربعة، النماذج والتقارير والماكرو، وإنهاء قاعدة البيانات.",
    sourceLabel: "PDF 3 — 19 صفحة",
    sections: [
      {
        id: "l3-intro",
        title: "مقدمة Access 2010",
        pageRef: "ص 1",
        blocks: [
          { type: "paragraph", text: ["لا تختلف بيئة ", { ltr: "Microsoft Access 2010" }, " كثيراً عن نسخة 2007، سوى استبدال زر أوفيس في 2007 بمجموعة «ملف» (", { ltr: "File" }, ") في 2010 للتحكم في الحفظ والطباعة والفتح والخيارات."] },
          { type: "callout", variant: "danger", title: "قاعدة ذهبية للامتحان (ص 1)", text: ["جميع برامج الأوفيس تمكّنك من العمل على المستند وحفظه لاحقاً، ", { bold: "إلا برنامج Access" }, "؛ إذ يجب أولاً إنشاء الملف وتسميته ثم البدء بالعمل عليه."] },
          { type: "callout", variant: "warning", title: "ملاحظة حول لقطات الشاشة", text: ["تتناول الملزمة إصدار ", { ltr: "Access 2010" }, "، لكن عدداً من الصور التوضيحية التُقط من ", { ltr: "Access 2007" }, " بينما تظهر نافذة خيارات 2010 في ص18. نلتزم بسياق Access 2010 كما في الشرح."] }
        ]
      },
      {
        id: "l3-ui",
        title: "مكونات واجهة البرنامج",
        pageRef: "ص 1–4",
        blocks: [
          { type: "paragraph", text: "انقر أي منطقة داخل الخريطة التفاعلية التالية لقراءة وظيفتها كما وردت في المحاضرة:" },
          { type: "diagram", id: "l3-ui-map", caption: "تشريح واجهة Microsoft Access 2010 (الترتيب العربي RTL)." },
          { type: "table", caption: "الأجزاء الرئيسية للواجهة (ص 2–4)", firstColHeader: true, headers: ["المكون", "الموقع", "الوظيفة والمحتويات"], rows: [
            ["شريط العنوان", "أعلى النافذة (3 أجزاء)", "الأيمن: حفظ وتراجع واستعادة وتخصيص الوصول السريع. الأوسط: اسم البرنامج وملف القاعدة. الأيسر: إغلاق وتكبير وتصغير."],
            ["شريط التبويب", "أسفل العنوان", "مرتبط كلياً بشريط المجموعات؛ يضم زر مساعدة (?) وسهم إظهار/إخفاء المجموعات، ويمكن تعديله من الخيارات."],
            ["شريط المجموعات", "أسفل التبويبات", "يتغير بتغير التبويب النشط؛ مثال في الصفحة الرئيسية: طرق عرض، الحافظة، فرز وتصفية، سجلات، بحث، تنسيق النص."],
            ["تبويب ملف", "أول تبويب يميناً", "حفظ، حفظ الكائن باسم، حفظ القاعدة باسم، فتح، إغلاق، معلومات، أخير، جديد، طباعة، حفظ ونشر، تعليمات، وظائف إضافية، الخيارات، إنهاء."],
            ["جزء التنقل", "جانب منطقة العمل", "يعرض جميع فئات كائنات قاعدة البيانات الستة لاختيار أي كائن والتعامل معه."],
            ["منطقة العمل", "وسط النافذة", "المساحة المخصصة لفتح الكائنات (جداول، استعلامات، نماذج، تقارير) والعمل عليها."],
            ["شريط الحالة", "أسفل النافذة", ["يظهر حالة مثل ", { ltr: "Num Lock" }, " وأزرار طرق العرض (مثل عرض ورقة البيانات)."]]
          ] }
        ]
      },
      {
        id: "l3-objects",
        title: "كائنات قاعدة البيانات",
        pageRef: "ص 3–4",
        blocks: [
          { type: "paragraph", text: "يعرض جزء التنقل ست فئات رئيسية من الكائنات داخل قاعدة البيانات:" },
          { type: "cards", items: [
            { badge: "1", title: "الجداول", text: "أهم الكائنات والمحور الأساسي؛ تضم البيانات الكاملة في صفوف (سجلات) وأعمدة (حقول) وتربط بينها عبر المفتاح الأساسي." },
            { badge: "2", title: "الاستعلامات", text: "مجموعة محددة من بيانات الجداول تُحدد أو تُفلتر أو تُصنَّف وفق شروط معينة." },
            { badge: "3", title: "النماذج", text: "الشكل النهائي لوضع البيانات وعرضها بتنسيق سهل الاستعمال للمستخدم." },
            { badge: "4", title: "التقارير", text: "تحديد البيانات التي ستُطبع وتصميم شكل ورقة الطباعة." },
            { badge: "5", title: "وحدات الماكرو", text: "مجموعة الإجراءات المسجلة لإنجاز عملية معينة تلقائياً." },
            { badge: "6", title: "وحدات نمطية", text: ["ذُكرت بالاسم فقط في نص ص4 مع ظهور ", { ltr: "Class1" }, " و", { ltr: "Module1" }, " في صورة ص3 دون تعريف نصي في الملف."] }
          ] }
        ]
      },
      {
        id: "l3-create-db-tables",
        title: "إنشاء القاعدة والجداول",
        pageRef: "ص 4–5",
        blocks: [
          { type: "process", title: "إنشاء قاعدة بيانات جديدة (ص 4)", role: "إنشاء ملف قاعدة بيانات فارغ قبل إضافة أي كائن.", access: "تبويب ملف ← جديد", steps: [
            "انقر على تبويب «ملف» ثم اختر «جديد».",
            "اختر «قاعدة بيانات فارغة».",
            "اكتب اسم الملف وحدد مكان الحفظ.",
            "انقر على زر «إنشاء»."
          ], result: ["يُنشأ ملف بامتداد ", { ltr: ".accdb" }, "، ويُضاف تلقائياً «جدول1» مع ظهور تبويب «أدوات الجدول» (يظهر عند التعامل مع الجداول فقط)."] },
          { type: "process", title: "إنشاء جدول جديد (ص 5)", role: "تخزين بيانات موضوع محدد (الموظفون، المنتجات، العنوان).", access: "تبويب إنشاء ← مجموعة جداول ← جدول", steps: [
            "من تبويب «إنشاء» في مجموعة «جداول» انقر «جدول».",
            "يُضاف جدول تلقائي باسم «جدول2» أو «جدول3» في عرض ورقة البيانات.",
            "ينشئ Access تلقائياً حقل «المعرف» كمفتاح أساسي.",
            "لإضافة عمود جديد انقر على «انقر للإضافة» واختر نوع البيانات (الاسم التلقائي: حقل1، حقل2...).",
            "لإعادة تسمية حقل انقر مرتين على اسمه."
          ], result: "جدول جاهز يتكون من صفوف (سجلات، كل سجل لعنصر واحد) وأعمدة (حقول)." }
        ]
      },
      {
        id: "l3-datatypes",
        title: "أنواع البيانات وعرض التصميم",
        pageRef: "ص 6",
        blocks: [
          { type: "paragraph", text: "تحديد نوع البيانات لكل حقل يقلل أخطاء الإدخال. الجدول التالي يضم جميع الأنواع الواردة في ص6 نصاً وصورةً:" },
          { type: "table", caption: "أنواع البيانات في الحقول (ص 6)", firstColHeader: true, headers: ["نوع البيانات", "الوصف كما ورد في المحاضرة"], rows: [
            ["نص", "نصوص تتكون من أرقام وحروف."],
            ["رقم", "أرقام فقط."],
            ["عملة", "قيم مالية؛ يُضبط نوع العملة من الإعدادات الإقليمية للويندوز."],
            ["التاريخ والوقت", "تواريخ وأوقات."],
            ["نعم / لا", "علامة صح تعني (نعم)، ومربع فارغ يعني (لا)."],
            ["بحث وعلاقة", "تحديد نوع البيانات لهذا الحقل كحقل بحث."],
            ["نص منسق", ["مكتوب خطأً في نص الملزمة «كحقل بحث» (سهو نسخ من السطر السابق)؛ انظر التنبيه أدناه."]],
            ["مذكرة", "مذكرة نصية طويلة."],
            ["مرفق", "إرفاق ملفات كالصور مثلاً."],
            ["ارتباط تشعبي", "رابط لموقع أو برنامج."],
            ["ترقيم تلقائي", "ظاهر في صورة عرض التصميم لحقل «المعرف» (غير مدرج بالقائمة النقطية)."],
            ["حقل محسوب / لصق كحقول", "خياران ظاهران في صورة قائمة «انقر للإضافة» دون شرح نصي."]
          ] },
          { type: "callout", variant: "warning", title: "تنبيه مطبعي في ص 6", text: "كتبت الملزمة أمام «نص منسق»: (تحديد نوع البيانات لهذا الحقل كحقل بحث)، وهو خطأ نسخ واضح من بند «بحث وعلاقة» الذي يسبقه مباشرةً." },
          { type: "process", title: "التعامل مع الجدول في عرض التصميم (ص 6)", access: "الوقوف على الجدول ← الصفحة الرئيسية ← عرض ← عرض التصميم", steps: [
            "اعرض أعمدة التصميم: اسم الحقل، نوع البيانات، الوصف.",
            "اضبط القسم السفلي «خصائص الحقل» (علامتا تبويب: عام / بحث).",
            "من الخصائص الظاهرة في الصورة: حجم الحقل، القيم الجديدة، التنسيق، تسمية توضيحية، مفهرس (نعم — التكرار غير مقبول)، علامات ذكية، محاذاة النص."
          ], result: "تحكم دقيق ببنية الحقول وقيود التكرار والفهرسة." }
        ]
      },
      {
        id: "l3-pk-datasheet",
        title: "المفتاح الأساسي وأوامر الحقول",
        pageRef: "ص 6–8",
        blocks: [
          { type: "callout", variant: "important", title: "ما هو المفتاح الأساسي؟ (ص 6–7)", bullets: [
            "حقل (أو أكثر) يمنع التشابه والخلل عند تكرار الأسماء أو الأجور أو الوظائف.",
            "أمثلة من الملف: رقم الجلوس، الرقم القومي، رقم جواز السفر، الأرقام المسلسلة بكشوفات الطلبة.",
            "صفتاه الأساسيتان: (1) يعرّف كل صف بطريقة فريدة، (2) لا يكون خالياً أو فارغاً.",
            "ينشئ Access تلقائياً حقل «المعرف» بنوع ترقيم تلقائي ومخفياً افتراضياً في عرض ورقة البيانات ويظهر في عرض التصميم."
          ] },
          { type: "process", title: "تعيين مفتاح أساسي (مفرد أو مركب — ص 7)", access: "عرض تصميم الجدول ← أدوات الجدول ← مجموعة أدوات ← مفتاح أساسي", steps: [
            "بدّل طريقة العرض إلى «عرض تصميم الجدول» ليظهر تبويب «أدوات الجدول».",
            "انقر على الحقل المراد تعيينه كمفتاح أساسي.",
            "لمفتاح مركب (أكثر من حقل): انقر الحقل الأول ← اضغط باستمرار على Ctrl ← انقر الحقل الثاني.",
            "من مجموعة «أدوات» انقر «مفتاح أساسي»، فتظهر أيقونة المفتاح بجوار الحقل المختار."
          ], result: "حقل أو مجموعة حقول تضمن عدم تكرار السجلات وتسريع الوصول إليها." },
          { type: "table", caption: "أوامر الحقول (نقر يمين على رأس الحقل — ص 7–8)", firstColHeader: true, headers: ["الأمر", "الوظيفة"], rows: [
            ["فرز (من الصورة)", "فرز من الأصغر إلى الأكبر أو من الأكبر إلى الأصغر."],
            ["عرض الحقل", "تحديد عرض الحقل ليناسب المحتوى الموجود فيه."],
            ["إخفاء / إظهار الحقول", "إخفاء حقل معين أو إعادة إظهار الحقول المخفية مسبقاً."],
            ["تجميد الحقول", "تثبيت حقل ومنع حركته عند التمرير لتسهيل المطابقة وتقليل الخطأ في الجداول الكبيرة."],
            ["إلغاء تجميد كافة الحقول", "إعادة كافة الحقول المثبتة إلى طبيعتها."],
            ["بحث", "البحث عن كلمة داخل الجدول مع إمكانية استبدالها بأخرى."],
            ["إدراج حقل", "إضافة حقل جديد قبل الحقل الذي تقف عليه."],
            ["إعادة تسمية الحقل", "تغيير اسم الحقل مع عدم إمكانية تكرار أسماء الحقول."],
            ["حذف الحقل", "إزالة الحقول غير المحتاجة من الجدول."]
          ] }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/lecture3-part2.js` (109 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  var lec3 = app.data && app.data.lectures && app.data.lectures["lecture-3"];
  if (!lec3) return;

  var part2Sections = [
    {
      id: "l3-queries-overview",
      title: "الاستعلامات وأنواعها",
      pageRef: "ص 8 و15",
      blocks: [
        { type: "paragraph", text: "الاستعلام هو طلب نتائج بيانات أو إجراء على البيانات أو كلاهما (سؤال بسيط، حسابات، تجميع من جدول أو عدة جداول، إضافة أو حذف أو تغيير بيانات)." },
        { type: "cards", items: [
          { badge: "1", title: "استعلامات التحديد", text: "استرداد بيانات من جدول أو إجراء عمليات حسابية." },
          { badge: "2", title: "استعلامات الإجراء", text: "إضافة البيانات أو حذفها أو تغييرها." },
          { badge: "3", title: "استعلام تجميع بيانات", text: "تجميع البيانات من الجداول وعرضها باستخدام نموذج أو تقرير." }
        ] },
        { type: "diagram", id: "l3-query-tree", caption: "دليل اختيار معالج الاستعلام المناسب في مسائل الامتحان." },
        { type: "callout", variant: "important", title: "متى نختار تصميم الاستعلام؟ (ص 15)", text: "المعالجات الأربعة مناسبة للاستعلامات البسيطة؛ أما إذا أردنا بيانات من عدة جداول معاً فيُفضَّل استخدام «تصميم الاستعلامات» وذلك لتحديد نوع العلاقة بين الجداول." }
      ]
    },
    {
      id: "l3-query-wizards",
      title: "معالجات الاستعلام الأربعة",
      pageRef: "ص 8–15",
      blocks: [
        { type: "process", title: "1. معالج الاستعلامات البسيطة (ص 8–9)", goal: "عرض حقول محددة من جدول (أو أكثر) — مثال: اسم الطالب وتقديره فقط من جدول الطلاب.", access: "إنشاء ← استعلامات ← معالج الاستعلامات ← معالج الاستعلامات البسيطة", steps: [
          "اختر الجدول/الاستعلام (جدول الطلاب).",
          ["انقل الحقول المطلوبة من «الحقول المتوفرة» إلى «الحقول المحددة» بأزرار ", { ltr: "<  <<  >  >>" }, "."],
          "سمِّ الاستعلام (مثال: تقدير الطلاب) واختر «عرض الاستعلام» أو «تعديل التصميم» ثم إنهاء."
        ], result: "يظهر الاستعلام تحت «استعلامات» في جزء التنقل عارضاً الحقول المختارة فقط. (تنبيه ص9: عنوان النافذة في صورة الملزمة كُتب خطأً الجدولية)." },
        { type: "process", title: "2. معالج الاستعلامات الجدولية Crosstab (ص 10–11)", goal: "تحويل الجدول إلى صفوف وأعمدة تعرض دالة تجميعية عند التقاطع.", access: "معالج الاستعلامات ← معالج الاستعلامات الجدولية", steps: [
          "اختر الجدول (عرض: جداول / استعلامات / كلاهما).",
          "اختر حقول عناوين الصفوف (حتى ثلاثة حقول؛ مثال: تقدير الطالب).",
          "اختر حقل عناوين الأعمدة (مثال: اسم الطالب).",
          ["اختر الحقل والدالة عند التقاطع؛ الدوال التسع بالصورة: ", { ltr: "Avg, Count, First, Last, Max, Min, StDev, Sum, Var" }, " (المثال: Max على درجات الطالب)."],
          "فعّل خيار تضمين مجاميع الصفوف ثم سمِّ الاستعلام (الطلاب_Crosstab) واضغط إنهاء."
        ], result: "جدول مضغوط صفوفه التقديرات وأعمدته أسماء الطلاب وتقاطعاته أعلى درجة." },
        { type: "process", title: "3. معالج البحث عن تكرار (ص 12–13)", goal: "اكتشاف القيم المكررة في جدول أو استعلام مفرد.", access: "معالج الاستعلامات ← معالج استعلام البحث عن التكرار", steps: [
          "اختر الجدول (مثال: المواد الدراسية).",
          "اختر الحقل المتوقع فيه التكرار (مثال: هندسة انتاج).",
          "اختر الحقول الإضافية للعرض (مثال: اسم الطالب).",
          "سمِّ الاستعلام (البحث عن التكرار في المواد الدراسية) واضغط إنهاء."
        ], result: "يعرض فقط السجلات ذات القيم المكررة (مثال الملف: القيمة 48 لمحمد أبو العلا وهشام رأفت)." },
        { type: "process", title: "4. معالج البحث عن غير المتطابقات (ص 13–15)", goal: "إيجاد سجلات جدول ليس لها أي ارتباط بسجلات في جدول آخر.", access: "معالج الاستعلامات ← معالج استعلام البحث عن غير المتطابقات", steps: [
          "اختر الجدول الأول الذي تريد سجلاته غير المرتبطة (مثال: الطلاب).",
          "اختر الجدول المرتبط (مثال: المواد الدراسية).",
          ["حدد الحقل المطابق في الجدولين ثم انقر زر ", { ltr: "<=>" }, " لربطهما (اسم الطالب ", { ltr: "<=>" }, " اسم الطالب)."],
          "اختر الحقول المراد عرضها (اسم الطالب، درجات الطالب) وسمِّ الاستعلام ثم إنهاء."
        ], result: "يعرض السجلات غير المرتبطة فقط (مثال الصورة: علي هويدي — 190)." }
      ]
    },
    {
      id: "l3-forms-reports-macro",
      title: "النماذج والتقارير والماكرو",
      pageRef: "ص 15–17",
      blocks: [
        { type: "table", caption: "الفرق بين النماذج والتقارير (ص 15–16)", firstColHeader: true, headers: ["وجه المقارنة", "النماذج (Forms)", "التقارير (Reports)"], rows: [
          ["طريقة الإخراج", "تُعرض على شاشة الحاسوب للتفاعل.", "مطبوعات ورقية مخصصة للطباعة."],
          ["الاستخدام الرئيسي", "إدخال وتحرير وعرض البيانات، التحكم في الوصول، منع الإدخالات غير الصحيحة، أزرار مساعدة.", "تحديد البيانات للطباعة وتنسيق التسميات والرؤوس والرسومات."],
          ["مصدر البيانات", "جدول أو استعلام.", "جدول واحد (مصدر سجل التقرير) أو عدة جداول عبر استعلام واحد أو أكثر."],
          ["طرق الإنشاء الظاهرة", "نموذج، تصميم النموذج، نموذج فارغ، معالج النماذج، التنقل، نماذج إضافية.", "تقرير، تصميم التقرير، تقرير فارغ، معالج التقارير، تسميات."]
        ] },
        { type: "cards", items: [
          { title: "خطوات الأداة «نموذج»", text: "من جزء التنقل انقر الجدول/الاستعلام ← إنشاء ← نماذج ← نموذج. يفتح تلقائياً في عرض التخطيط مع التنقل بين السجلات." },
          { title: "خطوات الأداة «تقرير»", text: "من جزء التنقل انقر الجدول/الاستعلام ← إنشاء ← تقارير ← تقرير. يفتح تلقائياً في عرض التخطيط." }
        ] },
        { type: "callout", variant: "important", title: "الماكرو (ص 17)", text: ["أداة تسمح بتنفيذ المهام بصورة تلقائية وإضافة وظائف للنماذج والتقارير وعناصر التحكم. مثال الملف: إضافة زر أمر داخل نموذج وإرفاق حدث «عند النقر» بماكرو ينفّذ الأوامر تلقائياً. (أزرار المجموعة بالصورة: ماكرو، وحدة نمطية، وحدة نمطية للفئة، ", { ltr: "Visual Basic" }, ")."] }
      ]
    },
    {
      id: "l3-finalize-accde",
      title: "إنهاء القاعدة وACCDE",
      pageRef: "ص 17–19",
      blocks: [
        { type: "paragraph", text: "الهدف من إنهاء قاعدة البيانات هو تجميعها في ملف نهائي يقبل البيانات الجديدة ويستعرض السابقة دون السماح لغير المصمم بالتعديل على خواص الجداول أو النماذج أو البرمجة." },
        { type: "diagram", id: "l3-finalize-flow", caption: "مسار إعداد قاعدة البيانات النهائية وتحويلها إلى ACCDE." },
        { type: "table", caption: "الخيارات العشرة في: ملف ← خيارات Access ← قاعدة البيانات الحالية (ص 17–18)", firstColHeader: true, headers: ["#", "الخيار", "الغرض / التفاصيل"], rows: [
          ["1", "عنوان التطبيق", "الاسم الظاهر للمستخدم وفي شريط عنوان Access 2010 فقط."],
          ["2", "أيقونة التطبيق", "تعيين أيقونة مخصصة لشكل التطبيق."],
          ["3", "عرض النموذج", "اختيار نموذج الواجهة الذي يظهر فور فتح التطبيق."],
          ["4", "شريط المعلومات", "عرض شريط الحالة أو إخفاؤه."],
          ["5", "ضغط عند الإغلاق", "ضغط قاعدة البيانات عند إغلاقها لتقليل مساحة التخزين."],
          ["6", "جزء التنقل", "إخفاء جزء التنقل من نافذة التطبيق."],
          ["7", "تخصيص الشريط", "تخصيص الشريط الأساسي عند فتح التطبيق."],
          ["8", "التصحيح التلقائي", "خيارات التصحيح التلقائي للبيانات/الاسم."],
          ["9", "خيارات البحث للبيانات", ["التحكم بالبحث (بالصورة: حقول محلية مفهرسة/غير مفهرسة، ", { ltr: "ODBC" }, "، حد ", { ltr: "1000" }, " سجل افتراضياً)."]],
          ["10", "ذاكرة التخزين المؤقت", ["مسح أو الإبقاء عليها عند الإغلاق (لخدمة ويب وجداول ", { ltr: "SharePoint" }, ")."]]
        ] },
        { type: "callout", variant: "info", title: "رسالة ما بعد النقر على موافق (ص 19)", text: "«يجب إغلاق قاعدة البيانات الحالية ثم إعادة فتحها ليصبح الإجراء المحدد نافذ المفعول»." },
        { type: "process", title: "إنشاء ملف ACCDE (ص 19)", role: "تحويل التطبيق النهائي إلى صيغة تنفيذية مقفلة التصميم.", access: "ملف ← حفظ ونشر ← إنشاء ACCDE", steps: [
          "نفّذ خطوات الخيارات العشرة السابقة دون تنفيذ أمر الإغلاق.",
          "افتح: ملف ← حفظ ونشر ← إنشاء ACCDE.",
          "انقر «حفظ باسم» ثم اكتب اسم الملف الجديد واحفظه.",
          "أغلق برنامج Access 2010 إغلاقاً نهائياً."
        ], result: ["ملف جديد بامتداد ", { ltr: ".accde" }, " (خيارات أخرى ظاهرة بالصورة: Template وPackage and Sign وBack Up Database وSharePoint)."] },
        { type: "table", caption: "الفرق بين ACCDB و ACCDE وفق المحاضرة (ص 19)", firstColHeader: true, headers: ["الامتداد", "الوصف في المحاضرة"], rows: [
          [{ ltr: ".accdb" }, "التطبيق الكامل بعد الإعدادات السابقة، ويحتاج برنامج Access 2010 لفتحه وتشغيله."],
          [{ ltr: ".accde" }, "تصفه المحاضرة بأنه ملف تنفيذي ذاتي التشغيل يُحفظ بعد الخطوات السابقة دون إغلاق القاعدة أولاً."]
        ] },
        { type: "callout", variant: "warning", title: "حاشية علمية مفصولة", text: ["نقلت الجدولة أعلاه نص المحاضرة الحرفي للامتحان؛ وتقنياً خارج اختصار الملزمة يظل ملف ", { ltr: ".accde" }, " بحاجة إلى Access أو ", { ltr: "Access Runtime" }, " لتشغيله بينما يُجمّد تعديل التصميم والشيفرة."] }
      ]
    }
  ];

  lec3.sections = lec3.sections.concat(part2Sections);
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/quiz-lecture1.js` (134 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.quizzes = app.data.quizzes || {};

  app.data.quizzes["lecture-1"] = [
    {
      id: "q1-01", lecture: "lecture-1", type: "mcq", difficulty: "easy", sourcePage: "ص 3",
      prompt: "ما الهدف الأساسي لنظم المعلومات الإدارية (MIS)؟",
      options: [
        "تصميم شبكات الاتصال فقط",
        "توفير معلومات دقيقة ومناسبة وفي الوقت المناسب لدعم القرار",
        "استبدال جميع الموظفين داخل المؤسسة",
        "تخزين البيانات دون معالجتها"
      ],
      correctIndex: 1,
      explanation: "بحسب ص3، يهدف MIS لتوفير معلومات دقيقة ومناسبة وفي الوقت المناسب لدعم عملية اتخاذ القرار."
    },
    {
      id: "q1-02", lecture: "lecture-1", type: "mcq", difficulty: "easy", sourcePage: "ص 4",
      prompt: "أي مما يلي يُمثّل «التغذية الراجعة (Feedback)» في نظام المعلومات؟",
      options: ["البيانات الخام", "تحويل البيانات إلى معلومات", "التقارير النهائية", "تصحيح وتحديث النظام"],
      correctIndex: 3,
      explanation: "في ص4، التغذية الراجعة هي عنصر تصحيح وتحديث النظام."
    },
    {
      id: "q1-03", lecture: "lecture-1", type: "mcq", difficulty: "easy", sourcePage: "ص 8",
      prompt: "أي عبارة تصف «البيانات» بصورة صحيحة؟",
      options: ["حقائق خام قبل معالجتها", "تقارير جاهزة للقرار", "سياسات إدارية", "مقارنات نهائية للمبيعات"],
      correctIndex: 0,
      explanation: "البيانات حقائق خام، أما المعلومات فهي بيانات تمت معالجتها (ص8)."
    },
    {
      id: "q1-04", lecture: "lecture-1", type: "tf", difficulty: "easy", sourcePage: "ص 6",
      prompt: "العلاقة بين الإدارة ونظم المعلومات هي علاقة تكاملية يكون فيها النظام مصدراً للمعلومات والإدارة مستخدماً لها.",
      correctBool: true,
      explanation: "ورد النص حرفياً في ص6: علاقة تكاملية بين الإدارة كمستخدم والنظام كمصدر للمعلومات."
    },
    {
      id: "q1-05", lecture: "lecture-1", type: "tf", difficulty: "easy", sourcePage: "ص 9",
      prompt: "المرونة في التكيف مع التغيرات تُعد من خصائص نظم المعلومات الإدارية.",
      correctBool: true,
      explanation: "الخصائص الأربع في ص9: دقة المعلومات، التكامل بين الأقسام، المرونة، والسرعة."
    },
    {
      id: "q1-06", lecture: "lecture-1", type: "classic", difficulty: "easy", sourcePage: "ص 10",
      prompt: "اذكر مكونات نظم المعلومات الإدارية الخمسة كما وردت في المحاضرة.",
      modelAnswer: "1. الموارد البشرية. 2. البرمجيات. 3. العتاد (الأجهزة). 4. قواعد البيانات. 5. إجراءات التشغيل.",
      explanation: "مأخوذة مباشرة من شريحة ص10."
    },
    {
      id: "q1-07", lecture: "lecture-1", type: "mcq", difficulty: "medium", sourcePage: "ص 7",
      prompt: "ما الاختصار الصحيح لنظم دعم الإدارة العليا؟",
      options: ["TPS", "DSS", "ESS", "MIS"],
      correctIndex: 2,
      explanation: "وفق ص7: TPS نظم تشغيلية، DSS دعم القرار، ESS دعم الإدارة العليا، MIS المعلومات الإدارية."
    },
    {
      id: "q1-08", lecture: "lecture-1", type: "mcq", difficulty: "medium", sourcePage: "ص 13",
      prompt: "أي مما يلي يُصنَّف ضمن التحديات الشائعة في MIS وفق ص13؟",
      options: ["دقة المعلومات", "مقاومة التغيير داخل المؤسسة", "تسهيل الاتصال", "زيادة الكفاءة التشغيلية"],
      correctIndex: 1,
      explanation: "مقاومة التغيير أحد المخاطر والتحديات الأربعة في ص13، بينما البقية خصائص أو أهداف."
    },
    {
      id: "q1-09", lecture: "lecture-1", type: "tf", difficulty: "medium", sourcePage: "ص 4 و10",
      prompt: "عدد مكونات نظم المعلومات الإدارية في ص10 يساوي أربعة مكونات هي: مدخلات ومعالجة ومخرجات وتغذية راجعة.",
      correctBool: false,
      explanation: "التصحيح: العناصر الأربعة المذكورة هي «مكونات نظم المعلومات» في ص4، أما مكونات MIS في ص10 فهي خمسة (موارد بشرية، برمجيات، عتاد، قواعد بيانات، إجراءات تشغيل)."
    },
    {
      id: "q1-10", lecture: "lecture-1", type: "tf", difficulty: "medium", sourcePage: "ص 14",
      prompt: "تتضمن التوجهات المستقبلية لـ MIS التحول نحو الأنظمة السحابية والتكامل مع إنترنت الأشياء (IoT).",
      correctBool: true,
      explanation: "ص14 تذكر: الذكاء الاصطناعي والبيانات الضخمة، الأنظمة السحابية، والتكامل مع IoT."
    },
    {
      id: "q1-11", lecture: "lecture-1", type: "classic", difficulty: "medium", sourcePage: "ص 8",
      prompt: "قارن بين البيانات والمعلومات مع ذكر المثال الوارد في المحاضرة.",
      modelAnswer: "البيانات: حقائق خام قبل المعالجة (مثال: أرقام المبيعات اليومية). المعلومات: بيانات تمت معالجتها فأصبحت ذات معنى لدعم القرار (مثال: تقرير يوضح الاتجاه العام للمبيعات).",
      explanation: "الفرق الجوهري هو المعالجة التي تحوّل الحقائق الخام إلى مخرج مفيد."
    },
    {
      id: "q1-12", lecture: "lecture-1", type: "applied", difficulty: "medium", sourcePage: "ص 4 و8",
      prompt: "قام متجر بتسجيل 500 فاتورة يومية ثم أصدر برنامج الإدارة تقريراً يبين أكثر صنف مبيعاً هذا الشهر. ما الترتيب الصحيح لـ (الفواتير ← إصدار التقرير ← التقرير)؟",
      options: [
        "مخرجات ← مدخلات ← معالجة",
        "مدخلات ← معالجة ← مخرجات",
        "تغذية راجعة ← مدخلات ← مخرجات",
        "معالجة ← تغذية راجعة ← مدخلات"
      ],
      correctIndex: 1,
      explanation: "الفواتير اليومية بيانات خام (مدخلات)، وتحليلها (معالجة)، والتقرير النهائي معلومات (مخرجات)."
    },
    {
      id: "q1-13", lecture: "lecture-1", type: "mcq", difficulty: "hard", sourcePage: "ص 11 و5",
      prompt: "مؤسسة تشتكي من تكرار الأخطاء الإدارية وطول وقت استخراج تقارير المخزون. أي محورين في المحاضرة يعالجان هذا الوضع؟",
      options: [
        "المخاطر والتحديات فقط",
        "أهمية MIS وأمثلة استخدامها (مراقبة المخزون والتقارير)",
        "المستقبل وإنترنت الأشياء فقط",
        "إلغاء قواعد البيانات"
      ],
      correctIndex: 1,
      explanation: "أهمية MIS (ص5) تشمل توفير الوقت والجهد وتقليل الأخطاء الإدارية، وأمثلة الاستخدام (ص11) تشمل مراقبة المخزون وإعداد التقارير."
    },
    {
      id: "q1-14", lecture: "lecture-1", type: "tf", difficulty: "hard", sourcePage: "ص 13",
      prompt: "يقتصر تحدي أمن المعلومات في MIS على الجوانب البرمجية، ولا توجد تكاليف للصيانة أو التحديث.",
      correctBool: false,
      explanation: "التصحيح: ص13 تنص صراحةً على أن «تكاليف التطبيق والصيانة» و«تحديث الأنظمة باستمرار» من التحديات الأساسية بجانب أمن المعلومات ومقاومة التغيير."
    },
    {
      id: "q1-15", lecture: "lecture-1", type: "classic", difficulty: "hard", sourcePage: "ص 4–5 و9",
      prompt: "اشرح كيف يؤدي غياب خاصية «التكامل بين الأقسام» إلى إضعاف أهداف نظم المعلومات الإدارية.",
      modelAnswer: "عند غياب التكامل بين الأقسام تتجزأ البيانات ولا تصل المعلومات بشكل منظم وسريع إلى الإدارة، مما يضعف تسهيل الاتصال داخل المؤسسة ويقلل الكفاءة التشغيلية ويؤثر سلباً على دقة القرارات وجودة التخطيط والرقابة.",
      explanation: "ربط بين خصائص MIS (ص9) وأهدافها (ص4) وعلاقتها بالإدارة (ص6)."
    },
    {
      id: "q1-16", lecture: "lecture-1", type: "applied", difficulty: "hard", sourcePage: "ص 10 و13",
      prompt: "اشترت شركة أجهزة حديثة وبرمجيات جديدة لكنها فشلت في الاستفادة منها لأن الموظفين يرفضون العمل عليها ولا توجد قواعد تشغيل مكتوبة. أي مكونين من ص10 وتحدٍ من ص13 ظهر هنا؟",
      options: [
        "العتاد والبرمجيات / انخفاض التكاليف",
        "الموارد البشرية وإجراءات التشغيل / مقاومة التغيير",
        "قواعد البيانات فقط / أمن المعلومات",
        "التغذية الراجعة / إنترنت الأشياء"
      ],
      correctIndex: 1,
      explanation: "العنصران الناقصان هما الموارد البشرية وإجراءات التشغيل (ص10)، والتحدي الظاهر هو مقاومة التغيير داخل المؤسسة (ص13)."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/quiz-lecture2.js` (143 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.quizzes = app.data.quizzes || {};

  app.data.quizzes["lecture-2"] = [
    {
      id: "q2-01", lecture: "lecture-2", type: "mcq", difficulty: "easy", sourcePage: "ص 2",
      prompt: "في أي مرحلة يُستخدم مخطط الكيانات والعلاقات (ERD)؟",
      options: ["مرحلة طباعة التقارير", "مرحلة التصميم المفاهيمي", "مرحلة تشفير الملف", "مرحلة الصيانة النهائية"],
      correctIndex: 1,
      explanation: "بحسب ص2، يُستخدم ERD أثناء مرحلة التصميم المفاهيمي وينتج عنه النموذج الأولي لقاعدة البيانات."
    },
    {
      id: "q2-02", lecture: "lecture-2", type: "mcq", difficulty: "easy", sourcePage: "ص 5",
      prompt: "كيف تُرسم الصفة المشتقة في مخطط ERD؟",
      options: ["مستطيل مزدوج", "بيضاوي مزدوج", "بيضاوي متقطع الحدود", "معين مظلل"],
      correctIndex: 2,
      explanation: "الصفة المشتقة (مثل عمر الحيوان) تُرسم ببيضاوي متقطع الحدود (ص5)."
    },
    {
      id: "q2-03", lecture: "lecture-2", type: "mcq", difficulty: "easy", sourcePage: "ص 6",
      prompt: "ما الشكل المستخدم لتمثيل العلاقة في مخطط ERD وما صيغة اسمها؟",
      options: ["مستطيل بصيغة جمع", "معين بصيغة فعل", "دائرة بصيغة صفة", "مثلث برقم"],
      correctIndex: 1,
      explanation: "شكل العلاقة معين نكتب داخله اسم العلاقة بصيغة فعل (ص6)."
    },
    {
      id: "q2-04", lecture: "lecture-2", type: "tf", difficulty: "easy", sourcePage: "ص 3",
      prompt: "يمثل الكيان «جدولاً» لاحقاً، وتمثل الوحدة (الحالة) من الكيان «سجلاً» داخل الجدول.",
      correctBool: true,
      explanation: "هذا ما تنص عليه شريحة ص3 بمثال جدول الطلاب وسجلاته (بيان، فاطمة، موفق، يحيى)."
    },
    {
      id: "q2-05", lecture: "lecture-2", type: "tf", difficulty: "easy", sourcePage: "ص 13",
      prompt: "لتصدير مخطط ERD كصورة في برنامج Dia نختار: ملف ← تصدير ← اختيار مكان الحفظ.",
      correctBool: true,
      explanation: "خطوات التصدير الموضحة حرفياً في ص13."
    },
    {
      id: "q2-06", lecture: "lecture-2", type: "classic", difficulty: "easy", sourcePage: "ص 10",
      prompt: "عدد الخطوات الخمس لبناء مخطط ERD بالترتيب الوارد في المحاضرة.",
      modelAnswer: "1. نحدد الكيانات. 2. نحدد العلاقات. 3. رسم المخطط. 4. تحديد نوع العلاقة. 5. تحديد نوع قيود الاشتراك.",
      explanation: "مذكورة بالترتيب في أعلى شريحة ص10."
    },
    {
      id: "q2-07", lecture: "lecture-2", type: "mcq", difficulty: "medium", sourcePage: "ص 4–5",
      prompt: "صفة «رقم هاتف» لمالك الحيوان في مسألة PCC تُصنَّف على أنها:",
      options: ["صفة مشتقة", "صفة متعددة القيم", "مفتاح أساسي", "كيان ضعيف"],
      correctIndex: 1,
      explanation: "رُسمت ببيضاوي مزدوج في ص5 وص12 للدلالة على تعدد القيم."
    },
    {
      id: "q2-08", lecture: "lecture-2", type: "mcq", difficulty: "medium", sourcePage: "ص 8",
      prompt: "ما الاسم الآخر الذي تطلقه المحاضرة على «الاشتراك الكلي»؟",
      options: ["ارتباط مؤقت", "ارتباط وجود", "علاقة أحادية", "تفرع مفتاحي"],
      correctIndex: 1,
      explanation: "تنص ص8: ويسمى بـ «ارتباط وجود» لأن وجود وحدة من كيان يستلزم ارتباطها بوحدة من كيان آخر."
    },
    {
      id: "q2-09", lecture: "lecture-2", type: "tf", difficulty: "medium", sourcePage: "ص 9",
      prompt: "كل كيان يشترك بعلاقة اشتراك كلي مع كيان آخر يُعد بالضرورة كياناً ضعيفاً.",
      correctBool: false,
      explanation: "التصحيح: تنفي ص9 ذلك صراحةً! مثال: «حيوان» في PCC يشترك كلياً مع المالك لكنه كيان قوي يملك مفتاحه Tag."
    },
    {
      id: "q2-10", lecture: "lecture-2", type: "tf", difficulty: "medium", sourcePage: "ص 7",
      prompt: "العلاقة بين «الطالب» و«المادة» في مثال ص7 هي علاقة كثير إلى كثير (M:N).",
      correctBool: true,
      explanation: "في ص7: [طالب] — N — <يدرس> — M — [مادة]."
    },
    {
      id: "q2-11", lecture: "lecture-2", type: "classic", difficulty: "medium", sourcePage: "ص 8–9",
      prompt: "اشرح الفرق بين الاشتراك الكلي والاشتراك الجزئي مستخدماً مثال «الطالب والسجل الطبي».",
      modelAnswer: "الاشتراك الكلي (ارتباط وجود): كل وحدة في الكيان يجب أن ترتبط بوحدة في الآخر؛ فلا يوجد سجل طبي دون طالب (خط مزدوج جهة السجل). الاشتراك الجزئي: بعض الوحدات ترتبط وبعضها لا؛ إذ يمكن وجود طالب وليس لديه سجل طبي (خط مفرد جهة الطالب).",
      explanation: "مستخلص من ص8 وص9."
    },
    {
      id: "q2-12", lecture: "lecture-2", type: "applied", difficulty: "medium", sourcePage: "ص 7 وص 12",
      prompt: "في مركز PCC، إذا كان كل طبيب يعالج عدة حيوانات، فما نوع العلاقة بين «طبيب» و«حيوان»؟",
      options: ["1:1", "1:N (واحد من جهة الطبيب وكثير من جهة الحيوان)", "M:N", "لا توجد علاقة"],
      correctIndex: 1,
      explanation: "مؤكدة في ص7 (1 عند الطبيب وN عند الحيوان)، مع تنبيه أن رمز N1 في ص12 سهو مطبعي عن N."
    },
    {
      id: "q2-13", lecture: "lecture-2", type: "mcq", difficulty: "hard", sourcePage: "ص 9",
      prompt: "مما يتكون مفتاح الكيان الضعيف وفق المحاضرة؟",
      options: [
        "من اسمه فقط",
        "من مفتاح الكيان القوي المعرِّف له مع مفتاحه الجزئي",
        "من صفة مشتقة دائماً",
        "من رقم هاتف المالك"
      ],
      correctIndex: 1,
      explanation: "تنص ص9: المفتاح للكيان الضعيف هو مفتاح الكيان القوي الذي يعرفه مع مفتاحه الجزئي."
    },
    {
      id: "q2-14", lecture: "lecture-2", type: "tf", difficulty: "hard", sourcePage: "ص 10 و12",
      prompt: "يتطابق نص مسألة PCC في ص10 حرفياً مع جميع صفات وتسميات الرسم الموجود في ص12.",
      correctBool: false,
      explanation: "التصحيح: توجد فروق منها وجود «تاريخ ميلاد» في ص10 مقابل «بلاد المنشأ» في ص12، ورسم «راتب» منقطة في ص12، وكتابة «N1» على علاقة يعالج، واختصار «مسؤول عن الحيوان» إلى «مسؤول»."
    },
    {
      id: "q2-15", lecture: "lecture-2", type: "classic", difficulty: "hard", sourcePage: "ص 10 و12",
      prompt: "حلل مسألة PCC: اذكر الكيانات الأربعة ومفتاح كل كيان، وحدد أي جهة تحمل اشتراكاً كلياً ولماذا.",
      modelAnswer: "الكيانات والمفاتيح: مالك الحيوان (رقم)، حيوان (Tag)، مسؤول عن الحيوان (رقم)، طبيب (رقم). الاشتراك الكلي يقع من جهة «حيوان» في علاقة «يملك» مع «مالك الحيوان»، لأنه لا يمكن وجود حيوان بالمركز دون مالك.",
      explanation: "ملخص التحليل التطبيقي الكامل لص10 وص12."
    },
    {
      id: "q2-16", lecture: "lecture-2", type: "applied", difficulty: "hard", sourcePage: "ص 3–5 و8–9",
      prompt: "في نظام مدرسة: لكل طالب اسم مقسم إلى (أول، كنية)، ويمتلك أرقام هواتف، وعمره يُحسب من تاريخ ميلاده، ولا يُنشأ «إشعار غياب» إلا مرتبطاً بطالب دون مفتاح مستقل له. أي وصف ينطبق؟",
      options: [
        "الاسم بسيطة، الهواتف مشتقة، إشعار الغياب قوي",
        "الاسم مركبة، الهواتف متعددة القيم، العمر مشتقة، إشعار الغياب كيان ضعيف باشتراك كلي",
        "العمر مفتاح أساسي والهواتف مركبة",
        "جميع الصفات متعددة القيم"
      ],
      correctIndex: 1,
      explanation: "جمع عملي لأنواع الصفات الأربع والكيان الضعيف المرتبط باشتراك كلي."
    },
    {
      id: "q2-17", lecture: "lecture-2", type: "applied", difficulty: "hard", sourcePage: "ص 11",
      prompt: "لجعل كيان «مُدرج» في برنامج Dia كياناً ضعيفاً أو تعديل صفة لتصبح مفتاحاً أساسياً، ما الطريقة المذكورة في المحاضرة؟",
      options: [
        "حذفه وإعادة تشغيل البرنامج",
        "النقر عليه ثم تعديل الخصائص (النقر مرتين على الكيان لتعديل خصائصه)",
        "تصديره كصورة أولاً",
        "إضافة حقل ترقيم تلقائي في Word"
      ],
      correctIndex: 1,
      explanation: "بحسب ص11: بالنقر مرتين على الكيان نعدل خصائصه (الاسم، جعله ضعيفاً)، وبالنقر على الصفة نعينها مشتقة أو متعددة أو مفتاحاً."
    },
    {
      id: "q2-18", lecture: "lecture-2", type: "mcq", difficulty: "medium", sourcePage: "ص 3",
      prompt: "أي مثال يمثل «كياناً له وجود منطقي» وفق تصنيف ص3؟",
      options: ["حيوان", "موظف", "مالك الحيوان", "مادة دراسية"],
      correctIndex: 3,
      explanation: "تصنف ص3 الوجود المنطقي إلى «شركة خارجية، مادة»، بينما حيوان ومالك الحيوان والموظف وجود فعلي."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/quiz-lecture3.js` (142 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};
  app.data.quizzes = app.data.quizzes || {};

  app.data.quizzes["lecture-3"] = [
    {
      id: "q3-01", lecture: "lecture-3", type: "mcq", difficulty: "easy", sourcePage: "ص 1",
      prompt: "ما الفرق العملي الذي ذكرته المحاضرة بين Access 2010 وبقية برامج الأوفيس عند بدء العمل؟",
      options: ["لا يدعم اللغة العربية", "يجب إنشاء الملف وتسميته أولاً قبل العمل عليه", "لا يحتاج حفظاً أبداً", "يعمل داخل المتصفح فقط"],
      correctIndex: 1,
      explanation: "تنص ملاحظة ص1 على أن جميع برامج أوفيس تحفظ لاحقاً إلا Access فيجب عمل الملف وتسميته أولاً."
    },
    {
      id: "q3-02", lecture: "lecture-3", type: "mcq", difficulty: "easy", sourcePage: "ص 4",
      prompt: "ما الامتداد المميز لملفات قواعد بيانات Access 2010؟",
      options: [".docx", ".accdb", ".xlsx", ".pptx"],
      correctIndex: 1,
      explanation: "ص4 تنص على أن الامتداد المميز لملفات قواعد البيانات هو accdb."
    },
    {
      id: "q3-03", lecture: "lecture-3", type: "mcq", difficulty: "easy", sourcePage: "ص 3",
      prompt: "في جدول Access، ماذا يمثّل «الصف» وماذا يمثّل «العمود»؟",
      options: ["الصف = حقل، العمود = سجل", "الصف = سجل، العمود = حقل", "كلاهما تقارير", "الصف = ماكرو، العمود = نموذج"],
      correctIndex: 1,
      explanation: "بحسب ص3 وص5: الصفوف هي السجلات والأعمدة هي الحقول."
    },
    {
      id: "q3-04", lecture: "lecture-3", type: "tf", difficulty: "easy", sourcePage: "ص 1",
      prompt: "التغيير الرئيسي الظاهر في Access 2010 عن 2007 هو استبدال زر أوفيس بمجموعة «ملف».",
      correctBool: true,
      explanation: "هذا ما تذكره المقدمة في ص1 حرفياً."
    },
    {
      id: "q3-05", lecture: "lecture-3", type: "tf", difficulty: "easy", sourcePage: "ص 7",
      prompt: "يُسمح لحقل المفتاح الأساسي أن يترك فارغاً أو خالياً في بعض السجلات.",
      correctBool: false,
      explanation: "التصحيح: من أبرز صفتَي المفتاح الأساسي (ص7) أن لا يكون خالياً أو فارغاً وأن يعرّف كل صف بطريقة فريدة."
    },
    {
      id: "q3-06", lecture: "lecture-3", type: "classic", difficulty: "easy", sourcePage: "ص 3–4",
      prompt: "عدد كائنات قاعدة البيانات الستة الظاهرة في جزء التنقل داخل Access 2010.",
      modelAnswer: "1. الجداول. 2. الاستعلامات. 3. النماذج. 4. التقارير. 5. وحدات الماكرو. 6. الوحدات النمطية.",
      explanation: "واردة بالترتيب في ص3 وص4."
    },
    {
      id: "q3-07", lecture: "lecture-3", type: "mcq", difficulty: "medium", sourcePage: "ص 7",
      prompt: "كيف نعين أكثر من حقل معاً كمفتاح أساسي مركب في عرض تصميم الجدول؟",
      options: ["بالنقر بزر الماوس الأيمن واختيار حذف", "النقر على الأول ثم الاستمرار بالضغط على Ctrl والنقر على الثاني ثم مفتاح أساسي", "بتجميد الحقلين", "بإخفاء الحقلين"],
      correctIndex: 1,
      explanation: "الخطوة رقم 6 في ص7 تشرح تعيين المفتاح المركب باستخدام مفتاح Ctrl."
    },
    {
      id: "q3-08", lecture: "lecture-3", type: "mcq", difficulty: "medium", sourcePage: "ص 14",
      prompt: "ما وظيفة الزر <=> في معالج استعلام البحث عن غير المتطابقات؟",
      options: ["حذف الجدول", "تحديد علاقة المطابقة بين الحقلين في الجدولين", "ترتيب الأرقام تنازلياً", "إخفاء الحقل"],
      correctIndex: 1,
      explanation: "ص14: نختار الحقل المطابق بين الجدولين ثم ننقر زر <=> لتحديد العلاقة بين الحقلين."
    },
    {
      id: "q3-09", lecture: "lecture-3", type: "mcq", difficulty: "medium", sourcePage: "ص 16",
      prompt: "ما الاختلاف الظاهر بين النماذج والتقارير كما ورد في المحاضرة؟",
      options: ["النماذج للطباعة والتقارير للشاشات", "النماذج للشاشات والتقارير مطبوعات ورقية للطباعة", "لا يوجد أي فرق", "التقارير لا تعتمد على الجداول"],
      correctIndex: 1,
      explanation: "ص16: تتشابه التقارير والنماذج بالتصميم وتختلف بالإخراج؛ التقارير مطبوعات ورقية والنماذج عبر الشاشات."
    },
    {
      id: "q3-10", lecture: "lecture-3", type: "tf", difficulty: "medium", sourcePage: "ص 17",
      prompt: "يتيح الماكرو إضافة وظائف تلقائية عند النقر على زر أمر داخل نموذج.",
      correctBool: true,
      explanation: "المثال المذكور نصاً في ص17."
    },
    {
      id: "q3-11", lecture: "lecture-3", type: "tf", difficulty: "medium", sourcePage: "ص 8",
      prompt: "عند إعادة تسمية حقل في جدول Access يُسمح بتكرار الاسم نفسه لحقل آخر داخل الجدول.",
      correctBool: false,
      explanation: "التصحيح: تنص ص8 على «إعادة تسمية الحقل مع ملاحظة عدم إمكانية تكرار أسماء الحقول»."
    },
    {
      id: "q3-12", lecture: "lecture-3", type: "classic", difficulty: "medium", sourcePage: "ص 8",
      prompt: "اشرح الفرق بين أنواع الاستعلامات الثلاثة: التحديد، والإجراء، وتجميع البيانات.",
      modelAnswer: "استعلام التحديد: استرداد بيانات من جدول أو إجراء حسابات. استعلام الإجراء: إضافة أو حذف أو تغيير البيانات. استعلام تجميع البيانات: تجميع البيانات من الجداول وعرضها باستخدام نموذج أو تقرير.",
      explanation: "مأخوذة مباشرة من ص8."
    },
    {
      id: "q3-13", lecture: "lecture-3", type: "applied", difficulty: "medium", sourcePage: "ص 10–11",
      prompt: "يريد مدرس عرض التقديرات كصفوف، وأسماء الطلاب كأعمدة، وأعلى درجة (Max) عند تقاطع كل تقدير مع الطالب. أي معالج يستخدم؟",
      options: ["معالج الاستعلامات البسيطة", "معالج الاستعلامات الجدولية (Crosstab)", "البحث عن التكرار", "غير المتطابقات"],
      correctIndex: 1,
      explanation: "الاستعلام الجدولي Crosstab يعرض صفوفاً وأعمدة مع دالة تجميعية (مثل Max أو Sum) عند التقاطع (ص10–11)."
    },
    {
      id: "q3-14", lecture: "lecture-3", type: "applied", difficulty: "medium", sourcePage: "ص 12–13",
      prompt: "لديك جدول «المواد الدراسية» وتريد معرفة أسماء الطلاب الذين تكررت لهم نفس الدرجة «48». ما المعالج الأنسب؟",
      options: ["البحث عن التكرار", "غير المتطابقات", "البسيطة", "الماكرو"],
      correctIndex: 0,
      explanation: "معالج البحث عن التكرار يعثر على القيم المكررة داخل جدول أو استعلام مفرد (ص12–13)."
    },
    {
      id: "q3-15", lecture: "lecture-3", type: "applied", difficulty: "hard", sourcePage: "ص 13–15",
      prompt: "تريد قائمة بأسماء الطلاب الموجودين في جدول «الطلاب» ولا يوجد لهم أي سجل مقابل في جدول «المواد الدراسية». أي معالج تستخدم؟",
      options: ["البسيطة", "الجدولية", "البحث عن التكرار", "البحث عن غير المتطابقات"],
      correctIndex: 3,
      explanation: "يبحث هذا المعالج عن السجلات غير المرتبطة بسجلات أخرى في جدول ثانٍ باستخدام <=> (ص13–15)."
    },
    {
      id: "q3-16", lecture: "lecture-3", type: "mcq", difficulty: "hard", sourcePage: "ص 19",
      prompt: "لإنشاء ملف ACCDE بعد ضبط خيارات قاعدة البيانات الحالية العشرة، ما الخطوة المهمة قبل فتح «حفظ ونشر»؟",
      options: ["حذف جميع الجداول", "عدم تنفيذ أمر إغلاق قاعدة البيانات أولاً", "تغيير اسم الويندوز", "طباعة جميع التقارير"],
      correctIndex: 1,
      explanation: "تنص ص19 على تنفيذ ذلك «بعد إجراء الخطوات السابقة بدون تنفيذ أمر الإغلاق» ثم ملف ← حفظ ونشر ← إنشاء ACCDE."
    },
    {
      id: "q3-17", lecture: "lecture-3", type: "tf", difficulty: "hard", sourcePage: "ص 15",
      prompt: "عند جلب بيانات من عدة جداول وتحديد نوع العلاقة بينها يُفضَّل استخدام «تصميم الاستعلامات» بدلاً من المعالجات البسيطة.",
      correctBool: true,
      explanation: "ملاحظة صريحة في ص15."
    },
    {
      id: "q3-18", lecture: "lecture-3", type: "classic", difficulty: "hard", sourcePage: "ص 17–19",
      prompt: "اذكر خمسة من خيارات «قاعدة البيانات الحالية» عند إنهاء القاعدة، ونص الرسالة التي تظهر بعد النقر على موافق.",
      modelAnswer: "من الخيارات العشرة: كتابة اسم التطبيق، وضع أيقونة التطبيق، اختيار النموذج الواجهة، عرض/إخفاء شريط المعلومات، ضغط قاعدة البيانات عند الإغلاق، إخفاء جزء التنقل، تخصيص الشريط الأساسي، التصحيح التلقائي، خيارات البحث، ذاكرة التخزين المؤقت. الرسالة: «يجب إغلاق قاعدة البيانات الحالية ثم إعادة فتحها ليصبح الإجراء المحدد نافذ المفعول».",
      explanation: "ملخص ص17–19."
    },
    {
      id: "q3-19", lecture: "lecture-3", type: "mcq", difficulty: "hard", sourcePage: "ص 6",
      prompt: "أي مما يلي يُضبط من الإعدادات الإقليمية للويندوز في أنواع بيانات Access؟",
      options: ["مذكرة", "عملة", "مرفق", "ارتباط تشعبي"],
      correctIndex: 1,
      explanation: "ص6: عملة — ويتم إعداد نوع العملة من الإعدادات الإقليمية للويندوز."
    },
    {
      id: "q3-20", lecture: "lecture-3", type: "applied", difficulty: "hard", sourcePage: "ص 7–8",
      prompt: "لديك جدول كبير يحتوي 40 حقلاً وتريد تثبيت عمود «الاسم» أمامك أثناء التمرير أفقياً لمطابقة الأرقام وتقليل الخطأ. أي أمر تستخدم؟",
      options: ["إخفاء الحقل", "تجميد الحقل", "حذف الحقل", "إدراج حقل"],
      correctIndex: 1,
      explanation: "ص7–8: تجميد الحقول يثبت حقلاً معيناً لمنع حركته عند التمرير مما يسهل المطابقة ويقلل الخطأ."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
```

### `js/data/strings.js` (158 سطر)
```javascript
(function (root) {
  "use strict";

  var app = root.MISApp || (root.MISApp = {});
  app.data = app.data || {};

  app.data.STRINGS = {
    app: {
      title: "ملخص نظم المعلومات",
      brandShort: "MIS",
      skipLink: "الانتقال للمحتوى",
      footerNote: "مرجع دراسي تفاعلي لمقرر نظم المعلومات",
      storageFallback: "الحفظ المحلي معطل؛ تُحفظ التغييرات لهذه الجلسة فقط.",
      errorTitle: "تعذّر عرض القسم",
      errorBody: "حدث خطأ غير متوقع أثناء تجهيز المحتوى.",
      errorRetry: "إعادة المحاولة",
      pendingTitle: "قسم قيد الإعداد",
      pendingBody: "لم تكتمل ملفات هذه الوحدة بعد."
    },
    nav: {
      label: "التنقل الرئيسي",
      lecture1: "المحاضرة الأولى",
      lecture2: "المحاضرة الثانية",
      lecture3: "المحاضرة الثالثة",
      exams: "الاختبارات",
      search: "بحث سريع",
      themeDark: "الوضع الداكن",
      themeLight: "الوضع الفاتح",
      menu: "الفهرس",
      close: "إغلاق"
    },
    lectures: {
      "lecture-1": { short: "MIS", title: "نظم المعلومات الإدارية", pages: "16 صفحة" },
      "lecture-2": { short: "ERD", title: "مخطط الكيانات والعلاقات", pages: "13 صفحة" },
      "lecture-3": { short: "Access", title: "Microsoft Access 2010", pages: "19 صفحة" }
    },
    toc: {
      title: "موضوعات المحاضرة",
      collapse: "إخفاء الفهرس",
      expand: "إظهار الفهرس",
      progress: "نسبة الإنجاز",
      reviewed: "تمت المراجعة",
      markReviewed: "تحديد كمُراجع",
      unmarkReviewed: "إلغاء المراجعة",
      prevTopic: "الموضوع السابق",
      nextTopic: "الموضوع التالي",
      goExam: "اختبر فهمك"
    },
    blocks: {
      definition: "تعريف",
      compareTitle: "الفرق بين",
      important: "معلومة مهمة",
      examTip: "نقطة امتحان",
      sourceNote: "ملاحظة مصدرية",
      example: "مثال توضيحي",
      warning: "انتبه",
      recallTitle: "استرجاع سريع",
      showAnswer: "إظهار الحل",
      hideAnswer: "إخفاء الحل",
      stepRole: "الوظيفة",
      stepGoal: "الهدف",
      stepAccess: "طريقة الوصول",
      stepList: "الخطوات",
      stepResult: "النتيجة المتوقعة",
      tableHint: "مرّر الجدول أفقياً عند الحاجة"
    },
    erd: {
      title: "مخطط PCC التفاعلي",
      zoomIn: "تكبير",
      zoomOut: "تصغير",
      reset: "ملاءمة",
      fullscreen: "ملء الشاشة",
      exitFullscreen: "إغلاق العرض",
      modeP12: "رسم ص12",
      modeP10: "مقارنة ص10",
      wheelHint: "Ctrl + العجلة للتكبير",
      legendTitle: "دليل الرموز",
      inspectorTitle: "تفاصيل العنصر",
      inspectorEmpty: "انقر أي كيان أو علاقة أو صفة لعرض شرحها.",
      entity: "كيان",
      weakEntity: "كيان ضعيف",
      relationship: "علاقة",
      attribute: "صفة بسيطة",
      primaryKey: "مفتاح أساسي",
      multivalued: "متعددة القيم",
      derived: "صفة مشتقة",
      totalPart: "اشتراك كلي",
      partialPart: "اشتراك جزئي",
      discrepancy: "تباين مصدري",
      cardinality: "نوع العلاقة",
      participation: "قيد المشاركة"
    },
    quiz: {
      title: "بنك الاختبارات",
      tabQuiz: "اختبار تفاعلي",
      tabCards: "بطاقات المراجعة",
      lectureFilter: "المحاضرة",
      diffFilter: "المستوى",
      typeFilter: "نوع السؤال",
      all: "الكل",
      diffEasy: "سهل",
      diffMedium: "متوسط",
      diffHard: "متقدم",
      typeMcq: "اختيار متعدد",
      typeTf: "صح أو خطأ",
      typeClassic: "كلاسيكي",
      typeApplied: "تطبيقي",
      start: "ابدأ الاختبار",
      retry: "إعادة الاختبار",
      check: "تحقق",
      next: "السؤال التالي",
      prev: "السؤال السابق",
      finish: "عرض النتيجة",
      showSolution: "إظهار الحل",
      hideSolution: "إخفاء الحل",
      correct: "إجابة صحيحة",
      wrong: "إجابة خاطئة",
      trueLabel: "صح",
      falseLabel: "خطأ",
      explanation: "التوضيح",
      modelAnswer: "الإجابة النموذجية",
      scoreTitle: "نتيجة الاختبار",
      wrongReview: "مراجعة الأخطاء",
      noWrong: "أجبت جميع الأسئلة بشكل صحيح.",
      emptyState: "لا توجد أسئلة مطابقة للتصفية.",
      classicNote: "أسئلة مقالية: حاول الإجابة شفهياً ثم اعرض النموذج.",
      questionCount: "عدد الأسئلة",
      answeredOf: "تمت الإجابة",
      historyTitle: "آخر المحاولات"
    },
    cards: {
      title: "بطاقات التكرار المتباعد",
      flip: "اقلب البطاقة",
      again: "أعد قريباً",
      good: "تذكّرتها",
      easy: "أتقنتها",
      dueNow: "مستحقة الآن",
      allDone: "أتممت البطاقات المستحقة.",
      boxLabel: "صندوق",
      showAll: "عرض الكل",
      resetCards: "تصفير التقدم",
      answerLabel: "الإجابة",
      questionLabel: "السؤال",
      remaining: "المتبقية"
    },
    search: {
      title: "بحث سريع",
      placeholder: "ابحث عن مفهوم أو مصطلح",
      emptyPrompt: "اكتب كلمة للبحث في المحاضرات الثلاث.",
      noResults: "لا توجد نتائج مطابقة.",
      resultCount: "النتائج",
      shortcutHint: "Ctrl + K"
    },
    shortcuts: {
      hint: "اختصارات: 1-4 للتنقل · D للسمة · / للبحث"
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
```

### `tests/test_core.js` (142 سطر)
```javascript
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");

function createSandbox(throwStorage) {
  const store = new Map();
  const mockStorage = {
    getItem: (k) => {
      if (throwStorage) throw new Error("SecurityError");
      return store.has(k) ? store.get(k) : null;
    },
    setItem: (k, v) => {
      if (throwStorage) throw new Error("SecurityError");
      store.set(k, String(v));
    },
    removeItem: (k) => {
      if (throwStorage) throw new Error("SecurityError");
      store.delete(k);
    }
  };
  const sandbox = {
    console, Map, Set, URLSearchParams, Date, Object, Array, JSON, String, Boolean, Number,
    encodeURIComponent, decodeURIComponent, setTimeout,
    location: { hash: "" },
    history: { replaceState: (_, __, h) => { sandbox.location.hash = h; } },
    addEventListener: () => {},
    document: {
      documentElement: { setAttribute: () => {} },
      addEventListener: () => {},
      removeEventListener: () => {},
      createElement: (tag) => ({ tag, children: [], setAttribute() {}, appendChild(c) { this.children.push(c); }, addEventListener() {}, dataset: {} }),
      createTextNode: (t) => ({ text: t }),
      getElementById: () => null
    },
    localStorage: mockStorage
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  return { sandbox, rawStore: store };
}

function loadScripts(sandbox, relPaths) {
  for (const rel of relPaths) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), sandbox, { filename: rel });
  }
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("  [PASS]", name);
}

const coreFiles = [
  "js/core/namespace.js", "js/core/storage.js", "js/core/arabic.js",
  "js/core/router.js", "js/data/strings.js", "js/data/lecture1.js", "js/data/quiz-lecture1.js"
];

console.log("=== Core & Lecture 1 Unit Tests ===");

test("Arabic normalization strips diacritics and unifies letters", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const ar = sandbox.MISApp.core.arabic;
  assert.strictEqual(ar.normalize("الإِدَارِيَّةُ"), "الاداريه");
  assert.strictEqual(ar.normalize("  مُصْطَلَح  MIS  "), "مصطلح mis");
  assert.strictEqual(ar.containsQuery("نظم المعلومات الإدارية", "اداريه"), true);
});

test("Arabic highlight segments preserve original text without RegExp bugs", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const ar = sandbox.MISApp.core.arabic;
  const segs = ar.findSegments("نظم المعلومات الإدارية (MIS)?", "اداريه");
  assert.strictEqual(segs.map((s) => s.text).join(""), "نظم المعلومات الإدارية (MIS)?");
  assert.strictEqual(segs.some((s) => s.match && s.text.includes("إداري")), true);
  assert.strictEqual(ar.findSegments("اختبار ? + * [ ]", "?").some((s) => s.match), true);
});

test("Storage falls back to memory when localStorage throws", () => {
  const { sandbox } = createSandbox(true);
  loadScripts(sandbox, coreFiles);
  const st = sandbox.MISApp.core.storage;
  assert.strictEqual(st.isPersistent(), false);
  st.saveState({ theme: "dark", progress: { "l1-intro": true } });
  const loaded = st.loadState();
  assert.strictEqual(loaded.theme, "dark");
  assert.strictEqual(loaded.progress["l1-intro"], true);
});

test("Storage recovers from corrupted JSON safely (cross-realm safe)", () => {
  const { sandbox, rawStore } = createSandbox(false);
  rawStore.set("mis_study_state_v1", "{bad-json");
  loadScripts(sandbox, coreFiles);
  const loaded = sandbox.MISApp.core.storage.loadState();
  assert.strictEqual(loaded.theme, "light");
  assert.strictEqual(JSON.stringify(loaded.quizHistory), "[]");
  assert.strictEqual(Array.from(loaded.quizHistory).length, 0);
});

test("Router parses and builds hashes safely including params", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const rt = sandbox.MISApp.core.router;
  const parsed = rt.parseHash("#lecture-2/pcc-erd?mode=p10");
  assert.strictEqual(parsed.view, "lecture-2");
  assert.strictEqual(parsed.section, "pcc-erd");
  assert.strictEqual(parsed.params.mode, "p10");
  assert.strictEqual(rt.parseHash("#invalid-view").view, "lecture-1");
  assert.strictEqual(rt.buildHash("exams", "", { tab: "cards" }), "#exams?tab=cards");
});

test("Lecture 1 data and quiz bank integrity", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const lec = sandbox.MISApp.data.lectures["lecture-1"];
  const quiz = sandbox.MISApp.data.quizzes["lecture-1"];
  assert.strictEqual(lec.sections.length, 9);
  assert.strictEqual(new Set(lec.sections.map((s) => s.id)).size, lec.sections.length);
  assert.ok(quiz.length >= 16);
  const qIds = new Set();
  const validTypes = new Set(["mcq", "tf", "classic", "applied"]);
  const validDiff = new Set(["easy", "medium", "hard"]);
  for (const q of quiz) {
    assert.ok(!qIds.has(q.id), "Duplicate quiz id: " + q.id);
    qIds.add(q.id);
    assert.ok(validTypes.has(q.type) && validDiff.has(q.difficulty));
    assert.ok(q.explanation && q.explanation.length > 5);
    if (Array.isArray(q.options)) assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    else if (q.type === "tf") assert.strictEqual(typeof q.correctBool, "boolean");
    else assert.ok(q.modelAnswer && q.modelAnswer.length > 5);
  }
});

console.log(`Result: PASSED (${passed} tests)`);
```

### `tests/test_erd.js` (104 سطر)
```javascript
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");

function createContext() {
  const sandbox = { console, Set, Map, Object, Array, Math, String, Boolean, Number };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const rel of ["js/data/lecture2.js", "js/data/lecture2-pcc-data.js", "js/data/quiz-lecture2.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), sandbox, { filename: rel });
  }
  return sandbox.MISApp.data;
}

function overlaps(a, b) {
  return !(a.x2 <= b.x1 || a.x1 >= b.x2 || a.y2 <= b.y1 || a.y1 >= b.y2);
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("  [PASS]", name);
}

console.log("=== Lecture 2 & PCC ERD Geometry Tests ===");

test("PCC ERD contains 4 entities, 3 relationships, valid refs, and PKs", () => {
  const erd = createContext().pccErd;
  assert.strictEqual(erd.entities.length, 4);
  assert.strictEqual(erd.relationships.length, 3);
  const entIds = new Set(erd.entities.map((e) => e.id));
  for (const r of erd.relationships) {
    assert.ok(entIds.has(r.from), "Missing from entity: " + r.from);
    assert.ok(entIds.has(r.to), "Missing to entity: " + r.to);
  }
  const owns = erd.relationships.find((r) => r.id === "owns");
  assert.strictEqual(owns.totalTo, true, "Animal must have total participation with Owner");
  const treats = erd.relationships.find((r) => r.id === "treats");
  assert.strictEqual(treats.cardToP12, "N1");
  assert.strictEqual(treats.cardToP10, "N");

  for (const id of entIds) {
    const hasPk = erd.attributes.some((a) => a.entity === id && a.kind === "pk");
    assert.ok(hasPk, "Entity missing PK: " + id);
  }
});

test("PCC ERD SVG bounding boxes have ZERO overlaps and fit inside viewBox", () => {
  const erd = createContext().pccErd;
  const boxes = [];
  for (const e of erd.entities) {
    boxes.push({ id: "E:" + e.id, x1: e.x - e.w / 2, y1: e.y - e.h / 2, x2: e.x + e.w / 2, y2: e.y + e.h / 2 });
  }
  for (const r of erd.relationships) {
    boxes.push({ id: "R:" + r.id, x1: r.x - r.hw, y1: r.y - r.hh, x2: r.x + r.hw, y2: r.y + r.hh });
  }
  for (const a of erd.attributes) {
    boxes.push({ id: "A:" + a.id, x1: a.x - a.rx, y1: a.y - a.ry, x2: a.x + a.rx, y2: a.y + a.ry });
  }
  for (const b of boxes) {
    assert.ok(b.x1 >= 10 && b.y1 >= 10 && b.x2 <= erd.viewBox.w - 10 && b.y2 <= erd.viewBox.h - 10, "Out of viewBox: " + b.id);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      assert.strictEqual(overlaps(boxes[i], boxes[j]), false, `Overlap between ${boxes[i].id} and ${boxes[j].id}`);
    }
  }
});

test("Lecture 2 data and quiz bank integrity (18 questions across 4 types & 3 levels)", () => {
  const data = createContext();
  const lec = data.lectures["lecture-2"];
  const quiz = data.quizzes["lecture-2"];
  assert.strictEqual(lec.sections.length, 7);
  assert.strictEqual(quiz.length, 18);
  const ids = new Set();
  const types = new Set();
  const diffs = new Set();
  for (const q of quiz) {
    assert.ok(!ids.has(q.id), "Duplicate quiz id: " + q.id);
    ids.add(q.id);
    types.add(q.type);
    diffs.add(q.difficulty);
    assert.ok(q.explanation && q.explanation.length > 5);
    if (Array.isArray(q.options)) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    } else if (q.type === "tf") {
      assert.strictEqual(typeof q.correctBool, "boolean");
    } else {
      assert.ok(q.modelAnswer && q.modelAnswer.length > 5);
    }
  }
  assert.deepStrictEqual([...types].sort(), ["applied", "classic", "mcq", "tf"]);
  assert.deepStrictEqual([...diffs].sort(), ["easy", "hard", "medium"]);
});

console.log(`Result: PASSED (${passed} tests)`);
```

### `tests/test_quiz.js` (118 سطر)
```javascript
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");

function createCtx() {
  const sandbox = {
    console, Map, Set, Object, Array, JSON, String, Boolean, Number, Math, Date,
    document: {
      createElement: (t) => ({ tag: t, setAttribute() {}, appendChild() {}, addEventListener() {}, dataset: {} }),
      createTextNode: (t) => ({ text: t }),
      getElementById: () => null
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const rel of [
    "js/core/namespace.js", "js/core/arabic.js", "js/data/strings.js",
    "js/data/lecture1.js", "js/data/lecture2.js", "js/data/lecture3-part1.js", "js/data/lecture3-part2.js",
    "js/data/quiz-lecture1.js", "js/data/quiz-lecture2.js", "js/data/quiz-lecture3.js",
    "js/data/flashcards.js", "js/components/quiz-engine.js", "js/components/search-modal.js"
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), sandbox, { filename: rel });
  }
  return sandbox.MISApp;
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("  [PASS]", name);
}

console.log("=== Quiz Engine, Leitner & Cross-Lecture Search Tests ===");

test("Full quiz pool has 54 questions across 3 lectures, 4 types, 3 levels", () => {
  const app = createCtx();
  const eng = app.components.quizEngine;
  const all = eng.filterQuestions(app.data.quizzes, { lecture: "all", difficulty: "all", type: "all" });
  assert.strictEqual(all.length, 54);
  assert.strictEqual(new Set(all.map((q) => q.id)).size, 54);
  const hardL3 = eng.filterQuestions(app.data.quizzes, { lecture: "lecture-3", difficulty: "hard", type: "applied" });
  assert.ok(hardL3.length >= 2);
});

test("Quiz engine never marks checked before attempt and grades accurately", () => {
  const app = createCtx();
  const eng = app.components.quizEngine;
  const qMcq = app.data.quizzes["lecture-1"][0];
  const qTf = app.data.quizzes["lecture-1"].find((q) => q.type === "tf");
  const qClassic = app.data.quizzes["lecture-1"].find((q) => q.type === "classic");

  const session = eng.createSession([qMcq, qTf, qClassic]);
  assert.strictEqual(eng.checkAnswer(session, qMcq), null);
  eng.selectAnswer(session, qMcq.id, qMcq.correctIndex);
  assert.strictEqual(eng.checkAnswer(session, qMcq), true);
  assert.strictEqual(eng.selectAnswer(session, qMcq.id, 0), false);

  eng.revealSolution(session, qTf.id);
  const res = eng.gradeSession(session);
  assert.strictEqual(res.autoTotal, 2);
  assert.strictEqual(res.classicCount, 1);
  assert.strictEqual(res.correct, 1);
  assert.strictEqual(res.wrong, 1);
  assert.strictEqual(res.pct, 50);
  assert.strictEqual(res.wrongItems[0].revealedOnly, true);
});

test("Classic-only grading avoids NaN percentage", () => {
  const app = createCtx();
  const eng = app.components.quizEngine;
  const classics = eng.filterQuestions(app.data.quizzes, { type: "classic" });
  assert.ok(classics.length >= 9);
  const res = eng.gradeSession(eng.createSession(classics));
  assert.strictEqual(res.autoTotal, 0);
  assert.strictEqual(res.pct, null);
});

test("Leitner spaced repetition filters due cards properly", () => {
  const app = createCtx();
  const eng = app.components.quizEngine;
  const cards = app.data.flashcards;
  const now = 1000000;
  const leitner = { "fc-101": { box: 2, nextReview: now + 50000 }, "fc-201": { box: 1, nextReview: now - 10 } };
  const due = eng.getDueFlashcards(cards, leitner, now, false);
  assert.strictEqual(due.some((c) => c.id === "fc-101"), false);
  assert.strictEqual(due.some((c) => c.id === "fc-201"), true);
  assert.strictEqual(eng.getDueFlashcards(cards, leitner, now, true).length, cards.length);
});

test("Cross-lecture normalized Arabic search finds items across all 3 PDFs", () => {
  const app = createCtx();
  const search = app.components.searchModal.searchItems;
  assert.ok(search("اداريه").some((h) => h.lectureId === "lecture-1"));
  assert.ok(search("اشتراك كلي").some((h) => h.lectureId === "lecture-2"));
  assert.ok(search("accde").some((h) => h.lectureId === "lecture-3"));
  assert.ok(search("Crosstab").some((h) => h.lectureId === "lecture-3"));
});

test("STRINGS dictionary contains zero empty values", () => {
  const app = createCtx();
  function walk(obj, prefix) {
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (typeof v === "string") assert.ok(v.trim().length > 0, "Empty string: " + prefix + k);
      else if (v && typeof v === "object") walk(v, prefix + k + ".");
    }
  }
  walk(app.data.STRINGS, "");
});

console.log(`Result: PASSED (${passed} tests)`);
```

### `tests/verify_static.py` (185 سطر)
```python
#!/usr/bin/env python3
"""Static quality gate: line limits, Zero Palette, UTF-8, tokens, and RTL/a11y checks."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

EXPECTED_MAX_LINES = 350
WARN_LINES = 300

INSTALLER_RE = re.compile(r"^apply_batch_\d+\.py$")
BATCH_PENDING_ASSETS = {
    "js/data/lecture3-part1.js", "js/data/lecture3-part2.js",
    "js/data/quiz-lecture3.js", "js/data/flashcards.js",
    "js/components/diagrams-l3.js", "js/components/lecture-view.js",
    "js/components/quiz-engine.js", "js/components/quiz-view.js",
    "js/components/search-modal.js", "js/app.js",
}
BATCH_2_ASSETS = {
    "css/erd.css", "css/quiz.css", "js/data/lecture1.js",
    "js/data/quiz-lecture1.js", "js/components/blocks.js",
    "js/components/header.js", "js/components/toc.js",
    "js/components/diagrams-l1.js",
}
BATCH_3_ASSETS = {
    "js/data/lecture2.js", "js/data/lecture2-pcc-data.js",
    "js/components/diagrams-l2-glossary.js", "js/components/erd-viewer.js",
    "js/data/quiz-lecture2.js",
}

TEXT_EXTS = {".html", ".css", ".js", ".py", ".md"}
HEX_COLOR_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
COLOR_FN_RE = re.compile(r"\b(?:rgba?|hsla?)\s*\(")
TAILWIND_RE = re.compile(r"\b(?:slate|red|blue|gray|zinc|emerald|amber|indigo)-\d{2,3}\b")
LAZY_RE = re.compile(r"(TODO:\s*Implement|//\s*باقي الكود|Existing code remains)")
UNSAFE_TEMPLATE_RE = re.compile(r"new\s+RegExp\s*\(\s*`[^`]*\\\?")
CSS_VAR_DEF_RE = re.compile(r"(--[a-zA-Z0-9-]+)\s*:")
CSS_VAR_USE_RE = re.compile(r"var\(\s*(--[a-zA-Z0-9-]+)")
HTML_REF_RE = re.compile(r'(?:src|href)="(?!https?://|#)([^"]+)"')
BODY_TAG_TEXT_RE = re.compile(r"<(?:span|button|label|a|h[1-6]|p)\b[^>]*>([^<]*[\u0600-\u06FFa-zA-Z]+[^<]*)</")


def allowed_pending(phase: int) -> set[str]:
    if phase >= 5:
        return set()
    items = set(BATCH_PENDING_ASSETS)
    if phase < 3:
        items |= BATCH_3_ASSETS
    if phase < 2:
        items |= BATCH_2_ASSETS
    return items


def collect_files(root: Path) -> list[Path]:
    result: list[Path] = []
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        if any(p in {".backups", "__pycache__", ".git", "node_modules"} for p in path.parts):
            continue
        if path.parent.resolve() == root.resolve() and INSTALLER_RE.fullmatch(path.name):
            continue
        if path.suffix.lower() in TEXT_EXTS:
            result.append(path)
    return result


def check_tokens(root: Path, files: list[Path], errors: list[str]) -> None:
    tokens_path = root / "css" / "tokens.css"
    if not tokens_path.is_file():
        errors.append("Missing css/tokens.css")
        return
    defined = set(CSS_VAR_DEF_RE.findall(tokens_path.read_text(encoding="utf-8")))
    for path in files:
        if path.suffix.lower() != ".css" or path.resolve() == tokens_path.resolve():
            continue
        text = path.read_text(encoding="utf-8")
        for used in sorted(set(CSS_VAR_USE_RE.findall(text))):
            if used not in defined:
                errors.append(f"Undefined CSS var {used} in {path.relative_to(root)}")


def check_index(root: Path, phase: int, errors: list[str], pending: list[str]) -> None:
    idx = root / "index.html"
    if not idx.is_file():
        errors.append("Missing index.html")
        return
    html = idx.read_text(encoding="utf-8")
    for req in ('lang="ar"', 'dir="rtl"', 'name="viewport"', "<header", "<main", "<footer"):
        if req not in html:
            errors.append(f"index.html missing required attribute/landmark: {req}")
    body_start = html.find("<body")
    if body_start != -1:
        for match in BODY_TAG_TEXT_RE.finditer(html[body_start:]):
            errors.append(f"Hardcoded literal UI text in index.html body: {match.group(1).strip()}")
    allowed = allowed_pending(phase)
    for ref in HTML_REF_RE.findall(html):
        if (root / ref).is_file():
            continue
        if ref in allowed:
            pending.append(ref)
        else:
            errors.append(f"Missing referenced asset in index.html: {ref}")


def run_checks(root: Path, phase: int) -> int:
    errors: list[str] = []
    warnings: list[str] = []
    pending: list[str] = []
    files = collect_files(root)
    if not files:
        print(f"[FAIL] No project files found in {root}")
        return 1

    self_path = Path(__file__).resolve()
    for path in files:
        rel = path.relative_to(root).as_posix()
        try:
            raw = path.read_bytes()
            if raw.startswith(b"\xef\xbb\xbf"):
                errors.append(f"UTF-8 BOM disallowed in {rel}")
            text = raw.decode("utf-8")
        except UnicodeDecodeError as exc:
            errors.append(f"Invalid UTF-8 in {rel}: {exc}")
            continue

        lines = text.splitlines()
        if len(lines) > EXPECTED_MAX_LINES:
            errors.append(f"Line limit exceeded ({len(lines)} > {EXPECTED_MAX_LINES}): {rel}")
        elif len(lines) > WARN_LINES:
            warnings.append(f"Near line limit ({len(lines)} lines): {rel}")

        if path.resolve() == self_path:
            continue

        if rel != "css/tokens.css" and path.suffix.lower() in {".css", ".js", ".html"}:
            if COLOR_FN_RE.search(text):
                errors.append(f"Zero Palette violation (rgb/hsl fn) in {rel}")
            if TAILWIND_RE.search(text):
                errors.append(f"Zero Palette violation (palette utility) in {rel}")
            if path.suffix.lower() == ".css" and HEX_COLOR_RE.search(text):
                errors.append(f"Zero Palette violation (hex color) in {rel}")

        if LAZY_RE.search(text):
            errors.append(f"Lazy placeholder found in {rel}")
        if UNSAFE_TEMPLATE_RE.search(text):
            errors.append(f"Unsafe RegExp template literal in {rel}")
        if rel == "js/core/shortcuts.js" and "event.key" in text:
            errors.append("shortcuts.js must use event.code instead of event.key")

    check_tokens(root, files, errors)
    check_index(root, phase, errors, pending)

    print(f"=== Static Verification (Phase {phase}) ===")
    print(f"Root: {root}")
    print(f"Scanned files: {len(files)}")
    if pending:
        print(f"Pending assets (later batches): {len(pending)}")
    for w in warnings:
        print(f"[WARN] {w}")
    for e in errors:
        print(f"[FAIL] {e}")
    if errors:
        print(f"Result: FAILED ({len(errors)} error(s))")
        return 1
    print("Result: PASSED (0 errors)")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument("--phase", type=int, default=5)
    args = parser.parse_args()
    return run_checks(args.root.resolve(), args.phase)


if __name__ == "__main__":
    raise SystemExit(main())
```
