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
