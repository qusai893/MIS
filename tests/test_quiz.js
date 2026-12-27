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
