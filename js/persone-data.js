// ============================================================
//  PERSONE: profili, consigli su misura, missioni e luoghi extra
//  Ogni telefono sceglie "chi sono" (salvato solo sul telefono).
//  Orari e indirizzi dei luoghi verificati l'8 dicembre 2026 su
//  Google Maps e sui siti ufficiali indicati in "fonte".
// ============================================================

const PERSONE = {
  aggiornato: "8 dicembre 2026",

  profili: {
    francesco: {
      nome: "Francesco", sigla: "Fr", colore: "#2563eb",
      soprannome: "il Professore del Granducato",
      battuta: "Non c'è targa che non legga né museo che non provi. Se vi serve una curiosità, chiedete a lui.",
      interessi: ["Cultura", "Monumenti", "Musei", "Cibo", "Curiosità"],
      titoloFinale: "Gran Professore del Granducato"
    },
    antonella: {
      nome: "Antonella", sigla: "An", colore: "#e11d48",
      soprannome: "la Detective del Senza Glutine",
      battuta: "Trova un locale senza glutine e la foto perfetta nello stesso vicolo. Il riquadro verde dell'app è tutto suo.",
      interessi: ["Cultura", "Monumenti", "Cibo senza glutine", "Curiosità", "Shopping", "Foto"],
      titoloFinale: "Regina dello scatto senza glutine"
    },
    martina: {
      nome: "Martina", sigla: "Ma", colore: "#9333ea",
      soprannome: "l'Influencer del Granducato",
      battuta: "Nessuna vetrina è al sicuro e nessun albero di Natale sfugge al suo obiettivo.",
      interessi: ["Cultura", "Monumenti", "Cibo", "Curiosità", "Shopping", "Foto"],
      titoloFinale: "Influencer d'oro del Lussemburgo"
    },
    angelo: {
      nome: "Angelo", sigla: "Ag", colore: "#059669",
      soprannome: "il Ministro del Relax",
      battuta: "Cerca una spa anche dentro il castello di Vianden. Tra sport, sauna e massaggi, l'agenda è piena.",
      interessi: ["Sport", "Benessere", "Massaggi", "Cibo", "Curiosità", "Cose divertenti"],
      titoloFinale: "Ministro plenipotenziario del Relax"
    }
  },

  // Tipi dei luoghi extra (icone da js/ui.js)
  tipi: {
    relax:    { nome: "Relax e massaggi", icona: "sparkle", colore: "#0d9488" },
    sport:    { nome: "Sport e divertimento", icona: "trophy", colore: "#ea580c" },
    shopping: { nome: "Shopping", icona: "bag", colore: "#db2777" },
    foto:     { nome: "Foto da cartolina", icona: "camera", colore: "#7c3aed" },
    museo:    { nome: "Musei e curiosità", icona: "book", colore: "#2563eb" },
    dolci:    { nome: "Golosità", icona: "food", colore: "#b45309" }
  },

  // Luoghi extra per interessi (strato "Per voi" sulla mappa)
  luoghi: {
    nara: {
      nome: "Nara Relax & Restore", tipo: "relax", per: ["angelo"],
      pos: [49.6099419, 6.1329254], indirizzo: "7 Place de Clairefontaine (primo piano), Ville-Haute",
      orari: "Tutti i giorni 10:00–20:00, domenica 10:00–19:00",
      nota: "Massaggi su prenotazione online. È a due passi dalla cattedrale e da Bistrot Presse. Su Google Maps: 5,0 su 86 recensioni.",
      sito: "https://nara.lu", fonte: "Google Maps",
      cerca: "Nara Relax & Restore 7 Place de Clairefontaine Luxembourg"
    },
    coque: {
      nome: "d'Coque: piscina e area relax", tipo: "relax", per: ["angelo"],
      pos: [49.623552, 6.1519527], indirizzo: "2 Rue Léon Hengen, Kirchberg (fermata del tram T1 «Coque»)",
      orari: "Piscina: giovedì e venerdì 8:00–22:00, sabato 10:00–19:00. Area relax con saune: giovedì e venerdì 12:00–22:00, sabato 10:00–19:00. La cassa chiude un'ora prima",
      nota: "Piscina 5,50 € (adulti), area relax 23,50 €. Attenzione: nell'area relax si entra senza costume ed è mista, lo dice il sito ufficiale.",
      sito: "https://www.coque.lu", fonte: "Sito ufficiale coque.lu",
      cerca: "Coque 2 Rue Léon Hengen Luxembourg"
    },
    wanterpark: {
      nome: "Wanterpark: pista di pattinaggio", tipo: "sport", per: ["angelo", "antonella", "martina"],
      pos: [49.6154013, 6.125587], indirizzo: "Parco Kinnekswiss (ingresso da Avenue Amélie)",
      orari: "Da domenica a giovedì 11:00–21:00, venerdì e sabato 11:00–22:00",
      nota: "Pista di pattinaggio all'aperto e villaggio gastronomico. All'ingresso di Avenue Amélie c'è un cuore illuminato gigante, largo 12 metri: la foto è d'obbligo.",
      sito: "https://www.vdl.lu/en/visiting/leisure-and-recreation/festivals-fairs-and-events/winterlights/christmas-markets", fonte: "Sito della città (vdl.lu)",
      cerca: "Kinnekswiss Luxembourg"
    },
    hamilius: {
      nome: "Royal Hamilius e Sapin Royal", tipo: "shopping", per: ["antonella", "martina"],
      pos: [49.6121848, 6.1263936], indirizzo: "Grand-Rue / Place Hamilius, Ville-Haute",
      orari: "Complesso Royal Hamilius 7:30–20:00, domenica 7:30–19:00 (i singoli negozi possono avere orari diversi). Sapin Royal: da domenica a giovedì 12:00–21:00, venerdì e sabato 11:00–22:00",
      nota: "Negozi proprio alla fermata del tram Hamilius. In piazza c'è il Sapin Royal, un albero di oltre 10 metri con un trenino che gira in cima.",
      sito: "https://royalhamilius.com", fonte: "Google Maps e vdl.lu",
      cerca: "Royal Hamilius Luxembourg"
    },
    grandrue: {
      nome: "Grand-Rue", tipo: "shopping", per: ["antonella", "martina"],
      pos: [49.6121049, 6.12857], indirizzo: "Ville-Haute, tra Hamilius e Place Guillaume II",
      orari: "Via pedonale: ogni negozio ha i suoi orari",
      nota: "La via dello shopping della città alta, sul percorso di giovedì tra il tram e la cattedrale.",
      fonte: "Google Maps",
      cerca: "Grand-Rue Luxembourg"
    },
    oberweis: {
      nome: "Pasticceria Oberweis", tipo: "dolci", per: ["francesco", "martina", "angelo"],
      pos: [49.6120149, 6.1312608], indirizzo: "16 Grand-Rue, Ville-Haute",
      orari: "Da lunedì a sabato 7:45–18:00, domenica 13:30–18:30",
      nota: "Pasticceria con vetrine da fotografare. Non è un locale senza glutine: per Antonella c'è il riquadro verde. Su Google Maps: 4,3 su oltre 1700 recensioni.",
      sito: "http://www.oberweis.lu", fonte: "Google Maps",
      cerca: "Oberweis 16 Grand-Rue Luxembourg"
    },
    mnha: {
      nome: "Museo nazionale di archeologia, storia e arte (MNHA)", tipo: "museo", per: ["francesco"],
      pos: [49.6116419, 6.1338587], indirizzo: "Marché-aux-Poissons, Ville-Haute",
      orari: "Da martedì a domenica 10:00–18:00, giovedì fino alle 20:00. Lunedì chiuso",
      nota: "A due passi dal Bock: perfetto per venerdì mattina, dopo le casematte.",
      sito: "https://www.nationalmusee.lu", fonte: "Google Maps",
      cerca: "Musée national d'archéologie, d'histoire et d'art Luxembourg"
    },
    citymuseum: {
      nome: "Lëtzebuerg City Museum", tipo: "museo", per: ["francesco"],
      pos: [49.6100605, 6.1336546], indirizzo: "14 Rue du Saint-Esprit, Ville-Haute",
      orari: "Da martedì a domenica 10:00–18:00, giovedì fino alle 20:00. Lunedì chiuso",
      nota: "La storia della città in un unico museo, vicino all'ascensore del Grund: giovedì è aperto fino alle 20:00.",
      sito: "https://www.citymuseum.lu", fonte: "Google Maps",
      cerca: "Lëtzebuerg City Museum 14 Rue du Saint-Esprit Luxembourg"
    },
    adolphe: {
      nome: "Ponte Adolphe", tipo: "foto", per: ["antonella", "martina"],
      pos: [49.6083531, 6.1270177], indirizzo: "Sulla valle della Pétrusse",
      orari: "Sempre accessibile",
      nota: "Il grande ponte ad arco sulla valle. Si fotografa bene da Place de la Constitution, dove c'è anche il mercatino Wantermaart.",
      fonte: "Google Maps e vdl.lu",
      cerca: "Pont Adolphe Luxembourg"
    },
    gellefra: {
      nome: "Gëlle Fra e Wantermaart", tipo: "foto", per: ["antonella", "martina", "francesco"],
      pos: [49.6092813, 6.1293572], indirizzo: "Place de la Constitution",
      orari: "Mercatino: da domenica a giovedì 11:00–21:00, venerdì e sabato 11:00–22:00",
      nota: "Il monumento con la statua dorata, circondato dai chalet del mercatino, con ruota panoramica e un albero dorato di 13 metri.",
      sito: "https://www.vdl.lu/en/visiting/leisure-and-recreation/festivals-fairs-and-events/winterlights/christmas-markets", fonte: "vdl.lu",
      cerca: "Gëlle Fra Luxembourg"
    },
    pfaffenthal: {
      nome: "Ascensore panoramico del Pfaffenthal", tipo: "foto", per: ["francesco", "antonella", "martina", "angelo"],
      pos: [49.6153672, 6.1297009], indirizzo: "Parco Pescatore, Ville-Haute",
      orari: "Tutti i giorni 5:45–1:00",
      nota: "Cabina di vetro gratuita: 60 metri di dislivello in 30 secondi. Una giostra panoramica per tutti.",
      sito: "https://www.vdl.lu/en/getting-around/bike-or-foot/elevators", fonte: "vdl.lu",
      cerca: "Ascenseur panoramique du Pfaffenthal"
    },
    hugo: {
      nome: "Casa di Victor Hugo e ponte sull'Our", tipo: "museo", per: ["francesco", "antonella", "martina"],
      pos: [49.9339018, 6.2078396], indirizzo: "37 Rue de la Gare, Vianden",
      orari: "Da martedì a domenica 11:00–17:00, lunedì chiuso",
      nota: "La casa-museo dove Victor Hugo passò l'estate del 1871. Davanti c'è il ponte sull'Our: da lì si vede il castello sulla collina.",
      sito: "https://www.visitluxembourg.com/fr/attraction/musee-litteraire-victor-hugo-vianden", fonte: "Visit Luxembourg (settimana 8–14 dicembre 2026)",
      cerca: "Maison Victor Hugo Vianden"
    }
  },

  // Consigli su misura per tappa: chiave "giorno-voce" (stessi indici di TRIP.itinerario)
  consigli: {
    "0-2": {
      angelo: { t: "Circa due ore di volo: il primo pisolino ufficiale del viaggio." },
      francesco: { t: "Ripassate in volo la Guida: alla sfida di gruppo il Professore parte favorito." }
    },
    "0-4": {
      francesco: { t: "Curiosità: dal 29 febbraio 2020 i mezzi pubblici sono gratuiti in tutto il Paese, il primo al mondo." },
      antonella: { t: "Alla fermata Hamilius c'è il Royal Hamilius: negozi aperti dalle 7:30 alle 20:00.", luogo: "hamilius" },
      martina: { t: "Scesi dal tram siete già in zona shopping: Royal Hamilius e poi la Grand-Rue.", luogo: "grandrue" },
      angelo: { t: "Il tram è gratis: unica gara del giorno, il posto vicino al finestrino." }
    },
    "0-5": {
      francesco: { t: "In Place Guillaume II cercate la volpe Renert, il personaggio più furbo del Lussemburgo." },
      antonella: { t: "Foto da non perdere: le vetrate colorate della cattedrale." },
      martina: { t: "La Grand-Rue è la via dello shopping, e da Oberweis le vetrine dei dolci valgono una foto.", luogo: "oberweis" },
      angelo: { t: "Nara Relax & Restore, per i massaggi, è a due passi dalla cattedrale: aperto 10–20, si prenota online.", luogo: "nara" }
    },
    "0-6": {
      francesco: { t: "Bistrot Presse fa piatti tradizionali lussemburghesi: occasione perfetta per assaggiarne uno." },
      antonella: { t: "Il riquadro verde qui sotto è tutto per te: Beim Renert a 3 minuti e Girotondo a 8." },
      angelo: { t: "Dopo pranzo il massaggio da Nara è proprio dietro l'angolo.", luogo: "nara" }
    },
    "0-7": {
      francesco: { t: "Altra idea al coperto: il Lëtzebuerg City Museum è vicino all'ascensore del Grund e il giovedì chiude alle 20:00.", luogo: "citymuseum" },
      antonella: { t: "Nelle recensioni del Natur Musée tornano spesso le sale interattive e gli scivoli: Ludovica approverà." }
    },
    "0-8": {
      francesco: { t: "Um Dierfgen è aperto dal 1968: se c'è, prova il Judd mat Gaardebounen, collo di maiale affumicato con le fave, il piatto nazionale." },
      antonella: { t: "Quando prenoti chiedi quali piatti senza glutine ti consigliano: la frase è nel riquadro verde." },
      martina: { t: "Sul sito di Um Dierfgen c'è scritto «Mullen sinn ukomm»: in lussemburghese vuol dire «sono arrivate le cozze»." },
      angelo: { t: "Le recensioni parlano di porzioni enormi: dopo cena 5 minuti a piedi fino al tram, digestione sportiva garantita." }
    },
    "0-9": {
      martina: { t: "Prima del tram passa dal Sapin Royal a Hamilius: albero di oltre 10 metri con il trenino in cima.", luogo: "hamilius" },
      antonella: { t: "Al Kinnekswiss, vicino a Hamilius, c'è il cuore illuminato gigante del Wanterpark: foto serale perfetta.", luogo: "wanterpark" },
      angelo: { t: "Pista di pattinaggio al Wanterpark, giovedì fino alle 21:00. Il tram per l'hotel può aspettare un giro.", luogo: "wanterpark" }
    },
    "1-0": {
      francesco: { t: "Nella Seconda guerra mondiale le casematte fecero da rifugio antiaereo. E il Museo nazionale (MNHA) è a due passi.", luogo: "mnha" },
      antonella: { t: "Dalle feritoie del Bock si fotografa il Grund dall'alto." },
      martina: { t: "Ingresso a fasce orarie: comprate il biglietto prima e la foto dalle feritoie è vostra." },
      angelo: { t: "Dentro le casematte si sale e si scende parecchio: è l'allenamento del venerdì." }
    },
    "1-1": {
      francesco: { t: "Da Mousel's assaggiate un piatto tipico, come i kniddelen o le salsicce al vino." },
      antonella: { t: "Mousel's non pubblica nulla sul senza glutine: Notaro è a 6 minuti, nel riquadro verde." },
      angelo: { t: "Missione pranzo: kniddelen. Le energie per la Corniche vanno pur prese da qualche parte." }
    },
    "1-2": {
      antonella: { t: "Nel Grund cercate la statua di Melusina sull'Alzette, davanti all'abbazia di Neumünster." },
      martina: { t: "Foto da cartolina: l'abbazia di Neumünster e le case del Grund lungo il fiume." },
      angelo: { t: "Allenamento del venerdì: dal Grund alla Corniche si sale a piedi per Rue Sosthène Weis. Chi è stanco ha l'ascensore del Plateau du Saint-Esprit." }
    },
    "1-3": {
      antonella: { t: "Selfie dal «balcone più bello d'Europa», con il Grund sotto di voi." },
      martina: { t: "La Corniche è il set fotografico della città: case appese alle mura e il fiume giù in fondo." },
      angelo: { t: "Pomeriggio libero? Con il tram T1 si arriva alla fermata Coque: piscina fino alle 22:00 e saune.", luogo: "coque" },
      francesco: { t: "Il Museo della città e il Museo nazionale sono aperti fino alle 18:00: scegliete voi.", luogo: "citymuseum" }
    },
    "1-4": {
      francesco: { t: "Al Niklosmaart, in Place de Paris, l'albero di Natale è alto 22 metri ed è fatto di 350 abeti." },
      antonella: { t: "La Gëlle Fra illuminata in mezzo ai chalet, con il Ponte Adolphe sullo sfondo.", luogo: "gellefra" },
      martina: { t: "Ruota panoramica al Wantermaart: la città dall'alto, di sera.", luogo: "gellefra" },
      angelo: { t: "Pattinaggio al Wanterpark (venerdì fino alle 22:00), poi Gromperekichelcher e vin brulé.", luogo: "wanterpark" }
    },
    "2-0": {
      francesco: { t: "Dal finestrino si entra nell'Éislek, il nord del Paese: colline, boschi e valli strette." },
      antonella: { t: "Il bus 181 passa da Diekirch: Café N°12 è interamente senza glutine (vedi il riquadro verde)." },
      angelo: { t: "Un'ora e mezza di viaggio: pisolino strategico prima della salita al castello." }
    },
    "2-1": {
      francesco: { t: "Victor Hugo passò qui l'estate del 1871: la sua casa-museo è giù in paese.", luogo: "hugo" },
      antonella: { t: "La foto classica del castello si fa dal paese, dal ponte sull'Our.", luogo: "hugo" },
      martina: { t: "Il castello dal basso, con le luci di dicembre: foto per la copertina dell'album." },
      angelo: { t: "Salita al castello a piedi: niente seggiovia, a dicembre non funziona. Fa parte del programma sportivo." }
    },
    "2-2": {
      francesco: { t: "La casa di Victor Hugo è aperta il sabato dalle 11:00 alle 17:00.", luogo: "hugo" },
      martina: { t: "Passeggiata in Grand-Rue di Vianden: buon momento per cercare un souvenir." },
      angelo: { t: "Pranzo da Madame Mariannè sul fiume: servizio veloce, perfetto per chi ha fame vera." }
    },
    "2-3": {
      francesco: { t: "Curiosità: l'Auberge Beim Hunn è in uno degli edifici più antichi di Vianden, un tempo la fucina del castello." },
      angelo: { t: "All'Auberge fanno specialità alla griglia sul carbone. Cucina aperta fino alle 22:00." },
      antonella: { t: "Segnalate la celiachia quando prenotate: l'Auberge non pubblica nulla sul senza glutine." }
    },
    "3-1": {
      francesco: { t: "Prima di partire: raccontate al gruppo la curiosità più strana del viaggio." },
      martina: { t: "Ultima foto di gruppo davanti all'hotel: è il gran finale." },
      angelo: { t: "Bilancio del Ministro: quanti massaggi, saune e pattinate? Contate le missioni." },
      antonella: { t: "Scegli la foto più bella del viaggio e mandala nel gruppo." }
    }
  },

  // Missioni personali: da spuntare (restano su questo telefono)
  missioni: {
    francesco: [
      { id: "f0a", giorno: 0, testo: "Trova la volpe Renert in Place Guillaume II" },
      { id: "f0b", giorno: 0, testo: "Visita il Lëtzebuerg City Museum (giovedì aperto fino alle 20:00)", luogo: "citymuseum" },
      { id: "f1a", giorno: 1, testo: "Scopri a cosa servirono le casematte del Bock nella Seconda guerra mondiale" },
      { id: "f1b", giorno: 1, testo: "Assaggia un piatto tipico lussemburghese" },
      { id: "f2a", giorno: 2, testo: "Trova la casa dove Victor Hugo passò l'estate del 1871", luogo: "hugo" },
      { id: "f2b", giorno: 2, testo: "Scopri cos'era l'Auberge Beim Hunn prima di diventare un ristorante" },
      { id: "f3a", giorno: 3, testo: "Racconta al gruppo la curiosità più strana del viaggio" }
    ],
    antonella: [
      { id: "a0a", giorno: 0, testo: "Foto delle vetrate colorate della cattedrale" },
      { id: "a0b", giorno: 0, testo: "Pranzo senza glutine da Beim Renert o Girotondo" },
      { id: "a1a", giorno: 1, testo: "Selfie dal «balcone più bello d'Europa» (Corniche)" },
      { id: "a1b", giorno: 1, testo: "Foto con il cuore gigante del Wanterpark", luogo: "wanterpark" },
      { id: "a2a", giorno: 2, testo: "Foto del castello dal ponte sull'Our", luogo: "hugo" },
      { id: "a2b", giorno: 2, testo: "Spiega la celiachia in francese con la frase dell'app" },
      { id: "a3a", giorno: 3, testo: "Scegli la foto più bella del viaggio" }
    ],
    martina: [
      { id: "m0a", giorno: 0, testo: "Giro di shopping in Grand-Rue", luogo: "grandrue" },
      { id: "m0b", giorno: 0, testo: "Foto del Sapin Royal con il trenino in cima", luogo: "hamilius" },
      { id: "m1a", giorno: 1, testo: "Foto della Gëlle Fra illuminata", luogo: "gellefra" },
      { id: "m1b", giorno: 1, testo: "Giro sulla ruota panoramica del Wantermaart", luogo: "gellefra" },
      { id: "m2a", giorno: 2, testo: "Trova un souvenir a Vianden" },
      { id: "m2b", giorno: 2, testo: "Foto panoramica del castello di Vianden" },
      { id: "m3a", giorno: 3, testo: "Ultima foto di gruppo prima della partenza" }
    ],
    angelo: [
      { id: "g0a", giorno: 0, testo: "Massaggio da Nara Relax & Restore", luogo: "nara" },
      { id: "g0b", giorno: 0, testo: "Primo vin brulé del viaggio ai mercatini" },
      { id: "g1a", giorno: 1, testo: "Un giro di pattinaggio al Wanterpark", luogo: "wanterpark" },
      { id: "g1b", giorno: 1, testo: "Piscina o sauna alla Coque", luogo: "coque" },
      { id: "g2a", giorno: 2, testo: "Sali al castello di Vianden a piedi senza lamentarti" },
      { id: "g2b", giorno: 2, testo: "Grigliata sul carbone all'Auberge Beim Hunn" },
      { id: "g3a", giorno: 3, testo: "Pisolino in aereo: relax fino all'ultimo minuto" }
    ]
  }
};
