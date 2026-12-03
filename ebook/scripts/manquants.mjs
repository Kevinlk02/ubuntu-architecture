#!/usr/bin/env node
/**
 * Tableau de bord du livre : avancement des chapitres, illustrations à produire,
 * faits à vérifier et notes d'auteur restantes.
 *   npm run manquants
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const livre = YAML.parse(readFileSync(join(RACINE, 'livre.yml'), 'utf8'));

const RE_IMAGE = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const RE_VERIF = /\[([^\]]+)\]\{\.a-verifier\}/g;

let totalImg = 0, totalManq = 0, totalVerif = 0, totalNotes = 0;

for (const ch of livre.chapitres) {
  console.log(`\n■ ${ch.titre.toUpperCase()}${ch.statut ? `  [${ch.statut}]` : ''}`);
  for (const f of ch.fichiers || []) {
    const chemin = join(RACINE, 'contenu', f);
    if (!existsSync(chemin)) { console.log(`  ✖ ${f} — fichier absent`); continue; }
    const texte = readFileSync(chemin, 'utf8');
    const manquantes = [];
    let n = 0;
    for (const [, legende, src] of texte.matchAll(RE_IMAGE)) {
      n++;
      if (/^https?:/.test(src)) continue;
      if (!existsSync(join(RACINE, 'illustrations', src))) manquantes.push({ src, legende });
    }
    const verifs = [...texte.matchAll(RE_VERIF)].map((m) => m[1]);
    const notes = (texte.match(/^:::+\s*\{?\.?note-auteur/gm) || []).length;
    const mots = texte.replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).filter(Boolean).length;
    totalImg += n; totalManq += manquantes.length; totalVerif += verifs.length; totalNotes += notes;
    console.log(`  • ${f}  —  ${mots} mots, ${n} illustr. (${manquantes.length} à faire), ${verifs.length} à vérifier, ${notes} note(s)`);
    for (const m of manquantes) console.log(`      ✎ ${m.src}${m.legende ? `  « ${m.legende.slice(0, 70)} »` : ''}`);
    for (const v of verifs) console.log(`      ? ${v.slice(0, 90)}`);
  }
}
console.log(`\nTOTAL : ${totalImg} illustrations (${totalManq} à produire) · ${totalVerif} faits à vérifier · ${totalNotes} notes d'auteur\n`);
