// Offline support for the Official Expenses app. The page comes from the network when possible, else from the saved copy.
// Caches are shared by the whole site, so only ever touch CACHE.
const CACHE = 'expense-app';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const HOME = new URL('./', self.location).href;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function page() {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(HOME);
  const net = fetch(HOME, { cache: 'no-cache' }).then(async r => {
    if (!r.ok) throw new Error(r.status);
    await cache.put(HOME, r.clone());
    return r;
  });
  if (!saved) return net;
  // Slow connection: show the saved copy after 3 seconds
  const slow = new Promise(ok => setTimeout(() => ok(saved.clone()), 3000));
  return Promise.race([net.catch(() => saved.clone()), slow]);
}
async function asset(req) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req);
  if (saved) return saved;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') await cache.put(req, r.clone());
  return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate' || u.origin + u.pathname === HOME) e.respondWith(page());
  else if (u.href.startsWith(HOME) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(asset(e.request));
});
