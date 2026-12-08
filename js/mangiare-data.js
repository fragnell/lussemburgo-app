// ============================================================
//  DOVE MANGIARE: i locali migliori per colazione, pranzo e cena,
//  divisi per fascia di prezzo e per zona.
//  Valutazioni, prezzo a persona, telefoni e orari da Google Maps
//  e dalla scheda Google del locale (controllati l'8 dicembre 2026).
//  Esclusi i ristoranti stellati e quelli oltre 60 € a persona.
//  Per i locali con "gf" nome, indirizzo, telefono e orari vengono
//  dalla scheda Senza glutine (GLUTINE.locali), già verificata.
//  Orari: 4 = giovedì 10, 5 = venerdì 11, 6 = sabato 12.
// ============================================================

const MANGIARE = {
  pasti: [
    { id: "colazione", nome: "Colazione" },
    { id: "pranzo", nome: "Pranzo" },
    { id: "sfizi", nome: "Sfizi" },
    { id: "cena", nome: "Cena" }
  ],

  // Fascia decisa dal massimo della forchetta di prezzo a persona indicata da Google
  fasce: {
    1: { simbolo: "€", nome: "Economico", limite: "fino a 20 €" },
    2: { simbolo: "€€", nome: "Medio", limite: "20–40 €" },
    3: { simbolo: "€€€", nome: "Più caro", limite: "40–60 €" }
  },

  zone: [
    { id: "centro", nome: "Centro, città alta" },
    { id: "gare", nome: "Gare e Bonnevoie" },
    { id: "grund", nome: "Grund e Clausen" },
    { id: "hotel", nome: "Vicino all'hotel (Findel)" },
    { id: "nord", nome: "Diekirch e Vianden" }
  ],

  giorni: [[4, "Gio 10"], [5, "Ven 11"], [6, "Sab 12"]],

  locali: [
    // ---------------- Centro, città alta ----------------
    { nome: "Lloyd Coffee Eatery", zona: "centro", pasti: ["colazione", "pranzo", "sfizi"], fascia: 1, prezzo: "10–20 €",
      voto: 4.7, recensioni: 6749, tipo: "Brunch e caffè", ind: "10a Rue Aldringen",
      testo: "A due passi dalla fermata del tram Hamilius: pancake e piatti da brunch. Nelle recensioni si parla anche di un angolo giochi per i bambini.",
      orari: { 4: "8:00–19:00", 5: "8:00–19:00", 6: "9:00–19:00" },
      tel: "+352 27 91 69 39", cerca: "Lloyd Coffee Eatery 10a Rue Aldringen Luxembourg" },
    { nome: "Mercatini di Natale (Winterlights)", zona: "centro", pasti: ["sfizi", "cena"], fascia: 0,
      prezzoNota: "Casette: portate un po' di contanti", tipo: "Cibo di strada", ind: "Place d'Armes, Place de la Constitution e altre piazze",
      testo: "Si mangia in piedi vicino ai bracieri: Gromperekichelcher (frittelle di patate e cipolla) con la composta di mele, salsiccia nel panino con senape, Glühwäin e cioccolata calda o una crêpe per Ludovica.",
      tappa: "venerdì sera, mercatini e luci",
      orari: { 4: "11:00–21:00", 5: "11:00–22:00", 6: "11:00–22:00" },
      tel: "", cerca: "Place d'Armes Luxembourg" },
    { nome: "Chocolate House Nathalie Bonn", zona: "centro", pasti: ["sfizi"], fascia: 0,
      voto: 4.0, recensioni: 2887, tipo: "Cioccolateria e sala da tè", ind: "20 Rue du Marché-aux-Herbes",
      testo: "Davanti al Palazzo Granducale: si sceglie un cucchiaio di cioccolato e lo si scioglie nel latte caldo. Nelle recensioni anche torte, come la red velvet.",
      avviso: "Per Antonella meglio altro: nella scheda Senza glutine è tra i locali sconsigliati.",
      orari: { 4: "10:00–18:00", 5: "10:00–18:00", 6: "10:00–20:00" },
      tel: "+352 26 26 20 06", cerca: "Chocolate House Nathalie Bonn 20 Rue du Marché-aux-Herbes Luxembourg" },
    { nome: "Feierboun Coffeeroasters", zona: "centro", pasti: ["colazione"], fascia: 1, prezzo: "1–10 €",
      voto: 4.7, recensioni: 392, tipo: "Caffè di torrefazione", ind: "3 Rue des Bains",
      testo: "Piccola torrefazione con caffè di specialità tostato da loro: perfetta per un cappuccino fatto bene prima di girare la città.",
      orari: { 4: "8:00–17:30", 5: "8:00–17:30", 6: "8:30–17:30" },
      tel: "+352 621 510 033", cerca: "Feierboun Coffeeroasters 3 Rue des Bains Luxembourg" },
    { nome: "Oberweis Grand-Rue", zona: "centro", pasti: ["colazione", "sfizi"], fascia: 0,
      voto: 4.3, recensioni: 1738, tipo: "Pasticceria e sala da tè", ind: "16 Grand-Rue",
      testo: "Storica pasticceria lussemburghese sulla via dello shopping: viennoiserie, torte e cioccolato.",
      orari: { 4: "7:45–18:00", 5: "7:45–18:00", 6: "7:45–18:00" },
      tel: "+352 47 07 03", cerca: "Oberweis Grand-Rue 16 Luxembourg" },
    { nome: "Pâtisserie Hoffmann", zona: "centro", pasti: ["colazione", "sfizi"], fascia: 0,
      voto: 4.3, recensioni: 606, tipo: "Pasticceria e panetteria", ind: "18 Avenue de la Porte-Neuve",
      testo: "Pasticceria di quartiere che apre alle 6: comoda per una colazione presto, con dolci e pane fresco.",
      orari: { 4: "6:00–19:00", 5: "6:00–19:00", 6: "6:00–19:00" },
      tel: "+352 22 90 09", cerca: "Pâtisserie Hoffmann 18 Avenue de la Porte-Neuve Luxembourg" },
    { nome: "Fischer", zona: "centro", pasti: ["colazione"], fascia: 1, prezzo: "1–10 €",
      voto: 4.2, recensioni: 523, tipo: "Panetteria con caffetteria", ind: "15-17 Rue des Capucins",
      testo: "Panetteria lussemburghese con croissant, baguette, panini e cappuccino; nelle recensioni si parla della sala al piano di sotto.",
      orari: { 4: "6:30–18:00", 5: "6:30–18:00", 6: "6:30–18:00" },
      tel: "+352 47 53 23", cerca: "Boulangerie Fischer 15 Rue des Capucins Luxembourg" },
    { gf: "waffle", zona: "centro", pasti: ["colazione", "sfizi"], fascia: 1, prezzo: "10–20 €",
      voto: 4.9, recensioni: 137, tipo: "Waffle e crêpes",
      testo: "Waffle e crêpes dolci e salati vicino alla fermata Hamilius, con opzioni senza glutine." },
    { nome: "Bistrot Presse", zona: "centro", pasti: ["pranzo", "cena"], fascia: 2, prezzo: "20–30 €",
      voto: 4.6, recensioni: 590, tipo: "Bistrot, cucina lussemburghese", ind: "24 Rue du Marché-aux-Herbes",
      tappa: "giovedì a pranzo",
      testo: "Di fronte al Palazzo Granducale, con piatti tradizionali e un ambiente da bistrot. Aperto tutto il giorno.",
      orari: { 4: "10:00–23:30", 5: "10:00–23:30", 6: "10:00–23:30" },
      tel: "+352 27 74 30 60", cerca: "Bistrot Presse 24 Rue du Marché-aux-Herbes Luxembourg" },
    { gf: "renert", zona: "centro", pasti: ["pranzo"], fascia: 2, prezzo: "20–30 €",
      voto: 4.4, recensioni: 379, tipo: "Cucina lussemburghese, piatto del giorno",
      testo: "Su Place Guillaume II, cucina di casa con il menu della settimana: il posto giusto per un pranzo lussemburghese senza fronzoli." },
    { gf: "girotondo", zona: "centro", pasti: ["pranzo", "cena"], fascia: 2, prezzo: "20–30 €",
      voto: 4.3, recensioni: 739, tipo: "Italiana: pizza e pasta",
      testo: "Pizza e pasta in Rue des Bains, abituati a chi chiede il senza glutine. Una scelta sicura anche per Ludovica." },
    { nome: "Um Dierfgen", zona: "centro", pasti: ["pranzo", "cena"], fascia: 2, prezzo: "30–40 €",
      voto: 4.5, recensioni: 1440, tipo: "Cucina lussemburghese di terroir", ind: "6 Côte d'Eich",
      tappa: "giovedì sera, cena in centro",
      testo: "Dal 1968 cucina di terroir con carne del Lussemburgo: fave con carne affumicata, coniglio, bouchée à la reine e porzioni abbondanti.",
      orari: { 4: "12:00–14:30, 18:00–22:00", 5: "12:00–21:30", 6: "12:00–21:30" },
      tel: "+352 22 61 41", cerca: "Café-Restaurant Um Dierfgen 6 Côte d'Eich Luxembourg" },

    // ---------------- Gare e Bonnevoie ----------------
    { gf: "akor", zona: "gare", pasti: ["colazione", "pranzo"], fascia: 1, prezzo: "10–20 €",
      voto: 4.9, recensioni: 65, tipo: "Caffè, colazioni e pranzi leggeri",
      testo: "Caffè interamente senza glutine vicino alla stazione, nato da persone celiache: colazione tranquilla per tutti, Antonella compresa." },
    { gf: "chambelland", zona: "gare", pasti: ["colazione", "pranzo", "sfizi"], fascia: 1, prezzo: "10–20 €",
      voto: 4.2, recensioni: 271, tipo: "Panetteria e caffè senza glutine",
      testo: "Panetteria francese interamente senza glutine: pane, dolci e qualcosa di salato, apre presto." },
    { gf: "glufree", zona: "gare", pasti: ["colazione", "pranzo", "sfizi"], fascia: 2, prezzo: "20–30 €",
      voto: 4.9, recensioni: 486, tipo: "Pancake, crêpes e brunch",
      testo: "Pancake dolci e salati e piatti da brunch, tutto senza glutine. Apre alle 10: più un brunch che una colazione." },

    // ---------------- Grund e Clausen ----------------
    { nome: "Mousel's Cantine", zona: "grund", pasti: ["pranzo", "cena"], fascia: 2, prezzo: "30–40 €",
      voto: 4.0, recensioni: 673, tipo: "Cucina lussemburghese tradizionale", ind: "46 Montée de Clausen",
      tappa: "venerdì a pranzo",
      testo: "Trattoria a Clausen: kniddelen, salsicce al vino e piatti abbondanti, a pochi passi dal Bock.",
      orari: { 4: "11:45–14:00, 18:00–22:00", 5: "11:45–14:00, 18:00–22:00", 6: "11:45–14:00, 18:00–22:00" },
      tel: "+352 27 67 23 42", cerca: "Restaurant Mousel's Cantine 46 Montée de Clausen Luxembourg" },
    { gf: "casita", zona: "grund", pasti: ["cena"], fascia: 2, prezzo: "20–30 €",
      voto: 4.8, recensioni: 129, tipo: "Messicana: tacos",
      testo: "Piccola taqueria nel Grund: le tortillas di mais rendono quasi tutto il menu senza glutine." },
    { gf: "notaro", zona: "grund", pasti: ["pranzo", "cena"], fascia: 3, prezzo: "20–60 €",
      voto: 4.4, recensioni: 1124, tipo: "Italiana", tappa: "idea per la cena di venerdì",
      testo: "Cucina italiana in Rue de la Tour Jacob, con esperienza con chi è celiaco. Il conto varia molto a seconda di cosa ordinate." },
    { nome: "Big Beer Company", zona: "grund", pasti: ["cena"], fascia: 3, prezzo: "20–50 €",
      voto: 4.1, recensioni: 2022, tipo: "Birreria con cucina", ind: "12 Rives de Clausen",
      testo: "Birra prodotta sul posto, stinco, schnitzel, flammkuchen e cucina lussemburghese. Nelle recensioni si parla di serate di festa con il DJ: ambiente vivace e rumoroso.",
      orari: { 4: "17:00–1:00", 5: "17:00–3:00", 6: "12:00–3:00" },
      tel: "+352 26 20 10 17", cerca: "Big Beer Company 12 Rives de Clausen Luxembourg" },

    // ---------------- Vicino all'hotel ----------------
    { nome: "CHECK-INN", zona: "hotel", pasti: ["cena"], fascia: 2, prezzo: "20–30 €",
      voto: 4.2, recensioni: 302, tipo: "Brasserie", ind: "7 Rue de Trèves, Findel",
      testo: "Brasserie a circa 500 m dall'hotel: comoda per una cena senza prendere mezzi, magari la sera dell'arrivo.",
      orari: { 4: "10:00–23:00", 5: "10:00–23:00", 6: "17:00–23:00" },
      tel: "+352 27 74 94 88", cerca: "CHECK-INN 7 Rue de Trèves Findel" },
    { nome: "Brasserie Um Eck", zona: "hotel", pasti: ["cena"], fascia: 3, prezzo: "20–50 €",
      voto: 4.4, recensioni: 296, tipo: "Brasserie di paese, specialità lussemburghesi", ind: "10 Rue Principale, Hostert",
      tappa: "giovedì sera, cena vicino all'hotel",
      testo: "Fuori dal giro turistico, a circa 10 minuti di taxi dall'hotel. Lista degli allergeni sul sito.",
      orari: { 4: "12:00–14:30, 18:30–23:00", 5: "12:00–14:30, 18:30–23:00", 6: "18:30–23:00" },
      tel: "+352 34 19 19", prenota: "https://www.umeck.lu", cerca: "Brasserie Um Eck 10 Rue Principale Hostert Niederanven" },

    // ---------------- Diekirch e Vianden (sabato) ----------------
    { gf: "cafe12", zona: "nord", pasti: ["colazione", "pranzo"], fascia: 1, prezzo: "10–20 €",
      voto: 4.6, recensioni: 165, tipo: "Caffè senza glutine, colazioni e brunch", giorni: [6],
      testo: "A Diekirch, sulla strada per Vianden: caffè interamente senza glutine dove fare colazione o prendere qualcosa per la giornata." },
    { nome: "Café & Nata", zona: "nord", pasti: ["colazione", "sfizi"], fascia: 0,
      voto: 4.9, recensioni: 39, tipo: "Pasticceria portoghese", ind: "52 Rue du Sanatorium, Vianden",
      testo: "Piccolo caffè sulla strada del castello: pastel de nata caldi e, per chi ha fame, la bifana (panino con la carne di maiale).",
      orari: { 6: "8:30–17:00" },
      tel: "+352 27 91 78 35", cerca: "Café & Nata 52 Rue du Sanatorium Vianden" },
    { nome: "Ancien Cinéma Café Club", zona: "nord", pasti: ["pranzo", "sfizi", "cena"], fascia: 1, prezzo: "10–20 €",
      voto: 4.1, recensioni: 691, tipo: "Café-bar nel vecchio cinema", ind: "23 Grand-Rue, Vianden",
      testo: "Locale informale nel vecchio cinema del paese: schnitzel, wrap e fish & chips. Nelle recensioni si parla anche di giochi e di concerti.",
      orari: { 6: "12:00–22:00" },
      tel: "+352 27 33 87 09", cerca: "Ancien Cinéma Café Club 23 Grand-Rue Vianden" },
    { nome: "Madame Mariannè", zona: "nord", pasti: ["pranzo", "cena"], fascia: 2, prezzo: "20–30 €",
      voto: 4.5, recensioni: 389, tipo: "Bistrot: pasta, grigliate, cucina semplice", ind: "1 Rue du Vieux Marché, Vianden",
      tappa: "sabato a pranzo",
      testo: "Sulla riva del fiume, sotto il castello: cucina semplice e servizio veloce, comodo con una bambina.",
      orari: { 6: "11:00–21:00" },
      tel: "+352 27 99 17 06", cerca: "Madame Mariannè 1 Rue du Vieux Marché Vianden" },
    { nome: "Auberge Aal Veinen Beim Hunn", zona: "nord", pasti: ["pranzo", "cena"], fascia: 0,
      voto: 4.6, recensioni: 1156, tipo: "Grigliate e cucina tradizionale", ind: "114 Grand-Rue, Vianden",
      tappa: "sabato sera",
      testo: "Locanda di paese con grigliate e cucina tradizionale. Nelle recensioni un gruppo di 12 persone è stato accolto senza prenotazione, ma prenotate comunque.",
      orari: { 6: "cucina 12:00–15:00, 18:00–22:00" },
      tel: "", cerca: "Auberge Aal Veinen Beim Hunn 114 Grand-Rue Vianden" },
    { gf: "hotstone", zona: "nord", pasti: ["pranzo", "cena"], fascia: 3, prezzo: "20–60 €",
      voto: 4.1, recensioni: 730, tipo: "Carne alla pietra e grigliate", giorni: [6],
      testo: "La carne si cuoce da sé sulla pietra calda in tavola: divertente anche per Ludovica. Prenotate: senza prenotazione la sera il servizio è lento." }
  ]
};
