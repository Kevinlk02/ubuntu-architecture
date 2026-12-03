# CLAUDE.md — projet d'ebook « Bâtir l'Afrique » (Ubuntu Architecture)

## Le projet
Ebook illustré en **français** qui fait découvrir l'Afrique pays par pays : géographie, climat, peuples et **architectures** (vernaculaires, historiques, contemporaines). Chaque pays s'ouvre sur un poster couleur style affiche de voyage (série existante : Ouidah, Ganvié, Koutammakou, Lomé, Freetown), puis est expliqué par des planches à l'encre noir et blanc (plans, coupes, axonométries éclatées, perspectives habitées) et des plans de site aquarellés. Public : grand public curieux, étudiants, diaspora.
Chapitre en cours : **Togo — maisons afro-brésiliennes** (XIX^e^ s., Aného, Agbodrafo, Lomé). On avance **étape par étape**, un pays à la fois.

Ce dossier `ebook/` vit dans le dépôt du site web d'Ubuntu Architecture (racine = site statique Vercel). **Ne pas modifier les fichiers du site** en travaillant sur le livre. `.vercelignore` exclut `ebook/` du déploiement.

## Fabrication
- `livre.yml` : métadonnées + ordre des fichiers de `contenu/`. Ajouter tout nouveau fichier ici.
- `npm run pdf | epub | build | finale | manquants` (voir docs/methode-pas-a-pas.md). Nécessite Pandoc 3+ et Chromium de Playwright (`CHROMIUM_PATH` pour en utiliser un autre).
- Pandoc Markdown avec fenced divs ; `scripts/filtres.lua` réécrit les chemins d'images (relatifs à `illustrations/`) et remplace les images absentes par un encart « À DESSINER ».
- Mise en page : `styles/livre.css` (210 × 280 mm, CSS paged media imprimé par Chromium). EPUB : `styles/epub.css`.
- Toujours vérifier après un changement : `npm run pdf` puis regarder les pages concernées.

## Conventions d'écriture
- Blocs disponibles : voir `modeles/aide-memoire.md` (`poster`, `planche`, `duo`, `trio`, `legende-numerotee`, `fiche`, `climat`, `encadre`, `lecon`, `chronologie`, `citation`, `chapeau`, `note-auteur`, `{.a-verifier}`).
- Structure d'un pays : `# Pays {.pays}` puis sections `##` ; modèle dans `modeles/chapitre-pays/`.
- Ton : clair, chaleureux, précis ; phrases courtes ; vocabulaire technique expliqué (et ajouté au glossaire). Pas de clichés exotisants. Sujet de la traite traité avec rigueur et respect.
- **Exactitude avant tout** : ne jamais inventer un édifice, une date, une famille, un chiffre. Tout fait non sourcé → `[…]{.a-verifier}` ; consignes internes → `::: note-auteur`. Ajouter les sources à `contenu/99-annexes/bibliographie.md`.
- Typographie française : espaces avant `; : ! ?`, guillemets « », siècles `XIX^e^`.

## Illustrations
- Chemins : `illustrations/<pays>/{encre,aquarelle,plans,cartes,photos,croquis}/nom-en-minuscules.png` ; posters dans `illustrations/posters/<pays>-<lieu>.jpg` (3:4).
- Règles de dessin : `docs/style-dessins.md` ; charte : `docs/charte-graphique.md` ; prompts : `docs/prompts-ia.md`.
- Ne jamais ajouter au dépôt des œuvres d'autres artistes (captures Instagram, scans de livres). Tenir `recherche/registre-images.md` à jour.

## Recherche
`recherche/<pays>/dossier-de-recherche.md` (questions, pistes, sources) et `releves-terrain.md` (fiches de relevé). Partir de ces fichiers pour rédiger.
