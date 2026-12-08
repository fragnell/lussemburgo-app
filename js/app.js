// ============================================================
//  APP: avvio, intestazione e navigazione tra le schede
//  Per aggiornare il viaggio non serve toccare questo file:
//  i dati stanno in trip-data.js (e le coordinate in js/route-data.js).
// ============================================================

// ============================================================
//  USO OFFLINE: registra sw.js, che salva l'app sul telefono
//  (solo su https o in locale: è una regola dei browser)
// ============================================================
const Offline = {
  pronta: false,

  avvia() {
    if (!("serviceWorker" in navigator)) return;
    const locale = ["localhost", "127.0.0.1"].includes(location.hostname);
    if (location.protocol !== "https:" && !locale) return;
    const primaVolta = !navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        this.pronta = true;
        this.segnala();
        if (primaVolta) toast("App salvata: funziona anche senza connessione");
      })
      .catch(() => {}); // senza service worker l'app funziona lo stesso, solo online
  },

  // Riga "si legge anche senza connessione" nella copertina della Guida
  segnala() {
    const el = $("#guida-offline");
    if (el) el.hidden = !this.pronta;
  }
};

const App = {
  SCHEDE: [
    { id: "itinerario", nome: "Itinerario", icona: "calendar" },
    { id: "guida", nome: "Guida", icona: "book" },
    { id: "mappa", nome: "Mappa", icona: "map" },
    { id: "meteo", nome: "Meteo", icona: "cloud" },
    { id: "attrazioni", nome: "Attrazioni", icona: "star" },
    { id: "luoghi", nome: "Luoghi", icona: "pin" },
    { id: "biglietti", nome: "Biglietti", icona: "ticket" },
    { id: "consigli", nome: "Consigli", icona: "bulb" },
    { id: "utili", nome: "Utili", icona: "phone" }
  ],
  attiva: null,

  avvia() {
    Store.migra(); // aggiorna i dati salvati da versioni precedenti dell'app
    // La posizione della pagina la gestisce l'app (es. un articolo si apre dall'inizio)
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    this._intestazione();
    this._barraSchede();

    // Disegno di tutte le schede (la mappa si crea solo quando viene aperta)
    Itinerary.render();
    Attractions.render();
    Places.render();
    Tickets.render();
    Info.renderConsigli();
    Info.renderUtili();

    // Il meteo ridisegna scheda Meteo e Itinerario quando arrivano i dati
    document.addEventListener("meteo:aggiornato", () => {
      WeatherView.render();
      if (!Weather.stato.caricamento) Itinerary.render(); // l'itinerario cambia solo quando arrivano dati nuovi
    });
    Weather.init();

    // Navigazione con l'hash (#/mappa) così funzionano il tasto Indietro e i link diretti.
    // La barra "/" evita che il browser salti alla sezione con lo stesso id.
    const daHash = () => this.vai(this._hash(), false);
    window.addEventListener("hashchange", daHash);
    window.addEventListener("popstate", daHash);
    this.vai(this._hash() || "itinerario", false);
    Offline.avvia();
    // Profilo di chi usa questo telefono: saluto e, al primo avvio, la scelta
    if (typeof Persone !== "undefined") { Persone.intestazione(); Persone.primoAvvio(); }
  },

  _hash() {
    return location.hash.replace(/^#\/?/, "");
  },

  _intestazione() {
    $("#titolo").textContent = TRIP.titolo;
    // TRIP.date è ancora "DA DEFINIRE": in quel caso mostro le date del viaggio
    const date = /DA DEFINIRE/.test(TRIP.date) ? ROUTE_DATA.dateTesto : TRIP.date;
    $("#sottotitolo").textContent = `${date} · ${ROUTE_DATA.persone} persone`;

    const oggi = new Date(); oggi.setHours(0, 0, 0, 0);
    const inizio = new Date(ROUTE_DATA.dateISO[0] + "T00:00:00");
    const fine = new Date(ROUTE_DATA.dateISO[ROUTE_DATA.dateISO.length - 1] + "T00:00:00");
    const giorni = Math.round((inizio - oggi) / 86400000);
    let testo = "";
    if (giorni > 1) testo = `Mancano ${giorni} giorni alla partenza`;
    else if (giorni === 1) testo = "Si parte domani!";
    else if (oggi <= fine) testo = `Giorno ${1 - giorni} di ${ROUTE_DATA.dateISO.length}: buon viaggio!`;
    $("#countdown").textContent = testo;
  },

  _barraSchede() {
    $("#tabs").innerHTML = this.SCHEDE.map(s =>
      `<button class="tab" role="tab" id="tab-${s.id}" data-tab="${s.id}" aria-controls="${s.id}" aria-selected="false">
        ${icon(s.icona)}<span>${s.nome}</span></button>`).join("");
    $$("#tabs .tab").forEach(b => b.addEventListener("click", () => this.vai(b.dataset.tab)));
    this._scorrimentoSchede();
  },

  // Sul telefono la barra non ci sta tutta: sfumatura e freccia sul lato dove ci sono
  // altre schede (toccandola scorre) e, ai primi avvii, un piccolo "assaggio" di scorrimento
  _scorrimentoSchede() {
    const wrap = $("#tabs-wrap"), bar = $("#tabs");
    $(".tabs-sx", wrap).innerHTML = icon("back");
    $(".tabs-dx", wrap).innerHTML = icon("next");
    const aggiorna = () => {
      const max = bar.scrollWidth - bar.clientWidth;
      wrap.classList.toggle("ha-sx", bar.scrollLeft > 4);
      wrap.classList.toggle("ha-dx", bar.scrollLeft < max - 4);
    };
    bar.addEventListener("scroll", aggiorna, { passive: true });
    window.addEventListener("resize", aggiorna);
    $$(".tabs-freccia", wrap).forEach(b => b.addEventListener("click", () =>
      bar.scrollBy({ left: Number(b.dataset.scorri) * bar.clientWidth * 0.6, behavior: "smooth" })));
    aggiorna();

    // Assaggio: per i primi 3 avvii la barra scorre un po' e torna indietro
    const volte = Store.load(Store.KEYS.schede, 0);
    if (volte >= 3) return;
    let tentativi = 0;
    const assaggio = () => {
      if (bar.scrollWidth - bar.clientWidth < 20) return; // tutto visibile: niente da mostrare
      // aspetto che sia chiusa l'eventuale scheda a comparsa (es. "Chi sei?")
      if (document.documentElement.classList.contains("gf-aperta") && tentativi++ < 30) { setTimeout(assaggio, 1000); return; }
      Store.save(Store.KEYS.schede, volte + 1);
      const da = bar.scrollLeft;
      bar.scrollTo({ left: da + 110, behavior: "smooth" });
      setTimeout(() => bar.scrollTo({ left: da, behavior: "smooth" }), 750);
    };
    setTimeout(assaggio, 1500);
  },

  // Mostra una scheda. aggiornaHash = false quando la chiamata arriva già dall'hash.
  // Il percorso può avere una sottopagina: "guida/bock" apre l'articolo sul Bock.
  vai(percorso, aggiornaHash = true) {
    let [id, sotto] = String(percorso || "").split("/");
    if (!this.SCHEDE.some(s => s.id === id)) { id = "itinerario"; sotto = ""; }
    const hash = sotto ? `${id}/${sotto}` : id;
    if (aggiornaHash && this._hash() !== hash) {
      history.pushState(null, "", "#/" + hash);
    }
    if (id === "guida") Guide.mostra(sotto || null);
    else if (this.attiva === "guida") Voce.ferma(); // uscendo dalla Guida si ferma la lettura
    if (this.attiva !== id) {
      this.attiva = id;
      $$("#tabs .tab").forEach(b => {
        const on = b.dataset.tab === id;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
        if (on) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      });
      $$(".panel").forEach(p => p.classList.toggle("active", p.id === id));
      if (id === "mappa") MapView.attiva();
      scrollSubito(Math.min(window.scrollY, this.inizioSchede()));
    }
    // "mappa/3d" apre la vista 3D a schermo intero; qualsiasi altro indirizzo la chiude
    Vista3D.sincronizza(id === "mappa" && sotto === "3d");
  },

  // Dove inizia la barra delle schede quando non è "attaccata" in alto
  // (offsetTop di un elemento sticky cambia mentre si scorre, l'altezza dell'intestazione no)
  inizioSchede() {
    return $(".hero").offsetHeight;
  }
};

App.avvia();
