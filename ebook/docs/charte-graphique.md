# Charte graphique — Bâtir l'Afrique

Le livre a **deux voix visuelles** qui alternent :

1. **Le poster** : la couleur, l'émotion, l'entrée dans le pays (une page pleine par pays).
2. **La planche à l'encre** : le noir et blanc, la précision, la compréhension (tout le reste).

Le texte et la mise en page reprennent la marque Ubuntu Architecture (site web).

---

## 1. Format

| Élément | Valeur |
|---|---|
| Format de page | **210 × 280 mm** (rapport 3:4, le même que les posters 1932 × 2576 px) |
| Marges | haut 22 mm, bas 26 mm, petit fond 22 mm, grand fond 30 mm |
| Planches | marges 12 mm, dessin en pleine page |
| Posters | à fond perdu (marge 0) |
| Résolution des images | 300 dpi pour l'impression → **2480 × 3307 px** pour une pleine page ; 1932 × 2576 px minimum pour les posters |

## 2. Palette

| Nom | Hex | Usage |
|---|---|---|
| Encre | `#121110` | texte, dessins noir et blanc |
| Papier | `#F6F1E7` | fond de page (crème) |
| Nuit | `#15304F` | grands titres (le bleu des titres de posters) |
| Terre | `#B5652B` | filets de légende, terracotta, accents |
| Argile | `#A9471F` | intertitres en italique |
| Orange | `#E2570B` | accent marque — seulement pour les « Leçons » |
| Sable | `#E8C98B` | fond des encadrés savoir |
| Lagune | `#2B8BA3` | encadrés climat |
| Palme | `#4F7D35` | aquarelles, cartes |
| Ciel | `#A8D8CC` | fond clair climat, ciels des posters |

Règle : **une page = une couleur d'accent au maximum** en plus de l'encre.

## 3. Typographie

| Rôle | Police | Réglage |
|---|---|---|
| Titres (pays, sections) | **Archivo** (large, `font-stretch: 115–125 %`) | capitales, graisse 600–800, couleur Nuit |
| Intertitres, accroches, citations | **Instrument Serif** | italique, couleur Argile |
| Texte courant | **Manrope** | 10,2 pt, interligne 1,58, justifié, césure |
| Surtitres, étiquettes | Manrope 600 | capitales, **très espacées** (comme « U B U N T U  A R C H I T E C T U R E » sur les posters) |

Polices sous licence SIL OFL (libres, y compris pour un livre vendu). Elles sont dans `styles/fonts/`.

## 4. Les posters (style « affiche de voyage »)

Repris de la série existante (Ouidah, Ganvié, Koutammakou, Lomé, Freetown) :

- **Composition** : nom du lieu en très grandes capitales en haut (≈ 1/8 de la hauteur), pays en petites capitales espacées dessous, édifice au centre, personnages du quotidien au premier plan, signature `UBUNTU ARCHITECTURE` en bas à droite, petites capitales blanches espacées.
- **Titre** : sans-serif géométrique gras (type Futura Bold / Jost Bold / League Spartan), couleur Nuit `#15304F` — ou blanc sur ciel sombre.
- **Rendu** : aplats, dégradés doux, nuages crème stylisés, ombres simples, pas de contour noir, texture légèrement granuleuse.
- **Lumière** : une heure précise par poster (midi, coucher de soleil…), cohérente avec le climat du lieu.
- **Contenu** : toujours un édifice ou un paysage bâti réel, reconnaissable ; des habitants en tenues locales, occupés (porter, pêcher, marcher) — jamais des touristes.
- **Fichiers** : `illustrations/posters/<pays>-<lieu>.jpg`, 1932 × 2576 px minimum (idéalement 2480 × 3307).

Voir `prompts-ia.md` pour les prompts de génération.

## 5. Les planches noir et blanc

Voir `style-dessins.md` (règles détaillées : traits, hachures, types de vues, légendes).

## 6. Mise en page — à faire / à éviter

- ✅ Un poster ouvre chaque pays, seul sur sa page, à fond perdu.
- ✅ Une grande planche (axonométrie éclatée) par chapitre, en pleine page, avec légende numérotée.
- ✅ Les légendes de figures ont toujours un filet terre à gauche.
- ❌ Pas de photo en couleur à côté d'un dessin à l'encre sur la même ligne (sauf « duo » documentaire assumé).
- ❌ Pas plus de deux encadrés par page.
- ❌ Pas d'orange hors des encadrés « Leçon ».
