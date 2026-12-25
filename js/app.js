/* ==========================================================================
   StoriaSneakers — logica dell'app: ricerca, filtri, schede, timeline, copia
   ========================================================================== */

(function () {
  "use strict";

  var SNEAKERS = window.SNEAKERS || [];
  var BRANDS = window.BRANDS || [];
  var sneakerSVG = window.sneakerSVG;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var state = {
    query: "",
    brand: "",
    decade: "",
    open: new Set()
  };

  var els = {};
  var brandByName = {};
  BRANDS.forEach(function (b) { brandByName[b.name] = b; });

  /* ---------- Utilità ---------- */

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalize(str) {
    return String(str)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function decadeOf(year) {
    return Math.floor(year / 10) * 10;
  }

  function decadeLabel(dec) {
    return "Anni '" + String(dec).slice(2);
  }

  function heroSVG() {
    var sample = SNEAKERS.filter(function (s) { return s.id === "nike-air-force-1"; })[0] || SNEAKERS[0];
    if (!sample) return "";
    return sneakerSVG(sample, { className: "hero-shoe", alt: "Illustrazione decorativa di una sneaker" });
  }

  function toast(message) {
    var t = els.toast;
    if (!t) return;
    t.textContent = message;
    t.classList.add("is-visible");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () {
      t.classList.remove("is-visible");
    }, 2200);
  }

  /* ---------- Testo per la copia ---------- */

  function cardToText(s) {
    var lines = [];
    lines.push(s.name + " — " + s.brand + " (" + s.year + ")");
    lines.push("Nome originale: " + s.originalName);
    if (s.renamed) {
      lines.push("Nome attuale: " + s.name);
    } else {
      lines.push("Nome attuale: " + s.name + " (nome mai cambiato)");
    }
    lines.push("");
    lines.push("STORIA");
    lines.push(s.history);
    lines.push("");
    lines.push("NOMI");
    s.previousNames.forEach(function (n) {
      lines.push("- " + n.year + " · " + n.name + (n.note ? ": " + n.note : ""));
    });
    lines.push("");
    lines.push("DETTAGLI RICONOSCIBILI");
    s.details.forEach(function (d) {
      lines.push("- " + d);
    });
    lines.push("");
    lines.push("PERCHÉ CONTA");
    lines.push(s.why);
    lines.push("");
    lines.push("— StoriaSneakers");
    return lines.join("\n");
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) { resolve(); } else { reject(new Error("Copia non riuscita")); }
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  /* ---------- Filtri ---------- */

  function sneakerSearchText(s) {
    var parts = [s.name, s.brand, s.originalName, String(s.year)];
    s.previousNames.forEach(function (n) { parts.push(n.name); });
    return normalize(parts.join(" "));
  }

  function matchesFilters(s) {
    if (state.brand && s.brand !== state.brand) return false;
    if (state.decade && decadeOf(s.year) !== Number(state.decade)) return false;
    if (state.query) {
      var words = normalize(state.query).split(/\s+/).filter(Boolean);
      var hay = s._hay || (s._hay = sneakerSearchText(s));
      for (var i = 0; i < words.length; i++) {
        if (hay.indexOf(words[i]) === -1) return false;
      }
    }
    return true;
  }

  function visibleSneakers() {
    return SNEAKERS.filter(matchesFilters).sort(function (a, b) {
      return a.year - b.year || a.name.localeCompare(b.name, "it");
    });
  }

  /* ---------- Schede sneaker ---------- */

  function namesBlock(s) {
    return s.previousNames.map(function (n, i) {
      var isCurrent = i === s.previousNames.length - 1;
      return '<li class="' + (isCurrent ? "is-current" : "") + '">' +
        '<span class="name-year">' + esc(n.year) + "</span>" +
        '<span class="name-label">' + esc(n.name) + "</span>" +
        (n.note ? '<span class="name-note">' + esc(n.note) + "</span>" : "") +
        "</li>";
    }).join("");
  }

  function namesSummary(s) {
    if (!s.renamed) {
      return '<span class="name-same">Sempre ' + esc(s.name) + " dal " + s.year + "</span>";
    }
    return '<span class="name-old">' + esc(s.originalName) + "</span>" +
      '<span class="name-arrow" aria-hidden="true">→</span>' +
      '<span class="name-now">' + esc(s.name) + "</span>";
  }

  function cardHTML(s) {
    var isOpen = state.open.has(s.id);
    var brand = brandByName[s.brand] || { color: "#e8552f" };
    var detailsId = "dettagli-" + s.id;
    return '' +
      '<article class="sneaker-card' + (isOpen ? " is-open" : "") + '" id="card-' + esc(s.id) + '" data-id="' + esc(s.id) + '" style="--tint:' + esc(s.tint) + ';--dot:' + esc(brand.color) + '">' +
        '<div class="card-visual" data-action="visual" data-id="' + esc(s.id) + '">' +
          '<span class="card-year">' + s.year + "</span>" +
          (s.renamed ? '<span class="card-renamed">Nome cambiato</span>' : "") +
          sneakerSVG(s) +
        "</div>" +
        '<div class="card-body">' +
          '<p class="card-brand"><span class="brand-dot" aria-hidden="true"></span>' + esc(s.brand) + "</p>" +
          '<h3 class="card-title">' + esc(s.name) + "</h3>" +
          '<p class="card-names">' + namesSummary(s) + "</p>" +
          '<p class="card-why"><strong>Perché conta:</strong> ' + esc(s.why) + "</p>" +
          '<button type="button" class="card-toggle" data-action="toggle" data-id="' + esc(s.id) + '" aria-expanded="' + (isOpen ? "true" : "false") + '" aria-controls="' + detailsId + '">' +
            "<span>" + (isOpen ? "Chiudi la scheda" : "Storia, nomi e dettagli") + "</span>" +
            '<span class="chev" aria-hidden="true"><svg viewBox="0 0 12 8" width="11" height="11"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          "</button>" +
          '<div class="card-details" id="' + detailsId + '">' +
            '<div class="card-details-inner">' +
              '<div class="card-details-pad">' +
                '<div class="detail-block"><h4>La storia in breve</h4><p>' + esc(s.history) + "</p></div>" +
                '<div class="detail-block"><h4>I nomi che ha avuto</h4><ul class="names-list">' + namesBlock(s) + "</ul></div>" +
                '<div class="detail-block"><h4>Dettagli riconoscibili</h4><ul class="detail-list">' + s.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul></div>" +
                '<div class="card-actions">' +
                  '<button type="button" class="copy-btn" data-action="copy" data-id="' + esc(s.id) + '">' +
                    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
                    "<span>Copia la scheda come testo</span>" +
                  "</button>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function renderGrid() {
    var list = visibleSneakers();
    var total = SNEAKERS.length;

    els.grid.innerHTML = list.map(cardHTML).join("");
    els.empty.hidden = list.length !== 0;
    els.grid.hidden = list.length === 0;

    if (state.query || state.brand || state.decade) {
      els.count.textContent = list.length === 1
        ? "1 sneaker trovata su " + total
        : list.length + " sneakers trovate su " + total;
    } else {
      els.count.textContent = total + " sneakers in ordine di anno";
    }

    els.searchClear.hidden = !state.query;
    syncToggleButtons();
  }

  function updateCardOpenState(id) {
    var card = document.getElementById("card-" + id);
    if (!card) return;
    var isOpen = state.open.has(id);
    card.classList.toggle("is-open", isOpen);
    var btn = $(".card-toggle", card);
    if (btn) {
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      var label = $("span", btn);
      if (label) label.textContent = isOpen ? "Chiudi la scheda" : "Storia, nomi e dettagli";
    }
  }

  function toggleCard(id, force) {
    var shouldOpen = typeof force === "boolean" ? force : !state.open.has(id);
    if (shouldOpen) { state.open.add(id); } else { state.open.delete(id); }
    updateCardOpenState(id);
    syncToggleButtons();
  }

  function syncToggleButtons() {
    var list = visibleSneakers();
    els.expandAll.classList.toggle("is-active", list.length > 0 && list.every(function (s) { return state.open.has(s.id); }));
    els.collapseAll.classList.toggle("is-active", list.length > 0 && list.every(function (s) { return !state.open.has(s.id); }));
  }

  /* ---------- Timeline ---------- */

  function renderTimeline() {
    var list = SNEAKERS.slice().sort(function (a, b) {
      return a.year - b.year || a.name.localeCompare(b.name, "it");
    });
    els.timeline.innerHTML = list.map(function (s) {
      var brand = brandByName[s.brand] || { color: "#e8552f" };
      return '' +
        '<li class="tl-item" id="tl-' + esc(s.id) + '" style="--tint:' + esc(s.tint) + '">' +
          '<button type="button" class="tl-head" data-action="tl-toggle" data-id="' + esc(s.id) + '" aria-expanded="false" aria-controls="tl-details-' + esc(s.id) + '">' +
            '<span class="tl-year">' + s.year + "</span>" +
            '<span class="tl-thumb" aria-hidden="true">' + sneakerSVG(s) + "</span>" +
            '<span class="tl-info">' +
              '<span class="tl-name">' + esc(s.name) + "</span>" +
              '<span class="tl-brand"><span class="brand-dot" style="display:inline-block;margin-right:6px;--dot:' + esc(brand.color) + '"></span>' + esc(s.brand) + "</span>" +
            "</span>" +
            '<span class="tl-chev" aria-hidden="true"><svg viewBox="0 0 12 8" width="11" height="11"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          "</button>" +
          '<div class="tl-details" id="tl-details-' + esc(s.id) + '">' +
            '<div class="tl-details-inner">' +
              '<div class="tl-details-pad">' +
                (s.renamed
                  ? '<p class="tl-rename"><span class="name-old">' + esc(s.originalName) + '</span><span class="name-arrow" aria-hidden="true">→</span><span class="name-now">' + esc(s.name) + "</span></p>"
                  : '<p class="tl-rename"><span class="name-same">Nome mai cambiato: ' + esc(s.name) + "</span></p>") +
                "<p>" + esc(s.why) + "</p>" +
                '<button type="button" class="link-card" data-action="open-card" data-id="' + esc(s.id) + '">Apri la scheda completa <span aria-hidden="true">→</span></button>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</li>";
    }).join("");
  }

  function toggleTimeline(id) {
    var item = document.getElementById("tl-" + id);
    if (!item) return;
    var btn = $(".tl-head", item);
    var willOpen = !item.classList.contains("is-open");
    $$(".tl-item.is-open", els.timeline).forEach(function (other) {
      if (other !== item) {
        other.classList.remove("is-open");
        var ob = $(".tl-head", other);
        if (ob) ob.setAttribute("aria-expanded", "false");
      }
    });
    item.classList.toggle("is-open", willOpen);
    if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  }

  /* ---------- Apri scheda da timeline / marchi ---------- */

  function openCard(id, opts) {
    opts = opts || {};
    var s = SNEAKERS.filter(function (x) { return x.id === id; })[0];
    if (!s) return;

    var needsReset = !matchesFilters(s);
    if (needsReset) {
      state.query = "";
      state.brand = "";
      state.decade = "";
      els.search.value = "";
      els.brand.value = "";
      els.decade.value = "";
      renderGrid();
    }

    state.open.add(id);
    updateCardOpenState(id);
    syncToggleButtons();

    var card = document.getElementById("card-" + id);
    if (card) {
      if (opts.scroll !== false) {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      card.style.transition = "box-shadow .3s";
      card.style.boxShadow = "0 0 0 3px #e8552f";
      window.setTimeout(function () { card.style.boxShadow = ""; }, 1400);
    }
  }

  /* ---------- Marchi ---------- */

  function renderBrands() {
    els.brandGrid.innerHTML = BRANDS.map(function (b) {
      var models = b.models.map(function (m) {
        var s = SNEAKERS.filter(function (x) { return x.name === m && x.brand === b.name; })[0];
        if (!s) return "";
        return '<button type="button" class="model-chip" data-action="open-card" data-id="' + esc(s.id) + '">' + esc(m) + " · " + s.year + "</button>";
      }).join("");
      return '' +
        '<article class="brand-card" style="--bcolor:' + esc(b.color) + ';--bfg:' + esc(b.fg) + '">' +
          '<div class="brand-top">' +
            '<span class="brand-mono" aria-hidden="true">' + esc(b.mono) + "</span>" +
            '<div class="brand-info">' +
              "<h3>" + esc(b.name) + "</h3>" +
              '<p class="brand-meta">Fondato nel ' + b.founded + " · " + esc(b.base) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="brand-content">' +
            '<p class="brand-tagline">“' + esc(b.tagline) + "”</p>" +
            '<p class="brand-history">' + esc(b.history) + "</p>" +
            '<p class="brand-meta" style="color:var(--muted);opacity:1"><strong>Fondatori:</strong> ' + esc(b.founders) + "</p>" +
            '<div class="brand-models">' + models + "</div>" +
          "</div>" +
        "</article>";
    }).join("");
  }

  /* ---------- Impostazione iniziale ---------- */

  function populateFilters() {
    var brands = Array.from(new Set(SNEAKERS.map(function (s) { return s.brand; }))).sort(function (a, b) {
      return a.localeCompare(b, "it");
    });
    brands.forEach(function (b) {
      var opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      els.brand.appendChild(opt);
    });

    var decades = Array.from(new Set(SNEAKERS.map(function (s) { return decadeOf(s.year); }))).sort(function (a, b) { return a - b; });
    decades.forEach(function (d) {
      var opt = document.createElement("option");
      opt.value = String(d);
      opt.textContent = decadeLabel(d) + " (" + d + "–" + (d + 9) + ")";
      els.decade.appendChild(opt);
    });
  }

  function setupHero() {
    var years = SNEAKERS.map(function (s) { return s.year; });
    var minY = Math.min.apply(null, years);
    var maxY = Math.max.apply(null, years);
    var renamed = SNEAKERS.filter(function (s) { return s.renamed; }).length;
    var set = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
    set("hero-count", SNEAKERS.length + " sneakers");
    set("brand-count", BRANDS.length + " marchi");
    set("fact-years", minY + "–" + maxY);
    set("fact-renamed", renamed);
    set("fact-brands", BRANDS.length);
    var art = $(".hero-art");
    if (art) art.innerHTML = heroSVG();
  }

  function resetFilters() {
    state.query = "";
    state.brand = "";
    state.decade = "";
    els.search.value = "";
    els.brand.value = "";
    els.decade.value = "";
    renderGrid();
  }

  function bindEvents() {
    var searchTimer = null;
    els.search.addEventListener("input", function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () {
        state.query = els.search.value.trim();
        renderGrid();
      }, 120);
    });
    els.search.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        els.search.value = "";
        state.query = "";
        renderGrid();
        els.search.blur();
      }
    });
    els.searchClear.addEventListener("click", function () {
      els.search.value = "";
      state.query = "";
      renderGrid();
      els.search.focus();
    });

    els.brand.addEventListener("change", function () {
      state.brand = els.brand.value;
      renderGrid();
    });
    els.decade.addEventListener("change", function () {
      state.decade = els.decade.value;
      renderGrid();
    });

    var onReset = function () { resetFilters(); };
    els.resetFilters.addEventListener("click", onReset);
    els.emptyReset.addEventListener("click", onReset);

    els.expandAll.addEventListener("click", function () {
      visibleSneakers().forEach(function (s) { state.open.add(s.id); });
      renderGrid();
    });
    els.collapseAll.addEventListener("click", function () {
      visibleSneakers().forEach(function (s) { state.open.delete(s.id); });
      renderGrid();
    });

    els.grid.addEventListener("click", function (e) {
      var target = e.target.closest("[data-action]");
      if (!target) return;
      var action = target.getAttribute("data-action");
      var id = target.getAttribute("data-id");
      if (action === "toggle" || action === "visual") {
        toggleCard(id);
      } else if (action === "copy") {
        var s = SNEAKERS.filter(function (x) { return x.id === id; })[0];
        if (!s) return;
        var span = $("span", target);
        copyText(cardToText(s)).then(function () {
          target.classList.add("is-copied");
          if (span) span.textContent = "Copiato!";
          toast("Scheda di " + s.name + " copiata come testo");
          window.setTimeout(function () {
            target.classList.remove("is-copied");
            if (span) span.textContent = "Copia la scheda come testo";
          }, 2000);
        }).catch(function () {
          toast("Non riesco a copiare. Seleziona il testo a mano.");
        });
      }
    });

    els.timeline.addEventListener("click", function (e) {
      var target = e.target.closest("[data-action]");
      if (!target) return;
      var action = target.getAttribute("data-action");
      var id = target.getAttribute("data-id");
      if (action === "tl-toggle") {
        toggleTimeline(id);
      } else if (action === "open-card") {
        openCard(id);
      }
    });

    els.brandGrid.addEventListener("click", function (e) {
      var target = e.target.closest("[data-action]");
      if (!target) return;
      if (target.getAttribute("data-action") === "open-card") {
        openCard(target.getAttribute("data-id"));
      }
    });
  }

  function init() {
    els = {
      search: $("#search"),
      searchClear: $("#search-clear"),
      brand: $("#filter-brand"),
      decade: $("#filter-decade"),
      resetFilters: $("#reset-filters"),
      emptyReset: $("#empty-reset"),
      expandAll: $("#expand-all"),
      collapseAll: $("#collapse-all"),
      count: $("#results-count"),
      grid: $("#grid"),
      empty: $("#empty-state"),
      timeline: $("#timeline-list"),
      brandGrid: $("#brand-grid"),
      toast: $("#toast")
    };

    if (!SNEAKERS.length) return;

    populateFilters();
    setupHero();
    renderBrands();
    renderTimeline();
    renderGrid();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.StoriaSneakers = {
    cardToText: cardToText,
    openCard: openCard,
    state: state
  };
})();
