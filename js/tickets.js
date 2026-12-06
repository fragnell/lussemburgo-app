// ============================================================
//  BIGLIETTI: PDF e immagini salvati in IndexedDB,
//  quindi solo sul dispositivo di chi li carica.
//  Elenco con apri, rinomina ed elimina.
// ============================================================

const Tickets = {
  _url: [], // URL temporanei delle anteprime, da liberare a ogni ridisegno

  async render(messaggio = "") {
    const box = $("#biglietti");
    let elenco = [], erroreDB = false;
    try { elenco = await TicketDB.all(); } catch (e) { erroreDB = true; }

    this._url.forEach(u => URL.revokeObjectURL(u));
    this._url = [];

    let html = `<div class="section-head"><h2>Biglietti e documenti</h2></div>
      <p class="notice">${icon("alert")} I file restano <b>solo su questo telefono e in questo browser</b>: non vengono inviati a nessuno.
      Ognuno deve caricare i propri biglietti sul proprio telefono.</p>`;

    if (erroreDB) {
      html += `<p class="notice notice-warn">Il salvataggio dei file non è disponibile in questo browser (per esempio in navigazione privata). Apri il link in una scheda normale.</p>`;
      box.innerHTML = html;
      return;
    }

    html += `<label class="upload" for="file-input">
        ${icon("upload")}
        <span><b>Carica biglietti</b><span class="muted small">PDF o foto (treni, musei, voli…)</span></span>
        <input type="file" id="file-input" accept="application/pdf,image/*" multiple>
      </label>
      <p class="muted small" id="upload-msg" role="status">${esc(messaggio)}</p>`;

    if (!elenco.length) html += `<p class="empty">${icon("ticket")}<br>Nessun biglietto caricato.</p>`;

    elenco.sort((a, b) => a.nome.localeCompare(b.nome, "it")).forEach(it => { html += this._riga(it); });
    html += `<p class="muted small" id="spazio"></p>`;
    box.innerHTML = html;
    this._eventi(box);
    this._spazio();
  },

  _riga(it) {
    const img = (it.tipo || "").startsWith("image/");
    let anteprima = `<span class="thumb thumb-pdf">${icon("file")}<small>PDF</small></span>`;
    if (img) {
      const u = URL.createObjectURL(it.blob);
      this._url.push(u);
      anteprima = `<img class="thumb" src="${u}" alt="">`;
    }
    const kb = it.blob && it.blob.size ? it.blob.size / 1024 : 0;
    const dim = kb > 1024 ? `${(kb / 1024).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(kb))} KB`;
    return `<article class="card ticket">
      ${anteprima}
      <div class="ticket-body">
        <h3>${esc(it.nome)}</h3>
        <p class="muted small">${dim} · caricato il ${new Date(it.data).toLocaleDateString("it-IT")}</p>
        <div class="stop-actions">
          <button class="btn btn-small" data-apri="${esc(it.id)}">${icon("external")} Apri</button>
          <button class="btn btn-small btn-ghost" data-rinomina="${esc(it.id)}">${icon("edit")} Rinomina</button>
          <button class="btn btn-small btn-danger-ghost" data-elimina="${esc(it.id)}">${icon("trash")} Elimina</button>
        </div>
      </div>
    </article>`;
  },

  _eventi(box) {
    $("#file-input", box).addEventListener("change", ev => this._carica(ev.target.files));
    $$("[data-apri]", box).forEach(b => b.addEventListener("click", () => this.apri(b.dataset.apri)));
    $$("[data-rinomina]", box).forEach(b => b.addEventListener("click", () => this.rinomina(b.dataset.rinomina)));
    $$("[data-elimina]", box).forEach(b => b.addEventListener("click", () => this.elimina(b.dataset.elimina)));
  },

  async _carica(lista) {
    const files = Array.from(lista || []);
    if (!files.length) return;
    // Chiede al browser di non cancellare i dati quando lo spazio scarseggia
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    let salvati = 0;
    try {
      for (const f of files) {
        await TicketDB.put({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
          nome: f.name,
          tipo: f.type || "application/octet-stream",
          data: Date.now(),
          blob: f
        });
        salvati++;
      }
      this.render(`${salvati} file salvati su questo dispositivo.`);
    } catch (e) {
      this.render("Salvataggio non riuscito: forse lo spazio è esaurito. Prova con file più piccoli.");
    }
  },

  // Apre il file in una nuova scheda (PDF col visualizzatore del telefono)
  async apri(id) {
    const it = await TicketDB.get(id);
    if (!it) return;
    const url = URL.createObjectURL(it.blob);
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  },

  async rinomina(id) {
    const it = await TicketDB.get(id);
    if (!it) return;
    const nuovo = prompt("Nuovo nome del biglietto:", it.nome);
    if (nuovo == null || !nuovo.trim()) return;
    it.nome = nuovo.trim();
    await TicketDB.put(it);
    this.render("Nome aggiornato.");
  },

  async elimina(id) {
    const it = await TicketDB.get(id);
    if (!it || !confirm(`Eliminare "${it.nome}" da questo telefono?`)) return;
    await TicketDB.remove(id);
    this.render("File eliminato.");
  },

  // Spazio occupato (se il browser lo comunica)
  async _spazio() {
    if (!navigator.storage || !navigator.storage.estimate) return;
    try {
      const s = await navigator.storage.estimate();
      const el = $("#spazio");
      if (el && s.usage != null) el.textContent = `Spazio usato dall'app: ${(s.usage / 1048576).toFixed(1).replace(".", ",")} MB`;
    } catch (e) { /* non indispensabile */ }
  }
};
