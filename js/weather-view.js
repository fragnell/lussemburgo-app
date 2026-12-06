// ============================================================
//  METEO: disegno della scheda "Meteo"
//  (i dati arrivano da js/weather.js)
// ============================================================

const WeatherView = {
  render() {
    const box = $("#meteo");
    const s = Weather.stato;
    let html = `<div class="section-head"><h2>Meteo a Lussemburgo</h2>
      <button class="btn btn-small" id="meteo-aggiorna" ${s.caricamento ? "disabled" : ""}>
        ${icon("refresh", s.caricamento ? "spin" : "")} ${s.caricamento ? "Aggiorno…" : "Aggiorna"}
      </button></div>`;
    html += this._fonte(s);

    TRIP.itinerario.forEach((g, i) => {
      const d = Weather.giornaliero(i);
      const r = Weather.ripiego(i);
      html += d ? this._cardOraria(g, i, d, r) : this._cardRipiego(g, i, r);
    });

    html += `<div class="card card-flat">
      <p class="muted small">Le tappe dell'itinerario mostrano il meteo dell'ora corrispondente (es. cena alle 19:30 → previsione delle 19:00).</p>
      ${extLink(TRIP.meteo.link, `${icon("wind")} Mappa del vento su Windy`, "btn btn-ghost")}
    </div>
    <p class="attrib">Dati meteo: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0)</p>`;

    box.innerHTML = html;
    $("#meteo-aggiorna").addEventListener("click", () => Weather.aggiorna(true));
  },

  // Riga che spiega da dove arrivano i dati e quando sono stati aggiornati
  _fonte(s) {
    if (s.fonte === "fallback") {
      return `<p class="notice notice-warn">${icon("alert")} Previsione online non disponibile${s.errore ? ` (${esc(s.errore)})` : ""}.
        Mostro i valori salvati a mano il ${esc(TRIP.meteo.aggiornato)}.</p>`;
    }
    const quando = s.aggiornato.toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const avviso = s.errore ? ` Ultimo aggiornamento non riuscito (${esc(s.errore)}): dati dalla memoria.` : "";
    return `<p class="notice">${icon("clock")} Previsione oraria Open-Meteo, aggiornata il ${quando}.${avviso}</p>`;
  },

  // Card con dati orari dell'API
  _cardOraria(g, i, d, r) {
    const w = Weather.descrivi(d.codice);
    const ore = d.ore.filter(o => o.ora >= 7);
    return `<article class="card weather-day" style="--day:${ROUTE_DATA.coloriGiorni[i]}">
      <header class="wd-head">
        <div class="wd-icon ${w.cls}">${icon(w.icona)}</div>
        <div class="wd-title"><h3>${esc(g.giorno)}</h3><p class="muted small">${esc(w.testo)} · ${esc(g.titolo)}</p></div>
        <div class="wd-temp"><b>${Math.round(d.max)}°</b><span>${Math.round(d.min)}°</span></div>
      </header>
      <div class="wd-stats">
        <span>${icon("drop")} ${d.prob}% · ${d.prec.toFixed(1).replace(".", ",")} mm</span>
        <span>${icon("wind")} raffiche fino a ${Math.round(d.raffiche)} km/h</span>
      </div>
      <div class="hours" role="list">
        ${ore.map(o => {
          const wo = Weather.descrivi(o.codice);
          return `<div class="hour" role="listitem" title="${esc(wo.testo)}">
            <span class="h-ora">${o.ora}:00</span>
            <span class="${wo.cls}">${icon(wo.icona)}</span>
            <b>${Math.round(o.temp)}°</b>
            <span class="h-prob">${o.prob ?? 0}%</span>
          </div>`;
        }).join("")}
      </div>
      ${r && r.nota ? `<p class="muted small">Nota (${esc(TRIP.meteo.aggiornato)}): ${esc(r.nota)}</p>` : ""}
    </article>`;
  },

  // Card con i valori giornalieri di TRIP.meteo
  _cardRipiego(g, i, r) {
    if (!r) return `<article class="card"><h3>${esc(g.giorno)}</h3><p class="muted">Nessun dato meteo.</p></article>`;
    return `<article class="card weather-day" style="--day:${ROUTE_DATA.coloriGiorni[i]}">
      <header class="wd-head">
        <div class="wd-icon w-cloud">${icon(/neve/.test(r.tipo) ? "snow" : /piogg/.test(r.tipo) ? "rain" : "cloud")}</div>
        <div class="wd-title"><h3>${esc(g.giorno)}</h3><p class="muted small">${esc(r.tipo)}</p></div>
        <div class="wd-temp"><b>${Math.round(r.max)}°</b><span>${Math.round(r.min)}°</span></div>
      </header>
      <div class="wd-stats"><span>${icon("drop")} ${esc(r.prob)}%</span></div>
      ${r.nota ? `<p class="muted small">${esc(r.nota)}</p>` : ""}
    </article>`;
  }
};
