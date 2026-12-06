/* Suite du calendrier : mars → juin 2027 (carrousels, reels / Shorts),
   et vidéos YouTube de janvier à juin dans la DA actuelle de la chaîne :
   - mardi 18 h : ENQUÊTE (12–15 min), mécanique « question → paradoxe chiffré → soit… soit… →
     précédent → enquête datée → détail caché → résumons → nuance → phrase-formule → fin perso »
   - jeudi 18 h : MA VOIX (8–10 min, à partir d'un mémo vocal de Kevin) ou VISITE DE PROJET (1 par mois)
   - samedi 21 h : Short / reel dérivé de l'enquête du mardi (Instagram, Facebook, TikTok, YouTube Shorts)
   Aucun chiffre n'est donné ici : chaque sujet passe d'abord par la veille (2 sources datées),
   puis la validation du sujet, comme dans le processus habituel. */

const addDays = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return t.toISOString().slice(0, 10); };
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

/* ---------- YouTube : enquêtes du mardi (26 semaines, 5 janvier → 29 juin) ---------- */
const ENQUETES = [
  ['Pourquoi les maisons d’ici ne sont jamais finies ?', 'Les fers qui dépassent du toit : un chantier abandonné, ou une épargne en béton ?', 'Kevin devant une maison « en attente », fer à béton en main', 'FERS + « ÉPARGNE ? »'],
  ['Pourquoi le ciment coûte-t-il si cher au Togo ?', 'On a du calcaire et des cimenteries, et pourtant le sac pèse sur chaque budget. Qui fixe le prix ?', 'Sac de ciment posé sur une table, étiquette de prix géante', 'SAC + PRIX'],
  ['Le béton est-il vraiment plus solide que la terre ?', 'L’idée reçue démontée : ce que « solide » veut dire selon le climat, l’usage et l’entretien.', 'Une brique de terre et un parpaing posés côte à côte', 'TERRE VS BÉTON'],
  ['Pourquoi nos maisons ont besoin de la clim ?', 'On importe des maisons pensées pour un autre climat, puis on achète la machine pour les rendre vivables.', 'Télécommande de clim tenue face caméra', 'CLIM = SYMPTÔME'],
  ['Pourquoi Lomé s’étale au lieu de monter ?', 'La ville grandit vers Agoè et au-delà : coût des trajets, des réseaux, et le rêve de la maison individuelle.', 'Carte de Lomé avec les extensions coloriées', 'CARTE QUI S’ÉTALE'],
  ['Qui a dessiné Lomé ?', 'Le tracé du centre, le port, le wharf : ce que la ville doit à son histoire coloniale, et ce qu’elle en a fait.', 'Vieux plan imprimé déplié', 'PLAN ANCIEN'],
  ['Pourquoi la mer avale-t-elle la côte togolaise ?', 'L’érosion côtière à Aného et sur la route de l’Est : ports, sable, digues, à qui la faute ?', 'Kevin les pieds dans le sable, une maison détruite en fond', 'MER + MAISON'],
  ['Le sable : la ressource qu’on vole aux plages', 'Pas de béton sans sable. D’où vient celui de nos chantiers, et ce que ça coûte au littoral.', 'Poignée de sable qui coule entre les doigts', 'SABLE = OR'],
  ['Pourquoi nos villes sont inondées à chaque saison des pluies ?', 'Caniveaux, constructions dans les bas-fonds, sols imperméables : une catastrophe qui revient chaque année.', 'Rue inondée, botte en caoutchouc', 'EAU JUSQU’AUX GENOUX'],
  ['Les logements sociaux que personne ne peut acheter', 'Des programmes annoncés « pour tous », des prix qui disent le contraire. Pour qui construit-on vraiment ?', 'Clé posée sur une fiche de salaire', 'CLÉ + SALAIRE'],
  ['Acheter un terrain au Togo : pourquoi c’est un piège ?', 'Ventes multiples, titres fonciers, litiges familiaux : le vrai parcours d’un terrain.', 'Plusieurs actes de vente pour une seule parcelle', '1 TERRAIN = 3 PROPRIÉTAIRES ?'],
  ['Pourquoi des tours de verre sous l’équateur ?', 'Le verre, symbole de modernité, transforme les bureaux en serres. Pourquoi on continue ?', 'Thermomètre devant une façade vitrée', 'VERRE + THERMOMÈTRE'],
  ['Les maisons afro-brésiliennes : l’architecture des retours', 'À Aného, Ouidah, Porto-Novo, des maisons à étage racontent le retour d’anciens esclaves et de commerçants. Ce qu’elles nous apprennent.', 'Façade afro-brésilienne à colonnes', 'FAÇADE + 2 CONTINENTS'],
  ['Pourquoi changer de capitale ?', 'Abuja, Dodoma, Yamoussoukro : ce qu’un pays cherche en construisant une capitale neuve.', 'Trois photos épinglées sur une carte d’Afrique', '3 CAPITALES NEUVES'],
  ['Le modernisme africain qu’on a oublié', 'Les années 1960 : Accra, Dakar, Abidjan bâtissent l’indépendance en béton brut. Pourquoi ces bâtiments tombent en ruine ?', 'Archive en noir et blanc d’un bâtiment des indépendances', '1960 + BÉTON'],
  ['Eko Atlantic : une ville pour qui ?', 'Une ville gagnée sur la mer à Lagos, à côté de quartiers qu’on rase. Le contraste qui dit tout.', 'Deux images coupées en diagonale : tours / quartier informel', 'DEUX LAGOS'],
  ['Kigali, ville propre : à quel prix ?', 'La vitrine de l’Afrique urbaine. Ce que la propreté a demandé aux habitants.', 'Rue impeccable, balai posé contre un mur', 'PROPRE = ?'],
  ['Pourquoi la Chine construit les stades africains ?', 'Stades, palais, routes : la diplomatie du béton, et ce qu’elle laisse après l’inauguration.', 'Maquette de stade, drapeaux', 'STADE OFFERT ?'],
  ['L’IA va-t-elle remplacer les architectes en Afrique ?', 'Ce que l’IA sait déjà faire, ce qu’elle ne peut pas faire sur un chantier à Lomé. Pont vers la chaîne IA.', 'Écran avec un plan généré par IA, Kevin qui le corrige au crayon', 'IA VS ARCHI'],
  ['Pourquoi construire depuis la diaspora coûte plus cher ?', 'Les surcoûts, les intermédiaires, les chantiers qui « avancent » sur WhatsApp seulement.', 'Téléphone avec photo de chantier, billets', 'CHANTIER À DISTANCE'],
  ['La tôle : le toit qui coûte plus cher qu’on croit', 'Bon marché à l’achat, chère à vivre : chaleur, bruit, rouille. Pourquoi elle a gagné partout.', 'Feuille de tôle ondulée tenue face caméra', 'TÔLE = FOUR'],
  ['Pourquoi on reconstruit nos marchés en béton ?', 'Le marché, cœur de la ville : quand on le reconstruit, qui garde sa place ?', 'Étal de marché, plan d’architecte en fond', 'LE MARCHÉ CHANGE DE MAINS'],
  ['Le port de Lomé : comment un port fabrique une ville', 'Camions, entrepôts, quartiers qui naissent et disparaissent autour du port.', 'Conteneurs en arrière-plan, plan du quartier', 'PORT = VILLE'],
  ['Pourquoi les promoteurs construisent des villas que personne ici ne peut acheter ?', 'Résidences fermées, prix en euros : pour qui sont pensés les nouveaux quartiers ?', 'Portail de résidence fermée', 'VILLA = POUR QUI ?'],
  ['Les plus hautes tours d’Afrique servent à quoi ?', 'La course à la hauteur : prestige, bureaux vides, et la question qu’on ne pose pas.', 'Silhouettes de tours dessinées au feutre', 'LA PLUS HAUTE, POUR QUOI ?'],
  ['Bilan : ce que 6 mois d’enquêtes m’ont appris', 'Les 3 schémas qui reviennent dans toutes les enquêtes : l’argent, le climat, la mémoire. Et vos questions.', 'Mur couvert des miniatures des 25 enquêtes', '25 ENQUÊTES'],
];

/* ---------- YouTube : jeudi, « Ma voix » ou « Visite de projet » ---------- */
const JEUDIS = [
  ['visite', 'Visite : Maison Lawson, 5 niveaux autour d’un patio', 'Lawson'],
  ['voix', 'Pourquoi je fais de l’architecture', 'Ton histoire, ton premier déclic. [À personnaliser : mémo vocal]'],
  ['voix', 'Combien coûte vraiment une maison à Lomé en 2027 ?', 'Un devis réel décortiqué poste par poste (anonymisé).'],
  ['voix', 'Ce que l’école d’archi ne t’apprend pas', 'Chantier, clients, argent : ce que tu as appris sur le terrain.'],
  ['visite', 'Visite : Villa L, la villa en terre', 'Villa L'],
  ['voix', 'Terre ou béton : mon avis honnête', 'Réponse personnelle après l’enquête du mardi ; tes vrais choix de projet.'],
  ['voix', 'Les erreurs que je vois sur tous les chantiers', 'Exemples vécus, sans nommer personne.'],
  ['voix', 'Vos questions, mes réponses #1', 'Les questions des commentaires et des sondages de janvier.'],
  ['visite', 'Visite : Église Le Creux', 'Église Le Creux'],
  ['voix', 'Comment je conçois une maison de A à Z', 'Esquisse, plan, 3D, rendu : ta méthode, écran partagé.'],
  ['voix', 'Choisir son terrain : ce que je regarde en premier', 'Visite d’un terrain réel, check-list à l’écran.'],
  ['voix', 'Construire par étapes sans se ruiner', 'Ton conseil aux familles qui construisent en plusieurs années.'],
  ['voix', 'Ce que vous m’avez dit : résultats des sondages', 'Les résultats des sondages de janvier–mars et ce que ça change pour la chaîne.'],
  ['visite', 'Visite : Duplex bioclimatique', 'Duplex'],
  ['voix', 'Travailler avec un maçon : la relation qui fait tout', 'Interview d’un maçon ou d’un chef de chantier. [À organiser]'],
  ['voix', 'Mes outils : ArchiCAD, IA, rendu', 'Ta vraie méthode de travail. Lien avec la formation ArchiCAD.'],
  ['voix', 'Concevoir pour la chaleur : ma check-list', 'Orientation, débords, ventilation, matériaux : la synthèse des carrousels.'],
  ['voix', 'Mon projet raté (et ce qu’il m’a appris)', 'Un échec assumé. [À personnaliser]'],
  ['visite', 'Visite : Ubuntu House', 'Ubuntu House'],
  ['voix', 'Une journée avec Ubuntu Architecture', 'Vlog : bureau, chantier, réunion client.'],
  ['voix', 'Vos questions, mes réponses #2', 'Questions d’avril–mai.'],
  ['voix', 'Les matériaux locaux au Togo : où les trouver ?', 'Carrières, briqueteries, artisans : un carnet d’adresses filmé.'],
  ['voix', 'L’IA que j’utilise vraiment dans mon métier', 'Pont vers la chaîne IA : 5 usages concrets.'],
  ['visite', 'Visite : Restaurant Africain', 'Restaurant'],
  ['voix', 'Ma grand-mère et la maison familiale', 'Souvenir personnel de la maison d’enfance. [À personnaliser]'],
  ['voix', 'Six mois de chaîne : les chiffres, les erreurs, la suite', 'Bilan transparent : vues, abonnés, ce qui a marché, le plan du second semestre.'],
];

const youtube = [];
ENQUETES.forEach(([title, angle, plan, mini], i) => {
  const date = addDays('2027-01-05', i * 7);
  youtube.push({
    id: 'yt-' + slug(title), date, time: '18:00', timeLi: '', cat: 'YouTube', format: 'Enquête · 12–15 min', title, status: 'Idée',
    nets: ['youtube'], dir: '', files: [], ig: '', li: '',
    notes: `ANGLE : ${angle}

DA ENQUÊTE (comme les vidéos actuelles) :
• 0:00 accroche concrète : objet ou chiffre montré tout de suite → plan : ${plan}
• paradoxe chiffré, puis « soit… soit… » avant 1:15
• placement formation ArchiCAD entre 1:00 et 1:45
• précédent, enquête datée (3 preuves sourcées), « vous voyez le schéma », le détail caché
• « Résumons », nuance honnête, phrase-formule, fin personnelle, « Merci à tous. C’était Ubuntu Architecture. »

MINIATURE : visage de Kevin + ${mini} (3 mots maximum)

ÉTAPES : veille (2 sources datées, chiffres [À vérifier]) → valider le sujet → script → tournage → montage
SHORTS DÉRIVÉS : le reel de samedi + 2 Shorts les jours suivants (paradoxe, détail caché)`
  });
});
JEUDIS.forEach(([kind, title, x], i) => {
  const date = addDays('2027-01-07', i * 7);
  const visite = kind === 'visite';
  youtube.push({
    id: 'yt-' + slug(title), date, time: '18:00', timeLi: '', cat: 'YouTube',
    format: visite ? 'Visite de projet · 8–10 min' : 'Ma voix · 8–10 min', title, status: 'Idée',
    nets: visite ? ['youtube', 'linkedin'] : ['youtube'], dir: '', files: [], ig: '', li: '',
    notes: visite
      ? `VISITE COMMENTÉE du projet ${x} : arrivée dans la rue, le parti pris en une phrase, 3 dispositifs (lumière, air, matériau), le détail que personne ne remarque, l’avis du client si possible.
Réutiliser le carrousel du projet comme plans de coupe. LinkedIn : extrait de 60 s.
MINIATURE : photo du projet + Kevin de dos qui regarde le bâtiment + nom du projet.`
      : `MODE « MA VOIX » : enregistrer un mémo vocal sur le sujet, puis le script garde ton ordre et tes mots, avec 4 à 6 exemples sourcés ajoutés.
SUJET : ${x}
MINIATURE : visage de Kevin + une phrase de toi en 3 mots.`
  });
});

/* ---------- Carrousels mars → juin (18 semaines, lundi / mercredi / vendredi) ---------- */
const LUNDI = [ // Projet
  ['Le détail : Maison Lawson', 'Un seul détail en gros plan (le claustra azikpe, l’allège ondulée) puis le dessin qui l’explique.'],
  ['De l’esquisse au rendu : Villa L', 'Croquis → plan → 3D → rendu final, 5 slides.'],
  ['Le détail : Église Le Creux', 'La lumière zénithale et le parcours vers l’autel.'],
  ['Plan commenté : Duplex bioclimatique', 'Le plan annoté pièce par pièce : soleil, vent, intimité.'],
  ['Le détail : Restaurant Africain', 'Le mobilier et les matières.'],
  ['De l’esquisse au rendu : Ubuntu House', 'Croquis → plan → rendu.'],
  ['Le détail : Chambre Terracotta', 'Couleurs, textures, lumière du soir.'],
  ['Plan commenté : Maison Lawson', 'La coupe sur le patio : comment l’air monte.'],
  ['Le détail : Villa L', 'Le mur en terre de près : texture, épaisseur, fraîcheur.'],
  ['Projet en cours : esquisse dévoilée', 'Un projet en cours, montré en croquis seulement. [Avec l’accord du client]'],
  ['De l’esquisse au rendu : Église Le Creux', 'Les étapes de conception.'],
  ['Le détail : Duplex bioclimatique', 'Brise-soleil et débords.'],
  ['Plan commenté : Villa L', 'Les circulations et la cour.'],
  ['Le détail : Ubuntu House', 'La façade et son motif.'],
  ['Projet en cours : le chantier', 'Photos de chantier, avancement. [Avec l’accord du client]'],
  ['Plan commenté : Restaurant Africain', 'Salle, cuisine, terrasse : le parcours du client.'],
  ['Avant / après : un projet', 'Le terrain nu, puis le rendu au même cadrage.'],
  ['Nos 7 projets en un carrousel', 'Récap du semestre, un projet par slide, lien vers les visites YouTube.'],
];
const MERCREDI = [ // Savoir-faire
  ['La latérite', 'La terre rouge de nos routes : ce qu’elle permet de construire.'],
  ['La brique de terre compressée', 'BTC : fabrication, presse, avantages et limites.'],
  ['La maison afro-brésilienne', 'Lié à l’enquête : étages, galeries, colonnes. Aného, Ouidah, Porto-Novo.'],
  ['L’impluvium', 'La case à impluvium de Casamance : le toit qui recueille la pluie.'],
  ['Les greniers', 'Stocker et protéger : formes et matériaux des greniers d’Afrique de l’Ouest.'],
  ['La véranda', 'Ombre, transition, vie dehors : la pièce en plus.'],
  ['Les peintures murales', 'Les façades peintes du Sahel et du Burkina : motifs et techniques. [À vérifier]'],
  ['Le bambou', 'Structure, claustra, mobilier : où il est pertinent chez nous.'],
  ['La lame d’air', 'Mur double et toiture double peau : isoler sans isolant.'],
  ['Les bas-reliefs d’Abomey', 'Les palais royaux : des murs qui racontent l’histoire. [À vérifier]'],
  ['Le puits de lumière', 'Faire entrer la lumière sans la chaleur.'],
  ['Les villages sur pilotis', 'Ganvié : habiter sur l’eau.'],
  ['L’apatam', 'L’abri ouvert, pièce sociale de la maison.'],
  ['La chaux', 'Enduit qui respire, protège la terre et refroidit la façade.'],
  ['L’ombre végétale', 'Arbres, pergolas, plantes grimpantes : le climatiseur gratuit.'],
  ['L’eau de pluie', 'Récupérer, stocker, utiliser : citernes et toitures.'],
  ['Les cours haoussa', 'Cours intérieures et décors en relief des maisons de Kano et Zaria. [À vérifier]'],
  ['Le moucharabieh', 'Cousin du claustra : filtrer la lumière et les regards.'],
];
const VENDREDI = [ // Conseil (et Studio)
  ['Conseil', 'Le budget d’une maison', 'Les grands postes et leurs proportions. [Chiffres à vérifier avec un devis réel]'],
  ['Conseil', 'Choisir son terrain', 'Pente, eau, voisinage, accès, orientation : 6 points.'],
  ['Conseil', 'Le titre foncier, étape par étape', 'Lié à l’enquête : documents, démarches, pièges.'],
  ['Conseil', 'Le permis de construire à Lomé', 'Les pièces à fournir et le rôle du concepteur. [À vérifier auprès de la mairie]'],
  ['Conseil', 'Fenêtres et protections solaires', 'Volets, persiennes, débords : protéger chaque façade selon son orientation.'],
  ['Conseil', 'Choisir son maçon', '5 questions à poser avant de signer.'],
  ['Conseil', 'Lire un devis', 'Quantités, prix unitaires, ce qui manque souvent.'],
  ['Conseil', 'L’humidité dans les murs', 'Remontées capillaires : causes et parades.'],
  ['Conseil', 'Isoler sa toiture', 'Faux plafond ventilé, double peau, couleurs claires.'],
  ['Conseil', 'Construire avant la saison des pluies', 'Le calendrier idéal d’un chantier au Togo.'],
  ['Conseil', 'Une salle d’eau qui ne moisit pas', 'Ventilation, pente, matériaux.'],
  ['Conseil', 'Prévoir l’agrandissement', 'Concevoir aujourd’hui la maison de dans 10 ans.'],
  ['Conseil', 'Suivre son chantier à distance', 'Lié à l’enquête diaspora : photos datées, réunions, paiements par étape.'],
  ['Studio', 'Une journée au studio', 'Coulisses : outils, croquis, réunions.'],
  ['Conseil', 'La couleur de façade et la chaleur', 'Pourquoi le clair protège, et comment garder du caractère.'],
  ['Conseil', 'La cuisine extérieure', 'Fumée, ombre, ventilation : bien la placer.'],
  ['Conseil', 'Réceptionner sa maison', 'La check-list avant de recevoir les clés.'],
  ['Studio', 'Six mois en chiffres', 'Bilan du semestre et la suite.'],
];

const carrousels = [];
for (let w = 0; w < 18; w++) {
  const mon = addDays('2027-03-01', w * 7);
  const [lt, ln] = LUNDI[w], [mt, mn] = MERCREDI[w], [fc, ft, fn] = VENDREDI[w];
  const base = { timeLi: '08:30', format: 'Carrousel', status: 'À produire', nets: ['instagram', 'facebook', 'linkedin', 'tiktok'], dir: '', files: [], ig: '', li: '' };
  carrousels.push({ ...base, id: slug(lt) + '-' + mon, date: mon, time: '18:30', cat: 'Projet', title: lt, notes: 'PLAN : ' + ln + '\nDA habituelle : couverture N&B, pinces, code-barres, dégradé pêche.' });
  carrousels.push({ ...base, id: slug(mt) + '-' + addDays(mon, 2), date: addDays(mon, 2), time: '18:30', cat: 'Savoir-faire', title: mt, notes: 'PLAN : couverture dessinée, 3 schémas explicatifs, 1 slide « chez Ubuntu ».\n' + mn });
  carrousels.push({ ...base, id: slug(ft) + '-' + addDays(mon, 4), date: addDays(mon, 4), time: '16:00', cat: fc, title: ft, notes: 'PLAN : ' + fn });
}

/* ---------- Reels / Shorts du samedi, mars → juin : dérivés de l'enquête du mardi ---------- */
const reels = [];
for (let w = 0; w < 18; w++) {
  const sat = addDays('2027-03-06', w * 7);
  const enq = ENQUETES[8 + w];
  reels.push({ id: 'reel-' + sat, date: sat, time: '21:00', timeLi: '', cat: 'Reel', format: 'Short / reel · 45–60 s', title: 'Short : ' + enq[0],
    status: 'À tourner', nets: ['instagram', 'facebook', 'tiktok', 'youtube'], dir: '', files: [], ig: '', li: '',
    notes: `Short dérivé de l’enquête de mardi. Accroche de moins de 12 mots (chiffre + contradiction), une seule idée, texte à l’écran = le chiffre, source affichée, fin « La suite est dans la vidéo complète ».\nAngle : ${enq[1]}` });
}

/* ---------- Sondages mars → juin ---------- */
const polls = [
  { id: 'p9', date: '2027-03-09', net: 'YouTube (communauté)', q: 'Quelle enquête en premier en avril ?', opts: ['Le sable', 'Les inondations', 'Les logements sociaux'], why: 'Le public choisit l’enquête : il revient pour la voir.' },
  { id: 'p10', date: '2027-03-23', net: 'Story Instagram', q: 'Vous avez déjà acheté un terrain ?', opts: ['Oui, sans problème', 'Oui, avec des litiges', 'Pas encore'], why: 'Nourrit l’enquête sur le foncier et le conseil du titre foncier.' },
  { id: 'p11', date: '2027-04-06', net: 'LinkedIn (sondage)', q: 'Le verre en façade sous notre climat ?', opts: ['À bannir', 'Possible avec protections', 'Pas un problème'], why: 'Débat avec les confrères avant l’enquête sur les tours de verre.' },
  { id: 'p12', date: '2027-04-20', net: 'Story Instagram', q: 'Visite de projet ou enquête ?', opts: ['Visite de projet', 'Enquête', 'Les deux'], why: 'Arbitrer entre les deux vidéos de la semaine.' },
  { id: 'p13', date: '2027-05-04', net: 'Facebook + story', q: 'Votre toit est en… ?', opts: ['Tôle', 'Dalle béton', 'Tuile', 'Autre'], why: 'Prépare l’enquête sur la tôle.' },
  { id: 'p14', date: '2027-05-18', net: 'YouTube (communauté)', q: 'Vous regardez les vidéos jusqu’au bout ?', opts: ['Toujours', 'Souvent', 'Rarement'], why: 'Vérifier la durée idéale des enquêtes.' },
  { id: 'p15', date: '2027-06-01', net: 'Story Instagram', q: 'Vous voulez une formation ArchiCAD ?', opts: ['Oui', 'Plutôt une formation IA', 'Non'], why: 'Tester l’intérêt avant de lancer l’offre.' },
  { id: 'p16', date: '2027-06-22', net: 'Tous les réseaux', q: 'Quel format garder au second semestre ?', opts: ['Carrousels', 'Reels / Shorts', 'Vidéos longues'], why: 'Bilan du semestre, décidé avec le public.' },
];

module.exports = { youtube, carrousels, reels, polls };
