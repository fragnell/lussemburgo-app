// ============================================================
//  SENZA GLUTINE: riquadro "Gluten free nei dintorni" sotto le
//  tappe, scheda di dettaglio del locale e strato sulla mappa.
//  I dati stanno in js/glutine-data.js.
// ============================================================

const Glutine = {
  _aperti: new Set(),   // riquadri aperti dall'utente (restano aperti quando l'itinerario si ridisegna)
  _sheet: null,
  _livello: null,       // layer group Leaflet dei locali
  _marker: {},
  _attivo: false,

  // ---------- Orari ----------
  _min(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  },

  // Fasce orarie del locale nella data indicata (null = orari non verificati)
  orariGiorno(l, dataISO) {
    if (!l.orari) return null;
    const g = new Date(dataISO + "T12:00:00").getDay();
    return l.orari[g] === undefined ? null : l.orari[g];
  },

  testoOrari(fasce) {
    if (fasce === null) return "orari non verificati";
    if (!fasce.length) return "chiuso";
    return fasce.map(([a, b]) => `${a.replace(/^0/, "")}–${b.replace(/^0/, "")}`).join(" e ");
  },

  // Il locale è aperto almeno in parte della fascia? (null = non si sa)
  apertoInFascia(l, dataISO, fascia) {
    const fasce = this.orariGiorno(l, dataISO);
    if (fasce === null) return null;
    const [da, a] = fascia.map(x => this._min(x));
    return fasce.some(([x, y]) => {
      const inizio = this._min(x);
      let fine = this._min(y);
      if (fine <= inizio) fine += 1440; // chiude dopo mezzanotte
      return inizio < a && fine > da;
    });
  },

  _giornoTesto(dataISO) {
    return new Date(dataISO + "T12:00:00").toLocaleDateString("it-IT", { weekday: "long", day: "numeric" });
  },

  _vicinanza(min) {
    if (min <= 5) return "vicinissimo";
    if (min <= 10) return "comodo";
    if (min <= 15) return "raggiungibile";
    return "un po' lontano";
  },

  _badge(l) {
    const c = GLUTINE.categorie[l.cat];
    return `<span class="badge gf-badge ${c.classe}">${esc(l.etichetta || c.breve)}</span>`;
  },

  _raggiungi(l) {
    return "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" +
      encodeURIComponent(l.cerca).replace(/%20/g, "+");
  },

  // ---------- Riquadro nell'itinerario ----------
  box(gi, vi) {
    if (typeof GLUTINE === "undefined") return "";
    const chiave = `${gi}-${vi}`;
    const t = GLUTINE.tappe[chiave];
    if (!t) return "";
    const data = ROUTE_DATA.dateISO[gi];
    // Solo locali A/B aperti in quella fascia oraria (o con orari da confermare, segnalati)
    const voci = t.locali.filter(s => {
      const l = GLUTINE.locali[s.id];
      return l && (l.cat === "A" || l.cat === "B") && this.apertoInFascia(l, data, t.fascia) !== false;
    });
    if (!voci.length && !t.nota) return "";

    const conteggio = voci.length ? `${voci.length} ${voci.length === 1 ? "locale" : "locali"} per ${esc(t.momento)}` : "informazioni utili";
    return `<details class="gf-box" data-gf-box="${chiave}" ${this._aperti.has(chiave) ? "open" : ""}>
      <summary>
        <span class="gf-sigla" aria-hidden="true">SG</span>
        <span class="gf-sum"><b>Gluten free nei dintorni</b><span>Avete voglia di mangiare qualcosa? · ${conteggio}</span></span>
      </summary>
      <div class="gf-body">
        ${t.nota ? `<p class="gf-nota">${esc(t.nota)}</p>` : ""}
        ${voci.map(s => this._voce(s, GLUTINE.locali[s.id], data, chiave)).join("")}
        <div class="gf-piede">
          <button class="btn btn-small btn-ghost" data-gf-frase>${icon("speaker")} Frase per il ristorante</button>
          <span class="muted small">Dati raccolti il ${esc(GLUTINE.aggiornato)}</span>
        </div>
      </div>
    </details>`;
  },

  _voce(s, l, data, chiave) {
    const fasce = this.orariGiorno(l, data);
    const orari = fasce === null
      ? `<span class="badge badge-warn">orari da confermare</span>`
      : `${esc(this._giornoTesto(data))}: ${esc(this.testoOrari(fasce))}${l.orariNota ? ` <span class="muted">(cucina)</span>` : ""}`;
    const motivo = l.perche[0] || "";
    const nota = s.speciale || (s.sullaStrada && !/strada/i.test(motivo) ? "Sulla vostra strada. " : "") + motivo;
    return `<div class="gf-item ${GLUTINE.categorie[l.cat].classe}">
      <div class="gf-item-head"><h4>${esc(l.nome)}</h4>${this._badge(l)}</div>
      <p class="gf-riga muted">${esc(l.cucina)}</p>
      <p class="gf-riga">${icon("walk")} <b>${s.min} min</b> · ${esc(fmtKm(s.m / 1000))} da ${esc(s.da)} <span class="gf-vic">${this._vicinanza(s.min)}</span></p>
      <p class="gf-riga">${icon("clock")} ${orari}</p>
      ${nota ? `<p class="gf-riga muted">${esc(nota)}</p>` : ""}
      <div class="gf-azioni">
        <button class="btn btn-small btn-ghost" data-gf-mappa="${s.id}">${icon("map")} Sulla mappa</button>
        ${extLink(this._raggiungi(l), `${icon("walk")} Raggiungi`, "btn btn-small btn-ghost")}
        <button class="btn btn-small" data-gf-dettagli="${s.id}" data-gf-tappa="${chiave}">Dettagli</button>
      </div>
    </div>`;
  },

  // ---------- Scheda di dettaglio ----------
  _foglio() {
    if (this._sheet) return this._sheet;
    const el = document.createElement("div");
    el.className = "gf-sheet";
    el.hidden = true;
    el.innerHTML = `<div class="gf-velo" data-gf-chiudi></div>
      <div class="gf-pannello" role="dialog" aria-modal="true" aria-labelledby="gf-titolo">
        <div class="gf-barra"><button class="gf-x" data-gf-chiudi aria-label="Chiudi">${icon("back")}</button></div>
        <div class="gf-contenuto"></div>
      </div>`;
    document.body.appendChild(el);
    this._sheet = el;
    return el;
  },

  _apriFoglio(html) {
    const el = this._foglio();
    $(".gf-contenuto", el).innerHTML = html;
    const giaAperto = !el.hidden;
    el.hidden = false;
    document.documentElement.classList.add("gf-aperta");
    $(".gf-pannello", el).scrollTop = 0;
    // Il tasto Indietro del telefono chiude la scheda invece di cambiare pagina
    if (!giaAperto) history.pushState({ gf: true }, "", location.href);
    $(".gf-x", el).focus({ preventScroll: true });
  },

  // daNavigazione = true quando la chiusura arriva dal tasto Indietro
  chiudi(daNavigazione = false) {
    if (!this._sheet || this._sheet.hidden) return;
    this._sheet.hidden = true;
    document.documentElement.classList.remove("gf-aperta");
    if (typeof Voce !== "undefined") Voce.ferma();
    if (!daNavigazione && history.state && history.state.gf) history.back();
  },

  // Chiude senza tornare indietro nella cronologia (prima di aprire un'altra scheda dell'app)
  _chiudiPerNavigare() {
    if (!this._sheet || this._sheet.hidden) return;
    this._sheet.hidden = true;
    document.documentElement.classList.remove("gf-aperta");
    if (history.state && history.state.gf) history.replaceState(null, "", location.href);
  },

  apri(id, chiave = null) {
    const l = GLUTINE.locali[id];
    if (!l) return;
    const c = GLUTINE.categorie[l.cat];
    const consigliato = l.cat === "A" || l.cat === "B";
    const s = chiave && GLUTINE.tappe[chiave] ? GLUTINE.tappe[chiave].locali.find(x => x.id === id) : null;
    const tappa = chiave ? TRIP.itinerario[Number(chiave.split("-")[0])].giorno : "";
    const contatto = l.tel ? `<a class="btn" href="tel:${esc(l.tel.replace(/\s/g, ""))}">${icon("phone")} Contatta il locale</a>`
      : l.sito ? extLink(l.sito, `${icon("external")} Contatta il locale (sito)`)
      : extLink(mapsLink(l.cerca), `${icon("pin")} Contatta il locale (Google Maps)`);

    const orari = ROUTE_DATA.dateISO.map(d => {
      const f = this.orariGiorno(l, d);
      return `<li><span>${esc(this._giornoTesto(d))}</span><b class="${f && !f.length ? "gf-chiuso" : ""}">${esc(this.testoOrari(f))}</b></li>`;
    }).join("");

    const vicino = Object.entries(GLUTINE.tappe).flatMap(([k, t]) =>
      t.locali.filter(x => x.id === id).map(x => `<li><b>${esc(this._nomeTappa(k))}</b>: ${x.min} min a piedi (${esc(fmtKm(x.m / 1000))}) da ${esc(x.da)}</li>`)).join("");

    const lista = arr => `<ul class="gf-ul">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

    this._apriFoglio(`
      <p class="kicker">${esc(l.cucina)}</p>
      <h2 id="gf-titolo">${esc(l.nome)}</h2>
      <div class="badges"><span class="badge gf-badge ${c.classe}">${esc(c.nome)}</span>${l.etichetta ? `<span class="badge badge-warn">${esc(l.etichetta)}</span>` : ""}</div>
      ${consigliato ? "" : `<p class="notice notice-warn">${icon("alert")} Non è tra i locali consigliati: ha opzioni senza glutine, ma non abbiamo trovato conferme sufficienti per una persona celiaca. Chiedete sempre prima di ordinare.</p>`}

      ${s ? `<div class="gf-dist">${icon("walk")}<span><b>${s.min} min a piedi · ${esc(fmtKm(s.m / 1000))}</b><span class="muted small">da ${esc(s.da)} (${esc(tappa)}), percorso a piedi di Google Maps</span></span></div>` : ""}

      <div class="gf-azioni gf-azioni-top">
        ${contatto}
        ${l.pos ? `<button class="btn btn-ghost" data-gf-mappa="${id}">${icon("map")} Visualizza sulla mappa</button>` : ""}
        ${extLink(this._raggiungi(l), `${icon("walk")} Raggiungi il locale`, "btn btn-ghost")}
      </div>

      <dl class="facts">
        <dt>Indirizzo</dt><dd>${esc(l.indirizzo)}</dd>
        ${l.tel ? `<dt>Telefono</dt><dd><a href="tel:${esc(l.tel.replace(/\s/g, ""))}">${esc(l.tel)}</a></dd>` : ""}
        ${l.sito ? `<dt>Sito</dt><dd>${extLink(l.sito, esc(l.sito.replace(/^https?:\/\/(www\.)?/, "")), "")}</dd>` : ""}
        <dt>Foto</dt><dd>${extLink(mapsLink(l.cerca), "Foto e recensioni su Google Maps", "")}</dd>
      </dl>

      <h3 class="gf-h">${icon("clock")} Orari nei giorni del viaggio</h3>
      <ul class="gf-orari">${orari}</ul>
      ${l.orariNota ? `<p class="muted small">${esc(l.orariNota)}</p>` : ""}

      <p>${esc(l.descrizione)}</p>
      <h3 class="gf-h">Piatti senza glutine</h3>
      ${lista(l.piatti)}

      <h3 class="gf-h">Contaminazione</h3>
      <p>${esc(l.contaminazione)}</p>
      <h3 class="gf-h">Formazione ALIG</h3>
      <p>${esc(l.alig)}</p>

      <h3 class="gf-h">Recensioni di persone celiache</h3>
      ${l.recensioni.length ? `<ul class="gf-rec">${l.recensioni.map(r => `<li><span class="muted small">${esc(r.quando)} · ${esc(r.fonte)}</span>${esc(r.testo)}</li>`).join("")}</ul>`
        : `<p class="muted">${esc(l.recensioniNota || "Nessuna recensione trovata.")}</p>`}

      ${consigliato && l.perche.length ? `<div class="gf-sez gf-sez-ok"><h3>Perché lo consigliamo</h3>${lista(l.perche)}</div>` : ""}
      ${l.daConfermare.length ? `<div class="gf-sez gf-sez-warn"><h3>Informazioni da confermare</h3>${lista(l.daConfermare)}</div>` : ""}

      ${vicino ? `<h3 class="gf-h">Vicino a queste tappe</h3><ul class="gf-ul">${vicino}</ul>` : ""}

      ${this._fraseHtml()}

      <p class="muted small gf-fonti">Fonti: ${l.fonti.map(f => extLink(f.url, esc(f.nome), "")).join(" · ")}.
        Informazioni raccolte il ${esc(GLUTINE.aggiornato)}: nessun locale può dare garanzie assolute, confermate sempre sul posto.</p>
    `);
  },

  apriFrase() {
    this._apriFoglio(`<p class="kicker">Senza glutine</p><h2 id="gf-titolo">Frase per il ristorante</h2>
      <p class="muted">Mostratela al personale o fatela ascoltare. Serve anche per prenotare.</p>
      ${this._fraseHtml()}`);
  },

  _fraseHtml() {
    return `<div class="gf-frase">
      <h3>${icon("speaker")} Da dire al ristorante</h3>
      <p class="gf-fr" lang="fr">${esc(GLUTINE.frase.fr)}</p>
      <p class="muted small">${esc(GLUTINE.frase.it)}</p>
      <div class="gf-azioni">
        <button class="btn btn-small" data-gf-copia>${icon("file")} Copia la frase</button>
        <button class="btn btn-small btn-ghost" data-gf-ascolta>${icon("speaker")} Fai ascoltare</button>
      </div>
    </div>`;
  },

  _nomeTappa(chiave) {
    const [gi, vi] = chiave.split("-").map(Number);
    const g = TRIP.itinerario[gi], v = g && g.voci[vi];
    return v ? `${g.giorno.replace(/ dic$/, "")}, ${v.titolo.replace(/^(Pranzo|Cena): /, "")}` : "";
  },

  async copia(testo) {
    try {
      await navigator.clipboard.writeText(testo);
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = testo;
      t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    toast("Frase copiata");
  },

  // ---------- Mappa ----------
  // Chiamata da MapView quando crea la mappa: aggiunge il pulsante e lo strato
  collegaMappa(map) {
    const box = $("#gf-mappa");
    if (!box || typeof GLUTINE === "undefined") return;
    box.innerHTML = `<div class="gf-mappa-head">
        <button class="btn btn-small btn-ghost gf-toggle" id="gf-toggle" aria-pressed="false"><span class="gf-sigla" aria-hidden="true">SG</span> Senza glutine</button>
        <span class="muted small" id="gf-stato">Mostra i locali senza glutine sulla mappa</span>
      </div>
      <div id="gf-legenda" hidden>
        <div class="legend gf-legend">
          <span><i class="gf-pin gf-a">SG</i>interamente senza glutine</span>
          <span><i class="gf-pin gf-b">SG</i>esperienza con celiaci documentata</span>
          <span><i class="gf-pin gf-c">?</i>opzioni da verificare</span>
        </div>
        <details class="gf-esclusi">
          <summary>Locali controllati ed esclusi</summary>
          <ul class="gf-ul">${GLUTINE.esclusi.map(e => `<li><b>${esc(e.nome)}</b>: ${esc(e.motivo)}</li>`).join("")}</ul>
        </details>
      </div>`;
    $("#gf-toggle").addEventListener("click", () => this._attiva(!this._attivo));
    if (!map) return;

    this._livello = L.layerGroup();
    Object.entries(GLUTINE.locali).forEach(([id, l]) => {
      if (!l.pos) return;
      const c = GLUTINE.categorie[l.cat];
      const ico = L.divIcon({
        className: "",
        html: `<div class="gf-pin ${c.classe}">${l.cat === "C" ? "?" : "SG"}</div>`,
        iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14]
      });
      this._marker[id] = L.marker(l.pos, { icon: ico, title: l.nome, zIndexOffset: l.cat === "C" ? -100 : 100 })
        .bindPopup(`<div class="popup">
          <span class="popup-day gf-pop-${l.cat}">${esc(c.nome)}</span>
          <b>${esc(l.nome)}</b>
          <span class="muted small">${esc(l.cucina)} · ${esc(l.indirizzo)}</span>
          <button class="btn btn-small" data-gf-dettagli="${id}">Dettagli</button>
          <a href="${this._raggiungi(l)}" target="_blank" rel="noopener">Raggiungi il locale</a>
        </div>`, { autoPanPaddingTopLeft: L.point(50, 12) }) // non finisce sotto i pulsanti dello zoom
        .addTo(this._livello);
    });
    if (this._attivo) this._attiva(true);
  },

  _attiva(on) {
    this._attivo = on;
    const b = $("#gf-toggle");
    if (b) {
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("attivo", on);
      $("#gf-legenda").hidden = !on;
      $("#gf-stato").textContent = on ? "Toccate un simbolo per i dettagli" : "Mostra i locali senza glutine sulla mappa";
    }
    const map = MapView.map;
    if (!map || !this._livello) return;
    if (on && !map.hasLayer(this._livello)) this._livello.addTo(map);
    if (!on && map.hasLayer(this._livello)) map.removeLayer(this._livello);
  },

  mostraSullaMappa(id) {
    const l = GLUTINE.locali[id];
    if (!l || !l.pos) return;
    this._chiudiPerNavigare();
    const nuova = !MapView._pronta; // la mappa si crea ora: aspetto la sua prima inquadratura
    App.vai("mappa");
    this._attiva(true);
    if (!MapView.map) return;
    // Dopo l'eventuale inquadratura iniziale della mappa
    const centra = () => {
      const map = MapView.map;
      clearTimeout(MapView._timerVista);
      // Se lo zoom iniziale è ancora in corso, alla fine riporterebbe la vista indietro: aspetto che finisca
      if (map._animatingZoom) { map.once("zoomend", () => setTimeout(centra, 0)); return; }
      map.invalidateSize();
      map.setView(l.pos, 16, { animate: false });
      if (this._marker[id]) this._marker[id].openPopup();
      $(".map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    setTimeout(centra, nuova ? 500 : 140);
  },

  // ---------- Eventi (delegati: i riquadri vengono ridisegnati spesso) ----------
  avvia() {
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-gf-dettagli],[data-gf-mappa],[data-gf-frase],[data-gf-copia],[data-gf-ascolta],[data-gf-chiudi]");
      if (!t) return;
      if (t.dataset.gfDettagli) this.apri(t.dataset.gfDettagli, t.dataset.gfTappa || null);
      else if (t.dataset.gfMappa) this.mostraSullaMappa(t.dataset.gfMappa);
      else if (t.hasAttribute("data-gf-frase")) this.apriFrase();
      else if (t.hasAttribute("data-gf-copia")) this.copia(GLUTINE.frase.fr);
      else if (t.hasAttribute("data-gf-ascolta")) Voce.dici(GLUTINE.frase.fr, "fr");
      else if (t.hasAttribute("data-gf-chiudi")) this.chiudi();
    });
    // "toggle" non risale: lo ascolto in fase di cattura
    document.addEventListener("toggle", e => {
      const d = e.target;
      if (!d.matches || !d.matches("details[data-gf-box]")) return;
      if (d.open) this._aperti.add(d.dataset.gfBox); else this._aperti.delete(d.dataset.gfBox);
    }, true);
    document.addEventListener("keydown", e => { if (e.key === "Escape") this.chiudi(); });
    window.addEventListener("popstate", () => this.chiudi(true));
  }
};

Glutine.avvia();
