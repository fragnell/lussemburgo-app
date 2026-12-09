// ============================================================
//  DATI DI SUPPORTO PER MAPPA E METEO
//  trip-data.js resta l'unica fonte di itinerario, luoghi e testi.
//  Qui ci sono SOLO informazioni che lì mancano: le date in formato
//  ISO, le coordinate delle tappe e i mezzi usati tra una tappa e l'altra.
//  Coordinate ricavate da OpenStreetMap (Nominatim/Overpass) il 6/12/2026.
// ============================================================

const ROUTE_DATA = {
  // Date reali di ciascun giorno di TRIP.itinerario (stesso ordine)
  dateISO: ["2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"],
  dateTesto: "10–13 dicembre 2026",
  persone: 5,

  // Un colore per giornata (mappa e itinerario)
  coloriGiorni: ["#e4572e", "#2f6fdb", "#12a17a", "#9b5de5"],

  // Punti con nome e coordinate [lat, lon]
  punti: {
    aeroporto:     { nome: "Aeroporto (terminal)",       pos: [49.6343, 6.2160] },
    hotel:         { nome: "ibis budget Luxembourg Aéroport", pos: [49.63353, 6.20959] }, // Google Maps
    dierfgen:      { nome: "Um Dierfgen",                pos: [49.61215, 6.13163] }, // Google Maps
    umEck:         { nome: "Brasserie Um Eck (Hostert)", pos: [49.65933, 6.23258] }, // Google Maps
    louHemmer:     { nome: "Bus: Senningerberg, Lou Hemmer (Quai 2)", pos: [49.63304, 6.21063] }, // Google Maps
    tramAeroporto: { nome: "Tram: Findel - Luxembourg Airport", pos: [49.63540, 6.21735] },
    hamilius:      { nome: "Tram: Hamilius",             pos: [49.61112, 6.12617] },
    gareCentrale:  { nome: "Gare Centrale",              pos: [49.59985, 6.13343] },
    cattedrale:    { nome: "Cattedrale Notre-Dame",      pos: [49.60981, 6.13156] },
    bistrotPresse: { nome: "Bistrot Presse",             pos: [49.61056, 6.13258] },
    grund:         { nome: "Grund",                      pos: [49.60950, 6.13780] },
    naturMusee:    { nome: "Natur Musée",                pos: [49.609584, 6.1356412] }, // Google Maps
    bock:          { nome: "Casematte del Bock",         pos: [49.61166, 6.13669] },
    mousel:        { nome: "Mousel's Cantine",           pos: [49.61347, 6.14314] },
    corniche:      { nome: "Chemin de la Corniche",      pos: [49.60981, 6.13413] },
    placeGuillaume:{ nome: "Place Guillaume II",         pos: [49.61062, 6.13089] },
    ettelbruck:    { nome: "Stazione di Ettelbruck",     pos: [49.84780, 6.10430] },
    viandenBus:    { nome: "Vianden, fermata Gare",      pos: [49.93373, 6.21181] },
    castelloVianden:{ nome: "Castello di Vianden",       pos: [49.93488, 6.20280] },
    marianne:      { nome: "Madame Mariannè",            pos: [49.93396, 6.20645] },
    auberge:       { nome: "Auberge Aal Veinen Beim Hunn", pos: [49.93418, 6.20186] }
  },

  // Fermate del tram T1 in ordine (Aeroporto → Gare Centrale), da OpenStreetMap
  tramT1: [
    ["Findel - Luxembourg Airport", 49.63540, 6.21735],
    ["Héienhaff P+R", 49.64160, 6.21832],
    ["Luxexpo", 49.63545, 6.17593],
    ["Alphonse Weicker", 49.63220, 6.17088],
    ["Nationalbibliothéik", 49.62925, 6.16603],
    ["Universitéit", 49.62599, 6.16070],
    ["Coque", 49.62278, 6.15427],
    ["Europaparlament", 49.62080, 6.14830],
    ["Philharmonie - MUDAM", 49.61951, 6.14205],
    ["Rout Bréck - Pafendall", 49.61870, 6.13679],
    ["Theater", 49.61760, 6.12537],
    ["Faïencerie", 49.61605, 6.12127],
    ["Stäreplaz / Étoile", 49.61372, 6.11959],
    ["Hamilius", 49.61112, 6.12617],
    ["Place de Metz", 49.60687, 6.12836],
    ["Paräisser Plaz", 49.60410, 6.13069],
    ["Gare Centrale", 49.59985, 6.13343]
  ],
  // Quale fermata T1 corrisponde a quale punto
  fermateTram: { tramAeroporto: 0, hamilius: 13, gareCentrale: 16 },

  // Per ogni giorno: punto di partenza e, per ogni voce dell'itinerario
  // (stesso indice di TRIP.itinerario[g].voci), il punto della tappa e i tratti
  // per arrivarci. Modi: "piedi", "tram", "treno", "bus".
  // Ogni tratto va dalla posizione precedente al punto "verso" (se manca, al punto della voce).
  // "minuti" (facoltativo) = durata presa dall'itinerario, da Mobiliteit o da Google Maps.
  // Verificati su Mobiliteit l'8/12/2026: bus 29 Lou Hemmer → Gare Centrale 20 min, T1 Gare → Hamilius 5 min;
  // sabato bus 223 fino a Gare Rocade (accanto alla stazione) 14 min, IC 5331 fino a Ettelbruck 27 min, bus 181 fino a Vianden 25 min.
  // "google" = distanza e tempo presi da Google Maps quando OpenStreetMap non ha il passaggio
  // pedonale (hotel → fermata: Google 74 m, OSRM 238–390 m): si disegna un tratto diretto.
  // punto: null = tappa in Italia (partenza): niente mappa né meteo, solo un'icona del mezzo.
  giorni: [
    { partenza: "aeroporto", voci: [
      { punto: null, mezzo: "home" },  // 5:30 ritrovo al garage
      { punto: null, mezzo: "car" },   // 6:00 in auto a Capodichino
      { punto: null, mezzo: "plane" }, // 7:00 volo per il Lussemburgo
      { punto: "hotel", tratti: [{ modo: "piedi" }] },
      { punto: "hamilius", tratti: [{ modo: "piedi", verso: "tramAeroporto" }, { modo: "tram", minuti: 25 }] },
      { punto: "cattedrale", tratti: [{ modo: "piedi" }] },
      { punto: "bistrotPresse", tratti: [{ modo: "piedi" }] },
      { punto: "naturMusee", tratti: [{ modo: "piedi" }] }, // alternativa pioggia
      { punto: "dierfgen", alternativa: "umEck", tratti: [{ modo: "piedi" }] }, // alternativa: cena vicino all'hotel
      { punto: "hotel", tratti: [{ modo: "piedi", verso: "hamilius" }, { modo: "tram", verso: "tramAeroporto", minuti: 25 }, { modo: "piedi" }] }
    ]},
    { partenza: "hotel", voci: [
      { punto: "bock", tratti: [{ modo: "piedi", verso: "louHemmer", google: { metri: 74, minuti: 1 } }, { modo: "bus", verso: "gareCentrale", minuti: 20 }, { modo: "tram", verso: "hamilius", minuti: 5 }, { modo: "piedi" }] },
      { punto: "mousel", tratti: [{ modo: "piedi" }] },
      { punto: "grund", tratti: [{ modo: "piedi" }] },
      { punto: "corniche", tratti: [{ modo: "piedi" }] },
      { punto: "placeGuillaume", tratti: [{ modo: "piedi" }] }
    ]},
    { partenza: "hotel", voci: [
      { punto: "viandenBus", tratti: [{ modo: "piedi", verso: "louHemmer", google: { metri: 74, minuti: 1 } }, { modo: "bus", verso: "gareCentrale", minuti: 14 }, { modo: "treno", verso: "ettelbruck", minuti: 27 }, { modo: "bus", minuti: 25 }] },
      { punto: "castelloVianden", tratti: [{ modo: "piedi" }] },
      { punto: "marianne", tratti: [{ modo: "piedi" }] },
      { punto: "auberge", tratti: [{ modo: "piedi" }] }
    ]},
    { partenza: "hotel", voci: [
      { punto: "hotel", tratti: [] },
      { punto: "aeroporto", tratti: [{ modo: "piedi" }] },
      { punto: "aeroporto", tratti: [] }
    ]}
  ]
};
