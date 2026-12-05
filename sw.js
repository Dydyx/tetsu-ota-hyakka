/* Service worker — 鉄オタ百科 */
const VERSION = 'v23';
const SHELL = 'tetsu-shell-' + VERSION;
const IMG = 'tetsu-img';
const TILE = 'tetsu-tile';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/util.js', 'js/data/furi.js', 'js/furi.js', 'js/osm.js', 'js/data/meta.js', 'js/data/trains.js', 'js/data/lines.js',
  'js/data/z-jrh.js', 'js/data/z-jre.js', 'js/data/z-jrc.js', 'js/data/z-jrw.js', 'js/data/z-jrs.js', 'js/data/z-jrk.js', 'js/data/z-major.js', 'js/data/z-major2.js', 'js/data/z-metro.js', 'js/data/z-urban.js', 'js/data/z-local-e.js', 'js/data/z-local-w.js', 'js/data/z-tram.js', 'js/data/z-mono.js', 'js/data/z-cable.js', 'js/data/z-fret.js', 'js/data/z-yogo.js', 'js/data/z-ikaros1.js', 'js/data/z-ikaros2.js', 'js/data/z-ikaros3.js', 'js/data/z-ikaros4.js', 'js/data/stations.js',
  'js/data/photo.js', 'js/data/nori.js',
  'js/data/sounds.js', 'js/data/jikoku.js', 'js/data/haisen.js', 'js/data/ekiben.js', 'js/data/media.js', 'js/data/learn.js',
  'js/order.js', 'js/quiz.js', 'js/views.js', 'js/views2.js', 'js/app.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('tetsu-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trim(name, max) {
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}
async function cacheFirst(req, name, max) {
  const c = await caches.open(name), hit = await caches.match(req, { ignoreVary: true }); /* tous les caches, dont le pack hors ligne */
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); if (max) trim(name, max); }
  return res;
}
/* App : réseau d’abord (mises à jour rapides), cache si hors ligne */
async function networkFirst(req) {
  const c = await caches.open(SHELL);
  try { const res = await fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-cache' }); if (res.ok) c.put(req, res.clone()); return res; }
  catch (e) { return (await c.match(req, { ignoreSearch: true })) || (await c.match('index.html')); }
}

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) return e.respondWith(networkFirst(req));
  if (/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|unpkg\.com/.test(u.host)) return e.respondWith(cacheFirst(req, SHELL));
  const wm = u.host === 'upload.wikimedia.org' || u.host === 'thumb.wikimedia.org';
  if (wm && req.destination === '') return; /* téléchargement du pack : géré par la page */
  if (wm) return e.respondWith(cacheFirst(req, IMG, 600));
  if (/cyberjapandata\.gsi\.go\.jp|tile\.openstreetmap\.org|tiles\.openrailwaymap\.org/.test(u.host)) return e.respondWith(cacheFirst(req, TILE, 1500));
  /* API Commons, Overpass : gérés par la page */
});
