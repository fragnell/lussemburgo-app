// ============================================================
//  PERSONE: "chi sono" su questo telefono, saluto nell'intestazione,
//  consigli su misura nelle tappe, missioni personali con distintivi,
//  scheda del profilo e strato "Per voi" sulla mappa.
//  Dati in js/persone-data.js. Profilo e missioni restano sul telefono.
// ============================================================

const Persone = {
  _sheet: null,
  _livello: null,   // layer group Leaflet dei luoghi extra
  _marker: {},
  _attivo: false,
  _aperti: new Set(), // riquadri "consigli" aperti dall'utente

  // ---------- Profilo scelto ----------
  id() {
    const p = Store.load(Store.KEYS.profilo, null);
    return p && PERSONE.profili[p.id] ? p.id : null;
  },

  profilo(id = this.id()) {
    return id && PERSONE.profili[id] ? { id, ...PERSONE.profili[id] } : null;
  },

  scegli(id) {
    if (!PERSONE.profili[id]) return;
    Store.save(Store.KEYS.profilo, { id, quando: Date.now() });
    this.chiudi();
    this.aggiornaTutto();
    toast(`Ciao ${PERSONE.profili[id].nome}! L'app ora è su misura per te`);
  },

  // Ridisegna le parti che dipendono dal profilo
  aggiornaTutto() {
    this.intestazione();
    if (typeof Itinerary !== "undefined" && $("#itinerario").innerHTML) Itinerary.render();
    this._aggiornaLegenda();
    this._evidenzia();
  },

  avatar(id, cls = "") {
    const p = PERSONE.profili[id];
    return `<span class="pp-avatar ${cls}" style="--pp:${p.colore}" aria-hidden="true">${esc(p.sigla)}</span>`; // due lettere: Angelo e Antonella iniziano entrambi per A
  },

  // ---------- Intestazione ----------
  intestazione() {
    let el = $("#pp-hero");
    if (!el) {
      el = document.createElement("button");
      el.id = "pp-hero";
      el.className = "pp-hero";
      el.addEventListener("click", () => (this.id() ? this.apriProfilo() : this.apriScelta()));
      $(".hero").appendChild(el);
    }
    const p = this.profilo();
    if (!p) {
      el.innerHTML = `<span class="pp-avatar pp-avatar-vuoto" aria-hidden="true">?</span>
        <span class="pp-hero-testo"><b>Chi sei?</b><span>Tocca per scegliere il tuo profilo</span></span>`;
      return;
    }
    const { fatte, totale } = this._conteggio(p.id);
    el.innerHTML = `${this.avatar(p.id)}
      <span class="pp-hero-testo"><b>Ciao, ${esc(p.nome)}!</b><span>${esc(p.soprannome)} · missioni ${fatte}/${totale}</span></span>`;
  },

  // Al primo avvio propone la scelta del profilo (una sola volta)
  primoAvvio() {
    if (this.id() || Store.load(Store.KEYS.profiloSaltato, false)) return;
    setTimeout(() => this.apriScelta(true), 700);
  },

  // ---------- Missioni ----------
  _fatte() { return Store.load(Store.KEYS.missioni, {}); },

  segna(mid, on) {
    const d = this._fatte();
    if (on) d[mid] = Date.now(); else delete d[mid];
    Store.save(Store.KEYS.missioni, d);
  },

  _conteggio(id) {
    const lista = PERSONE.missioni[id] || [];
    const d = this._fatte();
    return { fatte: lista.filter(m => d[m.id]).length, totale: lista.length };
  },

  // Distintivi: si sbloccano con le missioni completate
  distintivi(id) {
    const p = PERSONE.profili[id];
    const { fatte, totale } = this._conteggio(id);
    return [
      { nome: "Si parte!", testo: "Prima missione completata", ok: fatte >= 1 },
      { nome: "A metà strada", testo: `Almeno ${Math.ceil(totale / 2)} missioni`, ok: fatte >= Math.ceil(totale / 2) },
      { nome: p.titoloFinale, testo: "Tutte le missioni completate", ok: totale > 0 && fatte === totale }
    ];
  },

  _rigaMissione(m) {
    const fatta = !!this._fatte()[m.id];
    return `<li class="pp-mis ${fatta ? "fatta" : ""}">
      <label class="pp-mis-check">
        <span class="check"><input type="checkbox" data-pp-missione="${m.id}" ${fatta ? "checked" : ""}>
        <span class="check-box">${icon("check")}</span></span>
        <span class="pp-mis-testo">${esc(m.testo)}</span>
      </label>
      ${m.luogo ? `<button class="btn btn-small btn-ghost pp-mis-mappa" data-pp-mappa="${m.luogo}" aria-label="Sulla mappa">${icon("map")}</button>` : ""}
    </li>`;
  },

  // Riquadro "Le tue missioni di oggi" in cima a ogni giorno dell'itinerario
  missioniGiorno(gi) {
    const p = this.profilo();
    if (!p) return "";
    const lista = (PERSONE.missioni[p.id] || []).filter(m => m.giorno === gi);
    if (!lista.length) return "";
    const d = this._fatte();
    const fatte = lista.filter(m => d[m.id]).length;
    return `<div class="pp-missioni" style="--pp:${p.colore}">
      <div class="pp-missioni-head">${icon("trophy")}<b>Missioni di ${esc(p.nome)}</b>
        <span class="pp-conta" data-pp-conta="${gi}">${fatte}/${lista.length}</span></div>
      <ul class="pp-mis-lista">${lista.map(m => this._rigaMissione(m)).join("")}</ul>
    </div>`;
  },

  // ---------- Consigli nelle tappe ----------
  box(gi, vi) {
    const chiave = `${gi}-${vi}`;
    const c = PERSONE.consigli[chiave];
    if (!c) return "";
    const mio = this.id();
    const ids = Object.keys(PERSONE.profili).filter(id => c[id]);
    if (!ids.length) return "";
    const altri = ids.filter(id => id !== mio);

    const riga = (id, grande) => {
      const p = PERSONE.profili[id];
      const s = c[id];
      return `<div class="pp-consiglio ${grande ? "pp-mio" : ""}" style="--pp:${p.colore}">
        ${this.avatar(id)}
        <div><b>${grande ? "Per te" : esc(p.nome)}</b> <span>${esc(s.t)}</span>
          ${s.luogo ? `<button class="pp-link" data-pp-mappa="${s.luogo}">${icon("map")} Sulla mappa</button>` : ""}</div>
      </div>`;
    };

    const mioHtml = mio && c[mio] ? riga(mio, true) : "";
    if (!altri.length) return mioHtml ? `<div class="pp-box">${mioHtml}</div>` : "";
    const aperto = this._aperti.has(chiave);
    const titolo = mio ? (mioHtml ? "E per gli altri" : "Consigli per gli altri") : "Consigli per il gruppo";
    return `<div class="pp-box">
      ${mioHtml}
      <details class="pp-altri" data-pp-box="${chiave}" ${aperto ? "open" : ""}>
        <summary><span class="pp-facce">${altri.map(id => this.avatar(id, "pp-mini")).join("")}</span>${titolo}</summary>
        ${altri.map(id => riga(id, false)).join("")}
      </details>
    </div>`;
  },

  // ---------- Scheda a comparsa (scelta e profilo) ----------
  _foglio() {
    if (this._sheet) return this._sheet;
    const el = document.createElement("div");
    el.className = "gf-sheet pp-sheet";
    el.hidden = true;
    el.innerHTML = `<div class="gf-velo" data-pp-chiudi></div>
      <div class="gf-pannello" role="dialog" aria-modal="true" aria-label="Profilo">
        <div class="gf-barra"><button class="gf-x" data-pp-chiudi aria-label="Chiudi">${icon("back")}</button></div>
        <div class="gf-contenuto"></div>
      </div>`;
    document.body.appendChild(el);
    this._sheet = el;
    return el;
  },

  _apri(html) {
    const el = this._foglio();
    $(".gf-contenuto", el).innerHTML = html;
    const giaAperto = !el.hidden;
    el.hidden = false;
    document.documentElement.classList.add("gf-aperta");
    $(".gf-pannello", el).scrollTop = 0;
    if (!giaAperto) history.pushState({ pp: true }, "", location.href); // Indietro chiude la scheda
    $(".gf-x", el).focus({ preventScroll: true });
  },

  chiudi(daNavigazione = false) {
    if (!this._sheet || this._sheet.hidden) return;
    this._sheet.hidden = true;
    document.documentElement.classList.remove("gf-aperta");
    if (!daNavigazione && history.state && history.state.pp) history.back();
  },

  _chiudiPerNavigare() {
    if (!this._sheet || this._sheet.hidden) return;
    this._sheet.hidden = true;
    document.documentElement.classList.remove("gf-aperta");
    if (history.state && history.state.pp) history.replaceState(null, "", location.href);
  },

  apriScelta(primaVolta = false) {
    const mio = this.id();
    this._apri(`<p class="kicker">${primaVolta ? "Benvenuti!" : "Profilo"}</p>
      <h2>Chi sei?</h2>
      <p>Scegli il tuo nome: l'app ti saluterà, ti darà consigli su misura in ogni tappa e qualche missione da completare. La scelta resta solo su questo telefono e si può cambiare quando vuoi.</p>
      <div class="pp-scelta">
        ${Object.entries(PERSONE.profili).map(([id, p]) => `
          <button class="pp-scelta-btn ${id === mio ? "attivo" : ""}" data-pp-scegli="${id}" style="--pp:${p.colore}">
            ${this.avatar(id, "pp-grande")}
            <b>${esc(p.nome)}</b><span>${esc(p.soprannome)}</span>
          </button>`).join("")}
      </div>
      ${mio ? "" : `<button class="btn btn-ghost pp-salta" data-pp-salta>Solo per curiosare, scelgo dopo</button>`}`);
  },

  apriProfilo(id = this.id()) {
    const p = this.profilo(id);
    if (!p) { this.apriScelta(); return; }
    const { fatte, totale } = this._conteggio(p.id);
    const giorni = TRIP.itinerario.map((g, gi) => {
      const lista = (PERSONE.missioni[p.id] || []).filter(m => m.giorno === gi);
      return lista.length ? `<h3 class="pp-h">${esc(g.giorno)}</h3><ul class="pp-mis-lista">${lista.map(m => this._rigaMissione(m)).join("")}</ul>` : "";
    }).join("");
    const miei = Object.entries(PERSONE.luoghi).filter(([, l]) => l.per.includes(p.id));
    this._apri(`<div class="pp-testa" style="--pp:${p.colore}">
        ${this.avatar(p.id, "pp-grande")}
        <div><p class="kicker">Il profilo di</p><h2>${esc(p.nome)}</h2><p class="pp-sopr">${esc(p.soprannome)}</p></div>
      </div>
      <p class="pp-battuta">${esc(p.battuta)}</p>
      <div class="pp-chips">${p.interessi.map(i => `<span class="pp-chip" style="--pp:${p.colore}">${esc(i)}</span>`).join("")}</div>

      <h3 class="pp-h">${icon("trophy")} Distintivi</h3>
      <div class="pp-distintivi">${this.distintivi(p.id).map(d => `
        <div class="pp-dist ${d.ok ? "ok" : ""}" style="--pp:${p.colore}">
          <span class="pp-medaglia">${icon(d.ok ? "trophy" : "star")}</span>
          <b>${esc(d.nome)}</b><span>${esc(d.ok ? "Conquistato!" : d.testo)}</span>
        </div>`).join("")}</div>

      <h3 class="pp-h">${icon("check")} Missioni <span class="pp-conta" data-pp-conta-tot>${fatte}/${totale}</span></h3>
      <div class="pp-profilo-missioni">${giorni}</div>

      ${miei.length ? `<h3 class="pp-h">${icon("pin")} I tuoi posti sulla mappa</h3>
        <ul class="pp-posti">${miei.map(([lid, l]) => `<li>
          <span class="pp-tipo" style="--t:${PERSONE.tipi[l.tipo].colore}">${icon(PERSONE.tipi[l.tipo].icona)}</span>
          <span><b>${esc(l.nome)}</b><span class="muted small">${esc(l.orari)}</span></span>
          <button class="btn btn-small btn-ghost" data-pp-mappa="${lid}" aria-label="Sulla mappa">${icon("map")}</button>
        </li>`).join("")}</ul>` : ""}

      <div class="pp-piede">
        <button class="btn btn-small" data-pp-cambia>${icon("users")} Cambia persona</button>
        <span class="muted small">Profilo e missioni restano su questo telefono</span>
      </div>`);
  },

  // Dopo una spunta aggiorna contatori, intestazione e distintivi senza ridisegnare tutto
  _dopoSpunta(cb) {
    cb.closest(".pp-mis").classList.toggle("fatta", cb.checked);
    // stessa missione presente sia nell'itinerario sia nella scheda: allineo le caselle
    $$(`input[data-pp-missione="${cb.dataset.ppMissione}"]`).forEach(x => {
      x.checked = cb.checked;
      x.closest(".pp-mis").classList.toggle("fatta", cb.checked);
    });
    const p = this.profilo();
    if (!p) return;
    TRIP.itinerario.forEach((_, gi) => {
      const el = $(`[data-pp-conta="${gi}"]`);
      if (!el) return;
      const lista = PERSONE.missioni[p.id].filter(m => m.giorno === gi);
      el.textContent = `${lista.filter(m => this._fatte()[m.id]).length}/${lista.length}`;
    });
    const { fatte, totale } = this._conteggio(p.id);
    const tot = $("[data-pp-conta-tot]");
    if (tot) tot.textContent = `${fatte}/${totale}`;
    this.intestazione();
    if (cb.checked) {
      const nuovo = this.distintivi(p.id).filter(d => d.ok).pop();
      toast(fatte === totale ? `Tutte le missioni! Distintivo: ${nuovo.nome}` : `Missione completata! ${fatte}/${totale}`);
    }
    // aggiorna i distintivi se la scheda del profilo è aperta
    if (this._sheet && !this._sheet.hidden && $(".pp-distintivi", this._sheet)) {
      const scroll = $(".gf-pannello", this._sheet).scrollTop;
      this.apriProfilo();
      $(".gf-pannello", this._sheet).scrollTop = scroll;
    }
  },

  // ---------- Mappa: strato "Per voi" ----------
  collegaMappa(map) {
    const box = $("#pp-mappa");
    if (!box) return;
    box.innerHTML = `<div class="gf-mappa-head">
        <button class="btn btn-small btn-ghost pp-toggle" id="pp-toggle" aria-pressed="false">${icon("users")} Per voi</button>
        <span class="muted small" id="pp-stato">Mostra i posti scelti per gli interessi di ognuno</span>
      </div>
      <div id="pp-legenda" hidden></div>`;
    $("#pp-toggle").addEventListener("click", () => this._attiva(!this._attivo));
    this._aggiornaLegenda();
    if (!map) return;

    this._livello = L.layerGroup();
    Object.entries(PERSONE.luoghi).forEach(([id, l]) => {
      const t = PERSONE.tipi[l.tipo];
      const ico = L.divIcon({
        className: "",
        html: `<div class="pp-pin" data-pp-pin="${id}" style="--t:${t.colore}">${icon(t.icona)}</div>`,
        iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -15]
      });
      this._marker[id] = L.marker(l.pos, { icon: ico, title: l.nome })
        .bindPopup(() => this._popup(id), { autoPanPaddingTopLeft: L.point(50, 12), maxWidth: 270 })
        .addTo(this._livello);
    });
    if (this._attivo) this._attiva(true);
    this._evidenzia();
  },

  _popup(id) {
    const l = PERSONE.luoghi[id];
    const t = PERSONE.tipi[l.tipo];
    return `<div class="popup pp-popup">
      <span class="popup-day" style="color:${t.colore}">${esc(t.nome)}</span>
      <b>${esc(l.nome)}</b>
      <span class="pp-per">${l.per.map(p => this.avatar(p, "pp-mini")).join("")} per ${esc(l.per.map(p => PERSONE.profili[p].nome).join(", "))}</span>
      <span class="small">${icon("clock")} ${esc(l.orari)}</span>
      <span class="muted small">${esc(l.nota)}</span>
      <span class="muted small">${esc(l.indirizzo)} · fonte: ${esc(l.fonte)}</span>
      <a href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${encodeURIComponent(l.cerca).replace(/%20/g, "+")}" target="_blank" rel="noopener">Come arrivarci</a>
      ${l.sito ? `<a href="${esc(l.sito)}" target="_blank" rel="noopener">Sito</a>` : ""}
    </div>`;
  },

  _aggiornaLegenda() {
    const el = $("#pp-legenda");
    if (!el) return;
    const mio = this.profilo();
    el.innerHTML = `<div class="legend pp-legend">
        ${Object.values(PERSONE.tipi).map(t => `<span><i class="pp-pin pp-pin-mini" style="--t:${t.colore}">${icon(t.icona)}</i>${esc(t.nome)}</span>`).join("")}
      </div>
      <p class="muted small">${mio ? `I posti per ${esc(mio.nome)} sono in evidenza; gli altri restano più chiari.` : "Scegli chi sei (in alto) per mettere in evidenza i tuoi posti."}
        Orari verificati: ${esc(PERSONE.aggiornato)}.</p>`;
  },

  // Mette in risalto i posti del profilo scelto
  _evidenzia() {
    const mio = this.id();
    Object.entries(this._marker).forEach(([id, m]) => {
      const el = m.getElement && m.getElement();
      const pin = el && $(".pp-pin", el);
      if (!pin) return;
      const mioPosto = !mio || PERSONE.luoghi[id].per.includes(mio);
      pin.classList.toggle("pp-spento", !mioPosto);
      m.setZIndexOffset(mioPosto ? 200 : -50);
    });
  },

  _attiva(on) {
    this._attivo = on;
    const b = $("#pp-toggle");
    if (b) {
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("attivo", on);
      $("#pp-legenda").hidden = !on;
      $("#pp-stato").textContent = on ? "Toccate un simbolo per i dettagli" : "Mostra i posti scelti per gli interessi di ognuno";
    }
    const map = MapView.map;
    if (!map || !this._livello) return;
    if (on && !map.hasLayer(this._livello)) this._livello.addTo(map);
    if (!on && map.hasLayer(this._livello)) map.removeLayer(this._livello);
    if (on) this._evidenzia(); // gli elementi dei marker esistono solo dopo l'aggiunta alla mappa
  },

  mostraSullaMappa(id) {
    const l = PERSONE.luoghi[id];
    if (!l) return;
    this._chiudiPerNavigare();
    if (typeof Glutine !== "undefined") Glutine._chiudiPerNavigare();
    const nuova = !MapView._pronta;
    App.vai("mappa");
    this._attiva(true);
    if (!MapView.map) return;
    const centra = () => {
      const map = MapView.map;
      clearTimeout(MapView._timerVista);
      if (map._animatingZoom) { map.once("zoomend", () => setTimeout(centra, 0)); return; }
      map.invalidateSize();
      map.setView(l.pos, 16, { animate: false });
      if (this._marker[id]) this._marker[id].openPopup();
      $(".map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    setTimeout(centra, nuova ? 500 : 140);
  },

  // ---------- Eventi (delegati: itinerario e schede vengono ridisegnati spesso) ----------
  avvia() {
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-pp-scegli],[data-pp-salta],[data-pp-cambia],[data-pp-mappa],[data-pp-chiudi]");
      if (!t) return;
      if (t.dataset.ppScegli) this.scegli(t.dataset.ppScegli);
      else if (t.hasAttribute("data-pp-salta")) { Store.save(Store.KEYS.profiloSaltato, true); this.chiudi(); }
      else if (t.hasAttribute("data-pp-cambia")) this.apriScelta();
      else if (t.dataset.ppMappa) this.mostraSullaMappa(t.dataset.ppMappa);
      else if (t.hasAttribute("data-pp-chiudi")) this.chiudi();
    });
    document.addEventListener("change", e => {
      const cb = e.target;
      if (!cb.matches || !cb.matches("input[data-pp-missione]")) return;
      this.segna(cb.dataset.ppMissione, cb.checked);
      this._dopoSpunta(cb);
    });
    // "toggle" non risale: lo ascolto in fase di cattura
    document.addEventListener("toggle", e => {
      const d = e.target;
      if (!d.matches || !d.matches("details[data-pp-box]")) return;
      if (d.open) this._aperti.add(d.dataset.ppBox); else this._aperti.delete(d.dataset.ppBox);
    }, true);
    document.addEventListener("keydown", e => { if (e.key === "Escape") this.chiudi(); });
    window.addEventListener("popstate", () => this.chiudi(true));
  }
};

Persone.avvia();
