// ============================================================
//  ROUTING: calcolo dei percorsi tra le tappe con OSRM
//  - a piedi: server OSRM di FOSSGIS (profilo foot reale)
//    NB: router.project-osrm.org accetta "foot" nell'URL ma calcola
//    comunque il percorso in auto (verificato il 6/12/2026), per questo
//    i tratti a piedi usano routing.openstreetmap.de.
//  - treno/bus: router.project-osrm.org profilo driving (approssimazione)
//  - tram T1: linea indicativa tra le fermate, senza routing
// ============================================================

const Routing = {
  URL_PIEDI: "https://routing.openstreetmap.de/routed-foot/route/v1/foot/",
  URL_AUTO: "https://router.project-osrm.org/route/v1/driving/",
  VEL_PIEDI_KMH: 4.5,  // usata solo per stimare il tempo se il routing non risponde
  VEL_AUTO_KMH: 50,
  VEL_TRAM_KMH: 20,
  _coda: Promise.resolve(), // le richieste partono una alla volta, per non sovraccaricare i server

  // Elenco dei tratti di un giorno: [{voce, modo, da, a, nomeDa, nomeA, minuti}]
  pianifica(giorno) {
    const cfg = ROUTE_DATA.giorni[giorno];
    if (!cfg) return [];
    const P = ROUTE_DATA.punti;
    const tratti = [];
    let corrente = cfg.partenza;
    cfg.voci.forEach((v, vi) => {
      if (!v.punto) return; // tappa fuori dal Lussemburgo (es. partenza da Napoli): niente percorso
      (v.tratti || []).forEach(t => {
        const verso = t.verso || v.punto;
        if (verso !== corrente) {
          tratti.push({
            voce: vi, modo: t.modo, da: corrente, a: verso, minuti: t.minuti, google: t.google,
            nomeDa: P[corrente].nome, nomeA: P[verso].nome
          });
        }
        corrente = verso;
      });
      corrente = v.punto;
    });
    return tratti;
  },

  // Numero della tappa sulla mappa (1, 2, 3…): conta solo le voci con un punto,
  // così le tappe di partenza da Napoli non spostano la numerazione
  numero(giorno, voce) {
    const cfg = ROUTE_DATA.giorni[giorno];
    if (!cfg || !cfg.voci[voce] || !cfg.voci[voce].punto) return null;
    return cfg.voci.slice(0, voce + 1).filter(v => v.punto).length;
  },

  // Calcola un tratto: restituisce {coords, km, min, esito}
  // esito = "osrm" | "approssimato" (auto per treno/bus) | "indicativo" (tram) | "retta" (routing fallito)
  //         | "google" (distanza e tempo da Google Maps, tratto diretto)
  async calcola(t) {
    const a = ROUTE_DATA.punti[t.da].pos, b = ROUTE_DATA.punti[t.a].pos;
    if (t.modo === "tram") return this._tram(t);
    if (t.google) return { coords: [a, b], km: t.google.metri / 1000, min: t.google.minuti, esito: "google" };
    const profilo = t.modo === "piedi" ? "foot" : "driving";
    try {
      const r = await this.osrm(profilo, a, b);
      // Per bus e treno, se c'è la durata da orario/Google Maps la uso al posto di quella in auto
      const min = t.minuti && profilo !== "foot" ? t.minuti : r.min;
      return { ...r, min, esito: profilo === "foot" ? "osrm" : "approssimato" };
    } catch (e) {
      return this.retta(a, b, profilo);
    }
  },

  // Richiesta OSRM con cache in localStorage. Lancia un errore se fallisce.
  // usaCache = false per percorsi che partono dalla posizione GPS (sempre diversa)
  osrm(profilo, a, b, usaCache = true) {
    const chiave = `${profilo}:${a.join(",")};${b.join(",")}`;
    const cache = Store.load(Store.KEYS.rotte, {});
    if (usaCache && cache[chiave]) return Promise.resolve(cache[chiave]);

    const base = profilo === "foot" ? this.URL_PIEDI : this.URL_AUTO;
    const url = `${base}${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`;
    // Accodo la richiesta dopo le precedenti
    const p = this._coda.then(async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      try {
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (data.code !== "Ok" || !data.routes || !data.routes[0]) throw new Error(data.code || "nessun percorso");
        const r = data.routes[0];
        const out = {
          coords: r.geometry.coordinates.map(c => [c[1], c[0]]),
          km: r.distance / 1000,
          min: r.duration / 60
        };
        if (usaCache) {
          const c = Store.load(Store.KEYS.rotte, {});
          c[chiave] = out;
          Store.save(Store.KEYS.rotte, c);
        }
        return out;
      } finally {
        clearTimeout(timer);
      }
    });
    this._coda = p.catch(() => {}); // un errore non blocca le richieste successive
    return p;
  },

  // Ripiego: linea retta con distanza in linea d'aria e tempo stimato
  retta(a, b, profilo) {
    const km = distanzaKm(a, b);
    const vel = profilo === "foot" ? this.VEL_PIEDI_KMH : this.VEL_AUTO_KMH;
    return { coords: [a, b], km, min: km / vel * 60, esito: "retta" };
  },

  // Tram T1: polilinea tra le fermate intermedie
  _tram(t) {
    const iDa = ROUTE_DATA.fermateTram[t.da], iA = ROUTE_DATA.fermateTram[t.a];
    const fermate = ROUTE_DATA.tramT1;
    const sel = iDa <= iA ? fermate.slice(iDa, iA + 1) : fermate.slice(iA, iDa + 1).reverse();
    const coords = sel.map(f => [f[1], f[2]]);
    let km = 0;
    for (let i = 1; i < coords.length; i++) km += distanzaKm(coords[i - 1], coords[i]);
    const min = t.minuti || km / this.VEL_TRAM_KMH * 60;
    return { coords, km, min, esito: "indicativo", fermate: sel.length - 1, minutiDaItinerario: !!t.minuti };
  }
};
