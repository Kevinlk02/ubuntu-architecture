# Bâtir l'Afrique — l'ebook d'Ubuntu Architecture

Un livre illustré pour découvrir l'Afrique **pays par pays** : ses paysages, ses climats, ses peuples, et surtout ses architectures — expliquées par des **posters en couleurs** et des **planches à l'encre noir et blanc** (plans, coupes, axonométries éclatées, plans de site aquarellés).

**Premier chapitre : le Togo et ses maisons afro-brésiliennes** (XIX^e^ siècle, Aného, Agbodrafo, Lomé).

## Démarrer (sur le PC)

```bash
cd ebook
npm install
npx playwright install chromium
npm run pdf          # → dist/Ubuntu-Architecture_Batir-l-Afrique_travail.pdf
npm run manquants    # → ce qu'il reste à dessiner, vérifier, écrire
```
Pré-requis : Node.js 18+, Pandoc 3+. Détails : [docs/methode-pas-a-pas.md](docs/methode-pas-a-pas.md).

## Organisation

```
ebook/
├── livre.yml                 ← titre, ordre des chapitres, statut de chaque pays
├── contenu/                  ← LE TEXTE DU LIVRE (Markdown)
│   ├── 00-ouverture/           avant-propos, mode d'emploi
│   ├── 01-togo/                ouverture, portrait, maisons afro-brésiliennes, anatomie, fiches, héritage
│   └── 99-annexes/             glossaire, bibliographie, crédits
├── illustrations/            ← LES IMAGES (chemins utilisés dans le texte)
│   ├── posters/                posters couleur 3:4
│   └── togo/                   encre/ aquarelle/ plans/ cartes/ photos/ croquis/
├── recherche/                ← notes, sources, relevés de terrain (non imprimé)
├── modeles/                  ← chapitre-pays type, fiche édifice, aide-mémoire Markdown
├── docs/                     ← charte graphique, guide des dessins, prompts IA, méthode, droits
├── styles/                   ← mise en page du PDF (livre.css) et de l'EPUB (epub.css), polices
├── templates/                ← gabarit HTML
├── scripts/                  ← fabrication (build.mjs, filtres.lua, manquants.mjs)
└── dist/                     ← fichiers produits (non versionnés)
```

## Principes

- **Le livre se compile toujours** : une image pas encore dessinée apparaît comme un encart « À DESSINER » avec sa légende — c'est la commande de dessin.
- **Rien n'est publié sans source** : les faits non confirmés sont marqués `[…]{.a-verifier}` (surlignés en jaune) jusqu'à vérification.
- **Deux éditions** : *travail* (avec notes, surlignages, encarts) et *finale* (`npm run finale`).

## Documentation
- [Charte graphique](docs/charte-graphique.md) — format, palette, typographies, posters
- [Guide des dessins](docs/style-dessins.md) — encre, plans, axonométries, aquarelles, export
- [Prompts IA](docs/prompts-ia.md) — posters et planches
- [Méthode pas à pas](docs/methode-pas-a-pas.md) — installation, commandes, cycle d'un pays
- [Droits et sources](docs/droits-et-sources.md)
- [Aide-mémoire Markdown](modeles/aide-memoire.md)
