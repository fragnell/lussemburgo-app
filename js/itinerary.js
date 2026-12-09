// ============================================================
//  ITINERARIO: giorni, tappe con meteo orario, spunta "fatto",
//  collegamento alla mappa e voci aggiunte a mano
// ============================================================

const Itinerary = {
  render() {
    const box = $("#itinerario");
    const aperti = this._giorniAperti();
    let html = `<div class="section-head"><h2>Itinerario</h2>
      <button class="btn btn-small btn-ghost" data-mappa-giorno="-1">${icon("map")} Mappa</button></div>`;

    TRIP.itinerario.forEach((g, gi) => { html += this._giorno(g, gi, aperti.includes(gi)); });
    html += this._formExtra();
    box.innerHTML = html;
    this._eventi(box);
  },

  // Giorni aperti: se la scheda è già disegnata mantengo le scelte dell'utente,
  // altrimenti apro tutti i giorni dal giorno corrente in poi
  _giorniAperti() {
    const esistenti = $$("#itinerario details.day");
    if (esistenti.length) return esistenti.map((d, i) => (d.open ? i : -1)).filter(i => i >= 0);
    const oggi = new Date().toISOString().slice(0, 10);
    const futuri = ROUTE_DATA.dateISO.map((d, i) => (d >= oggi ? i : -1)).filter(i => i >= 0);
    return futuri.length ? futuri : ROUTE_DATA.dateISO.map((_, i) => i);
  },

  _giorno(g, gi, aperto) {
    const colore = ROUTE_DATA.coloriGiorni[gi];
    const extra = Store.load(Store.KEYS.extra, []).filter(e => e.giorno === gi);
    const ids = g.voci.map((_, vi) => `base-${gi}-${vi}`).concat(extra.map(e => `extra-${e.id}`));
    const fatte = ids.filter(id => Store.isFatta(id)).length;

    // Senza dati orari mostro il riepilogo giornaliero salvato a mano
    let meteo = "";
    if (!Weather.giornaliero(gi)) {
      const r = Weather.ripiego(gi);
      if (r) meteo = `<p class="notice">${icon("cloud")} ${esc(r.max)}° / ${esc(r.min)}° · precipitazioni ${esc(r.prob)}% · ${esc(r.tipo)}${r.nota ? ". " + esc(r.nota) : ""}</p>`;
    }

    return `<details class="day" style="--day:${colore}" ${aperto ? "open" : ""}>
      <summary>
        <span class="day-dot"></span>
        <span class="day-title"><b>${esc(g.giorno)}</b><span>${esc(g.titolo)}</span></span>
        <span class="day-progress" data-progress="${gi}">${fatte}/${ids.length}</span>
      </summary>
      <div class="day-body">
        ${g.intro ? `<p class="day-intro">${esc(g.intro)}</p>` : ""}
        <div class="day-actions">
          <button class="btn btn-small btn-ghost" data-mappa-giorno="${gi}">${icon("map")} Percorso del giorno</button>
        </div>
        ${meteo}
        ${typeof Persone !== "undefined" ? Persone.missioniGiorno(gi) : ""}
        <ol class="timeline">
          ${g.voci.map((v, vi) => this._voce(v, gi, vi)).join("")}
          ${extra.map(e => this._voceExtra(e, gi)).join("")}
        </ol>
      </div>
    </details>`;
  },

  _voce(v, gi, vi) {
    const id = `base-${gi}-${vi}`;
    const fatta = Store.isFatta(id);
    const cfg = (ROUTE_DATA.giorni[gi] || { voci: [] }).voci[vi];
    const sullaMappa = cfg && cfg.punto; // le tappe in Italia non hanno punto, mappa né meteo
    // Icone dei mezzi usati per arrivare a questa tappa
    const mezzi = cfg ? [...new Set((cfg.tratti || []).map(t => t.modo))] : [];
    // Articoli della Guida collegati a questa tappa
    const articoli = typeof Guide !== "undefined" ? Guide.perTappa(gi, vi) : [];
    return `<li class="stop ${fatta ? "done" : ""}" data-stop="${id}">
      <label class="check" aria-label="Segna come fatto">
        <input type="checkbox" data-done="${id}" data-giorno="${gi}" ${fatta ? "checked" : ""}>
        <span class="check-box">${icon("check")}</span>
      </label>
      <div class="stop-body">
        <div class="stop-meta">
          <span class="time">${esc(v.ora)}</span>
          ${cfg && cfg.mezzo ? `<span class="mode">${icon(cfg.mezzo)}</span>` : ""}
          ${mezzi.map(m => `<span class="mode" title="${MODI[m].label}">${icon(MODI[m].icona)}</span>`).join("")}
          ${sullaMappa ? Weather.chipTappa(gi, v.ora) : ""}
        </div>
        ${v.meteo ? `<span class="meteo-tag">${icon("drop")} ${esc(v.meteo)}</span>` : ""}
        <h3>${esc(v.titolo)}</h3>
        ${v.nota ? `<p class="muted nota-voce">${esc(v.nota)}</p>` : ""}
        ${v.seMigliora ? `<p class="meteo-migliora">${icon("sun")} <b>Se il tempo migliora:</b> ${esc(v.seMigliora)}</p>` : ""}
        ${v.scelte ? `<div class="scelte">${v.scelte.map(s => this._scelta(s, gi, vi)).join("")}</div>` : ""}
        <div class="stop-actions">
          ${articoli.map(a => `<a class="btn btn-small btn-read" href="#/guida/${a.id}">${icon("book")} ${esc(a.linkTesto || "Leggi del posto")}</a>`).join("")}
          ${sullaMappa && !v.scelte ? `<button class="btn btn-small btn-ghost" data-mappa-giorno="${gi}" data-mappa-voce="${vi}">${icon("map")} Sulla mappa</button>` : ""}
          ${v.cerca && !v.scelte ? extLink(mapsLink(v.cerca), `${icon("pin")} Google Maps`, "btn btn-small btn-ghost") : ""}
        </div>
        ${typeof Glutine !== "undefined" ? Glutine.box(gi, vi) : ""}
        ${typeof Persone !== "undefined" ? Persone.box(gi, vi) : ""}
      </div>
    </li>`;
  },

  // Una delle proposte di una tappa con più scelte (es. cena in centro o vicino all'hotel)
  _scelta(s, gi, vi) {
    const strada = "https://www.google.com/maps/dir/?api=1&travelmode=" + s.viaggio +
      "&destination=" + encodeURIComponent(s.cerca).replace(/%20/g, "+");
    return `<div class="scelta">
      <span class="scelta-tag">${esc(s.etichetta)}</span>
      <h4>${esc(s.nome)}</h4>
      <p class="muted small">${icon("pin")} ${esc(s.indirizzo)}</p>
      <p class="scelta-testo">${esc(s.testo)}</p>
      <p class="small">${icon("clock")} ${esc(s.orari)}</p>
      <p class="small">${icon(s.viaggio === "driving" ? "car" : "walk")} ${esc(s.come)}</p>
      <div class="stop-actions">
        ${extLink(strada, `${icon("locate")} Indicazioni`, "btn btn-small")}
        <a class="btn btn-small btn-ghost" href="tel:${esc(s.tel.replace(/\s/g, ""))}">${icon("phone")} Prenota ${esc(s.tel)}</a>
        ${s.prenota ? extLink(s.prenota, `${icon("calendar")} Prenota online`, "btn btn-small btn-ghost") : ""}
        <button class="btn btn-small btn-ghost" data-mappa-giorno="${gi}" data-mappa-voce="${vi}"${s.alternativa ? ` data-mappa-alt="1"` : ""}>${icon("map")} Sulla mappa</button>
      </div>
    </div>`;
  },

  _voceExtra(e, gi) {
    const id = `extra-${e.id}`;
    const fatta = Store.isFatta(id);
    return `<li class="stop stop-extra ${fatta ? "done" : ""}" data-stop="${id}">
      <label class="check" aria-label="Segna come fatto">
        <input type="checkbox" data-done="${id}" data-giorno="${gi}" ${fatta ? "checked" : ""}>
        <span class="check-box">${icon("check")}</span>
      </label>
      <div class="stop-body">
        <div class="stop-meta"><span class="time">${esc(e.ora || "—")}</span><span class="badge">aggiunta da te</span>
          ${Weather.chipTappa(gi, e.ora)}</div>
        <h3>${esc(e.titolo)}</h3>
        ${e.nota ? `<p class="muted">${esc(e.nota)}</p>` : ""}
        <div class="stop-actions">
          <button class="btn btn-small btn-danger-ghost" data-del-extra="${esc(e.id)}">${icon("trash")} Elimina</button>
        </div>
      </div>
    </li>`;
  },

  _formExtra() {
    return `<details class="card add-box">
      <summary><b>+ Aggiungi una voce</b> <span class="muted small">(resta solo su questo telefono)</span></summary>
      <form class="form" id="form-extra">
        <select name="giorno" aria-label="Giorno">
          ${TRIP.itinerario.map((g, i) => `<option value="${i}">${esc(g.giorno)}</option>`).join("")}
        </select>
        <input name="ora" placeholder="Ora (es. 15:30)" aria-label="Ora">
        <input name="titolo" placeholder="Cosa si fa" required aria-label="Cosa si fa">
        <input name="nota" placeholder="Note (facoltativo)" aria-label="Note">
        <button class="btn" type="submit">Aggiungi</button>
      </form>
    </details>`;
  },

  _eventi(box) {
    // Spunta "fatto": aggiorno solo la riga e il contatore, senza ridisegnare tutto
    $$("input[data-done]", box).forEach(cb => cb.addEventListener("change", () => {
      Store.setFatta(cb.dataset.done, cb.checked);
      cb.closest(".stop").classList.toggle("done", cb.checked);
      const gi = Number(cb.dataset.giorno);
      const tutte = $$(`input[data-giorno="${gi}"]`, box);
      $(`[data-progress="${gi}"]`, box).textContent = `${tutte.filter(x => x.checked).length}/${tutte.length}`;
      document.dispatchEvent(new CustomEvent("tappe:aggiornate"));
    }));

    // Apertura della mappa su un giorno (e una tappa)
    $$("[data-mappa-giorno]", box).forEach(b => b.addEventListener("click", () => {
      const voce = b.dataset.mappaVoce != null ? Number(b.dataset.mappaVoce) : null;
      App.vai("mappa");
      MapView.mostra(Number(b.dataset.mappaGiorno), voce, b.dataset.mappaAlt === "1");
    }));

    $$("[data-del-extra]", box).forEach(b => b.addEventListener("click", () => {
      if (!confirm("Eliminare questa voce?")) return;
      Store.save(Store.KEYS.extra, Store.load(Store.KEYS.extra, []).filter(e => e.id !== b.dataset.delExtra));
      this.render();
    }));

    $("#form-extra", box).addEventListener("submit", ev => {
      ev.preventDefault();
      const f = new FormData(ev.target);
      const titolo = String(f.get("titolo") || "").trim();
      if (!titolo) return;
      const lista = Store.load(Store.KEYS.extra, []);
      lista.push({
        id: Date.now().toString(36),
        giorno: Number(f.get("giorno")),
        ora: String(f.get("ora") || "").trim(),
        titolo,
        nota: String(f.get("nota") || "").trim()
      });
      Store.save(Store.KEYS.extra, lista);
      this.render();
      toast("Voce aggiunta");
    });
  }
};
