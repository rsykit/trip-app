// Offline support: cache the app and photos, refresh in the background.
const CACHE = 'trip-v2';
const FILES = [
  './', 'index.html', 'data.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/day01.jpg',
  'img/day02.jpg',
  'img/day03.jpg',
  'img/day04.jpg',
  'img/day05.jpg',
  'img/day06.jpg',
  'img/day07.jpg',
  'img/day08.jpg',
  'img/day09.jpg',
  'img/day10.jpg',
  'img/day11.jpg',
  'img/day12.jpg',
  'img/day13.jpg',
  'img/day14.jpg',
  'img/day15.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => {
      const u = new URL(e.request.url);
      if ((r.ok && u.origin === location.origin) || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
