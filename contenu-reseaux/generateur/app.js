/* Génère l'application calendrier : ../app/index.html (données intégrées) */
const fs = require('fs'), path = require('path');
const { posts, base, insights, polls } = require('./donnees-app');
const json = JSON.stringify({ posts, base, insights, polls }).replace(/</g, '\\u003c');
const html = fs.readFileSync(path.join(__dirname, 'app-modele.html'), 'utf8').replace('/*DATA*/', () => json);
fs.writeFileSync(path.join(__dirname, '../app/index.html'), html);
console.log('app/index.html', (html.length / 1024).toFixed(0) + ' Ko', posts.length, 'posts');
