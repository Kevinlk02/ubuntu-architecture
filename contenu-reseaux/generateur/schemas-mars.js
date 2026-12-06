/* Schémas des carrousels de mars 2027 — même trait que schemas.js */
const D0 = require('./schemas');
const { svg, ar, lb, sun, ground, R, P, person, INK, T, B, WALL, WALL2, EARTH, SKY } = D0._h;
const RED = '#B5532E', RED2 = '#9C4425', LAT = '#C4643A', STRAW = 'url(#thatch)', STONE = '#B8B2AA';
const D = {};
const bricks = (x, y, cols, rows, w, h, f = LAT) => { let s = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<rect x="${x + c * w + (r % 2 ? w / 2 : 0)}" y="${y + r * h}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="2"/>`; return s; };

/* ===================== LATÉRITE ===================== */
D.lateriteCover = () => { let b = `<rect width="968" height="780" fill="${SKY}"/>`;
  b += `<path d="M0 520 Q 484 470 968 520 L968 780 L0 780 Z" fill="${LAT}"/>`;
  b += `<path d="M380 780 Q 470 600 520 520 L560 520 Q 560 600 640 780 Z" fill="#D9824F" stroke="${INK}" stroke-width="3"/>`;
  b += `<path d="M0 560 Q 300 540 968 600" fill="none" stroke="${RED2}" stroke-width="3" stroke-dasharray="14 12"/><path d="M0 650 Q 400 630 968 690" fill="none" stroke="${RED2}" stroke-width="3" stroke-dasharray="14 12"/>`;
  b += sun(800, 150, 40);
  b += bricks(130, 380, 3, 4, 70, 34) + bricks(700, 410, 2, 3, 70, 34);
  return svg(968, 780, b); };
D.lateriteProfil = () => { let b = '';
  const layers = [['Sol de surface', '#8C6A4A', 60, 120], ['Horizon latéritique : riche en fer, rouge', LAT, 120, 280], ['Roche altérée', '#D8B48C', 280, 430], ['Roche mère', '#9A958E', 430, 580]];
  for (const [t, f, y0, y1] of layers) b += `<rect x="200" y="${y0}" width="300" height="${y1 - y0}" fill="${f}" stroke="${INK}" stroke-width="3"/>` + lb(530, (y0 + y1) / 2 + 8, t, 'start', 22, 700);
  for (let i = 0; i < 18; i++) b += `<circle cx="${220 + (i * 53) % 260}" cy="${140 + (i * 37) % 130}" r="5" fill="${RED2}"/>`;
  b += sun(110, 70, 26);
  for (let i = 0; i < 6; i++) b += `<line x1="${80 + i * 20}" y1="130" x2="${70 + i * 20}" y2="170" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`;
  b += lb(60, 220, 'Chaleur', 'start', 20, 800, T) + lb(60, 248, '+ pluies', 'start', 20, 800, B) + ar('M120 270 L190 330', INK, 4);
  return svg(968, 600, b); };
D.lateriteDurcit = () => { let b = ground(968, 470, 130);
  b += `<rect x="120" y="300" width="200" height="120" fill="${LAT}" stroke="${INK}" stroke-width="3" opacity=".75"/>` + lb(220, 260, 'Taillée humide', 'middle', 24, 800) + lb(220, 450, 'tendre, facile à couper', 'middle', 20, 500);
  b += ar('M360 360 L560 360', INK, 5) + sun(460, 200, 30) + lb(460, 120, 'Exposée à l’air', 'middle', 22, 700);
  b += `<rect x="620" y="300" width="200" height="120" fill="${RED2}" stroke="${INK}" stroke-width="4"/>` + lb(720, 260, 'Sèche', 'middle', 24, 800) + lb(720, 450, 'elle durcit', 'middle', 20, 500);
  return svg(968, 600, b); };
D.lateriteUsages = () => { let b = '';
  const col = (x, t, s, draw) => draw + lb(x, 470, t, 'middle', 24, 800) + lb(x, 502, s, 'middle', 19, 500);
  b += col(160, 'Les pistes', 'routes en terre rouge', `<path d="M60 420 L140 220 L180 220 L260 420 Z" fill="${LAT}" stroke="${INK}" stroke-width="3"/><line x1="160" y1="240" x2="160" y2="410" stroke="#fff" stroke-width="4" stroke-dasharray="14 14"/>`);
  b += col(484, 'Les blocs taillés', 'murs porteurs', bricks(374, 260, 3, 4, 70, 38));
  b += col(808, 'La terre à brique', 'BTC, pisé, enduits', `<path d="M708 420 Q 808 230 908 420 Z" fill="${LAT}" stroke="${INK}" stroke-width="3"/>`);
  b += `<line x1="322" y1="200" x2="322" y2="520" stroke="${INK}" stroke-opacity=".2" stroke-width="2"/><line x1="646" y1="200" x2="646" y2="520" stroke="${INK}" stroke-opacity=".2" stroke-width="2"/>`;
  return svg(968, 600, b); };

/* ===================== BRIQUE DE TERRE COMPRESSÉE ===================== */
D.btcCover = () => { let b = `<rect width="968" height="780" fill="${SKY}"/>` + ground(968, 640, 140);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const x = 190 + c * 100 + (r % 2 ? 50 : 0), y = 570 - r * 60; if (r % 2 && c === 5) continue;
    b += `<rect x="${x}" y="${y}" width="96" height="56" fill="${r % 3 ? WALL2 : '#C98458'}" stroke="${INK}" stroke-width="3"/><circle cx="${x + 30}" cy="${y + 28}" r="9" fill="none" stroke="${INK}" stroke-width="2" opacity=".5"/><circle cx="${x + 66}" cy="${y + 28}" r="9" fill="none" stroke="${INK}" stroke-width="2" opacity=".5"/>`; }
  return svg(968, 780, b); };
D.btcRecette = () => { let b = '';
  const pile = (x, label, f, sub) => `<path d="M${x - 90} 380 Q${x} 200 ${x + 90} 380 Z" fill="${f}" stroke="${INK}" stroke-width="3"/>` + lb(x, 430, label, 'middle', 24, 800) + lb(x, 460, sub, 'middle', 19, 500);
  b += pile(150, 'Terre', '#B9784F', 'tamisée') + `<text x="262" y="330" font-size="56" font-weight="900" fill="${INK}">+</text>`;
  b += pile(390, 'Stabilisant', '#D9D4CC', 'ciment ou chaux, en petite dose') + `<text x="502" y="330" font-size="56" font-weight="900" fill="${INK}">+</text>`;
  b += pile(620, 'Eau', '#9EC1DA', 'juste humide') + ar('M730 320 L800 320', INK, 5);
  b += `<rect x="815" y="280" width="110" height="64" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>` + lb(870, 430, 'Presse', 'middle', 24, 800);
  return svg(968, 600, b); };
D.btcPresse = () => { let b = ground(968, 520, 80);
  b += R(380, 200, 200, 320, '#7C7670') + R(410, 330, 140, 80, WALL2) + `<rect x="430" y="250" width="100" height="60" fill="${INK}"/>`;
  b += `<line x1="580" y1="280" x2="820" y2="120" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><circle cx="820" cy="120" r="16" fill="${T}"/>`;
  b += ar('M840 170 L800 260', T, 5) + ar('M480 180 L480 240', T, 6);
  b += lb(860, 300, 'Le levier', 'start', 22, 800) + lb(250, 250, 'Moule', 'end', 22, 800) + `<line x1="258" y1="245" x2="408" y2="360" stroke="${INK}" stroke-width="2"/>`;
  b += lb(484, 570, 'Presse manuelle : forte compression, formes régulières', 'middle', 22, 700, '#fff');
  return svg(968, 600, b); };
D.btcSechage = () => { let b = '';
  b += `<rect x="0" y="0" width="484" height="600" fill="#FBF0E6"/>` + ground(484, 480, 120);
  b += P('M150 480 L150 300 Q242 200 334 300 L334 480 Z', '#9A6A50') + `<path d="M210 470 Q 225 420 215 380 Q 240 410 250 380 Q 262 430 272 470 Z" fill="${T}"/>`;
  b += lb(242, 120, 'Brique cuite', 'middle', 26, 800) + lb(242, 152, 'four, bois, beaucoup d’énergie', 'middle', 20, 500);
  b += `<g transform="translate(484 0)"><rect width="484" height="600" fill="#F2F4F0"/>${ground(484, 480, 120)}`;
  b += `<path d="M90 240 L242 170 L394 240 Z" fill="${STRAW}" stroke="${INK}" stroke-width="3"/><line x1="110" y1="240" x2="110" y2="480" stroke="${INK}" stroke-width="5"/><line x1="374" y1="240" x2="374" y2="480" stroke="${INK}" stroke-width="5"/>`;
  b += bricks(150, 400, 3, 2, 64, 38, WALL2) + lb(242, 120, 'BTC', 'middle', 26, 800) + lb(242, 152, 'séchée à l’ombre, sans cuisson', 'middle', 20, 500) + '</g>';
  b += `<line x1="484" y1="0" x2="484" y2="600" stroke="${INK}" stroke-width="3"/>`;
  return svg(968, 600, b); };

/* ===================== ÉGLISE : COUPE ===================== */
D.egliseCoupe = () => { let b = `<rect width="968" height="600" fill="#fff"/>` + ground(968, 520, 80);
  b += P('M170 520 L300 200 L470 40 L470 520 Z', '#D8D3CB') + P('M798 520 L668 200 L498 40 L498 520 Z', '#C9C3BA');
  b += `<path d="M470 40 L498 40" stroke="#F2B544" stroke-width="8"/>`;
  b += `<path d="M472 50 L380 520 L590 520 L496 50 Z" fill="#F2B544" fill-opacity=".22"/>`;
  b += `<g stroke="#E8A21A" stroke-width="4">${[440, 470, 500, 530].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="30"/>`).join('')}</g>`;
  b += lb(484, 72, 'La fente de lumière', 'middle', 22, 800) + lb(250, 300, 'Voile de béton', 'middle', 22, 700) + lb(720, 300, 'Voile de béton', 'middle', 22, 700);
  b += lb(484, 470, 'La lumière tombe d’en haut', 'middle', 22, 800) + lb(484, 575, 'Deux voiles qui ne se touchent jamais', 'middle', 22, 700, '#fff');
  return svg(968, 600, b); };

/* ===================== MAISON AFRO-BRÉSILIENNE ===================== */
const afroFacade = (ox, oy, s = 1, annot = false) => { let b = `<g transform="translate(${ox} ${oy}) scale(${s})">`;
  b += P('M0 420 L0 60 L600 60 L600 420 Z', '#F0D9A8', 3) + P('M-20 60 L300 -40 L620 60 Z', '#C9A86A', 3) + `<circle cx="300" cy="20" r="22" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  b += `<rect x="-10" y="220" width="620" height="16" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 7; i++) b += `<rect x="${20 + i * 85}" y="236" width="14" height="184" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 4; i++) { const x = 60 + i * 140; b += `<rect x="${x}" y="100" width="60" height="96" fill="#5E8C7B" stroke="${INK}" stroke-width="3"/><g stroke="${INK}" stroke-width="1.5">${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${x}" y1="${110 + k * 15}" x2="${x + 60}" y2="${110 + k * 15}"/>`).join('')}</g>`; }
  for (let i = 0; i < 3; i++) b += `<path d="M${130 + i * 140} 420 L${130 + i * 140} 300 Q${165 + i * 140} 266 ${200 + i * 140} 300 L${200 + i * 140} 420 Z" fill="#5E8C7B" stroke="${INK}" stroke-width="3"/>`;
  b += '</g>'; return b; };
D.afroCover = () => svg(968, 780, `<rect width="968" height="780" fill="${SKY}"/>` + ground(968, 660, 120) + afroFacade(184, 200, 1));
D.afroTraversee = () => { let b = `<rect width="968" height="600" fill="#EEF3F6"/>`;
  b += `<path d="M60 380 Q 200 330 260 420 Q 230 520 130 540 Q 60 500 60 380 Z" fill="${EARTH}" stroke="${INK}" stroke-width="3"/>` + lb(150, 580, 'Brésil', 'middle', 24, 800);
  b += `<path d="M640 160 Q 760 120 900 170 L 920 300 Q 820 330 760 300 Q 700 290 650 260 Z" fill="${EARTH}" stroke="${INK}" stroke-width="3"/>` + lb(780, 360, 'Golfe du Bénin', 'middle', 24, 800);
  b += ar('M250 400 Q 450 200 680 250', T, 6) + ar('M680 290 Q 470 380 270 450', INK, 3);
  b += lb(470, 190, 'XIXe siècle : des retours', 'middle', 22, 800, T) + lb(470, 420, 'et des échanges', 'middle', 20, 600);
  b += lb(780, 230, 'Ouidah · Porto-Novo · Agoué · Aného', 'middle', 18, 700);
  return svg(968, 600, b); };
D.afroSignes = () => { let b = afroFacade(110, 120, .78);
  const n = (x, y, tx, t, a = 'start') => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${y}" stroke="${INK}" stroke-width="2"/>` + lb(tx + (a === 'start' ? 8 : -8), y + 7, t, a, 21, 700);
  b += n(560, 115, 640, 'Fronton et médaillon') + n(540, 220, 640, 'Persiennes : l’air passe') + n(560, 300, 640, 'Galerie à l’étage') + n(500, 400, 640, 'Colonnes et arcs');
  b += lb(344, 580, 'Une façade symétrique', 'middle', 21, 800);
  return svg(968, 600, b); };
D.afroClimat = () => { let b = ground(968, 520, 80);
  b += R(250, 160, 470, 360, '#F0D9A8') + R(230, 300, 510, 14, '#fff') + `<line x1="250" y1="300" x2="720" y2="300" stroke="${INK}" stroke-width="3"/>`;
  b += P('M210 160 L484 70 L758 160 Z', '#C9A86A');
  b += `<rect x="160" y="314" width="90" height="206" fill="${INK}" fill-opacity=".1"/><rect x="720" y="314" width="90" height="206" fill="${INK}" fill-opacity=".1"/>`;
  b += sun(110, 90, 26) + ar('M140 120 L230 170', T, 5);
  b += ar('M90 240 L560 240', B, 5) + ar('M560 240 L900 240', B, 5);
  b += lb(484, 200, 'Hauts plafonds : la chaleur monte', 'middle', 21, 700) + lb(110, 420, 'Galerie : ombre', 'start', 21, 800) + lb(484, 570, 'Persiennes ouvertes : l’air traverse', 'middle', 21, 700, '#fff');
  return svg(968, 600, b); };

/* ===================== DUPLEX ===================== */
D.duplexCoupe = () => { let b = ground(968, 520, 80);
  b += R(260, 360, 440, 160, '#F7F2EC') + R(260, 200, 440, 160, '#F7F2EC') + `<rect x="250" y="355" width="460" height="10" fill="${INK}"/>`;
  b += P('M110 180 L860 180 L860 200 L110 200 Z', '#6E4A33');
  b += `<path d="M260 520 L110 520 L110 200 L260 200 Z" fill="${INK}" fill-opacity=".07"/><path d="M700 520 L860 520 L860 200 L700 200 Z" fill="${INK}" fill-opacity=".07"/>`;
  b += sun(200, 70, 28) + ar('M230 100 L270 170', T, 5);
  b += ar('M60 300 L240 300', B, 5) + ar('M720 280 L920 260', B, 5);
  b += lb(484, 160, 'Toiture en porte-à-faux', 'middle', 22, 800) + lb(484, 290, 'Étage', 'middle', 22, 700) + lb(484, 450, 'Rez-de-chaussée', 'middle', 22, 700) + lb(60, 280, 'Air', 'start', 20, 800, B) + lb(185, 560, 'Ombre', 'middle', 22, 800, '#fff') + lb(780, 560, 'Ombre', 'middle', 22, 800, '#fff');
  return svg(968, 600, b); };
D.duplexBrise = () => { let b = ground(968, 520, 80) + R(200, 160, 560, 360, '#DDE7EC');
  for (let i = 0; i < 12; i++) b += `<rect x="${215 + i * 46}" y="160" width="16" height="360" fill="#3B3632" stroke="${INK}" stroke-width="1"/>`;
  b += P('M160 140 L800 140 L800 160 L160 160 Z', '#6E4A33');
  b += sun(880, 230, 26) + ar('M850 250 L770 300', T, 5) + ar('M850 300 L770 350', T, 5);
  b += lb(484, 110, 'Lames verticales devant les baies', 'middle', 22, 800) + lb(870, 420, 'Soleil bas', 'middle', 20, 800, T) + lb(870, 446, 'arrêté', 'middle', 20, 500);
  return svg(968, 600, b); };
D.gabion = () => { let b = ground(968, 540, 60);
  b += `<rect x="280" y="140" width="400" height="400" fill="#EDEAE5" stroke="${INK}" stroke-width="4"/>`;
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let y = 150; y < 530; y += 34) for (let x = 290; x < 670; x += 44) b += `<ellipse cx="${x + 20 + rnd() * 8}" cy="${y + 16}" rx="${18 + rnd() * 6}" ry="${13 + rnd() * 4}" fill="${['#B8B2AA', '#A39C93', '#C9C3BA', '#8F8880'][Math.floor(rnd() * 4)]}" stroke="${INK}" stroke-width="1.5"/>`;
  b += `<g stroke="${INK}" stroke-width="2" opacity=".7">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<line x1="${280 + i * 50}" y1="140" x2="${280 + i * 50}" y2="540"/><line x1="280" y1="${140 + i * 50}" x2="680" y2="${140 + i * 50}"/>`).join('')}</g>`;
  b += lb(700, 220, 'Cage en grillage d’acier', 'start', 21, 800) + lb(720, 330, 'Pierres sèches,', 'start', 21, 800) + lb(720, 356, 'sans mortier', 'start', 20, 500) + lb(720, 450, 'Masse : la pièce', 'start', 21, 800) + lb(720, 476, 'reste fraîche', 'start', 20, 500);
  return svg(968, 600, b); };

/* ===================== IMPLUVIUM ===================== */
D.impluviumCover = () => { let b = `<rect width="968" height="780" fill="${SKY}"/>`;
  b += `<circle cx="484" cy="390" r="330" fill="${STRAW}" stroke="${INK}" stroke-width="4"/>`;
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; b += `<line x1="${484 + Math.cos(a) * 110}" y1="${390 + Math.sin(a) * 110}" x2="${484 + Math.cos(a) * 330}" y2="${390 + Math.sin(a) * 330}" stroke="#8a6a30" stroke-width="2"/>`; }
  b += `<circle cx="484" cy="390" r="110" fill="#9EC1DA" stroke="${INK}" stroke-width="4"/><circle cx="484" cy="390" r="60" fill="#7FA9C8"/>`;
  return svg(968, 780, b); };
D.impluviumAnneau = () => { let b = `<circle cx="484" cy="300" r="250" fill="${WALL}" stroke="${INK}" stroke-width="8"/><circle cx="484" cy="300" r="110" fill="#FFF1C9" stroke="${INK}" stroke-width="6"/><circle cx="484" cy="300" r="40" fill="#9EC1DA" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; b += `<line x1="${484 + Math.cos(a) * 110}" y1="${300 + Math.sin(a) * 110}" x2="${484 + Math.cos(a) * 250}" y2="${300 + Math.sin(a) * 250}" stroke="${INK}" stroke-width="5"/>`; }
  b += lb(484, 240, 'Cour', 'middle', 24, 900) + lb(484, 375, 'Bassin', 'middle', 18, 700) + lb(760, 60, 'Pièces en anneau', 'start', 22, 800) + `<line x1="800" y1="70" x2="690" y2="170" stroke="${INK}" stroke-width="2"/>`;
  b += lb(60, 520, 'Chaque pièce s’ouvre', 'start', 22, 800) + lb(60, 548, 'sur la cour', 'start', 20, 500);
  return svg(968, 600, b); };
D.impluviumCoupe = () => { let b = ground(968, 520, 80);
  b += R(170, 330, 40, 190) + R(758, 330, 40, 190) + P('M110 320 L420 230 L420 250 L110 340 Z', STRAW) + P('M858 320 L548 230 L548 250 L858 340 Z', STRAW);
  b += `<rect x="404" y="496" width="160" height="24" fill="#9EC1DA" stroke="${INK}" stroke-width="3"/>`;
  b += sun(484, 70, 26) + ar('M484 110 L484 200', '#E8A21A', 5);
  b += ar('M440 400 L440 180', T, 5) + ar('M90 470 L330 470', B, 5) + ar('M878 470 L640 470', B, 5);
  b += lb(484, 30, 'Lumière du ciel', 'middle', 21, 800) + lb(410, 160, 'L’air chaud s’échappe', 'end', 21, 800, T) + lb(90, 440, 'Air frais', 'start', 21, 800, B);
  return svg(968, 600, b); };

/* ===================== GRENIERS ===================== */
const grenier = (x, base, s = 1) => { let b = `<g transform="translate(${x} ${base}) scale(${s})">`;
  b += `<ellipse cx="-50" cy="0" rx="22" ry="10" fill="${STONE}" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="0" rx="22" ry="10" fill="${STONE}" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="0" rx="22" ry="10" fill="${STONE}" stroke="${INK}" stroke-width="3"/>`;
  b += P('M-90 -14 Q-110 -150 -80 -230 L80 -230 Q110 -150 90 -14 Z', WALL);
  b += P('M-120 -220 L0 -360 L120 -220 Z', STRAW);
  b += `<rect x="-22" y="-205" width="44" height="40" fill="${INK}" rx="6"/>`;
  b += '</g>'; return b; };
D.grenierCover = () => `${svg(968, 780, `<rect width="968" height="780" fill="${SKY}"/>${ground(968, 640, 140)}${grenier(280, 640, 1.1)}${grenier(530, 640, 1.35)}${grenier(770, 640, 1)}`)}`;
D.grenierSol = () => { let b = ground(968, 500, 100) + grenier(484, 500, 1.15);
  for (let i = 0; i < 4; i++) b += ar(`M${200 + i * 30} 560 L${230 + i * 30} 505`, B, 4);
  b += lb(150, 590, 'Humidité du sol', 'start', 20, 800, '#fff') + lb(640, 400, 'Posé sur des pierres :', 'start', 21, 800) + lb(640, 426, 'au sec, loin des rongeurs', 'start', 20, 500) + `<line x1="636" y1="420" x2="560" y2="490" stroke="${INK}" stroke-width="2"/>`;
  return svg(968, 600, b); };
D.grenierToit = () => { let b = ground(968, 540, 60) + grenier(484, 540, 1.15);
  for (let i = 0; i < 8; i++) b += `<line x1="${280 + i * 50}" y1="${40 + (i % 2) * 20}" x2="${265 + i * 50}" y2="${100 + (i % 2) * 20}" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`;
  b += ar('M370 250 L290 330', B, 4) + ar('M600 250 L680 330', B, 4);
  b += lb(680, 200, 'Chapeau de paille :', 'start', 21, 800) + lb(680, 226, 'la pluie glisse ;', 'start', 20, 500) + lb(680, 252, 'on le soulève', 'start', 20, 500) + lb(680, 278, 'pour remplir', 'start', 20, 500);
  return svg(968, 600, b); };
D.grenierPorte = () => { let b = ground(968, 540, 60) + grenier(420, 540, 1.15);
  b += `<g stroke="#7B5A3A" stroke-width="10" stroke-linecap="round"><line x1="560" y1="540" x2="470" y2="330"/></g>`;
  for (let i = 0; i < 5; i++) b += `<line x1="${548 - i * 18}" y1="${510 - i * 40}" x2="${568 - i * 18}" y2="${505 - i * 40}" stroke="#7B5A3A" stroke-width="6"/>`;
  b += lb(620, 300, 'Une ouverture en hauteur,', 'start', 21, 800) + lb(620, 326, 'petite et fermée :', 'start', 20, 500) + lb(620, 352, 'on y monte par un tronc', 'start', 20, 500) + lb(620, 378, 'taillé en échelle', 'start', 20, 500);
  return svg(968, 600, b); };

/* ===================== CONSEILS (couvertures) ===================== */
D.budgetCover = () => { let b = '';
  const bars = [['Terrain', 150], ['Gros œuvre', 300], ['Toiture', 160], ['Second œuvre', 230], ['Finitions', 170], ['Imprévus', 90]];
  bars.forEach(([t, h], i) => { const x = 110 + i * 130; b += `<rect x="${x}" y="${460 - h}" width="90" height="${h}" fill="${i === 5 ? T : i % 2 ? WALL2 : WALL}" stroke="${INK}" stroke-width="3"/>` + lb(x + 45, 500, t, 'middle', 18, 700); });
  b += `<line x1="80" y1="460" x2="900" y2="460" stroke="${INK}" stroke-width="4"/>`;
  return svg(968, 560, b); };
D.terrainCover = () => { let b = `<rect width="968" height="560" fill="${SKY}"/>`;
  b += `<path d="M120 420 L300 160 L860 200 L780 470 Z" fill="#CFE3B4" stroke="${INK}" stroke-width="4" stroke-dasharray="16 10"/>`;
  for (const [x, y] of [[120, 420], [300, 160], [860, 200], [780, 470]]) b += `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="${T}" stroke="${INK}" stroke-width="3"/>`;
  b += `<g transform="translate(860 80)"><circle r="28" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M0 -24 L9 9 L0 3 L-9 9 Z" fill="${INK}"/><text y="-36" text-anchor="middle" font-size="20" font-weight="900">N</text></g>`;
  b += `<text x="490" y="350" text-anchor="middle" font-size="130" font-weight="900" fill="${T}" font-family="Inter Display">?</text>`;
  return svg(968, 560, b); };
D.foncierCover = () => { let b = '';
  b += `<g transform="translate(330 70) rotate(-4)"><rect width="320" height="420" fill="#fff" stroke="${INK}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="40" y1="${90 + i * 36}" x2="${i % 3 === 2 ? 200 : 280}" y2="${90 + i * 36}" stroke="${INK}" stroke-opacity=".35" stroke-width="6"/>`).join('')}<text x="160" y="56" text-anchor="middle" font-size="26" font-weight="900">TITRE FONCIER</text><circle cx="240" cy="360" r="40" fill="none" stroke="${T}" stroke-width="6"/></g>`;
  b += `<path d="M120 470 L230 330 L330 470 Z" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>` + `<g transform="translate(760 300)"><circle r="70" fill="#fff" stroke="${INK}" stroke-width="5"/><line x1="50" y1="50" x2="110" y2="110" stroke="${INK}" stroke-width="14" stroke-linecap="round"/></g>`;
  return svg(968, 560, b); };
D.permisCover = () => { let b = '';
  b += `<g transform="translate(170 80)"><rect width="460" height="330" fill="#fff" stroke="${INK}" stroke-width="5"/><line x1="230" y1="0" x2="230" y2="200" stroke="${INK}" stroke-width="5"/><line x1="0" y1="200" x2="300" y2="200" stroke="${INK}" stroke-width="5"/></g>`;
  b += `<g transform="translate(690 300) rotate(-14)"><rect x="-120" y="-60" width="240" height="120" rx="14" fill="none" stroke="${T}" stroke-width="8"/><text y="16" text-anchor="middle" font-size="46" font-weight="900" fill="${T}" font-family="Inter Display">APPROUVÉ</text></g>`;
  return svg(968, 560, b); };

module.exports = D;
