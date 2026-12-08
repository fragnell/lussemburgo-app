// ============================================================
//  GUIDA: scheda con gli articoli sui luoghi del viaggio
//  - elenco a "rivista" diviso per giorno (#/guida)
//  - pagina dell'articolo (#/guida/<id>) con foto, box, checklist,
//    frasi da ascoltare, mini quiz, fonti e lettura ad alta voce
//  - pagine speciali (#/guida/foto, ludovica, sfida): js/guide-speciali.js e js/sfida.js
//  I testi stanno in js/guide-data/.
// ============================================================

const Guide = {
  KEY_CHECK: "lux-guida-check-v1", // checklist degli articoli (es. zaino)
  _scrollElenco: 0,                // posizione dell'elenco, ripristinata tornando indietro
  _osservatore: null,

  // Aspetto dei box dentro gli articoli
  BOX: {
    pratico:    { titolo: "Info pratiche",        icona: "clock",   cls: "box-pratico" },
    nonPerdere: { titolo: "Da non perdere",       icona: "eye",     cls: "box-nonperdere" },
    curiosita:  { titolo: "Lo sapevi?",           icona: "bulb",    cls: "box-curiosita" },
    assaggia:   { titolo: "Da assaggiare",        icona: "food",    cls: "box-assaggia" },
    foto:       { titolo: "Angolo foto",          icona: "camera",  cls: "box-foto" },
    ludovica:   { titolo: "L'angolo di Ludovica", icona: "sparkle", cls: "box-ludovica" },
    parole:     { titolo: "Parole utili",         icona: "speaker", cls: "box-parole" }
  },

  // ---------- Dati ----------
  articolo(id) {
    return GUIDA.articoli.find(a => a.id === id) || null;
  },

  // Articoli collegati a una tappa dell'itinerario (per il pulsante "Leggi")
  perTappa(giorno, voce) {
    return GUIDA.articoli.filter(a => (a.tappe || []).some(t => t[0] === giorno && t[1] === voce));
  },

  // Articoli nell'ordine di lettura: quello delle sezioni
  ordinati() {
    return GUIDA.sezioni.flatMap(s => GUIDA.articoli.filter(a => a.sezione === s.id));
  },

  _sezione(a) {
    return GUIDA.sezioni.find(s => s.id === a.sezione) || {};
  },

  _colore(a) {
    const s = this._sezione(a);
    return s.giorno != null ? ROUTE_DATA.coloriGiorni[s.giorno] : "var(--accent)";
  },

  // Minuti di lettura (circa 200 parole al minuto)
  minuti(a) {
    const testi = [a.titolo, a.sommario];
    (a.testo || []).forEach(s => testi.push(s.h || "", ...(s.p || []), ...(s.ul || [])));
    (a.box || []).forEach(b => testi.push(...b.voci));
    (a.checklist || []).forEach(c => testi.push(c));
    (a.quiz || []).forEach(q => testi.push(q.d, ...q.r));
    (a.frasi || []).forEach(f => testi.push(f[1], f[2], f[3]));
    (a.galleria || []).forEach(k => GUIDA_FOTO[k] && testi.push(GUIDA_FOTO[k].alt));
    const parole = testi.join(" ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(parole / 200));
  },

  letto(id) {
    return !!Store.load(Store.KEYS.letti, {})[id];
  },

  _segnaLetto(id) {
    const d = Store.load(Store.KEYS.letti, {});
    if (d[id]) return;
    d[id] = Date.now();
    Store.save(Store.KEYS.letti, d);
    const b = $("#art-letto");
    if (b) b.hidden = false;
  },

  // Testo con **grassetto** e *corsivo*, sempre dopo l'escape
  _fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  },

  // ---------- Navigazione ----------
  // Chiamata da App.vai: sotto = id dell'articolo o di una pagina speciale, null per l'elenco
  mostra(sotto) {
    Voce.ferma();
    const a = sotto ? this.articolo(sotto) : null;
    const speciale = sotto ? GuidaSpeciali.pagine[sotto] : null;
    if (a || speciale) {
      // Memorizzo dove ero nell'elenco per ritrovarlo tornando indietro
      if (App.attiva === "guida" && $("#guida .guide-list")) this._scrollElenco = window.scrollY;
      if (a) this._articolo(a); else speciale();
      scrollSubito(Math.min(window.scrollY, App.inizioSchede()));
    } else {
      this._elenco();
      if (this._scrollElenco) {
        const y = this._scrollElenco;
        requestAnimationFrame(() => scrollSubito(y));
        this._scrollElenco = 0;
      } else {
        scrollSubito(Math.min(window.scrollY, App.inizioSchede())); // inizio dell'elenco
      }
    }
  },

  // ---------- Elenco ----------
  _elenco() {
    const tutti = this.ordinati();
    const letti = tutti.filter(a => this.letto(a.id)).length;
    const prossimo = tutti.find(a => !this.letto(a.id));

    let html = `<div class="guide-list">
      <header class="guide-hero">
        <div class="guide-hero-art">${GUIDA_SVG.skyline}</div>
        <div class="guide-hero-text">
          <p class="kicker">La guida del viaggio</p>
          <h2>Leggete prima, godetevi tutto dopo</h2>
          <p>${tutti.length} letture brevi su storia, curiosità, foto e posti da non perdere. Si possono anche ascoltare ad alta voce.</p>
          <div class="guide-progress" aria-label="Articoli letti">
            <span class="bar"><span style="width:${Math.round(letti / tutti.length * 100)}%"></span></span>
            <span class="small">${letti} di ${tutti.length} letti</span>
          </div>
          ${prossimo ? `<a class="btn" href="#/guida/${prossimo.id}">${icon("book")} ${letti ? "Continua" : "Inizia"}: ${esc(prossimo.titolo)}</a>` : `<p class="badge badge-ok">${icon("check")} Avete letto tutto!</p>`}
          <p class="guide-offline small muted" id="guida-offline" hidden>${icon("offline")} Salvata sul telefono: si legge anche senza connessione</p>
        </div>
      </header>
      ${GuidaSpeciali.scorciatoie()}`;

    GUIDA.sezioni.forEach(s => {
      const lista = tutti.filter(a => a.sezione === s.id);
      if (!lista.length) return;
      const colore = s.giorno != null ? ROUTE_DATA.coloriGiorni[s.giorno] : "var(--accent)";
      html += `<section class="guide-sec" style="--day:${colore}">
        <h3 class="guide-sec-title"><span class="day-dot"></span>${esc(s.titolo)}<span class="muted small">${esc(s.sottotitolo || "")}</span></h3>
        <div class="guide-grid">${lista.map(a => this._card(a)).join("")}</div>
      </section>`;
    });

    html += `<p class="attrib">Foto da Wikimedia Commons con autore e licenza indicati in ogni articolo · testi aggiornati al ${esc(GUIDA.aggiornata)}</p></div>`;
    $("#guida").innerHTML = html;
    Offline.segnala();
  },

  _card(a) {
    const letto = this.letto(a.id);
    return `<a class="gcard" href="#/guida/${a.id}" style="--day:${this._colore(a)}">
      <div class="gcard-img">${this._immagine(a, true)}</div>
      <div class="gcard-body">
        <span class="kicker">${esc(a.occhiello)}</span>
        <h4>${esc(a.titolo)}</h4>
        <p class="muted small">${esc(a.sommario)}</p>
        <span class="gcard-meta">${icon("clock")} ${this.minuti(a)} min${letto ? ` <span class="badge badge-ok">${icon("check")} letto</span>` : ""}</span>
      </div>
    </a>`;
  },

  // Immagine di copertina: foto (con caricamento differito) oppure illustrazione SVG
  _immagine(a, piccola) {
    if (a.foto && GUIDA_FOTO[a.foto]) {
      const f = GUIDA_FOTO[a.foto];
      return `<img src="${f.src}" alt="${esc(f.alt)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">`;
    }
    return GUIDA_SVG[a.svg] || GUIDA_SVG.skyline;
  },

  // Riga dei crediti sotto una foto (richiesta dalle licenze Creative Commons)
  _credito(chiave) {
    const f = GUIDA_FOTO[chiave];
    if (!f) return "";
    const lic = f.licenzaUrl ? `<a href="${esc(f.licenzaUrl)}" target="_blank" rel="noopener">${esc(f.licenza)}</a>` : esc(f.licenza);
    return `Foto: <a href="${esc(f.pagina)}" target="_blank" rel="noopener">${esc(f.autore)}</a>, ${lic}, via Wikimedia Commons`;
  },

  // ---------- Articolo ----------
  _articolo(a) {
    const colore = this._colore(a);
    const sez = this._sezione(a);
    const ordine = this.ordinati();
    const i = ordine.indexOf(a);
    const prec = ordine[i - 1], succ = ordine[i + 1];
    const pratico = (a.box || []).filter(b => b.tipo === "pratico");
    const altri = (a.box || []).filter(b => b.tipo !== "pratico");

    const copertina = a.foto && GUIDA_FOTO[a.foto]
      ? `<figure class="art-cover">${this._immagine(a)}<figcaption>${this._credito(a.foto)}</figcaption></figure>`
      : `<figure class="art-cover art-cover-svg">${this._immagine(a)}</figure>`;

    $("#guida").innerHTML = `<article class="art" style="--day:${colore}">
      <a class="art-back" href="#/guida">${icon("back")} Guida</a>
      ${copertina}
      <header class="art-head">
        <p class="kicker" data-leggi>${esc(a.occhiello)}</p>
        <h2 data-leggi>${esc(a.titolo)}</h2>
        <p class="art-lead" data-leggi>${esc(a.sommario)}</p>
        <div class="art-meta">
          <span>${icon("clock")} ${this.minuti(a)} min di lettura</span>
          ${sez.titolo ? `<span class="art-day"><span class="day-dot"></span>${esc(sez.titolo)}</span>` : ""}
          <span class="badge badge-ok" id="art-letto" ${this.letto(a.id) ? "" : "hidden"}>${icon("check")} letto</span>
        </div>
        <div class="art-actions">
          ${Voce.supportata ? `<button class="btn btn-small" id="art-ascolta">${icon("speaker")} <span>Ascolta</span></button>
            <button class="btn btn-small btn-ghost" id="art-stop" hidden>${icon("stopSq")} Stop</button>` : ""}
          ${a.punto ? `<button class="btn btn-small btn-ghost" id="art-mappa">${icon("map")} Sulla mappa</button>` : ""}
          ${a.cerca ? extLink(mapsLink(a.cerca), `${icon("pin")} Google Maps`, "btn btn-small btn-ghost") : ""}
        </div>
      </header>

      ${pratico.map(b => this._box(b)).join("")}
      ${a.checklist ? this._checklist(a) : ""}

      <div class="art-body">
        ${(a.testo || []).map(s => `
          ${s.h ? `<h3 data-leggi>${esc(s.h)}</h3>` : ""}
          ${(s.p || []).map(p => `<p data-leggi>${this._fmt(p)}</p>`).join("")}
          ${s.ul ? `<ul>${s.ul.map(li => `<li data-leggi>${this._fmt(li)}</li>`).join("")}</ul>` : ""}
        `).join("")}
      </div>

      ${a.frasi ? this._frasi(a) : ""}
      ${a.galleria && a.galleria.length ? this._galleria(a.galleria) : ""}
      ${altri.length ? `<div class="art-boxes">${altri.map(b => this._box(b)).join("")}</div>` : ""}
      ${a.quiz && a.quiz.length ? this._quiz(a) : ""}

      <details class="art-fonti">
        <summary>${icon("book")} Fonti e verifiche</summary>
        <ul>${(a.fonti || []).map(f => `<li><a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a></li>`).join("")}</ul>
        <p class="muted small">Orari e prezzi possono cambiare: in caso di dubbio controllate il sito ufficiale prima di andare. Testi aggiornati al ${esc(GUIDA.aggiornata)}.</p>
      </details>

      <div class="art-fine" aria-hidden="true"></div>
      <nav class="art-nav">
        ${prec ? `<a class="art-nav-link" href="#/guida/${prec.id}">${icon("back")}<span><span class="muted small">Precedente</span>${esc(prec.titolo)}</span></a>` : "<span></span>"}
        ${succ ? `<a class="art-nav-link next" href="#/guida/${succ.id}"><span><span class="muted small">Prossimo</span>${esc(succ.titolo)}</span>${icon("next")}</a>` : "<span></span>"}
      </nav>
    </article>`;

    this._eventi(a);
  },

  _box(b) {
    const cfg = this.BOX[b.tipo] || this.BOX.curiosita;
    const voci = b.voci.length === 1
      ? `<p data-leggi>${this._fmt(b.voci[0])}</p>`
      : `<ul>${b.voci.map(v => `<li data-leggi>${this._fmt(v)}</li>`).join("")}</ul>`;
    return `<aside class="gbox ${cfg.cls}">
      <h4 data-leggi>${icon(cfg.icona)} ${cfg.titolo}</h4>
      ${voci}
    </aside>`;
  },

  // Frasi con pronuncia: si toccano per ascoltarle nella lingua giusta
  _frasi(a) {
    const LINGUE = { lb: "Lussemburghese", fr: "Francese" };
    return `<section class="card art-frasi">
      <h3>${icon("speaker")} Frasi utili</h3>
      <p class="muted small">${Voce.supportata ? "Toccate una frase per ascoltarla." : "Su questo telefono la lettura ad alta voce non è disponibile: seguite la pronuncia scritta."}</p>
      ${Object.keys(LINGUE).map(l => {
        const lista = a.frasi.filter(f => f[0] === l);
        if (!lista.length) return "";
        return `<h4 class="frasi-lingua"><span class="lang-chip lang-${l}">${l.toUpperCase()}</span> ${LINGUE[l]}</h4>
          <ul class="frasi">${lista.map(f => `<li>
            <button class="frase" data-lingua="${f[0]}" data-testo="${esc(f[1])}" ${Voce.supportata ? "" : "disabled"}>
              <span class="frase-testo"><b>${esc(f[1])}</b><span class="frase-pron">${esc(f[2])}</span></span>
              <span class="frase-sign">${esc(f[3])}</span>
              ${Voce.supportata ? `<span class="frase-play">${icon("speaker")}</span>` : ""}
            </button></li>`).join("")}</ul>`;
      }).join("")}
    </section>`;
  },

  _galleria(chiavi) {
    return `<div class="art-gallery" aria-label="Altre foto">
      ${chiavi.filter(k => GUIDA_FOTO[k]).map(k => {
        const f = GUIDA_FOTO[k];
        return `<figure>
          <img src="${f.src}" alt="${esc(f.alt)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">
          <figcaption><span>${esc(f.alt)}</span><span class="credit">${this._credito(k)}</span></figcaption>
        </figure>`;
      }).join("")}
    </div>`;
  },

  _checklist(a) {
    const stato = (Store.load(this.KEY_CHECK, {})[a.id]) || {};
    const fatte = a.checklist.filter((_, i) => stato[i]).length;
    return `<section class="card art-check">
      <h3>${icon("bag")} Checklist <span class="day-progress" id="check-conta">${fatte}/${a.checklist.length}</span></h3>
      <p class="muted small">Spuntate le cose man mano: resta salvato su questo telefono.</p>
      <ul class="checklist">
        ${a.checklist.map((c, i) => `<li class="${stato[i] ? "done" : ""}">
          <label class="check-row">
            <span class="check"><input type="checkbox" data-check="${i}" ${stato[i] ? "checked" : ""}><span class="check-box">${icon("check")}</span></span>
            <span>${esc(c)}</span>
          </label>
        </li>`).join("")}
      </ul>
    </section>`;
  },

  // Le risposte già date vengono riapplicate in _eventiQuiz
  _quiz(a) {
    return `<section class="card art-quiz" id="art-quiz">
      <h3>${icon("question")} Mini quiz</h3>
      <p class="muted small">Tre domande al volo per vedere chi era attento (vale anche per Ludovica!).</p>
      ${a.quiz.map((q, qi) => `<div class="quiz-q" data-q="${qi}">
        <p class="quiz-d"><b>${qi + 1}.</b> ${esc(q.d)}</p>
        <div class="quiz-r">${this._ordine(a.id, qi, q.r.length).map(ri =>
          `<button class="quiz-btn" data-r="${ri}">${esc(q.r[ri])}</button>`).join("")}</div>
        <p class="quiz-spiega" hidden></p>
      </div>`).join("")}
      <div class="quiz-esito" id="quiz-esito"></div>
    </section>`;
  },

  // Ordine delle risposte mescolato ma sempre uguale per la stessa domanda
  _ordine(id, qi, n) {
    let seme = [...(id + qi)].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 9973, 7);
    const ordine = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      seme = (seme * 7919 + 13) % 9973;
      const j = seme % (i + 1);
      [ordine[i], ordine[j]] = [ordine[j], ordine[i]];
    }
    return ordine;
  },

  // Segna una risposta (scelta = indice della risposta)
  _rispondi(a, qi, scelta) {
    const q = a.quiz[qi];
    const box = $(`.quiz-q[data-q="${qi}"]`);
    if (!box) return;
    $$(".quiz-btn", box).forEach(b => {
      const r = Number(b.dataset.r);
      b.disabled = true;
      b.classList.toggle("ok", r === q.ok);
      b.classList.toggle("ko", r === scelta && r !== q.ok);
    });
    const sp = $(".quiz-spiega", box);
    sp.hidden = false;
    sp.innerHTML = `${scelta === q.ok ? "<b>Giusto!</b>" : "<b>Quasi!</b> La risposta giusta è evidenziata."} ${esc(q.spiega || "")}`;
    this._esitoQuiz(a);
  },

  _esitoQuiz(a) {
    const risposte = (Store.load(Store.KEYS.quiz, {})[a.id]) || {};
    const date = Object.keys(risposte).length;
    const el = $("#quiz-esito");
    if (!el || date < a.quiz.length) { if (el) el.innerHTML = ""; return; }
    const giuste = a.quiz.filter((q, i) => risposte[i] === q.ok).length;
    const frase = giuste === a.quiz.length ? "Perfetto, esperti del posto!" : giuste ? "Bene! Il resto lo scoprite dal vivo." : "Nessun problema: rileggete e riprovate.";
    el.innerHTML = `<p><b>${giuste} su ${a.quiz.length}</b> · ${frase}</p>
      <button class="btn btn-small btn-ghost" id="quiz-rifai">${icon("refresh")} Rifai il quiz</button>`;
    $("#quiz-rifai").addEventListener("click", () => {
      const tutte = Store.load(Store.KEYS.quiz, {});
      delete tutte[a.id];
      Store.save(Store.KEYS.quiz, tutte);
      $("#art-quiz").outerHTML = this._quiz(a);
      this._eventiQuiz(a);
    });
  },

  _eventiQuiz(a) {
    const salvate = (Store.load(Store.KEYS.quiz, {})[a.id]) || {};
    Object.keys(salvate).forEach(qi => this._rispondi(a, Number(qi), salvate[qi]));
    $$("#art-quiz .quiz-btn").forEach(b => b.addEventListener("click", () => {
      const qi = Number(b.closest(".quiz-q").dataset.q);
      const tutte = Store.load(Store.KEYS.quiz, {});
      tutte[a.id] = tutte[a.id] || {};
      tutte[a.id][qi] = Number(b.dataset.r);
      Store.save(Store.KEYS.quiz, tutte);
      this._rispondi(a, qi, Number(b.dataset.r));
    }));
  },

  _eventi(a) {
    // Lettura ad alta voce
    const asc = $("#art-ascolta");
    if (asc) asc.addEventListener("click", () => Voce.comando($("#guida .art"), asc, $("#art-stop")));
    const stop = $("#art-stop");
    if (stop) stop.addEventListener("click", () => Voce.ferma());

    // Mappa
    const m = $("#art-mappa");
    if (m) m.addEventListener("click", () => {
      const t = (a.tappe || [])[0];
      App.vai("mappa");
      if (t && ROUTE_DATA.giorni[t[0]].voci[t[1]] && ROUTE_DATA.giorni[t[0]].voci[t[1]].punto === a.punto) MapView.mostra(t[0], t[1]);
      else MapView.mostraPunto(a.punto);
    });

    // Checklist
    $$("#guida [data-check]").forEach(cb => cb.addEventListener("change", () => {
      const tutte = Store.load(this.KEY_CHECK, {});
      tutte[a.id] = tutte[a.id] || {};
      if (cb.checked) tutte[a.id][cb.dataset.check] = true; else delete tutte[a.id][cb.dataset.check];
      Store.save(this.KEY_CHECK, tutte);
      cb.closest("li").classList.toggle("done", cb.checked);
      $("#check-conta").textContent = `${Object.keys(tutte[a.id]).length}/${a.checklist.length}`;
    }));

    if (a.quiz) this._eventiQuiz(a);

    // Frasi da ascoltare
    $$("#guida .frase").forEach(b => b.addEventListener("click", () => {
      $$("#guida .frase.suona").forEach(x => x.classList.remove("suona"));
      b.classList.add("suona");
      Voce.dici(b.dataset.testo, b.dataset.lingua, () => b.classList.remove("suona"));
    }));

    // L'articolo è "letto" quando si arriva in fondo
    if (this._osservatore) this._osservatore.disconnect();
    const fine = $("#guida .art-fine");
    if ("IntersectionObserver" in window && fine) {
      this._osservatore = new IntersectionObserver(voci => {
        if (voci.some(v => v.isIntersecting)) { this._segnaLetto(a.id); this._osservatore.disconnect(); }
      });
      this._osservatore.observe(fine);
    }
  }
};

// ============================================================
//  LETTURA AD ALTA VOCE (Web Speech API, voce italiana)
//  Il testo è diviso in frasi brevi: alcuni browser interrompono
//  le frasi troppo lunghe. "Pausa" ferma e "Riprendi" riparte
//  dalla frase in corso (più affidabile di pause/resume su Android).
// ============================================================

const Voce = {
  supportata: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
  stato: "fermo",   // fermo | parla | pausa
  pezzi: [],        // [{ testo, el }]
  indice: 0,
  _giro: 0,         // cambia a ogni stop: ignora gli eventi delle frasi vecchie
  _btn: null,
  _btnStop: null,

  _voceItaliana() {
    const voci = speechSynthesis.getVoices();
    return voci.find(v => /^it[-_]IT$/i.test(v.lang) && v.localService) ||
      voci.find(v => /^it[-_]IT$/i.test(v.lang)) || voci.find(v => /^it/i.test(v.lang)) || null;
  },

  // Divide il testo degli elementi [data-leggi] in frasi di massimo ~220 caratteri
  _prepara(radice) {
    const pezzi = [];
    $$("[data-leggi]", radice).forEach(el => {
      // Piccoli ritocchi per la pronuncia: "·" diventa una pausa, "4–12" diventa "4 a 12"
      const testo = el.textContent.replace(/\s+/g, " ").replace(/\s*·\s*/g, ", ")
        .replace(/(\d)\s*–\s*(\d)/g, "$1 a $2").trim();
      if (!testo) return;
      const frasi = testo.match(/[^.!?…]+[.!?…]*[»")]?\s*/g) || [testo];
      let buf = "";
      frasi.forEach(f => {
        if ((buf + f).length > 220 && buf) { pezzi.push({ testo: buf.trim(), el }); buf = ""; }
        buf += f;
      });
      if (buf.trim()) pezzi.push({ testo: buf.trim(), el });
    });
    return pezzi;
  },

  // Pulsante principale: Ascolta → Pausa → Riprendi
  comando(radice, btn, btnStop) {
    this._btn = btn; this._btnStop = btnStop;
    if (this.stato === "parla") return this._pausa();
    if (this.stato === "pausa") { this.stato = "parla"; this._aggiornaUI(); return this._parla(); }
    this.pezzi = this._prepara(radice);
    this.indice = 0;
    this.stato = "parla";
    this._aggiornaUI();
    this._parla();
  },

  _parla() {
    const giro = ++this._giro;
    if (this.indice >= this.pezzi.length) return this.ferma();
    const p = this.pezzi[this.indice];
    $$(".leggendo").forEach(e => e.classList.remove("leggendo"));
    p.el.classList.add("leggendo");
    const u = new SpeechSynthesisUtterance(p.testo);
    u.lang = "it-IT";
    const v = this._voceItaliana();
    if (v) u.voice = v;
    u.rate = 1;
    u.onend = () => {
      if (giro !== this._giro || this.stato !== "parla") return;
      this.indice++;
      this._parla();
    };
    u.onerror = e => {
      if (giro !== this._giro) return;
      if (e.error === "interrupted" || e.error === "canceled") return;
      toast("Lettura non disponibile su questo dispositivo");
      this.ferma();
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  },

  _pausa() {
    this.stato = "pausa";
    this._giro++;
    speechSynthesis.cancel();
    this._aggiornaUI();
  },

  ferma() {
    if (!this.supportata) return;
    this._giro++;
    if (this.stato !== "fermo") speechSynthesis.cancel();
    this.stato = "fermo";
    this.indice = 0;
    $$(".leggendo").forEach(e => e.classList.remove("leggendo"));
    this._aggiornaUI();
  },

  // Pronuncia una frase breve in una lingua: "it", "fr" oppure "lb".
  // Quasi nessun telefono ha una voce lussemburghese: in quel caso uso il tedesco.
  dici(testo, lingua = "it", fine) {
    if (!this.supportata) { toast("Lettura non disponibile su questo dispositivo"); return; }
    this.ferma();
    const giro = this._giro;
    const voci = speechSynthesis.getVoices();
    const trova = re => voci.find(v => re.test(v.lang) && v.localService) || voci.find(v => re.test(v.lang));
    const tabella = { it: [/^it/i, "it-IT"], fr: [/^fr/i, "fr-FR"], lb: [/^de/i, "de-DE"] };
    const [re, codice] = tabella[lingua] || tabella.it;
    const v = (lingua === "lb" && trova(/^lb/i)) || trova(re);
    const u = new SpeechSynthesisUtterance(testo.replace(/\s*\/\s*/g, ", "));
    u.lang = v ? v.lang : codice;
    if (v) u.voice = v;
    u.rate = lingua === "it" ? 1 : .85;
    u.onend = u.onerror = () => { if (fine && giro === this._giro) fine(); };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  },

  _aggiornaUI() {
    const b = this._btn;
    if (!b || !document.body.contains(b)) return;
    const testi = { fermo: ["speaker", "Ascolta"], parla: ["pause", "Pausa"], pausa: ["speaker", "Riprendi"] };
    const [ic, txt] = testi[this.stato];
    b.innerHTML = `${icon(ic)} <span>${txt}</span>`;
    if (this._btnStop) this._btnStop.hidden = this.stato === "fermo";
  }
};

// Chrome carica l'elenco delle voci solo dopo la prima richiesta: lo chiedo subito
if (Voce.supportata) speechSynthesis.getVoices();
