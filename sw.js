const CACHE = 'costa-rica-v1';
const ASSETS = [
  '/costa-rica-2026/',
  '/costa-rica-2026/index.html',
  '/costa-rica-2026/manifest.json',
  '/costa-rica-2026/icon-192.png',
  '/costa-rica-2026/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
