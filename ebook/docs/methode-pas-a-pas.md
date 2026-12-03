# Méthode pas à pas — de l'idée au livre

## 0. Installer sur le PC (une seule fois)

1. **Git** : https://git-scm.com — puis `git clone` du dépôt `ubuntu-architecture` et `git checkout` de la branche de travail.
2. **Node.js 18+** (LTS) : https://nodejs.org
3. **Pandoc 3+** : https://pandoc.org/installing.html — Windows : `winget install JohnMacFarlane.Pandoc` ; Mac : `brew install pandoc`.
4. Dans le dossier `ebook/` :
   ```bash
   npm install
   npx playwright install chromium
   ```
5. Éditeur conseillé : **VS Code** (aperçu Markdown intégré) ou **Obsidian** (ouvrir `ebook/` comme coffre).

Vérifier : `npm run pdf` doit produire `dist/…_travail.pdf`.

## 1. Les commandes

| Commande | Résultat |
|---|---|
| `npm run apercu` | `dist/livre.html` — ouvrir dans le navigateur pour relire vite |
| `npm run pdf` | PDF de travail (avec encarts « À DESSINER », surlignages et notes) |
| `npm run epub` | EPUB de travail |
| `npm run build` | HTML + PDF + EPUB |
| `npm run finale` | **édition finale** : sans notes d'auteur ni surlignages |
| `npm run manquants` | tableau de bord : mots, dessins à faire, faits à vérifier, notes restantes |

## 2. Le cycle d'un pays (étape par étape)

Chaque pays passe par ces statuts, notés dans `livre.yml` (`statut:`) :

**idée → recherche → rédaction → dessin → relecture → terminé**

### Étape 1 — Recherche
- Créer `recherche/<pays>/` en copiant `recherche/togo/` comme modèle.
- Remplir le **dossier de recherche** : questions, sources, chronologie, climat.
- Préparer le **terrain** (`releves-terrain.md`) : lieux, photos à prendre, relevés, entretiens.

### Étape 2 — Plan et rédaction
- Créer `contenu/0X-<pays>/` en copiant `modeles/chapitre-pays/`.
- Ajouter les fichiers dans `livre.yml`.
- Écrire. Tout fait non confirmé → `[le fait]{.a-verifier}`. Toute consigne interne → bloc `::: note-auteur`.
- Placer les images **avant** qu'elles existent : `![légende](pays/encre/nom.png)` → l'encart « À DESSINER » sert de commande de dessin.

### Étape 3 — Dessins
- `npm run manquants` donne la liste exacte des dessins à produire (nom de fichier + légende).
- Dessiner selon `docs/style-dessins.md`, exporter, déposer dans `illustrations/<pays>/…` avec le **nom exact**.
- Poster : voir `docs/charte-graphique.md` §4 et `docs/prompts-ia.md`.

### Étape 4 — Relecture
- `npm run pdf`, relire page par page.
- Lever chaque `{.a-verifier}` (source à l'appui, notée dans la bibliographie) et supprimer les `note-auteur` traitées.
- Objectif : `npm run manquants` → 0 dessin à faire, 0 fait à vérifier, 0 note.

### Étape 5 — Publication
- `npm run finale` → PDF + EPUB définitifs.
- Diffusion possible : PDF vendu en direct (site, Gumroad, Selar…), EPUB sur Google Play Livres / Apple Books / Kobo, impression à la demande (format 21 × 28 cm proche du standard 8,25 × 11 in d'Amazon KDP — à adapter si besoin).

## 3. Sauvegarder son travail (Git)

```bash
git add -A
git commit -m "Togo : section climat rédigée"
git push
```
Pousser au moins une fois par séance de travail.

## 4. Travailler avec Claude sur le PC

Le fichier `ebook/CLAUDE.md` donne à Claude tout le contexte du projet. Exemples de demandes :
- « Rédige la section *Le retour des Brésiliens* à partir de recherche/togo/dossier-de-recherche.md »
- « Ajoute le Bénin au livre en partant du modèle »
- « Liste les faits à vérifier du chapitre Togo et propose des sources »
- « Écris le prompt du poster pour Aného »
