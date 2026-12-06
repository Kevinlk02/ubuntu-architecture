/* Schémas techniques dessinés en SVG, style planche d'architecte :
   trait encre, terre cuite en aplat, flèches chaudes (orange) et fraîches (bleu). */
const INK = '#2B2725', T = '#D9662F', B = '#4F86B0', WALL = '#E9B596', WALL2 = '#D9926C', EARTH = '#CDB59C', SKY = '#F4F1EC';

const svg = (W, H, body) => `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
<defs>
 <marker id="mt" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${T}"/></marker>
 <marker id="mb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${B}"/></marker>
 <marker id="mk" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${INK}"/></marker>
 <pattern id="earth" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="${EARTH}"/><line x1="0" y1="0" x2="0" y2="14" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/></pattern>
 <pattern id="thatch" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#C9A86A"/><line x1="0" y1="8" x2="4" y2="0" stroke="#8a6a30" stroke-width="1.4"/></pattern>
 <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${WALL}"/><circle cx="8" cy="8" r="3" fill="${T}"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`;

const ar = (d, c = T, w = 6) => `<path d="${d}" fill="none" stroke="${c === T ? T : c === B ? B : INK}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#${c === T ? 'mt' : c === B ? 'mb' : 'mk'})"/>`;
const lb = (x, y, t, a = 'start', s = 22, w = 700, col = INK) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${col}" paint-order="stroke" stroke="${col === '#fff' ? INK : '#fff'}" stroke-width="6" stroke-linejoin="round">${t}</text>`;
const sun = (x, y, r = 34) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F2B544" stroke="${INK}" stroke-width="3"/>` +
  Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${x + Math.cos(a) * (r + 10)}" y1="${y + Math.sin(a) * (r + 10)}" x2="${x + Math.cos(a) * (r + 24)}" y2="${y + Math.sin(a) * (r + 24)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; }).join('');
const ground = (W, y, h = 60) => `<rect x="0" y="${y}" width="${W}" height="${h}" fill="url(#earth)"/><line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
const R = (x, y, w, h, f = WALL, sw = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="${sw}"/>`;
const P = (d, f = WALL, sw = 3) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const person = (x, y, s = 1, c = INK) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-92" r="13"/><path d="M-14 -74 h28 l6 44 h-10 l-2 30 h-16 l-2 -30 h-10 z"/></g>`;

/* motif de claustra : bloc carré avec découpe */
function claustraBlock(x, y, s, k) {
  const c = x + s / 2, m = y + s / 2, q = s * .3;
  const cut = [
    `<circle cx="${c}" cy="${m}" r="${q}" fill="#fff"/><circle cx="${c}" cy="${m}" r="${q * .4}" fill="${WALL2}"/>`,
    `<path d="M${c} ${m - q * 1.2} L${c + q * 1.2} ${m} L${c} ${m + q * 1.2} L${c - q * 1.2} ${m} Z" fill="#fff"/>`,
    `<path d="M${x + s * .2} ${y + s * .2} L${x + s * .8} ${y + s * .8} M${x + s * .8} ${y + s * .2} L${x + s * .2} ${y + s * .8}" stroke="#fff" stroke-width="${s * .13}" stroke-linecap="round"/>`,
    `<circle cx="${x + s * .32}" cy="${y + s * .32}" r="${s * .12}" fill="#fff"/><circle cx="${x + s * .68}" cy="${y + s * .32}" r="${s * .12}" fill="#fff"/><circle cx="${x + s * .32}" cy="${y + s * .68}" r="${s * .12}" fill="#fff"/><circle cx="${x + s * .68}" cy="${y + s * .68}" r="${s * .12}" fill="#fff"/>`
  ][k % 4];
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${WALL2}" stroke="${INK}" stroke-width="2"/>${cut}`;
}

const D = {};

/* ===================== CLAUSTRA ===================== */
D.claustraCover = () => { let b = ''; const s = 96, cols = 9, rows = 7, x0 = (968 - cols * s) / 2, y0 = (780 - rows * s) / 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += claustraBlock(x0 + c * s, y0 + r * s, s, [0, 1, 3, 2, 1, 0, 2, 3, 3][(r * 4 + c * 7 + (r * c) % 3) % 9]);
  return svg(968, 780, `<rect width="968" height="780" fill="${SKY}"/>${b}`); };

D.claustraSoleil = () => { let b = ground(968, 500, 100), blocks = '';
  for (let i = 0; i < 6; i++) blocks += `<rect x="420" y="${140 + i * 60}" width="44" height="52" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>`;
  b += R(410, 100, 64, 40, '#fff') + blocks + R(410, 100, 560, 26, '#fff');
  b += sun(120, 110);
  for (let i = 0; i < 6; i++) b += `<line x1="170" y1="${120 + i * 4}" x2="${430}" y2="${166 + i * 60}" stroke="#F2B544" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) b += `<path d="M464 ${166 + i * 60} L${600 + i * 40} 500 L${640 + i * 40} 500 L464 ${190 + i * 60}" fill="#F2B544" fill-opacity=".28"/>`;
  for (let i = 0; i < 5; i++) b += `<ellipse cx="${620 + i * 48}" cy="500" rx="16" ry="5" fill="#F2B544"/>`;
  b += lb(60, 220, 'Soleil direct') + lb(520, 90, 'Claustra') + lb(640, 470, 'Taches de lumière douce') + lb(70, 560, 'Dehors', 'start', 22, 700, '#fff') + lb(870, 560, 'Dedans', 'end', 22, 700, '#fff');
  return svg(968, 600, b); };

D.claustraAir = () => { let b = ground(968, 520, 80) + R(420, 120, 54, 400, 'none');
  for (let i = 0; i < 7; i++) b += `<rect x="420" y="${126 + i * 56}" width="54" height="40" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>`;
  b += R(474, 110, 420, 18, '#fff');
  for (let i = 0; i < 4; i++) b += ar(`M90 ${200 + i * 80} C 260 ${190 + i * 80}, 330 ${180 + i * 80}, ${560} ${175 + i * 80}`, B, 6);
  b += ar('M680 440 C 760 380, 780 260, 860 150', T, 6) + ar('M760 470 C 840 400, 870 280, 900 190', T, 6);
  b += lb(80, 160, 'Air frais (brise)') + lb(600, 110 - 20, 'L’air passe, la chaleur sort', 'start') + lb(447, 570, 'Mur perforé', 'middle', 22, 700, '#fff');
  return svg(968, 600, b); };

D.claustraVue = () => { let b = ground(968, 520, 80);
  for (let i = 0; i < 7; i++) b += `<rect x="440" y="${126 + i * 56}" width="90" height="40" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>`;
  b += person(210, 520, 1.6) + person(760, 520, 1.6, '#7a6f66');
  b += `<line x1="230" y1="368" x2="445" y2="270" stroke="${INK}" stroke-width="3" stroke-dasharray="10 8"/><line x1="230" y1="368" x2="445" y2="460" stroke="${INK}" stroke-width="3" stroke-dasharray="10 8"/>`;
  b += `<path d="M445 262 l14 14 M459 262 l-14 14" stroke="${T}" stroke-width="5"/><path d="M445 452 l14 14 M459 452 l-14 14" stroke="${T}" stroke-width="5"/>`;
  b += `<line x1="740" y1="368" x2="300" y2="368" stroke="${B}" stroke-width="4" stroke-dasharray="10 8"/>`;
  b += lb(120, 140, 'Le passant : vue coupée en biais') + lb(620, 140, 'L’habitant : vue dégagée');
  return svg(968, 600, b); };

/* ===================== TERRE CRUE / PISÉ ===================== */
D.piseInertie = () => { const W = 968, H = 600, x0 = 90, x1 = 900, y0 = 300;
  let b = `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${INK}" stroke-opacity=".2" stroke-width="2"/>`;
  const curve = (amp, sh, col, w) => { let d = ''; for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120, t = i / 120 * Math.PI * 4; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (y0 - Math.sin(t - sh) * amp).toFixed(1); } return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
  b += curve(170, 0, T, 7) + curve(55, 1.25, B, 7);
  b += `<line x1="${x0 + (x1 - x0) * (Math.PI / 2) / (4 * Math.PI)}" y1="110" x2="${x0 + (x1 - x0) * (Math.PI / 2 + 1.25) / (4 * Math.PI)}" y2="110" stroke="${INK}" stroke-width="3" marker-end="url(#mk)"/>`;
  b += lb(x0, 70, 'Température dehors', 'start', 24, 800, T) + lb(x0 + 120, 560, 'Température dedans, derrière un mur en terre épais', 'start', 24, 800, B);
  b += lb(250, 145, 'Décalage de plusieurs heures', 'start', 20, 700);
  b += `<g font-size="18" fill="${INK}" opacity=".6"><text x="${x0}" y="${y0 + 30}">jour</text><text x="${x0 + 200}" y="${y0 + 30}">nuit</text><text x="${x0 + 405}" y="${y0 + 30}">jour</text><text x="${x0 + 605}" y="${y0 + 30}">nuit</text></g>`;
  return svg(W, H, b); };

D.piseJourNuit = () => { let b = '';
  const half = (ox, day) => {
    let s = `<rect x="${ox}" y="0" width="484" height="600" fill="${day ? '#FFF7E8' : '#E9EEF4'}"/>` + ground(484, 500, 100).replace(/x="0"/g, `x="${ox}"`).replace('x1="0"', `x1="${ox}"`).replace('x2="484"', `x2="${ox + 484}"`);
    s += R(ox + 110, 230, 60, 270, day ? 'url(#dots)' : WALL) + R(ox + 330, 230, 60, 270, day ? 'url(#dots)' : WALL) + R(ox + 90, 200, 320, 30, '#fff');
    if (day) { s += sun(ox + 60, 80, 28) + ar(`M${ox + 90} 110 L${ox + 140} 220`, T, 5) + ar(`M${ox + 400} 90 L${ox + 360} 220`, T, 5) + lb(ox + 242, 380, 'Frais', 'middle', 26, 800, B); }
    else { s += `<circle cx="${ox + 420}" cy="80" r="26" fill="#D8DEE8" stroke="${INK}" stroke-width="3"/>` + ar(`M${ox + 170} 330 L${ox + 230} 330`, T, 5) + ar(`M${ox + 330} 360 L${ox + 270} 360`, T, 5) + ar(`M${ox + 20} 450 L${ox + 100} 450`, B, 5) + lb(ox + 242, 300, 'Tiède', 'middle', 26, 800, T); }
    s += lb(ox + 242, 560, day ? 'Le jour : le mur stocke' : 'La nuit : il restitue', 'middle', 24, 800, '#fff');
    return s; };
  b += half(0, true) + half(484, false) + `<line x1="484" y1="0" x2="484" y2="600" stroke="${INK}" stroke-width="3"/>`;
  return svg(968, 600, b); };

D.piseCouches = () => { let b = ground(968, 540, 60);
  for (let i = 0; i < 9; i++) b += `<rect x="330" y="${180 + i * 40}" width="300" height="40" fill="${i % 2 ? WALL : WALL2}" stroke="${INK}" stroke-width="1.5"/>`;
  b += R(300, 60, 26, 480, '#B98B5C') + R(634, 60, 26, 480, '#B98B5C') + `<path d="M480 40 L480 150" stroke="${INK}" stroke-width="10"/><rect x="440" y="150" width="80" height="26" fill="${INK}"/>`;
  b += ar('M560 80 L520 150', INK, 4) + lb(570, 80, 'Pilon : on tasse la terre') + lb(120, 120, 'Coffrage', 'start') + `<line x1="215" y1="130" x2="300" y2="200" stroke="${INK}" stroke-width="2"/>`;
  b += lb(680, 300, 'Couches damées') + lb(680, 330, 'de 10 à 15 cm', 'start', 22, 500) + `<line x1="676" y1="310" x2="630" y2="320" stroke="${INK}" stroke-width="2"/>`;
  return svg(968, 600, b); };

/* ===================== KOUTAMMAKOU / TAKIENTA ===================== */
const tower = (x, base, w, h, roof = true) => {
  let s = P(`M${x} ${base} L${x} ${base - h} Q${x + w / 2} ${base - h - 14} ${x + w} ${base - h} L${x + w} ${base} Z`, WALL);
  if (roof) s += P(`M${x - 14} ${base - h + 4} L${x + w / 2} ${base - h - w * 1.05} L${x + w + 14} ${base - h + 4} Z`, 'url(#thatch)');
  return s; };
D.takientaCover = () => { let b = `<rect width="968" height="780" fill="${SKY}"/>` + ground(968, 640, 140);
  b += P('M150 640 L150 420 L820 420 L820 640 Z', WALL2);
  b += tower(110, 640, 130, 300) + tower(728, 640, 130, 300) + tower(300, 640, 120, 360) + tower(540, 640, 120, 360);
  b += P('M425 640 L425 560 Q455 520 485 560 L485 640 Z', INK);
  b += `<g stroke="${INK}" stroke-width="2" opacity=".35">${Array.from({ length: 8 }, (_, i) => `<line x1="${170 + i * 80}" y1="470" x2="${200 + i * 80}" y2="470"/>`).join('')}</g>`;
  return svg(968, 780, b); };
D.takientaCoupe = () => { let b = ground(968, 520, 80);
  b += R(180, 300, 600, 220, WALL) + R(170, 290, 620, 22, WALL2) + `<line x1="480" y1="312" x2="480" y2="520" stroke="${INK}" stroke-width="3"/>`;
  b += tower(220, 290, 110, 120) + tower(630, 290, 110, 120) + P('M400 290 L400 240 Q440 228 480 240 L480 290 Z', WALL);
  b += lb(330, 430, 'Rez-de-chaussée', 'middle', 22) + lb(330, 458, 'animaux, cuisine, abri', 'middle', 20, 500) + lb(630, 430, 'Accès par', 'middle', 22) + lb(630, 458, 'une échelle-tronc', 'middle', 20, 500);
  b += lb(275, 40, 'Greniers à grains', 'middle', 22) + `<line x1="275" y1="50" x2="275" y2="80" stroke="${INK}" stroke-width="2"/>` + lb(685, 40, 'Chambres à l’étage', 'middle', 22) + `<line x1="685" y1="50" x2="685" y2="90" stroke="${INK}" stroke-width="2"/>`;
  b += lb(480, 275, 'Terrasse', 'middle', 22);
  return svg(968, 600, b); };
D.takientaTerrasse = () => { let b = ground(968, 520, 80) + R(120, 330, 728, 190, WALL) + R(110, 316, 748, 24, WALL2);
  b += tower(140, 316, 120, 140) + tower(708, 316, 120, 140);
  for (let i = 0; i < 9; i++) b += `<ellipse cx="${320 + i * 40}" cy="306" rx="16" ry="8" fill="#E8C34A" stroke="${INK}" stroke-width="2"/>`;
  b += sun(484, 90, 30) + ar('M484 150 L484 260', T, 5);
  b += lb(484, 380, 'Le toit sert de cour : on y sèche les récoltes', 'middle', 23) + lb(484, 412, 'et on y vit à la fraîche du soir', 'middle', 21, 500);
  return svg(968, 600, b); };

/* ===================== VOÛTE NUBIENNE ===================== */
D.voute = (W = 968, H = 780, sky = true) => { let b = (sky ? `<rect width="${W}" height="${H}" fill="${SKY}"/>` : '') + ground(W, H - 150, 150);
  const g = H - 150, x0 = 160, x1 = 810, top = g - 330;
  b += P(`M${x0} ${g} L${x0} ${g - 170} Q${(x0 + x1) / 2} ${top - 70} ${x1} ${g - 170} L${x1} ${g} Z`, WALL);
  for (let i = 1; i < 6; i++) { const y = g - 170 + 0; b += `<path d="M${x0 + i * 14} ${y} Q${(x0 + x1) / 2} ${top - 70 + i * 22} ${x1 - i * 14} ${y}" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/>`; }
  b += P(`M${(x0 + x1) / 2 - 50} ${g} L${(x0 + x1) / 2 - 50} ${g - 120} Q${(x0 + x1) / 2} ${g - 180} ${(x0 + x1) / 2 + 50} ${g - 120} L${(x0 + x1) / 2 + 50} ${g} Z`, INK);
  b += `<rect x="${x0 - 10}" y="${g - 178}" width="${x1 - x0 + 20}" height="10" fill="${WALL2}" stroke="${INK}" stroke-width="2"/>`;
  return svg(W, H, b); };
D.vouteSansCoffrage = () => { let b = ground(968, 520, 80);
  b += R(140, 140, 70, 380, WALL2) + lb(175, 120, 'Mur pignon', 'middle');
  for (let i = 0; i < 6; i++) { const x = 220 + i * 70; b += `<path d="M${x} 520 L${x} 330 Q${x + 130} 120 ${x + 260} 330 L${x + 260} 520" fill="none" stroke="${i === 5 ? T : INK}" stroke-width="${i === 5 ? 8 : 4}" transform="skewX(-14) translate(${120} 0)"/>`; }
  b += lb(700, 160, 'Chaque rangée de briques', 'start') + lb(700, 190, 'est inclinée et s’appuie', 'start', 22, 500) + lb(700, 220, 'sur la précédente', 'start', 22, 500);
  b += lb(484, 570, 'Aucun coffrage, aucune poutre', 'middle', 24, 800, '#fff');
  return svg(968, 600, b); };
D.vouteSansBois = () => { let b = '';
  b += `<rect x="0" y="0" width="484" height="600" fill="#FBF4EC"/>` + ground(484, 500, 100);
  b += R(80, 300, 30, 200) + R(374, 300, 30, 200) + P('M60 300 L242 200 L424 300 Z', '#C9CED3') + `<g stroke="${INK}" stroke-width="2">${[100, 160, 220, 280, 340].map(x => `<line x1="${x}" y1="${300 - (x < 242 ? (x - 60) * .55 : (424 - x) * .55)}" x2="${x}" y2="300"/>`).join('')}</g>`;
  b += sun(400, 80, 26) + ar('M380 130 L300 210', T, 5) + ar('M242 240 L242 320', T, 5);
  b += lb(242, 400, 'Bois + tôle', 'middle', 26, 800) + lb(242, 432, 'chaude, bruyante, importée', 'middle', 20, 500);
  b += `<g transform="translate(484 0)"><rect x="0" y="0" width="484" height="600" fill="#F4F1EC"/>${ground(484, 500, 100)}${P('M80 500 L80 340 Q242 150 404 340 L404 500 Z', WALL)}${lb(242, 400, 'Briques de terre', 'middle', 26, 800)}${lb(242, 432, 'fraîche, locale, durable', 'middle', 20, 500)}</g>`;
  b += `<line x1="484" y1="0" x2="484" y2="600" stroke="${INK}" stroke-width="3"/>`;
  return svg(968, 600, b); };
D.voutePoussee = () => { let b = ground(968, 520, 80);
  b += P('M200 520 L200 330 Q484 40 768 330 L768 520 L700 520 L700 340 Q484 130 268 340 L268 520 Z', WALL);
  b += R(150, 300, 50, 220, WALL2) + R(768, 300, 50, 220, WALL2);
  b += ar('M300 260 L210 330', T, 6) + ar('M668 260 L758 330', T, 6) + ar('M484 120 L484 190', INK, 5);
  b += lb(484, 100, 'Le poids', 'middle') + lb(130, 230, 'Poussée', 'middle') + lb(838, 230, 'Poussée', 'middle') + lb(484, 570, 'Murs épais et contreforts reprennent la poussée', 'middle', 22, 700, '#fff');
  return svg(968, 600, b); };

/* ===================== TOITURE DÉBORDANTE ===================== */
D.toitSoleil = () => { let b = ground(968, 520, 80);
  b += R(330, 260, 40, 260) + R(620, 260, 40, 260) + P('M130 240 L860 240 L860 262 L130 262 Z', '#8C5A3C');
  b += `<path d="M330 520 L130 520 L130 262 L330 262 Z" fill="${INK}" fill-opacity=".08"/>`;
  b += sun(250, 60, 30);
  for (let i = 0; i < 4; i++) b += `<line x1="${170 + i * 60}" y1="110" x2="${190 + i * 60}" y2="232" stroke="#F2B544" stroke-width="5"/>`;
  b += lb(495, 400, 'Façade à l’ombre', 'middle', 24, 800) + lb(130, 300, 'Débord', 'start') + `<line x1="130" y1="280" x2="330" y2="280" stroke="${INK}" stroke-width="2" marker-start="url(#mk)" marker-end="url(#mk)"/>`;
  b += lb(330, 60, 'Vers midi, sous les tropiques,', 'start', 22) + lb(330, 88, 'le soleil est presque à la verticale', 'start', 22, 500);
  return svg(968, 600, b); };
D.toitPluie = () => { let b = ground(968, 520, 80);
  b += R(330, 260, 40, 260) + R(620, 260, 40, 260) + P('M130 240 L860 240 L860 262 L130 262 Z', '#8C5A3C');
  for (let i = 0; i < 16; i++) b += `<line x1="${40 + i * 40}" y1="${40 + (i % 3) * 30}" x2="${10 + i * 40}" y2="${130 + (i % 3) * 30}" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) b += `<line x1="${40 + i * 30}" y1="${300 + i * 40}" x2="${20 + i * 30}" y2="${350 + i * 40}" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`;
  b += lb(495, 400, 'Murs secs, enduits protégés', 'middle', 24, 800) + lb(960, 220, 'Pluies tropicales', 'end');
  return svg(968, 600, b); };
D.toitBrise = () => { let b = `<rect width="968" height="600" fill="#fff"/>`;
  b += R(300, 150, 400, 300, '#F7F2EC') + `<text x="500" y="310" text-anchor="middle" font-size="22" font-weight="700" fill="${INK}">Pièce (vue en plan)</text>`;
  for (let i = 0; i < 7; i++) b += `<rect x="${710}" y="${165 + i * 40}" width="60" height="10" fill="${WALL2}" stroke="${INK}" stroke-width="2" transform="rotate(35 740 ${170 + i * 40})"/>`;
  b += sun(930, 80, 26);
  for (let i = 0; i < 4; i++) b += ar(`M900 ${140 + i * 70} L800 ${200 + i * 70}`, T, 5);
  b += lb(940, 520, 'Lames verticales : elles arrêtent', 'end', 22) + lb(940, 550, 'le soleil bas du matin et du soir', 'end', 22, 500);
  b += `<text x="80" y="90" font-size="22" font-weight="800" fill="${INK}">N</text>${ar('M88 160 L88 105', INK, 4)}`;
  return svg(968, 600, b); };

/* ===================== DJENNÉ ===================== */
D.djenneCover = () => { let b = `<rect width="968" height="780" fill="${SKY}"/>` + ground(968, 640, 140);
  b += P('M90 640 L90 400 L878 400 L878 640 Z', WALL);
  const tw = (x, w, h) => { let s = P(`M${x} 640 L${x + 6} ${640 - h} L${x + w - 6} ${640 - h} L${x + w} 640 Z`, WALL2);
    s += P(`M${x + w / 2 - 14} ${640 - h} L${x + w / 2} ${640 - h - 50} L${x + w / 2 + 14} ${640 - h} Z`, WALL2);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) s += `<line x1="${x + 14 + c * (w - 28) / 2}" y1="${640 - h + 40 + r * 48}" x2="${x + 14 + c * (w - 28) / 2}" y2="${640 - h + 40 + r * 48 + 1}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    return s; };
  b += tw(250, 110, 400) + tw(430, 110, 430) + tw(610, 110, 400);
  for (let i = 0; i < 16; i++) b += `<path d="M${100 + i * 49} 400 l12 -40 l12 40" fill="${WALL2}" stroke="${INK}" stroke-width="2"/>`;
  return svg(968, 780, b); };
D.djenneBanco = () => { let b = '';
  const pile = (x, label, f) => `<path d="M${x - 100} 420 Q${x} 220 ${x + 100} 420 Z" fill="${f}" stroke="${INK}" stroke-width="3"/>` + lb(x, 470, label, 'middle', 24, 800);
  b += pile(170, 'Terre', '#B9784F') + `<text x="300" y="370" font-size="60" font-weight="900" fill="${INK}">+</text>` + pile(450, 'Eau', '#9EC1DA') + `<text x="580" y="370" font-size="60" font-weight="900" fill="${INK}">+</text>` + pile(760, 'Paille', '#D8BC72');
  b += lb(484, 550, 'Le banco : mélangé, laissé reposer, puis moulé en briques ou appliqué en enduit', 'middle', 21, 600);
  return svg(968, 600, b); };
D.djenneToron = () => { let b = ground(968, 540, 60) + R(330, 60, 300, 480, WALL);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) b += `<rect x="${c ? 630 : 250}" y="${110 + r * 90}" width="80" height="12" rx="4" fill="#7B5A3A" stroke="${INK}" stroke-width="2"/>`;
  b += person(690, 300, .9);
  b += lb(160, 116, 'Toron', 'middle', 24, 800) + lb(160, 146, 'pieux de palmier rônier', 'middle', 20, 500) + `<line x1="215" y1="120" x2="250" y2="118" stroke="${INK}" stroke-width="2"/>`;
  b += lb(760, 240, 'Un échafaudage', 'start', 22) + lb(760, 268, 'permanent, intégré', 'start', 22, 500);
  return svg(968, 600, b); };
D.djenneCrepi = () => { let b = ground(968, 540, 60) + R(300, 80, 300, 460, WALL) + `<rect x="600" y="80" width="26" height="460" fill="${WALL2}" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 7; i++) b += ar(`M${120 + (i % 2) * 30} ${120 + i * 55} L${280} ${150 + i * 55}`, B, 4);
  b += lb(120, 70, 'Pluies : l’enduit s’use', 'start', 22, 800, B) + lb(650, 260, 'Chaque année, une', 'start', 22) + lb(650, 290, 'nouvelle couche de banco', 'start', 22, 500) + `<line x1="645" y1="270" x2="620" y2="300" stroke="${INK}" stroke-width="2"/>`;
  b += lb(650, 360, 'posée par toute la ville', 'start', 22, 800, '#9E4526');
  return svg(968, 600, b); };

/* ===================== VENTILATION TRAVERSANTE ===================== */
D.ventPlan = () => { let b = R(250, 130, 470, 340, '#F7F2EC', 8);
  b += `<rect x="242" y="250" width="16" height="100" fill="#fff"/><rect x="712" y="250" width="16" height="100" fill="#fff"/>`;
  for (let i = 0; i < 3; i++) b += ar(`M80 ${270 + i * 30} C 300 ${270 + i * 30}, 600 ${250 + i * 40}, 880 ${240 + i * 50}`, B, 5);
  b += lb(80, 220, 'Brise de mer', 'start', 22, 800, B) + lb(80, 250, '(sud-ouest à Lomé)', 'start', 20, 500) + lb(485, 520, 'Deux ouvertures face à face : l’air traverse', 'middle', 23);
  return svg(968, 600, b); };
D.ventCompare = () => { let b = `<line x1="484" y1="30" x2="484" y2="570" stroke="${INK}" stroke-width="2" stroke-opacity=".3"/>`;
  b += R(90, 140, 300, 260, '#F7F2EC', 7) + `<rect x="82" y="230" width="16" height="80" fill="#fff"/>` + ar('M20 270 L140 270', B, 5) + `<path d="M150 270 C 230 200, 330 240, 300 320 C 270 380, 170 360, 170 300" fill="none" stroke="${B}" stroke-width="4" stroke-dasharray="8 8"/>`;
  b += `<path d="M120 470 l30 30 M150 470 l-30 30" stroke="${T}" stroke-width="7"/>` + lb(240, 495, 'Une seule façade', 'middle', 24, 800) + lb(240, 525, 'l’air tourne et stagne', 'middle', 20, 500);
  b += R(580, 140, 300, 260, '#F7F2EC', 7) + `<rect x="572" y="230" width="16" height="80" fill="#fff"/><rect x="872" y="230" width="16" height="80" fill="#fff"/>` + ar('M520 270 L950 270', B, 5);
  b += `<path d="M700 480 l18 18 l34 -40" fill="none" stroke="#3E8A52" stroke-width="8"/>` + lb(730, 540, 'Deux façades opposées', 'middle', 24, 800) + lb(730, 570, 'l’air traverse et rafraîchit', 'middle', 20, 500);
  return svg(968, 600, b); };
D.ventHautBas = () => { let b = ground(968, 520, 80) + R(250, 180, 30, 340) + R(690, 180, 30, 340) + P('M230 180 L740 180 L740 160 L230 160 Z', '#8C5A3C');
  b += `<rect x="248" y="440" width="34" height="70" fill="#fff"/><rect x="688" y="200" width="34" height="60" fill="#fff"/>`;
  b += ar('M120 475 L330 475 C 450 470, 560 400, 620 300 L 800 225', B, 6) + ar('M620 300 L800 225', T, 6);
  b += lb(120, 440, 'Air frais, en bas', 'start', 22, 800, B) + lb(760, 190, 'Air chaud, en haut', 'start', 22, 800, T);
  return svg(968, 600, b); };

/* ===================== PATIO ===================== */
D.patioCheminee = () => { let b = ground(968, 540, 60);
  for (let f = 0; f < 4; f++) { b += R(140, 140 + f * 100, 260, 100, WALL) + R(568, 140 + f * 100, 260, 100, WALL); }
  b += R(120, 120, 300, 20, '#fff') + R(548, 120, 300, 20, '#fff');
  b += ar('M484 500 L484 60', T, 8) + ar('M260 500 L420 500', B, 6) + ar('M710 500 L550 500', B, 6);
  b += lb(484, 40, 'L’air chaud monte et sort', 'middle', 22, 800, T) + lb(484, 580, 'L’air frais est aspiré par les pièces', 'middle', 22, 700, '#fff');
  b += lb(270, 200, 'Pièces', 'middle', 22) + lb(484, 300, 'Patio', 'middle', 26, 900);
  return svg(968, 600, b); };
D.patioPlan = () => { let b = R(200, 60, 568, 480, WALL, 6) + R(354, 200, 260, 200, '#FFF1C9', 6);
  b += `<g stroke="${INK}" stroke-width="4"><line x1="200" y1="200" x2="354" y2="200"/><line x1="614" y1="200" x2="768" y2="200"/><line x1="200" y1="400" x2="354" y2="400"/><line x1="614" y1="400" x2="768" y2="400"/><line x1="484" y1="60" x2="484" y2="200"/><line x1="484" y1="400" x2="484" y2="540"/></g>`;
  for (const [x, y, a] of [[420, 260, 'M420 260 L300 140'], [550, 260, 'M550 260 L680 140'], [420, 340, 'M420 340 L300 460'], [550, 340, 'M550 340 L680 460']]) b += ar(a, '#E8A21A', 5);
  b += lb(484, 310, 'Patio', 'middle', 26, 900) + lb(484, 585, 'Chaque pièce reçoit lumière et air du cœur de la maison', 'middle', 22);
  return svg(968, 600, b); };
D.patioImpluvium = () => { let b = ground(968, 520, 80);
  b += R(170, 330, 40, 190) + R(758, 330, 40, 190) + P('M110 320 L420 230 L420 250 L110 340 Z', 'url(#thatch)') + P('M858 320 L548 230 L548 250 L858 340 Z', 'url(#thatch)');
  b += `<rect x="404" y="496" width="160" height="24" fill="#9EC1DA" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 5; i++) b += `<line x1="${430 + i * 25}" y1="${80 + (i % 2) * 30}" x2="${425 + i * 25}" y2="${160 + (i % 2) * 30}" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`;
  b += ar('M300 290 L410 250', B, 4) + ar('M668 290 L558 250', B, 4) + ar('M484 260 L484 480', B, 4);
  b += lb(484, 560, 'Case à impluvium (Casamance) : le toit guide la pluie vers un bassin central', 'middle', 20, 700, '#fff');
  return svg(968, 600, b); };

/* ===================== CONSEILS ===================== */
D.planSimple = (W = 968, H = 560, annot = false) => { let b = '';
  const ox = annot ? 160 : 250, oy = annot ? 90 : 80;
  b += `<g transform="translate(${ox} ${oy})">` + R(0, 0, 460, 330, '#fff', 10) + `<line x1="230" y1="0" x2="230" y2="200" stroke="${INK}" stroke-width="6"/><line x1="0" y1="200" x2="300" y2="200" stroke="${INK}" stroke-width="6"/>`;
  b += `<rect x="120" y="326" width="70" height="8" fill="#fff"/><path d="M120 330 A70 70 0 0 1 190 260" fill="none" stroke="${INK}" stroke-width="2"/>`;
  b += `<rect x="456" y="80" width="8" height="90" fill="#fff"/><line x1="460" y1="80" x2="460" y2="170" stroke="${INK}" stroke-width="2"/>`;
  b += `<text x="115" y="110" text-anchor="middle" font-size="18" font-weight="700">Chambre</text><text x="345" y="110" text-anchor="middle" font-size="18" font-weight="700">Cuisine</text><text x="230" y="275" text-anchor="middle" font-size="18" font-weight="700">Séjour</text>`;
  b += `<line x1="0" y1="-30" x2="460" y2="-30" stroke="${T}" stroke-width="2" marker-start="url(#mt)" marker-end="url(#mt)"/><text x="230" y="-40" text-anchor="middle" font-size="18" font-weight="800" fill="${T}">9,20</text>`;
  b += `<line x1="-30" y1="0" x2="-30" y2="330" stroke="${T}" stroke-width="2" marker-start="url(#mt)" marker-end="url(#mt)"/><text x="-40" y="170" text-anchor="end" font-size="18" font-weight="800" fill="${T}">6,60</text></g>`;
  b += `<g transform="translate(${annot ? 760 : 820} ${annot ? 120 : 90})"><circle r="30" fill="none" stroke="${INK}" stroke-width="3"/><path d="M0 -26 L10 10 L0 4 L-10 10 Z" fill="${INK}"/><text y="-40" text-anchor="middle" font-size="20" font-weight="900">N</text></g>`;
  b += `<g transform="translate(${ox} ${oy + 380})"><rect width="50" height="10" fill="${INK}"/><rect x="50" width="50" height="10" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="100" width="50" height="10" fill="${INK}"/><text x="0" y="34" font-size="16">0</text><text x="150" y="34" font-size="16" text-anchor="middle">3 m</text><text x="200" y="12" font-size="16" font-weight="700">Échelle 1/100</text></g>`;
  if (annot) { b += lb(740, 230, 'Le nord', 'start', 20) + lb(640, 470, '1 cm = 1 m', 'start', 20) + lb(160, 60, 'Cotes en mètres', 'start', 20, 800, T) + lb(640, 300, 'Porte : l’arc', 'start', 20) + lb(640, 324, 'montre le sens', 'start', 18, 500); }
  return svg(W, H, b); };
D.etapes = (W = 968, H = 560) => { const st = ['Écoute', 'Esquisse', 'Avant-projet', 'Permis', 'Exécution', 'Chantier']; let b = `<line x1="90" y1="280" x2="880" y2="280" stroke="${INK}" stroke-width="5"/>`;
  st.forEach((s, i) => { const x = 90 + i * 158; b += `<circle cx="${x}" cy="280" r="${i === 5 ? 30 : 22}" fill="${i === 5 ? T : '#fff'}" stroke="${INK}" stroke-width="5"/>` + lb(x, i % 2 ? 360 : 220, s, 'middle', 24, 800); });
  b += lb(484, 470, 'Du premier rendez-vous à la remise des clés', 'middle', 22, 500);
  return svg(W, H, b); };
D.diaspora = (W = 968, H = 560) => { let b = `<path d="M130 380 Q 480 20 830 380" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="12 12"/>`;
  b += `<circle cx="130" cy="380" r="14" fill="${INK}"/>` + lb(60, 430, 'Paris, Montréal, Bruxelles…', 'start', 22, 700);
  b += P('M780 400 L780 330 L830 290 L880 330 L880 400 Z', WALL) + R(818, 360, 24, 40, INK) + lb(830, 450, 'Lomé', 'middle', 24, 800);
  b += `<g transform="translate(480 108) rotate(10)"><path d="M-40 0 L40 0 L52 -6 L52 6 L40 0 M-6 0 L-26 -26 L-14 -26 L14 0 M-6 0 L-26 26 L-14 26 L14 0 M-36 0 L-46 -12 L-40 -12 L-30 0" fill="${T}" stroke="${T}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return svg(W, H, b); };
D.orientation = (W = 968, H = 600) => { let b = '';
  b += `<ellipse cx="484" cy="330" rx="330" ry="120" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/>`;
  b += R(404, 270, 160, 120, WALL, 4);
  b += `<path d="M170 330 Q 484 60 798 330" fill="none" stroke="#E8A21A" stroke-width="5" stroke-dasharray="14 10"/>`;
  b += sun(170, 330, 20) + sun(484, 120, 24) + sun(798, 330, 20);
  b += lb(150, 400, 'Est : soleil bas le matin', 'start', 21) + lb(818, 400, 'Ouest : soleil bas', 'end', 21) + lb(818, 426, 'et brûlant l’après-midi', 'end', 19, 500, T) + lb(484, 80, 'Midi : presque au zénith', 'middle', 21);
  b += `<g transform="translate(880 90)"><circle r="28" fill="none" stroke="${INK}" stroke-width="3"/><path d="M0 -24 L9 9 L0 3 L-9 9 Z" fill="${INK}"/><text y="-36" text-anchor="middle" font-size="20" font-weight="900">N</text></g>`;
  b += lb(484, 520, 'Façades nord et sud : faciles à protéger', 'middle', 22, 800, '#3E7A4E') + lb(484, 552, 'Façades est et ouest : à limiter et à ombrer', 'middle', 22, 800, T);
  return svg(W, H, b); };
D.erreur = (W = 968, H = 560) => { let b = P('M340 420 L340 260 L484 160 L628 260 L628 420 Z', WALL, 4) + R(400, 300, 60, 60, '#fff') + R(510, 300, 60, 60, '#fff') + R(455, 360, 56, 60, INK);
  b += `<circle cx="484" cy="300" r="210" fill="none" stroke="${T}" stroke-width="16"/><line x1="336" y1="152" x2="632" y2="448" stroke="${T}" stroke-width="16"/>`;
  return svg(W, H, b); };
D.questions = (W = 968, H = 560) => { let b = P('M300 460 L300 270 L484 140 L668 270 L668 460 Z', 'none', 4);
  b += `<g stroke="${INK}" stroke-width="2" stroke-dasharray="8 8"><line x1="300" y1="500" x2="668" y2="500"/><line x1="720" y1="140" x2="720" y2="460"/></g>`;
  b += `<text x="484" y="400" text-anchor="middle" font-size="220" font-weight="900" fill="${T}" font-family="Inter Display">?</text>`;
  return svg(W, H, b); };

D._h = { svg, ar, lb, sun, ground, R, P, person, tower, INK, T, B, WALL, WALL2, EARTH, SKY };
module.exports = D;
