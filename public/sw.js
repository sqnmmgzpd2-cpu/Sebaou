/* Toujours la dernière version quand il y a Internet, sinon la dernière copie gardée sur le PC. */
var C = 'sebaou-1', F = ['/', '/manifest.webmanifest', '/icone-192.png', '/icone-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n !== C; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  var net = fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok) { var k = r.clone(); e.waitUntil(caches.open(C).then(function (c) { return c.put(e.request, k); })); }
    return r;
  });
  var attente = new Promise(function (ok, non) { setTimeout(non, 4000); });
  e.respondWith(Promise.race([net, attente]).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || net; });
  }));
});
