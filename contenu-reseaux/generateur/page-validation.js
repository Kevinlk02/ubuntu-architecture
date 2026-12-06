const fs = require('fs'), path = require('path');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '../2027-janvier-fevrier/calendrier.json')));
const data = JSON.stringify(M.map(p => ({ ...p, dir: `${p.date}-${p.slug}` }))).replace(/</g, '\\u003c');
const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Posts janvier-février 2027</title>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;900&display=swap" rel="stylesheet">
<style>
/* VOICE everyday work review, calm and exact
   IDEA the studio's pinned proof wall: each post as a strip of prints ready for sign-off
   PICTURE the slides themselves, large, in a sideways scroller per post
   COLOUR paper #FAF7F3, ink #2B2725, terracotta #C8643C, peach gradient as in the posts
   TYPE Inter Tight 900 for titles, Inter Tight 500 for text
   LAYOUT week headers, then posts: date + title row, slide strip, captions with copy */
:root{color-scheme:light dark;--bg:light-dark(#FAF7F3,#171412);--card:light-dark(#fff,#221e1b);--ink:light-dark(#2B2725,#f2ece6);--mut:light-dark(#6d655e,#a99f96);--line:light-dark(rgba(43,39,37,.14),rgba(242,236,230,.14));--t:#C8643C}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Inter Tight',Inter,system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(24px,4vw,52px) max(5vw,16px)}
.wrap{max-width:1240px;margin:0 auto}
h1{font-weight:900;font-size:clamp(32px,5vw,50px);line-height:1.02;letter-spacing:-.03em;margin:0;text-wrap:balance}
.lead{color:var(--mut);max-width:66ch;margin:12px 0 0}
.nav{display:flex;gap:8px;overflow-x:auto;padding:14px 0 4px}
.nav a{flex:none;color:var(--ink);text-decoration:none;border:1.5px solid var(--line);border-radius:22px;padding:9px 15px;font-weight:700;font-size:15px;background:var(--card)}
.legend{display:flex;gap:18px;flex-wrap:wrap;margin-top:14px;font-size:15px;color:var(--mut)}
.legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
h2{font-weight:900;font-size:26px;letter-spacing:-.02em;margin:34px 0 4px;padding-top:18px;border-top:2px solid var(--ink)}
.post{padding:22px 0;border-bottom:1px solid var(--line)}
.ph{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.d{font-weight:700;white-space:nowrap;min-width:9.5em}
.ph h3{margin:0;font-size:22px;font-weight:900;letter-spacing:-.015em}
.cat{font-size:13px;font-weight:700;border-radius:12px;padding:3px 10px;color:#fff}
.n{color:var(--mut);font-size:14px}
.strip{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:14px 0 8px}
.strip img{flex:none;width:min(300px,72vw);aspect-ratio:4/5;scroll-snap-align:start;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.12);background:#ddd}
.caps{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
details{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 14px}
summary{cursor:pointer;font-weight:700;min-height:28px}
pre{white-space:pre-wrap;font:15px/1.5 'Inter Tight',sans-serif;margin:10px 0 0}
button{font:700 14px 'Inter Tight',sans-serif;border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:18px;padding:7px 14px;min-height:36px;cursor:pointer;margin-top:8px}
button:focus-visible,.nav a:focus-visible{outline:3px solid var(--t);outline-offset:2px}
@media(max-width:700px){.caps{grid-template-columns:minmax(0,1fr)}}
</style></head><body>
<header class="band" style="padding-bottom:0"><div class="wrap">
<h1>24 posts prêts pour janvier et février 2027</h1>
<p class="lead">Trois publications par semaine, du 4 janvier au 26 février : un projet le lundi, un savoir-faire le mercredi, un conseil le vendredi. 119 visuels au format 4:5 pour Instagram, Facebook, LinkedIn et TikTok, avec les légendes à copier.</p>
<div class="legend"><span><i style="background:#C8643C"></i>Projet · lundi</span><span><i style="background:#0b6e6e"></i>Savoir-faire · mercredi</span><span><i style="background:#2B2725"></i>Conseil / Studio · vendredi</span><span>Heure proposée : 12 h 30 (LinkedIn 8 h 30), heure de Lomé</span></div>
<nav class="nav" id="nav"></nav>
</div></header>
<main class="band" style="padding-top:0"><div class="wrap" id="list"></div></main>
<script id="data" type="application/json">${data}</script>
<script>
{
const P = JSON.parse(document.getElementById('data').textContent);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL = { 'Projet': '#C8643C', 'Savoir-faire': '#0b6e6e', 'Conseil': '#2B2725', 'Studio': '#2B2725' };
const fmt = d => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); };
let h = '', nav = '';
P.forEach((p, i) => {
  if (i % 3 === 0) { const w = i / 3 + 1; h += '<h2 id="semaine-' + w + '">Semaine ' + w + '</h2>'; nav += '<a href="#semaine-' + w + '">S' + w + ' · ' + esc(fmt(p.date).split(' ').slice(1).join(' ')) + '</a>'; }
  h += '<article class="post"><div class="ph"><span class="d">' + esc(fmt(p.date)) + '</span><span class="cat" style="background:' + COL[p.cat] + '">' + esc(p.cat) + '</span><h3>' + esc(p.title) + '</h3><span class="n">' + p.files.length + ' visuel' + (p.files.length > 1 ? 's' : '') + '</span></div>';
  h += '<div class="strip">' + p.files.map(f => '<img loading="lazy" src="p/' + esc(p.dir) + '/' + esc(f) + '" alt="' + esc(p.title) + ', visuel ' + esc(f) + '">').join('') + '</div>';
  h += '<div class="caps"><details><summary>Légende Instagram · Facebook · TikTok</summary><pre>' + esc(p.ig) + '</pre><button data-c="ig" data-i="' + i + '">Copier</button></details><details><summary>Légende LinkedIn</summary><pre>' + esc(p.li) + '</pre><button data-c="li" data-i="' + i + '">Copier</button></details></div></article>';
});
document.getElementById('list').innerHTML = h;
document.getElementById('nav').innerHTML = nav;
document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-c]'); if (!b) return;
  try { await navigator.clipboard.writeText(P[b.dataset.i][b.dataset.c]); b.textContent = 'Copié'; } catch (_) { b.textContent = 'Sélectionnez le texte'; }
  setTimeout(() => b.textContent = 'Copier', 1800);
});
}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, '../validation/index.html'), html);
console.log('ok');
