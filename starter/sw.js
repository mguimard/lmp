// TP 5 - PWA : mettre en cache les ressources de l'application.
const CACHE = 'taskflow-v1';
const ASSETS = ['./', './index.html', './styles.css', './dist/app.js'];

self.addEventListener('install', event => {
  // TODO : ouvrir CACHE et ajouter ASSETS.
});

self.addEventListener('fetch', event => {
  // TODO : répondre depuis le cache si la ressource existe,
  // sinon effectuer la requête réseau.
});
