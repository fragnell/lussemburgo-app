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
//   box: [{ tipo, voci: [...] }] tipi: nonPerdere, curiosita, foto, assaggia, ludovica, pratico, parole
//     (i box "foto" e "ludovica" finiscono anche nelle pagine #/guida/foto e #/guida/ludovica)
//   checklist: ["cosa da spuntare", ...] (facoltativa, salvata sul telefono)
//   quiz: [{ d: domanda, r: [risposte], ok: indice giusto, spiega }] (usati anche nella sfida di gruppo)
//   frasi: [[lingua "lb" o "fr", frase, pronuncia, significato], ...] con pulsante per ascoltarle
//   punto: chiave di ROUTE_DATA.punti (pulsante "Sulla mappa"), cerca: testo per Google Maps
//   fonti: [[nome, url], ...]
//  L'ordine di lettura (e i link Precedente/Prossimo) segue l'ordine delle sezioni.
// ============================================================

const GUIDA = {
  aggiornata: "8 dicembre 2026",
  sezioni: [
    { id: "partenza", titolo: "Prima di partire", sottotitolo: "Zaino, aeroporto e arrivo" },
    { id: "temi", titolo: "Da sapere", sottotitolo: "Cibo, lingue e buone maniere" },
    { id: "giovedi", titolo: "Giovedì 10", sottotitolo: "Centro storico e museo", giorno: 0 },
    { id: "venerdi", titolo: "Venerdì 11", sottotitolo: "Fortezza, Grund, panorami e mercatini", giorno: 1 },
    { id: "sabato", titolo: "Sabato 12", sottotitolo: "Gita a Vianden", giorno: 2 },
    { id: "extra", titolo: "Se avanza tempo", sottotitolo: "Altri posti a due passi" }
  ],
  articoli: []
};
