/* Gabarits de la DA Ubuntu Architecture — format 1080 x 1350 (4:5)
   En-tête « KEVIN KOUAWO — UBUNTU ARCHITECTURE », code-barres + code,
   planche tenue par deux pinces, gros titre Inter Display Black,
   pagination « 02 / 06 » et légende en bas. */
const path = require('path');
const IMG = path.resolve(__dirname, '../../img') + '/';

const C = {
  paper: '#FAF7F3', ink: '#2B2725', ink2: '#5E5750', terra: '#C8643C', terraDk: '#9E4526',
  peach: '#E7C7B2', grey: '#CCCCCC', sand: '#EDE3D6', blue: '#5E93B8', line: '#2B2725'
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* code-barres déterministe à partir du code */
function barcode(code) {
  let s = 0; for (const ch of code) s = (s * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  let x = 0, bars = '';
  while (x < 200) { const w = 1 + Math.floor(rnd() * 2.6); if (rnd() > .12) bars += `<rect x="${x}" y="0" width="${w}" height="30"/>`; x += w + (rnd() > .6 ? 1 : 1.6); }
  return `<svg class="bc" viewBox="0 0 204 30" width="204" height="30" fill="${C.ink}">${bars}</svg>`;
}

const clip = (x, y = 142) => `<svg class="clip" style="left:${x}px;top:${y}px" width="66" height="92" viewBox="0 0 66 92">
  <path d="M14 46 L10 8 Q10 2 16 2 L24 2 Q30 2 30 8 L29 46" fill="none" stroke="#8d8d8d" stroke-width="3.2"/>
  <path d="M37 46 L36 8 Q36 2 42 2 L50 2 Q56 2 56 8 L52 46" fill="none" stroke="#b5b5b5" stroke-width="3.2"/>
  <path d="M2 44 L64 44 L58 90 L8 90 Z" fill="#111"/><rect x="2" y="44" width="62" height="6" fill="#2a2a2a"/></svg>`;

const CSS = `
@font-face{font-family:Archivo;src:url(${path.resolve(__dirname, '../../fonts/Archivo-normal-latin-1.woff2')});font-weight:300 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Inter,sans-serif;color:${C.ink};position:relative;-webkit-font-smoothing:antialiased}
.hd{position:absolute;left:56px;top:50px;font:700 19px/1 Inter;letter-spacing:.01em;text-transform:uppercase}
.bcw{position:absolute;right:56px;top:44px;text-align:right}
.bc{display:block}
.code{font:600 10.5px/1 Inter;letter-spacing:.28em;margin-top:7px;text-transform:uppercase}
.frame{position:absolute;left:56px;right:56px;overflow:hidden;background:#ddd;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.frame img{width:100%;height:100%;object-fit:cover;display:block}
.clip{position:absolute;z-index:3}
.big{position:absolute;left:40px;right:40px;text-align:center;font:900 98px/0.95 'Inter Display',Inter;letter-spacing:-.045em;word-spacing:.12em;text-transform:uppercase}
.sub{position:absolute;left:0;right:0;text-align:center;font:700 17px/1 Inter;letter-spacing:.32em;text-transform:uppercase}
.pg{position:absolute;left:56px;bottom:56px;font:600 19px/1 Inter;letter-spacing:.14em}
.lb{position:absolute;right:56px;bottom:52px;font:800 27px/1 'Inter Display',Inter;letter-spacing:-.01em;text-transform:uppercase;text-align:right}
.planche{position:absolute;left:56px;right:56px;background:#fff;border:1px solid rgba(43,39,37,.12)}
.k{font:700 15px/1 Inter;letter-spacing:.24em;text-transform:uppercase;color:${C.terraDk}}
h2{font:900 64px/0.98 'Inter Display',Inter;letter-spacing:-.04em;word-spacing:.1em;text-transform:uppercase}
.txt{font:500 28px/1.4 Inter;color:${C.ink2}}
.txt b{color:${C.ink};font-weight:700}
svg text{font-family:Inter}
`;

function page(inner, { tint = C.peach, code = 'UA', bw = false } = {}) {
  const bg = `linear-gradient(180deg, ${C.paper} 0%, ${C.paper} 62%, ${bw ? '#d2d2d2' : tint} 100%)`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head>
<body style="background:${bg}">
<div class="hd">Kevin Kouawo — Ubuntu Architecture</div>
<div class="bcw">${barcode(code)}<div class="code">${esc(code)}</div></div>
${inner}</body></html>`;
}

/* ——— Couverture : photo (N&B par défaut) + gros titre ——— */
function cover({ img, title, sub, code, bw = true, size = 98, pos = 'center' }) {
  const f = bw ? 'filter:grayscale(1) contrast(1.05)' : '';
  return page(`
<div class="frame" style="top:200px;height:780px"><img src="file://${IMG}${img}.webp" style="${f};object-position:${pos}"></div>
${clip(126)}${clip(884)}
<div class="big" style="top:${1085 - size * .5}px;font-size:${size}px">${title}</div>
<div class="sub" style="top:1232px">${esc(sub)}</div>`, { code, bw });
}

/* ——— Photo pleine planche + pagination + légende ——— */
function photo({ img, n, N, label, code, pos = 'center', tint, zoom = 1 }) {
  return page(`
<div class="frame" style="top:190px;height:900px"><img src="file://${IMG}${img}.webp" style="object-position:${pos};transform:scale(${zoom});transform-origin:${pos}"></div>
${clip(126)}${clip(884)}
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">${esc(label)}</div>`, { code, tint });
}

/* ——— Couverture illustrée (dessin vectoriel dans la planche) ——— */
function coverDraw({ svg, title, sub, code, size = 98 }) {
  return page(`
<div class="planche" style="top:200px;height:780px">${svg}</div>
${clip(126)}${clip(884)}
<div class="big" style="top:${1085 - size * .5}px;font-size:${size}px">${title}</div>
<div class="sub" style="top:1232px">${esc(sub)}</div>`, { code, tint: C.sand });
}

/* ——— Planche pédagogique : titre + schéma + texte ——— */
function lesson({ k, title, svg, text, n, N, label, code }) {
  return page(`
<div style="position:absolute;left:56px;right:56px;top:128px">
  <div class="k">${esc(k)}</div>
  <h2 style="margin-top:14px">${title}</h2>
</div>
<div class="planche" style="top:330px;height:600px">${svg}</div>
${clip(126, 272)}${clip(884, 272)}
<div class="txt" style="position:absolute;left:56px;right:56px;top:958px">${text}</div>
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">${esc(label)}</div>`, { code, tint: C.sand });
}

/* ——— Photo + texte (« Chez Ubuntu », témoignage du projet) ——— */
function photoText({ k, title, img, text, n, N, label, code, pos = 'center', zoom = 1 }) {
  return page(`
<div style="position:absolute;left:56px;right:56px;top:128px">
  <div class="k">${esc(k)}</div>
  <h2 style="margin-top:14px">${title}</h2>
</div>
<div class="frame" style="top:330px;height:600px"><img src="file://${IMG}${img}.webp" style="object-position:${pos};transform:scale(${zoom});transform-origin:${pos}"></div>
${clip(126, 272)}${clip(884, 272)}
<div class="txt" style="position:absolute;left:56px;right:56px;top:958px">${text}</div>
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">${esc(label)}</div>`, { code });
}

/* ——— Couverture typographique (conseils) ——— */
function coverType({ k, title, svg, sub, code, size = 104 }) {
  return page(`
<div class="planche" style="top:200px;height:560px">${svg}</div>
${clip(126)}${clip(884)}
<div style="position:absolute;left:56px;right:56px;top:810px">
  <div class="k">${esc(k)}</div>
  <div style="margin-top:22px;font:900 ${size}px/.93 'Inter Display',Inter;letter-spacing:-.045em;word-spacing:.12em;text-transform:uppercase">${title}</div>
</div>
<div class="sub" style="text-align:left;left:56px;top:1250px;letter-spacing:.28em">${esc(sub)}</div>`, { code, tint: C.sand });
}

/* ——— Liste numérotée (conseils) ——— */
function list({ k, title, items, n, N, label, code }) {
  const li = items.map(([h, t]) => `
  <div style="flex:1;max-height:270px;display:grid;grid-template-columns:130px 1fr;gap:10px;align-items:center;border-top:1.5px solid rgba(43,39,37,.18)">
    <div style="font:900 84px/0.9 'Inter Display',Inter;letter-spacing:-.04em;color:${C.terra}">${esc(h[0])}</div>
    <div><div style="font:800 38px/1.12 'Inter Display',Inter;letter-spacing:-.015em">${esc(h[1])}</div>
    <div class="txt" style="font-size:27px;margin-top:10px">${t}</div></div>
  </div>`).join('');
  return page(`
<div style="position:absolute;left:56px;right:56px;top:128px;bottom:130px;display:flex;flex-direction:column">
  <div class="k">${esc(k)}</div>
  <h2 style="margin-top:14px;margin-bottom:30px">${title}</h2>
  ${li}
</div>
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">${esc(label)}</div>`, { code, tint: C.sand });
}

/* ——— Citation ——— */
function quote({ img, quote, name, role, n, N, code }) {
  return page(`
<div class="frame" style="top:200px;width:440px;height:760px;right:auto"><img src="file://${IMG}${img}" style="object-position:center 20%;filter:grayscale(1)"></div>
${clip(86)}${clip(396)}
<div style="position:absolute;left:546px;right:56px;top:230px">
  <div style="font:900 170px/.6 'Inter Display';color:${C.terra}">«</div>
  <div style="font:700 46px/1.18 'Inter Display',Inter;letter-spacing:-.02em;margin-top:30px">${esc(quote)}</div>
</div>
<div style="position:absolute;left:56px;right:56px;top:1010px;border-top:1.5px solid rgba(43,39,37,.2);padding-top:30px">
  <div style="font:900 72px/0.98 'Inter Display';letter-spacing:-.04em;word-spacing:.12em;text-transform:uppercase">${esc(name)}</div>
  <div class="sub" style="position:static;text-align:left;margin-top:20px;letter-spacing:.24em">${esc(role)}</div>
</div>
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">Ce qui nous guide</div>`, { code });
}

/* ——— Dernière slide : appel à l'action ——— */
function cta({ n, N, code, line = 'Votre projet commence par une conversation.' }) {
  return page(`
<div style="position:absolute;left:56px;right:56px;top:300px">
  <div class="k">Ubuntu Architecture · Lomé, Togo</div>
  <div style="margin-top:30px;font:900 104px/.93 'Inter Display';letter-spacing:-.045em;word-spacing:.12em;text-transform:uppercase">${esc(line)}</div>
  <div class="txt" style="margin-top:44px;font-size:28px">Maisons, lieux de culte, commerces et intérieurs ancrés dans les savoir-faire africains.<br><b>Écrivez-nous en message privé</b> ou découvrez nos projets :</div>
  <div style="margin-top:26px;font:800 34px/1 'Inter Display';color:${C.terraDk}">ubuntu-architecture.vercel.app</div>
</div>
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">@kkouawo</div>`, { code });
}

/* ——— Trio de portraits (fondateurs) ——— */
function trio({ people, title, sub, code }) {
  const w = 300, gap = 34, x0 = 56;
  const fr = people.map((p, i) => `<div class="frame" style="top:200px;left:${x0 + i * (w + gap)}px;right:auto;width:${w}px;height:560px"><img src="file://${IMG}${p.img}" style="object-position:center 18%;filter:grayscale(1)"></div>
  ${clip(x0 + i * (w + gap) + w / 2 - 33)}
  <div style="position:absolute;top:780px;left:${x0 + i * (w + gap)}px;width:${w}px;font:800 22px/1.2 'Inter Display';text-transform:uppercase">${esc(p.name)}</div>`).join('');
  return page(`${fr}
<div class="big" style="top:930px;font-size:112px">${title}</div>
<div class="sub" style="top:1232px">${esc(sub)}</div>`, { code, bw: true });
}

/* ——— Deux images superposées (intention / rendu) ——— */
function duo({ a, b, la, lb2, k, title, n, N, label, code }) {
  const tag = t => `<div style="position:absolute;left:18px;bottom:16px;background:${C.paper};padding:9px 14px;font:800 20px/1 'Inter Display',Inter;letter-spacing:.06em;text-transform:uppercase">${esc(t)}</div>`;
  return page(`
<div style="position:absolute;left:56px;right:56px;top:118px"><div class="k">${esc(k)}</div><h2 style="margin-top:12px;font-size:58px">${title}</h2></div>
<div class="frame" style="top:290px;height:430px"><img src="file://${IMG}${a}.webp">${tag(la)}</div>
<div class="frame" style="top:740px;height:430px"><img src="file://${IMG}${b}.webp">${tag(lb2)}</div>
${clip(126, 232)}${clip(884, 232)}
<div class="pg">${String(n).padStart(2, '0')} / ${String(N).padStart(2, '0')}</div>
<div class="lb">${esc(label)}</div>`, { code });
}

module.exports = { duo, trio, C, esc, cover, photo, coverDraw, lesson, photoText, coverType, list, quote, cta };
