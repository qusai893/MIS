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

test("Arabic normalization handles CRLF whitespace cleanly", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const ar = sandbox.MISApp.core.arabic;
  const segs = ar.findSegments("نظم\r\nالمعلومات\tالإدارية", "المعلومات");
  assert.strictEqual(segs.map((s) => s.text).join(""), "نظم\r\nالمعلومات\tالإدارية");
  assert.strictEqual(segs.some((s) => s.match && s.text === "المعلومات"), true);
});

test("namespace el sets selected DOM property on option", () => {
  const { sandbox } = createSandbox(false);
  loadScripts(sandbox, coreFiles);
  const opt = sandbox.MISApp.el("option", { value: "a", selected: true }, "A");
  assert.strictEqual(opt.selected, true);
});

test("Modal manager prevents collisions, runs cleanup, and ignores mismatched close", () => {
  let activeModalRoot = { firstChild: null, appendChild(n) { this.firstChild = n; }, removeChild() { this.firstChild = null; } };
  let returned = 0;
  let closedFirst = 0;
  const prevFocus = { focus() { returned += 1; } };
  const makeNode = (tag) => ({
    tag, dataset: {}, children: [], style: {},
    setAttribute(k, v) { this[k] = v; },
    getAttribute(k) { return this[k]; },
    appendChild(c) { if (c) this.children.push(c); },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); },
    addEventListener() {},
    removeEventListener() {},
    querySelectorAll() { return []; },
    focus() {}
  });
  const sandbox = {
    console, Map, Set, URLSearchParams, Date, Object, Array, JSON, String, Boolean, Number,
    setTimeout: (fn) => fn(),
    document: {
      activeElement: prevFocus,
      body: { classList: { add() {}, remove() {} } },
      createElement: makeNode,
      createTextNode: (t) => ({ text: t }),
      getElementById: (id) => (id === "modal-root" ? activeModalRoot : null),
      addEventListener() {},
      removeEventListener() {}
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  loadScripts(sandbox, ["js/core/namespace.js", "js/data/strings.js", "js/components/modal.js"]);
  const modal = sandbox.MISApp.components.modal;
  modal.open({ id: "first", title: "A", onClose: () => { closedFirst += 1; } });
  assert.strictEqual(modal.isOpen(), true);
  modal.close("other");
  assert.strictEqual(modal.getActiveId(), "first");
  modal.open({ id: "second", title: "B" });
  assert.strictEqual(closedFirst, 1);
  assert.strictEqual(modal.getActiveId(), "second");
  modal.close("second");
  assert.strictEqual(modal.isOpen(), false);
  assert.ok(returned >= 1);
});

test("Shortcuts block navigation while modal is open and ignore Shift+Slash", () => {
  let docHandler = null;
  let navCalls = 0;
  let searchCalls = 0;
  let modalRoot = { firstChild: { dataset: { modal: "erd" } } };
  const sandbox = {
    console, Object, Array, String, Boolean,
    document: {
      getElementById: (id) => (id === "modal-root" ? modalRoot : null),
      addEventListener: (t, fn) => { if (t === "keydown") docHandler = fn; },
      removeEventListener() {}
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  loadScripts(sandbox, ["js/core/shortcuts.js"]);
  sandbox.MISApp.core.shortcuts.bind({
    onNavigate: () => { navCalls += 1; },
    onSearch: () => { searchCalls += 1; }
  });
  docHandler({ code: "Digit2", target: { tagName: "BODY" }, preventDefault() {} });
  assert.strictEqual(navCalls, 0);
  modalRoot.firstChild = null;
  docHandler({ code: "Slash", shiftKey: true, target: { tagName: "BODY" }, preventDefault() {} });
  assert.strictEqual(searchCalls, 0);
  docHandler({ code: "Slash", shiftKey: false, target: { tagName: "BODY" }, preventDefault() {} });
  assert.strictEqual(searchCalls, 1);
});

console.log(`Result: PASSED (${passed} tests)`);
