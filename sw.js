// Clean-up: a service worker from another website was here for a short time on 25 December 2026.
// This one removes its saved copies and then itself, in every browser that visited in that time.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('amc8-') === 0; }).map(function (n) { return caches.delete(n); })); })
    .then(function () { return self.registration.unregister(); }));
});
