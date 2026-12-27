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
