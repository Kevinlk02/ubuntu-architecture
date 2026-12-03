# Guide des dessins — planches à l'encre et aquarelles

L'esprit : le **carnet d'architecte**. On dessine pour *comprendre et expliquer*, pas pour décorer. Chaque dessin doit répondre à une question : *comment c'est construit ? comment on y vit ? comment ça répond au climat ?*

> Inspiration revendiquée : la tradition du relevé d'architecture vernaculaire à la main (plans de concessions, axonométries écorchées, perspectives habitées, plans de site aquarellés) — celle que pratiquent par exemple les auteurs de monographies sur l'habitat traditionnel africain. On s'inspire d'une **manière de regarder**, on ne copie jamais un dessin existant. Tous nos dessins partent de nos propres relevés, photos et sources.

---

## 1. Les six types de dessins

| Type | À quoi il sert | Format | Dossier |
|---|---|---|---|
| **Perspective habitée** | faire sentir le lieu : l'édifice, la rue, les gens, les animaux, la végétation | 1/2 page ou pleine page | `encre/` |
| **Axonométrie éclatée / écorchée** | montrer l'assemblage, la structure, l'intérieur | planche pleine page | `encre/` |
| **Plan** | la distribution des pièces, les circulations | 1/2 page, échelle 1/100 ou 1/200 | `plans/` |
| **Coupe** (et coupe bioclimatique) | la hauteur, le toit, l'air, le soleil, l'eau | 1/2 page | `encre/` |
| **Détail** | balustre, persienne, assemblage, enduit | 1/3 de page (trio) | `encre/` |
| **Plan de site aquarellé** | le bâti dans son paysage : végétation, sols, cours, parcours | 1/2 ou pleine page | `aquarelle/` |

Plus : **cartes** du pays (`cartes/`) et **croquis de terrain** bruts (`croquis/`, non publiés sauf exception).

## 2. Le trait

- **Outils** (papier) : feutres fins pigmentés 0.05 / 0.1 / 0.3 / 0.5 / 0.8, papier lisse 200 g, crayon HB léger pour la mise en place.
- **Outils** (numérique) : Procreate / Krita / Photoshop, brosse « encre technique », taille équivalente.
- **Hiérarchie des traits** :
  - 0.8 : coupes de murs (ce qui est tranché), sol
  - 0.5 : contours principaux des volumes
  - 0.3 : ouvertures, menuiseries, mobilier
  - 0.1–0.05 : textures, hachures, végétation lointaine
- **Ombres et matières en hachures**, jamais en gris plein : hachures parallèles pour les ombres portées, pointillé pour la terre et le sable, traits courts pour la paille et le chaume, rangs de briques suggérés (pas tous dessinés).
- **La vie** : chaque perspective contient des habitants (proportions justes, gestes du quotidien), des animaux domestiques (chèvres, poules), des objets (canaris, calebasses, nattes, vélos, pirogues). Jamais de personnages génériques « de catalogue ».
- **La végétation** est dessinée avec soin : cocotiers, palmiers à huile, manguiers, baobabs, neems — elle dit le climat.

## 3. Les plans et coupes

- Fond blanc, murs coupés en noir plein ou hachure dense.
- Toujours : **flèche du nord**, **échelle graphique**, **légende** (numéros ou étiquettes à la main).
- Coupe bioclimatique : flèches fines pour l'air (bleu lagune possible en seul aplat), soleil haut/bas, pluie — sinon tout en encre.
- Étiquettes manuscrites en capitales soignées, ou en Manrope 7 pt si ajoutées à la mise en page.

## 4. L'axonométrie éclatée (la planche maîtresse)

- Angle 30°/30° ou 45°, vue plongeante.
- On ouvre le bâtiment : toit soulevé, un angle de mur retiré, un plancher coupé.
- Éléments **numérotés** (1, 2, 3…) reliés par un trait fin à la légende numérotée du livre (`::: legende-numerotee`).
- Un ou deux personnages pour l'échelle.

## 5. Les aquarelles (plans de site)

- Encre d'abord (contours, arbres, cases vues du dessus), aquarelle ensuite.
- Palette restreinte : verts (palme, sauge), ocre/terre pour les sols battus, gris chaud pour les toits de chaume vus du dessus, bleu lagune pour l'eau.
- Le blanc du papier respire : ne pas tout peindre.

## 6. Préparer les fichiers

| | Valeur |
|---|---|
| Numérisation | 600 dpi, niveaux de gris, puis nettoyage (niveaux, fond blanc pur) |
| Export encre | **PNG**, noir sur **fond transparent** ou blanc, 300 dpi à la taille d'impression |
| Export aquarelle / photo | **JPG** qualité 90, sRVB, 300 dpi |
| Taille pleine page | 2480 × 3307 px · demi-page 2480 × 1650 px |
| Nommage | `minuscules-sans-accents-avec-tirets.png`, préfixé par le sujet : `axonometrie-eclatee.png`, `fiche-01-plan-rdc.png` |
| Fichiers sources lourds (PSD, Procreate, scans bruts) | dans un sous-dossier `_brut/` (ignoré par Git) ou sur un disque à part |

Le nom de fichier doit **correspondre exactement** à celui écrit dans le texte : tant que le fichier n'existe pas, le livre affiche un encart « À DESSINER » à sa place, et `npm run manquants` le liste.
