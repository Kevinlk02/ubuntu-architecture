const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SET = process.env.SET || 'jf';
const G = require('./gabarits'), POSTS = require(SET === 'mars' ? './posts-mars' : './posts');
const OUT = path.resolve(__dirname, SET === 'mars' ? '../2027-mars' : '../2027-janvier-fevrier');
const only = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const tmp = path.join(__dirname, '.tmp.html');
  const manifest = [];
  for (const post of POSTS) {
    if (only && !post.slug.includes(only)) continue;
    const dir = path.join(OUT, `${post.date}-${post.slug}`); fs.mkdirSync(dir, { recursive: true });
    const files = [];
    for (const [i, [tpl, args]] of post.slides.entries()) {
      fs.writeFileSync(tmp, G[tpl](args));
      await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
      const f = `${String(i + 1).padStart(2, '0')}.jpg`;
      await p.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 90 }); files.push(f);
    }
    fs.writeFileSync(path.join(dir, 'legende-instagram.txt'), post.ig + '\n');
    fs.writeFileSync(path.join(dir, 'legende-linkedin.txt'), post.li + '\n');
    manifest.push({ date: post.date, slug: post.slug, cat: post.cat, title: post.title, files, ig: post.ig, li: post.li });
    console.log(post.date, post.slug, files.length);
  }
  if (!only) fs.writeFileSync(path.join(OUT, 'calendrier.json'), JSON.stringify(manifest, null, 1));
  fs.unlinkSync(tmp); await b.close();
})();
