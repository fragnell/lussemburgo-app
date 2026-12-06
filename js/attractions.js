// ============================================================
//  ATTRAZIONI: orari, prezzi (solo quelli di trip-data.js),
//  badge per gratuito / tariffe ridotte e link ufficiali
// ============================================================

const Attractions = {
  render() {
    let html = `<div class="section-head"><h2>Attrazioni</h2></div>
      <p class="notice">${icon("clock")} Orari e prezzi raccolti dai siti ufficiali e turistici il 6 dicembre 2026. In inverno cambiano spesso: ricontrollate sul sito.</p>`;
    TRIP.attrazioni.forEach(a => { html += this._card(a); });
    $("#attrazioni").innerHTML = html;
  },

  // Badge ricavati dal testo dei prezzi e degli orari (nessun prezzo aggiunto)
  _badge(a) {
    const p = a.prezzi || "", o = a.orari || "";
    const b = [];
    if (/gratuit|gratis|ingresso libero/i.test(p)) {
      const tuttoGratis = /^(ingresso gratuito|gratuito|ingresso libero)/i.test(p.trim());
      b.push(`<span class="badge badge-ok">${tuttoGratis ? "Gratuito" : "Gratis in alcuni casi"}</span>`);
    }
    if (/studenti|over 60|bambini|gruppi|ridott/i.test(p)) b.push(`<span class="badge badge-info">Tariffe ridotte</span>`);
    if (/LuxembourgPass/i.test(p)) b.push(`<span class="badge">LuxembourgPass</span>`);
    if (/verificate|non trovat|indicativ|non verificat/i.test(o + " " + p)) b.push(`<span class="badge badge-warn">Da verificare</span>`);
    return b.join("");
  },

  // Evidenzia gli importi in euro già presenti nel testo
  _prezzi(testo) {
    return esc(testo).replace(/€\s?\d+(?:[.,]\d+)?/g, m => `<b class="price">${m}</b>`);
  },

  _card(a) {
    return `<article class="card attraction">
      <h3>${esc(a.nome)}</h3>
      <div class="badges">${this._badge(a)}</div>
      <dl class="facts">
        <dt>${icon("clock")}<span class="sr">Orari</span></dt><dd>${esc(a.orari)}</dd>
        <dt>${icon("euro")}<span class="sr">Prezzi</span></dt><dd>${this._prezzi(a.prezzi)}</dd>
      </dl>
      ${a.note ? `<p class="muted small">${esc(a.note)}</p>` : ""}
      ${a.sito ? extLink(a.sito, `Sito ufficiale ${icon("external")}`, "btn btn-small") : ""}
    </article>`;
  }
};
