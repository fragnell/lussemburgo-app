# Lussemburgo con gli amici · 10–13 dicembre 2026

Guida del viaggio per il gruppo (5 persone): itinerario, guida dei luoghi da leggere o ascoltare, mappa con i percorsi,
meteo ora per ora, attrazioni, ristoranti, biglietti e numeri utili. Funziona nel browser del telefono, non serve installare nulla.

## Come aprirla

1. Apri il link **https://fragnell.github.io/lussemburgo-app/** con **Safari** su iPhone o **Chrome** su Android.
2. Consiglio: aggiungila alla schermata Home, così si apre come un'app.
   - **iPhone:** pulsante Condividi (quadrato con la freccia) → *Aggiungi alla schermata Home*.
   - **Android:** menu ⋮ di Chrome → *Aggiungi a schermata Home* (o *Installa app*).
3. Le schede in alto: Itinerario, Guida, Mappa, Meteo, Attrazioni, Luoghi, Biglietti, Consigli, Utili.

Le spunte sulle tappe, la checklist della valigia e i biglietti restano **solo sul vostro telefono**: ognuno ha i suoi.

## La Guida

Nella scheda **Guida** ci sono brevi letture (circa 3 minuti) sui posti del viaggio: storia, curiosità, angoli per le foto,
cosa assaggiare e qualche idea per Ludovica. Ogni articolo ha:

- il pulsante **Ascolta**, che lo legge ad alta voce (Pausa e Stop per fermarlo);
- un **mini quiz** di due o tre domande;
- le **fonti** usate, in fondo.

Nell'itinerario, sotto le tappe, il pulsante **Leggi** apre l'articolo giusto. Gli articoli letti vengono segnati con una spunta.

## Come attivare il GPS ("Dove sono" nella scheda Mappa)

La prima volta il telefono chiede il permesso di usare la posizione: rispondete **Consenti**.
Se avete detto di no, o non succede nulla:

**iPhone (Safari)**
1. *Impostazioni → Privacy e sicurezza → Localizzazione*: attivala.
2. Sempre lì, *Siti web di Safari* → *Mentre usi l'app* (o *Chiedi*).
3. Tornate sulla pagina, toccate **aA** nella barra dell'indirizzo → *Impostazioni sito web* → *Posizione* → *Consenti*.
4. Ricaricate la pagina e premete di nuovo **Dove sono**.

**Android (Chrome)**
1. Scorrete dall'alto e attivate **Posizione**.
2. Toccate l'icona a sinistra dell'indirizzo → *Autorizzazioni* (o *Impostazioni sito*) → *Posizione* → *Consenti*.
3. Se è bloccata: Chrome → ⋮ → *Impostazioni → Impostazioni sito → Posizione* e togliete il sito dai bloccati.
4. Ricaricate la pagina e premete di nuovo **Dove sono**.

Con il GPS attivo vedete il pallino blu, la distanza dalla prossima tappa del giorno e potete chiedere il percorso a piedi fin lì.
Quando spuntate una tappa come fatta, la "prossima tappa" passa alla successiva.

## Come caricare i biglietti sul proprio telefono

1. Scheda **Biglietti** → *Carica biglietti*.
2. Scegliete il PDF (dalla app File / Download) o una foto/screenshot del biglietto. Potete selezionarne più di uno.
3. Ogni biglietto si può **aprire**, **rinominare** (es. "Volo andata Marco") o **eliminare**.

I file restano salvati nel browser di quel telefono e non vengono inviati a nessuno: ognuno carica i propri.
Non usate la navigazione privata (i file sparirebbero alla chiusura) e tenete comunque una copia originale nella mail o nell'app della compagnia.

## Da sapere

- **Meteo:** previsione oraria di [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), salvata sul telefono; il pulsante *Aggiorna* la riscarica.
  Senza connessione si vedono gli ultimi dati scaricati o, in mancanza, i valori salvati a mano.
- **Percorsi:** a piedi con OSRM (server FOSSGIS, strade reali); treno e bus sono **approssimati** con il percorso in auto; il tram T1 è una linea **indicativa** tra le fermate.
  Se il servizio non risponde viene disegnata una linea retta con un avviso.
- Orari e prezzi di musei e ristoranti sono stati raccolti il 6 dicembre 2026: ricontrollateli prima di andare.

---

### Per chi mantiene l'app

- Sito statico: HTML, CSS e JavaScript senza build. Per provarlo in locale: `python -m http.server 8000` e aprite `http://localhost:8000`.
- **Dati del viaggio:** `trip-data.js` (itinerario, alloggio, attrazioni, ristoranti, consigli, emergenze, meteo di riserva).
- **Coordinate e mezzi** per la mappa: `js/route-data.js` (stesso ordine delle voci di `trip-data.js`: se aggiungete una tappa, aggiungete anche qui il suo punto).
- **Guida:** testi in `js/guide-data/` (`indice.js` per le sezioni, `articoli-*.js` per gli articoli, `foto.js` per le foto e i crediti, `svg.js` per le illustrazioni);
  foto da Wikimedia Commons ridimensionate in `img/guida/`, con autore e licenza mostrati sotto ogni immagine.
- Codice: `js/app.js` (avvio e schede), `guide.js`, `itinerary.js`, `map.js`, `routing.js`, `gps.js`, `weather.js` + `weather-view.js`, `attractions.js`, `places.js`, `tickets.js`, `info.js`, `storage.js`, `ui.js`; stili in `css/`.
- I file dei biglietti non vanno mai nel repository (vedi `.gitignore`).
