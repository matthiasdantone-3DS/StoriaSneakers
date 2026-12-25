/* ==========================================================================
   StoriaSneakers — quiz “Indovina l'anno”: 5 domande pescate a caso
   ========================================================================== */

(function () {
  "use strict";

  var SNEAKERS = window.SNEAKERS || [];
  var sneakerSVG = window.sneakerSVG;
  var TOTAL = 5;

  var $ = function (sel) { return document.querySelector(sel); };

  var els = {};
  var game = null;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function pickQuestions() {
    var pool = SNEAKERS.filter(function (s) {
      return typeof s.year === "number" && window.sneakerSVG;
    });
    var chosen = shuffle(pool).slice(0, Math.min(TOTAL, pool.length));
    return chosen.map(function (s) {
      var others = pool.filter(function (o) { return o.year !== s.year; });
      var years = Array.from(new Set(others.map(function (o) { return o.year; })));
      // preferisci anni vicini: sono le alternative più credibili
      var nearby = years.slice().sort(function (a, b) {
        return Math.abs(a - s.year) - Math.abs(b - s.year);
      }).slice(0, 9);
      var distractors = shuffle(nearby).slice(0, 3);
      var options = shuffle(distractors.concat([s.year]));
      return { sneaker: s, options: options, answer: s.year };
    });
  }

  function startGame() {
    game = {
      questions: pickQuestions(),
      index: 0,
      score: 0,
      answered: false,
      recap: []
    };
    els.result.hidden = true;
    els.body.hidden = false;
    renderQuestion();
  }

  function updateTop() {
    els.progress.textContent = "Domanda " + (game.index + 1) + " di " + game.questions.length;
    els.score.textContent = "Punti: " + game.score;
    var pct = (game.index / game.questions.length) * 100;
    els.bar.style.width = pct + "%";
  }

  function renderQuestion() {
    var q = game.questions[game.index];
    var s = q.sneaker;
    game.answered = false;

    updateTop();
    els.illustration.innerHTML = sneakerSVG(s, { alt: "Illustrazione di una sneaker" });
    els.illustration.style.setProperty("--tint", s.tint || "#ece5d7");
    els.brand.textContent = s.brand;
    els.question.innerHTML = "In che anno è nata la <strong>" + escapeHTML(s.name) + "</strong>?";
    els.feedback.textContent = "";
    els.feedback.className = "quiz-feedback";
    els.next.hidden = true;
    els.next.textContent = game.index === game.questions.length - 1 ? "Vedi il risultato" : "Prossima domanda";

    els.options.innerHTML = "";
    q.options.forEach(function (year) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.setAttribute("data-year", String(year));
      btn.textContent = String(year);
      btn.addEventListener("click", function () { answer(btn, year); });
      els.options.appendChild(btn);
    });
  }

  function answer(btn, year) {
    if (game.answered) return;
    game.answered = true;

    var q = game.questions[game.index];
    var s = q.sneaker;
    var correct = year === q.answer;

    if (correct) game.score += 1;

    Array.prototype.forEach.call(els.options.children, function (b) {
      var y = Number(b.getAttribute("data-year"));
      b.disabled = true;
      if (y === q.answer) {
        b.classList.add("is-correct");
      } else if (b === btn) {
        b.classList.add("is-wrong");
      } else {
        b.classList.add("is-dim");
      }
    });

    els.score.textContent = "Punti: " + game.score;

    if (correct) {
      els.feedback.textContent = "Esatto! Anno giusto: " + s.name + ", " + s.year + ".";
      els.feedback.className = "quiz-feedback is-ok";
    } else {
      els.feedback.textContent = "Non proprio: " + s.name + " è del " + s.year + ".";
      els.feedback.className = "quiz-feedback is-ko";
    }

    game.recap.push({ name: s.name, year: s.year, correct: correct, picked: year });
    els.next.hidden = false;
    els.next.focus();
  }

  function nextQuestion() {
    if (!game || !game.answered) return;
    if (game.index < game.questions.length - 1) {
      game.index += 1;
      renderQuestion();
      els.question.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      showResult();
    }
  }

  function showResult() {
    var total = game.questions.length;
    var score = game.score;
    els.bar.style.width = "100%";
    els.progress.textContent = "Quiz completato";
    els.body.hidden = true;
    els.result.hidden = false;

    var title, text, emoji;
    if (score === total) {
      emoji = "🏆";
      title = "Perfetto: " + score + " su " + total + "!";
      text = "Conosci le date meglio di un archivio. Sei ufficiale del sneaker club.";
    } else if (score >= 3) {
      emoji = "🔥";
      title = "Bel lavoro: " + score + " su " + total + "!";
      text = "Sei sulla buona strada. Rileggi le schede e riprova per fare punteggio pieno.";
    } else if (score >= 1) {
      emoji = "👟";
      title = score + " su " + total + ".";
      text = "Un buon inizio. La linea del tempo qui sopra è il modo più veloce per ripassare.";
    } else {
      emoji = "📚";
      title = "0 su " + total + ".";
      text = "Nessun problema: le date si imparano strada facendo. Riprova, le domande cambiano ogni volta.";
    }

    els.resultEmoji.textContent = emoji;
    els.resultTitle.textContent = title;
    els.resultText.textContent = text;

    els.recap.innerHTML = game.recap.map(function (r) {
      return '<li><span class="rec-name">' + escapeHTML(r.name) + " · " + r.year + "</span>" +
        (r.correct
          ? '<span class="rec-ok">✓ ' + r.picked + "</span>"
          : '<span class="rec-ko">✗ ' + r.picked + " → " + r.year + "</span>") +
        "</li>";
    }).join("");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    els = {
      card: $("#quiz-card"),
      progress: $("#quiz-progress"),
      score: $("#quiz-score"),
      bar: $("#quiz-bar-fill"),
      body: $("#quiz-body"),
      illustration: $("#quiz-illustration"),
      brand: $("#quiz-brand"),
      question: $("#quiz-question"),
      options: $("#quiz-options"),
      feedback: $("#quiz-feedback"),
      next: $("#quiz-next"),
      result: $("#quiz-result"),
      resultEmoji: $("#quiz-result-emoji"),
      resultTitle: $("#quiz-result-title"),
      resultText: $("#quiz-result-text"),
      recap: $("#quiz-recap"),
      restart: $("#quiz-restart")
    };

    if (!els.card || !SNEAKERS.length) return;

    els.next.addEventListener("click", nextQuestion);
    els.restart.addEventListener("click", startGame);

    startGame();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
