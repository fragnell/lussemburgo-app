// ============================================================
//  METEO: previsioni orarie da Open-Meteo (senza chiave),
//  cache in localStorage e ripiego sui valori di TRIP.meteo
// ============================================================

const Weather = {
  URL: "https://api.open-meteo.com/v1/forecast?latitude=49.6116&longitude=6.1319" +
    "&hourly=temperature_2m,precipitation_probability,precipitation,wind_gusts_10m,weather_code" +
    "&timezone=Europe/Rome&start_date=2026-12-10&end_date=2026-12-13",
  MAX_ETA_CACHE_MS: 60 * 60 * 1000, // oltre un'ora la cache viene aggiornata in automatico

  // Stato corrente: fonte = "api" | "cache" | "fallback"
  stato: { fonte: "fallback", aggiornato: null, hourly: null, errore: null, caricamento: false },

  // Avvio: usa subito la cache (se c'è) e poi prova ad aggiornarla
  init() {
    const c = Store.load(Store.KEYS.meteo, null);
    if (c && this._valido(c.data)) {
      this.stato = { fonte: "cache", aggiornato: new Date(c.salvato), hourly: c.data.hourly, errore: null };
    }
    const vecchia = !c || Date.now() - c.salvato > this.MAX_ETA_CACHE_MS;
    this._notifica();
    if (vecchia) this.aggiorna(false);
  },

  // Scarica la previsione. manuale = true quando l'utente preme "Aggiorna"
  async aggiorna(manuale) {
    this.stato.caricamento = true;
    this._notifica();
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(this.URL, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!this._valido(data)) throw new Error("Risposta non valida");
      const salvato = Date.now();
      Store.save(Store.KEYS.meteo, { salvato, data: { hourly: data.hourly } });
      this.stato = { fonte: "api", aggiornato: new Date(salvato), hourly: data.hourly, errore: null };
      if (manuale) toast("Meteo aggiornato");
    } catch (e) {
      // Se c'è già una cache la teniamo, altrimenti si resta sui valori di TRIP.meteo
      this.stato.errore = e.name === "AbortError" ? "tempo scaduto" : e.message;
      if (manuale) toast("Aggiornamento non riuscito: uso i dati salvati");
    }
    this.stato.caricamento = false;
    this._notifica();
  },

  _valido(d) {
    return d && d.hourly && Array.isArray(d.hourly.time) && d.hourly.time.length >= 24 &&
      Array.isArray(d.hourly.temperature_2m);
  },

  // Avvisa le altre schede (itinerario e meteo) che i dati sono cambiati
  _notifica() {
    document.dispatchEvent(new CustomEvent("meteo:aggiornato"));
  },

  // Converte l'orario testuale di una tappa nell'ora intera da usare
  // ("19:30" → 19, "verso le 8:15" → 8, "mattina" → 10, "pomeriggio" → 15, "sera" → 19)
  oraDaTesto(testo) {
    const t = String(testo || "").toLowerCase();
    const m = t.match(/(\d{1,2})[:.](\d{2})/);
    if (m) return Math.min(23, Number(m[1]));
    if (t.includes("mattin")) return 10;
    if (t.includes("pomerigg")) return 15;
    if (t.includes("sera")) return 19;
    return null;
  },

  // Dati orari per giorno (indice dell'itinerario) e ora; null se non disponibili
  orario(giorno, ora) {
    const h = this.stato.hourly;
    if (!h || ora == null) return null;
    const chiave = `${ROUTE_DATA.dateISO[giorno]}T${String(ora).padStart(2, "0")}:00`;
    const i = h.time.indexOf(chiave);
    if (i < 0 || h.temperature_2m[i] == null) return null;
    return {
      ora,
      temp: h.temperature_2m[i],
      prob: h.precipitation_probability[i],
      prec: h.precipitation[i],
      raffiche: h.wind_gusts_10m[i],
      codice: h.weather_code[i]
    };
  },

  // Riepilogo giornaliero calcolato dai dati orari
  giornaliero(giorno) {
    const ore = [];
    for (let o = 0; o < 24; o++) { const d = this.orario(giorno, o); if (d) ore.push(d); }
    if (!ore.length) return null;
    const diurne = ore.filter(d => d.ora >= 8 && d.ora <= 22);
    return {
      ore,
      max: Math.max(...ore.map(d => d.temp)),
      min: Math.min(...ore.map(d => d.temp)),
      prob: Math.max(...ore.map(d => d.prob ?? 0)),
      prec: ore.reduce((s, d) => s + (d.prec || 0), 0),
      raffiche: Math.max(...ore.map(d => d.raffiche ?? 0)),
      codice: Math.max(...diurne.map(d => d.codice ?? 0))
    };
  },

  // Valori salvati a mano in trip-data.js, abbinati per giorno (es. "Gio 10 dic")
  ripiego(giorno) {
    const g = TRIP.itinerario[giorno];
    if (!g || !TRIP.meteo) return null;
    const numero = (g.giorno.match(/\d+/) || [""])[0];
    return (TRIP.meteo.giorni || []).find(m =>
      m.giorno.slice(0, 3) === g.giorno.slice(0, 3) && m.giorno.includes(numero)) || null;
  },

  // Descrizione e icona di un codice meteo WMO
  descrivi(codice) {
    const c = Number(codice);
    if (c === 0) return { testo: "Sereno", icona: "sun", cls: "w-sun" };
    if (c === 1 || c === 2) return { testo: c === 1 ? "Poco nuvoloso" : "Parz. nuvoloso", icona: "cloudSun", cls: "w-sun" };
    if (c === 3) return { testo: "Coperto", icona: "cloud", cls: "w-cloud" };
    if (c === 45 || c === 48) return { testo: "Nebbia", icona: "fog", cls: "w-cloud" };
    if (c >= 51 && c <= 57) return { testo: c >= 56 ? "Pioggerella gelata" : "Pioggerella", icona: "rain", cls: "w-rain" };
    if (c >= 61 && c <= 67) return { testo: c >= 66 ? "Pioggia gelata" : (c === 65 ? "Pioggia forte" : "Pioggia"), icona: "rain", cls: "w-rain" };
    if (c >= 71 && c <= 77) return { testo: c === 75 ? "Neve forte" : "Neve", icona: "snow", cls: "w-snow" };
    if (c >= 80 && c <= 82) return { testo: "Rovesci", icona: "rain", cls: "w-rain" };
    if (c === 85 || c === 86) return { testo: "Rovesci di neve", icona: "snow", cls: "w-snow" };
    if (c >= 95) return { testo: c > 95 ? "Temporale con grandine" : "Temporale", icona: "storm", cls: "w-storm" };
    return { testo: "—", icona: "cloud", cls: "w-cloud" };
  },

  // Etichetta compatta per una tappa dell'itinerario (o "" se non c'è il dato orario)
  chipTappa(giorno, testoOra) {
    const d = this.orario(giorno, this.oraDaTesto(testoOra));
    if (!d) return "";
    const w = this.descrivi(d.codice);
    return `<span class="wchip ${w.cls}" title="${esc(w.testo)} alle ${d.ora}:00">
      ${icon(w.icona)}<b>${String(d.ora).padStart(2, "0")}:00</b> ${Math.round(d.temp)}°
      <span class="wchip-sep">${icon("drop")}${d.prob ?? 0}%</span>
      ${d.raffiche >= 30 ? `<span class="wchip-sep">${icon("wind")}${Math.round(d.raffiche)}</span>` : ""}
    </span>`;
  }
};
