/* Calendrier mars 2027 · Ubuntu Architecture
   Lundi : un projet (série « Le détail », « De l’illustration au rendu », « Expliqué »)
   Mercredi : un savoir-faire · Vendredi : un conseil */
const D = { ...require('./schemas'), ...require('./schemas-mars') };

const TAGS = '#UbuntuArchitecture #ArchitectureAfricaine #Togo #Lomé #ArchitectureContemporaine #DesignAfricain #Architecture #ConceptionArchitecturale';
const TAGS_LI = '#Architecture #Togo #ArchitectureAfricaine';

/* slides numérotées automatiquement */
function numbered(code, label, slides) {
  const N = slides.length;
  return slides.map(([tpl, a], i) => [tpl, { n: i + 1, N, code, label, ...a }]);
}

const POSTS = [
/* =================== SEMAINE 1 =================== */
{ date: '2027-03-01', slug: 'le-detail-maison-lawson', cat: 'Projet', title: 'Le détail : Maison Lawson',
  slides: numbered('UA-LAWSON-DETAIL', 'Maison Lawson', [
    ['cover', { img: 'lawson-3', title: 'Le détail', sub: 'Maison Lawson · Aného · le claustra et la vague', pos: 'center 70%' }],
    ['photo', { img: 'lawson-4', label: 'Le bloc azikpe', zoom: 1.5, pos: 'center 75%' }],
    ['photoText', { k: 'Détail 1 · Le claustra', title: 'Un motif royal', img: 'lawson-7', text: 'Le claustra reprend l’<b>azikpe</b>, le motif du tabouret royal. Répété bloc après bloc, il filtre le soleil, laisse passer l’air et dessine au sol des ombres qui bougent avec les heures.' }],
    ['photo', { img: 'lawson-3', label: 'L’allège qui ondule', zoom: 1.45, pos: 'center 20%' }],
    ['photoText', { k: 'Détail 2 · La vague', title: 'Une façade qui bouge', img: 'lawson-2', text: 'L’allège de chaque balcon <b>monte puis redescend en courbe</b>, sur un rythme différent à chaque étage. Le balcon fait de l’ombre à la façade, et la maison gagne une identité qu’on reconnaît de loin.' }],
    ['cta', {}]
  ]),
  ig: `Un détail peut porter toute une maison.

À la Maison Lawson, deux détails font l’identité du projet :

1. Le claustra azikpe, motif du tabouret royal. Il filtre le soleil, ventile, et dessine des ombres au sol.
2. L’allège des balcons, qui ondule sur un rythme différent à chaque étage, comme une vague sur la façade terracotta.

Quel détail vous frappe le plus ? Dites-le en commentaire.

${TAGS} #Claustra #Aného #DétailArchitectural`,
  li: `Maison Lawson (Aného) : deux détails qui font un projet.

• Le claustra azikpe, motif du tabouret royal : protection solaire, ventilation naturelle et récit culturel dans un même élément.
• Les allèges de balcon en courbe, décalées d’un étage à l’autre : elles ombrent la façade et donnent au bâtiment une signature lisible depuis la rue.

Nous cherchons toujours le détail qui travaille autant qu’il raconte.

${TAGS_LI} #DétailArchitectural` },

{ date: '2027-03-03', slug: 'la-laterite', cat: 'Savoir-faire', title: 'La latérite',
  slides: numbered('UA-SAVOIR-09', 'La latérite', [
    ['coverDraw', { svg: D.lateriteCover(), title: 'La latérite', sub: 'Savoir-faire · 09 · La terre rouge sous nos pieds' }],
    ['lesson', { k: 'D’où elle vient', title: 'Une terre rouge de fer', svg: D.lateriteProfil(), text: 'Sous un climat chaud et pluvieux, les roches s’altèrent lentement. Il reste un sol <b>riche en fer et en aluminium</b> : c’est le fer qui donne à la latérite sa couleur rouge.' }],
    ['lesson', { k: 'Sa particularité', title: 'Elle durcit à l’air', svg: D.lateriteDurcit(), text: 'Taillée encore humide, la latérite se coupe facilement. Exposée à l’air, elle <b>durcit en séchant</b>. Son nom vient du latin <i>later</i> : la brique.' }],
    ['lesson', { k: 'Ses usages', title: 'Pistes, blocs, briques', svg: D.lateriteUsages(), text: 'Nos <b>pistes rouges</b>, des murs en <b>blocs taillés</b>, et une terre de base pour les briques de terre compressée, le pisé et les enduits.' }],
    ['list', { k: 'Bien l’utiliser', title: 'Ses limites', items: [
      [['01', 'Elle craint l’eau stagnante'], 'Un soubassement en pierre ou en béton protège le pied des murs.'],
      [['02', 'Elle a besoin d’un chapeau'], 'Un débord de toit généreux éloigne la pluie des façades.'],
      [['03', 'Chaque gisement est différent'], 'On teste la terre avant de construire : composition, retrait, résistance.']] }]
  ]),
  ig: `Cette terre rouge, vous la voyez tous les jours. C’est de la latérite.

• Elle naît de roches altérées par la chaleur et la pluie.
• Le fer lui donne sa couleur.
• Taillée humide, elle durcit à l’air. Son nom vient du latin « later » : la brique.

Pistes, blocs taillés, briques de terre compressée, pisé : elle est partout dans la construction en Afrique de l’Ouest. À condition de la protéger de l’eau.

Enregistrez ce post et envoyez-le à quelqu’un qui construit.

${TAGS} #Latérite #MatériauxLocaux #TerreCrue`,
  li: `La latérite, ressource locale sous-estimée.

Formée par l’altération des roches en climat tropical, riche en oxydes de fer (d’où sa couleur), elle se taille facilement humide et durcit en séchant.

Usages : pistes, blocs taillés, terre de base pour BTC, pisé et enduits.
Conditions : protéger le pied des murs, prévoir des débords de toiture, et tester chaque gisement avant mise en œuvre.

${TAGS_LI} #MatériauxLocaux` },

{ date: '2027-03-05', slug: 'le-budget-d-une-maison', cat: 'Conseil', title: 'Le budget d’une maison',
  slides: numbered('UA-CONSEIL-07', 'Le budget', [
    ['coverType', { k: 'Conseil · 07', title: 'Le budget d’une maison', svg: D.budgetCover(), sub: 'Construire au Togo · Ubuntu Architecture' }],
    ['list', { k: 'Où va l’argent', title: 'Les grands postes', items: [
      [['01', 'Le terrain et les démarches'], 'Achat, bornage, titre foncier, permis, études.'],
      [['02', 'Le gros œuvre'], 'Fondations, murs, dalles : souvent le plus gros poste.'],
      [['03', 'La toiture'], 'Charpente ou dalle, couverture, étanchéité, débords.']] }],
    ['list', { k: 'Où va l’argent', title: 'Et ensuite…', items: [
      [['04', 'Le second œuvre'], 'Menuiseries, électricité, plomberie, enduits.'],
      [['05', 'Les finitions'], 'Sols, peinture, sanitaires, cuisine.'],
      [['06', 'La réserve'], 'Gardez une marge pour les imprévus, souvent autour de 10 % du total.']] }],
    ['list', { k: 'Nos règles', title: 'Pour tenir le budget', items: [
      [['01', 'Un devis détaillé'], 'Quantités et prix unitaires, poste par poste.'],
      [['02', 'Payer à l’avancement'], 'Chaque paiement correspond à une étape finie et vérifiée.'],
      [['03', 'Ne pas rogner l’invisible'], 'Fondations et étanchéité ne se rattrapent pas après.']] }],
    ['cta', {}]
  ]),
  ig: `Construire une maison : où va vraiment l’argent ?

1. Terrain et démarches
2. Gros œuvre (souvent le plus gros poste)
3. Toiture
4. Second œuvre
5. Finitions
6. Une réserve pour les imprévus

Nos 3 règles : un devis détaillé, des paiements à l’avancement, et jamais d’économie sur les fondations ou l’étanchéité.

Vous en êtes à quelle étape ? Dites-le en commentaire.

${TAGS} #ConstruireAuTogo #BudgetMaison #ConseilConstruction`,
  li: `Budget de construction : les postes à prévoir dès le départ.

Terrain et démarches, gros œuvre, toiture, second œuvre, finitions, et une réserve pour imprévus.

Trois règles que nous appliquons avec nos clients :
• un devis détaillé (quantités, prix unitaires),
• des paiements liés à l’avancement vérifié,
• aucune économie sur ce qui ne se rattrape pas : fondations, étanchéité.

${TAGS_LI} #Construction` },

/* =================== SEMAINE 2 =================== */
{ date: '2027-03-08', slug: 'villa-l-illustration-rendu', cat: 'Projet', title: 'Villa L : de l’illustration au rendu',
  slides: numbered('UA-VILLA-L-ETAPES', 'Villa L', [
    ['cover', { img: 'villal-13', title: 'Villa L', sub: 'De l’illustration au rendu · Kpalimé, Togo' }],
    ['photo', { img: 'villal-6', label: 'Le site : une pente à Kpalimé' }],
    ['duo', { k: 'L’intention, puis le projet', title: 'Même maison, deux étapes', a: 'illus-3', b: 'villal-14', la: 'L’illustration', lb2: 'Le rendu' }],
    ['photoText', { k: 'Ce qui est resté', title: 'Bas, long, ancré', img: 'villal-16', text: 'De l’illustration au rendu, l’idée n’a pas bougé : des <b>volumes bas</b> posés sur la pente, une <b>colonne en pierre</b> qui marque l’entrée, et de grandes baies tournées vers le paysage.' }],
    ['photo', { img: 'villal-15', label: 'La galerie' }],
    ['photo', { img: 'villal-3', label: 'La vue depuis le séjour' }],
    ['cta', {}]
  ]),
  ig: `Avant le rendu, il y a l’intention.

Pour la Villa L à Kpalimé, tout part d’une illustration : des volumes bas posés sur la pente, une colonne en pierre, de grandes baies sur la vallée.

Faites défiler : l’illustration, puis le projet. L’idée n’a pas bougé.

Vous préférez l’illustration ou le rendu ? Répondez en commentaire.

${TAGS} #Kpalimé #VillaL #ProcessusDeConception`,
  li: `Villa L (Kpalimé) : de l’illustration d’intention au rendu.

Nous commençons souvent par une illustration : elle fixe l’essentiel avant les détails techniques. Ici, des volumes bas qui suivent la pente, une colonne en pierre qui marque l’entrée, et des baies orientées vers le paysage.

Le rendu final reste fidèle à cette intention. C’est elle qui guide chaque arbitrage pendant la conception.

${TAGS_LI} #ProcessusDeConception` },

{ date: '2027-03-10', slug: 'la-brique-de-terre-compressee', cat: 'Savoir-faire', title: 'La brique de terre compressée',
  slides: numbered('UA-SAVOIR-10', 'La BTC', [
    ['coverDraw', { svg: D.btcCover(), title: 'La brique de terre', sub: 'Savoir-faire · 10 · Compressée, pas cuite', size: 88 }],
    ['lesson', { k: 'La recette', title: 'Terre, stabilisant, eau', svg: D.btcRecette(), text: 'De la terre <b>tamisée</b>, souvent un peu de ciment ou de chaux pour la stabiliser, et juste assez d’eau pour qu’elle tienne quand on la serre dans la main.' }],
    ['lesson', { k: 'La fabrication', title: 'La presse', svg: D.btcPresse(), text: 'Le mélange est versé dans un moule puis <b>fortement compressé</b>, à la main avec un levier ou à la machine. Les briques sortent toutes à la même taille : les joints sont fins et réguliers.' }],
    ['lesson', { k: 'Son atout', title: 'Séchée, pas cuite', svg: D.btcSechage(), text: 'Contrairement à la brique cuite, la BTC <b>sèche à l’ombre</b>, sans four ni bois. On la fabrique souvent près du chantier, avec la terre du lieu.' }],
    ['list', { k: 'Avant de choisir', title: 'Les conditions', items: [
      [['01', 'Tester la terre'], 'Toutes les terres ne conviennent pas : un essai évite les mauvaises surprises.'],
      [['02', 'Protéger de l’eau'], 'Soubassement, débord de toit et enduit adapté.'],
      [['03', 'Des maçons formés'], 'La pose et la cure demandent un savoir-faire précis.']] }]
  ]),
  ig: `Une brique qui ne passe jamais par le four.

La brique de terre compressée (BTC) :
• de la terre tamisée, un peu de stabilisant, un peu d’eau,
• compressée dans une presse,
• séchée à l’ombre.

Elle est régulière, se fabrique près du chantier, et garde les qualités de la terre : fraîcheur et confort.

Ses conditions : une terre testée, une protection contre l’eau et des maçons formés.

Vous construiriez en BTC ? Oui ou non en commentaire.

${TAGS} #BTC #TerreCrue #MatériauxLocaux #ConstructionDurable`,
  li: `La brique de terre compressée (BTC), une alternative locale au parpaing.

Terre tamisée, stabilisant en faible dose, compression mécanique, séchage sans cuisson. Le résultat : des éléments réguliers, produits près du chantier, avec le confort thermique de la terre.

Points de vigilance : essais de sol, protection contre l’eau, formation des équipes de pose.

${TAGS_LI} #ConstructionDurable` },

{ date: '2027-03-12', slug: 'choisir-son-terrain', cat: 'Conseil', title: 'Choisir son terrain',
  slides: numbered('UA-CONSEIL-08', 'Choisir son terrain', [
    ['coverType', { k: 'Conseil · 08', title: 'Choisir son terrain', svg: D.terrainCover(), sub: 'Construire au Togo · Ubuntu Architecture' }],
    ['list', { k: 'Avant de signer', title: 'Regardez d’abord…', items: [
      [['01', 'Les papiers'], 'Qui vend vraiment ? Le terrain est-il libre de tout litige ?'],
      [['02', 'L’eau'], 'Bas-fond, zone inondable, nappe proche : venez voir en saison des pluies.'],
      [['03', 'Le sol et la pente'], 'Une étude de sol et un levé évitent fissures et terrassements coûteux.']] }],
    ['list', { k: 'Avant de signer', title: 'Puis…', items: [
      [['04', 'L’accès et les réseaux'], 'Route praticable toute l’année, eau, électricité.'],
      [['05', 'L’orientation'], 'Peut-on ouvrir la maison au nord et au sud, et protéger l’ouest ?'],
      [['06', 'Le voisinage'], 'Bruit, vues, projets prévus autour, règles du quartier.']] }],
    ['cta', {}]
  ]),
  ig: `Le terrain décide de la moitié de votre maison.

Avant de signer, vérifiez :
1. Les papiers
2. L’eau (venez voir en saison des pluies)
3. Le sol et la pente
4. L’accès et les réseaux
5. L’orientation
6. Le voisinage

Envoyez ce post à quelqu’un qui cherche un terrain.

${TAGS} #ConstruireAuTogo #Terrain #ConseilConstruction`,
  li: `Choisir un terrain : six vérifications avant tout engagement.

Situation juridique, risque d’inondation, nature du sol et pente, accès et réseaux, orientation possible du bâti, environnement et règles locales.

Un terrain bien choisi simplifie la conception et réduit le coût du projet.

${TAGS_LI} #Construction` },

/* =================== SEMAINE 3 =================== */
{ date: '2027-03-15', slug: 'le-detail-eglise-le-creux', cat: 'Projet', title: 'Le détail : Église Le Creux',
  slides: numbered('UA-EGLISE-DETAIL', 'Église Le Creux', [
    ['cover', { img: 'eglise-3', title: 'Le détail', sub: 'Église Le Creux · Lomé · la fente de lumière' }],
    ['photo', { img: 'eglise-6', label: 'La fente', zoom: 1.35, pos: 'center 30%' }],
    ['lesson', { k: 'Le principe', title: 'Deux voiles, une fente', svg: D.egliseCoupe(), text: 'Deux voiles de béton s’élèvent jusqu’à <b>vingt-cinq mètres</b> sans jamais se toucher. Entre eux, une fente court sur tout le faîtage : la lumière ne vient pas des murs, mais du ciel.' }],
    ['photo', { img: 'eglise-9', label: 'L’autel à contre-jour' }],
    ['photoText', { k: 'Jusqu’au bout', title: 'Le chœur suit la fente', img: 'eglise-10', text: 'Côté parvis, la fente devient l’<b>entrée</b>. Côté chœur, elle s’ouvre derrière une grande croix de béton. L’autel en pierre blanche reprend les arêtes chanfreinées du bâtiment.' }],
    ['cta', {}]
  ]),
  ig: `Dans cette église, la lumière ne vient pas des fenêtres.

Deux voiles de béton montent jusqu’à 25 mètres sans jamais se toucher. Entre eux, une fente court sur tout le faîtage. Elle devient l’entrée côté parvis, et s’ouvre derrière la croix côté chœur.

Un seul geste, et tout le bâtiment s’organise autour.

Enregistrez ce post si vous aimez les lieux de lumière.

${TAGS} #ÉgliseLeCreux #Lumière #ArchitectureSacrée`,
  li: `Église Le Creux (Lomé) : un projet construit autour d’une fente de lumière.

Deux voiles de béton facettés, jusqu’à 25 m de haut, séparés par une fente continue au faîtage. Cette fente organise tout : l’entrée côté parvis, l’éclairage zénithal de la nef, l’ouverture derrière la croix du chœur.

Un seul dispositif architectural porte la composition, la lumière et le sens du lieu.

${TAGS_LI} #ArchitectureSacrée` },

{ date: '2027-03-17', slug: 'la-maison-afro-bresilienne', cat: 'Savoir-faire', title: 'La maison afro-brésilienne',
  slides: numbered('UA-SAVOIR-11', 'Afro-brésilienne', [
    ['coverDraw', { svg: D.afroCover(), title: 'Afro-brésilienne', sub: 'Savoir-faire · 11 · L’architecture des retours', size: 90 }],
    ['lesson', { k: 'L’histoire', title: 'Un aller-retour', svg: D.afroTraversee(), text: 'Au XIXe siècle, des affranchis et des commerçants revenus du Brésil s’installent sur la côte, de Ouidah à Aného. Ils construisent des maisons inspirées de <b>ce qu’ils ont connu de l’autre côté de l’Atlantique</b>.' }],
    ['lesson', { k: 'La reconnaître', title: 'Les signes', svg: D.afroSignes(), text: 'Une façade <b>symétrique</b>, un étage, une galerie, des persiennes, parfois un fronton et des couleurs vives. Ces maisons marquent encore le paysage de nos villes côtières.' }],
    ['lesson', { k: 'Pour le climat', title: 'Ombre et courants d’air', svg: D.afroClimat(), text: 'La galerie <b>fait de l’ombre</b>, les persiennes laissent passer l’air, les hauts plafonds éloignent la chaleur. Un style venu d’ailleurs, adapté à notre climat.' }],
    ['list', { k: 'Ce qu’on en retient', title: 'Trois leçons', items: [
      [['01', 'La galerie'], 'Un espace ombragé entre dedans et dehors, à remettre au goût du jour.'],
      [['02', 'La persienne'], 'Fermer au soleil sans fermer à l’air.'],
      [['03', 'Le patrimoine'], 'Ces maisons racontent une histoire : les restaurer, c’est la transmettre.']] }]
  ]),
  ig: `Ces maisons à étage de la côte ont une histoire de deux continents.

Au XIXe siècle, des affranchis et des commerçants revenus du Brésil s’installent de Ouidah à Aného. Ils bâtissent des maisons à galerie, persiennes et façades symétriques.

Un style venu d’ailleurs, mais bien adapté au climat : ombre, courants d’air, hauts plafonds.

Vous en connaissez une près de chez vous ? Partagez-la en commentaire.

${TAGS} #AfroBrésilien #Aného #Ouidah #Patrimoine`,
  li: `L’architecture afro-brésilienne du golfe du Bénin.

Au XIXe siècle, des familles revenues du Brésil s’établissent sur la côte (Ouidah, Porto-Novo, Agoué, Aného) et y importent un vocabulaire : façades symétriques, étages à galerie, persiennes, frontons.

Ce patrimoine reste une référence bioclimatique : ombre portée des galeries, ventilation par les persiennes, volumes hauts. Sa préservation est un enjeu culturel autant qu’architectural.

${TAGS_LI} #Patrimoine` },

{ date: '2027-03-19', slug: 'acheter-un-terrain-5-reflexes', cat: 'Conseil', title: 'Acheter un terrain : 5 réflexes',
  slides: numbered('UA-CONSEIL-09', 'Acheter un terrain', [
    ['coverType', { k: 'Conseil · 09', title: 'Acheter un terrain', svg: D.foncierCover(), sub: '5 réflexes avant de payer' }],
    ['list', { k: 'Avant de payer', title: 'Les vérifications', items: [
      [['01', 'Qui vend ?'], 'Demandez les documents du vendeur et, pour un terrain familial, l’accord de tous les ayants droit.'],
      [['02', 'Le terrain est-il libre ?'], 'Vérifiez auprès des services fonciers qu’il n’est ni déjà vendu, ni en litige.'],
      [['03', 'Où sont les limites ?'], 'Faites borner la parcelle par un géomètre agréé.']] }],
    ['list', { k: 'Au moment de signer', title: 'Les sécurités', items: [
      [['04', 'Un acte en règle'], 'Signez devant un professionnel habilité, pas sur un simple reçu.'],
      [['05', 'Le titre foncier'], 'Lancez la démarche d’immatriculation sans attendre : c’est votre vraie protection.']] }],
    ['cta', {}]
  ]),
  ig: `Un terrain, plusieurs acheteurs : ça arrive plus souvent qu’on ne croit.

5 réflexes avant de payer :
1. Savoir qui vend vraiment (et l’accord de toute la famille)
2. Vérifier que le terrain est libre
3. Le faire borner par un géomètre
4. Signer un acte en règle, pas un simple reçu
5. Lancer le titre foncier tout de suite

Vous avez déjà eu un problème de terrain ? Racontez en commentaire.

${TAGS} #ConstruireAuTogo #TitreFoncier #Terrain`,
  li: `Sécuriser l’achat d’un terrain : cinq réflexes.

Identifier le vendeur et les ayants droit, vérifier la situation foncière, faire borner par un géomètre agréé, signer un acte en bonne et due forme, engager l’immatriculation sans délai.

Les litiges fonciers sont l’une des premières causes de projets bloqués. Les prévenir coûte bien moins cher que de les résoudre.

${TAGS_LI} #Foncier` },

/* =================== SEMAINE 4 =================== */
{ date: '2027-03-22', slug: 'le-duplex-explique', cat: 'Projet', title: 'Le Duplex expliqué',
  slides: numbered('UA-DUPLEX-EXPLIQUE', 'Duplex bioclimatique', [
    ['cover', { img: 'duplex-8', title: 'Le Duplex expliqué', sub: 'Trois dispositifs pour rester au frais', size: 86 }],
    ['lesson', { k: 'Dispositif 1', title: 'Le grand chapeau', svg: D.duplexCoupe(), text: 'Une large toiture en <b>porte-à-faux</b> abrite toute la maison. Les façades restent à l’ombre, et l’air circule librement sous le toit.' }],
    ['lesson', { k: 'Dispositif 2', title: 'Les brise-soleil', svg: D.duplexBrise(), text: 'Devant les grandes baies, des <b>lames verticales</b> arrêtent le soleil bas du matin et du soir, sans boucher la vue sur le jardin.' }],
    ['lesson', { k: 'Dispositif 3', title: 'Les murs en gabion', svg: D.gabion(), text: 'Des <b>pierres sèches</b> dans une cage d’acier : un mur massif qui garde la fraîcheur, sans mortier, avec une texture brute et chaleureuse.' }],
    ['photo', { img: 'duplex-11', label: 'Le gabion dans la chambre' }],
    ['photo', { img: 'duplex-9', label: 'L’entrée sous le toit' }],
    ['cta', {}]
  ]),
  ig: `Comment garder une maison fraîche sans tout miser sur la clim ?

Le Duplex bioclimatique en 3 dispositifs :
1. Un grand toit en porte-à-faux qui met les façades à l’ombre.
2. Des brise-soleil verticaux devant les baies.
3. Des murs en gabion (pierres sèches en cage) qui gardent la fraîcheur.

Lequel installeriez-vous chez vous ? 1, 2 ou 3 en commentaire.

${TAGS} #Bioclimatique #Gabion #ArchitectureDurable`,
  li: `Duplex bioclimatique : trois dispositifs passifs.

• Toiture en porte-à-faux : ombre portée sur l’ensemble des façades, ventilation sous couverture.
• Brise-soleil verticaux : protection contre le soleil rasant est et ouest, sans perte de vue.
• Murs en gabion de pierre sèche : inertie thermique et matière brute, sans mortier.

Le confort vient d’abord de la conception, avant les équipements.

${TAGS_LI} #Bioclimatique` },

{ date: '2027-03-24', slug: 'l-impluvium', cat: 'Savoir-faire', title: 'L’impluvium',
  slides: numbered('UA-SAVOIR-12', 'L’impluvium', [
    ['coverDraw', { svg: D.impluviumCover(), title: 'L’impluvium', sub: 'Savoir-faire · 12 · La maison qui boit la pluie' }],
    ['lesson', { k: 'Le principe', title: 'Un toit en entonnoir', svg: D.patioImpluvium(), text: 'En Basse-Casamance, la case à impluvium a un toit qui <b>penche vers l’intérieur</b>. La pluie glisse vers un bassin au centre de la maison au lieu de tomber dehors.' }],
    ['lesson', { k: 'Le plan', title: 'Des pièces en anneau', svg: D.impluviumAnneau(), text: 'Les pièces forment un <b>anneau</b> autour d’une cour ouverte. Chacune y prend sa lumière et son air, à l’abri des regards de la rue.' }],
    ['lesson', { k: 'Le confort', title: 'Lumière et air', svg: D.impluviumCoupe(), text: 'La lumière entre par le haut, l’air chaud <b>s’échappe par l’ouverture</b> et l’air frais entre par les pièces. La cour fonctionne comme une cheminée.' }],
    ['list', { k: 'Pour aujourd’hui', title: 'Ce qu’on peut reprendre', items: [
      [['01', 'Récupérer l’eau de pluie'], 'Toitures orientées vers une citerne : de l’eau pour le jardin et l’entretien.'],
      [['02', 'Un cœur ouvert'], 'Un patio central apporte lumière et ventilation à toute la maison.'],
      [['03', 'L’intimité'], 'Des pièces tournées vers l’intérieur, protégées de la rue.']] }]
  ]),
  ig: `Une maison qui boit la pluie.

En Casamance, la case à impluvium a un toit qui penche vers l’intérieur. La pluie coule vers un bassin au centre, au milieu d’une cour autour de laquelle s’organisent les pièces.

Résultat : de l’eau récupérée, de la lumière, de l’air, et de l’intimité.

Un patio central chez vous, vous en rêvez ? Oui ou non en commentaire.

${TAGS} #Impluvium #Casamance #ArchitectureVernaculaire`,
  li: `La case à impluvium (Basse-Casamance) : récupération d’eau, lumière et ventilation dans un même dispositif.

Toiture inversée vers un bassin central, pièces disposées en anneau autour d’une cour : l’eau de pluie est collectée, la cour éclaire et ventile, et l’espace domestique est protégé.

Trois principes transposables aujourd’hui : récupération des eaux pluviales, patio central, organisation introvertie.

${TAGS_LI} #ArchitectureVernaculaire` },

{ date: '2027-03-26', slug: 'le-permis-de-construire', cat: 'Conseil', title: 'Le permis de construire',
  slides: numbered('UA-CONSEIL-10', 'Le permis', [
    ['coverType', { k: 'Conseil · 10', title: 'Le permis de construire', svg: D.permisCover(), sub: 'Construire au Togo · Ubuntu Architecture', size: 96 }],
    ['list', { k: 'Pourquoi le demander', title: 'Il vous protège', items: [
      [['01', 'Contre l’arrêt du chantier'], 'Un chantier sans autorisation peut être stoppé.'],
      [['02', 'Pour vendre ou louer'], 'Une construction en règle se vend et se finance plus facilement.'],
      [['03', 'Pour la sécurité'], 'Le dossier oblige à penser structure, réseaux et voisinage.']] }],
    ['list', { k: 'Le dossier', title: 'Ce qu’il contient', items: [
      [['01', 'La preuve du terrain'], 'Titre foncier ou document attestant vos droits sur la parcelle.'],
      [['02', 'Les plans'], 'Situation, masse, niveaux, façades et coupes : préparés par votre concepteur.'],
      [['03', 'Les pièces administratives'], 'Liste exacte et délais : renseignez-vous auprès de votre mairie avant de déposer.']] }],
    ['cta', {}]
  ]),
  ig: `Le permis de construire, ce n’est pas de la paperasse. C’est une protection.

Il évite l’arrêt du chantier, facilite la vente ou le crédit, et oblige à bien penser le projet.

Le dossier contient en général : la preuve de vos droits sur le terrain, les plans du projet (préparés par votre concepteur) et des pièces administratives. Demandez la liste exacte à votre mairie avant de déposer.

Envoyez ce post à quelqu’un qui va construire.

${TAGS} #ConstruireAuTogo #PermisDeConstruire #ConseilConstruction`,
  li: `Permis de construire : pourquoi l’anticiper.

Il sécurise le chantier, conditionne souvent la vente et le financement, et impose une réflexion complète sur le projet.

Le dossier comprend en général les justificatifs fonciers, les pièces graphiques (plans de situation, de masse, niveaux, façades, coupes) et des pièces administratives dont la liste se confirme auprès de la commune.

${TAGS_LI} #Construction` },

/* =================== SEMAINE 5 =================== */
{ date: '2027-03-29', slug: 'le-detail-restaurant-africain', cat: 'Projet', title: 'Le détail : Restaurant Africain',
  slides: numbered('UA-RESTAURANT-DETAIL', 'Restaurant Africain', [
    ['cover', { img: 'restaurant-12', title: 'Le détail', sub: 'Restaurant Africain · matières, niches, lumière' }],
    ['photo', { img: 'restaurant-13', label: 'Les niches végétales voûtées' }],
    ['photoText', { k: 'Détail 1 · Les niches', title: 'Des jardins dans le mur', img: 'restaurant-11', text: 'Les murs se creusent en <b>niches voûtées</b> plantées. Chaque table a son petit jardin, et la salle se découpe en coins plus intimes.' }],
    ['photo', { img: 'restaurant-10', label: 'Le comptoir en terre' }],
    ['photoText', { k: 'Détail 2 · La ligne', title: 'Une lumière qui dessine', img: 'restaurant-4', text: 'Une <b>ligne lumineuse</b> court sur le mur terracotta comme un trait de crayon. Elle guide le regard et donne à la salle son ambiance du soir.' }],
    ['photo', { img: 'restaurant-14', label: 'La niche d’exposition' }],
    ['cta', {}]
  ]),
  ig: `Un restaurant où l’on vient autant pour le lieu que pour la table.

Les détails du Restaurant Africain :
• des niches voûtées plantées, comme des jardins dans le mur,
• un comptoir en terre,
• une ligne lumineuse qui dessine sur le mur terracotta.

Quel coin choisiriez-vous pour dîner ? Dites-le en commentaire.

${TAGS} #RestaurantAfricain #ArchitectureIntérieure #DesignAfricain`,
  li: `Restaurant Africain : l’architecture intérieure comme expérience.

Niches voûtées végétalisées qui fragmentent la salle en espaces intimes, comptoir en terre, ligne lumineuse continue sur les murs terracotta.

Dans un lieu de restauration, chaque détail participe à l’identité de la marque.

${TAGS_LI} #ArchitectureIntérieure` },

{ date: '2027-03-31', slug: 'les-greniers', cat: 'Savoir-faire', title: 'Les greniers',
  slides: numbered('UA-SAVOIR-13', 'Les greniers', [
    ['coverDraw', { svg: D.grenierCover(), title: 'Les greniers', sub: 'Savoir-faire · 13 · Protéger la récolte' }],
    ['lesson', { k: 'Règle 1', title: 'Rester au sec', svg: D.grenierSol(), text: 'Le grenier est <b>posé sur des pierres</b> ou des pilotis. Le grain reste loin de l’humidité du sol, et les rongeurs ont plus de mal à y entrer.' }],
    ['lesson', { k: 'Règle 2', title: 'Un chapeau de paille', svg: D.grenierToit(), text: 'Le toit de paille <b>déborde largement</b> pour protéger les murs en terre de la pluie. Souvent, on le soulève pour remplir le grenier.' }],
    ['lesson', { k: 'Règle 3', title: 'Une porte en hauteur', svg: D.grenierPorte(), text: 'L’ouverture est <b>petite et placée haut</b>. On y accède par un tronc taillé en échelle : la récolte est à l’abri des animaux et des pluies.' }],
    ['list', { k: 'Ce qu’ils nous apprennent', title: 'Trois principes', items: [
      [['01', 'Surélever'], 'Couper le contact avec le sol humide.'],
      [['02', 'Couvrir large'], 'Un toit qui déborde protège les murs en terre.'],
      [['03', 'Adapter la forme'], 'Chaque région a son grenier, selon son climat et ses récoltes.']] }]
  ]),
  ig: `Avant les entrepôts, il y avait les greniers.

Partout en Afrique de l’Ouest, ils suivent trois règles :
1. Surélevés sur des pierres : le grain reste au sec.
2. Un toit de paille qui déborde : les murs en terre sont protégés.
3. Une petite ouverture en hauteur : la récolte est à l’abri.

De petites architectures, pleines d’intelligence.

Il y a un grenier dans votre village ? Partagez une photo en commentaire.

${TAGS} #Grenier #ArchitectureVernaculaire #Patrimoine`,
  li: `Les greniers d’Afrique de l’Ouest : une leçon de conception.

Surélévation sur pierres ou pilotis contre l’humidité et les nuisibles, toiture débordante en paille pour protéger les murs en terre, ouverture réduite placée en hauteur.

Trois réponses simples à des contraintes précises : c’est la définition même d’une architecture adaptée.

${TAGS_LI} #ArchitectureVernaculaire` }
];

module.exports = POSTS;
