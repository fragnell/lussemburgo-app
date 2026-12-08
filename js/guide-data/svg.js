// ============================================================
//  ILLUSTRAZIONI SVG DELLA GUIDA (disegnate a mano, nessun file esterno)
//  Formato 16:9 (viewBox 640×360), usate come copertine.
// ============================================================

const GUIDA_SVG = {
  // Copertina della scheda Guida: profilo della città alta sopra la valle
  skyline: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disegno della città alta di Lussemburgo sopra la valle">
    <defs>
      <linearGradient id="sk-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2f5e"/><stop offset=".55" stop-color="#5a4f8f"/><stop offset="1" stop-color="#f29e6d"/></linearGradient>
      <linearGradient id="sk-valle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20304f"/><stop offset="1" stop-color="#121b30"/></linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#sk-cielo)"/>
    <g fill="#fff" opacity=".85"><circle cx="70" cy="50" r="1.6"/><circle cx="150" cy="90" r="1.2"/><circle cx="230" cy="40" r="1.4"/><circle cx="420" cy="60" r="1.2"/><circle cx="520" cy="35" r="1.6"/><circle cx="590" cy="95" r="1.1"/><circle cx="330" cy="28" r="1"/></g>
    <circle cx="540" cy="80" r="22" fill="#fdf3d8" opacity=".95"/>
    <!-- città alta -->
    <path fill="#2a2347" d="M0 250V190h30v-20h18v20h22v-34h16l8-30 8 30h14v34h26v-24h20v24h20v-50l6-40 6 40v50h18v-30h30v-24h12l10-42 10 42h12v24h26v30h24v-20h34v20h22v-40h14l9-36 9 36h14v40h30v-26h28v26h40v-18h26v18h30v60z"/>
    <!-- finestre accese -->
    <g fill="#ffd27a"><rect x="38" y="200" width="5" height="7"/><rect x="100" y="180" width="5" height="7"/><rect x="146" y="200" width="5" height="7"/><rect x="214" y="190" width="5" height="7"/><rect x="262" y="176" width="5" height="7"/><rect x="330" y="205" width="5" height="7"/><rect x="392" y="186" width="5" height="7"/><rect x="456" y="206" width="5" height="7"/><rect x="520" y="214" width="5" height="7"/><rect x="590" y="214" width="5" height="7"/></g>
    <!-- roccia e mura -->
    <path fill="#3b3157" d="M0 250h640v20c-40 6-70 22-120 22s-70-14-120-14-60 26-120 26-80-30-130-30S60 290 0 280z"/>
    <!-- fiume -->
    <rect y="300" width="640" height="60" fill="url(#sk-valle)"/>
    <path d="M0 345c60-6 120 6 180 0s120-8 180 0 140 6 280-2" stroke="#7fa7e8" stroke-width="2" fill="none" opacity=".6"/>
    <!-- ponte ad archi -->
    <path fill="#4a3f6b" d="M120 296H550V360H540V336A30 30 0 0 0 480 336V360H470V336A30 30 0 0 0 410 336V360H400V336A30 30 0 0 0 340 336V360H330V336A30 30 0 0 0 270 336V360H260V336A30 30 0 0 0 200 336V360H190V336A30 30 0 0 0 130 336V360H120Z"/>
    <!-- bandiera -->
    <g transform="translate(282 108)"><rect x="0" y="-38" width="2" height="40" fill="#ddd"/><rect x="2" y="-38" width="26" height="6" fill="#ed2939"/><rect x="2" y="-32" width="26" height="6" fill="#fff"/><rect x="2" y="-26" width="26" height="6" fill="#00a1de"/></g>
  </svg>`,

  // Zaino easyJet con le misure
  zaino: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disegno di uno zaino con le misure 45 per 36 per 20 centimetri">
    <defs>
      <linearGradient id="za-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff5f6d"/></linearGradient>
      <linearGradient id="za-z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fdb"/><stop offset="1" stop-color="#1d4fa8"/></linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#za-bg)"/>
    <circle cx="560" cy="60" r="90" fill="#fff" opacity=".1"/><circle cx="70" cy="320" r="110" fill="#fff" opacity=".08"/>
    <!-- zaino -->
    <g transform="translate(250 60)">
      <path d="M40 10c0-22 60-22 60 0" stroke="#173f86" stroke-width="12" fill="none" stroke-linecap="round"/>
      <rect x="0" y="10" width="140" height="210" rx="34" fill="url(#za-z)"/>
      <rect x="18" y="110" width="104" height="80" rx="18" fill="#2a63c6" stroke="#173f86" stroke-width="3"/>
      <path d="M30 130h80" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>
      <rect x="22" y="40" width="96" height="46" rx="14" fill="#3b7be6"/>
      <circle cx="70" cy="63" r="7" fill="#ffd166"/>
    </g>
    <!-- misure -->
    <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M220 70v210M212 70h16M212 280h16"/>
      <path d="M250 300h140M250 292v16M390 292v16"/>
      <path d="M410 250l40-30M404 244l12 12M444 214l12 12"/>
    </g>
    <g fill="#fff" font-family="system-ui, sans-serif" font-weight="700" font-size="22">
      <text x="160" y="182">45 cm</text>
      <text x="284" y="332">36 cm</text>
      <text x="456" y="214">20 cm</text>
    </g>
    <!-- oggetti -->
    <g transform="translate(70 60)"><rect width="56" height="76" rx="8" fill="#7a1f2b"/><circle cx="28" cy="32" r="12" fill="none" stroke="#e9c46a" stroke-width="3"/><rect x="14" y="54" width="28" height="4" rx="2" fill="#e9c46a"/></g>
    <g transform="translate(500 120)"><rect width="44" height="80" rx="9" fill="#17202e"/><rect x="5" y="9" width="34" height="58" rx="4" fill="#8ecae6"/><path d="M14 30h16M14 38h12" stroke="#17202e" stroke-width="3" stroke-linecap="round"/></g>
    <g transform="translate(520 250)"><rect width="60" height="40" rx="6" fill="#fff" opacity=".9"/><text x="30" y="27" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="16" fill="#ff5f6d">100 ml</text></g>
    <g transform="translate(80 210)"><rect width="34" height="70" rx="10" fill="#8ecae6"/><rect x="8" y="-10" width="18" height="14" rx="4" fill="#fff"/></g>
  </svg>`,

  // Arrivo a Findel: aereo in atterraggio e tram
  findel: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disegno di un aereo che atterra e del tram all'aeroporto">
    <defs>
      <linearGradient id="fi-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6f2"/><stop offset="1" stop-color="#d9f0fb"/></linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#fi-cielo)"/>
    <!-- nuvole -->
    <g fill="#fff" opacity=".9"><ellipse cx="120" cy="70" rx="56" ry="18"/><ellipse cx="160" cy="58" rx="34" ry="20"/><ellipse cx="470" cy="50" rx="60" ry="16"/><ellipse cx="505" cy="40" rx="30" ry="16"/></g>
    <!-- colline -->
    <path d="M0 250c80-40 160-40 240-10s160 20 240-10 120-20 160 0v130H0z" fill="#8fc98b"/>
    <path d="M0 275c100-25 200-10 300 5s220 10 340-10v90H0z" fill="#5fae6a"/>
    <!-- aereo -->
    <g transform="translate(330 120) rotate(8)">
      <path d="M-120 0c0-10 20-16 40-16h150c20 0 34 8 40 16-6 8-20 16-40 16H-80c-20 0-40-6-40-16z" fill="#fff" stroke="#c7d3e0" stroke-width="2"/>
      <path d="M-20 -2l-40-52h22l60 52zM-20 14l-40 40h22l50-40z" fill="#ff6b35"/>
      <path d="M-110 -6l-18-34h16l26 30z" fill="#ff6b35"/>
      <g fill="#3b4a5f"><circle cx="-60" cy="2" r="3.5"/><circle cx="-44" cy="2" r="3.5"/><circle cx="-28" cy="2" r="3.5"/><circle cx="-12" cy="2" r="3.5"/><circle cx="4" cy="2" r="3.5"/><circle cx="20" cy="2" r="3.5"/><circle cx="36" cy="2" r="3.5"/></g>
      <path d="M70 -6c8 0 14 4 18 8h-18z" fill="#3b4a5f"/>
    </g>
    <!-- binari e tram -->
    <rect y="318" width="640" height="6" fill="#6b7280"/>
    <g transform="translate(60 262)">
      <rect width="300" height="52" rx="14" fill="#e30613"/>
      <rect y="36" width="300" height="10" fill="#b0050f"/>
      <g fill="#cfe8fb"><rect x="18" y="10" width="40" height="20" rx="4"/><rect x="70" y="10" width="40" height="20" rx="4"/><rect x="122" y="10" width="40" height="20" rx="4"/><rect x="174" y="10" width="40" height="20" rx="4"/><rect x="226" y="10" width="56" height="20" rx="4"/></g>
      <g fill="#333"><circle cx="50" cy="52" r="8"/><circle cx="110" cy="52" r="8"/><circle cx="190" cy="52" r="8"/><circle cx="250" cy="52" r="8"/></g>
      <path d="M150 0l-10-14h40l-10 14" stroke="#333" stroke-width="3" fill="none"/>
    </g>
    <!-- cartello -->
    <g transform="translate(470 230)"><rect x="18" y="30" width="4" height="60" fill="#555"/><rect width="120" height="40" rx="8" fill="#0b5cad"/><text x="60" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="17" fill="#fff">T1 · gratis</text></g>
  </svg>`,
  // Frasi utili: fumetti con le prime parole da imparare
  parole: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fumetti con le parole Moien, Merci, Äddi e Bonjour">
    <defs><linearGradient id="pa-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e9bb8"/><stop offset="1" stop-color="#0b4f9c"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#pa-bg)"/>
    <g fill="#fff" opacity=".08"><circle cx="560" cy="60" r="120"/><circle cx="60" cy="330" r="90"/></g>
    <!-- Moien -->
    <g transform="translate(70 70)">
      <path d="M0 24C0 10 10 0 24 0h228c14 0 24 10 24 24v84c0 14-10 24-24 24H90l-40 34 8-34H24C10 132 0 122 0 108z" fill="#fff"/>
      <text x="138" y="88" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="58" fill="#0b4f9c">Moien!</text>
    </g>
    <!-- Merci -->
    <g transform="translate(380 52)">
      <path d="M0 20C0 9 9 0 20 0h160c11 0 20 9 20 20v62c0 11-9 20-20 20h-30l6 30-36-30H20C9 102 0 93 0 82z" fill="#ed2939"/>
      <text x="100" y="66" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="40" fill="#fff">Merci</text>
    </g>
    <!-- Äddi -->
    <g transform="translate(400 200)">
      <path d="M0 20C0 9 9 0 20 0h150c11 0 20 9 20 20v58c0 11-9 20-20 20H60l-30 28 4-28H20C9 98 0 89 0 78z" fill="#00a1de" stroke="#fff" stroke-width="3"/>
      <text x="95" y="63" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="40" fill="#fff">Äddi</text>
    </g>
    <!-- Bonjour -->
    <g transform="translate(120 236)">
      <path d="M0 16C0 7 7 0 16 0h170c9 0 16 7 16 16v44c0 9-7 16-16 16h-24l4 24-30-24H16C7 76 0 69 0 60z" fill="#fdf3d8"/>
      <text x="101" y="50" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="30" fill="#5a4f8f">Bonjour</text>
    </g>
    <!-- bandiera -->
    <g transform="translate(560 300)"><rect width="54" height="12" fill="#ed2939"/><rect y="12" width="54" height="12" fill="#fff"/><rect y="24" width="54" height="12" fill="#00a1de"/></g>
  </svg>`,

  // Buone maniere: tavolino di un caffè con lavagnetta
  galateo: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tavolino di un caffè con due tazze fumanti e una lavagnetta con scritto Moien">
    <defs><linearGradient id="ga-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e6c8"/><stop offset="1" stop-color="#e9b98a"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#ga-bg)"/>
    <!-- vetrina con tenda a righe -->
    <g transform="translate(40 30)">
      <rect width="300" height="40" fill="#0b5cad"/>
      <g fill="#fff"><rect x="30" width="30" height="40"/><rect x="90" width="30" height="40"/><rect x="150" width="30" height="40"/><rect x="210" width="30" height="40"/><rect x="270" width="30" height="40"/></g>
      <path d="M0 40h300l-15 18H15z" fill="#0a4c90"/>
      <rect x="20" y="62" width="260" height="140" rx="6" fill="#fff8ec" stroke="#b7865a" stroke-width="6"/>
      <g fill="#ffd27a" opacity=".9"><circle cx="70" cy="110" r="10"/><circle cx="150" cy="96" r="12"/><circle cx="230" cy="118" r="9"/></g>
      <text x="150" y="168" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="24" fill="#b7865a">Café</text>
    </g>
    <!-- lavagnetta -->
    <g transform="translate(420 70)">
      <path d="M20 200 60 40M160 200 120 40" stroke="#7a5230" stroke-width="8"/>
      <rect x="20" y="20" width="140" height="130" rx="8" fill="#2f3a35" stroke="#7a5230" stroke-width="8"/>
      <g font-family="system-ui, sans-serif" fill="#f4f1e8" text-anchor="middle">
        <text x="90" y="62" font-size="28" font-weight="800">Moien!</text>
        <text x="90" y="96" font-size="19">Merci</text>
        <text x="90" y="126" font-size="19">Äddi</text>
      </g>
    </g>
    <!-- tavolino -->
    <ellipse cx="260" cy="268" rx="190" ry="26" fill="#7a5230"/>
    <rect x="250" y="280" width="20" height="80" fill="#5e3e22"/>
    <!-- tazze -->
    <g transform="translate(160 214)">
      <path d="M0 10h56v20a24 24 0 0 1-24 24h-8A24 24 0 0 1 0 30z" fill="#fff"/>
      <path d="M56 18h8a10 10 0 0 1 0 20h-9" fill="none" stroke="#fff" stroke-width="6"/>
      <ellipse cx="28" cy="10" rx="28" ry="6" fill="#6b3f1f"/>
      <path d="M18-6c-6-10 6-14 0-26M38-6c-6-10 6-14 0-26" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>
    </g>
    <g transform="translate(300 214)">
      <path d="M0 10h56v20a24 24 0 0 1-24 24h-8A24 24 0 0 1 0 30z" fill="#ed2939"/>
      <path d="M56 18h8a10 10 0 0 1 0 20h-9" fill="none" stroke="#ed2939" stroke-width="6"/>
      <ellipse cx="28" cy="10" rx="28" ry="6" fill="#6b3f1f"/>
      <path d="M28-6c-6-10 6-14 0-26" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>
    </g>
  </svg>`,

  // Angolo foto: mirino sulla città al tramonto
  foto: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mirino di una macchina fotografica puntato sulla città al tramonto">
    <defs><linearGradient id="fo-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a6b"/><stop offset=".6" stop-color="#b75c8f"/><stop offset="1" stop-color="#f7a76c"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#fo-cielo)"/>
    <circle cx="420" cy="250" r="46" fill="#ffd9a0" opacity=".95"/>
    <path fill="#2a2347" d="M0 360V250h40v-30h20v30h30v-60h14l10-36 10 36h14v60h40v-40h26v40h40v-80l8-50 8 50v80h30v-30h40v-30h16l12-46 12 46h16v30h36v40h30v-26h40v26h34v-50h14l10-30 10 30h14v50h54v110z"/>
    <g fill="#ffd27a"><rect x="70" y="272" width="6" height="8"/><rect x="150" y="262" width="6" height="8"/><rect x="232" y="250" width="6" height="8"/><rect x="330" y="284" width="6" height="8"/><rect x="470" y="276" width="6" height="8"/><rect x="560" y="300" width="6" height="8"/></g>
    <!-- mirino -->
    <g stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".95">
      <path d="M120 70V40h40M520 70V40h-40M120 290v30h40M520 290v30h-40"/>
    </g>
    <g stroke="#fff" stroke-width="2" opacity=".6"><path d="M320 160v40M300 180h40"/></g>
    <g font-family="system-ui, sans-serif" font-weight="800" fill="#fff">
      <circle cx="146" cy="92" r="7" fill="#ed2939"/><text x="162" y="99" font-size="20">REC</text>
      <text x="494" y="99" font-size="20" text-anchor="end">16:35</text>
    </g>
  </svg>`,

  // Missioni di Ludovica: la volpe Renert tra le stelle, con il castello
  ludovica: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una volpe sorridente tra le stelle con un castello sullo sfondo">
    <defs><linearGradient id="lu-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f6e5c"/><stop offset="1" stop-color="#12a17a"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#lu-bg)"/>
    <!-- colline e castello -->
    <path d="M0 300c90-40 190-40 290-10s200 20 350-30v100H0z" fill="#0c5a4b"/>
    <g transform="translate(470 150)" fill="#0a4a3e">
      <rect x="0" y="40" width="120" height="80"/><rect x="-10" y="10" width="34" height="110"/><rect x="96" y="0" width="34" height="120"/>
      <path d="M-10 10h8v-10h8v10h8v-10h10v10M96 0h8v-10h8v10h8v-10h10v10"/>
      <path d="M-14 10 7-22 28 10zM92 0l21-34L134 0z"/>
      <rect x="48" y="80" width="24" height="40" rx="12" fill="#ffd27a"/>
      <rect x="4" y="40" width="8" height="12" fill="#ffd27a"/><rect x="110" y="30" width="8" height="12" fill="#ffd27a"/>
    </g>
    <!-- stelle -->
    <g fill="#ffd27a">
      <path d="M90 60l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z"/>
      <path d="M520 50l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>
      <path d="M150 220l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>
      <path d="M420 80l4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z"/>
    </g>
    <!-- volpe -->
    <g transform="translate(320 190)">
      <path d="M-78-60-92-150-20-92z" fill="#e8731a"/><path d="M78-60 92-150 20-92z" fill="#e8731a"/>
      <path d="M-74-72-84-132-36-92z" fill="#7a3b10"/><path d="M74-72 84-132 36-92z" fill="#7a3b10"/>
      <path d="M-95-70Q0-130 95-70Q80 20 0 70Q-80 20-95-70z" fill="#f28c28"/>
      <path d="M-95-70Q-60-20 0 70Q-80 20-95-70zM95-70Q60-20 0 70Q80 20 95-70z" fill="#fff4e6"/>
      <path d="M-40 0Q0-10 40 0L0 70z" fill="#fff4e6"/>
      <ellipse cx="-36" cy="-30" rx="10" ry="13" fill="#2a1a0e"/><ellipse cx="36" cy="-30" rx="10" ry="13" fill="#2a1a0e"/>
      <circle cx="-32" cy="-35" r="3.5" fill="#fff"/><circle cx="40" cy="-35" r="3.5" fill="#fff"/>
      <ellipse cx="0" cy="56" rx="14" ry="10" fill="#2a1a0e"/>
      <path d="M-14 30q14 10 28 0" stroke="#2a1a0e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="-58" cy="2" r="9" fill="#f6a5a5" opacity=".7"/><circle cx="58" cy="2" r="9" fill="#f6a5a5" opacity=".7"/>
    </g>
  </svg>`,

  // Sfida di gruppo: coppa con coriandoli
  sfida: `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una coppa dorata tra i coriandoli">
    <defs>
      <linearGradient id="sf-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4572e"/><stop offset="1" stop-color="#9b2d6f"/></linearGradient>
      <linearGradient id="sf-oro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7c948"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#d9a21b"/></linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#sf-bg)"/>
    <g opacity=".9">
      <rect x="80" y="60" width="14" height="8" rx="2" fill="#ffd27a" transform="rotate(30 87 64)"/>
      <rect x="160" y="140" width="14" height="8" rx="2" fill="#00a1de" transform="rotate(-20 167 144)"/>
      <rect x="110" y="250" width="14" height="8" rx="2" fill="#fff" transform="rotate(50 117 254)"/>
      <rect x="500" y="70" width="14" height="8" rx="2" fill="#fff" transform="rotate(-40 507 74)"/>
      <rect x="560" y="190" width="14" height="8" rx="2" fill="#ffd27a" transform="rotate(20 567 194)"/>
      <rect x="470" y="270" width="14" height="8" rx="2" fill="#00a1de" transform="rotate(70 477 274)"/>
      <circle cx="220" cy="60" r="5" fill="#fff"/><circle cx="430" cy="40" r="5" fill="#00a1de"/><circle cx="540" cy="120" r="4" fill="#fff"/><circle cx="70" cy="180" r="5" fill="#ffd27a"/>
    </g>
    <g transform="translate(320 170)">
      <path d="M-80-110h160v40a80 80 0 0 1-160 0z" fill="url(#sf-oro)"/>
      <path d="M-80-90h-30a36 36 0 0 0 36 46M80-90h30a36 36 0 0 1-36 46" fill="none" stroke="#f7c948" stroke-width="12"/>
      <rect x="-14" y="8" width="28" height="44" fill="#d9a21b"/>
      <rect x="-60" y="52" width="120" height="22" rx="6" fill="#7a3b10"/>
      <rect x="-76" y="74" width="152" height="26" rx="6" fill="#5a2a0b"/>
      <path d="M0-92l10 20 22 3-16 15 4 22-20-11-20 11 4-22-16-15 22-3z" fill="#fff" opacity=".9"/>
    </g>
  </svg>`
};
