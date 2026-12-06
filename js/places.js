// ============================================================
//  LUOGHI: ristoranti per giorno e zona (con filtro),
//  link Google Maps e pulsante "Prenota" se c'è il telefono
// ============================================================

const Places = {
  filtro: "tutti",

  render() {
    const giorni = [...new Set(TRIP.ristoranti.map(r => r.giorno))];
    let html = `<div class="section-head"><h2>Dove mangiare</h2></div>
      <p class="notice">${icon("food")} Scelti per zona e giorno. Prenotate per ${ROUTE_DATA.persone} persone, soprattutto la sera e a Vianden il sabato. Valutazioni da Google Maps.</p>
      <div class="chips" id="places-filter" role="group" aria-label="Filtra per giorno">
        <button class="chip ${this.filtro === "tutti" ? "active" : ""}" data-filtro="tutti">Tutti</button>
        ${giorni.map(g => `<button class="chip ${this.filtro === g ? "active" : ""}" data-filtro="${esc(g)}" style="--day:${this._colore(g)}">${esc(g)}</button>`).join("")}
      </div>
      <div id="places-list">${this._lista(giorni)}</div>
      <h2>Altri luoghi</h2>
      ${TRIP.luoghi.map(l => this._luogo(l)).join("")}`;
    $("#luoghi").innerHTML = html;

    $$("#places-filter .chip").forEach(c => c.addEventListener("click", () => {
      this.filtro = c.dataset.filtro;
      $$("#places-filter .chip").forEach(x => x.classList.toggle("active", x === c));
      $("#places-list").innerHTML = this._lista(giorni);
    }));
  },

  // Colore del giorno ("Gio 10" → stesso colore della mappa)
  _colore(etichetta) {
    const i = TRIP.itinerario.findIndex(g => g.giorno.slice(0, 3) === etichetta.slice(0, 3));
    return ROUTE_DATA.coloriGiorni[i] || "var(--accent)";
  },

  // Ristoranti raggruppati per giorno e poi per zona
  _lista(giorni) {
    const scelti = this.filtro === "tutti" ? giorni : [this.filtro];
    return scelti.map(g => {
      const delGiorno = TRIP.ristoranti.filter(r => r.giorno === g);
      return `<h3 class="legs-day" style="--day:${this._colore(g)}"><span class="day-dot"></span>${esc(g)} dicembre</h3>
        ${delGiorno.map(r => this._ristorante(r)).join("")}`;
    }).join("");
  },

  _ristorante(r) {
    const stelle = r.voto ? `<span class="rating" title="Valutazione ${r.voto}/5">★ ${String(r.voto).replace(".", ",")}</span>` : "";
    return `<article class="card place">
      <div class="place-head">
        <div><span class="badge">${esc(r.zona)}</span><h3>${esc(r.nome)}</h3></div>
        ${stelle}
      </div>
      <p class="muted small">${esc(r.tipo)}</p>
      <dl class="facts"><dt>${icon("clock")}<span class="sr">Orari</span></dt><dd>${esc(r.orari)}</dd></dl>
      ${r.nota ? `<p class="small">${esc(r.nota)}</p>` : ""}
      <div class="stop-actions">
        ${r.cerca ? extLink(mapsLink(r.cerca), `${icon("pin")} Google Maps`, "btn btn-small btn-ghost") : ""}
        ${r.telefono ? `<a class="btn btn-small" href="tel:${esc(r.telefono.replace(/\s/g, ""))}">${icon("phone")} Prenota ${esc(r.telefono)}</a>` : ""}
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
