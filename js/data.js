/* ==========================================================================
   StoriaSneakers — dati e illustrazioni SVG
   Nessuna immagine esterna: ogni scarpa è disegnata qui con l'SVG.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Forme base della scarpa (vista laterale, punta a destra) ---------- */

  var OUTSOLE = "M12 110 L12 120 Q12 130 24 130 L208 130 Q222 130 229 112 L229 106 L12 104 Z";
  var MIDSOLE = "M12 100 L12 112 Q12 122 24 122 L210 122 Q222 122 228 108 L228 100 Z";
  var UPPER_LOW = "M14 102 L14 84 C14 74 20 66 30 62 L46 58 C54 62 58 68 64 68 C72 68 76 50 86 46 C92 44 98 46 102 50 L128 58 C164 64 192 80 210 94 L222 100 L224 102 Z";
  var UPPER_HIGH = "M14 102 L14 58 C14 38 22 26 36 24 L60 26 C68 28 72 38 72 50 L72 64 C78 62 82 48 90 44 C96 42 100 44 102 48 L128 58 C164 64 192 80 210 94 L222 100 L224 102 Z";
  var HEEL_COUNTER = "M14 102 L14 84 C14 74 20 66 30 62 L44 58 C40 74 39 90 41 102 Z";
  var TOE_CAP = "M191 102 C195 90 211 87 223 98 L224 102 Z";
  var EYESTAY = "M96 52 L134 61 C166 67 190 80 206 92 L198 97 C178 83 154 72 124 68 L92 60 Z";
  var TONGUE = "M80 47 C88 37 102 38 104 50 L111 64 L94 62 Z";

  function starPoints(cx, cy, outer, inner, n) {
    var pts = [];
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 === 0 ? outer : inner;
      var ang = -Math.PI / 2 + (i * Math.PI) / n;
      pts.push((cx + Math.cos(ang) * r).toFixed(2) + "," + (cy + Math.sin(ang) * r).toFixed(2));
    }
    return pts.join(" ");
  }

  function markSVG(a) {
    var accent = a.accent || "#1b1a17";
    var m = a.mark || "none";
    var out = "";
    var i, j;

    if (m === "stripes") {
      for (i = 0; i < 3; i++) {
        out += '<path d="M' + (101 + i * 13) + ' 98 h11 L' + (126 + i * 13) + ' 64 h-11 Z" fill="' + accent + '"/>';
      }
    } else if (m === "perforated") {
      for (i = 0; i < 3; i++) {
        for (j = 0; j < 5; j++) {
          out += '<circle cx="' + (103 + i * 14 + j * 4.2) + '" cy="' + (96 - j * 6.6) + '" r="1.7" fill="' + accent + '"/>';
        }
      }
    } else if (m === "swoosh") {
      out += '<path d="M110 84 C126 100 156 98 194 70 C160 88 132 88 116 74 Z" fill="' + accent + '"/>';
    } else if (m === "puma") {
      out += '<path d="M102 98 C114 78 140 63 178 59 L184 66 C150 70 126 82 114 100 Z" fill="' + accent + '"/>';
    } else if (m === "reebok") {
      out += '<path d="M106 98 C120 80 144 69 180 67 L183 74 C152 76 128 86 116 100 Z" fill="' + accent + '"/>';
      out += '<rect x="88" y="76" width="19" height="13" rx="4" fill="none" stroke="' + accent + '" stroke-width="3"/>';
    } else if (m === "nb") {
      out += '<path d="M106 96 L106 72 L115 72 L131 86 L131 72 L140 72 L140 96 L131 96 L115 82 L115 96 Z" fill="' + accent + '" stroke="#fbf6e8" stroke-width="2.2" stroke-linejoin="round"/>';
    } else if (m === "vans") {
      out += '<path d="M99 97 C115 78 142 65 184 61 L188 68 C150 72 126 82 112 99 Z" fill="' + accent + '"/>';
    } else if (m === "asics") {
      out += '<path d="M106 98 C120 80 144 68 178 64" fill="none" stroke="' + accent + '" stroke-width="7" stroke-linecap="round"/>';
      out += '<path d="M112 64 C132 72 154 84 176 98" fill="none" stroke="' + (a.accent2 || accent) + '" stroke-width="7" stroke-linecap="round"/>';
    } else if (m === "salomon") {
      out += '<path d="M104 97 L120 72 L136 97 L152 72 L168 97" fill="none" stroke="' + accent + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>';
      out += '<path d="M174 78 L196 94 L206 90" fill="none" stroke="' + accent + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    } else if (m === "wings") {
      out += '<path d="M110 84 C126 100 156 98 194 70 C160 88 132 88 116 74 Z" fill="' + accent + '"/>';
    }

    return out;
  }

  function extrasSVG(a) {
    var out = "";
    var accent = a.accent || "#1b1a17";

    if (a.midstripe) {
      out += '<path d="M13 112 L211 112 Q222 112 227 102" fill="none" stroke="' + accent + '" stroke-width="3"/>';
    }
    if (a.air) {
      out += '<rect x="72" y="108" width="28" height="8" rx="4" fill="#ffffff" opacity=".9" stroke="rgba(27,26,23,.35)" stroke-width="1.2"/>';
    }
    if (a.gel) {
      out += '<rect x="24" y="108" width="22" height="7" rx="3.5" fill="' + accent + '"/>';
    }
    if (a.heelTab) {
      out += '<path d="M14 84 C14 74 20 66 30 62 L46 58 L44 68 C34 72 28 78 27 88 Z" fill="' + accent + '"/>';
    }
    if (a.shell) {
      out += '<path d="M191 102 C195 90 211 87 223 98 L224 102 Z" fill="#f3efe3" stroke="rgba(27,26,23,.25)" stroke-width="1.2"/>';
      for (var k = 0; k < 4; k++) {
        out += '<path d="M' + (200 + k * 6) + ' 94 L' + (197 + k * 6) + ' 102" stroke="rgba(27,26,23,.28)" stroke-width="1.4" stroke-linecap="round"/>';
      }
    }
    return out;
  }

  function sneakerSVG(sneaker, options) {
    options = options || {};
    var a = sneaker.art || {};
    var high = a.kind === "high";
    var sole = a.sole || "#f1ede2";
    var outsole = a.outsole || "#2a2724";
    var overlay = a.overlay || "#d8d2c5";
    var upper = a.upper || "#e8e4da";
    var accent = a.accent || "#1b1a17";
    var parts = [];

    parts.push('<path d="' + OUTSOLE + '" fill="' + outsole + '"/>');
    parts.push('<path d="' + MIDSOLE + '" fill="' + sole + '"/>');
    parts.push('<path d="' + (high ? UPPER_HIGH : UPPER_LOW) + '" fill="' + upper + '"/>');
    parts.push('<path d="' + HEEL_COUNTER + '" fill="' + overlay + '"/>');
    if (!a.shell) {
      parts.push('<path d="' + TOE_CAP + '" fill="' + overlay + '"/>');
    }
    parts.push('<path d="' + EYESTAY + '" fill="' + overlay + '" opacity=".5"/>');
    parts.push('<path d="' + TONGUE + '" fill="' + overlay + '"/>');

    parts.push(markSVG(a));

    /* lacci */
    for (var i = 0; i < 4; i++) {
      parts.push('<path d="M' + (96 + i * 11) + ' ' + (49 + i * 2.6) + ' L' + (108 + i * 11) + ' ' + (63 + i * 2) + '" stroke="#fbf6e8" stroke-width="3.4" stroke-linecap="round"/>');
    }

    parts.push(extrasSVG(a));

    /* patch rotonda (star) sul tallone */
    if (a.mark === "star" || a.patch) {
      var px = high ? 47 : 57;
      var py = high ? 55 : 79;
      parts.push('<circle cx="' + px + '" cy="' + py + '" r="15" fill="#fbf6e8" stroke="' + accent + '" stroke-width="2"/>');
      parts.push('<polygon points="' + starPoints(px, py, 9.5, 4.2, 5) + '" fill="' + accent + '"/>');
    }
    if (a.mark === "wings") {
      var wx = high ? 46 : 57;
      var wy = high ? 55 : 79;
      parts.push('<circle cx="' + wx + '" cy="' + wy + '" r="14" fill="' + accent + '"/>');
      parts.push('<path d="M' + (wx - 8) + ' ' + (wy + 3) + ' L' + (wx - 1) + ' ' + (wy - 6) + ' L' + (wx + 2) + ' ' + (wy - 1) + ' L' + (wx + 6) + ' ' + (wy - 5) + ' L' + (wx + 8) + ' ' + (wy + 4) + ' Z" fill="#fbf6e8"/>');
    }
    if (a.smile) {
      parts.push('<path d="M199 91 Q210 101 221 95" fill="none" stroke="' + accent + '" stroke-width="2.6" stroke-linecap="round"/>');
    }

    return '<svg viewBox="0 0 244 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (options.alt || "Illustrazione di " + sneaker.name) + '"' + (options.className ? ' class="' + options.className + '"' : "") + '>' + parts.join("") + "</svg>";
  }

  /* ---------- Marchi ---------- */

  var BRANDS = [
    {
      name: "Nike",
      mono: "N",
      founded: 1964,
      base: "Beaverton, Oregon (USA)",
      founders: "Phil Knight e Bill Bowerman",
      color: "#1b1a17",
      fg: "#f4efe6",
      tagline: "Just Do It.",
      history: "Nasce nel 1964 come Blue Ribbon Sports, rivenditore delle scarpe giapponesi Onitsuka Tiger. Nel 1971 diventa Nike, prende il nome dalla dea greca della vittoria e adotta il Swoosh, disegnato dalla studentessa Carolyn Davidson per 35 dollari. Bowerman, allenatore di atletica, sperimenta suole e gomme da waffle: da lì arrivano Cortez, Air Force 1 e Air Max.",
      models: ["Cortez", "Air Force 1", "Dunk", "Air Max 1", "Air Max 90"]
    },
    {
      name: "Jordan",
      mono: "J",
      founded: 1985,
      base: "Beaverton, Oregon (USA), dentro il gruppo Nike",
      founders: "Nike, con Michael Jordan",
      color: "#c7352b",
      fg: "#fff8ef",
      tagline: "Be Like Mike.",
      history: "Nel 1984 Nike firma un contratto con il rookie Michael Jordan e nel 1985 lancia la linea Air Jordan. La Air Jordan 1, con il logo Wings, apre un mondo nuovo: la scarpa di un giocatore diventa un marchio di moda. Dal 1997 Jordan è un brand autonomo dentro Nike e da allora possiede anche il proprio squadrone di scarpe, abbigliamento e collaborazioni.",
      models: ["Air Jordan 1"]
    },
    {
      name: "Adidas",
      mono: "A",
      founded: 1949,
      base: "Herzogenaurach (Germania)",
      founders: "Adolf “Adi” Dassler",
      color: "#1f4f8f",
      fg: "#f6f3ea",
      tagline: "Impossible Is Nothing.",
      history: "Adolf Dassler produce scarpe sportive dal garage di famiglia a Herzogenaurach. Dopo la Seconda guerra mondiale litiga con il fratello Rudolf, che fonderà Puma, e nel 1949 registra Adidas. Le tre strisce nascono come stabilizzatori laterali. Negli anni Sessanta e Settanta Adidas domina il calcio e il tennis con Samba, Gazelle, Superstar e Stan Smith.",
      models: ["Samba", "Stan Smith", "Gazelle", "Superstar"]
    },
    {
      name: "Converse",
      mono: "C",
      founded: 1908,
      base: "Malden, Massachusetts (USA)",
      founders: "Marquis Mills Converse",
      color: "#1c3f94",
      fg: "#f6f3ea",
      tagline: "All Star.",
      history: "Converse Rubber Shoe Company nasce nel 1908 a Malden, nel Massachusetts. Nel 1917 lancia una scarpa da basket in tela, la All Star. Nel 1921 arriva Chuck Taylor, giocatore e venditore capace di promuoverla in tutta l'America. Acquistata da Nike nel 2003, Converse resta il marchio della tela per eccellenza, con Chuck Taylor e Jack Purcell.",
      models: ["Chuck Taylor All Star", "Jack Purcell"]
    },
    {
      name: "Puma",
      mono: "P",
      founded: 1948,
      base: "Herzogenaurach (Germania)",
      founders: "Rudolf Dassler",
      color: "#b7372f",
      fg: "#fff8ef",
      tagline: "Forever Faster.",
      history: "Rudolf Dassler, fratello di Adi, fonda Puma nel 1948 dopo la rottura con Adidas. Il nome viene dalla parola latina per il puma. Negli anni Settanta Puma entra nel basket con la Suede e la Clyde di Walt Frazier, poi nel tennis e nell'atletica. La Formstrip, la striscia laterale curva, è il segno che rende riconoscibile ogni modello.",
      models: ["Suede"]
    },
    {
      name: "New Balance",
      mono: "NB",
      founded: 1906,
      base: "Boston, Massachusetts (USA)",
      founders: "William J. Riley",
      color: "#1f3f75",
      fg: "#f6f3ea",
      tagline: "Fearlessly Independent.",
      history: "Nasce nel 1906 a Boston come azienda di plantari ortopedici, i supporti per il piede. Dagli anni Sessanta produce scarpe da corsa su misura; nel 1972 Jim Davis la compra e punta su qualità e suole ENCAP. La N laterale, la suola robusta e i colori grigi diventano il marchio di un'idea di sneaker comoda e senza mode passeggere.",
      models: ["990", "574"]
    },
    {
      name: "Vans",
      mono: "V",
      founded: 1966,
      base: "Anaheim, California (USA)",
      founders: "Paul Van Doren, James Van Doren, Gordon Lee, Serge Delia",
      color: "#2b2a28",
      fg: "#f6f3ea",
      tagline: "Off The Wall.",
      history: "Il 16 marzo 1966 apre a Anaheim il primo negozio Van Doren Rubber Company: si producono scarpe il giorno stesso e si vendono direttamente. La suola a waffle, disegnata per il grip, diventa il simbolo dello skate e del surf californiani. Negli anni Settanta arriva la Sidestripe; negli Ottanta e Novanta Vans conquista la cultura skate con Old Skool.",
      models: ["Authentic", "Old Skool"]
    },
    {
      name: "Reebok",
      mono: "R",
      founded: 1958,
      base: "Bolton (Inghilterra)",
      founders: "Joe e Jeff Foster",
      color: "#2c6b57",
      fg: "#f6f3ea",
      tagline: "I Am What I Am.",
      history: "I fratelli Foster fondano Reebok nel 1958 a Bolton, in Inghilterra; il nome è quello di un'antilope africana. Negli anni Ottanta Reebok cavalca l'onda dell'aerobica e del fitness, poi entra nel tennis con la Club C e nelle scarpe da ginnastica con la Pump. Oggi è di proprietà di Authentic Brands Group.",
      models: ["Club C"]
    },
    {
      name: "Asics",
      mono: "A",
      founded: 1949,
      base: "Kobe (Giappone)",
      founders: "Kihachiro Onitsuka",
      color: "#213a7a",
      fg: "#f6f3ea",
      tagline: "Sound Mind, Sound Body.",
      history: "Kihachiro Onitsuka inizia nel 1949 a Kobe con scarpe da basket, poi da corsa e da ginnastica, con il nome Onitsuka Tiger. Nel 1977 l'azienda diventa ASICS, acronimo di “Anima Sana In Corpore Sano”, mente sana in corpo sano. Le strisce laterali richiamano la tigre; la Gel-Kayano porta il nome del designer Toshikazu Kayano.",
      models: ["Gel-Kayano"]
    },
    {
      name: "Salomon",
      mono: "S",
      founded: 1947,
      base: "Annecy (Francia)",
      founders: "François Salomon",
      color: "#2f3438",
      fg: "#f6f3ea",
      tagline: "Tomorrow Is Yours.",
      history: "Nel 1947 François Salomon apre ad Annecy, sulle Alpi francesi, una bottega di seghe e attrezzi da sci. Con il figlio Georges passa agli attacchi da sci, poi agli scarponi e all'abbigliamento per la montagna. Dagli anni Duemila Salomon porta la sua tecnologia nel trail running: Speedcross nasce nel 2006 e diventa un'icona anche fuori dallo sport.",
      models: ["Speedcross"]
    }
  ];

  /* ---------- Sneakers ---------- */

  var SNEAKERS = [
    {
      id: "chuck-taylor-all-star",
      name: "Chuck Taylor All Star",
      brand: "Converse",
      year: 1917,
      originalName: "All Star",
      renamed: true,
      previousNames: [
        { year: "1917", name: "All Star", note: "Scarpa da basket in tela, lanciata da Converse." },
        { year: "1921", name: "Chuck Taylor All Star", note: "Chuck Taylor, giocatore e venditore, la porta in tutti gli USA." },
        { year: "1934", name: "Chuck Taylor All Star", note: "La firma di Chuck Taylor compare sulla patch rotonda." }
      ],
      history: "Converse disegna nel 1917 una scarpa da basket in tela, la All Star. Nel 1921 arriva Chuck Taylor: giocatore, allenatore e venditore instancabile, che gira l'America per migliorarla e venderla. Nel 1934 l'azienda mette la sua firma sulla patch rotonda sul tallone. Da allora il nome è diventato uno solo con la persona.",
      details: [
        "Punta in gomma bianca e suola con striscia nera",
        "Patch rotonda con la stella sul lato del tallone",
        "Tomaia in tela, con occhielli metallici",
        "Profilo alto, pensato per sostenere la caviglia"
      ],
      why: "È la prima scarpa da basket con il nome di un atleta e una delle sneakers più vendute di sempre.",
      tint: "#ece5d3",
      art: { kind: "high", upper: "#f0e9d8", overlay: "#fbf6e8", sole: "#f7f2e4", accent: "#1c3f94", outsole: "#3b2f26", tint: "#ece5d3", mark: "star", patch: true, midstripe: true }
    },
    {
      id: "adidas-samba",
      name: "Samba",
      brand: "Adidas",
      year: 1950,
      originalName: "Samba",
      renamed: false,
      previousNames: [
        { year: "1950", name: "Samba", note: "Nasce per il calcio indoor e resta sempre Samba." }
      ],
      history: "Adi Dassler la disegna tra il 1949 e il 1950 per giocare a calcio sui campi duri e ghiacciati dell'inverno. La suola in gomma offre presa, la punta rinforzata protegge i piedi. Negli anni diventa la scarpa degli allenamenti e poi, negli anni Ottanta, il simbolo delle tribune inglesi. Nel 2020 una nuova generazione la riscopre come scarpa di moda.",
      details: [
        "Punta a T in suede sopra la tomaia",
        "Suola in gomma color caramello",
        "Tre strisce laterali e profilo basso",
        "Fascia sul tallone con la scritta Samba"
      ],
      why: "È la scarpa Adidas più antica ancora in produzione e il simbolo del revival da campo.",
      tint: "#e9e1d2",
      art: { upper: "#1f1f1f", overlay: "#2e2e2e", sole: "#c98f4e", accent: "#f3f0e8", outsole: "#7a5228", tint: "#e9e1d2", mark: "stripes" }
    },
    {
      id: "adidas-stan-smith",
      name: "Stan Smith",
      brand: "Adidas",
      year: 1965,
      originalName: "Robert Haillet",
      renamed: true,
      previousNames: [
        { year: "1965", name: "Robert Haillet", note: "La scarpa porta il nome del tennista francese Robert Haillet." },
        { year: "1971", name: "Stan Smith", note: "Haillet si ritira: il nome passa al campione americano Stan Smith." },
        { year: "1973", name: "Stan Smith", note: "La scritta Stan Smith e il ritratto compaiono sulla linguetta." }
      ],
      history: "Nel 1965 Adidas crea una scarpa da tennis in pelle con il nome del tennista francese Robert Haillet. Quando Haillet si ritira, Adidas cerca un nuovo volto: nel 1971 sceglie l'americano Stan Smith, vincitore di due tornei del Grande Slam. Nel 1973 il nome diventa ufficiale sulla linguetta e sul tallone. Da allora è la scarpa bianca per eccellenza.",
      details: [
        "Tre strisce fatte di forellini, non di strisce piene",
        "Tallone verde menta e linguetta con il nome",
        "Tomaia in pelle pieno fiore, punta pulita",
        "Disegno minimale, senza loghi invadenti"
      ],
      why: "È stata la scarpa da tennis più venduta del mondo e ancora oggi è il modello bianco più copiato.",
      tint: "#dceae2",
      art: { upper: "#f6f4ee", overlay: "#ffffff", sole: "#f1ede2", accent: "#1f7a4d", tint: "#dceae2", mark: "perforated", heelTab: true }
    },
    {
      id: "adidas-gazelle",
      name: "Gazelle",
      brand: "Adidas",
      year: 1966,
      originalName: "Gazelle",
      renamed: false,
      previousNames: [
        { year: "1966", name: "Gazelle", note: "Scarpa da allenamento in suede, il nome non cambia." }
      ],
      history: "Nasce nel 1966 come scarpa leggera per l'allenamento e per gli sport indoor. La tomaia in suede, la punta a T e la suola in gomma la rendono morbida e resistente. Negli anni Settanta e Ottanta diventa la scarpa dei ragazzi nelle tribune del calcio inglese e del Britpop. Nel Duemila torna di moda con tagli e colori nuovi.",
      details: [
        "Tomaia in suede con punta a T",
        "Tre strisce in contrasto",
        "Suola in gomma color caramello",
        "Forma stretta e profilo molto basso"
      ],
      why: "Ha attraversato sport, musica e moda senza cambiare nome, ed è ancora oggi una delle Adidas più indossate.",
      tint: "#d9e6f0",
      art: { upper: "#1f5f8b", overlay: "#174c70", sole: "#b9793f", accent: "#f5f2e8", outsole: "#6f4a25", tint: "#d9e6f0", mark: "stripes" }
    },
    {
      id: "puma-suede",
      name: "Puma Suede",
      brand: "Puma",
      year: 1968,
      originalName: "Suede",
      renamed: true,
      previousNames: [
        { year: "1968", name: "Suede", note: "Scarpa da basket in suede, il nome descrive il materiale." },
        { year: "1973", name: "Puma Clyde", note: "Walt “Clyde” Frazier chiede una versione col suo nome, che diventa un modello a parte." },
        { year: "Oggi", name: "Suede Classic", note: "Il modello originale vive ancora come Suede Classic." }
      ],
      history: "Puma lancia nel 1968 una scarpa da basket in suede, semplice e robusta. Nel 1973 il playmaker dei New York Knicks Walt “Clyde” Frazier ne chiede una versione più larga con il suo nome, la Puma Clyde. La Suede intanto diventa la scarpa dei ballerini di breakdance e delle prime crew di hip-hop.",
      details: [
        "Tomaia interamente in suede",
        "Formstrip Puma, la striscia laterale curva",
        "Suola piatta in gomma, profilo basso",
        "Scritta Puma in oro sul fianco"
      ],
      why: "È il ponte tra basket, breakdance e hip-hop, e ha dato a una stella del parquet la sua sneaker personale.",
      tint: "#f2dcd8",
      art: { upper: "#c0392b", overlay: "#a32e22", sole: "#f2ede1", accent: "#fff7ea", tint: "#f2dcd8", mark: "puma" }
    },
    {
      id: "adidas-superstar",
      name: "Superstar",
      brand: "Adidas",
      year: 1969,
      originalName: "Superstar",
      renamed: false,
      previousNames: [
        { year: "1969", name: "Superstar", note: "Prima versione bassa, in pelle, per il basket." },
        { year: "Anni '70", name: "Superstar", note: "Arriva la versione alta, con il tallone rinforzato." }
      ],
      history: "Nel 1969 Adidas presenta una scarpa da basket in pelle con una punta rivoluzionaria: un guscio di gomma che protegge le dita. Nel 1986 il gruppo Run-DMC le dedica il brano “My Adidas” e la trasforma nell'uniforme dell'hip-hop, calzata senza lacci. Da allora la Superstar non è più solo una scarpa da campo.",
      details: [
        "Shell toe: punta a guscio di gomma con scanalature",
        "Tre strisce dentellate in contrasto",
        "Suola in gomma e tomaia in pelle",
        "Trefoil sul tallone e sulla linguetta"
      ],
      why: "Ha inventato la punta protettiva nel basket e poi è diventata un simbolo di stile grazie a Run-DMC.",
      tint: "#e8e2d4",
      art: { upper: "#fbf8ef", overlay: "#f1ecdf", sole: "#f5f0e2", accent: "#1b1b1b", tint: "#e8e2d4", mark: "stripes", shell: true, heelTab: false }
    },
    {
      id: "nike-cortez",
      name: "Cortez",
      brand: "Nike",
      year: 1972,
      originalName: "Cortez",
      renamed: false,
      previousNames: [
        { year: "1972", name: "Cortez", note: "Doveva chiamarsi Olympia, ma Nike sceglie Cortez." }
      ],
      history: "È una delle prime scarpe lanciate con il nome Nike. Bill Bowerman, allenatore e cofondatore, vuole una running shoe ammortizzata e leggera: nasce con un cuneo di schiuma sotto il tallone e la suola a spina di pesce. Nel 1994 il film Forrest Gump la rimette al centro della cultura popolare.",
      details: [
        "Suola a cuneo, più alta sul tallone",
        "Battistrada a spina di pesce",
        "Swoosh laterale e fascioni in contrasto",
        "Punta arrotondata e tomaia in pelle"
      ],
      why: "È la prima grande scarpa da corsa di Nike e una delle sneakers più riconoscibili del cinema.",
      tint: "#f3e2d5",
      art: { upper: "#f5f1e6", overlay: "#df4a3a", sole: "#f3eee2", accent: "#1b1a17", tint: "#f3e2d5", mark: "swoosh" }
    },
    {
      id: "vans-old-skool",
      name: "Old Skool",
      brand: "Vans",
      year: 1977,
      originalName: "Style 36",
      renamed: true,
      previousNames: [
        { year: "1977", name: "Style 36", note: "Vans la chiama con il numero di catalogo, come tutte le sue scarpe." },
        { year: "Anni '90", name: "Old Skool", note: "Diventa un'icona dello skate e prende il nome che usiamo oggi." }
      ],
      history: "Nel 1977 Vans crea la Style 36: è la prima scarpa del marchio con la Sidestripe laterale, la striscia che oggi si chiama anche Jazz Stripe, e con la punta in pelle. Negli anni Ottanta e Novanta gli skater la scelgono per la suola waffle e il collare imbottito. Con il nuovo nome Old Skool diventa un classico senza tempo.",
      details: [
        "Sidestripe laterale, la striscia curva di Vans",
        "Tomaia in tela e suede",
        "Suola waffle in gomma con tallone rinforzato",
        "Collare imbottito per lo skate"
      ],
      why: "Ha portato la prima striscia Vans e ha trasformato una scarpa da skate in un capo di moda globale.",
      tint: "#e6dfd2",
      art: { upper: "#1f1f1f", overlay: "#2f2f2f", sole: "#f4efe2", accent: "#fbf6e8", outsole: "#8a5a2f", tint: "#e6dfd2", mark: "vans" }
    },
    {
      id: "new-balance-990",
      name: "990",
      brand: "New Balance",
      year: 1982,
      originalName: "990",
      renamed: false,
      previousNames: [
        { year: "1982", name: "990", note: "Il numero indica il modello nella serie 900." }
      ],
      history: "Nel 1982 New Balance lancia la 990, una scarpa da corsa che costa 100 dollari: il doppio delle concorrenti. La promette come la running shoe più raffinata mai costruita, con suola ENCAP, pelle scamosciata e rete. Negli anni Duemila diventa il modello di riferimento della scarpa comoda e di qualità, la “dad shoe”.",
      details: [
        "Intersuola ENCAP, schiuma morbida con un guscio stabile",
        "Tomaia in pelle scamosciata e rete",
        "Logo N laterale e suola robusta",
        "Colore grigio, firma del marchio"
      ],
      why: "Ha dimostrato che una scarpa da corsa poteva essere un oggetto di lusso, e ha creato il dna delle New Balance.",
      tint: "#e2e4e6",
      art: { upper: "#a7a9ac", overlay: "#8e9195", sole: "#f0ede4", accent: "#1f3f75", tint: "#e2e4e6", mark: "nb" }
    },
    {
      id: "nike-air-force-1",
      name: "Air Force 1",
      brand: "Nike",
      year: 1982,
      originalName: "Air Force 1",
      renamed: false,
      previousNames: [
        { year: "1982", name: "Air Force 1", note: "Prima scarpa da basket Nike con aria compressa nel tallone." }
      ],
      history: "Disegnata da Bruce Kilgore nel 1982, è la prima scarpa da basket Nike con un'unità Air nel tallone. Nel 1984, quando Nike vuole ritirarla, sei negozi di Baltimora la rilanciano con una serie di colori speciali. Da quel momento la Air Force 1 esce dai campi e diventa la scarpa degli angoli delle strade e della musica.",
      details: [
        "Unità Air visibile solo al tatto nel tallone",
        "Cerchio di pivoting sulla suola",
        "Punta forata e tomaia in pelle",
        "Versione alta con cinturino e versione bassa"
      ],
      why: "È il modello che ha portato Nike nel basket e poi nelle strade, dove resta un classico senza tempo.",
      tint: "#e9e4d8",
      art: { upper: "#fbf9f3", overlay: "#f1eee5", sole: "#f8f5ec", accent: "#1b1a17", tint: "#e9e4d8", mark: "swoosh", air: true, heelTab: false }
    },
    {
      id: "air-jordan-1",
      name: "Air Jordan 1",
      brand: "Jordan",
      year: 1985,
      originalName: "Air Jordan",
      renamed: true,
      previousNames: [
        { year: "1985", name: "Air Jordan", note: "La scarpa porta solo il nome dell'esordiente Michael Jordan." },
        { year: "Dagli anni '90", name: "Air Jordan 1", note: "Con le edizioni successive il modello prende il numero 1." }
      ],
      history: "Nel 1984 Nike firma Michael Jordan, appena scelto dai Chicago Bulls. Nel 1985 arriva la Air Jordan, disegnata da Peter Moore, con i colori rosso e nero dei Bulls. La NBA vieta una delle prime colorazioni per violazione del regolamento sull'uniformità: Nike ne fa una campagna pubblicitaria. Nasce così il primo grande fenomeno di scarpe da giocatore.",
      details: [
        "Logo Wings sul lato della caviglia",
        "Profilo alto con collo imbottito",
        "Swoosh sul lato e tomaia in pelle",
        "Colorazioni legate ai Chicago Bulls"
      ],
      why: "Ha dato inizio al brand Jordan e alla cultura delle sneaker da collezione, con attese e rivendite record.",
      tint: "#f0ddd8",
      art: { kind: "high", upper: "#f7f4ec", overlay: "#c7352b", sole: "#f5f0e5", accent: "#1b1a17", tint: "#f0ddd8", mark: "wings", patch: true }
    },
    {
      id: "nike-dunk",
      name: "Dunk",
      brand: "Nike",
      year: 1985,
      originalName: "Dunk High",
      renamed: true,
      previousNames: [
        { year: "1985", name: "Dunk High", note: "Versione alta per il programma College Colors." },
        { year: "1986", name: "Dunk Low", note: "Arriva la versione bassa." },
        { year: "2002", name: "Nike SB Dunk", note: "Nasce la linea skate, con linguetta imbottita." }
      ],
      history: "Nike lancia la Dunk nel 1985 per il programma College Colors: ogni università può avere la sua scarpa nei colori della squadra. La versione bassa arriva nel 1986. Nel 2002 Nike Skateboarding riprende il modello e lo rende più imbottito: la SB Dunk diventa la scarpa preferita degli skater e dei collezionisti.",
      details: [
        "Suola piatta a tazza, molto aderente",
        "Linguetta imbottita e punta forata",
        "Swoosh laterale e pannelli in contrasto",
        "Edizione SB con linguetta più alta"
      ],
      why: "Ha fatto il giro dal parquet universitario allo skate e alla moda, diventando una delle scarpe più rivendute al mondo.",
      tint: "#dfe7ef",
      art: { upper: "#f6f2e8", overlay: "#2c5d8f", sole: "#f4efe3", accent: "#1b1a17", tint: "#dfe7ef", mark: "swoosh" }
    },
    {
      id: "reebok-club-c",
      name: "Club C",
      brand: "Reebok",
      year: 1985,
      originalName: "Club Champion",
      renamed: true,
      previousNames: [
        { year: "1985", name: "Club Champion", note: "Scarpa da tennis in pelle, con il nome per esteso." },
        { year: "Anni '90", name: "Club C", note: "Il nome si accorcia e diventa Club C." }
      ],
      history: "Reebok crea nel 1985 una scarpa da tennis in pelle morbida, la Club Champion. Il nome viene accorciato in Club C e il modello diventa un classico da palestra e da città. Negli anni Venti le collaborazioni con stilisti e marchi lo riportano al centro delle tendenze, sempre con lo stesso profilo pulito.",
      details: [
        "Tomaia in pelle morbida, quasi senza cuciture",
        "Finestra laterale con il logo Reebok",
        "Intersuola in EVA e suola in gomma",
        "Punta forata e tallone imbottito"
      ],
      why: "È la scarpa da tennis di Reebok per eccellenza: semplice, comoda e oggi di nuovo di moda.",
      tint: "#e3ebe5",
      art: { upper: "#f8f5ec", overlay: "#ece7da", sole: "#f3efe4", accent: "#2c6b57", tint: "#e3ebe5", mark: "reebok" }
    },
    {
      id: "nike-air-max-1",
      name: "Air Max 1",
      brand: "Nike",
      year: 1987,
      originalName: "Air Max",
      renamed: true,
      previousNames: [
        { year: "1987", name: "Air Max", note: "Prima scarpa con la camera d'aria visibile nel tallone." },
        { year: "Dagli anni '90", name: "Air Max 1", note: "Il numero 1 serve a distinguerla dalle Air Max successive. È nota anche come Air Max 87." }
      ],
      history: "Tinker Hatfield, architetto diventato designer Nike, visita il Centre Pompidou a Parigi e si innamora delle tubature a vista. Nasce l'idea di mostrare la camera d'aria invece di nasconderla. Nel 1987 esce la Air Max: la prima running shoe con Air visibile nel tallone. Nel 2014 Nike le dedica l'Air Max Day.",
      details: [
        "Finestra trasparente con la camera Air nel tallone",
        "Tomaia in rete con pannelli in suede",
        "Swoosh laterale e scritta Air sul tallone",
        "Battistrada a waffle"
      ],
      why: "Ha reso visibile una tecnologia invisibile e ha dato il via alla famiglia Air Max e all'Air Max Day.",
      tint: "#f0ddd5",
      art: { upper: "#f6f3ea", overlay: "#d9d4c7", sole: "#f5f1e8", accent: "#e23b2e", tint: "#f0ddd5", mark: "swoosh", air: true }
    },
    {
      id: "new-balance-574",
      name: "574",
      brand: "New Balance",
      year: 1988,
      originalName: "574",
      renamed: false,
      previousNames: [
        { year: "1988", name: "574", note: "Modello della serie 500, a metà tra running e scarpa da sentiero." }
      ],
      history: "Nasce nel 1988 come modello della serie 500, pensato per chi cerca una scarpa da corsa robusta ma meno costosa della 576. La suola ENCAP, il mesh e la pelle scamosciata la rendono comoda e resistente. Negli anni Duemila diventa la New Balance più venduta e l'emblema della “dad shoe”.",
      details: [
        "Intersuola ENCAP con ammortizzazione nel tallone",
        "Tomaia in suede e mesh",
        "Logo N laterale e doppia cucitura sul tallone",
        "Battistrada scolpito, adatto anche ai sentieri"
      ],
      why: "È la sneaker d'ingresso nel mondo New Balance: comoda, accessibile e ormai un classico di stile.",
      tint: "#e2e3e0",
      art: { upper: "#8d9296", overlay: "#2e4a6b", sole: "#f1ede3", accent: "#f0ece0", tint: "#e2e3e0", mark: "nb" }
    },
    {
      id: "nike-air-max-90",
      name: "Air Max 90",
      brand: "Nike",
      year: 1990,
      originalName: "Air Max III",
      renamed: true,
      previousNames: [
        { year: "1990", name: "Air Max III", note: "Terza Air Max, disegnata da Tinker Hatfield." },
        { year: "2000", name: "Air Max 90", note: "Nike la rinomina per il decennale, con il nome dell'anno." }
      ],
      history: "Nel 1990 esce come Air Max III, evoluzione della Air Max 1 con una camera d'aria più grande e supporto laterale in TPU. Nel 2000 Nike la rinomina Air Max 90 per celebrarla. La colorazione Infrared, bianco con dettagli rosso acceso e nero, è diventata una delle più amate della storia del marchio.",
      details: [
        "Camera Air più grande, con finestra sul tallone",
        "Nervature in TPU sul fianco",
        "Colorazione Infrared bianco, rosso e nero",
        "Suola a waffle e linguetta alta"
      ],
      why: "È l'icona degli anni Novanta: la sua sagoma squadrata e il rosso infrared non sono mai usciti di moda.",
      tint: "#f0ded7",
      art: { upper: "#f4f1e8", overlay: "#b9b4a8", sole: "#f2eee4", accent: "#e5362a", tint: "#f0ded7", mark: "swoosh", air: true }
    },
    {
      id: "asics-gel-kayano",
      name: "Gel-Kayano",
      brand: "Asics",
      year: 1993,
      originalName: "Gel-Kayano",
      renamed: false,
      previousNames: [
        { year: "1993", name: "Gel-Kayano", note: "Prende il nome dal designer Toshikazu Kayano." }
      ],
      history: "Nel 1993 Asics affida a Toshikazu Kayano una scarpa da corsa stabile per pronatori. Il modello prende il suo nome e introduce il gel nel tallone. Ogni anno esce una nuova versione numerata: ormai supera le trenta, mentre le prime edizioni sono ricercate come scarpe di stile.",
      details: [
        "Ammortizzazione in gel nel tallone",
        "Strisce laterali Asics in contrasto",
        "Tomaia in mesh con pannelli di sostegno",
        "Suola larga e stabile per la corsa"
      ],
      why: "È una delle serie da corsa più longeve di sempre: trent'anni di versioni e un nome che non è mai cambiato.",
      tint: "#e3e2dc",
      art: { upper: "#e8e6df", overlay: "#d4d1c7", sole: "#f1eee5", accent: "#1c3f94", accent2: "#d9a441", tint: "#e3e2dc", mark: "asics", gel: true }
    },
    {
      id: "salomon-speedcross",
      name: "Speedcross",
      brand: "Salomon",
      year: 2006,
      originalName: "Speedcross",
      renamed: false,
      previousNames: [
        { year: "2006", name: "Speedcross", note: "Prima Speedcross: trail running su fango e erba." }
      ],
      history: "Salomon, nata ad Annecy come bottega di attrezzi da sci, entra nel trail running e nel 2006 lancia la Speedcross. I tacchetti a chevron e i lacci Quicklace la fanno correre sul fango. Nel 2010 diventa un oggetto di moda: la sua estetica tecnica conquista la città e il cosiddetto stile gorpcore.",
      details: [
        "Tacchetti a chevron profondi per il fango",
        "Lacci Quicklace con tasca sulla linguetta",
        "Rinforzi saldati SensiFit e punta protetta",
        "Tomaia tecnica con rete resistente"
      ],
      why: "Ha portato la tecnologia del trail running in città e ha aperto la strada alle sneakers tecniche di moda.",
      tint: "#e9ded6",
      art: { upper: "#2f3438", overlay: "#e8552f", sole: "#1f2224", accent: "#e8552f", outsole: "#141618", tint: "#e9ded6", mark: "salomon" }
    },
    {
      id: "vans-authentic",
      name: "Authentic",
      brand: "Vans",
      year: 1966,
      originalName: "Style 44",
      renamed: true,
      previousNames: [
        { year: "1966", name: "Style 44", note: "La prima scarpa Vans: tela e suola waffle, numero di catalogo 44." },
        { year: "Anni '90", name: "Authentic", note: "Il modello prende il nome con cui lo conosciamo oggi." }
      ],
      history: "Il 16 marzo 1966, primo giorno di apertura ad Anaheim, i clienti possono scegliere la tomaia e la suola e portarsi a casa le scarpe lo stesso giorno. La Style 44 è la prima Vans in tela, con suola waffle: nasce per il surf e per la strada. Quando diventa Authentic, il nome racconta la sua semplicità.",
      details: [
        "Tomaia in tela, senza striscia laterale",
        "Suola waffle in gomma, il marchio di fabbrica Vans",
        "Occhielli in metallo e punta rinforzata",
        "Profilo basso e leggero"
      ],
      why: "È la prima scarpa Vans e la base su cui sono nate la cultura skate, surf e streetwear del marchio.",
      tint: "#dde4ee",
      art: { upper: "#2b4a7a", overlay: "#223c64", sole: "#f4efe2", accent: "#fbf6e8", outsole: "#8a5a2f", tint: "#dde4ee", mark: "none", heelTab: true }
    },
    {
      id: "converse-jack-purcell",
      name: "Jack Purcell",
      brand: "Converse",
      year: 1935,
      originalName: "Jack Purcell",
      renamed: false,
      previousNames: [
        { year: "1935", name: "Jack Purcell", note: "Nata con B.F. Goodrich per il badminton, con il nome del campione canadese." },
        { year: "1971", name: "Jack Purcell", note: "Converse rileva il marchio e continua a produrla." }
      ],
      history: "Nel 1935 il campione di badminton canadese Jack Purcell collabora con B.F. Goodrich per una scarpa da campo in tela. La punta ha un dettaglio curvo che sembra un sorriso. Nel 1971 Converse rileva il marchio e la rende un classico da tennis e da città, amato da chi cerca una scarpa pulita e un po' retrò.",
      details: [
        "Punta con lo “Smile”, la curva che sembra un sorriso",
        "Tomaia in tela con cuciture a contrasto",
        "Suola piatta in gomma e tallone rinforzato",
        "Profilo basso, più sottile della Chuck Taylor"
      ],
      why: "È una delle scarpe da campo più eleganti di sempre e porta un dettaglio semplice che nessuno dimentica.",
      tint: "#e7e2d5",
      art: { upper: "#f4f0e5", overlay: "#e8e2d2", sole: "#f6f2e7", accent: "#1f2a5a", tint: "#e7e2d5", mark: "none", smile: true, heelTab: false }
    }
  ];

  window.SNEAKERS = SNEAKERS;
  window.BRANDS = BRANDS;
  window.sneakerSVG = sneakerSVG;
})();
