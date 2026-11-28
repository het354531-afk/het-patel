const CACHE_NAME = 'het-patel-edu-v1';
const urlsToCache = [
  './',
  './index.html',
  './quiz.html',
  './revision.html',
  './science-lab.html',
  './card-maker.html',
  './game.html',
  './math-racer.html',
  './space-shooter.html',
  './highway-racer.html',
  './icon.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
