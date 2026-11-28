const CACHE_NAME = 'het-patel-edu-v2';
const urlsToCache = [
  './',
  './index.html',
  './papers.html',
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
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      })
    ))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
