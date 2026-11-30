// Offline support: cache the app and photos, refresh in the background.
const CACHE = 'trip-v3';
const FILES = [
  './', 'index.html', 'data.js', 'firebase-config.js', 'manifest.webmanifest',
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
  const url = new URL(e.request.url);
  const ours = url.origin === location.origin;
  const lib = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'));
  if (!ours && !lib) return; // let live sync traffic go straight to the network
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => {
      if (r.ok && (ours || lib)) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
