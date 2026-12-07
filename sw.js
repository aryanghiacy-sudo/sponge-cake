// Offline cache for the Sponge Cake app. Bump VERSION after changing any file.
const VERSION = 'sponge-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'peaks.jpg', 'yolks.jpg',
  'icon-180.png', 'icon-192.png', 'icon-512.png',
  'fraunces-700.woff2', 'figtree-400.woff2', 'figtree-600.woff2', 'figtree-700.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match('index.html'))));
});
