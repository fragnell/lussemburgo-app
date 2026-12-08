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
  </svg>`
};
