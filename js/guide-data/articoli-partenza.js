// ============================================================
//  GUIDA: articoli "Prima di partire" (zaino e arrivo a Findel)
//  Fatti verificati l'8 dicembre 2026 sulle fonti indicate in fondo
//  a ogni articolo.
// ============================================================

GUIDA.articoli.push(
  {
    id: "zaino",
    sezione: "partenza",
    titolo: "Lo zaino perfetto per easyJet",
    occhiello: "Prima di partire",
    sommario: "Misure, liquidi, power bank e la checklist da spuntare la sera prima.",
    tappe: [[0, 1], [3, 2]],
    linkTesto: "Checklist dello zaino",
    svg: "zaino",
    testo: [
      { h: "Le misure che contano", p: [
        "Viaggiate solo con la borsa gratuita da mettere sotto il sedile: per easyJet deve stare nelle misure **45 × 36 × 20 cm**, maniglie e ruote comprese, e pesare al massimo **15 kg**. Al gate a volte la controllano nel cestello delle misure: uno zaino morbido, non riempito fino a scoppiare, passa senza drammi.",
        "Quattro giorni d'inverno in uno zainetto si fanno, con un trucco: **indossate in viaggio le cose più ingombranti**, cioè giaccone, scarpe da camminata e maglione. Nello zaino restano cambi leggeri, intimo, un pile e le cose per la notte."
      ]},
      { h: "Liquidi: a Napoli forse sì, al ritorno no", p: [
        "Capodichino ha riaperto il 1° dicembre 2026 con i nuovi scanner 3D: secondo la stampa locale permettono liquidi fino a 2 litri e computer lasciati nello zaino. Le nuove corsie però potrebbero non essere tutte attive, e **all'aeroporto del Lussemburgo vale la regola classica**: contenitori da massimo 100 ml in una bustina trasparente da 1 litro.",
        "Conclusione pratica: preparate lo zaino già secondo la regola dei 100 ml, così al ritorno non dovrete buttare niente."
      ]},
      { h: "Power bank e prese", p: [
        "Le power bank vanno **solo nel bagaglio a mano**: massimo 2 a persona, fino a 160 Wh ciascuna (quelle normali da telefono sono molto sotto), con i contatti protetti. Su easyJet **non si possono usare a bordo**: caricate tutto la sera prima.",
        "In Lussemburgo le prese sono tipo Schuko: i caricatori dei telefoni con la spina piatta a due poli entrano senza problemi, le spine italiane grandi con tre poli in fila no."
      ]},
      { h: "Documenti", p: [
        "Ognuno ha bisogno di un documento valido per l'espatrio, carta d'identità o passaporto, **Ludovica compresa**. Tenete la carta d'imbarco sul telefono e salvatela anche nella scheda Biglietti di questa app, che funziona pure senza rete."
      ]}
    ],
    box: [
      { tipo: "pratico", voci: [
        "Ritrovo al garage alle 5:30, a Capodichino entro le 6:00, volo alle 7:00.",
        "Senza bagagli da consegnare si va dritti ai controlli di sicurezza.",
        "Controllate sulla carta d'imbarco l'orario di chiusura del gate."
      ]},
      { tipo: "ludovica", voci: [
        "Per il volo: un libro o un gioco piccolo, uno snack e qualcosa da bere comprato dopo i controlli. Durante la discesa, masticare o bere aiuta con le orecchie."
      ]}
    ],
    checklist: [
      "Documento valido per l'espatrio (anche per Ludovica)",
      "Carta d'imbarco sul telefono e nella scheda Biglietti",
      "Bustina trasparente da 1 litro con liquidi da massimo 100 ml",
      "Power bank carica (massimo 2, solo nel bagaglio a mano)",
      "Caricatore del telefono con spina piatta",
      "Giaccone impermeabile, guanti, cappello e sciarpa (indossati!)",
      "Scarpe comode con suola che non scivola",
      "Ombrellino pieghevole: giovedì è prevista pioggia",
      "Un pile o un maglione caldo",
      "Farmaci personali",
      "Carta di pagamento e un po' di contanti per i mercatini",
      "Borraccia vuota, da riempire dopo i controlli",
      "Per Ludovica: un gioco o un libro e uno snack per il volo"
    ],
    quiz: [
      { d: "Quali sono le misure massime della borsa gratuita easyJet sotto il sedile?", r: ["45 × 36 × 20 cm", "55 × 40 × 20 cm", "40 × 30 × 15 cm"], ok: 0, spiega: "45 × 36 × 20 cm, maniglie e ruote comprese." },
      { d: "Dove va la power bank?", r: ["Solo nel bagaglio a mano", "Nella stiva", "Dove capita"], ok: 0, spiega: "Le batterie al litio non vanno mai in stiva, e su easyJet non si usano a bordo." },
      { d: "Al ritorno dal Lussemburgo, i liquidi nel bagaglio a mano…", r: ["Massimo 100 ml a contenitore, in una bustina da 1 litro", "Fino a 2 litri come a Napoli", "Sono vietati del tutto"], ok: 0, spiega: "A Findel vale la regola classica dei 100 ml." }
    ],
    cerca: "Aeroporto di Napoli Capodichino",
    fonti: [
      ["easyJet: bagagli a mano", "https://www.easyjet.com/it/help/bagagli/bagagli-a-mano"],
      ["easyJet: merci pericolose e power bank", "https://www.easyjet.com/en/help-centre/baggage/dangerous-goods"],
      ["Aeroporto di Lussemburgo: controlli di sicurezza", "https://www.lux-airport.lu/information/customs-security/"],
      ["Fanpage: i nuovi scanner di Capodichino", "https://www.fanpage.it/napoli/ha-riaperto-laeroporto-di-capodichino-come-funzionano-i-nuovi-scanner-3d-liquidi-fino-a-2-litri-nel-bagaglio-a-mano/"]
    ]
  },

  {
    id: "findel",
    sezione: "partenza",
    titolo: "Benvenuti a Findel!",
    occhiello: "Arrivo",
    sommario: "Cosa fare appena atterrati, come raggiungere l'hotel e il Lussemburgo in due minuti.",
    tappe: [[0, 2], [0, 3]],
    linkTesto: "Arrivo a Findel",
    svg: "findel",
    testo: [
      { h: "Appena scesi dall'aereo", p: [
        "Findel è un aeroporto piccolo e ordinato: in pochi minuti si è fuori. Senza bagagli da ritirare seguite subito le indicazioni per l'uscita (Sortie / Exit). Davanti al terminal c'è la fermata del **tram T1** e, a circa 10 minuti a piedi, il vostro **ibis budget**: prima tappa lì, per lasciare gli zaini alla reception.",
        "Un consiglio: passate dal bagno e riempite la borraccia prima di uscire al freddo.",
        "La camera sarà pronta solo dalle 15:00, ma non importa: lasciate gli zaini in reception e partite subito per il centro, leggeri. Il check-in lo farete al rientro, la sera, con calma."
      ]},
      { h: "Qui i mezzi sono gratis", p: [
        "Dal 29 febbraio 2020 il Lussemburgo è stato il primo Paese al mondo a rendere **gratuiti tutti i mezzi pubblici** nazionali: tram, bus e treni in seconda classe. Niente biglietti da comprare o timbrare: si sale e basta.",
        "Nel 2026 un giornale online locale ha annunciato il ritorno dei biglietti «dal 1° aprile»… era un pesce d'aprile! I mezzi sono ancora gratuiti."
      ]},
      { h: "Il tram è un tour panoramico", p: [
        "Il tram T1 attraversa il **Kirchberg**, con i palazzi di vetro delle istituzioni europee, la Philharmonie bianca e il Mudam; poi passa sopra la valle sul **Ponte Rosso** e arriva in centro, a **Hamilius**. Sedetevi vicino al finestrino e tenete il telefono pronto: è un piccolo giro turistico gratis.",
        "Il T1 passa ogni 8–10 minuti e sugli schermi a bordo vedete la prossima fermata: difficile sbagliare."
      ]},
      { h: "Il Lussemburgo in due minuti", p: [
        "È uno dei Paesi più piccoli d'Europa: circa 2.600 km², più o meno il doppio della città metropolitana di Napoli, ma con meno di un quarto dei suoi abitanti, circa 680.000.",
        "È un **Granducato**, l'unico rimasto al mondo: dal 3 ottobre 2025 il capo dello Stato è il **Granduca Guillaume**, salito al trono dopo l'abdicazione del padre Henri. Le lingue ufficiali sono tre: **lussemburghese, francese e tedesco**, e l'inglese lo parlano quasi tutti. Quasi metà degli abitanti è straniera e ogni giorno più di 200.000 persone arrivano a lavorare da Francia, Belgio e Germania."
      ]}
    ],
    box: [
      { tipo: "pratico", voci: [
        "Hotel: check-in dalle 15:00, ma gli zaini si possono lasciare subito alla reception.",
        "Tram T1 per il centro: direzione «Gasperich, Stadion», scendete a Hamilius dopo circa 25 minuti."
      ]},
      { tipo: "curiosita", voci: [
        "Il motto nazionale è «Mir wëlle bleiwe wat mir sinn»: vogliamo restare ciò che siamo."
      ]},
      { tipo: "parole", voci: [
        "Tre parole di lussemburghese per cominciare: «Moien» (ciao, buongiorno: va bene a ogni ora), «Merci» (grazie) e «Äddi» (arrivederci). Un «Moien!» entrando in un negozio fa sempre bella figura."
      ]},
      { tipo: "ludovica", voci: [
        "Dal finestrino del tram, verso il centro: cercate un ponte tutto rosso, altissimo. È il Ponte Rosso e ci passate sopra! Poco prima, guardate le colonne bianche della Philharmonie: sono più di 800."
      ]}
    ],
    quiz: [
      { d: "Da quando i mezzi pubblici in Lussemburgo sono gratuiti?", r: ["Dal 2020", "Dal 2010", "Da sempre"], ok: 0, spiega: "Dal 29 febbraio 2020: primo Paese al mondo." },
      { d: "Chi è oggi il capo dello Stato?", r: ["Il Granduca Guillaume", "Il re Henri", "La regina Charlotte"], ok: 0, spiega: "Guillaume è Granduca dal 3 ottobre 2025." },
      { d: "Quante lingue ufficiali ha il Lussemburgo?", r: ["Tre", "Due", "Una"], ok: 0, spiega: "Lussemburghese, francese e tedesco." }
    ],
    punto: "aeroporto",
    cerca: "Luxembourg Airport",
    fonti: [
      ["Governo del Lussemburgo: l'ascesa al trono", "https://gouvernement.lu/en/actualites/toutes_actualites/articles/2025/10-octobre/03-avenement-trone.html"],
      ["Chronicle.lu: il pesce d'aprile sui biglietti", "https://chronicle.lu/category/mobility/60441-luxembourg-to-reintroduce-public-transport-fares-from-1-april"]
    ]
  }
);
