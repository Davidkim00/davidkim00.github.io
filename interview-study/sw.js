const cacheName = 'hardware-study-13332b2f86fc9fbf';
const assets = [
  "./",
  "./index.html",
  "curriculum.js",
  "figures.js",
  "mechanics.js",
  "theory.js",
  "typeset.js",
  "temml.min.js",
  "Temml-Local.css",
  "Temml.woff2",
  "temml-LICENSE.txt",
  "../bb8-assembly.jpg",
  "../bb8-internals.jpg",
  "../champs-hero.avif",
  "../champs-new.png",
  "../stirling-new.jpg"
];
const urls = new Set(assets.map(asset => new URL(asset, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('hardware-study-') && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !urls.has(event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(event.request)) || fetch(event.request)));
});
