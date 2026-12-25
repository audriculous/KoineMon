/* keeps the whole game on the device, so it plays with no internet. Written by build-github.py */
const V = 'kgame-9fca0938ea11', FONTS = 'kfonts', FILES = ["icon.png", "manifest.webmanifest", "touch.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', ...FILES].map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kgame-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) return e.respondWith(caches.open(FONTS).then(async c => { const hit = await c.match(r); if (hit) return hit; const x = await fetch(r); if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x }));
  if (u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true }) || fetch(r)));
});
