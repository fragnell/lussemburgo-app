// ============================================================
//  CONSIGLI e UTILI: testi di trip-data.js, checklist valigia,
//  numeri cliccabili e alloggio con link a Google Maps
// ============================================================

const Info = {
  renderConsigli() {
    const valigia = Store.load(Store.KEYS.valigia, {});
    const categorie = [...new Set(TRIP.consigli.map(c => c.categoria))];
    let html = `<div class="section-head"><h2>Consigli pratici</h2></div>`;
    categorie.forEach(cat => {
      html += `<article class="card tip"><h3>${icon("bulb")} ${esc(cat)}</h3>
        <ul>${TRIP.consigli.filter(c => c.categoria === cat).map(c => `<li>${esc(c.testo)}</li>`).join("")}</ul>
      </article>`;
    });

    const fatte = TRIP.daPortare.filter((_, i) => valigia[i]).length;
    html += `<div class="section-head"><h2>Cose da portare</h2><span class="day-progress" id="pack-count">${fatte}/${TRIP.daPortare.length}</span></div>
      <ul class="card checklist">
      ${TRIP.daPortare.map((v, i) => `<li class="${valigia[i] ? "done" : ""}">
        <label class="check-row">
          <span class="check"><input type="checkbox" data-pack="${i}" ${valigia[i] ? "checked" : ""}><span class="check-box">${icon("check")}</span></span>
          <span>${esc(v)}</span>
        </label></li>`).join("")}
      </ul>`;
    $("#consigli").innerHTML = html;

    $$("#consigli input[data-pack]").forEach(cb => cb.addEventListener("change", () => {
      const p = Store.load(Store.KEYS.valigia, {});
      p[cb.dataset.pack] = cb.checked;
      Store.save(Store.KEYS.valigia, p);
      cb.closest("li").classList.toggle("done", cb.checked);
      $("#pack-count").textContent = `${$$("#consigli input[data-pack]:checked").length}/${TRIP.daPortare.length}`;
    }));
  },

  renderUtili() {
    const a = TRIP.alloggio;
    let html = `<div class="section-head"><h2>Alloggio</h2></div>
      <article class="card hotel">
        <h3>${icon("home")} ${esc(a.nome)}</h3>
        <p>${esc(a.indirizzo)}</p>
        <dl class="facts">
          <dt>Check-in</dt><dd>${esc(a.checkIn)}</dd>
          <dt>Check-out</dt><dd>${esc(a.checkOut)}</dd>
          <dt>Prenotazione</dt><dd>${val(a.prenotazione)}</dd>
        </dl>
        <div class="stop-actions">
          ${extLink(mapsLink(a.nome + " " + a.indirizzo), `${icon("pin")} Apri in Google Maps`, "btn btn-small")}
        </div>
      </article>

      <div class="section-head"><h2>Numeri utili</h2></div>
      <div class="phones">
      ${TRIP.emergenze.map(e => `<a class="card phone ${/^11\d$/.test(e.numero) ? "phone-sos" : ""}" href="tel:${esc(e.numero.replace(/\s/g, ""))}">
          <span class="phone-ico">${icon("phone")}</span>
          <span><span class="small muted">${esc(e.nome)}</span><b>${esc(e.numero)}</b></span>
        </a>`).join("")}
      </div>

      <div class="section-head"><h2>Partecipanti</h2></div>
      <article class="card"><p>${TRIP.partecipanti.map(val).join(", ")}</p></article>
      <p class="muted small center">Dati salvati solo su questo dispositivo: tappe fatte, checklist, biglietti e cache di meteo e percorsi.</p>`;
    $("#utili").innerHTML = html;
  }
};
