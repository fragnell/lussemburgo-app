// ============================================================
//  GPS: pulsante "Dove sono" con watchPosition, pallino blu,
//  cerchio di accuratezza e distanza dalla prossima tappa
// ============================================================

const GPS = {
  watchId: null,
  punto: null,       // pallino blu
  cerchio: null,     // cerchio di accuratezza
  ultima: null,      // ultima posizione [lat, lon]
  primaVolta: true,  // centra la mappa solo al primo fix
  percorso: null,    // linea del percorso a piedi verso la prossima tappa
  btn: null,

  collega(btn) {
    this.btn = btn;
    btn.addEventListener("click", () => (this.watchId != null ? this.ferma() : this.avvia()));
    // Se si spunta una tappa, la "prossima tappa" cambia
    document.addEventListener("tappe:aggiornate", () => this.ultima && this._info());
  },

  avvia() {
    if (!("geolocation" in navigator)) return this._errore({ code: 0 });
    if (!window.isSecureContext) return this._errore({ code: -1 });
    this.primaVolta = true;
    this._stato(true);
    this._messaggio(`<p class="notice">${icon("locate", "spin")} Cerco la posizione…</p>`);
    this.watchId = navigator.geolocation.watchPosition(
      pos => this._posizione(pos),
      err => this._errore(err),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 }
    );
  },

  ferma() {
    if (this.watchId != null) navigator.geolocation.clearWatch(this.watchId);
    this.watchId = null;
    [this.punto, this.cerchio, this.percorso].forEach(l => l && MapView.map && MapView.map.removeLayer(l));
    this.punto = this.cerchio = this.percorso = this.ultima = null;
    this._stato(false);
    this._messaggio("");
  },

  _stato(attivo) {
    this.btn.classList.toggle("active", attivo);
    this.btn.setAttribute("aria-pressed", String(attivo));
    $("span", this.btn).textContent = attivo ? "Stop GPS" : "Dove sono";
  },

  _posizione(pos) {
    const ll = [pos.coords.latitude, pos.coords.longitude];
    const acc = pos.coords.accuracy;
    this.ultima = ll;
    const map = MapView.map;
    if (map) {
      if (!this.punto) {
        this.cerchio = L.circle(ll, { radius: acc, color: "#1a73e8", weight: 1, fillColor: "#1a73e8", fillOpacity: 0.12, interactive: false }).addTo(map);
        this.punto = L.marker(ll, {
          icon: L.divIcon({ className: "", html: '<div class="me-dot"></div>', iconSize: [22, 22], iconAnchor: [11, 11] }),
          zIndexOffset: 1000, title: "Sei qui"
        }).addTo(map);
      } else {
        this.punto.setLatLng(ll);
        this.cerchio.setLatLng(ll).setRadius(acc);
      }
      if (this.primaVolta) { map.setView(ll, Math.max(map.getZoom(), 15)); this.primaVolta = false; }
    }
    this._info(acc);
  },

  // Giorno di riferimento: oggi se è un giorno del viaggio, altrimenti quello scelto sulla mappa
  _giornoCorrente() {
    const oggi = new Date();
    const iso = `${oggi.getFullYear()}-${String(oggi.getMonth() + 1).padStart(2, "0")}-${String(oggi.getDate()).padStart(2, "0")}`;
    const i = ROUTE_DATA.dateISO.indexOf(iso);
    if (i >= 0) return { giorno: i, oggi: true };
    return { giorno: MapView.giorno >= 0 ? MapView.giorno : 0, oggi: false };
  },

  // Prima tappa del giorno non ancora spuntata come fatta
  prossimaTappa() {
    const { giorno, oggi } = this._giornoCorrente();
    const cfg = ROUTE_DATA.giorni[giorno];
    for (let vi = 0; vi < cfg.voci.length; vi++) {
      if (Store.isFatta(`base-${giorno}-${vi}`)) continue;
      if (!cfg.voci[vi].punto) continue; // tappe in Italia (partenza): non hanno un punto sulla mappa
      const p = ROUTE_DATA.punti[cfg.voci[vi].punto];
      return { giorno, voce: vi, numero: Routing.numero(giorno, vi), oggi, titolo: TRIP.itinerario[giorno].voci[vi].titolo, pos: p.pos, nome: p.nome };
    }
    return { giorno, oggi, voce: null };
  },

  _info(acc) {
    const t = this.prossimaTappa();
    const g = TRIP.itinerario[t.giorno].giorno;
    const nota = t.oggi ? "" : `<p class="muted small">Oggi non è un giorno del viaggio: uso ${esc(g)} (scegli un altro giorno con i pulsanti sopra la mappa).</p>`;
    const accTxt = acc ? ` · precisione ±${Math.round(acc)} m` : "";
    if (t.voce == null) {
      this._messaggio(`<div class="card gps-card">${icon("check")} Tutte le tappe di ${esc(g)} sono fatte.${accTxt}${nota}</div>`);
      return;
    }
    const km = distanzaKm(this.ultima, t.pos);
    this._messaggio(`<div class="card gps-card" style="--day:${ROUTE_DATA.coloriGiorni[t.giorno]}">
      <p class="small muted">Prossima tappa · ${esc(g)}${accTxt}</p>
      <h3>${t.numero}. ${esc(t.titolo)}</h3>
      <p><b>${fmtKm(km)}</b> in linea d'aria da te</p>
      <div class="stop-actions">
        <button class="btn btn-small" id="gps-percorso">${icon("walk")} Percorso a piedi</button>
        <button class="btn btn-small btn-ghost" id="gps-centra">${icon("locate")} Centra</button>
      </div>
      <p class="small muted" id="gps-percorso-info"></p>
      ${nota}
    </div>`);
    $("#gps-percorso").addEventListener("click", () => this._percorsoA(t));
    $("#gps-centra").addEventListener("click", () => MapView.map && MapView.map.setView(this.ultima, 16));
  },

  // Percorso a piedi dalla posizione attuale alla prossima tappa (OSRM, profilo foot)
  async _percorsoA(t) {
    const out = $("#gps-percorso-info");
    out.textContent = "Calcolo il percorso…";
    let r;
    try { r = await Routing.osrm("foot", this.ultima.map(n => +n.toFixed(5)), t.pos, false); r.esito = "osrm"; }
    catch (e) { r = Routing.retta(this.ultima, t.pos, "foot"); }
    if (this.percorso) MapView.map.removeLayer(this.percorso);
    this.percorso = L.polyline(r.coords, { color: "#1a73e8", weight: 5, opacity: 0.8, dashArray: r.esito === "retta" ? "4 8" : null }).addTo(MapView.map);
    MapView.map.fitBounds(this.percorso.getBounds(), { padding: [40, 40] });
    const el = $("#gps-percorso-info");
    if (el) el.innerHTML = r.esito === "retta"
      ? `${icon("alert")} Routing non disponibile: linea retta, ${fmtKm(r.km)}, circa ${fmtMin(r.min)} (stima).`
      : `A piedi: ${fmtKm(r.km)} · ${fmtMin(r.min)}`;
  },

  _errore(err) {
    const codice = err && err.code;
    let titolo = "Posizione non disponibile";
    if (codice === 1) titolo = "Permesso di localizzazione negato";
    else if (codice === 3) titolo = "Il GPS non ha risposto in tempo";
    else if (codice === 0) titolo = "Questo browser non supporta la geolocalizzazione";
    else if (codice === -1) titolo = "Il GPS funziona solo con indirizzo https://";
    // Con timeout o segnale debole il watch continua: lo fermo solo se il permesso manca
    if (codice !== 3 && codice !== 2) this.ferma();
    this._messaggio(`<div class="card notice-warn gps-help">
      <h3>${icon("alert")} ${titolo}</h3>
      ${codice === 2 || codice === 3 ? "<p>Prova all'aperto, lontano da edifici alti, e controlla che la localizzazione del telefono sia attiva.</p>" : ""}
      <details ${codice === 1 ? "open" : ""}><summary><b>iPhone (Safari)</b></summary>
        <ol><li>Impostazioni → Privacy e sicurezza → Localizzazione: attiva.</li>
        <li>Nella stessa schermata: Siti web di Safari → "Mentre usi l'app" (o "Chiedi").</li>
        <li>Torna qui, tocca "aA" nella barra dell'indirizzo → Impostazioni sito web → Posizione → Consenti.</li>
        <li>Ricarica la pagina e premi di nuovo "Dove sono".</li></ol>
      </details>
      <details ${codice === 1 ? "open" : ""}><summary><b>Android (Chrome)</b></summary>
        <ol><li>Scorri dall'alto e attiva "Posizione".</li>
        <li>Tocca l'icona a sinistra dell'indirizzo → Autorizzazioni (o Impostazioni sito) → Posizione → Consenti.</li>
        <li>Se non compare: Chrome → ⋮ → Impostazioni → Impostazioni sito → Posizione → togli il sito dai bloccati.</li>
        <li>Ricarica la pagina e premi di nuovo "Dove sono".</li></ol>
      </details>
    </div>`);
  },

  _messaggio(html) {
    const box = $("#gps-info");
    if (box) box.innerHTML = html;
  }
};
