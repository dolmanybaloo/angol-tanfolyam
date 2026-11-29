/* Offline működés: az első megnyitás után a program internet nélkül is betölt.
   Stratégia: azonnal a tárolt változatot adja, a háttérben pedig frissít, ha van internet
   (így a tananyag frissítései a következő megnyitáskor megjelennek). */
const CACHE = 'angol-v2';
const FILES = [
  './', './index.html', './style.css', './app.js', './manifest.webmanifest',
  './tananyag/leckek-1.js', './tananyag/leckek-2.js', './tananyag/leckek-3.js', './tananyag/modszer.js',
  './ikon/ikon-180.png', './ikon/ikon-192.png', './ikon/ikon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const cached = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (cached) { e.waitUntil(net); return cached; }
    const r = await net;
    return r || (e.request.mode === 'navigate' ? c.match('./index.html') : Response.error());
  }));
});
