// ============================================================
//  SERVICE WORKER: l'app funziona anche senza connessione
//  - all'installazione salva l'app, i testi della Guida e le foto
//  - file dell'app: prima la rete, chiedendo sempre al server se il file
//    è cambiato (così le correzioni arrivano subito);
//    senza rete, o se la rete è lentissima, la copia salvata
//  - Leaflet (unpkg): copia salvata, la versione è fissa nell'indirizzo
//  - mappa: salvati solo i tasselli già visti, al massimo 400
//  Meteo e percorsi hanno già una loro copia in localStorage.
//  La vista 3D (MapLibre e OpenFreeMap) richiede la rete.
//  Se aggiungete o rinominate un file, aggiornate FILE e VERSIONE.
// ============================================================

const VERSIONE = "lux-2026-12-08n";
const CACHE_APP = "app-" + VERSIONE;
const CACHE_MAPPA = "mappa-tasselli";
const MAX_TASSELLI = 400;
const ATTESA_RETE = 4000; // ms: oltre, si usa la copia salvata

const FILE = [
  "./",
  "css/components.css",
  "css/guide.css",
  "css/map.css",
  "css/styles.css",
  "img/guida/bock-finestra.jpg",
  "img/guida/bock.jpg",
  "img/guida/cattedrale.jpg",
  "img/guida/corniche.jpg",
  "img/guida/gelle-fra.jpg",
  "img/guida/gromperekichelcher.jpg",
  "img/guida/grund-chemin.jpg",
  "img/guida/grund-corniche.jpg",
  "img/guida/guardia.jpg",
  "img/guida/hugo-casa.jpg",
  "img/guida/hugo-disegno.jpg",
  "img/guida/judd.jpg",
  "img/guida/knuedler.jpg",
  "img/guida/melusina.jpg",
  "img/guida/mercatino.jpg",
  "img/guida/mudam.jpg",
  "img/guida/neumunster.jpg",
  "img/guida/palazzo.jpg",
  "img/guida/pfaffenthal-notte.jpg",
  "img/guida/pfaffenthal.jpg",
  "img/guida/philharmonie.jpg",
  "img/guida/ponte-rosso.jpg",
  "img/guida/vetrate.jpg",
  "img/guida/vianden-panorama.jpg",
  "img/guida/vianden.jpg",
  "index.html",
  "js/app.js",
  "js/attractions.js",
  "js/glutine-data.js",
  "js/glutine.js",
  "js/persone-data.js",
  "js/persone.js",
  "js/gps.js",
  "js/guide-data/articoli-citta.js",
  "js/guide-data/articoli-partenza.js",
  "js/guide-data/articoli-temi.js",
  "js/guide-data/articoli-vianden.js",
  "js/guide-data/foto.js",
  "js/guide-data/indice.js",
  "js/guide-data/svg.js",
  "js/guide-speciali.js",
  "js/guide.js",
  "js/mangiare-data.js",
  "js/info.js",
  "js/itinerary.js",
  "js/map.js",
  "js/map3d.js",
  "js/places.js",
  "js/route-data.js",
  "js/routing.js",
  "js/sfida.js",
  "js/storage.js",
  "js/tickets.js",
  "js/ui.js",
  "js/weather-view.js",
  "js/weather.js",
  "trip-data.js"
];

const ESTERNI = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
];

self.addEventListener("install", evento => {
  evento.waitUntil((async () => {
    const cache = await caches.open(CACHE_APP);
    await cache.addAll(FILE);
    // Leaflet: se unpkg non risponde l'app si installa lo stesso
    await Promise.all(ESTERNI.map(url => fetch(url, { mode: "cors" })
      .then(r => r.ok ? cache.put(url, r) : null).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", evento => {
  evento.waitUntil((async () => {
    for (const nome of await caches.keys()) {
      if (nome !== CACHE_APP && nome !== CACHE_MAPPA) await caches.delete(nome);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", evento => {
  const req = evento.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) evento.respondWith(primaLaRete(evento));
  else if (url.hostname === "unpkg.com") evento.respondWith(primaLaCopia(req));
  else if (url.hostname === "tile.openstreetmap.org") evento.respondWith(tassello(evento));
  // tutto il resto (meteo, percorsi, Google Maps) passa dalla rete come sempre
});

// File dell'app: rete, ma con la copia salvata come riserva
async function primaLaRete(evento) {
  const req = evento.request;
  const cache = await caches.open(CACHE_APP);
  const rete = fetch(req, { cache: "no-cache" }).then(r => {
    if (r.ok && r.type === "basic") cache.put(req, r.clone());
    return r;
  });
  evento.waitUntil(rete.catch(() => null)); // l'aggiornamento finisce anche se si usa la copia
  const copia = await cache.match(req, { ignoreSearch: true }) ||
    (req.mode === "navigate" ? await cache.match("index.html") : undefined);
  if (!copia) return rete;
  const lenta = new Promise(fine => setTimeout(() => fine(null), ATTESA_RETE));
  return (await Promise.race([rete.catch(() => null), lenta])) || copia;
}

async function primaLaCopia(req) {
  const copia = await caches.match(req);
  if (copia) return copia;
  const r = await fetch(req);
  if (r.ok) (await caches.open(CACHE_APP)).put(req, r.clone());
  return r;
}

// Tasselli della mappa: copia se c'è, altrimenti rete e salvataggio
async function tassello(evento) {
  const req = evento.request;
  const cache = await caches.open(CACHE_MAPPA);
  const copia = await cache.match(req);
  if (copia) return copia;
  const r = await fetch(req);
  if (r.ok) evento.waitUntil(cache.put(req, r.clone()).then(() => pota(cache)).catch(() => null));
  return r;
}

// Tiene solo gli ultimi MAX_TASSELLI tasselli
async function pota(cache) {
  const chiavi = await cache.keys();
  for (let i = 0; i < chiavi.length - MAX_TASSELLI; i++) await cache.delete(chiavi[i]);
}
