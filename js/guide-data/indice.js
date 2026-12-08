// ============================================================
//  GUIDA: indice delle sezioni
//  Gli articoli stanno nei file js/guide-data/articoli-*.js e
//  si aggiungono a GUIDA.articoli. Ogni articolo:
//   id, sezione, titolo, occhiello, sommario
//   tappe: [[giorno, voce], ...] -> pulsante "Leggi" nell'itinerario
//   linkTesto: testo del pulsante nell'itinerario (facoltativo)
//   foto: chiave di GUIDA_FOTO per la copertina, oppure svg: chiave di GUIDA_SVG
//   galleria: altre foto
//   testo: [{ h: "titoletto", p: ["paragrafo", ...], ul: ["voce", ...] }]
//     (nel testo **parola** diventa grassetto)
//   box: [{ tipo, voci: [...] }] tipi: nonPerdere, curiosita, foto, assaggia, ludovica, pratico
//   checklist: ["cosa da spuntare", ...] (facoltativa, salvata sul telefono)
//   quiz: [{ d: domanda, r: [risposte], ok: indice giusto, spiega }]
//   punto: chiave di ROUTE_DATA.punti (pulsante "Sulla mappa"), cerca: testo per Google Maps
//   fonti: [[nome, url], ...]
// ============================================================

const GUIDA = {
  aggiornata: "8 dicembre 2026",
  sezioni: [
    { id: "partenza", titolo: "Prima di partire", sottotitolo: "Zaino, aeroporto e arrivo" },
    { id: "giovedi", titolo: "Giovedì 10", sottotitolo: "Centro storico e Grund", giorno: 0 },
    { id: "venerdi", titolo: "Venerdì 11", sottotitolo: "Fortezza, panorami e mercatini", giorno: 1 },
    { id: "sabato", titolo: "Sabato 12", sottotitolo: "Gita a Vianden", giorno: 2 },
    { id: "extra", titolo: "Se avanza tempo", sottotitolo: "Altri posti a due passi" }
  ],
  articoli: []
};
