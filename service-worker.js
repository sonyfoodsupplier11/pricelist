const CACHE = 'sony-pricelist-v1';
const ASSETS = [
  './pricelist-wa.html',
  './manifest.webmanifest',
  './service-worker.js',
  './sony-food-supplier-logo.jpg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))));
