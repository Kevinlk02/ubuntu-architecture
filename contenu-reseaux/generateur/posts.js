/* Calendrier janvier – février 2027 · Ubuntu Architecture
   Lundi : un projet · Mercredi : un savoir-faire · Vendredi : un conseil
   Publication proposée à 12 h 30 (heure de Lomé) — LinkedIn à 8 h 30. */
const D = require('./schemas');

const TAGS = '#UbuntuArchitecture #ArchitectureAfricaine #Togo #Lomé #ArchitectureContemporaine #DesignAfricain #Architecture #ConceptionArchitecturale';
const TAGS_LI = '#Architecture #Togo #ArchitectureAfricaine';

/* ——— Carrousel projet ——— */
function projet({ code, title, size, sub, cover, coverPos, shots }) {
  const N = shots.length + 2;
  return [
    ['cover', { img: cover, title, sub, code, size, pos: coverPos }],
    ...shots.map(([img, label, pos], i) => ['photo', { img, label, n: i + 2, N, code, pos }]),
    ['cta', { n: N, N, code }]
  ];
}

const POSTS = [
/* =================== SEMAINE 1 =================== */
{ date: '2027-01-04', slug: 'maison-lawson', cat: 'Projet', title: 'Maison Lawson',
  slides: projet({ code: 'UA-LAWSON-ANEHO', title: 'Maison Lawson', sub: 'Maison familiale R+4 · Aného, Togo', cover: 'lawson-1',
    shots: [['lawson-2', 'Façade terracotta'], ['lawson-4', 'Le claustra azikpe'], ['lawson-6', 'Le patio ouvert'], ['lawson-5', 'La cour et la piscine']] }),
  ig: `Une maison de famille qui grandit en hauteur.

Cinq niveaux à Aného, empilés autour d’un patio ouvert sur le ciel. Le claustra azikpe, motif du tabouret royal, dessine au sol des ombres qui changent avec les heures. Chaque balcon blanc ondule sur un rythme différent, comme une vague qui traverse la façade terracotta.

Au sommet : salle commune, mur de la mémoire et apatam sous un auvent blanc.

Faites défiler pour la visite →
Un projet en tête ? Écrivez-nous en message privé.

${TAGS} #Aného`,
  li: `Maison Lawson, Aného (Togo) : une maison familiale sur cinq niveaux.

Le programme demandait de loger plusieurs générations sur une parcelle compacte. Notre réponse : construire en hauteur, autour d’un patio qui apporte lumière et ventilation naturelle à chaque étage.

Trois choix de conception :
• Un claustra azikpe (motif du tabouret royal) qui filtre le soleil et protège l’intimité.
• Des balcons dont l’allège ondule, pour ombrer la façade et lui donner une identité.
• Un toit familial partagé : salle commune, mur de la mémoire, apatam.

${TAGS_LI}` },

{ date: '2027-01-06', slug: 'le-claustra', cat: 'Savoir-faire', title: 'Le claustra',
  slides: [
    ['coverDraw', { svg: D.claustraCover(), title: 'Le claustra', sub: 'Savoir-faire · 01 · Ventiler, filtrer, raconter', code: 'UA-SAVOIR-01' }],
    ['lesson', { k: 'Fonction 1', title: 'Filtrer le soleil', svg: D.claustraSoleil(), text: 'Le mur perforé arrête le <b>rayonnement direct</b> mais laisse entrer une lumière douce. Au sol, les motifs dessinent des taches qui bougent avec les heures.', n: 2, N: 5, label: 'Le claustra', code: 'UA-SAVOIR-01' }],
    ['lesson', { k: 'Fonction 2', title: 'Laisser passer l’air', svg: D.claustraAir(), text: 'Contrairement à un mur plein, le claustra <b>laisse circuler la brise</b>. La chaleur ne s’accumule pas derrière : la pièce reste ventilée en permanence.', n: 3, N: 5, label: 'Le claustra', code: 'UA-SAVOIR-01' }],
    ['lesson', { k: 'Fonction 3', title: 'Voir sans être vu', svg: D.claustraVue(), text: 'L’épaisseur des blocs coupe les <b>regards en biais</b> depuis la rue, tandis que l’habitant, placé face aux ouvertures, garde la vue sur l’extérieur.', n: 4, N: 5, label: 'Le claustra', code: 'UA-SAVOIR-01' }],
    ['photoText', { k: 'Chez Ubuntu', title: 'Un motif qui raconte', img: 'lawson-6', text: 'À la Maison Lawson, le claustra reprend l’<b>azikpe</b>, le motif du tabouret royal. Le mur devient récit : il ventile, il ombre, et il transmet.', n: 5, N: 5, label: 'Maison Lawson', code: 'UA-SAVOIR-01' }]
  ],
  ig: `Le claustra n’est pas une décoration. C’est une machine climatique.

1. Il filtre le soleil direct et ne laisse entrer qu’une lumière douce.
2. Il laisse passer la brise : la chaleur ne s’accumule pas.
3. Il protège l’intimité : on voit dehors sans être vu.

Et quand le motif vient de notre culture, comme l’azikpe de la Maison Lawson, il raconte aussi une histoire.

Enregistrez ce post pour votre futur projet.

${TAGS} #Claustra #ArchitectureBioclimatique`,
  li: `Le claustra, un dispositif bioclimatique trop souvent réduit à un ornement.

Sous notre climat, un mur perforé remplit trois fonctions à la fois :
• protection solaire (il arrête le rayonnement direct),
• ventilation naturelle (l’air circule en continu),
• intimité (les vues obliques depuis la rue sont coupées).

À la Maison Lawson, nous avons choisi le motif azikpe, le tabouret royal : le même élément ventile, ombre et transmet une mémoire.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-01-08', slug: 'les-fondateurs', cat: 'Studio', title: 'Les fondateurs',
  slides: [
    ['trio', { people: [{ img: 'team-kevin-v2.webp', name: 'Kouawo Kevin' }, { img: 'team-kebe.webp', name: 'Kebe Koulouhar Stéphane' }, { img: 'team-enock.webp', name: 'Latey Kodjo Christ Hénoc' }], title: 'Les fondateurs', sub: 'Concepteurs en architecture · Ubuntu Architecture', code: 'UA-STUDIO' }],
    ['list', { k: 'Notre approche', title: 'Trois convictions', items: [
      [['01', 'Ancrer chaque projet'], 'La terre, la brique, le claustra et les motifs africains, réinterprétés dans des espaces contemporains.'],
      [['02', 'Bâtir moins, mais mieux'], 'Une conception bioclimatique : soleil, vent et matériaux sobres avant la climatisation.'],
      [['03', 'Écouter avant de dessiner'], 'Ceux qui habitent, le site qui porte, la culture qui raconte.']], n: 2, N: 3, label: 'Le studio', code: 'UA-STUDIO' }],
    ['cta', { n: 3, N: 3, code: 'UA-STUDIO' }]
  ],
  ig: `Derrière Ubuntu Architecture, trois concepteurs en architecture.

Kouawo Kevin, Kebe Koulouhar Stéphane et Latey Kodjo Christ Hénoc. Une même conviction : construire, c’est relier la terre à la lumière, la mémoire au présent, et chaque personne à celles qui l’entourent.

Ubuntu : « je suis parce que nous sommes ».

Bienvenue chez nous. Dites-nous en commentaire ce que vous aimeriez voir cette année.

${TAGS}`,
  li: `Nouvelle année, l’occasion de présenter l’équipe d’Ubuntu Architecture.

Nous sommes trois concepteurs en architecture : Kouawo Kevin, Kebe Koulouhar Stéphane et Latey Kodjo Christ Hénoc.

Notre approche tient en trois points :
1. Ancrer chaque projet dans les savoir-faire africains (terre, brique, claustra, motifs).
2. Concevoir de façon bioclimatique, pour bâtir moins mais mieux.
3. Écouter avant de dessiner : les habitants, le site, la culture.

Cette année, nous partagerons ici nos projets, nos méthodes et ce que l’architecture vernaculaire peut apprendre au bâtiment contemporain.

${TAGS_LI}` },

/* =================== SEMAINE 2 =================== */
{ date: '2027-01-11', slug: 'villa-l', cat: 'Projet', title: 'Villa L',
  slides: projet({ code: 'UA-VILLA-L', title: 'Villa L', sub: 'Villa · Kpalimé, Togo', cover: 'villal-14',
    shots: [['villal-11', 'Le jardin et le bassin'], ['villal-7', 'Le séjour face aux monts'], ['villal-12', 'Les murs en pisé'], ['villal-10', 'Le jardin intérieur']] }),
  ig: `Posée sur une pente verdoyante à Kpalimé.

La Villa L s’ancre dans son paysage avec des volumes bas où se mêlent murs en pisé, grandes baies vitrées et une colonne de pierre. À l’intérieur, un voyage sensoriel : la terre damée, le bois, la lumière, et les monts en toile de fond.

Faites défiler pour la visite →

${TAGS} #Kpalimé #Pisé`,
  li: `Villa L, Kpalimé (Togo).

Le site, une pente boisée face aux monts, a dicté le projet : des volumes bas qui suivent le terrain plutôt que de le dominer.

Matériaux : murs en pisé (terre damée), pierre, bois et grandes baies vitrées. Le pisé apporte une inertie thermique précieuse ; les baies ouvrent la maison sur le paysage.

${TAGS_LI} #Pisé` },

{ date: '2027-01-13', slug: 'la-terre-crue', cat: 'Savoir-faire', title: 'La terre crue',
  slides: [
    ['cover', { img: 'villal-4', title: 'La terre crue', sub: 'Savoir-faire · 02 · Un climatiseur sans électricité', code: 'UA-SAVOIR-02' }],
    ['lesson', { k: 'Le principe', title: 'L’inertie thermique', svg: D.piseInertie(), text: 'Un mur en terre épais absorbe la chaleur lentement et la restitue tard. Dedans, les écarts de température sont <b>plus faibles et décalés de plusieurs heures</b>.', n: 2, N: 5, label: 'La terre crue', code: 'UA-SAVOIR-02' }],
    ['lesson', { k: 'Au quotidien', title: 'Le jour, la nuit', svg: D.piseJourNuit(), text: 'Le jour, le mur <b>stocke</b> la chaleur et la pièce reste fraîche. La nuit, il la <b>restitue</b> pendant que l’air frais du soir ventile la maison.', n: 3, N: 5, label: 'La terre crue', code: 'UA-SAVOIR-02' }],
    ['lesson', { k: 'La technique', title: 'Le pisé', svg: D.piseCouches(), text: 'Le pisé, c’est de la terre <b>damée par couches</b> dans un coffrage. Chaque couche tassée laisse une strie : le mur montre comment il a été construit.', n: 4, N: 5, label: 'La terre crue', code: 'UA-SAVOIR-02' }],
    ['photoText', { k: 'Chez Ubuntu', title: 'Villa L', img: 'villal-12', text: 'À Kpalimé, les murs en pisé de la Villa L apportent <b>fraîcheur et matière</b>. La terre du site devient la peau de la maison.', n: 5, N: 5, label: 'Villa L', code: 'UA-SAVOIR-02' }]
  ],
  ig: `Un mur en terre, c’est un climatiseur qui ne consomme rien.

Le secret : l’inertie thermique. Un mur épais en terre absorbe la chaleur le jour et la restitue la nuit, avec plusieurs heures de décalage. Dedans, la température varie beaucoup moins que dehors.

Le pisé, c’est cette terre damée couche par couche dans un coffrage. On le retrouve à la Villa L.

Enregistrez, partagez à quelqu’un qui construit.

${TAGS} #TerreCrue #Pisé #ConstructionDurable`,
  li: `La terre crue reste l’un des matériaux les plus performants pour notre climat.

Son atout principal : l’inertie thermique. Un mur épais amortit les variations de température extérieures et les décale de plusieurs heures. Résultat : des intérieurs plus stables, moins dépendants de la climatisation.

Le pisé (terre damée par couches dans un coffrage) en est une mise en œuvre contemporaine, que nous avons utilisée pour la Villa L à Kpalimé.

${TAGS_LI} #ConstructionDurable` },

{ date: '2027-01-15', slug: '5-questions-avant-de-construire', cat: 'Conseil', title: '5 questions avant de construire',
  slides: [
    ['coverType', { k: 'Conseil · 01', title: '5 questions avant de construire', svg: D.questions(), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-01' }],
    ['list', { k: 'Avant le premier plan', title: 'Posez-vous ces questions', items: [
      [['01', 'Quel est mon budget total ?'], 'Terrain, études, construction, finitions, et une réserve pour les imprévus.'],
      [['02', 'Mon terrain est-il en règle ?'], 'Vérifiez sa situation juridique auprès des services compétents avant tout achat.'],
      [['03', 'De quoi aurai-je besoin dans 10 ans ?'], 'Enfants, parents, activité à domicile : prévoyez la maison qui pourra grandir.']], n: 2, N: 4, label: '5 questions', code: 'UA-CONSEIL-01' }],
    ['list', { k: 'Avant le premier plan', title: 'Et aussi…', items: [
      [['04', 'Que dit le site ?'], 'Soleil, vent, pente, voisins, nature du sol : une étude de sol évite bien des fissures.'],
      [['05', 'Qui suivra le chantier ?'], 'Un suivi régulier par un professionnel protège votre budget et la qualité.']], n: 3, N: 4, label: '5 questions', code: 'UA-CONSEIL-01' }],
    ['cta', { n: 4, N: 4, code: 'UA-CONSEIL-01' }]
  ],
  ig: `Avant de construire, 5 questions à se poser (et à poser à son concepteur).

1. Quel est mon budget total, imprévus compris ?
2. Mon terrain est-il en règle ?
3. De quoi aurai-je besoin dans 10 ans ?
4. Que dit le site : soleil, vent, pente, sol ?
5. Qui suivra le chantier ?

Une bonne maison commence par de bonnes questions. Enregistrez ce post et envoyez-le à quelqu’un qui a un projet.

${TAGS} #ConstruireAuTogo #ConseilConstruction`,
  li: `Construire au Togo : 5 questions à se poser avant le premier plan.

1. Le budget total, et pas seulement le gros œuvre (études, finitions, imprévus).
2. La situation juridique du terrain, à vérifier avant tout engagement.
3. Les besoins à 10 ans : une maison qui peut évoluer coûte moins cher qu’une extension improvisée.
4. Le site : orientation, vents, pente, nature du sol.
5. Le suivi de chantier : qui contrôle, à quelle fréquence ?

Ces réponses forment la base du programme sur lequel nous travaillons avec chaque client.

${TAGS_LI} #Construction` },

/* =================== SEMAINE 3 =================== */
{ date: '2027-01-18', slug: 'eglise-le-creux', cat: 'Projet', title: 'Église Le Creux',
  slides: projet({ code: 'UA-EGLISE-CREUX', title: 'Église Le Creux', size: 92, sub: 'Lieu de culte · Lomé, Togo', cover: 'eglise-1',
    shots: [['eglise-2', 'La fente de lumière'], ['eglise-7', 'La nef'], ['eglise-6', 'La croix à contre-jour'], ['eglise-8', 'L’autel de pierre blanche']] }),
  ig: `Deux voiles de béton qui ne se touchent jamais.

Pliés en facettes comme une pierre taillée, ils s’élèvent jusqu’à vingt-cinq mètres. Entre eux, une fente de lumière court sur tout le faîtage : côté parvis, elle devient l’entrée ; côté chœur, elle s’ouvre derrière une grande croix à contre-jour.

À l’intérieur, environ quatre cents places en chêne, sous une lumière qui tombe d’en haut.

Faites défiler →

${TAGS} #ArchitectureSacrée #Église`,
  li: `Église Le Creux, Lomé (Togo).

Le concept : deux voiles de béton brut, pliés en facettes, qui s’élèvent jusqu’à 25 m sans jamais se toucher. La fente qui les sépare devient la source de lumière unique de la nef, et se replie aux extrémités pour former l’entrée et encadrer la croix du chœur.

Le mobilier liturgique reprend le langage du bâtiment : autel de pierre blanche aux ailes chanfreinées, ambon à facettes.

${TAGS_LI} #ArchitectureSacrée` },

{ date: '2027-01-20', slug: 'koutammakou', cat: 'Savoir-faire', title: 'Koutammakou',
  slides: [
    ['coverDraw', { svg: D.takientaCover(), title: 'Les Takienta', sub: 'Savoir-faire · 03 · Koutammakou, Togo – Bénin', code: 'UA-SAVOIR-03' }],
    ['lesson', { k: 'Une maison-forteresse', title: 'Tout sous un toit', svg: D.takientaCoupe(), text: 'Chez les Batammariba, la takienta réunit en terre crue l’abri des animaux, la cuisine, les chambres à l’étage et les <b>greniers coiffés de paille</b>.', n: 2, N: 4, label: 'Les Takienta', code: 'UA-SAVOIR-03' }],
    ['lesson', { k: 'Le toit habité', title: 'La terrasse', svg: D.takientaTerrasse(), text: 'Le toit-terrasse sert de cour : on y fait sécher les récoltes et on y vit le soir. Le paysage du Koutammakou est <b>inscrit au patrimoine mondial de l’UNESCO depuis 2004</b>.', n: 3, N: 4, label: 'Les Takienta', code: 'UA-SAVOIR-03' }],
    ['list', { k: 'Ce qu’on en retient', title: 'Leçons pour aujourd’hui', items: [
      [['01', 'Empiler les usages'], 'Une emprise réduite, des fonctions superposées : une leçon pour les parcelles urbaines.'],
      [['02', 'Le toit est un espace'], 'Un toit-terrasse bien conçu est une pièce de plus, à la fraîche du soir.'],
      [['03', 'Construire avec le lieu'], 'Terre, bois, paille : tout vient d’ici, tout y retourne.']], n: 4, N: 4, label: 'Les Takienta', code: 'UA-SAVOIR-03' }]
  ],
  ig: `Le Togo a un patrimoine mondial. Le connaissez-vous ?

Au nord-est du pays, à la frontière du Bénin, le Koutammakou est le pays des Batammariba. Leurs maisons-tours en terre, les takienta, réunissent tout sous un même toit : animaux, cuisine, chambres à l’étage, greniers coiffés de paille. Le toit-terrasse sert de cour pour sécher les récoltes.

Paysage inscrit à l’UNESCO depuis 2004.

Ce qu’on en retient pour construire aujourd’hui → dernière slide.

${TAGS} #Koutammakou #Batammariba #Takienta #PatrimoineAfricain`,
  li: `Le Koutammakou, pays des Batammariba (nord-est du Togo et nord-ouest du Bénin), est inscrit au patrimoine mondial de l’UNESCO depuis 2004.

Ses maisons-tours en terre, les takienta, offrent des leçons très actuelles :
• superposer les usages sur une emprise réduite,
• faire du toit un espace habitable,
• construire avec les ressources du lieu.

Ce sont des principes que nous cherchons à transposer dans nos projets urbains.

${TAGS_LI} #Patrimoine` },

{ date: '2027-01-22', slug: 'lire-un-plan', cat: 'Conseil', title: 'Lire un plan',
  slides: [
    ['coverType', { k: 'Conseil · 02', title: 'Lire un plan en 4 points', svg: D.planSimple(), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-02' }],
    ['lesson', { k: 'Le plan annoté', title: 'Ce qu’il faut regarder', svg: D.planSimple(968, 600, true), text: 'Un plan est une <b>vue de dessus</b>, coupée à environ 1 mètre du sol. Quatre repères suffisent pour le comprendre.', n: 2, N: 4, label: 'Lire un plan', code: 'UA-CONSEIL-02' }],
    ['list', { k: 'Les 4 repères', title: 'Lire sans se tromper', items: [
      [['01', 'L’échelle'], 'À 1/100, 1 cm sur le papier = 1 m en vrai.'],
      [['02', 'Les cotes'], 'Les dimensions réelles, en mètres : elles priment sur le dessin.'],
      [['03', 'Le nord'], 'Il indique d’où viennent le soleil et la brise.'],
      [['04', 'Les portes et fenêtres'], 'L’arc d’une porte montre son sens d’ouverture.']], n: 3, N: 4, label: 'Lire un plan', code: 'UA-CONSEIL-02' }],
    ['cta', { n: 4, N: 4, code: 'UA-CONSEIL-02' }]
  ],
  ig: `Vous avez reçu les plans de votre maison… et vous ne savez pas les lire ?

4 repères suffisent :
1. L’échelle : à 1/100, 1 cm = 1 m.
2. Les cotes : les vraies dimensions, en mètres.
3. Le nord : il dit d’où viennent le soleil et la brise.
4. Les portes : l’arc montre le sens d’ouverture.

Comprendre son plan, c’est pouvoir donner son avis au bon moment. Enregistrez ce post.

${TAGS} #LirePlan #ConstruireAuTogo`,
  li: `Un client qui sait lire ses plans prend de meilleures décisions, plus tôt, et à moindre coût.

Quatre repères à connaître :
1. L’échelle (1/100 : 1 cm = 1 m).
2. Les cotes, qui priment toujours sur la mesure au dessin.
3. L’orientation (le nord), déterminante pour le confort thermique.
4. La représentation des ouvertures (sens d’ouverture des portes).

Nous prenons toujours le temps de parcourir les plans avec nos clients avant validation.

${TAGS_LI}` },

/* =================== SEMAINE 4 =================== */
{ date: '2027-01-25', slug: 'restaurant-africain', cat: 'Projet', title: 'Restaurant Africain',
  slides: projet({ code: 'UA-RESTAURANT', title: 'Restaurant Africain', size: 80, sub: 'Commerce · Restauration', cover: 'restaurant-3',
    shots: [['restaurant-2', 'L’entrée en arche'], ['restaurant-6', 'La salle'], ['restaurant-11', 'Les niches végétales'], ['restaurant-9', 'Le comptoir en terre']] }),
  ig: `On y vient autant pour le lieu que pour la table.

Une façade en terre cuite percée d’arches vitrées. À l’intérieur, des niches végétales voûtées, des assises sculpturales et un comptoir en terre. Chaque détail prolonge l’expérience culinaire.

Faites défiler →
Vous ouvrez un restaurant, un café, une boutique ? Parlons-en.

${TAGS} #DesignIntérieur #Restaurant #ArchitectureCommerciale`,
  li: `Restaurant Africain : quand l’architecture fait partie de l’offre.

Pour un commerce de restauration, le lieu est un argument. Nous avons conçu une identité cohérente de la rue jusqu’au comptoir : façade en terre cuite et arches vitrées, niches végétales voûtées, assises sculpturales, comptoir en terre.

Vous portez un projet commercial ? Nous serions ravis d’en discuter.

${TAGS_LI} #DesignCommercial` },

{ date: '2027-01-27', slug: 'la-voute-nubienne', cat: 'Savoir-faire', title: 'La voûte nubienne',
  slides: [
    ['coverDraw', { svg: D.voute(), title: 'La voûte nubienne', size: 88, sub: 'Savoir-faire · 04 · Couvrir sans bois ni tôle', code: 'UA-SAVOIR-04' }],
    ['lesson', { k: 'La technique', title: 'Sans coffrage', svg: D.vouteSansCoffrage(), text: 'Les briques de terre sont posées en <b>rangées inclinées</b>, chacune appuyée sur la précédente et sur le mur pignon. Pas besoin de coffrage ni de cintre en bois.', n: 2, N: 5, label: 'La voûte nubienne', code: 'UA-SAVOIR-04' }],
    ['lesson', { k: 'L’intérêt', title: 'Sans bois ni tôle', svg: D.vouteSansBois(), text: 'Au Sahel, le bois est rare et la tôle transforme la maison en four. La voûte en terre <b>isole de la chaleur</b> et du bruit de la pluie.', n: 3, N: 5, label: 'La voûte nubienne', code: 'UA-SAVOIR-04' }],
    ['lesson', { k: 'La structure', title: 'La poussée', svg: D.voutePoussee(), text: 'Une voûte travaille en <b>compression</b>, mais elle pousse sur les côtés. Murs épais et contreforts reprennent cette poussée.', n: 4, N: 5, label: 'La voûte nubienne', code: 'UA-SAVOIR-04' }],
    ['list', { k: 'Ce qu’on en retient', title: 'Leçons pour aujourd’hui', items: [
      [['01', 'La forme avant la matière'], 'Une bonne géométrie permet de construire avec un matériau simple.'],
      [['02', 'Le toit fait le confort'], 'Sous nos climats, c’est la toiture qui reçoit le plus de soleil.'],
      [['03', 'Une technique qui se transmet'], 'Héritée de Nubie, elle est aujourd’hui enseignée dans plusieurs pays du Sahel.']], n: 5, N: 5, label: 'La voûte nubienne', code: 'UA-SAVOIR-04' }]
  ],
  ig: `Couvrir une maison sans bois, sans tôle, sans coffrage. C’est possible depuis des millénaires.

La voûte nubienne, héritée de la Nubie antique, se construit avec des briques de terre posées en rangées inclinées, chacune appuyée sur la précédente. Résultat : un toit frais, silencieux sous la pluie, fait de terre locale.

Aujourd’hui, la technique est enseignée et diffusée dans plusieurs pays du Sahel.

La leçon : optimiser la forme avant la matière.

${TAGS} #VoûteNubienne #TerreCrue #Sahel`,
  li: `La voûte nubienne : une réponse millénaire à un problème très actuel.

Dans les régions où le bois est rare, cette technique permet de couvrir un bâtiment uniquement avec des briques de terre, sans coffrage. Les rangées sont posées inclinées et s’appuient les unes sur les autres.

Avantages : confort thermique bien supérieur à la tôle, matériaux locaux, savoir-faire transmissible. Elle est aujourd’hui enseignée et diffusée dans plusieurs pays du Sahel.

Une leçon de conception : la géométrie peut remplacer la matière.

${TAGS_LI} #ConstructionDurable` },

{ date: '2027-01-29', slug: 'les-etapes-d-un-projet', cat: 'Conseil', title: 'Les étapes d’un projet',
  slides: [
    ['coverType', { k: 'Conseil · 03', title: 'Les 6 étapes de votre projet', svg: D.etapes(), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-03' }],
    ['list', { k: 'Concevoir', title: 'Du besoin au dessin', items: [
      [['01', 'L’écoute'], 'Vos besoins, votre budget, votre terrain : on écrit ensemble le programme.'],
      [['02', 'L’esquisse'], 'Les premières idées : organisation, volumes, orientation.'],
      [['03', 'L’avant-projet'], 'Plans, façades et images 3D : la maison prend forme et s’ajuste.']], n: 2, N: 4, label: 'Les étapes', code: 'UA-CONSEIL-03' }],
    ['list', { k: 'Construire', title: 'Du dessin au chantier', items: [
      [['04', 'Le permis'], 'Le dossier de demande de permis de construire.'],
      [['05', 'L’exécution'], 'Plans détaillés et descriptifs pour consulter les entreprises.'],
      [['06', 'Le chantier'], 'Le suivi des travaux jusqu’à la remise des clés.']], n: 3, N: 4, label: 'Les étapes', code: 'UA-CONSEIL-03' }],
    ['cta', { n: 4, N: 4, code: 'UA-CONSEIL-03' }]
  ],
  ig: `Comment se déroule un projet de construction ? En 6 étapes.

1. L’écoute : besoins, budget, terrain.
2. L’esquisse : les premières idées.
3. L’avant-projet : plans, façades, images 3D.
4. Le permis de construire.
5. Les plans d’exécution pour consulter les entreprises.
6. Le chantier, jusqu’à la remise des clés.

À quelle étape en êtes-vous ? Dites-le en commentaire.

${TAGS} #ConstruireAuTogo #ProjetDeConstruction`,
  li: `Les 6 étapes d’un projet de construction, de la première rencontre à la remise des clés :

1. Écoute et programme
2. Esquisse
3. Avant-projet (plans, façades, 3D)
4. Dossier de permis de construire
5. Plans d’exécution et consultation des entreprises
6. Suivi de chantier

Chaque étape se valide avant de passer à la suivante : c’est ce qui protège le budget et les délais.

${TAGS_LI}` },

/* =================== SEMAINE 5 =================== */
{ date: '2027-02-01', slug: 'duplex-bioclimatique', cat: 'Projet', title: 'Duplex Bioclimatique',
  slides: projet({ code: 'UA-DUPLEX-BIO', title: 'Duplex Bioclimatique', size: 74, sub: 'Logement · Conception bioclimatique', cover: 'duplex-8',
    shots: [['duplex-2', 'La toiture en porte-à-faux'], ['duplex-6', 'Le jardin et le bassin'], ['duplex-4', 'L’art africain contemporain'], ['duplex-7', 'Le mur en gabion']] }),
  ig: `Une large toiture qui protège du soleil et laisse l’air circuler.

Le Duplex Bioclimatique s’abrite sous un grand porte-à-faux. Murs de pierre, brise-soleil verticaux et grandes baies ouvrent la maison sur le jardin et le bassin. À l’intérieur, l’art contemporain africain et les murs en gabion donnent à chaque pièce une présence brute et chaleureuse.

Faites défiler →

${TAGS} #Bioclimatique #Villa`,
  li: `Duplex Bioclimatique : le confort par la conception plutôt que par la machine.

Les choix clés :
• une large toiture en porte-à-faux qui ombre les façades,
• des brise-soleil verticaux contre le soleil bas,
• des murs en pierre et en gabion pour l’inertie,
• de grandes baies pour la ventilation traversante.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-02-03', slug: 'la-toiture-debordante', cat: 'Savoir-faire', title: 'La toiture débordante',
  slides: [
    ['cover', { img: 'duplex-2', title: 'Le grand débord', sub: 'Savoir-faire · 05 · Le toit qui fait de l’ombre', code: 'UA-SAVOIR-05' }],
    ['lesson', { k: 'Le soleil', title: 'Ombrer la façade', svg: D.toitSoleil(), text: 'Sous les tropiques, le soleil de midi est <b>presque vertical</b>. Un débord de toiture suffit alors à garder les murs et les vitrages à l’ombre.', n: 2, N: 5, label: 'Le grand débord', code: 'UA-SAVOIR-05' }],
    ['lesson', { k: 'La pluie', title: 'Protéger les murs', svg: D.toitPluie(), text: 'Le même débord éloigne les <b>pluies tropicales</b> des façades : enduits, menuiseries et pieds de murs vieillissent beaucoup moins vite.', n: 3, N: 5, label: 'Le grand débord', code: 'UA-SAVOIR-05' }],
    ['lesson', { k: 'Le complément', title: 'Le brise-soleil', svg: D.toitBrise(), text: 'Le matin et le soir, le soleil est bas et passe sous le toit. Des <b>lames verticales</b> prennent le relais à l’est et à l’ouest.', n: 4, N: 5, label: 'Le grand débord', code: 'UA-SAVOIR-05' }],
    ['photoText', { k: 'Chez Ubuntu', title: 'Duplex Bioclimatique', img: 'duplex-1', text: 'Un grand porte-à-faux, des brise-soleil verticaux, des murs de pierre : <b>l’ombre est dessinée</b> avant d’être climatisée.', n: 5, N: 5, label: 'Duplex Bioclimatique', code: 'UA-SAVOIR-05' }]
  ],
  ig: `Le meilleur climatiseur ? Un toit qui dépasse.

Sous les tropiques, le soleil de midi tombe presque à la verticale : un débord de toiture garde les murs à l’ombre. En prime, il éloigne la pluie des façades.

Le matin et le soir, le soleil est bas : des brise-soleil verticaux prennent le relais.

C’est le principe du Duplex Bioclimatique. Enregistrez ce post.

${TAGS} #Bioclimatique #Toiture #ConfortThermique`,
  li: `Le débord de toiture : l’un des dispositifs bioclimatiques les plus efficaces sous les tropiques.

1. Protection solaire : le soleil de midi étant presque vertical, un débord suffit à ombrer façades et vitrages.
2. Protection contre la pluie : enduits et menuiseries durent plus longtemps.
3. Complément nécessaire : des brise-soleil verticaux à l’est et à l’ouest, pour le soleil bas du matin et du soir.

Appliqué au Duplex Bioclimatique.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-02-05', slug: 'construire-depuis-la-diaspora', cat: 'Conseil', title: 'Construire depuis la diaspora',
  slides: [
    ['coverType', { k: 'Conseil · 04', title: 'Construire depuis la diaspora', size: 96, svg: D.diaspora(), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-04' }],
    ['list', { k: 'Construire à distance', title: '4 règles d’or', items: [
      [['01', 'Un interlocuteur unique'], 'Une personne responsable du projet, joignable, qui vous rend des comptes.'],
      [['02', 'Payer à l’avancement'], 'Chaque versement correspond à une étape terminée et vérifiée.'],
      [['03', 'Des preuves régulières'], 'Photos et vidéos datées du chantier, chaque semaine.'],
      [['04', 'Tout par écrit'], 'Plans validés, devis, contrat : rien ne repose sur l’oral.']], n: 2, N: 3, label: 'Diaspora', code: 'UA-CONSEIL-04' }],
    ['cta', { n: 3, N: 3, code: 'UA-CONSEIL-04', line: 'Votre maison au pays, suivie de près.' }]
  ],
  ig: `Vous vivez à l’étranger et vous voulez construire au Togo ? 4 règles d’or.

1. Un interlocuteur unique, responsable du projet.
2. Payer à l’avancement : chaque versement = une étape vérifiée.
3. Des photos et vidéos datées du chantier, chaque semaine.
4. Tout par écrit : plans validés, devis, contrat.

On a tous entendu une histoire de chantier qui a mal tourné. Ces règles les évitent.

Partagez à un proche de la diaspora.

${TAGS} #Diaspora #DiasporaTogolaise #ConstruireAuPays`,
  li: `Construire au pays depuis l’étranger : 4 règles qui évitent la plupart des mauvaises surprises.

1. Un interlocuteur unique et responsable.
2. Des paiements indexés sur l’avancement réel des travaux.
3. Un reporting régulier : photos et vidéos datées, chaque semaine.
4. Une documentation écrite : plans validés, devis détaillés, contrat.

C’est le cadre que nous proposons à nos clients de la diaspora.

${TAGS_LI} #Diaspora` },

/* =================== SEMAINE 6 =================== */
{ date: '2027-02-08', slug: 'chambre-terracotta', cat: 'Projet', title: 'Chambre Terracotta',
  slides: projet({ code: 'UA-TERRACOTTA', title: 'Chambre Terracotta', size: 80, sub: 'Architecture intérieure', cover: 'terracotta-1',
    shots: [['terracotta-2', 'Le lit creusé dans le sol'], ['terracotta-9', 'Le claustra géométrique'], ['terracotta-5', 'Le coin lecture'], ['terracotta-7', 'Les objets d’artisanat']] }),
  ig: `Un sanctuaire né de la terre.

Murs et sol fusionnent dans une même teinte ocre. Le lit semble creusé à même le sol. La lumière, filtrée par un grand claustra géométrique, dessine une frontière poreuse avec l’extérieur. Des masques blancs veillent en silence.

Le minimalisme contemporain en dialogue avec l’artisanat.

Faites défiler →

${TAGS} #ArchitectureIntérieure #DesignIntérieur #Terracotta`,
  li: `Chambre Terracotta, un projet d’architecture intérieure.

L’intention : un refuge d’ancrage. Une seule teinte ocre pour les murs et le sol, un lit intégré au sol, un claustra géométrique qui filtre la lumière et des objets d’artisanat comme seuls ornements.

L’architecture intérieure fait aussi partie de notre pratique : chambres, séjours, commerces.

${TAGS_LI} #ArchitectureIntérieure` },

{ date: '2027-02-10', slug: 'djenne', cat: 'Savoir-faire', title: 'Djenné',
  slides: [
    ['coverDraw', { svg: D.djenneCover(), title: 'Djenné', size: 120, sub: 'Savoir-faire · 06 · La terre qui se répare', code: 'UA-SAVOIR-06' }],
    ['lesson', { k: 'Le matériau', title: 'Le banco', svg: D.djenneBanco(), text: 'La Grande Mosquée de Djenné, au Mali, reconstruite en 1907, est souvent citée comme le <b>plus grand édifice en terre crue au monde</b>.', n: 2, N: 5, label: 'Djenné', code: 'UA-SAVOIR-06' }],
    ['lesson', { k: 'Le détail', title: 'Les toron', svg: D.djenneToron(), text: 'Les pieux de palmier qui hérissent les murs ne sont pas décoratifs : ils forment un <b>échafaudage permanent</b> pour l’entretien.', n: 3, N: 5, label: 'Djenné', code: 'UA-SAVOIR-06' }],
    ['lesson', { k: 'Le rituel', title: 'Le crépissage', svg: D.djenneCrepi(), text: 'Chaque année, la ville entière se mobilise pour poser une nouvelle couche de banco. <b>L’entretien devient une fête</b> et le bâtiment traverse les siècles.', n: 4, N: 5, label: 'Djenné', code: 'UA-SAVOIR-06' }],
    ['list', { k: 'Ce qu’on en retient', title: 'Leçons pour aujourd’hui', items: [
      [['01', 'Penser l’entretien dès le dessin'], 'Un bâtiment durable est un bâtiment qu’on peut réparer facilement.'],
      [['02', 'Le détail est fonctionnel'], 'Ce qui semble décoratif répond souvent à un besoin.'],
      [['03', 'Une architecture collective'], 'Quand la communauté entretient, le bâtiment lui appartient.']], n: 5, N: 5, label: 'Djenné', code: 'UA-SAVOIR-06' }]
  ],
  ig: `Le plus grand édifice en terre crue du monde est entretenu par toute une ville.

La Grande Mosquée de Djenné, au Mali, reconstruite en 1907. Ses murs en banco (terre, eau, paille) sont hérissés de toron, des pieux de palmier qui servent d’échafaudage permanent. Chaque année, les habitants posent ensemble une nouvelle couche d’enduit : le crépissage.

La leçon : un bâtiment durable, c’est un bâtiment qu’on sait entretenir.

${TAGS} #Djenné #Mali #TerreCrue #PatrimoineAfricain`,
  li: `Djenné (Mali) : une leçon de durabilité.

La Grande Mosquée, reconstruite en 1907, est souvent citée comme le plus grand édifice en terre crue au monde. Sa longévité repose sur un entretien annuel collectif, le crépissage, facilité par des pieux de palmier intégrés aux murs (les toron).

Pour nous, concepteurs, la leçon est claire : penser la maintenance dès la conception fait partie de la durabilité.

${TAGS_LI} #Patrimoine` },

{ date: '2027-02-12', slug: 'orienter-sa-maison', cat: 'Conseil', title: 'Orienter sa maison',
  slides: [
    ['coverType', { k: 'Conseil · 05', title: 'Bien orienter sa maison', svg: D.orientation(968, 560), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-05' }],
    ['lesson', { k: 'La course du soleil', title: 'Est, ouest : attention', svg: D.orientation(), text: 'Près de l’équateur, le soleil de midi est haut et facile à arrêter. Le <b>soleil bas de l’ouest</b>, l’après-midi, est le plus difficile : c’est lui qui surchauffe les pièces.', n: 2, N: 4, label: 'Orientation', code: 'UA-CONSEIL-05' }],
    ['list', { k: 'En pratique', title: 'Où placer quoi ?', items: [
      [['01', 'Grandes ouvertures au nord et au sud'], 'Elles se protègent facilement avec un débord de toit.'],
      [['02', 'Peu d’ouvertures à l’ouest'], 'Placez-y garage, rangements, salles d’eau ou un mur épais.'],
      [['03', 'Face à la brise'], 'À Lomé, ouvrez la maison vers la brise de mer du sud-ouest, en la protégeant du soleil.']], n: 3, N: 4, label: 'Orientation', code: 'UA-CONSEIL-05' }],
    ['cta', { n: 4, N: 4, code: 'UA-CONSEIL-05' }]
  ],
  ig: `L’erreur qui rend une maison invivable l’après-midi : trop d’ouvertures à l’ouest.

Près de l’équateur, le soleil de midi est presque vertical : un débord de toit suffit. Mais le soleil bas de l’après-midi frappe les façades ouest de plein fouet.

✔ Grandes baies au nord et au sud
✔ Garage, rangements, salles d’eau à l’ouest
✔ La maison ouverte à la brise, mais protégée du soleil

Enregistrez avant de dessiner votre maison.

${TAGS} #Orientation #Bioclimatique #ConstruireAuTogo`,
  li: `Orientation : la décision de conception la moins chère et la plus efficace.

Au Togo, proche de l’équateur :
• le soleil de midi, presque vertical, se maîtrise avec un simple débord de toiture ;
• le soleil bas de l’est et surtout de l’ouest est le plus pénalisant.

Conséquences : privilégier les grandes ouvertures au nord et au sud, placer les espaces de service à l’ouest, et ouvrir la maison aux vents dominants.

${TAGS_LI} #Bioclimatique` },

/* =================== SEMAINE 7 =================== */
{ date: '2027-02-15', slug: 'ubuntu-house', cat: 'Projet', title: 'Ubuntu House',
  slides: projet({ code: 'UA-UBUNTU-HOUSE', title: 'Ubuntu House', sub: 'Villa · Résidentiel', cover: 'ubuntu-5',
    shots: [['ubuntu-2', 'La façade et le moucharabieh'], ['ubuntu-4', 'Le jardin'], ['ubuntu-7', 'Le séjour en contrebas'], ['ubuntu-9', 'La chambre']] }),
  ig: `Une maison qui porte le nom du studio.

Sa longue façade terracotta, couronnée d’un moucharabieh, s’ouvre sur un bassin paisible. À l’intérieur, la lumière caresse des murs chaleureux et de grandes toiles racontent l’histoire et l’architecture africaines.

Ubuntu : un refuge pensé pour le partage.

Faites défiler →

${TAGS} #Villa #DesignAfricain`,
  li: `Ubuntu House : le projet qui résume notre démarche.

Une façade terracotta protégée par un moucharabieh, un séjour en contrebas pensé pour se rassembler, un bassin qui rafraîchit l’air et des œuvres qui racontent l’architecture africaine.

« Je suis parce que nous sommes » : une maison conçue pour le partage.

${TAGS_LI}` },

{ date: '2027-02-17', slug: 'ventilation-traversante', cat: 'Savoir-faire', title: 'Ventilation traversante',
  slides: [
    ['cover', { img: 'ubuntu-6', title: 'L’air qui traverse', size: 90, sub: 'Savoir-faire · 07 · La ventilation naturelle', code: 'UA-SAVOIR-07' }],
    ['lesson', { k: 'Le principe', title: 'Face à face', svg: D.ventPlan(), text: 'Pour que l’air circule, il lui faut <b>une entrée et une sortie</b>, sur deux façades opposées, idéalement face au vent dominant.', n: 2, N: 5, label: 'Ventilation', code: 'UA-SAVOIR-07' }],
    ['lesson', { k: 'La comparaison', title: 'Une façade ou deux', svg: D.ventCompare(), text: 'Avec une seule façade ouverte, l’air tourne et stagne. Avec deux façades opposées, il <b>traverse et emporte la chaleur</b>.', n: 3, N: 5, label: 'Ventilation', code: 'UA-SAVOIR-07' }],
    ['lesson', { k: 'Le bonus', title: 'En bas, en haut', svg: D.ventHautBas(), text: 'L’air chaud monte. Une entrée basse et une <b>sortie haute</b> créent un tirage naturel, même sans vent.', n: 4, N: 5, label: 'Ventilation', code: 'UA-SAVOIR-07' }],
    ['photoText', { k: 'Chez Ubuntu', title: 'Ubuntu House', img: 'ubuntu-6', text: 'Le séjour s’ouvre sur ses deux côtés : <b>claustra d’un côté, baies vitrées de l’autre</b>. L’air traverse la pièce de part en part.', n: 5, N: 5, label: 'Ubuntu House', code: 'UA-SAVOIR-07' }]
  ],
  ig: `Pourquoi certaines pièces restent étouffantes malgré la fenêtre ouverte ?

Parce que l’air a besoin d’une entrée ET d’une sortie.

1. Deux ouvertures sur des façades opposées : l’air traverse.
2. Une seule façade ouverte : l’air tourne et stagne.
3. Bonus : une entrée basse et une sortie haute créent un tirage, même sans vent.

Enregistrez ce post pour votre prochain plan.

${TAGS} #VentilationNaturelle #Bioclimatique`,
  li: `Ventilation traversante : un principe simple, souvent oublié dans les plans.

• Une pièce ventilée naturellement a besoin d’ouvertures sur deux façades opposées.
• Les orienter face aux vents dominants (à Lomé, la brise de mer du sud-ouest) multiplie l’effet.
• Combiner entrée basse et sortie haute crée un tirage thermique, même par temps calme.

À l’Ubuntu House, le séjour est traversant : claustra d’un côté, baies vitrées de l’autre.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-02-19', slug: '5-erreurs-de-construction', cat: 'Conseil', title: '5 erreurs de construction',
  slides: [
    ['coverType', { k: 'Conseil · 06', title: '5 erreurs qui coûtent cher', svg: D.erreur(), sub: 'Construire au Togo · Ubuntu Architecture', code: 'UA-CONSEIL-06' }],
    ['list', { k: 'À éviter', title: 'Les erreurs fréquentes', items: [
      [['01', 'Copier un plan d’internet'], 'Conçu pour un autre terrain, un autre climat, une autre famille.'],
      [['02', 'Oublier le soleil'], 'De grandes baies à l’ouest, c’est une pièce surchauffée chaque après-midi.'],
      [['03', 'Négliger l’étude de sol'], 'Les fondations dépendent du sol : les fissures coûtent bien plus cher.']], n: 2, N: 4, label: '5 erreurs', code: 'UA-CONSEIL-06' }],
    ['list', { k: 'À éviter', title: 'Et encore…', items: [
      [['04', 'Sous-estimer les finitions'], 'Carrelage, menuiseries, électricité, peinture : une part importante du budget.'],
      [['05', 'Un chantier sans suivi'], 'Sans contrôle régulier, les écarts s’accumulent et se paient.']], n: 3, N: 4, label: '5 erreurs', code: 'UA-CONSEIL-06' }],
    ['cta', { n: 4, N: 4, code: 'UA-CONSEIL-06' }]
  ],
  ig: `5 erreurs de construction qui coûtent cher (et qu’on voit trop souvent).

1. Copier un plan trouvé sur internet.
2. Oublier le soleil : de grandes baies plein ouest.
3. Négliger l’étude de sol.
4. Sous-estimer le budget des finitions.
5. Lancer un chantier sans suivi.

Laquelle avez-vous déjà vue autour de vous ? Dites-le en commentaire.

${TAGS} #ConstruireAuTogo #ErreursDeConstruction`,
  li: `5 erreurs que nous rencontrons régulièrement sur des projets de maison individuelle :

1. Reprendre un plan type, conçu pour un autre contexte.
2. Ignorer l’orientation (baies exposées à l’ouest).
3. Se passer d’étude de sol.
4. Sous-estimer le poste finitions.
5. Construire sans suivi de chantier.

Chacune se corrige facilement au stade de la conception, et coûte cher une fois les murs montés.

${TAGS_LI}` },

/* =================== SEMAINE 8 =================== */
{ date: '2027-02-22', slug: 'deux-regards', cat: 'Projet', title: 'Deux regards',
  slides: [
    ['cover', { img: 'illus-1', title: 'Deux regards', sub: 'Rendu 3D · Illustration · Ubuntu Architecture', code: 'UA-DEUX-REGARDS', bw: false }],
    ['photo', { img: 'illus-6', label: 'Duplex · illustration', n: 2, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['photo', { img: 'duplex-1', label: 'Duplex · rendu 3D', n: 3, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['photo', { img: 'illus-5', label: 'Ubuntu House · illustration', n: 4, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['photo', { img: 'ubuntu-11', label: 'Ubuntu House · rendu 3D', n: 5, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['photo', { img: 'illus-2', label: 'Terracotta · illustration', n: 6, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['photo', { img: 'terracotta-1', label: 'Terracotta · rendu 3D', n: 7, N: 8, code: 'UA-DEUX-REGARDS' }],
    ['cta', { n: 8, N: 8, code: 'UA-DEUX-REGARDS' }]
  ],
  ig: `Un projet, deux regards.

Le rendu 3D montre la matière, la lumière, les proportions. L’illustration garde l’essentiel : l’intention, l’atmosphère, les couleurs.

Duplex, Ubuntu House, Chambre Terracotta : lequel préférez-vous, illustration ou rendu ? Répondez en commentaire.

${TAGS} #Illustration #Rendu3D #ArtArchitectural`,
  li: `Rendu 3D ou illustration ?

Nous utilisons les deux. Le rendu 3D aide nos clients à se projeter : matériaux, lumière, proportions. L’illustration, elle, résume une intention en une image et raconte le projet autrement.

Trois projets, deux regards : Duplex, Ubuntu House, Chambre Terracotta.

${TAGS_LI} #Visualisation` },

{ date: '2027-02-24', slug: 'le-patio', cat: 'Savoir-faire', title: 'Le patio',
  slides: [
    ['cover', { img: 'lawson-7', title: 'Le patio', sub: 'Savoir-faire · 08 · Le cœur de la maison', code: 'UA-SAVOIR-08' }],
    ['lesson', { k: 'Le climat', title: 'L’effet cheminée', svg: D.patioCheminee(), text: 'L’air chauffé dans le patio <b>monte et s’échappe</b> par le haut. Il aspire l’air plus frais à travers les pièces : la maison respire.', n: 2, N: 5, label: 'Le patio', code: 'UA-SAVOIR-08' }],
    ['lesson', { k: 'La lumière', title: 'Le cœur ouvert', svg: D.patioPlan(), text: 'Organisées autour du vide, toutes les pièces reçoivent <b>lumière et air</b> depuis l’intérieur, même sur une parcelle étroite et mitoyenne.', n: 3, N: 5, label: 'Le patio', code: 'UA-SAVOIR-08' }],
    ['lesson', { k: 'L’héritage', title: 'La case à impluvium', svg: D.patioImpluvium(), text: 'En Casamance, la case à impluvium guide la pluie vers un <b>bassin central</b>. Le vide au centre de la maison est une idée ancienne en Afrique de l’Ouest.', n: 4, N: 5, label: 'Le patio', code: 'UA-SAVOIR-08' }],
    ['photoText', { k: 'Chez Ubuntu', title: 'Maison Lawson', img: 'lawson-6', text: 'Cinq niveaux autour d’un patio ouvert sur le ciel : il <b>éclaire, ventile et rassemble</b> la famille à chaque étage.', n: 5, N: 5, label: 'Maison Lawson', code: 'UA-SAVOIR-08' }]
  ],
  ig: `Et si le cœur de la maison était… un vide ?

Le patio fait trois choses à la fois :
1. Il ventile : l’air chaud monte et s’échappe, l’air frais traverse les pièces (effet cheminée).
2. Il éclaire toutes les pièces, même sur une parcelle étroite.
3. Il rassemble la famille.

Une idée ancienne en Afrique de l’Ouest, comme la case à impluvium de Casamance, que nous avons réinterprétée à la Maison Lawson.

${TAGS} #Patio #Bioclimatique #ArchitectureVernaculaire`,
  li: `Le patio, un dispositif aussi ancien qu’efficace.

• Climat : par effet cheminée, l’air chaud s’évacue par le haut et l’air plus frais est aspiré à travers les pièces.
• Lumière : sur une parcelle étroite ou mitoyenne, il apporte jour et ventilation à chaque pièce.
• Usage : il devient l’espace commun de la maison.

En Casamance, la case à impluvium en est une version ancestrale. À la Maison Lawson, le patio structure cinq niveaux.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-02-26', slug: 'ce-qui-nous-guide', cat: 'Studio', title: 'Ce qui nous guide',
  slides: [
    ['quote', { img: 'team-kevin-v2.webp', quote: 'Construire, c’est relier : la terre à la lumière, la mémoire au présent, et chaque personne à celles qui l’entourent.', name: 'Kouawo Kevin', role: 'Co-fondateur · Concepteur en architecture', n: 1, N: 4, code: 'UA-STUDIO' }],
    ['quote', { img: 'team-kebe.webp', quote: 'Un lieu juste naît de l’écoute : de ceux qui l’habitent, de la terre qui le porte et de la culture qui le raconte.', name: 'Kebe K. Stéphane', role: 'Co-fondateur · Concepteur en architecture', n: 2, N: 4, code: 'UA-STUDIO' }],
    ['quote', { img: 'team-enock.webp', quote: 'Avant de dessiner, il faut lire le site : sa pente, son soleil, ses usages. Le projet juste est celui qui lui répond.', name: 'Latey K. C. Hénoc', role: 'Co-fondateur · Concepteur en architecture', n: 3, N: 4, code: 'UA-STUDIO' }],
    ['cta', { n: 4, N: 4, code: 'UA-STUDIO' }]
  ],
  ig: `Trois phrases qui guident chacun de nos projets.

« Construire, c’est relier. » Kouawo Kevin
« Un lieu juste naît de l’écoute. » Kebe Koulouhar Stéphane
« Avant de dessiner, il faut lire le site. » Latey Kodjo Christ Hénoc

Merci d’avoir suivi ces deux premiers mois. La suite arrive en mars.

${TAGS}`,
  li: `Deux mois de publications, l’occasion de revenir à ce qui guide notre travail.

« Construire, c’est relier : la terre à la lumière, la mémoire au présent. » Kouawo Kevin
« Un lieu juste naît de l’écoute. » Kebe Koulouhar Stéphane
« Avant de dessiner, il faut lire le site. » Latey Kodjo Christ Hénoc

Merci pour vos retours et vos messages. Si vous avez un projet en 2027, parlons-en.

${TAGS_LI}` }
];

module.exports = POSTS;
