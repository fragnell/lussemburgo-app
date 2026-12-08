// ============================================================
//  VISTA 3D (#/mappa/3d): MapLibre GL + stile OpenFreeMap "liberty"
//  con gli edifici in 3D e un "volo" tra le tappe del giorno.
//  La libreria (circa 1 MB) si scarica solo quando si apre la vista,
//  con verifica d'integrità (SRI). Serve la connessione.
//  La mappa normale (Leaflet) resta quella di sempre.
// ============================================================

const Vista3D = {
  LIB: {
    js: ["https://unpkg.com/maplibre-gl@5.24.1/dist/maplibre-gl.js", "sha384-nXMl9YiLoSG5KBPTFgvxVuIqQQcqIvo0bFrvoEaGJC6r7IibIzF1S36Zbf/sKBtL"],
    css: ["https://unpkg.com/maplibre-gl@5.24.1/dist/maplibre-gl.css", "sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK"]
  },
  STILE: "https://tiles.openfreemap.org/styles/liberty",

  aperta: false,
  map: null,
  giorno: 0,
  indice: 0,          // tappa mostrata (posizione nella lista delle tappe con un punto)
  inVolo: false,      // giro automatico in corso
  daBottone: false,   // aperta col pulsante: chiudendo si torna indietro nella cronologia
  _marcatori: [],
  _pronta: false,     // stile caricato: si possono aggiungere marcatori e percorso
  _caricamento: null,
  _tasti: null,

  // Chiamata da App.vai: apre o chiude secondo l'indirizzo (#/mappa/3d)
  sincronizza(aperta) {
    if (aperta && !this.aperta) this.apri();
    else if (!aperta && this.aperta) this.chiudi();
  },

  // Tappe del giorno che hanno un punto sulla mappa
  tappe(g) {
    const cfg = ROUTE_DATA.giorni[g];
    if (!cfg) return [];
    return cfg.voci.map((v, vi) => ({ v, vi })).filter(x => x.v.punto).map(({ v, vi }) => ({
      vi,
      numero: Routing.numero(g, vi),
      punto: ROUTE_DATA.punti[v.punto],
      voce: TRIP.itinerario[g].voci[vi]
    }));
  },

  _lonLat(pos) { return [pos[1], pos[0]]; },

  _movimentoRidotto() {
    return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  // ---------- Apertura e chiusura ----------
  apri() {
    this.aperta = true;
    this.giorno = MapView.giorno >= 0 ? MapView.giorno : 0;
    this.indice = 0;
    const chip = i => `<button class="chip" data-g3="${i}" style="--day:${ROUTE_DATA.coloriGiorni[i]}">${esc(TRIP.itinerario[i].giorno.replace(/ dic$/, ""))}</button>`;
    const el = document.createElement("div");
    el.className = "v3d";
    el.id = "v3d";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Vista 3D delle tappe");
    el.innerHTML = `
      <div class="v3d-top">
        <button class="v3d-chiudi" id="v3d-chiudi" aria-label="Chiudi la vista 3D">${icon("back")}</button>
        <div class="chips v3d-giorni">${TRIP.itinerario.map((_, i) => chip(i)).join("")}</div>
      </div>
      <div class="v3d-map" id="v3d-map"></div>
      <div class="v3d-stato" id="v3d-stato">${icon("refresh", "spin")} Carico la vista 3D…</div>
      <div class="v3d-card" id="v3d-card" hidden></div>`;
    document.body.appendChild(el);
    document.documentElement.classList.add("v3d-aperta");

    $("#v3d-chiudi").addEventListener("click", () => this.esci());
    $$("#v3d [data-g3]").forEach(c => c.addEventListener("click", () => this._cambiaGiorno(Number(c.dataset.g3))));
    this._aggiornaChip();
    this._tasti = e => { if (e.key === "Escape") this.esci(); };
    document.addEventListener("keydown", this._tasti);
    $("#v3d-chiudi").focus();

    if (!navigator.onLine) return this._errore("La vista 3D ha bisogno di internet. La mappa normale funziona anche offline, con le zone già viste.");
    this._carica()
      .then(() => { if (this.aperta) this._crea(); })
      .catch(() => this._errore("Non riesco a caricare la vista 3D. Controllate la connessione e riprovate."));
  },

  // Pulsante "chiudi" (o Esc): se la vista è stata aperta dal pulsante si torna indietro
  esci() {
    if (this.daBottone) history.back();
    else App.vai("mappa");
  },

  chiudi() {
    this.aperta = false;
    this.daBottone = false;
    this.inVolo = false;
    if (this.map) { this.map.remove(); this.map = null; } // libera la memoria della scheda grafica
    this._marcatori = [];
    this._pronta = false;
    const el = $("#v3d");
    if (el) el.remove();
    document.documentElement.classList.remove("v3d-aperta");
    if (this._tasti) document.removeEventListener("keydown", this._tasti);
    const b = $("#btn-3d");
    if (b) b.focus({ preventScroll: true });
  },

  _errore(testo) {
    const s = $("#v3d-stato");
    if (!s) return;
    s.hidden = false;
    s.classList.add("v3d-errore");
    s.innerHTML = `${icon("alert")} <span>${esc(testo)}</span>`;
  },

  // Scarica MapLibre una volta sola, con verifica SRI
  _carica() {
    if (window.maplibregl) return Promise.resolve();
    if (this._caricamento) return this._caricamento;
    this._caricamento = new Promise((ok, no) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      [css.href, css.integrity] = this.LIB.css;
      css.crossOrigin = "anonymous";
      document.head.appendChild(css);
      const js = document.createElement("script");
      [js.src, js.integrity] = this.LIB.js;
      js.crossOrigin = "anonymous";
      js.onload = () => window.maplibregl ? ok() : no(new Error("MapLibre assente"));
      js.onerror = () => no(new Error("MapLibre non scaricato"));
      document.head.appendChild(js);
      setTimeout(() => no(new Error("tempo scaduto")), 30000);
    }).catch(err => { this._caricamento = null; throw err; });
    return this._caricamento;
  },

  // ---------- Mappa ----------
  _crea() {
    const t = this.tappe(this.giorno);
    const inizio = t[0] ? this._lonLat(t[0].punto.pos) : [6.13, 49.611];
    try {
      this.map = new maplibregl.Map({
        container: "v3d-map",
        style: this.STILE,
        center: inizio,
        zoom: 13,
        pitch: 55,
        bearing: -20,
        maxPitch: 75,
        attributionControl: { compact: true }
      });
    } catch (e) {
      return this._errore("Questo telefono non riesce a mostrare la vista 3D (serve WebGL). La mappa normale funziona.");
    }
    this.map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    // Alcune icone citate dallo stile mancano nel suo sprite: le sostituisco con un pixel trasparente
    this.map.on("styleimagemissing", e => {
      if (this.map && !this.map.hasImage(e.id)) this.map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array(4) });
    });
    this.map.on("load", () => {
      $("#v3d-stato").hidden = true;
      this._pronta = true;
      this._disegnaGiorno();
      this._vaiA(0);
    });
    // Se chi guarda muove la mappa, il giro automatico si ferma
    this.map.on("movestart", e => { if (e.originalEvent && this.inVolo) this._ferma(); });
  },

  _cambiaGiorno(g) {
    if (g === this.giorno) return;
    this._ferma();
    this.giorno = g;
    this.indice = 0;
    this._aggiornaChip();
    if (this.map && this._pronta) { this._disegnaGiorno(); this._vaiA(0); }
  },

  _aggiornaChip() {
    $$("#v3d [data-g3]").forEach(c => {
      const on = Number(c.dataset.g3) === this.giorno;
      c.classList.toggle("active", on);
      if (on) c.scrollIntoView({ inline: "center", block: "nearest" }); // il giorno scelto resta visibile
    });
  },

  // Marcatori numerati e percorso del giorno
  _disegnaGiorno() {
    const g = this.giorno;
    const colore = ROUTE_DATA.coloriGiorni[g];
    this._marcatori.forEach(m => m.remove());
    this._marcatori = this.tappe(g).map((t, i) => {
      const el = document.createElement("button");
      el.className = "v3d-pin";
      el.setAttribute("aria-label", `Tappa ${t.numero}: ${t.voce.titolo}`);
      el.innerHTML = `<div class="pin" style="--day:${colore}"><span>${t.numero}</span></div>`;
      el.addEventListener("click", ev => { ev.stopPropagation(); this._ferma(); this._vaiA(i); });
      return new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat(this._lonLat(t.punto.pos)).addTo(this.map);
    });

    // Percorso: i tratti già calcolati per la mappa normale
    const tratti = (MapView.tratti[g] || []).filter(t => t.ris && t.ris.coords && t.ris.coords.length > 1);
    const dati = {
      type: "FeatureCollection",
      features: tratti.map(t => ({
        type: "Feature",
        properties: { piedi: t.modo === "piedi" },
        geometry: { type: "LineString", coordinates: t.ris.coords.map(c => this._lonLat(c)) }
      }))
    };
    if (this.map.getSource("percorso")) {
      this.map.getSource("percorso").setData(dati);
      ["percorso-piedi", "percorso-mezzi"].forEach(id => this.map.setPaintProperty(id, "line-color", colore));
    } else {
      this.map.addSource("percorso", { type: "geojson", data: dati });
      this.map.addLayer({ id: "percorso-piedi", type: "line", source: "percorso", filter: ["==", ["get", "piedi"], true],
        layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": colore, "line-width": 5, "line-opacity": .9 } });
      this.map.addLayer({ id: "percorso-mezzi", type: "line", source: "percorso", filter: ["!=", ["get", "piedi"], true],
        layout: { "line-join": "round" }, paint: { "line-color": colore, "line-width": 4, "line-opacity": .85, "line-dasharray": [2, 2] } });
    }
  },

  // Vola su una tappa
  _vaiA(i) {
    const lista = this.tappe(this.giorno);
    if (!lista[i] || !this.map) return;
    this.indice = i;
    const opz = {
      center: this._lonLat(lista[i].punto.pos),
      zoom: 16.3,
      pitch: 62,
      bearing: ((this.giorno * 50 + i * 67) % 120) - 60, // ogni tappa da un'angolazione diversa
      essential: true
    };
    if (this._movimentoRidotto()) this.map.jumpTo(opz);
    else this.map.flyTo({ ...opz, speed: .8, curve: 1.4, maxDuration: 9000 });
    this._marcatori.forEach((m, k) => m.getElement().classList.toggle("attiva", k === i));
    this._scheda();
  },

  // Scheda in basso: tappa corrente e comandi
  _scheda() {
    const lista = this.tappe(this.giorno);
    const t = lista[this.indice];
    const card = $("#v3d-card");
    if (!card || !t) return;
    const art = Guide.perTappa(this.giorno, t.vi)[0];
    card.hidden = false;
    card.style.setProperty("--day", ROUTE_DATA.coloriGiorni[this.giorno]);
    card.innerHTML = `
      <div class="v3d-tappa">
        <span class="v3d-num">${t.numero}</span>
        <div>
          <span class="kicker">${esc(TRIP.itinerario[this.giorno].giorno)} · ${esc(t.voce.ora)}</span>
          <b>${esc(t.voce.titolo)}</b>
          <span class="muted small">${esc(t.punto.nome)}</span>
        </div>
      </div>
      <div class="v3d-azioni">
        <button class="btn btn-small btn-ghost" id="v3d-prec" aria-label="Tappa precedente" ${this.indice === 0 ? "disabled" : ""}>${icon("back")}</button>
        <button class="btn btn-small v3d-vola" id="v3d-vola">${this.inVolo ? `${icon("pause")} Pausa` : `${icon("play")} ${this.indice === lista.length - 1 ? "Rivedi il giro" : "Vola tra le tappe"}`}</button>
        <button class="btn btn-small btn-ghost" id="v3d-succ" aria-label="Tappa successiva" ${this.indice === lista.length - 1 ? "disabled" : ""}>${icon("next")}</button>
        ${art ? `<a class="btn btn-small btn-read" href="#/guida/${art.id}">${icon("book")} Leggi</a>` : ""}
      </div>`;
    $("#v3d-prec").addEventListener("click", () => { this._ferma(); this._vaiA(this.indice - 1); });
    $("#v3d-succ").addEventListener("click", () => { this._ferma(); this._vaiA(this.indice + 1); });
    $("#v3d-vola").addEventListener("click", () => this.inVolo ? this._ferma() : this._giro());
  },

  // Giro automatico: vola da una tappa all'altra e ruota piano su ognuna
  async _giro() {
    const lista = this.tappe(this.giorno);
    if (this.indice >= lista.length - 1) this.indice = -1; // alla fine riparte dall'inizio
    this.inVolo = true;
    const giorno = this.giorno;
    while (this.inVolo && this.map && giorno === this.giorno && this.indice < lista.length - 1) {
      this._vaiA(this.indice + 1);
      await this._fineMovimento();
      if (!this.inVolo || !this.map || this._movimentoRidotto()) { if (this._movimentoRidotto()) await this._attesa(2500); continue; }
      this.map.easeTo({ bearing: this.map.getBearing() + 35, duration: 3000, easing: x => x, essential: true });
      await this._fineMovimento();
    }
    this.inVolo = false;
    if (this.map) this._scheda();
  },

  _ferma() {
    if (!this.inVolo) return;
    this.inVolo = false;
    if (this.map) this.map.stop();
    this._scheda();
  },

  _fineMovimento() {
    return new Promise(fine => {
      if (!this.map) return fine();
      const t = setTimeout(fine, 12000); // per sicurezza, se l'evento non arriva
      this.map.once("moveend", () => { clearTimeout(t); fine(); });
    });
  },

  _attesa(ms) { return new Promise(fine => setTimeout(fine, ms)); }
};
