// ============================================================
//  GUIDA: articoli a tema (cibo, lingue, buone maniere)
//  Fatti verificati l'8 dicembre 2026 sulle fonti indicate.
//  "frasi": [lingua, testo, pronuncia all'italiana, significato]
//  (lingua: "lb" lussemburghese, "fr" francese)
// ============================================================

GUIDA.articoli.push(
  {
    id: "cibo",
    sezione: "temi",
    titolo: "Cosa mangiare e bere",
    occhiello: "Da sapere · Cibo",
    sommario: "Piatti tipici, vini della Mosella, birre locali e qualche dritta per stare a tavola.",
    tappe: [[0, 6], [1, 1]],
    linkTesto: "Leggi: cosa ordinare",
    foto: "judd",
    galleria: ["gromperekichelcher"],
    testo: [
      { h: "Una cucina di confine", p: [
        "La cucina lussemburghese è figlia della sua posizione: un po' tedesca nelle porzioni e nei sapori affumicati, un po' francese nella cura e nei vini, con un tocco belga nelle birre. È una cucina di campagna, pensata per scaldare: perfetta per dicembre.",
        "E poi c'è l'Italia: tra Ottocento e Novecento tanti italiani arrivarono a lavorare nelle miniere e nelle acciaierie del sud del Paese, e oggi pizzerie e ristoranti italiani sono ovunque. Se a qualcuno viene nostalgia di casa, nella scheda Luoghi c'è Notaro, pizzeria italiana segnata per venerdì sera."
      ]},
      { h: "I piatti da provare", ul: [
        "**Judd mat Gaardebounen**: collo di maiale affumicato con fave e patate, considerato il piatto nazionale. È legato alla stagione delle fave, quindi d'inverno non sempre si trova.",
        "**Bouneschlupp**: zuppa di fagiolini con patate e pancetta o salsiccia affumicata. Calda e sostanziosa, ideale dopo una mattinata al freddo.",
        "**Kniddelen**: gnocchi di farina con pancetta croccante e burro, a volte serviti con la composta di mele.",
        "**Gromperekichelcher**: frittelle di patate e cipolla, regine dei mercatini.",
        "**Rieslingspaschtéit**: pasticcio di maiale in crosta, profumato al Riesling.",
        "**Kachkéis**: formaggio morbido cotto, da spalmare sul pane con un po' di senape."
      ]},
      { h: "Da bere", p: [
        "Il Lussemburgo produce vino lungo la **Mosella**, al confine con la Germania: soprattutto bianchi come **Riesling**, **Pinot gris**, **Auxerrois** e **Rivaner**, e il **Crémant de Luxembourg**, uno spumante fatto con il metodo tradizionale, lo stesso dello Champagne. Per il brindisi di gruppo è la scelta giusta.",
        "Le birre locali sono **Bofferding**, **Battin**, **Diekirch** e **Simon**. Venerdì pranzate da **Mousel's Cantine**, che porta il nome della storica birreria Mousel di Clausen: il posto giusto per una birra del posto. E ai mercatini c'è il vin brulé, il Glühwäin."
      ]},
      { h: "A tavola, come funziona", p: [
        "Il servizio è già compreso nel conto: la mancia non è obbligatoria, ma se vi siete trovati bene si arrotonda di qualche euro o si lascia fino al 10% nei ristoranti più curati.",
        "Le cucine seguono orari precisi: Mousel's Cantine, per esempio, serve dalle 11:45 alle 14:00 e dalle 18:00 alle 22:00, Notaro la sera dalle 19:00. Fuori da queste fasce si rischia di trovare la cucina chiusa. Per cinque persone conviene prenotare, soprattutto venerdì e sabato sera.",
        "L'acqua del rubinetto è potabile e molto controllata. Al ristorante però la caraffa non è sempre gratuita: con la campagna «Drénkwaasser» molti locali la offrono gratis o a poco prezzo, altri servono solo bottiglie. «Eau plate» è naturale, «eau pétillante» frizzante."
      ]}
    ],
    box: [
      { tipo: "pratico", voci: [
        "Mancia facoltativa: si arrotonda o si lascia fino al 10%.",
        "Prenotazione consigliata per 5 persone.",
        "Alcuni ristoranti chiudono la domenica o il lunedì: orari nella scheda Luoghi."
      ]},
      { tipo: "assaggia", voci: ["Bouneschlupp per scaldarsi", "Gromperekichelcher al mercatino", "Un calice di Crémant per il brindisi di gruppo", "Una birra locale da Mousel's Cantine"] },
      { tipo: "curiosita", voci: ["Le pasticcerie storiche della città, come **Oberweis** e **Namur**, sono un'istituzione: una fetta di torta e una cioccolata calda sono un classico dei pomeriggi d'inverno."] },
      { tipo: "ludovica", voci: ["Le frittelle di patate con la composta di mele piacciono quasi sempre ai bambini, e così i Kniddelen con il burro. Per merenda: una crêpe al mercatino!"] }
    ],
    quiz: [
      { d: "Qual è considerato il piatto nazionale?", r: ["Judd mat Gaardebounen", "Bouneschlupp", "Gromperekichelcher"], ok: 0, spiega: "Collo di maiale affumicato con fave." },
      { d: "Cos'è il Crémant de Luxembourg?", r: ["Uno spumante", "Un formaggio", "Una birra scura"], ok: 0, spiega: "Si fa con il metodo tradizionale, come lo Champagne." },
      { d: "Dove nasce il vino lussemburghese?", r: ["Lungo la Mosella", "Nel Grund", "Sulle colline di Vianden"], ok: 0, spiega: "La valle della Mosella, al confine con la Germania." }
    ],
    fonti: [
      ["Luxembourg City Tourist Office: la cucina lussemburghese", "https://www.luxembourg-city.com/en/about-luxembourg-city/blog/luxembourg-cuisine"],
      ["Wikipedia: cucina lussemburghese", "https://en.wikipedia.org/wiki/Luxembourg_cuisine"],
      ["Luxtoday: quanto lasciare di mancia", "https://luxtoday.lu/en/knowledge/how-much-to-tip-in-luxembourg"],
      ["Luxtoday: si può bere l'acqua del rubinetto?", "https://luxtoday.lu/en/knowledge/can-you-drink-tap-water-in-luxembourg"]
    ]
  },

  {
    id: "frasi",
    sezione: "temi",
    titolo: "Parlare (quasi) come un lussemburghese",
    occhiello: "Da sapere · Lingue",
    sommario: "Tre lingue in un Paese piccolo: le frasi utili con la pronuncia, da ascoltare.",
    svg: "parole",
    testo: [
      { h: "Tre lingue, nessun problema", p: [
        "In Lussemburgo le lingue ufficiali sono tre. Il **lussemburghese** (Lëtzebuergesch) è la lingua di casa, quella che si sente tra amici e in famiglia; il **francese** domina cartelli, menu e uffici; il **tedesco** è molto usato nei giornali. In città l'inglese lo parlano quasi tutti, e capita di sentire anche portoghese e italiano.",
        "Il trucco: iniziate con un «Moien» e continuate in francese o in inglese. Nessuno si offende se non parlate lussemburghese, ma una parola nella loro lingua fa sempre sorridere."
      ]},
      { h: "Una lingua tutta loro", p: [
        "Il lussemburghese è una lingua germanica, parente dei dialetti della Renania e della Mosella tedesca: per questo a un orecchio italiano suona simile al tedesco, con qualche parola francese in mezzo, come «Merci». Dal **1984** una legge lo riconosce come **lingua nazionale**.",
        "Per molto tempo è stato soprattutto una lingua parlata, e ancora oggi leggi e documenti ufficiali usano spesso il francese. Ma il lussemburghese è ovunque: alla radio, in tv, sui social e nei corsi gratuiti per i tanti stranieri che vivono qui."
      ]},
      { h: "Come si pronuncia", p: [
        "Qui sotto trovate le frasi più utili, con una pronuncia scritta «all'italiana» e il pulsante per ascoltarle. Per il francese il telefono usa una voce francese; per il lussemburghese, che quasi nessun telefono sa leggere, usa una voce tedesca: la pronuncia è simile, non identica."
      ]},
      { h: "Cartelli e menu: le parole che vedrete", p: [
        "Quasi tutti i cartelli sono in francese. Con una decina di parole ci si orienta ovunque, in stazione come al ristorante."
      ], ul: [
        "**Entrée / Sortie**: entrata / uscita. Su una porta, **Poussez / Tirez** vuol dire spingere / tirare.",
        "**Ouvert / Fermé**: aperto / chiuso. **Horaires** sono gli orari di apertura.",
        "**Gare**: stazione. **Arrêt**: fermata. **Quai**: banchina o binario.",
        "**Toilettes**: bagni. **Ascenseur**: ascensore, utile nella città alta.",
        "Al ristorante: **plat du jour** è il piatto del giorno, **entrée** l'antipasto (attenzione, non è il primo!), **plat** la portata principale, **dessert** il dolce, **boissons** le bevande."
      ]}
    ],
    frasi: [
      ["lb", "Moien!", "mòien", "Ciao, buongiorno (va bene a ogni ora)"],
      ["lb", "Gudde Moien", "gùde mòien", "Buongiorno"],
      ["lb", "Äddi!", "èddi", "Arrivederci, ciao"],
      ["lb", "Merci / Villmools Merci", "mèrsi / fìlmols mèrsi", "Grazie / Grazie mille"],
      ["lb", "Wann ech gelift", "van esh gelìft", "Per favore"],
      ["lb", "Entschëllegt", "entscèlegt", "Mi scusi"],
      ["lb", "Jo / Neen", "io / nèen", "Sì / No"],
      ["lb", "Prost!", "prost", "Salute! (per il brindisi)"],
      ["lb", "Schéi Chrëschtdeeg!", "scèi krèsht-dèeg", "Buon Natale!"],
      ["fr", "Bonjour / Bonsoir", "bonjùr / bonsuàr", "Buongiorno / Buonasera"],
      ["fr", "S'il vous plaît", "silvuplè", "Per favore"],
      ["fr", "Merci beaucoup", "mersì bokù", "Grazie mille"],
      ["fr", "Une table pour cinq, s'il vous plaît", "ün tabl pur senk, silvuplè", "Un tavolo per cinque, per favore"],
      ["fr", "L'addition, s'il vous plaît", "ladisiòn, silvuplè", "Il conto, per favore"],
      ["fr", "Où sont les toilettes ?", "u son le tualèt?", "Dov'è il bagno?"],
      ["fr", "Un vin chaud et un chocolat chaud", "en ven sciò e en sciocolà sciò", "Un vin brulé e una cioccolata calda"],
      ["fr", "C'est loin ?", "sè luèn?", "È lontano?"],
      ["fr", "Parlez-vous italien ?", "parlé vu italièn?", "Parla italiano?"],
      ["fr", "Je ne comprends pas", "je ne comprà pa", "Non capisco"]
    ],
    box: [
      { tipo: "curiosita", voci: ["Tradizionalmente i bambini lussemburghesi imparano a leggere in tedesco e poco dopo arriva il francese: molti adulti parlano quattro o cinque lingue senza fatica."] },
      { tipo: "ludovica", voci: ["Missione del viaggio: dire «Moien!» entrando in un negozio e «Merci!» uscendo. Vale doppio se lo dice per prima!"] }
    ],
    quiz: [
      { d: "Come si dice «ciao» in lussemburghese?", r: ["Moien", "Ciao", "Hola"], ok: 0, spiega: "Moien va bene a qualsiasi ora." },
      { d: "Come si chiede il conto in francese?", r: ["L'addition, s'il vous plaît", "La table, merci", "Bonjour, au revoir"], ok: 0, spiega: "L'addition = il conto." },
      { d: "Cosa vuol dire «Äddi»?", r: ["Arrivederci", "Grazie", "Per favore"], ok: 0, spiega: "Si dice uscendo da un negozio o salutando gli amici." }
    ],
    fonti: [
      ["Luxembourg.lu: introduzione al lussemburghese", "https://luxembourg.public.lu/en/society-and-culture/languages/introduction-luxembourgish.html"],
      ["Wikivoyage: frasario lussemburghese", "https://en.wikivoyage.org/wiki/Luxembourgish_phrasebook"],
      ["Omniglot: frasi utili in lussemburghese", "https://omniglot.com/language/phrases/luxembourgish.php"],
      ["Wikipedia: le lingue del Lussemburgo", "https://en.wikipedia.org/wiki/Languages_of_Luxembourg"]
    ]
  },

  {
    id: "galateo",
    sezione: "temi",
    titolo: "Buone maniere e consigli pratici",
    occhiello: "Da sapere · Galateo",
    sommario: "Saluti, mance, negozi, mezzi e sicurezza: le piccole regole per muoversi come gente del posto.",
    svg: "galateo",
    testo: [
      { h: "Saluti e conversazione", p: [
        "Entrando in un negozio, in un bar o in un ristorante si saluta sempre: un «Moien» o un «Bonjour», e uscendo un «Äddi» o un «Merci, au revoir». Con chi non si conosce basta una stretta di mano. I lussemburghesi sono cordiali ma un po' riservati, e il tono di voce è più basso del nostro, soprattutto sui mezzi e nei locali.",
        "Un errore da evitare: non chiamateli francesi, belgi o tedeschi. Sono orgogliosi della loro identità, e il motto nazionale lo dice chiaro: «vogliamo restare ciò che siamo»."
      ]},
      { h: "Al ristorante", p: [
        "Di solito si aspetta che vi indichino il tavolo. Il servizio è compreso: la mancia è facoltativa, si arrotonda o si lascia qualche euro se si è stati bene. Il conto si chiede con «L'addition, s'il vous plaît». Nei bar e nei ristoranti non si fuma al chiuso."
      ]},
      { h: "Negozi e orari", p: [
        "La domenica molti negozi sono chiusi. Nelle domeniche prima di Natale in centro diversi negozi aprono il pomeriggio (negli ultimi anni dalle 14 alle 18), ma il calendario cambia ogni anno: per gli acquisti puntate su giovedì, venerdì e sabato. I mercatini di Natale invece sono aperti anche la domenica, dalle 11 alle 21."
      ]},
      { h: "Mezzi pubblici e strada", p: [
        "Tram, bus e treni in seconda classe sono gratuiti: si sale senza biglietto. La prima classe dei treni invece si paga. Sui mezzi si lascia scendere prima di salire e, quando c'è folla, lo zaino si tiene davanti.",
        "Attraversate sulle strisce e con il verde. Il tram è silenzioso: prima di attraversare i binari guardate sempre da tutte e due le parti."
      ]},
      { h: "Soldi e sicurezza", p: [
        "Si paga quasi ovunque con la carta, anche contactless; tenete pochi contanti per le casette dei mercatini. Il Lussemburgo è un Paese tranquillo, ma nei mercatini affollati e in stazione attenzione ai borseggiatori: portafoglio in una tasca interna e telefono in mano solo quando serve.",
        "Il numero unico per le emergenze è il **112**. Le farmacie (in lussemburghese «Apdikt») hanno la croce verde, e la sera e nei festivi ce n'è sempre una di turno."
      ]},
      { h: "Vestirsi per dicembre", p: [
        "Il freddo è umido e fa buio presto, verso le 16:30. Vestitevi a strati: maglia termica, pile e giaccone impermeabile, più cappello, sciarpa e guanti. Le strade del centro sono in salita e a gradini, con pietre che con la pioggia o il gelo scivolano: scarpe con una buona suola fanno la differenza."
      ]}
    ],
    box: [
      { tipo: "pratico", voci: [
        "Emergenze: 112. Polizia: 113.",
        "Mancia facoltativa: si arrotonda o fino al 10%.",
        "Domenica: tanti negozi chiusi o aperti solo il pomeriggio; mercatini aperti 11–21.",
        "Mezzi gratis, tranne la prima classe dei treni."
      ]},
      { tipo: "ludovica", voci: ["Regola d'oro sul tram: si tiene la mano a un grande e si sta lontani dalle porte. E ogni «Moien» detto bene vale un sorriso in più!"] }
    ],
    quiz: [
      { d: "Cosa si dice entrando in un negozio?", r: ["«Moien» o «Bonjour»", "Niente", "«Prost!»"], ok: 0, spiega: "Si saluta sempre, entrando e uscendo." },
      { d: "La mancia al ristorante è…", r: ["Facoltativa: il servizio è compreso", "Obbligatoria, il 20%", "Vietata"], ok: 0, spiega: "Si arrotonda o si lascia qualcosa se si è stati bene." },
      { d: "Qual è il numero unico per le emergenze?", r: ["112", "911", "118"], ok: 0, spiega: "Il 112 vale in tutta Europa." }
    ],
    fonti: [
      ["Luxtoday: quanto lasciare di mancia", "https://luxtoday.lu/en/knowledge/how-much-to-tip-in-luxembourg"],
      ["Transports.public.lu: trasporti pubblici gratuiti", "https://transports.public.lu/en/se-deplacer/transports-publics/mobilite-gratuite.html"],
      ["Città di Lussemburgo: aperture domenicali dei negozi", "https://vdl.lu/en/node/79188"]
    ]
  }
);
