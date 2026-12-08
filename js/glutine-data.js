// ============================================================
//  SENZA GLUTINE: locali verificati e suggerimenti per le tappe
//  Ricerca dell'8 dicembre 2026. Fonti: Find Me Gluten Free (FMGF),
//  Google Maps, siti dei locali, Lëtzebuerger Journal (8 gennaio 2026),
//  Luxtoday, ALIG (Association Luxembourgeoise des Intolérants au Gluten).
//  Le date delle recensioni FMGF sono ricavate da "x settimane/mesi fa"
//  e quindi approssimate.
//
//  Categorie:
//   A = locale interamente senza glutine
//   B = esperienza con i celiaci documentata (procedure, formazione ALIG,
//       recensioni recenti di persone celiache)
//   C = opzioni senza glutine non verificate: solo sulla mappa, da chiedere
//  Solo A e B compaiono nei suggerimenti delle tappe.
//
//  Orari: indice del giorno come Date.getDay() (0 = domenica).
//  Tempi a piedi: calcolati su Google Maps l'8 dicembre 2026.
// ============================================================

const GLUTINE = {
  aggiornato: "8 dicembre 2026",

  frase: {
    fr: "Je suis atteinte de la maladie cœliaque. Je dois suivre un régime strict sans gluten. Même de petites quantités de gluten peuvent me rendre malade. Pouvez-vous garantir une préparation sans contamination croisée, avec des ustensiles, des surfaces de travail et une friteuse séparés ?",
    it: "Sono celiaca. Devo seguire una dieta rigorosamente senza glutine. Anche piccole quantità di glutine possono farmi stare male. Potete garantire una preparazione senza contaminazione, con utensili, piani di lavoro e friggitrice separati?"
  },

  categorie: {
    A: { nome: "Interamente senza glutine", breve: "100% senza glutine", classe: "gf-a" },
    B: { nome: "Esperienza con i celiaci documentata", breve: "Esperienza con celiaci", classe: "gf-b" },
    C: { nome: "Opzioni senza glutine da verificare", breve: "Da verificare", classe: "gf-c" }
  },

  locali: {
    // ---------------- Categoria A ----------------
    glufree: {
      nome: "GluFree Pancake", cat: "A", cucina: "Pancake, crêpes e brunch",
      indirizzo: "80 Rue de Bonnevoie, Bonnevoie, Lussemburgo", pos: [49.5996254, 6.137094],
      tel: "+352 661 242 401", sito: "",
      orari: { 0: [["10:00", "18:00"]], 1: [], 2: [], 3: [["10:00", "17:00"]], 4: [["10:00", "17:00"]], 5: [["10:00", "17:00"]], 6: [["10:00", "18:00"]] },
      descrizione: "Piccolo locale di pancake e brunch, dolce e salato, aperto nel giugno 2024. Tutto il menu è senza glutine.",
      piatti: ["Pancake dolci e salati", "Crêpes", "Piatti da brunch"],
      contaminazione: "La titolare dichiara su Find Me Gluten Free che l'intero menu è senza glutine: usa farine certificate e pane di un laboratorio senza glutine certificato in Belgio. Al Lëtzebuerger Journal ha spiegato che il Ministero della Salute controlla le tracce di glutine e rilascia una lettera, che però non è una certificazione ufficiale.",
      alig: "Non risulta nell'elenco ALIG che abbiamo potuto consultare.",
      recensioni: [
        { quando: "novembre – inizio dicembre 2026", fonte: "Find Me Gluten Free", testo: "Numerose recensioni di persone celiache: nessun sintomo dopo il pasto. Circa 98 recensioni in totale, 76 recenti." },
        { quando: "8 gennaio 2026", fonte: "Lëtzebuerger Journal", testo: "Articolo sui locali senza glutine: la titolare Sandra Tinelli racconta che in cucina entra solo materiale senza glutine." }
      ],
      perche: ["Tutto il menu è senza glutine, quindi non c'è un'alternativa \"normale\" da cui contaminarsi.", "Molte recensioni recenti di persone celiache, tutte senza sintomi.", "12 minuti a piedi dalla Gare Centrale."],
      daConfermare: ["Chiuso lunedì e martedì: giovedì e venerdì apre alle 10:00, nel weekend fino alle 18:00.", "Se ordinate bevande o prodotti confezionati, chiedete comunque."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" },
        { nome: "Lëtzebuerger Journal, 8 gennaio 2026", url: "https://journal.lu" }
      ],
      cerca: "GluFree Pancake 80 Rue de Bonnevoie Luxembourg"
    },

    chambelland: {
      nome: "Chambelland", cat: "A", cucina: "Panetteria e caffè senza glutine",
      indirizzo: "2 Rue de la Grève, Gare, Lussemburgo", pos: [49.6058153, 6.1286744],
      tel: "+352 27 93 59 49", sito: "https://www.chambelland.com",
      orari: { 0: [["08:00", "17:30"]], 1: [["07:30", "19:00"]], 2: [["07:30", "19:00"]], 3: [["07:30", "19:00"]], 4: [["07:30", "19:00"]], 5: [["07:30", "19:00"]], 6: [["07:30", "19:00"]] },
      descrizione: "Panetteria francese specializzata nel senza glutine (farine di riso e grano saraceno). Pane, dolci e un piccolo menu da caffè.",
      piatti: ["Pane e viennoiserie", "Dolci", "Zuppe, crêpes, panini e insalate"],
      contaminazione: "Find Me Gluten Free e Paperjam la descrivono come panetteria interamente senza glutine.",
      alig: "Non verificato.",
      recensioni: [
        { quando: "settembre – fine novembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni recenti di persone celiache senza sintomi (103 recensioni in totale)." }
      ],
      perche: ["Panetteria interamente senza glutine.", "Aperta anche la domenica e dalle 7:30 nei giorni feriali: utile per comprare pane o un panino da portare via."],
      daConfermare: ["Dalla Gare Centrale sono circa 16 minuti a piedi (1,1 km): conviene solo se avete tempo."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" },
        { nome: "Sito Chambelland", url: "https://www.chambelland.com" }
      ],
      cerca: "Chambelland 2 Rue de la Grève Luxembourg"
    },

    akor: {
      nome: "AKOR café", cat: "A", cucina: "Caffè, colazioni e pranzi leggeri",
      indirizzo: "3 Rue de Strasbourg, Gare, Lussemburgo", pos: [49.6014068, 6.1323522],
      tel: "+352 40 96 74 695", sito: "",
      orari: { 0: [], 1: [["08:00", "16:00"]], 2: [["08:00", "16:00"]], 3: [["08:00", "16:00"]], 4: [["08:00", "16:00"]], 5: [["08:00", "16:00"]], 6: [["09:00", "17:00"]] },
      descrizione: "Caffè vicino alla stazione, nato da persone celiache per persone celiache.",
      piatti: ["Colazioni", "Dolci", "Pranzi leggeri"],
      contaminazione: "Il titolare dichiara su Find Me Gluten Free che il locale è al 100% senza glutine e che non c'è rischio di contaminazione.",
      alig: "Non verificato.",
      recensioni: [
        { quando: "giugno – inizio dicembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni recenti di persone celiache, tutte positive." },
        { quando: "circa 2023", fonte: "Find Me Gluten Free", testo: "Due recensioni più vecchie segnalavano che alcuni prodotti contenevano glutine o potevano averne tracce, in particolare i dolci." }
      ],
      perche: ["Dichiarato interamente senza glutine dal titolare, con recensioni recenti positive di persone celiache.", "8 minuti a piedi dalla Gare Centrale, dove arriva il bus 29 dall'hotel."],
      daConfermare: ["Per prudenza chiedete dei dolci: le segnalazioni negative risalgono a circa tre anni fa.", "Domenica chiuso."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "AKOR café 3 Rue de Strasbourg Luxembourg"
    },

    cafe12: {
      nome: "Café N°12", cat: "A", cucina: "Caffè, colazioni, brunch e dolci",
      indirizzo: "12 Rue St-Antoine, Diekirch", pos: [49.869467, 6.1590153],
      tel: "+352 661 875 334", sito: "https://cafeno12.lu",
      orari: { 0: [["09:30", "16:00"]], 1: [], 2: [["08:30", "17:00"]], 3: [["08:30", "17:00"]], 4: [["08:30", "17:00"]], 5: [["08:30", "17:00"]], 6: [["09:30", "16:00"]] },
      descrizione: "Caffè di Diekirch, lungo la strada per Vianden. Paperjam lo descrive come 100% senza glutine.",
      piatti: ["Colazioni", "Brunch", "Dolci"],
      contaminazione: "Find Me Gluten Free lo segnala come locale dedicato al senza glutine.",
      alig: "Non verificato.",
      recensioni: [
        { quando: "agosto – settembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni di persone celiache senza sintomi (39 recensioni in totale)." },
        { quando: "recensione più vecchia", fonte: "Find Me Gluten Free", testo: "Il latte d'avena usato non era senza glutine." }
      ],
      perche: ["Interamente senza glutine e proprio sulla strada per Vianden: il bus 181 ferma a DIEKIRCH, Altersheem (alle 10:02 con la coincidenza delle 8:48), a 6 minuti a piedi.", "A Vianden non abbiamo trovato locali verificati: è l'occasione per mangiare tranquilli o prendere qualcosa per la giornata."],
      daConfermare: ["Chiedete se le bevande vegetali (latte d'avena) sono senza glutine.", "Se scendete a Diekirch, controllate l'orario del bus successivo per Vianden.", "Il numero di telefono è quello di Google Maps; Find Me Gluten Free ne riporta un altro."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/diekirch" },
        { nome: "Sito Café N°12", url: "https://cafeno12.lu" }
      ],
      cerca: "Café N°12 12 Rue St-Antoine Diekirch"
    },

    // ---------------- Categoria B ----------------
    girotondo: {
      nome: "Girotondo", cat: "B", cucina: "Italiana: pizza e pasta",
      indirizzo: "16 Rue des Bains, Ville-Haute, Lussemburgo", pos: [49.6133049, 6.1275552],
      tel: "+352 28 86 22", sito: "https://www.girotondo.lu",
      orari: { 0: [["11:00", "16:30"], ["18:30", "23:00"]], 1: [["12:00", "14:30"], ["18:30", "22:30"]], 2: [["12:00", "14:30"], ["18:30", "23:00"]], 3: [["12:00", "14:30"], ["18:30", "23:00"]], 4: [["12:00", "14:30"], ["18:30", "23:00"]], 5: [["12:00", "14:30"], ["18:30", "23:00"]], 6: [["12:00", "14:30"], ["18:30", "23:00"]] },
      descrizione: "Ristorante italiano in città alta, tra i più citati dalle persone celiache in Lussemburgo.",
      piatti: ["Pizza senza glutine", "Pasta senza glutine", "Tiramisù e torta caprese senza glutine"],
      contaminazione: "Secondo le segnalazioni su Find Me Gluten Free hanno un forno separato per la pizza senza glutine (18 segnalazioni), pentola e acqua separate per la pasta (6), uno spazio dedicato in cucina (10) e personale preparato (17).",
      alig: "Non verificato.",
      recensioni: [
        { quando: "agosto – inizio dicembre 2026", fonte: "Find Me Gluten Free", testo: "Molte recensioni di persone celiache senza sintomi (81 recensioni in totale)." },
        { quando: "settembre 2026", fonte: "Find Me Gluten Free", testo: "Un cameriere nuovo ha servito per errore la versione con glutine a una persona celiaca, che ha avuto sintomi." },
        { quando: "agosto 2026", fonte: "Find Me Gluten Free", testo: "Una segnalazione di sintomi lievi." }
      ],
      perche: ["Forno separato e procedure per la pizza e la pasta senza glutine, confermati da molte segnalazioni.", "Molte recensioni recenti positive di persone celiache."],
      daConfermare: ["Dite chiaramente al momento dell'ordine che si tratta di celiachia e ricontrollate il piatto quando arriva: a settembre c'è stato uno scambio di piatti.", "Prenotate, soprattutto a cena."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" },
        { nome: "Sito Girotondo", url: "https://www.girotondo.lu" }
      ],
      cerca: "Girotondo 16 Rue des Bains Luxembourg"
    },

    waffle: {
      nome: "The Waffle Atelier", cat: "B", cucina: "Waffle e crêpes",
      indirizzo: "29 Avenue Monterey, Ville-Haute, Lussemburgo", pos: [49.6102755, 6.1258668],
      tel: "", sito: "",
      orari: { 0: [], 1: [["08:30", "18:00"]], 2: [["08:30", "18:00"]], 3: [["08:30", "18:00"]], 4: [["08:30", "18:00"]], 5: [["08:30", "18:00"]], 6: [["12:30", "18:00"]] },
      descrizione: "Piccolo locale di waffle e crêpes a un minuto dalla fermata del tram Hamilius.",
      piatti: ["Waffle senza glutine", "Crêpes senza glutine"],
      contaminazione: "Su Find Me Gluten Free le persone celiache riportano che waffle e crêpes sono tutti senza glutine, con piastra dedicata (13 segnalazioni) e spazio separato in cucina (11). I dolci con glutine sono tenuti in una zona a parte.",
      alig: "Non verificato.",
      recensioni: [
        { quando: "ottobre – inizio dicembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni di persone celiache positive (23 recensioni in totale)." }
      ],
      perche: ["Piastra dedicata e personale preparato secondo le segnalazioni di persone celiache.", "A un minuto da Hamilius: è sulla strada sia giovedì sia venerdì mattina."],
      daConfermare: ["Alcune guarnizioni non sono senza glutine: chiedete prima di sceglierle.", "Non abbiamo trovato telefono né sito: per domande andate sul posto o su Google Maps."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "The Waffle Atelier 29 Avenue Monterey Luxembourg"
    },

    notaro: {
      nome: "Notaro", cat: "B", cucina: "Italiana",
      indirizzo: "149 Rue de la Tour Jacob, Clausen, Lussemburgo", pos: [49.6111685, 6.1409135],
      tel: "+352 42 30 70", sito: "https://www.notaro.lu",
      orari: { 0: [["12:00", "14:00"], ["19:00", "22:00"]], 1: [], 2: [], 3: [["12:00", "14:00"], ["19:00", "22:00"]], 4: [["12:00", "14:00"], ["19:00", "22:00"]], 5: [["12:00", "14:00"], ["19:00", "22:00"]], 6: [["19:00", "22:00"]] },
      descrizione: "Ristorante italiano sotto il Bock, già tra le vostre idee per la cena di venerdì.",
      piatti: ["Pasta senza glutine"],
      contaminazione: "Su Find Me Gluten Free una persona ha riportato che hanno procedure per evitare la contaminazione (circa un anno fa).",
      alig: "Compare tra i ristoranti formati dall'ALIG (dato letto nei risultati di ricerca: il sito dell'ALIG non si apre in modo automatico).",
      recensioni: [
        { quando: "fine 2025", fonte: "Find Me Gluten Free", testo: "Procedure per evitare la contaminazione." },
        { quando: "marzo 2026", fonte: "Find Me Gluten Free", testo: "Non fanno più la pizza senza glutine; niente pane senza glutine." }
      ],
      perche: ["Formazione ALIG sulla celiachia.", "6 minuti a piedi da Mousel's Cantine: alternativa per il pranzo di venerdì."],
      daConfermare: ["La pizza senza glutine non c'è più: ci si orienta sulla pasta.", "Le recensioni sul senza glutine non sono recentissime: chiedete al telefono o alla prenotazione.", "Chiuso lunedì e martedì; sabato solo a cena."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" },
        { nome: "Sito Notaro", url: "https://www.notaro.lu" }
      ],
      cerca: "Notaro 149 Rue de la Tour Jacob Luxembourg"
    },

    renert: {
      nome: "Beim Renert", cat: "B", etichetta: "Formazione ALIG, poche prove", cucina: "Lussemburghese, piatti del giorno",
      indirizzo: "20 Place Guillaume II, Ville-Haute, Lussemburgo", pos: [49.610944, 6.13013],
      tel: "+352 28 22 50 22", sito: "https://www.beimrenert.lu",
      orari: { 0: [], 1: [], 2: [["12:00", "14:00"]], 3: [["12:00", "14:00"]], 4: [["12:00", "14:00"]], 5: [["12:00", "14:00"]], 6: [["12:00", "14:00"]] },
      orariNota: "Orari della cucina; il bar è aperto martedì–sabato dalle 10:00 all'1:00.",
      descrizione: "Brasserie su Place Guillaume II con un menu della settimana. Sul sito chiedono di segnalare le allergie alla prenotazione.",
      piatti: ["Menu della settimana con allergeni indicati: per l'8–12 dicembre la Bouneschlupp (zuppa di fagiolini) riporta solo il sedano"],
      contaminazione: "Nessuna informazione pubblica sulle procedure in cucina.",
      alig: "Risulta formato dall'ALIG (dato letto nei risultati di ricerca; la visita dell'ALIG risale al 2015).",
      recensioni: [],
      recensioniNota: "Non abbiamo trovato recensioni di persone celiache.",
      perche: ["Formazione ALIG e allergeni indicati per ogni piatto del menu della settimana.", "A 3 minuti a piedi da Bistrot Presse."],
      daConfermare: ["Evidenze limitate: nessuna recensione di persone celiache.", "L'elenco degli allergeni online non basta da solo: alcuni piatti con salsa alla birra risultano senza glutine. Confermate sul posto.", "Cucina aperta solo a pranzo, 12:00–14:00. Prenotate segnalando la celiachia."],
      fonti: [{ nome: "Sito Beim Renert (menu della settimana)", url: "https://www.beimrenert.lu" }],
      cerca: "Beim Renert 20 Place Guillaume II Luxembourg"
    },

    locanda: {
      nome: "La Locanda (Hotel Pax)", cat: "B", cucina: "Italiana",
      indirizzo: "121 Route de Thionville, Lussemburgo", pos: [49.5903359, 6.1413468],
      tel: "+352 48 25 63", sito: "https://www.hotelpax.lu",
      orari: { 0: [], 1: [], 2: [["11:30", "14:00"], ["18:00", "22:00"]], 3: [["11:30", "14:00"], ["18:00", "22:00"]], 4: [["11:30", "14:00"], ["18:00", "22:00"]], 5: [["11:30", "14:00"], ["18:00", "22:00"]], 6: [["11:30", "14:00"], ["18:00", "22:00"]] },
      descrizione: "Ristorante italiano dell'Hotel Pax, a sud della stazione: lontano dall'itinerario.",
      piatti: ["Pizza senza glutine (da chiedere alla prenotazione)", "Pane, lasagne e tiramisù senza glutine"],
      contaminazione: "Formazione ALIG. Le persone celiache riportano che la pizza senza glutine va richiesta quando si prenota (supplemento di 3 €).",
      alig: "Risulta formato dall'ALIG.",
      recensioni: [
        { quando: "giugno – novembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni positive di persone celiache." },
        { quando: "fine 2025", fonte: "Find Me Gluten Free", testo: "Due segnalazioni di reazioni forti." }
      ],
      perche: ["Formazione ALIG e recensioni recenti positive."],
      daConfermare: ["Due reazioni forti segnalate circa un anno fa.", "Lontano dall'itinerario: è solo sulla mappa."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "La Locanda Hotel Pax 121 Route de Thionville Luxembourg"
    },

    casita: {
      nome: "Taqueria Casita", cat: "B", etichetta: "Poche recensioni", cucina: "Messicana: tacos",
      indirizzo: "23 Rue St-Ulric, Grund, Lussemburgo", pos: [49.6077711, 6.1361905],
      tel: "+352 20 22 15 37", sito: "",
      orari: { 0: [["12:00", "15:00"]], 1: [], 2: [["18:00", "22:00"]], 3: [["18:00", "22:00"]], 4: [["18:00", "22:00"]], 5: [["12:00", "14:00"], ["18:00", "22:00"]], 6: [["12:00", "15:30"], ["17:00", "22:00"]] },
      descrizione: "Piccola taqueria nel Grund. Le tortillas di mais rendono quasi tutto il menu senza glutine.",
      piatti: ["Tacos con tortillas di mais (tranne quello ai funghi)"],
      contaminazione: "Su Find Me Gluten Free: quasi tutto senza glutine tranne il taco ai funghi, personale informato sulla celiachia.",
      alig: "Non verificato.",
      recensioni: [
        { quando: "agosto – settembre 2026", fonte: "Find Me Gluten Free", testo: "Quasi tutto il menu è senza glutine e il personale conosce la celiachia." }
      ],
      perche: ["Personale informato sulla celiachia e menu quasi tutto senza glutine.", "10 minuti a piedi dai mercatini di Place Guillaume II."],
      daConfermare: ["Poche recensioni: confermate sul posto.", "Il taco ai funghi contiene glutine.", "Giovedì apre solo alle 18:00."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "Taqueria Casita 23 Rue St Ulric Luxembourg"
    },

    // ---------------- Categoria C: solo sulla mappa ----------------
    persian: {
      nome: "Persian Foodbox Hamilius", cat: "C", cucina: "Persiana",
      indirizzo: "21 Rue Aldringen, Ville-Haute, Lussemburgo", pos: [49.6116138, 6.1270479],
      tel: "+352 28 77 12 77", sito: "https://www.persianfoodbox.com",
      orari: { 0: [], 1: [["10:30", "16:00"]], 2: [["10:30", "16:00"]], 3: [["10:30", "21:45"]], 4: [["10:30", "21:45"]], 5: [["10:30", "21:45"]], 6: [] },
      descrizione: "Cucina persiana da asporto e al tavolo vicino a Hamilius.",
      piatti: ["Secondo alcune recensioni e Kachen.lu i piatti sono senza glutine e senza lattosio"],
      contaminazione: "Nessuna informazione dal locale sulla contaminazione.",
      alig: "Non verificato.",
      recensioni: [{ quando: "2024 – settembre 2026", fonte: "Find Me Gluten Free", testo: "Recensioni che dicono che il cibo è senza glutine, ma nessuna recente di una persona celiaca." }],
      perche: [],
      daConfermare: ["Mancano conferme da persone celiache e dal locale: chiedete prima di ordinare."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "Persian Foodbox Hamilius 21 Rue Aldringen Luxembourg"
    },
    beet: {
      nome: "Beet", cat: "C", cucina: "Vegetale",
      indirizzo: "26 Place Guillaume II, Lussemburgo", pos: [49.6107935, 6.129937],
      tel: "+352 26 20 13 75", sito: "https://www.beet.lu",
      orari: { 0: [], 1: [], 2: [["11:30", "21:30"]], 3: [["11:30", "21:30"]], 4: [["11:30", "21:30"]], 5: [["11:30", "21:30"]], 6: [["11:30", "21:30"]] },
      descrizione: "Ristorante vegetale su Place Guillaume II.",
      piatti: ["Opzioni senza glutine"],
      contaminazione: "Il menu avverte che in cucina si usa glutine. Friggitrice dedicata secondo 4 segnalazioni; una recensione negativa di circa due anni fa.",
      alig: "Non verificato.", recensioni: [], perche: [],
      daConfermare: ["In cucina si lavora anche con glutine: chiedete come preparano i piatti."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "Beet 26 Place Guillaume II Luxembourg"
    },
    urban: {
      nome: "Urban Bar & Restaurant", cat: "C", cucina: "Pub, burger",
      indirizzo: "2 Rue de la Boucherie, Lussemburgo", pos: [49.6114224, 6.1325502],
      tel: "+352 26 47 85 78", sito: "https://www.urban.lu",
      orari: { 0: [["10:30", "01:00"]], 1: [["10:30", "01:00"]], 2: [["10:30", "01:00"]], 3: [["10:30", "01:00"]], 4: [["10:30", "01:00"]], 5: [["10:30", "03:00"]], 6: [["10:30", "03:00"]] },
      descrizione: "Pub vicino al Palazzo Granducale.",
      piatti: ["Alcune opzioni senza glutine"],
      contaminazione: "Niente friggitrice dedicata; un avviso sulla contaminazione circa un anno fa.",
      alig: "Non verificato.", recensioni: [], perche: [],
      daConfermare: ["Niente friggitrice separata: evitate i fritti."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "Urban Bar 2 Rue de la Boucherie Luxembourg"
    },
    mesaverde: {
      nome: "Mesa Verde", cat: "C", cucina: "Vegetariana",
      indirizzo: "11 Rue du St-Esprit, Lussemburgo", pos: [49.609046, 6.13349],
      tel: "+352 46 41 26", sito: "",
      orari: { 0: [], 1: [], 2: [["18:00", "23:00"]], 3: [["18:00", "23:00"]], 4: [["11:45", "14:00"], ["18:00", "23:00"]], 5: [["11:45", "14:00"], ["18:00", "23:00"]], 6: [["12:00", "15:00"], ["18:00", "23:00"]] },
      descrizione: "Ristorante vegetariano vicino alla Corniche.",
      piatti: ["Opzioni senza glutine secondo Luxtoday"],
      contaminazione: "Nessuna informazione.", alig: "Non verificato.", recensioni: [], perche: [],
      daConfermare: ["Nessuna recensione di persone celiache trovata."],
      fonti: [{ nome: "Luxtoday", url: "https://luxtoday.lu" }],
      cerca: "Mesa Verde 11 Rue du St-Esprit Luxembourg"
    },
    umplateau: {
      nome: "Um Plateau", cat: "C", cucina: "Brasserie",
      indirizzo: "6 Plateau Altmünster, Lussemburgo", pos: [49.6125346, 6.1400636],
      tel: "+352 26 47 84 26", sito: "",
      orari: { 0: [], 1: [["12:00", "15:30"], ["18:30", "01:00"]], 2: [["12:00", "15:30"], ["18:30", "01:00"]], 3: [["12:00", "15:30"], ["18:30", "01:00"]], 4: [["12:00", "15:30"], ["18:30", "01:00"]], 5: [["12:00", "15:30"], ["18:30", "01:00"]], 6: [["18:30", "01:00"]] },
      descrizione: "Brasserie sopra Clausen.",
      piatti: ["Alcune opzioni senza glutine"],
      contaminazione: "Due recensioni di circa un anno fa, discordanti: non tutto il personale è preparato.",
      alig: "Non verificato.", recensioni: [], perche: [],
      daConfermare: ["Personale non sempre preparato secondo le recensioni."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" }],
      cerca: "Um Plateau 6 Plateau Altmünster Luxembourg"
    },
    fields: {
      nome: "Fields (Airfield Living)", cat: "C", cucina: "Menu degustazione vegetale",
      indirizzo: "6 Rue de Trèves, Findel", pos: [49.62812, 6.20329],
      tel: "+352 288 395-1", sito: "https://www.airfield.lu",
      orari: { 0: [], 1: [], 2: [], 3: [["12:00", "13:30"], ["19:00", "22:00"]], 4: [["12:00", "13:30"], ["19:00", "22:00"]], 5: [["12:00", "13:30"], ["19:00", "22:00"]], 6: [["12:00", "13:30"], ["19:00", "22:00"]] },
      descrizione: "Ristorante gastronomico nel complesso Airfield Living, dove avete la cena di giovedì.",
      piatti: ["Una recensione riporta un menu senza glutine e senza lattosio"],
      contaminazione: "Nessuna informazione sulle procedure.",
      alig: "Non verificato.",
      recensioni: [{ quando: "fine 2025", fonte: "Find Me Gluten Free", testo: "Una sola recensione di una persona celiaca, positiva." }],
      perche: [],
      daConfermare: ["Una sola recensione: chiedete alla prenotazione se possono preparare un piatto senza glutine senza contaminazione.", "La domenica apre solo a pranzo e solo due domeniche al mese (sito ufficiale)."],
      fonti: [
        { nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/luxembourg" },
        { nome: "Sito Airfield (orari di Fields)", url: "https://www.airfield.lu" }
      ],
      cerca: "Fields Restaurant 6 Rue de Trèves Findel Luxembourg"
    },
    hotstone: {
      nome: "Hot Stone Chalet", cat: "C", cucina: "Carne alla pietra, cozze",
      indirizzo: "37 Rue du Sanatorium, Vianden", pos: [49.9362775, 6.2063187],
      tel: "+352 83 42 69", sito: "",
      orari: { 6: [["10:00", "15:00"], ["18:00", "21:30"]] },
      descrizione: "Ristorante a Vianden, sopra il paese.",
      piatti: ["Bistecca alla pietra", "Cozze con patatine"],
      contaminazione: "Nessuna informazione sulle procedure; chiedete della friggitrice.",
      alig: "Non verificato.",
      recensioni: [{ quando: "novembre 2026", fonte: "Find Me Gluten Free", testo: "Una recensione positiva di una persona celiaca." }],
      perche: [],
      daConfermare: ["Una sola recensione: chiedete se la friggitrice è separata.", "Orari verificati solo per il sabato."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/vianden" }],
      cerca: "Hot Stone Chalet 37 Rue du Sanatorium Vianden"
    },
    fuku: {
      nome: "Restaurant Fuku", cat: "C", cucina: "Asiatica",
      indirizzo: "9 Rue de la Gare, Vianden", pos: [49.9340495, 6.2101403],
      tel: "+352 27 93 25 86", sito: "https://fuku.lu",
      orari: { 0: [["11:30", "14:30"], ["17:30", "22:30"]], 1: [], 2: [["11:30", "14:30"], ["17:30", "22:30"]], 3: [["11:30", "14:30"], ["17:30", "22:30"]], 4: [["11:30", "14:30"], ["17:30", "22:30"]], 5: [["11:30", "14:30"], ["17:30", "22:30"]], 6: [["11:30", "14:30"], ["17:30", "22:30"]] },
      descrizione: "Ristorante asiatico vicino alla fermata del bus di Vianden.",
      piatti: ["Salsa di soia senza glutine"],
      contaminazione: "Personale informato secondo recensioni di uno o due anni fa.",
      alig: "Non verificato.", recensioni: [], perche: [],
      daConfermare: ["Recensioni vecchie di uno o due anni."],
      fonti: [{ nome: "Find Me Gluten Free", url: "https://www.findmeglutenfree.com/lu/vianden" }],
      cerca: "Restaurant Fuku 9 Rue de la Gare Vianden"
    }
  },

  // Locali controllati e scartati (mostrati sotto la mappa, mai suggeriti)
  esclusi: [
    { nome: "Cocottes", motivo: "Le loro FAQ dicono che non possono garantire l'assenza totale di tracce di glutine." },
    { nome: "Chocolate House Nathalie Bonn", motivo: "Contaminazione osservata circa tre mesi fa e una persona celiaca che è stata male." },
    { nome: "Pizzeria Sazio (Grund)", motivo: "La pizza senza glutine cuoce nel forno normale, come avverte il menu." },
    { nome: "Café Camus", motivo: "Chiuso definitivamente (Google Maps)." },
    { nome: "Casa Fabiana", motivo: "Chiuso definitivamente (Google Maps)." },
    { nome: "Glow (Bonnevoie)", motivo: "Opzioni senza glutine, ma solo due recensioni di due o tre anni fa; inoltre è lontano dall'itinerario." },
    { nome: "Nam Cà Phê", motivo: "Recensioni discordanti: a ottobre 2026 una persona segnala che non tutto è senza glutine." }
  ],

  // Suggerimenti per tappa: chiave "giorno-voce" (indici di TRIP.itinerario).
  // fascia = orario in cui avrebbe senso fermarsi; il locale compare solo se
  // è aperto almeno in parte di quella fascia, nella data della tappa.
  tappe: {
    "0-4": { fascia: ["10:30", "11:30"], momento: "colazione o spuntino",
      locali: [{ id: "waffle", da: "fermata Hamilius", min: 1, m: 81 }] },
    "0-6": { fascia: ["12:30", "14:00"], momento: "pranzo",
      locali: [
        { id: "renert", da: "Bistrot Presse", min: 3, m: 230 },
        { id: "girotondo", da: "Bistrot Presse", min: 8, m: 600 }
      ] },
    "0-7": { fascia: ["14:30", "18:00"], momento: "merenda prima del tram",
      nota: "Nel Grund il giovedì pomeriggio non ci sono locali verificati aperti: Taqueria Casita apre solo alle 18:00. Risalendo verso Hamilius per il tram delle 18:15 trovate The Waffle Atelier, aperto fino alle 18:00.",
      locali: [{ id: "waffle", da: "fermata Hamilius", min: 1, m: 81, sullaStrada: true }] },
    "0-9": { fascia: ["19:00", "22:00"], momento: "cena",
      nota: "Per la cena all'Airfield Living non abbiamo trovato informazioni affidabili sulla celiachia. Il ristorante Fields, nello stesso complesso, ha una sola recensione positiva di una persona celiaca (fine 2025). Quando prenotate chiedete se possono preparare un piatto senza glutine senza contaminazione: la frase in francese è qui sotto.",
      locali: [] },
    "1-0": { fascia: ["08:30", "12:00"], momento: "colazione o spuntino",
      locali: [
        { id: "waffle", da: "fermata Hamilius", min: 1, m: 81, sullaStrada: true },
        { id: "akor", da: "Gare Centrale (arrivo del bus 29)", min: 8, m: 550 },
        { id: "glufree", da: "Gare Centrale (arrivo del bus 29)", min: 12, m: 800 }
      ] },
    "1-1": { fascia: ["12:30", "14:00"], momento: "pranzo",
      nota: "Mousel's Cantine non pubblica informazioni sul senza glutine.",
      locali: [{ id: "notaro", da: "Mousel's Cantine", min: 6, m: 400 }] },
    "1-2": { fascia: ["14:30", "17:30"], momento: "merenda",
      locali: [{ id: "waffle", da: "Chemin de la Corniche", min: 12, m: 800 }] },
    "1-3": { fascia: ["18:30", "21:30"], momento: "cena",
      locali: [
        { id: "girotondo", da: "Place Guillaume II", min: 7, m: 500 },
        { id: "casita", da: "Place Guillaume II", min: 10, m: 700 },
        { id: "notaro", da: "Place Guillaume II", min: 20, m: 1500, speciale: "Una delle vostre idee per la cena di venerdì" }
      ] },
    "2-0": { fascia: ["08:00", "11:30"], momento: "colazione o qualcosa per la giornata",
      locali: [
        { id: "cafe12", da: "fermata DIEKIRCH, Altersheem (bus 181)", min: 6, m: 350, sullaStrada: true },
        { id: "akor", da: "Gare Centrale", min: 8, m: 550 }
      ] },
    "2-2": { fascia: ["12:00", "15:00"], momento: "pranzo",
      nota: "A Vianden non abbiamo trovato locali verificati per le persone celiache. Madame Mariannè non pubblica informazioni sul senza glutine: chiedete prima di ordinare. Sulla mappa, attivando «Senza glutine», trovate Hot Stone Chalet e Fuku, con opzioni da verificare.",
      locali: [] },
    "2-3": { fascia: ["18:00", "21:30"], momento: "cena",
      nota: "Anche l'Auberge Aal Veinen Beim Hunn non pubblica informazioni sul senza glutine: segnalate la celiachia quando prenotate.",
      locali: [] }
  }
};
