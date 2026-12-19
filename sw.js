/* SIF Radar service worker. Public data only. Works from /sifradar/ today and from the domain root later (everything is relative to its own scope).
   - pages (navigations): network first, saved copy if offline or slow
   - data/*.json: network first (always fresh when online), saved copy after 4 seconds or offline
   - assets/app.<hash>.js and .css: saved copy first (the file name changes whenever the content changes)
   - images and icons: saved copy first, refreshed in the background
   Bump VERSION to clear old saved files. */
var VERSION = 'sifradar-v6', SCOPE = self.registration.scope;
self.addEventListener('install', function (e) {
  self.skipWaiting();
  var urls = ['home/', 'icons/icon-192.png', 'data/data.json', 'data/slow.json', 'data/news.json', 'data/parameters.json'];
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(urls.map(function (u) { return c.add(SCOPE + u).catch(function () {}); }));
  }));
});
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
/* data/*.json: answer from the saved copy straight away (a repeat visitor on a weak network sees data in milliseconds), fetch the new copy in the background, save it, and tell open pages if it changed so they can refresh themselves. With no saved copy (first visit) it simply waits for the network. */
/* the build time inside the file changes on every build; it is not a real change, so it is ignored when deciding whether to tell the page */
function strip(x) { return x == null ? x : x.replace(/"builtAt"\s*:\s*"[^"]*"/g, ''); }
function dataFast(req, e) {
  return caches.match(req).then(function (old) {
    var oldCopy = old ? old.clone() : null;
    var net = fetch(req.url, { cache: 'no-cache' }).then(function (res) {
      if (!res || !res.ok) return res;
      var copy = res.clone();
      var done = Promise.all([oldCopy ? oldCopy.text() : Promise.resolve(null), copy.clone().text()]).then(function (t) {
        return caches.open(VERSION).then(function (c) { return c.put(req, copy); }).then(function () {
          if (old && strip(t[0]) !== strip(t[1])) return self.clients.matchAll({ type: 'window' }).then(function (cl) { cl.forEach(function (w) { w.postMessage({ type: 'sif-data-fresh', url: req.url }); }); });
        });
      }).catch(function () {});
      e.waitUntil(done);
      return res;
    });
    if (old) { e.waitUntil(net.catch(function () {})); return old; }
    return net.catch(function () { return Response.error(); });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin || u.href.indexOf(SCOPE) !== 0) return;
  var p = u.pathname;
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, 2500, SCOPE + 'home/')); return; }
  if (/\/data\/[^/]+\.json$/.test(p)) { e.respondWith(dataFast(req, e)); return; }
  if (/\/assets\/app\.[0-9a-f]+\.(js|css)$/.test(p)) { e.respondWith(caches.match(req).then(function (m) { return m || fetch(req).then(function (res) { return put(req, res); }); })); return; }
  if (/\/(img|icons)\//.test(p) || /\.(webp|png|svg|webmanifest)$/.test(p)) { e.respondWith(staleWhileRevalidate(req)); return; }
});
