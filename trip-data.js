// ============================================================
//  DATI DEL VIAGGIO — modifica qui itinerario, luoghi e consigli
//  Tutto ciò che è marcato "DA DEFINIRE" va sostituito con i dati reali.
// ============================================================

const TRIP = {
  titolo: "Lussemburgo con gli amici",
  date: "DA DEFINIRE (es. 10–14 dicembre 2026)",
  alloggio: {
    nome: "ibis budget Luxembourg Aéroport",
    indirizzo: "Route de Trèves, L-2632 Findel, Lussemburgo",
    checkIn: "possibile dalle 15:00. All'arrivo alle 9:10 lasciate i bagagli alla reception",
    checkOut: "entro le 12:00",
    prenotazione: "DA DEFINIRE — numero di conferma"
  },
  partecipanti: ["DA DEFINIRE"],

  // Itinerario giorno per giorno. Ogni voce: ora, titolo, nota, cerca (testo per Google Maps)
  itinerario: [
    {
      giorno: "Giovedì 10 dic",
      titolo: "Arrivo e primo giro in centro",
      intro: "Se oggi segui l'itinerario, all'alba sarai già in volo e a metà mattina in città: il tram gratuito ti porta dritto nel centro. Passeggerai tra Place Guillaume II e la Grand-Rue fino alla cattedrale di Notre-Dame, con le sue vetrate e la cripta dei Granduchi. A pranzo il primo assaggio di cucina lussemburghese, a due passi dal Palazzo Granducale. Se piove molto, il pomeriggio lo passi al caldo nel Natur Musée, giù nel Grund: fossili, minerali, un meteorite e sale interattive dove anche Ludovica può toccare con mano; se invece il cielo si apre, due passi fino all'abbazia di Neumünster. E la sera una cena vera e abbondante, con il primo brindisi del viaggio.",
      voci: [
        { ora: "5:30", titolo: "Ritrovo al garage", nota: "Il ragazzo del garage vi accompagna all'aeroporto di Napoli Capodichino, con arrivo entro le 6:00", cerca: "" },
        { ora: "6:00", titolo: "Aeroporto di Napoli Capodichino", nota: "Solo bagaglio sotto il sedile: niente consegna bagagli, si va dritti ai controlli di sicurezza. Checklist dello zaino nella scheda Guida", cerca: "Aeroporto di Napoli Capodichino" },
        { ora: "7:00", titolo: "Volo Napoli → Lussemburgo", nota: "Arrivo previsto a Findel verso le 9:10", cerca: "" },
        { ora: "circa 9:30", titolo: "Dall'aeroporto all'ibis budget", nota: "Solo bagaglio a mano: niente ritiro bagagli. A piedi dal terminal circa 10 minuti. Lasciate le borse alla reception (circa 10 minuti), poi check-in dalle 15:00. Giovedì è prevista pioggia: portate l'ombrello", cerca: "ibis budget Luxembourg Aéroport" },
        { ora: "10:30", titolo: "Tram T1 dall'aeroporto a Hamilius (centro)", nota: "La fermata è davanti al terminal. Salite sul tram in direzione 'Gasperich, Stadion' e scendete a Hamilius dopo circa 25 minuti. Passa ogni 8–10 minuti, gratuito. Alternativa verificata su Google Maps: dalla fermata Senningerberg, Lou Hemmer (Quai 2, a 74 m dall'hotel) bus 29 direzione 'Hesperange, Cité Um Schlass' fino a Gare Centrale (20 minuti, Mobiliteit), poi tram T1 direzione 'Luxexpo' fino a Hamilius (3 fermate, 5 minuti): circa 35 minuti in tutto", cerca: "Hamilius Luxembourg" },
        { ora: "11:00", titolo: "Centro: Place Guillaume II, Grand-Rue e Cattedrale Notre-Dame", nota: "La cattedrale è aperta dalle 8:00 alle 18:00", cerca: "Cathedrale Notre-Dame Luxembourg" },
        { ora: "12:30", titolo: "Pranzo: Bistrot Presse", nota: "Tradizionale lussemburghese, aperto tutti i giorni 10:00–23:30. Prenotate se possibile", cerca: "Bistrot Presse 24 Rue du Marché-aux-Herbes Luxembourg" },
        { ora: "14:15", titolo: "Natur Musée, il museo di storia naturale", meteo: "Alternativa pioggia",
          nota: "Al coperto, al posto della passeggiata nel Grund, che è spostata a venerdì dopo pranzo. Fossili, minerali, un meteorite e tante sale interattive: nelle recensioni su Google si parla anche degli scivoli, adatto a Ludovica. Giovedì aperto 10:00–18:00 (Google Maps). Ingresso gratuito sotto i 21 anni, quindi Ludovica non paga.\n\nDa Bistrot Presse circa 9 minuti a piedi (650 m), scendendo per la Montée du Grund; con la pioggia forte potete usare l'ascensore gratuito del Plateau du Saint-Esprit. Uscite verso le 17:45 per la cena.",
          seMigliora: "Uscendo dal museo fate due passi qui intorno: l'abbazia di Neumünster è a un minuto e dal ponte sull'Alzette vedete il fiume e le mura (10–15 minuti in tutto). Il giro completo del Grund, con la statua di Melusina, resta per venerdì.",
          cerca: "natur musée 25 Rue Münster Luxembourg" },
        { ora: "18:00", titolo: "Cena: in centro o vicino all'hotel", nota: "Scegli tu: due locali di cucina lussemburghese, uno in città e uno a pochi minuti dall'hotel. Ricordati di prenotare per 5 persone.", cerca: "Café-Restaurant Um Dierfgen 6 Côte d'Eich Luxembourg",
          scelte: [
            { etichetta: "In centro", nome: "Um Dierfgen", indirizzo: "6 Côte d'Eich, città alta", testo: "Dal 1968 cucina di terroir con specialità lussemburghesi e carne del Lussemburgo, piatti abbondanti e ambiente conviviale.", orari: "Giovedì 18:00–22:00, cucina fino alle 21:40", come: "Dal Natur Musée circa 14 minuti a piedi (800 m, in salita). Dopo cena 5 minuti a piedi fino al tram di Hamilius.", tel: "+352 22 61 41", cerca: "Café-Restaurant Um Dierfgen 6 Côte d'Eich Luxembourg", viaggio: "walking" },
            { etichetta: "Vicino all'hotel", nome: "Brasserie Um Eck", indirizzo: "10 Rue Principale, Hostert", testo: "Brasserie di paese fuori dal giro turistico, con specialità lussemburghesi e la lista degli allergeni sul sito.", orari: "Giovedì 18:30–23:00", come: "Dal Natur Musée circa 19 minuti a piedi fino a Hamilius (1,1 km). Prendi il tram per l'hotel verso le 18:15, poi un taxi: circa 10 minuti, 4,3 km. Puoi chiedere alla reception di chiamarlo.", tel: "+352 34 19 19", prenota: "https://www.umeck.lu", cerca: "Brasserie Um Eck 10 Rue Principale Hostert Niederanven", viaggio: "driving", alternativa: true }
          ] },
        { ora: "verso le 20:00", titolo: "Tram di rientro all'hotel", nota: "Da Um Dierfgen alla fermata Hamilius sono 5 minuti a piedi (400 m). Tram in direzione 'Findel - Luxembourg Airport' (circa 25 minuti, passa ogni 8–10 minuti), poi a piedi fino all'hotel (circa 10 minuti). Check-in dalle 15:00, bagagli dalla reception. Se scegli Um Eck, prendi il tram da Hamilius verso le 18:15 e dall'hotel il taxi. Alternativa al tram: T1 fino a Gare Centrale e poi bus 29 fino a Senningerberg, Lou Hemmer, davanti all'hotel (circa 30–35 minuti)", cerca: "ibis budget Luxembourg Aéroport" }
      ]
    },
    {
      giorno: "Venerdì 11 dic",
      titolo: "Città alta e fortificazioni",
      intro: "Oggi entri nel cuore di roccia della città: le Casematte del Bock sono un labirinto di gallerie scavate nella pietra, con feritoie che si affacciano sulla valle. Poi scendi verso il fiume per un pranzo da trattoria, con kniddelen e salsicce al vino, e da lì passeggi nel Grund, tra case di pietra, ponticelli, l'abbazia di Neumünster e la sirena Melusina. Nel pomeriggio risali sul Chemin de la Corniche, «il balcone più bello d'Europa», con i tetti e le mura sotto di te. E quando fa buio la città si accende: mercatini, vin brulé e le luci di Winterlights.",
      voci: [
        { ora: "mattina", titolo: "Casematte del Bock", nota: "Gallerie scavate nella roccia, in Montée de Clausen. Orari e prezzi nella scheda Attrazioni. Dall'hotel: bus 29 dalla fermata Senningerberg, Lou Hemmer (Quai 2, a 74 m) direzione 'Hesperange, Cité Um Schlass' fino a Gare Centrale (20 minuti, Mobiliteit), poi tram T1 direzione 'Luxexpo' fino a Hamilius (3 fermate, 5 minuti) e a piedi al Bock", cerca: "Bock Casemates Luxembourg" },
        { ora: "12:30", titolo: "Pranzo: Mousel's Cantine", nota: "Nel Grund: dal Bock circa 8 minuti a piedi (600 m), in discesa lungo la Montée de Clausen. Cucina tradizionale. Aperto lunedì–sabato 11:45–14:00 e 18:00–22:00", cerca: "Restaurant Mousel's Cantine 46 Montée de Clausen Luxembourg" },
        { ora: "14:00", titolo: "Passeggiata nel Grund", nota: "Da Mousel's Cantine circa 11 minuti a piedi (750 m), quasi in piano lungo il fiume, fino all'abbazia di Neumünster. Attraversato il ponte sull'Alzette, in circa 5 minuti siete alla statua di Melusina in Rue Plaetis, tra le case di pietra lungo il fiume. Con calma circa un'ora: verso le 15:15 si sale alla Corniche", cerca: "Neimënster Luxembourg" },
        { ora: "verso le 15:15", titolo: "Chemin de la Corniche", nota: "Dalla statua di Melusina circa 6 minuti a piedi (350 m), in salita per Rue Sosthène Weis. Dal Bock invece sono 5 minuti quasi in piano. Il sole tramonta verso le 16:30", cerca: "Chemin de la Corniche Luxembourg" },
        { ora: "sera", titolo: "Mercatini / luci natalizie", nota: "Winterlights fino al 3 gennaio 2027. Orari nella scheda Attrazioni", cerca: "Luxembourg City Christmas market" }
      ]
    },
    {
      giorno: "Sabato 12 dic",
      titolo: "Vianden: castello e paese",
      intro: "Oggi si va a nord, tra le colline e i boschi delle Ardenne lussemburghesi. A Vianden il castello compare all'improvviso, arroccato sopra il paese: sale, torri e cammini di ronda con secoli di storia. Scendendo verso il fiume Our trovi vicoli di pietra, la casa dove soggiornò Victor Hugo e un pranzo sulla riva. La sera ceni in una locanda di paese, tra grigliate e cucina tradizionale, prima di rientrare in città.",
      voci: [
        { ora: "8:48", titolo: "Bus 223, treno per Ettelbruck e bus 181 per Vianden", nota: "Coincidenza verificata su Mobiliteit, circa 1 ora e 30 in tutto. 8:48 bus 223 dalla fermata Senningerberg, Lou Hemmer (Quai 2, a 74 m dall'hotel) direzione 'Bonnevoie, Lycée Bouneweg' fino a Luxembourg, Gare Rocade (14 minuti); a piedi alla stazione (circa 8 minuti, 390 m). 9:16 treno IC 5331 direzione Gouvy, binario 3, fino a Ettelbruck (arrivo 9:43). 9:53 bus 181 direzione 'Eisenbach' dalla Gare routière di Ettelbruck, Quai D (3 minuti a piedi dal treno); arrivo a Vianden, Gare alle 10:18. Il treno IC passa ogni 2 ore: se perdete questa coincidenza cercate la successiva su Mobiliteit", cerca: "" },
        { ora: "mattina", titolo: "Castello di Vianden", nota: "Aperto dalle 10:00. Ultimo ingresso 30 minuti prima della chiusura", cerca: "Vianden Castle" },
        { ora: "pomeriggio", titolo: "Passeggiata nel paese e pranzo", nota: "Pranzo da Madame Mariannè, vedi scheda Luoghi", cerca: "Vianden Luxembourg" },
        { ora: "sera", titolo: "Cena a Vianden e rientro", nota: "Cena all'Auberge Aal Veinen Beim Hunn (cucina 18:00–22:00). Rientro con bus 181, treno e bus 29 (Mobiliteit): partenza da Vianden alle 20:36 con arrivo alle 22:15, oppure alle 21:36 con arrivo alle 23:15. L'ultima corsa parte alle 22:36 e arriva alle 0:13", cerca: "Auberge Aal Veinen Beim Hunn Vianden" }
      ]
    },
    {
      giorno: "Domenica 13 dic",
      titolo: "Rientro",
      intro: "Ultima mattina: colazione con calma, ma non troppa, e una breve passeggiata fino al terminal. Mentre l'aereo decolla, prova a scegliere il ricordo più bello del viaggio: tra castelli, gallerie nella roccia e luci di Natale non sarà facile.",
      voci: [
        { ora: "7:00 circa", titolo: "Sveglia e colazione in hotel", nota: "Colazione in hotel prima della partenza", cerca: "" },
        { ora: "verso le 8:15", titolo: "Partenza dall'hotel per l'aeroporto", nota: "Check-out entro le 12:00. A piedi circa 10 minuti fino al terminal (arrivo circa 8:25). In alternativa, bus 29 dalla fermata Senningerberg, Lou Hemmer, Quai 1: parte alle 8:15 e arriva all'aeroporto alle 8:17 (corsa successiva 8:45 → 8:47, Mobiliteit). Chiedete in reception se c'è la navetta gratuita", cerca: "ibis budget Luxembourg Aéroport" },
        { ora: "10:10", titolo: "Volo per Napoli", nota: "Verificate sul sito easyJet l'anticipo consigliato per il check-in e il bagaglio", cerca: "Aeroporto di Lussemburgo" }
      ]
    }
  ],

  // Luoghi da segnare sulla mappa (usati nella scheda "Luoghi")
  luoghi: [
    { nome: "Place Guillaume II", tipo: "Piazza centrale", note: "Punto di ritrovo facile da raggiungere", cerca: "Place Guillaume II Luxembourg" },
    { nome: "Stazione centrale", tipo: "Trasporti", note: "Bus e treni", cerca: "Gare de Luxembourg" },
    { nome: "Ristorante — DA DEFINIRE", tipo: "Cena", note: "Indirizzo e orario prenotazione", cerca: "" }
  ],

  // Consigli pratici (da verificare prima della partenza)
  consigli: [
    { categoria: "Trasporti", testo: "Verifica sul sito ufficiale se i mezzi pubblici sono ancora gratuiti per tutti (fino a oggi lo erano) e scarica l'app dei trasporti." },
    { categoria: "Trasporti", testo: "In città molti tratti sono in salita o a gradini: scegli scarpe comode." },
    { categoria: "Lingue", testo: "Si parla lussemburghese, francese e tedesco; l'inglese è molto diffuso." },
    { categoria: "Soldi", testo: "Valuta: euro. Porta comunque una carta, molti posti accettano carte." },
    { categoria: "Meteo", testo: "A dicembre fa freddo e può ghiacciare: strati, guanti e giacca impermeabile." },
    { categoria: "Shopping", testo: "Molti negozi chiudono presto la domenica: controlla prima gli orari." }
  ],

  // Cose da portare (checklist, lo stato viene salvato su questo dispositivo)
  daPortare: [
    "Documento d'identità valido",
    "Caricabatterie e power bank",
    "Scarpe comode e impermeabile",
    "Guanti e cappello",
    "Farmaci personali",
    "Copia offline dei biglietti (già caricati in app)"
  ],

  // Meteo: previsione salvata a mano (le app ospitate non possono collegarsi a servizi meteo esterni)
  meteo: {
    aggiornato: "6 dicembre 2026",
    link: "https://www.windy.com/49.612/6.132",
    giorni: [
      { giorno: "Dom 6 dic", max: 2.5, min: -3.7, prob: 10, tipo: "pioggia leggera", nota: "" },
      { giorno: "Lun 7 dic", max: 0.0, min: -3.1, prob: 10, tipo: "nuvoloso", nota: "" },
      { giorno: "Mar 8 dic", max: -0.1, min: -2.1, prob: 10, tipo: "nevischio", nota: "" },
      { giorno: "Mer 9 dic", max: 6.3, min: 0.2, prob: 25, tipo: "pioggia", nota: "" },
      { giorno: "Gio 10 dic", max: 7.8, min: 4.3, prob: 70, tipo: "pioggia", nota: "Giornata più piovosa (circa 10 mm). Raffiche fino a 40 km/h: ombrello e giacca impermeabile" },
      { giorno: "Ven 11 dic", max: 4.9, min: 0.0, prob: 15, tipo: "neve leggera", nota: "Passeggiate all'aperto: giornata migliore per Bock, Corniche e Grund" },
      { giorno: "Sab 12 dic", max: 2.6, min: -1.0, prob: 10, tipo: "neve leggera", nota: "Giornata di Vianden: strati e scarpe adatte a neve o ghiaccio" },
      { giorno: "Dom 13 dic", max: 1.6, min: -1.8, prob: 10, tipo: "neve leggera", nota: "Giorno di partenza" }
    ]
  },

  // Attrazioni: orari e prezzi raccolti dai siti ufficiali/turistici il 6 dicembre 2026
  attrazioni: [
    {
      nome: "Casematte del Bock",
      sito: "https://www.visitluxembourg.com/place/bock-casemates-luxembourg",
      orari: "Dicembre 2026: tutti i giorni, ingressi dalle 10:45 alle 14:45 (ultimo ingresso), a fasce orarie. Chiuso 25 dicembre e 1 gennaio; dal 26 dicembre al 3 gennaio 9:45–17:00. Visita libera di massimo 45 minuti. Visita guidata del sabato con orari 11:30 e 14:30 (dati pubblicati fino al 5 dicembre)",
      prezzi: "Visita libera: adulti €11, studenti e over 60 €9, bambini 4–12 anni €5,50, sotto i 4 anni gratis. Visita guidata: adulti €20, studenti e over 60 €16, bambini 4–12 anni €10",
      note: "Biglietti online, al Luxembourg City Tourist Office in Place Guillaume II o all'ingresso in Montée de Clausen. Prenotazione consigliata per la visita guidata (massimo 20 persone). Orari e prezzi della visita libera dal sito ufficiale luxembourg-city.com, verificati l'8 dicembre 2026"
    },
    {
      nome: "Cattedrale Notre-Dame",
      sito: "https://www.visitluxembourg.com/place/cathedrale-notre-dame",
      orari: "Lun–sab 8:00–18:00, domenica 8:00–19:00 (Google Maps, 8 dicembre 2026)",
      prezzi: "Ingresso gratuito",
      note: ""
    },
    {
      nome: "Museo di Storia Naturale (natur musée)",
      sito: "https://mnhn.public.lu/en/planifiez-votre-visite/horaire-tarifs-acces.html",
      orari: "Martedì 10:00–20:00, mercoledì–domenica 10:00–18:00, lunedì chiuso (Visit Luxembourg, settimana 8–14 dicembre 2026)",
      prezzi: "Adulti €7, gruppi (minimo 10 persone) €5. Prezzo bambini non trovato. Gratuito con LuxembourgPass",
      note: "Alternativa al maltempo"
    },
    {
      nome: "Ascensore panoramico del Pfaffenthal",
      sito: "https://www.visitluxembourg.com/en/place/misc/panoramic-elevator-of-the-pfaffenthal",
      orari: "Tutti i giorni 5:45–1:00. Manutenzione il primo lunedì del mese (7 dicembre, fuori dal viaggio)",
      prezzi: "Gratuito",
      note: ""
    },
    {
      nome: "Castello di Vianden",
      sito: "https://new.castle-vianden.lu/gb/?p=57764",
      orari: "Tutti i giorni dalle 10:00. Chiuso 25 dicembre e 1 gennaio. Ultimo ingresso 30 minuti prima della chiusura. Per il 12 dicembre dato indicativo 10:00–16:00",
      prezzi: "Adulti €13, bambini 6–12 anni €4, sotto i 6 anni gratis, studenti 13–25 anni con tesserino €7. Audioguida €2. Gratuito con LuxembourgPass",
      note: "Gita del sabato 12 dicembre. La seggiovia di Vianden funziona solo da aprile a ottobre: a dicembre al castello si sale a piedi (salita ripida)"
    },
    {
      nome: "Winterlights: mercatini di Natale",
      sito: "https://www.vdl.lu/en/visiting/leisure-and-recreation/festivals-fairs-and-events/winterlights-0",
      orari: "Dal 20 novembre 2026 al 3 gennaio 2027. Mercatini: giovedì e domenica 11:00–21:00, venerdì e sabato 11:00–22:00. Sei luoghi: Place d'Armes, Place de la Constitution, Kinnekswiss, Place de Paris, Place Hamilius, Place Guillaume II. Mercato Staater Maart su Place Guillaume II: mercoledì e sabato 7:30–14:00",
      prezzi: "Ingresso libero per i mercatini (non verificato in modo esplicito). Attività per bambini e giostre a pagamento",
      note: "Il 12 dicembre, tra le 15 e le 17, è prevista un'esibizione di banda in una piazza dei mercatini (fonte non ufficiale)"
    }
  ],

  // Ristoranti scelti per zona e giorno (valutazioni e orari da Google Maps, 6 dicembre 2026)
  ristoranti: [
    { giorno: "Gio 10", zona: "Città alta (cena in centro)", nome: "Um Dierfgen", tipo: "Cucina lussemburghese di terroir", voto: 4.5, orari: "Martedì–giovedì 12:00–14:30 e 18:00–22:00 (cucina fino alle 21:40), venerdì e sabato 12:00–21:30, domenica e lunedì 12:00–15:00", nota: "Dal 1968. Nelle recensioni: fave con carne affumicata, coniglio, bouchée à la reine, porzioni abbondanti. Prenota per 5 persone (Google Maps e sito ufficiale, 8 dicembre 2026)", telefono: "+352 22 61 41", cerca: "Café-Restaurant Um Dierfgen 6 Côte d'Eich Luxembourg" },
    { giorno: "Gio 10", zona: "Hostert (cena vicino all'hotel)", nome: "Brasserie Um Eck", tipo: "Brasserie di paese, specialità lussemburghesi", voto: 4.4, orari: "Martedì–venerdì 12:00–14:30 e 18:30–23:00, sabato 18:30–23:00, domenica e lunedì chiuso", nota: "Circa 10 minuti in taxi dall'hotel (4,3 km). Lista degli allergeni sul sito. Prenota per 5 persone, anche online su umeck.lu (Google Maps, 8 dicembre 2026)", telefono: "+352 34 19 19", cerca: "Brasserie Um Eck 10 Rue Principale Hostert Niederanven" },
    { giorno: "Gio 10", zona: "Ville-Haute (centro)", nome: "Les Copains d'Abord", tipo: "Francese / europeo", voto: 4.6, orari: "Lunedì–venerdì 18:30–21:45, sabato 12:00–14:00 e 18:30–21:45, domenica chiuso", nota: "Porzioni abbondanti. Prenotate: la sera è piena", telefono: "+352 26 20 02 73", cerca: "Les Copains d'Abord 24 Rue de l'Eau Luxembourg" },
    { giorno: "Gio 10", zona: "Ville-Haute (alternativa)", nome: "Bistrot Presse", tipo: "Tradizionale lussemburghese e bistrot", voto: 4.6, orari: "Tutti i giorni 10:00–23:30", nota: "Di fronte al Palazzo Granducale. Piatti tradizionali", telefono: "+352 27 74 30 60", cerca: "Bistrot Presse 24 Rue du Marché-aux-Herbes Luxembourg" },
    { giorno: "Ven 11", zona: "Grund (pranzo)", nome: "Mousel's Cantine", tipo: "Tradizionale lussemburghese", voto: 4.0, orari: "Lunedì–sabato 11:45–14:00 e 18:00–22:00, domenica chiuso", nota: "Piatti tipici come i kniddelen e le salsicce al vino. Terrazza tranquilla", telefono: "+352 27 67 23 42", cerca: "Restaurant Mousel's Cantine 46 Montée de Clausen Luxembourg" },
    { giorno: "Ven 11", zona: "Grund (cena)", nome: "Notaro", tipo: "Pizzeria italiana", voto: 4.4, orari: "Mercoledì–domenica pranzo 12:00–14:00 e cena 19:00–22:00 (sabato solo cena), lunedì e martedì chiuso", nota: "Opzione di cucina italiana, con pizza e pasta", telefono: "", cerca: "Notaro 149 Rue de la Tour Jacob Luxembourg" },
    { giorno: "Ven 11", zona: "Grund (cena alternativa)", nome: "The First Floor", tipo: "Cucina europea e cocktail", voto: 4.8, orari: "Mercoledì e giovedì 18:00–24:00, venerdì e sabato 18:00–01:00; lunedì, martedì e domenica chiuso", nota: "Più costoso: alcune recensioni segnalano conti alti. Prenotate", telefono: "+352 26 20 38 53", cerca: "The First Floor 4 Bisserweg Luxembourg" },
    { giorno: "Sab 12", zona: "Vianden (pranzo)", nome: "Madame Mariannè", tipo: "Bistrot: pasta, grigliate, cucina semplice", voto: 4.5, orari: "Martedì, mercoledì e venerdì–domenica 11:00–21:00. Lunedì e giovedì chiuso", nota: "Sulla riva del fiume, sotto il castello. Servizio veloce", telefono: "+352 27 99 17 06", cerca: "Madame Mariannè 1 Rue du Vieux Marché Vianden" },
    { giorno: "Sab 12", zona: "Vianden (cena)", nome: "Auberge Aal Veinen Beim Hunn", tipo: "Grigliate e cucina tradizionale", voto: 4.6, orari: "Cucina 12:00–15:00 e 18:00–22:00, martedì chiuso (sito ufficiale)", nota: "Ottima per il gruppo: nelle recensioni un gruppo di 12 è stato accolto senza prenotazione. Prenotate comunque", telefono: "", cerca: "Auberge Aal Veinen Beim Hunn 114 Grand-Rue Vianden" },
    { giorno: "Sab 12", zona: "Vianden (cena alternativa)", nome: "Hot Stone Chalet", tipo: "Pietra calda e grigliate", voto: 4.1, orari: "Sabato 10:00–15:00 e 18:00–21:30, domenica 10:00–15:00 e 18:00–21:30", nota: "Prenotate in anticipo: nelle recensioni il servizio serale è lento senza prenotazione", telefono: "", cerca: "Restaurant Hot Stone Chalet 37 Rue du Sanatorium Vianden" }
  ],

  // Numeri utili (verifica prima di partire)
  emergenze: [
    { nome: "Numero unico emergenze (Europa)", numero: "112" },
    { nome: "Polizia Lussemburgo", numero: "113" },
    { nome: "ibis budget Luxembourg Aéroport", numero: "+352 42 26 13 10" }
  ]
};
