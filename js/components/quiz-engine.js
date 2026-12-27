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
