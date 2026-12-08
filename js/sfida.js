// ============================================================
//  SFIDA DI GRUPPO (#/guida/sfida)
//  Quiz a turni sul telefono che passa di mano in mano.
//  - domande normali: i mini quiz degli articoli + quelle qui sotto
//  - modalità facile (per Ludovica): domande semplici con risposte buffe
//  Giocatori e partita restano salvati sul telefono (Store.KEYS.sfida).
// ============================================================

const Sfida = {
  NUMERI: [3, 5, 8], // domande a testa

  // Domande in più, solo su fatti già raccontati negli articoli
  EXTRA: [
    { d: "Da quando i mezzi pubblici sono gratuiti in tutto il Lussemburgo?", r: ["Dal 2020", "Dal 1995", "Dal 2024"], ok: 0, spiega: "Dal 29 febbraio 2020: primo Paese al mondo." },
    { d: "Nel 2026 un giornale annunciò il ritorno dei biglietti sui mezzi «dal 1° aprile». Era…", r: ["Un pesce d'aprile", "Una legge vera", "Uno sciopero"], ok: 0, spiega: "Scherzo riuscito: i mezzi sono ancora gratis." },
    { d: "Qual è il motto nazionale del Lussemburgo?", r: ["Mir wëlle bleiwe wat mir sinn", "Liberté, égalité, fraternité", "Einigkeit und Recht und Freiheit"], ok: 0, spiega: "«Vogliamo restare ciò che siamo»." },
    { d: "Quante colonne bianche ha la Philharmonie?", r: ["823", "100", "2026"], ok: 0, spiega: "Impossibile contarle dal tram!" },
    { d: "In che anno Victor Hugo passò l'estate a Vianden?", r: ["1871", "1920", "1789"], ok: 0, spiega: "Dall'8 giugno al 22 agosto 1871." },
    { d: "Chi è il Granduca dal 3 ottobre 2025?", r: ["Guillaume", "Henri", "Jean"], ok: 0, spiega: "È salito al trono dopo l'abdicazione del padre Henri." },
    { d: "Quante sono le lingue ufficiali del Lussemburgo?", r: ["Tre", "Una", "Cinque"], ok: 0, spiega: "Lussemburghese, francese e tedesco." }
  ],

  // Modalità facile: tre risposte, una sola sensata
  FACILI: [
    { d: "Di che colori è la bandiera del Lussemburgo?", r: ["Rosso, bianco e azzurro", "Verde e giallo", "A pois viola"], ok: 0 },
    { d: "Come si dice «ciao» in lussemburghese?", r: ["Moien", "Miao", "Ciuf ciuf"], ok: 0 },
    { d: "Come si dice «grazie» in lussemburghese?", r: ["Merci", "Pizza", "Arrivederci"], ok: 0 },
    { d: "Che animale c'è sul monumento in Place Guillaume II?", r: ["Una volpe", "Un pinguino", "Un elefante"], ok: 0, spiega: "È Renert, la volpe furba." },
    { d: "Quanto costa il tram in Lussemburgo?", r: ["Niente, è gratis!", "Un milione di euro", "Tre caramelle"], ok: 0 },
    { d: "Melusina, la signora della leggenda, aveva…", r: ["Una coda di sirena", "Le ali di una farfalla", "Le orecchie da coniglio"], ok: 0 },
    { d: "Di che colore è la Gëlle Fra?", r: ["Dorata, come l'oro", "Verde", "A righe"], ok: 0, spiega: "Gëlle Fra vuol dire «signora d'oro»." },
    { d: "Cosa sono le Gromperekichelcher?", r: ["Frittelle di patate", "Scarpe da neve", "Gattini"], ok: 0 },
    { d: "Come si chiama il paese del castello che visitiamo sabato?", r: ["Vianden", "Polo Nord", "Luna"], ok: 0 },
    { d: "Il principe Charles, figlio del Granduca, quanti anni ha?", r: ["6, come Ludovica!", "100", "1"], ok: 0 },
    { d: "Con cosa siamo arrivati in Lussemburgo?", r: ["In aereo", "In sottomarino", "Sul dorso di un drago"], ok: 0 },
    { d: "Quanti leoni di bronzo fanno la guardia nella cripta della cattedrale?", r: ["Due", "Cento", "Nessuno"], ok: 0 },
    { d: "Che animale c'è sullo stemma del Lussemburgo?", r: ["Un leone", "Un pesce", "Un coccodrillo"], ok: 0, spiega: "Un leone rosso con la corona." }
  ],

  // ---------- Stato salvato ----------
  _stato() {
    const st = Store.load(Store.KEYS.sfida, null) || {};
    return { giocatori: st.giocatori || [], perGiocatore: st.perGiocatore || 5, partita: st.partita || null };
  },
  _salva(st) { Store.save(Store.KEYS.sfida, st); },

  // ---------- Domande ----------
  // Riferimenti: "a:<articolo>:<n>" (mini quiz), "x:<n>" (EXTRA), "f:<n>" (FACILI)
  _rif(facile) {
    if (facile) return this.FACILI.map((_, i) => "f:" + i);
    const daArticoli = Guide.ordinati().flatMap(a => (a.quiz || []).map((_, i) => `a:${a.id}:${i}`));
    return daArticoli.concat(this.EXTRA.map((_, i) => "x:" + i));
  },

  _domanda(rif) {
    const [tipo, x, y] = rif.split(":");
    if (tipo === "f") return this.FACILI[x];
    if (tipo === "x") return this.EXTRA[x];
    const a = Guide.articolo(x);
    return a && a.quiz ? Object.assign({ fonte: a }, a.quiz[y]) : null;
  },

  // Pesca una domanda non ancora uscita (se sono finite, si ricomincia)
  _pesca(partita, facile) {
    const tutte = this._rif(facile).filter(r => this._domanda(r));
    let libere = tutte.filter(r => !partita.usate.includes(r));
    if (!libere.length) {
      partita.usate = partita.usate.filter(r => !tutte.includes(r));
      libere = tutte;
    }
    const rif = libere[Math.floor(Math.random() * libere.length)];
    partita.usate.push(rif);
    const n = this._domanda(rif).r.length;
    const ordine = [...Array(n).keys()].sort(() => Math.random() - .5);
    return { rif, ordine, scelta: null };
  },

  // ---------- Pagine ----------
  render() {
    Voce.ferma();
    const st = this._stato();
    if (!st.partita) return this._preparazione(st);
    if (st.partita.turno >= st.partita.giocatori.length * st.partita.perGiocatore) return this._classifica(st);
    return this._turno(st);
  },

  _guscio(html) {
    $("#guida").innerHTML = `<article class="art spec sfida" style="--day:#e4572e">${html}</article>`;
  },

  // Preparazione: giocatori, modalità facile, numero di domande
  _preparazione(st) {
    this._guscio(`${GuidaSpeciali._testata("sfida", "Pagina speciale", "Sfida di gruppo",
        "Un quiz a turni sul Lussemburgo: passatevi il telefono, ognuno risponde alla sua domanda. Vince chi fa più punti!")}

      <section class="card">
        <h3>${icon("users")} Giocatori</h3>
        ${st.giocatori.length ? `<ul class="giocatori">${st.giocatori.map((g, i) => `<li>
          <span class="giocatore-nome">${esc(g.nome)}</span>
          <label class="pill-toggle"><input type="checkbox" data-facile="${i}" ${g.facile ? "checked" : ""}><span>Facile</span></label>
          <button class="btn btn-small btn-danger-ghost" data-togli="${i}" aria-label="Togli ${esc(g.nome)}">${icon("trash")}</button>
        </li>`).join("")}</ul>` : `<p class="muted small">Aggiungete i nomi di chi gioca.</p>`}
        <form class="sfida-aggiungi" id="sfida-aggiungi">
          <input id="sfida-nome" maxlength="20" placeholder="Nome" autocomplete="off" aria-label="Nome del giocatore">
          <button class="btn btn-small" type="submit">${icon("plus")} Aggiungi</button>
        </form>
        <p class="muted small">Con «Facile» arrivano domande semplici con risposte buffe: perfetta per Ludovica.</p>
      </section>

      <section class="card">
        <h3>${icon("question")} Domande a testa</h3>
        <div class="seg" role="radiogroup" aria-label="Domande a testa">
          ${this.NUMERI.map(n => `<button class="seg-btn ${n === st.perGiocatore ? "on" : ""}" role="radio" aria-checked="${n === st.perGiocatore}" data-n="${n}">${n}</button>`).join("")}
        </div>
        <p class="muted small">Le domande vengono dai mini quiz degli articoli: chi ha letto la Guida parte avvantaggiato!</p>
      </section>

      <button class="btn sfida-via" id="sfida-via" ${st.giocatori.length ? "" : "disabled"}>${icon("trophy")} Inizia la sfida</button>`);

    $("#sfida-aggiungi").addEventListener("submit", e => {
      e.preventDefault();
      const nome = $("#sfida-nome").value.trim().slice(0, 20);
      if (!nome) return;
      if (st.giocatori.some(g => g.nome.toLowerCase() === nome.toLowerCase())) { toast("C'è già un giocatore con questo nome"); return; }
      st.giocatori.push({ nome, facile: false });
      this._salva(st);
      this.render();
      $("#sfida-nome").focus();
    });
    $$("#guida [data-facile]").forEach(cb => cb.addEventListener("change", () => {
      st.giocatori[cb.dataset.facile].facile = cb.checked;
      this._salva(st);
    }));
    $$("#guida [data-togli]").forEach(b => b.addEventListener("click", () => {
      st.giocatori.splice(Number(b.dataset.togli), 1);
      this._salva(st);
      this.render();
    }));
    $$("#guida .seg-btn").forEach(b => b.addEventListener("click", () => {
      st.perGiocatore = Number(b.dataset.n);
      this._salva(st);
      $$("#guida .seg-btn").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", String(x === b)); });
    }));
    $("#sfida-via").addEventListener("click", () => this._inizia(st));
  },

  _inizia(st) {
    const partita = {
      giocatori: st.giocatori.map(g => ({ nome: g.nome, facile: g.facile, punti: 0 })),
      perGiocatore: st.perGiocatore,
      turno: 0,
      usate: []
    };
    partita.corrente = this._pesca(partita, partita.giocatori[0].facile);
    st.partita = partita;
    this._salva(st);
    this.render();
    scrollSubito(Math.min(window.scrollY, App.inizioSchede()));
  },

  // Un turno: domanda del giocatore di turno
  _turno(st) {
    const p = st.partita;
    const n = p.giocatori.length;
    const chi = p.turno % n;
    const g = p.giocatori[chi];
    const giro = Math.floor(p.turno / n) + 1;
    const c = p.corrente;
    const q = this._domanda(c.rif);
    const risposto = c.scelta !== null;
    const ultimo = p.turno + 1 >= n * p.perGiocatore;
    const prossimo = p.giocatori[(chi + 1) % n];

    this._guscio(`<a class="art-back" href="#/guida">${icon("back")} Guida</a>
      <div class="punteggi" aria-label="Punteggi">
        ${p.giocatori.map((x, i) => `<span class="punteggio ${i === chi ? "on" : ""}"><span>${esc(x.nome)}</span><b>${x.punti}</b></span>`).join("")}
      </div>

      <section class="card turno">
        <p class="kicker">Domanda ${giro} di ${p.perGiocatore}${g.facile ? " · facile" : ""}</p>
        <h2 class="turno-chi">Tocca a ${esc(g.nome)}!</h2>
        <p class="turno-d">${esc(q.d)}</p>
        ${Voce.supportata ? `<button class="btn btn-small btn-ghost" id="sfida-ascolta">${icon("speaker")} Leggi la domanda</button>` : ""}
        <div class="quiz-r turno-r">
          ${c.ordine.map(ri => {
            const cls = !risposto ? "" : ri === q.ok ? "ok" : ri === c.scelta ? "ko" : "";
            return `<button class="quiz-btn ${cls}" data-r="${ri}" ${risposto ? "disabled" : ""}>${esc(q.r[ri])}</button>`;
          }).join("")}
        </div>
        ${risposto ? `<div class="turno-esito ${c.scelta === q.ok ? "giusto" : ""}">
          <p><b>${c.scelta === q.ok ? `Giusto! +1 punto a ${esc(g.nome)}` : "Peccato!"}</b> ${esc(q.spiega || "")}</p>
          ${q.fonte ? `<p class="small muted">Dall'articolo «${esc(q.fonte.titolo)}»</p>` : ""}
          <button class="btn" id="sfida-avanti">${ultimo ? `${icon("trophy")} Vedi la classifica` : `Passa il telefono a ${esc(prossimo.nome)} ${icon("next")}`}</button>
        </div>` : ""}
      </section>

      <button class="btn btn-small btn-danger-ghost sfida-stop" id="sfida-stop">${icon("stopSq")} Interrompi la partita</button>`);

    const asc = $("#sfida-ascolta");
    if (asc) asc.addEventListener("click", () => {
      const ordinali = ["Prima", "Seconda", "Terza", "Quarta"];
      Voce.dici(`${q.d} ${c.ordine.map((ri, i) => `${ordinali[i]} risposta: ${q.r[ri].replace(/[.!?…]+$/, "")}.`).join(" ")}`, "it");
    });
    $$("#guida .turno-r .quiz-btn").forEach(b => b.addEventListener("click", () => {
      if (c.scelta !== null) return;
      c.scelta = Number(b.dataset.r);
      if (c.scelta === q.ok) g.punti++;
      this._salva(st);
      Voce.ferma();
      this.render();
      const e = $("#guida .turno-esito");
      if (e) e.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }));
    const av = $("#sfida-avanti");
    if (av) av.addEventListener("click", () => {
      p.turno++;
      if (p.turno < n * p.perGiocatore) p.corrente = this._pesca(p, p.giocatori[p.turno % n].facile);
      this._salva(st);
      this.render();
      scrollSubito(Math.min(window.scrollY, App.inizioSchede()));
    });
    $("#sfida-stop").addEventListener("click", () => {
      if (!confirm("Interrompere la partita? I punti di questa partita si perdono.")) return;
      st.partita = null;
      this._salva(st);
      this.render();
    });
  },

  // Fine partita: classifica con podio
  _classifica(st) {
    const p = st.partita;
    const ordinati = [...p.giocatori].sort((a, b) => b.punti - a.punti);
    const max = ordinati[0].punti;
    const vincitori = ordinati.filter(g => g.punti === max);
    const titolo = max === 0 ? "Pareggio a zero: si rigioca!"
      : vincitori.length > 1 ? `Pari merito: ${vincitori.map(g => esc(g.nome)).join(" e ")}!`
      : `Vince ${esc(vincitori[0].nome)}!`;
    // Posizione con i pari merito (1, 1, 3…)
    const posizione = g => ordinati.findIndex(x => x.punti === g.punti) + 1;

    this._guscio(`<a class="art-back" href="#/guida">${icon("back")} Guida</a>
      <section class="card classifica">
        <div class="coppa" aria-hidden="true">${icon("trophy")}</div>
        <p class="kicker">Fine della sfida</p>
        <h2>${titolo}</h2>
        <ol class="podio">
          ${ordinati.map(g => `<li class="pos-${posizione(g)}">
            <span class="podio-pos">${posizione(g)}</span>
            <span class="podio-nome">${esc(g.nome)}${g.facile ? ' <span class="badge">facile</span>' : ""}</span>
            <b>${g.punti} su ${p.perGiocatore}</b>
          </li>`).join("")}
        </ol>
        <div class="classifica-azioni">
          <button class="btn" id="sfida-rivincita">${icon("refresh")} Rivincita</button>
          <button class="btn btn-ghost" id="sfida-cambia">${icon("users")} Cambia giocatori</button>
        </div>
      </section>`);

    $("#sfida-rivincita").addEventListener("click", () => this._inizia(st));
    $("#sfida-cambia").addEventListener("click", () => {
      st.partita = null;
      this._salva(st);
      this.render();
    });
  }
};
