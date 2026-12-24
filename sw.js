// Service worker: network first, cache fallback, so practice keeps working offline.
const CACHE = 'amc8-v6.6b';
const SHELL = ['./', './index.html', './app.js', './contests.js', './front.js', './front.css', './julia-small.jpg', './katex.css', './katex.js', './math.js', './writer.js', './scratch.js', './flow.js', './flow.css', './classroom.js', './calendar.js', './request.js', './account.js', './board.js', './board-pdf.js', './classroom.css', './problems.js', './adaptive.js', './config.js', './teacher.jpg', './manifest.webmanifest', './subarna-ghosh-cv.pdf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.endsWith('julia-16k.jpg')) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
