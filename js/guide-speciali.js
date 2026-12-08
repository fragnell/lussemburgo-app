// ============================================================
//  GUIDA: pagine speciali
//  - #/guida/foto      tutti gli "Angoli foto" e la luce di dicembre
//  - #/guida/ludovica  missioni per Ludovica + i suoi box dagli articoli
//  - #/guida/sfida     sfida di gruppo (js/sfida.js)
//  Le pagine raccolgono i box già scritti negli articoli:
//  per aggiungere un posto basta un box "foto" o "ludovica" nell'articolo.
// ============================================================

const GuidaSpeciali = {
  ID_MISSIONI: "missioni-ludovica", // chiave dentro la checklist della Guida

  // Missioni: piccole cacce al tesoro, ognuna legata a un posto del viaggio
  MISSIONI: [
    { quando: "Sempre", testo: "Dire «Moien!» entrando in un negozio e «Merci!» uscendo", art: "frasi" },
    { quando: "Sempre", testo: "Riconoscere la bandiera del Lussemburgo: rosso, bianco e azzurro", art: null },
    { quando: "Giovedì", testo: "Trovare la volpe di bronzo sul monumento in Place Guillaume II", art: "centro" },
    { quando: "Giovedì", testo: "Trovare i due leoni di bronzo che fanno la guardia nella cripta della cattedrale", art: "cattedrale" },
    { quando: "Giovedì", testo: "Vedere la sentinella davanti al Palazzo Granducale", art: "palazzo" },
    { quando: "Giovedì", testo: "Trovare la sirena Melusina sulla riva del fiume, nel Grund", art: "grund" },
    { quando: "Venerdì", testo: "Contare le finestrelle dei cannoni nelle gallerie del Bock", art: "bock" },
    { quando: "Venerdì", testo: "Trovare la Gëlle Fra, la signora d'oro in cima alla colonna", art: "corniche" },
    { quando: "Venerdì", testo: "Assaggiare una frittella di patate al mercatino", art: "cibo" },
    { quando: "Venerdì", testo: "Fare un giro su una giostra dei mercatini", art: "mercatini" },
    { quando: "Sabato", testo: "Salire a piedi fino al castello di Vianden", art: "vianden-castello" },
    { quando: "Sabato", testo: "Trovare il signore con la barba vicino al ponte di Vianden: è Victor Hugo!", art: "vianden-paese" }
  ],

  pagine: {
    foto: () => GuidaSpeciali._foto(),
    ludovica: () => GuidaSpeciali._ludovica(),
    sfida: () => Sfida.render()
  },

  // Tre riquadri sotto la copertina della Guida
  scorciatoie() {
    const fatte = this._missioniFatte();
    const n = this.MISSIONI.length;
    const tile = (href, ic, colore, titolo, sotto) => `<a class="gspec" href="${href}" style="--bx:${colore}">
      <span class="gspec-ico">${icon(ic)}</span>
      <span class="gspec-txt"><b>${titolo}</b><span class="small muted">${sotto}</span></span>
      ${icon("next")}
    </a>`;
    return `<nav class="guide-speciali" aria-label="Pagine speciali">
      ${tile("#/guida/ludovica", "sparkle", "#12a17a", "Missioni di Ludovica", fatte ? `${fatte} di ${n} completate` : `${n} cacce al tesoro`)}
      ${tile("#/guida/foto", "camera", "#9b5de5", "Angolo foto", "I posti più belli e l'ora giusta")}
      ${tile("#/guida/sfida", "trophy", "#e4572e", "Sfida di gruppo", "Quiz a turni, con classifica")}
    </nav>`;
  },

  // Intestazione comune delle pagine speciali
  _testata(svg, kicker, titolo, lead, colore) {
    return `<a class="art-back" href="#/guida">${icon("back")} Guida</a>
      <figure class="art-cover art-cover-svg">${GUIDA_SVG[svg] || GUIDA_SVG.skyline}</figure>
      <header class="art-head">
        <p class="kicker">${kicker}</p>
        <h2>${titolo}</h2>
        <p class="art-lead">${lead}</p>
      </header>`;
  },

  // Box di un certo tipo da tutti gli articoli, nell'ordine di lettura
  _raccogli(tipo) {
    return Guide.ordinati().map(a => ({
      a, voci: (a.box || []).filter(b => b.tipo === tipo).flatMap(b => b.voci)
    })).filter(x => x.voci.length);
  },

  // Riga "dall'articolo": miniatura, titolo e testi del box
  _daArticolo(x) {
    return `<li class="spec-item" style="--day:${Guide._colore(x.a)}">
      <a class="spec-thumb" href="#/guida/${x.a.id}" aria-hidden="true" tabindex="-1">${Guide._immagine(x.a, true)}</a>
      <div>
        <span class="kicker">${esc(Guide._sezione(x.a).titolo || "")}</span>
        <h4><a href="#/guida/${x.a.id}">${esc(x.a.titolo)}</a></h4>
        ${x.voci.map(v => `<p>${Guide._fmt(v)}</p>`).join("")}
      </div>
    </li>`;
  },

  // ---------- Angolo foto ----------
  _foto() {
    const posti = this._raccogli("foto");
    $("#guida").innerHTML = `<article class="art spec" style="--day:#9b5de5">
      ${this._testata("foto", "Pagina speciale", "Angolo foto",
        "Dove scattare le foto più belle del viaggio, posto per posto, e a che ora farle.", "#9b5de5")}

      <section class="card spec-luce">
        <h3>${icon("sun")} La luce di dicembre</h3>
        <div class="luce-grid">
          <div><span class="muted small">Alba</span><b>8:20</b></div>
          <div><span class="muted small">Tramonto</span><b>16:35</b></div>
          <div><span class="muted small">Ora blu</span><b>16:35–17:15</b></div>
        </div>
        <p>Orari calcolati per la città di Lussemburgo dal 10 al 13 dicembre. Il sole resta basso tutto il giorno: la luce è morbida anche a mezzogiorno.</p>
        <p>Il momento migliore per i mercatini è l'<b>ora blu</b>, subito dopo il tramonto: le luci sono già accese e il cielo è ancora blu, non nero.</p>
      </section>

      <aside class="gbox box-foto">
        <h4>${icon("camera")} Consigli al volo</h4>
        <ul>
          <li>Di sera usate la modalità notte e appoggiate il telefono a un muretto o a un parapetto: niente foto mosse.</li>
          <li>Il freddo scarica in fretta le batterie: tenete il telefono in una tasca interna e il power bank a portata di mano.</li>
          <li>Pulite l'obiettivo: con l'umidità di dicembre si appanna spesso.</li>
          <li>Nelle chiese niente flash: le vetrate rendono meglio controluce.</li>
        </ul>
      </aside>

      <h3 class="spec-titolo">${posti.length} posti da fotografare</h3>
      <ul class="spec-lista">${posti.map(x => this._daArticolo(x)).join("")}</ul>
      <p class="muted small">Per aggiungere un posto basta un box «Angolo foto» nell'articolo: compare anche qui.</p>
    </article>`;
  },

  // ---------- Missioni di Ludovica ----------
  _missioniFatte() {
    const stato = Store.load(Guide.KEY_CHECK, {})[this.ID_MISSIONI] || {};
    return this.MISSIONI.filter((_, i) => stato[i]).length;
  },

  _ludovica() {
    const stato = Store.load(Guide.KEY_CHECK, {})[this.ID_MISSIONI] || {};
    const box = this._raccogli("ludovica");
    $("#guida").innerHTML = `<article class="art spec" style="--day:#12a17a">
      ${this._testata("ludovica", "Pagina speciale", "Le missioni di Ludovica",
        "Piccole cacce al tesoro lungo il viaggio, senza fretta: si fa quella che capita, quando capita.", "#12a17a")}

      <section class="card missioni">
        <h3>${icon("sparkle")} Missioni <span class="day-progress" id="missioni-conta"></span></h3>
        <div class="stelle" id="missioni-stelle" aria-hidden="true"></div>
        <ul class="checklist">
          ${this.MISSIONI.map((m, i) => `<li class="${stato[i] ? "done" : ""}">
            <label class="check-row">
              <span class="check"><input type="checkbox" data-missione="${i}" ${stato[i] ? "checked" : ""}><span class="check-box">${icon("check")}</span></span>
              <span><span class="missione-quando">${esc(m.quando)}</span> ${esc(m.testo)}</span>
            </label>
            ${m.art && Guide.articolo(m.art) ? `<a class="missione-link" href="#/guida/${m.art}" aria-label="Leggi: ${esc(Guide.articolo(m.art).titolo)}">${icon("book")}</a>` : ""}
          </li>`).join("")}
        </ul>
        <div class="missioni-fine" id="missioni-fine" hidden>
          <p><b>Missione compiuta!</b> Ludovica è ufficialmente un'esploratrice del Lussemburgo.</p>
        </div>
      </section>

      <h3 class="spec-titolo">Dagli articoli</h3>
      <ul class="spec-lista">${box.map(x => this._daArticolo(x)).join("")}</ul>
    </article>`;

    this._aggiornaMissioni(false);
    $$("#guida [data-missione]").forEach(cb => cb.addEventListener("change", () => {
      const tutte = Store.load(Guide.KEY_CHECK, {});
      const mie = tutte[this.ID_MISSIONI] = tutte[this.ID_MISSIONI] || {};
      if (cb.checked) mie[cb.dataset.missione] = true; else delete mie[cb.dataset.missione];
      Store.save(Guide.KEY_CHECK, tutte);
      cb.closest("li").classList.toggle("done", cb.checked);
      this._aggiornaMissioni(cb.checked);
    }));
  },

  // Contatore, stelline e messaggio finale (festa = animazione dell'ultima stella)
  _aggiornaMissioni(festa) {
    const fatte = this._missioniFatte(), n = this.MISSIONI.length;
    $("#missioni-conta").textContent = `${fatte}/${n}`;
    $("#missioni-stelle").innerHTML = this.MISSIONI.map((_, i) =>
      `<span class="stella ${i < fatte ? "on" : ""} ${festa && i === fatte - 1 ? "nuova" : ""}">${icon("star")}</span>`).join("");
    $("#missioni-fine").hidden = fatte < n;
  }
};
