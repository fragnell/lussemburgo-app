// ============================================================
//  STORAGE: localStorage (stato e cache) e IndexedDB (file biglietti)
//  Tutto resta solo sul dispositivo di chi usa l'app.
// ============================================================

const Store = {
  // Chiavi usate in localStorage (le prime tre sono compatibili con la versione precedente)
  KEYS: {
    fatte: "lux-done-v1",      // tappe spuntate come fatte
    extra: "lux-extra-v1",     // voci aggiunte a mano all'itinerario
    valigia: "lux-pack-v1",    // checklist "Cose da portare"
    meteo: "lux-meteo-v1",     // cache risposta Open-Meteo
    rotte: "lux-rotte-v2",     // cache percorsi OSRM
    letti: "lux-letti-v1",     // articoli della Guida già letti
    quiz: "lux-quiz-v1",       // risposte ai mini quiz della Guida
    sfida: "lux-sfida-v1",     // giocatori e partita della sfida di gruppo
    profilo: "lux-profilo-v1", // chi usa questo telefono (Persone)
    profiloSaltato: "lux-profilo-salta-v1", // "scelgo dopo" al primo avvio
    missioni: "lux-missioni-v1", // missioni personali completate
    schede: "lux-schede-v1"    // quante volte la barra delle schede ha mostrato che scorre
  },

  // Legge un JSON; se localStorage non è disponibile restituisce il valore di riserva
  load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false; // spazio esaurito o modalità privata
    }
  },

  // Aggiornamenti una tantum dei dati salvati sul telefono
  migra() {
    // v2 (8/12/2026): giovedì ha 3 nuove tappe all'inizio (garage, Capodichino, volo),
    // quindi le spunte "base-0-N" salvate prima diventano "base-0-(N+3)"
    if (this.load("lux-schema", 1) < 2) {
      const vecchie = this.load(this.KEYS.fatte, {});
      const nuove = {};
      Object.keys(vecchie).forEach(k => {
        const m = /^base-0-(\d+)$/.exec(k);
        nuove[m ? `base-0-${Number(m[1]) + 3}` : k] = vecchie[k];
      });
      this.save(this.KEYS.fatte, nuove);
      this.save("lux-schema", 2);
    }
  },

  // ---------- Tappe fatte ----------
  isFatta(id) {
    return !!this.load(this.KEYS.fatte, {})[id];
  },
  setFatta(id, valore) {
    const d = this.load(this.KEYS.fatte, {});
    if (valore) d[id] = true; else delete d[id];
    this.save(this.KEYS.fatte, d);
  }
};

// ---------- IndexedDB per i biglietti ----------
// Stesso database della versione precedente: i file già caricati restano visibili.
const TicketDB = {
  NAME: "lux-trip-db",
  STORE: "biglietti",
  _db: null,

  open() {
    if (this._db) return this._db;
    this._db = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB non disponibile"));
      const req = indexedDB.open(this.NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(this.STORE, { keyPath: "id" });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this._db;
  },

  // Esegue un'operazione sullo store e restituisce il risultato
  async _run(mode, fn) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE, mode);
      const req = fn(tx.objectStore(this.STORE));
      tx.oncomplete = () => resolve(req ? req.result : undefined);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  },

  all() { return this._run("readonly", s => s.getAll()); },
  get(id) { return this._run("readonly", s => s.get(id)); },
  put(item) { return this._run("readwrite", s => s.put(item)); },
  remove(id) { return this._run("readwrite", s => s.delete(id)); }
};
