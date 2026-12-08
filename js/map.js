// ============================================================
//  MAPPA: Leaflet + OpenStreetMap, tappe numerate e percorsi
//  colorati per giornata, elenco dei tratti con km e minuti
// ============================================================

const MapView = {
  map: null,
  gruppi: [],          // un layer group per giorno
  marker: [],          // marker[giorno][voce]
  alternative: [],     // alternative[giorno][voce]: marker della proposta alternativa di una tappa
  tratti: [],          // tratti[giorno] = [{...tratto, ris, layer}]
  giorno: -1,          // giorno selezionato (-1 = tutti)
  _pronta: false,

  // Struttura HTML della scheda (una sola volta)
  _scheletro() {
    const chip = (i, testo) => `<button class="chip" data-giorno="${i}" style="--day:${ROUTE_DATA.coloriGiorni[i] || "var(--accent)"}">${testo}</button>`;
    $("#mappa").innerHTML = `
      <div class="section-head"><h2>Mappa e percorsi</h2>
        <button class="btn btn-small" id="btn-3d">${icon("cube")} Vista 3D</button></div>
      <div class="chips" id="map-days">
        ${chip(-1, "Tutti")}
        ${TRIP.itinerario.map((g, i) => chip(i, esc(g.giorno.replace(/ dic$/, "")))).join("")}
      </div>
      <div class="map-wrap">
        <div id="leaflet" aria-label="Mappa"></div>
        <button class="map-fab" id="gps-btn" aria-pressed="false">${icon("locate")}<span>Dove sono</span></button>
      </div>
      <div id="gps-info"></div>
      <div class="legend">
        <span><i class="lg lg-piedi"></i>a piedi (strade reali)</span>
        <span><i class="lg lg-tram"></i>tram T1 (indicativo)</span>
        <span><i class="lg lg-auto"></i>treno / bus (approssimato col percorso in auto)</span>
      </div>
      <div id="gf-mappa"></div>
      <div id="pp-mappa"></div>
      <div id="map-warn"></div>
      <div id="legs"></div>
      <p class="attrib">Mappa © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> ·
        percorsi <a href="https://project-osrm.org/" target="_blank" rel="noopener">OSRM</a> (a piedi: routing.openstreetmap.de, FOSSGIS)</p>`;

    $$("#map-days .chip").forEach(c => c.addEventListener("click", () => this.mostra(Number(c.dataset.giorno))));
    $("#btn-3d").addEventListener("click", () => { Vista3D.daBottone = true; App.vai("mappa/3d"); });
    GPS.collega($("#gps-btn"));
  },

  // Chiamata quando la scheda diventa visibile (Leaflet ha bisogno delle dimensioni reali)
  attiva() {
    if (!this._pronta) this._crea();
    if (this.map) setTimeout(() => this.map.invalidateSize(), 50);
  },

  _crea() {
    this._pronta = true;
    this._scheletro();
    if (typeof L === "undefined") {
      $("#leaflet").innerHTML = `<p class="map-error">${icon("alert")} Impossibile caricare la mappa (libreria Leaflet non raggiungibile). Controlla la connessione e ricarica la pagina.</p>`;
      return;
    }
    this.map = L.map("leaflet", { zoomControl: true, tap: true }).setView([49.611, 6.13], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      crossOrigin: true, // permette al service worker di salvare i tasselli per l'uso offline
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);

    TRIP.itinerario.forEach((g, gi) => {
      this.gruppi[gi] = L.layerGroup().addTo(this.map);
      this.marker[gi] = [];
      this.alternative[gi] = [];
      this._marcatori(gi);
      this.tratti[gi] = Routing.pianifica(gi).map(t => ({ ...t, ris: null, layer: null }));
    });
    this._elencoTratti();
    if (typeof Glutine !== "undefined") Glutine.collegaMappa(this.map); // strato "Senza glutine"
    if (typeof Persone !== "undefined") Persone.collegaMappa(this.map); // strato "Per voi"
    this.mostra(this.giorno);
    this._calcolaTutto();
  },

  // Marker numerati per le tappe del giorno. Le tappe dello stesso giorno
  // nello stesso luogo (es. hotel all'arrivo e al rientro) diventano un solo
  // marker con tutti i numeri: altrimenti l'ultimo coprirebbe il primo.
  _marcatori(gi) {
    const cfg = ROUTE_DATA.giorni[gi];
    if (!cfg) return;
    const colore = ROUTE_DATA.coloriGiorni[gi];
    const gruppi = new Map(); // punto → indici delle voci, in ordine
    cfg.voci.forEach((v, vi) => {
      if (!v.punto) return; // tappa senza posizione sulla mappa (partenza dall'Italia)
      if (!gruppi.has(v.punto)) gruppi.set(v.punto, []);
      gruppi.get(v.punto).push(vi);
    });
    gruppi.forEach((indici, punto) => {
      const p = ROUTE_DATA.punti[punto];
      const voci = indici.map(vi => TRIP.itinerario[gi].voci[vi]);
      const numeri = indici.map(vi => Routing.numero(gi, vi));
      const multi = numeri.length > 1; // marker più grande, numeri separati da un punto
      const ico = L.divIcon({
        className: "",
        html: `<div class="pin${multi ? " pin-multi" : ""}" style="--day:${colore}"><span>${numeri.join(" · ")}</span></div>`,
        iconSize: multi ? [40, 48] : [30, 38], iconAnchor: multi ? [20, 46] : [15, 36], popupAnchor: [0, multi ? -42 : -32]
      });
      const righe = voci.map((voce, i) => `
          <span class="popup-day" style="color:${colore}">${numeri.length > 1 ? `${numeri[i]}. ` : ""}${esc(TRIP.itinerario[gi].giorno)} · ${esc(voce.ora)}</span>
          <b>${esc(voce.titolo)}</b>`).join("");
      const cerca = voci.map(v => v.cerca).find(Boolean);
      const m = L.marker(p.pos, { icon: ico, title: voci.map(v => v.titolo).join(" / "), riseOnHover: true })
        .bindPopup(`<div class="popup">${righe}
          <span class="muted small">${esc(p.nome)}</span>
          ${cerca ? `<a href="${mapsLink(cerca)}" target="_blank" rel="noopener">Apri in Google Maps</a>` : ""}
        </div>`);
      m.addTo(this.gruppi[gi]);
      indici.forEach(vi => { this.marker[gi][vi] = m; });
    });

    // Proposta alternativa di una tappa (es. cena vicino all'hotel): marker bianco con lo stesso numero
    cfg.voci.forEach((v, vi) => {
      if (!v.alternativa) return;
      const p = ROUTE_DATA.punti[v.alternativa];
      const voce = TRIP.itinerario[gi].voci[vi];
      const s = (voce.scelte || []).find(x => x.alternativa) || {};
      const n = Routing.numero(gi, vi);
      const ico = L.divIcon({
        className: "",
        html: `<div class="pin pin-alt" style="--day:${colore}"><span>${n}</span></div>`,
        iconSize: [30, 38], iconAnchor: [15, 36], popupAnchor: [0, -32]
      });
      const strada = s.cerca ? "https://www.google.com/maps/dir/?api=1&travelmode=" + (s.viaggio || "driving") +
        "&destination=" + encodeURIComponent(s.cerca).replace(/%20/g, "+") : "";
      this.alternative[gi][vi] = L.marker(p.pos, { icon: ico, title: p.nome, riseOnHover: true })
        .bindPopup(`<div class="popup">
          <span class="popup-day" style="color:${colore}">${n}. ${esc(TRIP.itinerario[gi].giorno)} · alternativa ${esc((s.etichetta || "").toLowerCase())}</span>
          <b>${esc(s.nome || p.nome)}</b>
          ${s.orari ? `<span class="small">${esc(s.orari)}</span>` : ""}
          ${s.come ? `<span class="muted small">${esc(s.come)}</span>` : ""}
          ${strada ? `<a href="${strada}" target="_blank" rel="noopener">Indicazioni</a>` : ""}
          ${s.tel ? `<a href="tel:${esc(s.tel.replace(/\s/g, ""))}">Prenota ${esc(s.tel)}</a>` : ""}
        </div>`, { maxWidth: 260, autoPanPaddingTopLeft: L.point(50, 12) })
        .addTo(this.gruppi[gi]);
    });
  },

  // Calcola i percorsi uno per volta e li disegna appena arrivano
  async _calcolaTutto() {
    for (let gi = 0; gi < this.tratti.length; gi++) {
      for (const t of this.tratti[gi]) {
        t.ris = await Routing.calcola(t);
        this._disegna(gi, t);
        this._elencoTratti();
      }
    }
  },

  _disegna(gi, t) {
    const colore = ROUTE_DATA.coloriGiorni[gi];
    const stile = { color: colore, weight: 5, opacity: 0.85, lineCap: "round", lineJoin: "round" };
    if (t.modo === "tram") Object.assign(stile, { dashArray: "1 10", weight: 6 });
    else if (t.modo !== "piedi") Object.assign(stile, { dashArray: "12 9", weight: 4 });
    if (t.ris.esito === "retta") Object.assign(stile, { dashArray: "4 8", opacity: 0.6, weight: 3 });

    t.layer = L.polyline(t.ris.coords, stile)
      .bindTooltip(`${MODI[t.modo].label} · ${this._stat(t)}${this._badgeTesto(t)}`, { sticky: true })
      .addTo(this.gruppi[gi]);
    // Fermate del tram come piccoli cerchi
    if (t.modo === "tram") {
      t.ris.coords.forEach(c => L.circleMarker(c, { radius: 3, color: colore, weight: 2, fillColor: "#fff", fillOpacity: 1 }).addTo(this.gruppi[gi]));
    }
  },

  _stat(t) {
    const r = t.ris;
    const stima = r.esito === "retta" || (r.esito === "indicativo" && !r.minutiDaItinerario) ? " (stima)" : "";
    return `${fmtKm(r.km)} · ${fmtMin(r.min)}${stima}`;
  },

  _badgeTesto(t) {
    return { approssimato: " · approssimato", indicativo: " · indicativo", retta: " · linea retta", google: " · dato Google Maps" }[t.ris.esito] || "";
  },

  // Elenco dei tratti sotto la mappa
  _elencoTratti() {
    const giorni = this.giorno < 0 ? TRIP.itinerario.map((_, i) => i) : [this.giorno];
    let rette = 0;
    let html = "";
    giorni.forEach(gi => {
      const lista = this.tratti[gi] || [];
      if (!lista.length) return;
      html += `<h3 class="legs-day" style="--day:${ROUTE_DATA.coloriGiorni[gi]}"><span class="day-dot"></span>${esc(TRIP.itinerario[gi].giorno)} — ${esc(TRIP.itinerario[gi].titolo)}</h3><ul class="legs">`;
      lista.forEach((t, ti) => {
        if (t.ris && t.ris.esito === "retta") rette++;
        const badge = !t.ris ? `<span class="badge">calcolo…</span>` : {
          approssimato: `<span class="badge badge-info">approssimato: percorso in auto</span>`,
          indicativo: `<span class="badge badge-info">indicativo</span>`,
          retta: `<span class="badge badge-warn">linea retta</span>`,
          google: `<span class="badge">dato Google Maps</span>`
        }[t.ris.esito] || "";
        html += `<li><button class="leg" data-leg="${gi}-${ti}" style="--day:${ROUTE_DATA.coloriGiorni[gi]}">
          <span class="leg-ico">${icon(MODI[t.modo].icona)}</span>
          <span class="leg-text"><b>${esc(t.nomeDa)} → ${esc(t.nomeA)}</b>
          <span class="muted small">${MODI[t.modo].label}${t.ris ? " · " + this._stat(t) : ""} ${badge}</span></span>
        </button></li>`;
      });
      html += `</ul>`;
    });
    $("#legs").innerHTML = html;
    $("#map-warn").innerHTML = rette ? `<p class="notice notice-warn">${icon("alert")} Il servizio di routing non ha risposto per ${rette} tratt${rette > 1 ? "i" : "o"}: è disegnata la linea retta con distanza in linea d'aria e tempo stimato.
      <button class="btn btn-small" id="routing-riprova">Riprova</button></p>` : "";
    const rb = $("#routing-riprova");
    if (rb) rb.addEventListener("click", () => this._riprova());
    $$("#legs .leg").forEach(b => b.addEventListener("click", () => {
      const [gi, ti] = b.dataset.leg.split("-").map(Number);
      const t = this.tratti[gi][ti];
      if (t.layer) { this.map.fitBounds(t.layer.getBounds(), { padding: [40, 40] }); t.layer.openTooltip(); }
      $("#leaflet").scrollIntoView({ behavior: "smooth", block: "center" });
    }));
  },

  // Ricalcola solo i tratti disegnati in linea retta
  async _riprova() {
    for (let gi = 0; gi < this.tratti.length; gi++) {
      for (const t of this.tratti[gi]) {
        if (!t.ris || t.ris.esito !== "retta") continue;
        this.gruppi[gi].removeLayer(t.layer);
        t.ris = null;
        this._elencoTratti();
        t.ris = await Routing.calcola(t);
        this._disegna(gi, t);
        this._elencoTratti();
      }
    }
  },

  // Mostra un giorno (o tutti, con -1) e, se indicata, apre il popup di una tappa
  mostra(giorno, voce = null, alternativa = false) {
    if (!this._pronta) { this.giorno = giorno; this.attiva(); }
    this.giorno = giorno;
    $$("#map-days .chip").forEach(c => c.classList.toggle("active", Number(c.dataset.giorno) === giorno));
    if (!this.map) return;
    this.gruppi.forEach((g, i) => {
      const vis = giorno < 0 || i === giorno;
      if (vis && !this.map.hasLayer(g)) g.addTo(this.map);
      if (!vis && this.map.hasLayer(g)) this.map.removeLayer(g);
    });
    this._elencoTratti();
    // Se arrivano più richieste di fila vale solo l'ultima (evita zoom sovrapposti)
    clearTimeout(this._timerVista);
    this._timerVista = setTimeout(() => {
      this.map.invalidateSize();
      const elenco = alternativa ? this.alternative : this.marker;
      if (voce != null && elenco[giorno] && elenco[giorno][voce]) {
        const m = elenco[giorno][voce];
        this.map.setView(m.getLatLng(), 16);
        m.openPopup();
      } else {
        this.map.fitBounds(this._limiti(giorno), { padding: [30, 30] });
      }
    }, 60);
  },

  // Centra la mappa su un punto che non è una tappa numerata (usato dalla Guida)
  mostraPunto(chiave) {
    const p = ROUTE_DATA.punti[chiave];
    if (!p) return;
    this.mostra(-1);
    if (!this.map) return;
    clearTimeout(this._timerVista);
    this._timerVista = setTimeout(() => {
      this.map.invalidateSize();
      this.map.setView(p.pos, 16);
      L.popup().setLatLng(p.pos).setContent(`<div class="popup"><b>${esc(p.nome)}</b></div>`).openOn(this.map);
    }, 60);
  },

  // Rettangolo che contiene le tappe del giorno (o di tutto il viaggio)
  _limiti(giorno) {
    const punti = [];
    ROUTE_DATA.giorni.forEach((cfg, gi) => {
      if (giorno >= 0 && gi !== giorno) return;
      punti.push(ROUTE_DATA.punti[cfg.partenza].pos);
      cfg.voci.forEach(v => {
        if (v.punto) punti.push(ROUTE_DATA.punti[v.punto].pos);
        if (v.alternativa) punti.push(ROUTE_DATA.punti[v.alternativa].pos);
      });
    });
    return L.latLngBounds(punti);
  }
};
