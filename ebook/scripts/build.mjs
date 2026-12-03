#!/usr/bin/env node
/**
 * Fabrication du livre Ubuntu Architecture
 *
 *   npm run apercu   → dist/livre.html   (aperçu dans le navigateur)
 *   npm run pdf      → dist/<fichier>.pdf (mise en page imprimable, 210 × 280 mm)
 *   npm run epub     → dist/<fichier>.epub (liseuses, Apple Books, Kindle via Send-to-Kindle)
 *   npm run build    → les trois
 *
 * Options : --finale  (retire notes d'auteur et surlignages « à vérifier »)
 *
 * Nécessite : Node 18+, Pandoc 3+ (https://pandoc.org/installing.html)
 *             et, pour le PDF, Chromium de Playwright (npx playwright install chromium).
 */
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import YAML from 'yaml';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(RACINE, 'dist');
const args = new Set(process.argv.slice(2));
const FINALE = args.has('--finale');
const veut = (o) => args.has(o);

const livre = YAML.parse(readFileSync(join(RACINE, 'livre.yml'), 'utf8'));
const nom = livre.fichier || 'livre';

function verifierPandoc() {
  try {
    const v = execFileSync('pandoc', ['--version'], { encoding: 'utf8' }).split('\n')[0];
    const majeur = Number((v.match(/pandoc\S* (\d+)/) || [])[1]);
    if (majeur < 3) throw new Error(`${v} trouvé, Pandoc 3 ou plus est requis`);
    return v;
  } catch (e) {
    console.error('✖ Pandoc introuvable ou trop ancien :', e.message);
    console.error('  Installer : https://pandoc.org/installing.html  (Windows : winget install JohnMacFarlane.Pandoc)');
    process.exit(1);
  }
}

/** Concatène les fichiers Markdown dans l'ordre de livre.yml */
function assembler() {
  const morceaux = [];
  for (const ch of livre.chapitres) {
    for (const f of ch.fichiers || []) {
      const chemin = join(RACINE, 'contenu', f);
      if (!existsSync(chemin)) {
        console.warn(`⚠ Fichier absent, ignoré : contenu/${f}`);
        continue;
      }
      morceaux.push(`<!-- ${f} -->\n\n` + readFileSync(chemin, 'utf8').trim());
    }
  }
  const source = join(DIST, 'livre.md');
  writeFileSync(source, morceaux.join('\n\n'));
  return source;
}

/** Métadonnées écrites dans un fichier YAML (évite les soucis d'accents en ligne de commande) */
function metadonnees() {
  const meta = {
    title: livre.titre,
    subtitle: livre['sous-titre'] || '',
    lang: livre.langue || 'fr-FR',
    collection: livre.collection || '',
    edition: FINALE ? '' : (livre.edition || ''),
    annee: String(livre.annee || ''),
    author: livre.auteurs || [],
    ...(livre.couverture ? { couverture: `illustrations/${livre.couverture}` } : {}),
    ...(FINALE ? { finale: true } : {}),
  };
  const fichier = join(DIST, 'metadonnees.yml');
  writeFileSync(fichier, YAML.stringify(meta), 'utf8');
  return [`--metadata-file=${fichier}`];
}

const FORMAT_MD = 'markdown+fenced_divs+bracketed_spans+implicit_figures+link_attributes+definition_lists+smart';

function pandoc(argsPandoc) {
  execFileSync('pandoc', argsPandoc, {
    cwd: RACINE,
    stdio: 'inherit',
    env: { ...process.env, EDITION: FINALE ? 'finale' : 'travail' },
  });
}

function construireHTML(source) {
  cpSync(join(RACINE, 'styles'), join(DIST, 'styles'), { recursive: true });
  cpSync(join(RACINE, 'illustrations'), join(DIST, 'illustrations'), { recursive: true });
  const sortie = join(DIST, 'livre.html');
  pandoc([
    source, '-f', FORMAT_MD, '-t', 'html5', '--standalone',
    '--template', 'templates/livre.html',
    '--lua-filter', 'scripts/filtres.lua',
    '--toc', '--toc-depth=2', '--section-divs',
    ...metadonnees(),
    '-o', sortie,
  ]);
  console.log('✔ HTML  →', sortie);
  return sortie;
}

async function construirePDF(html) {
  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.error('✖ Playwright manquant : lancer « npm install » puis « npx playwright install chromium »');
    process.exit(1);
  }
  // CHROMIUM_PATH : utiliser un Chromium déjà installé (sinon celui de Playwright)
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  let navigateur;
  try {
    navigateur = await chromium.launch({ executablePath });
  } catch (e) {
    console.error('✖ Chromium introuvable. Lancer une fois : npx playwright install chromium');
    console.error('  (ou définir CHROMIUM_PATH vers un Chrome/Chromium installé)');
    console.error(String(e.message).split('\n')[0]);
    process.exit(1);
  }
  const page = await navigateur.newPage();
  await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const sortie = join(DIST, `${nom}${FINALE ? '' : '_travail'}.pdf`);
  await page.pdf({ path: sortie, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  await navigateur.close();
  console.log('✔ PDF   →', sortie);
}

function construireEPUB(source) {
  const sortie = join(DIST, `${nom}${FINALE ? '' : '_travail'}.epub`);
  pandoc([
    source, '-f', FORMAT_MD, '-t', 'epub3',
    '--lua-filter', 'scripts/filtres.lua',
    '--css', 'styles/epub.css',
    '--toc', '--toc-depth=2', '--split-level=1',
    '--epub-title-page=false',
    ...(livre.couverture ? [`--epub-cover-image=illustrations/${livre.couverture}`] : []),
    ...['styles/fonts/Archivo-normal-latin-1.woff2', 'styles/fonts/Manrope-latin.woff2',
        'styles/fonts/InstrumentSerif-normal-latin-5.woff2', 'styles/fonts/InstrumentSerif-italic-latin-3.woff2']
      .map((f) => `--epub-embed-font=${f}`),
    ...metadonnees(),
    '-o', sortie,
  ]);
  console.log('✔ EPUB  →', sortie);
}

// ── Lancement ────────────────────────────────────────────────
if (![...args].some((a) => ['--html', '--pdf', '--epub'].includes(a))) args.add('--html');
console.log(verifierPandoc(), FINALE ? '— édition finale' : '— édition de travail');
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
const source = assembler();
let html;
if (veut('--html') || veut('--pdf')) html = construireHTML(source);
if (veut('--pdf')) await construirePDF(html);
if (veut('--epub')) construireEPUB(source);
