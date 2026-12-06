/* Données de l'application calendrier : posts, reels à tourner, statistiques de départ,
   enseignements tirés des captures d'écran du 6 décembre 2026, sondages proposés. */
const fs = require('fs'), path = require('path');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '../2027-janvier-fevrier/calendrier.json')));

/* Horaires recalés sur les meilleurs moments relevés par Instagram :
   lundi 18 h–21 h, vendredi 15 h–18 h, samedi 21 h–minuit. */
const HEURE = { 1: '18:30', 3: '18:30', 5: '16:00' };
const day = d => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j).getDay(); };

const MARS = JSON.parse(fs.readFileSync(path.join(__dirname, '../2027-mars/calendrier.json')));
const posts = M.concat(MARS).map(p => ({
  id: p.slug, date: p.date, time: HEURE[day(p.date)] || '18:30', timeLi: '08:30',
  cat: p.cat, format: 'Carrousel', title: p.title, status: 'Prêt',
  nets: ['instagram', 'facebook', 'linkedin', 'tiktok'],
  dir: `${p.date}-${p.slug}`, files: p.files, ig: p.ig, li: p.li, notes: ''
}));

const REELS = [
  ['2027-01-09', 'reel-claustra', 'Ce mur troué refroidit la maison', 'Face caméra devant le claustra de la Maison Lawson. Accroche : « Ce mur plein de trous fait baisser la température. » Montrer la lumière qui bouge au sol.'],
  ['2027-01-16', 'reel-terre', 'Un mur en terre contre la clim', 'Accroche chiffrée : « Ce mur ne consomme rien et garde la maison fraîche jusqu’au soir. » Plan serré sur le pisé de la Villa L, puis schéma jour / nuit.'],
  ['2027-01-23', 'reel-koutammakou', 'Le patrimoine mondial que le Togo oublie', 'Format enquête (celui qui marche le mieux) : « Le Togo a un site classé UNESCO. Presque personne ne le connaît. » Images du Koutammakou, takienta.'],
  ['2027-01-30', 'reel-voute', 'Un toit sans bois, sans tôle, sans coffrage', 'Accroche : « On peut couvrir une maison avec uniquement de la terre. » Animation des rangées inclinées.'],
  ['2027-02-06', 'reel-debord', 'Le toit qui remplace la clim', 'Comparer deux façades à 14 h : une ombrée par un débord, une exposée. Finir sur le Duplex.'],
  ['2027-02-13', 'reel-ouest', 'Pourquoi ta maison étouffe l’après-midi', 'Accroche : « Si ta chambre est un four à 16 h, regarde où sont tes fenêtres. » Soleil de l’ouest, conseils simples.'],
  ['2027-02-20', 'reel-ventilation', 'Fenêtre ouverte et pourtant pas d’air ?', 'Démonstration avec un ventilateur ou une fumée légère : une seule ouverture vs deux ouvertures opposées.'],
  ['2027-02-27', 'reel-patio', 'Le vide au cœur de la maison africaine', 'De la case à impluvium au patio de la Maison Lawson. Question finale : « Vous voulez un patio chez vous ? »']
];
for (const [date, id, title, notes] of REELS) posts.push({
  id, date, time: '21:00', timeLi: '', cat: 'Reel', format: 'Reel face caméra', title, status: 'À tourner',
  nets: ['instagram', 'facebook', 'tiktok', 'youtube'], dir: '', files: [], ig: '', li: '', notes
});
const S = require('./donnees-suite');
const faits = new Set(MARS.map(p => p.date));
posts.push(...S.youtube, ...S.carrousels.filter(p => !faits.has(p.date)), ...S.reels);
posts.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

/* Chiffres relevés sur les captures du 6 décembre 2026 */
const base = [
  { net: 'instagram', label: 'Instagram', followers: 1100, period: '90 jours', views: 6070, extra: '+21 abonnés nets (+32 / −11) · 76 % des vues viennent de non-abonnés' },
  { net: 'facebook', label: 'Facebook', followers: 542, period: '365 jours', views: 15100, extra: '+258 abonnés nets · 912 visites du profil · 1 300 j’aime · 77 commentaires · 10 partages' },
  { net: 'linkedin', label: 'LinkedIn', followers: 911, period: '365 jours', views: null, extra: '+127 % sur un an · 38 % du secteur architecture · 8 % à Lomé' }
];

const insights = [
  ['La vidéo fait presque toutes les vues', 'Sur Instagram, les reels font 5 100 vues sur 6 070 en 90 jours (84 %). Les publications n’en font que 466. Les carrousels construisent la crédibilité et les enregistrements, mais ce sont les reels qui amènent du monde : d’où un reel face caméra ajouté chaque samedi.'],
  ['Ce que le public aime : l’enquête avec un chiffre choc', 'Les 4 meilleures publications Facebook sont des enquêtes : « Guggenheim 89 M$ contre une école en terre à 30 000 $ » (1 728 vues), le détail caché de l’école Pritzker (447), Kéré « l’anomalie » (445), les bâtons de Djenné (337). La recette : un contraste chiffré, un « pourquoi ? », un visage face caméra.'],
  ['Les pics viennent des sorties groupées, puis tout retombe', 'Le 21–22 octobre (sortie de la vidéo YouTube), Instagram monte à environ 1 700 vues par jour. Entre deux pics, l’activité est presque nulle. La régularité (3 rendez-vous fixes par semaine) est le premier levier.'],
  ['Beaucoup de découverte, peu de conversion', '76 % des vues Instagram viennent de personnes qui ne vous suivent pas, mais seulement +32 abonnés en 90 jours. Chaque post doit dire pourquoi s’abonner : une série, un rendez-vous (« chaque samedi, une enquête »).'],
  ['On regarde, on partage peu', '10 partages et 77 commentaires pour 15 100 vues sur Facebook. Terminez chaque légende par une question ou par « envoyez à quelqu’un qui construit », et lancez les sondages de l’onglet Sondages.'],
  ['LinkedIn parle à vos confrères, pas à vos clients', '38 % de l’audience travaille dans l’architecture, 12 % sont architectes, seulement 8 % à Lomé. LinkedIn sert la réputation, les partenariats et le recrutement ; les clients particuliers sont plutôt sur Instagram, Facebook et TikTok.'],
  ['Les meilleurs horaires', 'Instagram indique lundi 18 h–21 h, vendredi 15 h–18 h et samedi 21 h–minuit. Le calendrier publie donc le lundi et le mercredi à 18 h 30, le vendredi à 16 h, les reels / Shorts le samedi à 21 h, LinkedIn à 8 h 30, et YouTube le mardi (enquête) et le jeudi (ma voix ou visite) à 18 h.'],
  ['Le public', 'Instagram : 81 % d’hommes, 16 % de 18–24 ans. Un public jeune et masculin, sensible au contenu « culture et histoire » autant qu’au conseil pratique.']
];

const polls = [
  { id: 'p1', date: '2027-01-05', net: 'Story Instagram', q: 'Vous préférez quel contenu ?', opts: ['Visite de projet', 'Enquête archi', 'Conseil construction'], why: 'Savoir quel format pousser en priorité.' },
  { id: 'p2', date: '2027-01-07', net: 'LinkedIn (sondage)', q: 'Le principal frein à la construction bioclimatique au Togo ?', opts: ['Le coût', 'Le manque de savoir-faire', 'L’image des matériaux locaux', 'La réglementation'], why: 'Lancer la conversation avec vos confrères et trouver des sujets.' },
  { id: 'p3', date: '2027-01-12', net: 'Story Instagram', q: 'Vous avez un projet de construction ?', opts: ['Oui, cette année', 'Dans 2–3 ans', 'Non, je suis passionné'], why: 'Mesurer combien d’abonnés sont de futurs clients.' },
  { id: 'p4', date: '2027-01-19', net: 'Facebook + story', q: 'Quel sujet pour la prochaine enquête ?', opts: ['Francis Kéré', 'Koutammakou', 'Lomé moderne', 'Djenné'], why: 'Le public choisit, il revient voir le résultat.' },
  { id: 'p5', date: '2027-01-26', net: 'YouTube (communauté)', q: 'Quelle durée de vidéo préférez-vous ?', opts: ['5 minutes', '10–15 minutes', 'Plus de 20 minutes'], why: 'Caler le format des vidéos longues.' },
  { id: 'p6', date: '2027-02-09', net: 'Story Instagram', q: 'Terre crue ou béton pour votre maison ?', opts: ['Terre crue', 'Béton', 'Un mélange des deux'], why: 'Comprendre les a priori sur les matériaux.' },
  { id: 'p7', date: '2027-02-16', net: 'Story Instagram', q: 'Vous vivez où ?', opts: ['Lomé', 'Ailleurs au Togo', 'Diaspora'], why: 'Savoir s’il faut plus de contenu diaspora.' },
  { id: 'p8', date: '2027-02-23', net: 'LinkedIn (sondage)', q: 'Rendu 3D ou illustration pour présenter un projet ?', opts: ['Rendu 3D', 'Illustration', 'Les deux'], why: 'Relié au post « Deux regards ».' }
];

polls.push(...S.polls);
module.exports = { posts, base, insights, polls };
