/* Service worker – Chaponost Basket Stats
   Met l'app en cache pour qu'elle s'ouvre sans réseau (salle de sport).
   Les fichiers sont servis depuis le cache puis rafraîchis en arrière-plan :
   une mise à jour en ligne est donc prise en compte au 2e lancement.
   Changer VERSION force le rechargement complet de tous les fichiers. */
var VERSION = 'v2';
var CACHE = 'chaponost-stats-' + VERSION;
var FILES = ['./'].concat([
  "assets/logo.jpg",
  "css/style.css",
  "fonts/barlow-condensed-latin-500-normal.woff2",
  "fonts/barlow-condensed-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/barlow-condensed-latin-800-normal.woff2",
  "fonts/teko-latin-500-normal.woff2",
  "fonts/teko-latin-600-normal.woff2",
  "fonts/teko-latin-700-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "js/app.js",
  "js/pwa.js",
  "manifest.webmanifest",
  "vendor/jspdf.plugin.autotable.min.js",
  "vendor/jspdf.umd.min.js"
]);

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('chaponost-stats-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req.url, { cache: 'no-cache' }).then(function (res) {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(function () { return null; });
      if (hit) { e.waitUntil(net); return hit; }
      return net.then(function (res) {
        if (res) return res;
        if (req.mode === 'navigate') return cache.match('index.html');
        return new Response('Hors ligne', { status: 503, statusText: 'Offline' });
      });
    });
  }));
});
