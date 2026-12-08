// ============================================================
//  LUOGHI: dove mangiare (colazione, pranzo, cena) con filtri
//  per fascia di prezzo e senza glutine, poi gli altri luoghi.
//  Dati in js/mangiare-data.js
// ============================================================

const Places = {
  pasto: null,       // "colazione" | "pranzo" | "sfizi" | "cena" (all'avvio: in base all'ora)
  fascia: "tutte",   // "tutte" | 1 | 2 | 3
  soloSG: false,     // solo locali della scheda Senza glutine

  render() {
    if (!this.pasto) {
      const h = new Date().getHours();
      this.pasto = h < 11 ? "colazione" : h < 15 ? "pranzo" : h < 18 ? "sfizi" : "cena";
    }
    $("#luoghi").innerHTML = `<div class="section-head"><h2>Dove mangiare</h2></div>
      <p class="notice">${icon("food")} I locali migliori per i giorni del viaggio, ordinati per valutazione su Google Maps. La sera prenotate per ${ROUTE_DATA.persone} persone.</p>
      <div class="seg mg-pasti" role="group" aria-label="Pasto">
        ${MANGIARE.pasti.map(p => `<button class="seg-btn${p.id === this.pasto ? " on" : ""}" data-mg-pasto="${p.id}" aria-pressed="${p.id === this.pasto}">${esc(p.nome)}</button>`).join("")}
      </div>
      <div class="chips mg-filtri" role="group" aria-label="Fascia di prezzo">
        <button class="chip" data-mg-fascia="tutte">Tutti i prezzi</button>
        ${Object.entries(MANGIARE.fasce).map(([k, f]) => `<button class="chip" data-mg-fascia="${k}">${f.simbolo} <span class="mg-limite">${esc(f.limite)}</span></button>`).join("")}
        <button class="chip mg-chip-sg" data-mg-sg="1">Senza glutine</button>
      </div>
      <div id="mg-lista"></div>
      <h2>Altri luoghi</h2>
      ${TRIP.luoghi.map(l => this._luogo(l)).join("")}`;

    if (!this._legato) $("#luoghi").addEventListener("click", e => {
      const b = e.target.closest("[data-mg-pasto],[data-mg-fascia],[data-mg-sg]");
      if (!b) return;
      if (b.dataset.mgPasto) this.pasto = b.dataset.mgPasto;
      else if (b.dataset.mgFascia) this.fascia = b.dataset.mgFascia === "tutte" ? "tutte" : Number(b.dataset.mgFascia);
      else this.soloSG = !this.soloSG;
      this._aggiorna();
    });
    this._legato = true;
    this._aggiorna();
  },

  _aggiorna() {
    $$("#luoghi [data-mg-pasto]").forEach(b => {
      const on = b.dataset.mgPasto === this.pasto;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
    $$("#luoghi [data-mg-fascia]").forEach(b => {
      const v = b.dataset.mgFascia === "tutte" ? "tutte" : Number(b.dataset.mgFascia);
      b.classList.toggle("active", v === this.fascia);
    });
    $("#luoghi [data-mg-sg]").classList.toggle("active", this.soloSG);
    $("#mg-lista").innerHTML = this._lista();
  },

  // Locale completo: per quelli senza glutine i dati base vengono dalla scheda GLUTINE
  _locale(r) {
    if (!r.gf) return r;
    const g = GLUTINE.locali[r.gf];
    const orari = {};
    (r.giorni || MANGIARE.giorni.map(([d]) => d)).forEach(d => {
      if (!(d in g.orari)) return;
      const f = g.orari[d];
      orari[d] = f.length ? f.map(([a, b]) => `${a.replace(/^0/, "")}–${b.replace(/^0/, "")}`).join(", ") : "chiuso";
    });
    return {
      nome: g.nome, ind: g.indirizzo.replace(/, Lussemburgo$/, ""), tel: g.tel, cerca: g.cerca, orari,
      cat: g.cat, ...r
    };
  },

  _lista() {
    const scelti = MANGIARE.locali.map(r => this._locale(r)).filter(r =>
      r.pasti.includes(this.pasto) &&
      (this.fascia === "tutte" || r.fascia === this.fascia) &&
      (!this.soloSG || r.gf));
    if (!scelti.length) return `<p class="muted mg-vuoto">Nessun locale con questi filtri: prova un'altra fascia di prezzo.</p>`;
    return MANGIARE.zone.map(z => {
      const qui = scelti.filter(r => r.zona === z.id).sort((a, b) => (b.voto ?? 9) - (a.voto ?? 9) || (b.recensioni || 0) - (a.recensioni || 0));
      if (!qui.length) return "";
      return `<h3 class="mg-zona">${icon("pin")} ${esc(z.nome)}</h3>${qui.map(r => this._ristorante(r)).join("")}`;
    }).join("");
  },

  _ristorante(r) {
    const f = MANGIARE.fasce[r.fascia];
    const prezzo = f
      ? `<span class="badge mg-fascia" title="${esc(f.nome)}">${f.simbolo} · ${esc(r.prezzo)} a persona</span>`
      : `<span class="badge">${esc(r.prezzoNota || "Prezzo non indicato su Google")}</span>`;
    const sg = r.gf
      ? `<button class="badge gf-badge ${GLUTINE.categorie[r.cat].classe} mg-sg" data-gf-dettagli="${r.gf}" title="Apri la scheda senza glutine">Senza glutine · ${esc(GLUTINE.categorie[r.cat].breve)}</button>`
      : "";
    const giorni = MANGIARE.giorni.filter(([d]) => r.orari && r.orari[d]);
    const strada = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(r.cerca).replace(/%20/g, "+");
    const azione = this.pasto === "colazione" ? "Chiama" : "Prenota";
    return `<article class="card place mg">
      <div class="place-head">
        <div><div class="mg-badge">${prezzo}${sg}</div><h3>${esc(r.nome)}</h3></div>
        ${r.voto ? `<span class="rating" title="Valutazione ${r.voto}/5 su ${r.recensioni} recensioni">★ ${r.voto.toFixed(1).replace(".", ",")}<small class="mg-rec">${String(r.recensioni).replace(/\B(?=(\d{3})+$)/g, ".")} recensioni</small></span>` : ""}
      </div>
      <p class="muted small">${esc(r.tipo)} · ${esc(r.ind)}</p>
      <p class="small">${esc(r.testo)}</p>
      ${r.avviso ? `<p class="mg-avviso">${icon("alert")} ${esc(r.avviso)}</p>` : ""}
      ${r.tappa ? `<p class="mg-tappa">${icon("calendar")} Nel vostro itinerario: ${esc(r.tappa)}</p>` : ""}
      ${giorni.length ? `<dl class="facts mg-orari"><dt>${icon("clock")}<span class="sr">Orari</span></dt><dd>${giorni.map(([d, n]) => `<span><b>${n}</b> ${esc(r.orari[d])}</span>`).join("")}</dd></dl>` : ""}
      <div class="stop-actions">
        ${extLink(strada, `${icon("locate")} Indicazioni`, "btn btn-small")}
        ${r.tel && this.pasto !== "sfizi" ? `<a class="btn btn-small btn-ghost" href="tel:${esc(r.tel.replace(/\s/g, ""))}" title="${azione} ${esc(r.tel)}">${icon("phone")} ${azione}</a>` : ""}
        ${r.prenota ? extLink(r.prenota, `${icon("calendar")} Online`, "btn btn-small btn-ghost") : ""}
        ${extLink(mapsLink(r.cerca), `${icon("pin")} Maps`, "btn btn-small btn-ghost")}
      </div>
    </article>`;
  },

  _luogo(l) {
    return `<article class="card place">
      <span class="badge">${esc(l.tipo)}</span>
      <h3>${val(l.nome)}</h3>
      ${l.note ? `<p class="muted small">${esc(l.note)}</p>` : ""}
      ${l.cerca ? extLink(mapsLink(l.cerca), `${icon("pin")} Google Maps`, "btn btn-small btn-ghost") : ""}
    </article>`;
  }
};
