/* SIF Radar service worker. Public data only. Works from /sifradar/ today and from the domain root later (everything is relative to its own scope).
   - pages (navigations): network first, saved copy if offline or slow
   - data/*.json: network first (always fresh when online), saved copy after 4 seconds or offline
   - images and icons: saved copy first, refreshed in the background
   Bump VERSION to clear old saved files. */
var VERSION = 'sifradar-v1', SCOPE = self.registration.scope;
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll([SCOPE + 'home/', SCOPE + 'icons/icon-192.png']).catch(function () {}); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function put(req, res) { if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); } return res; }
function networkFirst(req, ms, fallbackUrl) {
  return new Promise(function (resolve) {
    var done = false;
    function fromCache() { return caches.match(req).then(function (m) { return m || (fallbackUrl ? caches.match(fallbackUrl) : null); }); }
    var t = setTimeout(function () { fromCache().then(function (m) { if (m && !done) { done = true; resolve(m); } }); }, ms);
    fetch(req).then(function (res) { clearTimeout(t); if (done) { put(req, res); return; } done = true; resolve(put(req, res)); })
      .catch(function () { clearTimeout(t); if (done) return; fromCache().then(function (m) { done = true; if (m) resolve(m); else resolve(Response.error()); }); });
  });
}
function staleWhileRevalidate(req) {
  return caches.match(req).then(function (m) {
    var net = fetch(req).then(function (res) { return put(req, res); }).catch(function () { return m; });
    return m || net;
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin || u.href.indexOf(SCOPE) !== 0) return;
  var p = u.pathname;
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, 3500, SCOPE + 'home/')); return; }
  if (/\/data\/[^/]+\.json$/.test(p)) { e.respondWith(networkFirst(req, 4000)); return; }
  if (/\/(img|icons)\//.test(p) || /\.(webp|png|svg|webmanifest)$/.test(p)) { e.respondWith(staleWhileRevalidate(req)); return; }
});
