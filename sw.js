/* SIF Radar service worker. Public data only. Works from /sifradar/ today and from the domain root later (everything is relative to its own scope).
   - pages (navigations): network first, saved copy if offline or slow
   - data/*.json: network first (always fresh when online), saved copy after 4 seconds or offline
   - assets/app.<hash>.js and .css: saved copy first (the file name changes whenever the content changes)
   - images and icons: saved copy first, refreshed in the background
   Bump VERSION to clear old saved files. */
var VERSION = 'sifradar-v7', PREFS = 'sif-alerts', SCOPE = self.registration.scope;
self.addEventListener('install', function (e) {
  self.skipWaiting();
  var urls = ['home/', 'icons/icon-192.png', 'data/data.json', 'data/slow.json', 'data/news.json', 'data/parameters.json'];
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(urls.map(function (u) { return c.add(SCOPE + u).catch(function () {}); }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION && k !== PREFS; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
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
/* Phone alerts (only for people who switch them on). The wake-up message is empty: this file reads the public change list, picks what concerns the funds saved on this phone, and shows one message. */
function prefs() { return caches.open(PREFS).then(function (c) { return c.match(SCOPE + '__alerts'); }).then(function (r) { return r ? r.json() : {}; }).catch(function () { return {}; }); }
function savePrefs(p) { return caches.open(PREFS).then(function (c) { return c.put(SCOPE + '__alerts', new Response(JSON.stringify(p))); }).catch(function () {}); }
function alertText(p, ev) {
  var off = p.x || [], KIND = { year: 'rank' }, mine = {}, had = {}, now = Date.now() + 198e5, today = new Date(now).toISOString().slice(0, 10), L = [];
  (p.s || []).forEach(function (x) { mine[x] = 1; }); (p.had || []).forEach(function (x) { had[x] = 1; });
  ev.forEach(function (e) {
    if (had[e.id] || (p.on && e.d < p.on) || now - Date.parse(e.d + 'T00:00:00Z') > 5 * 864e5) return;
    if (e.k === 'new' || e.k === 'nfo') { if (p.g !== 0 && !(e.c && e.c < today)) L.push({ id: e.id, t: e.t, b: '', u: e.u }); return; }
    if (off.indexOf(KIND[e.k] || e.k) >= 0) return;
    var hit = (e.s || []).filter(function (x) { return mine[x]; }); if (!hit.length) return;
    if (e.k === 'rank') L.push({ id: e.id, t: hit.length === 1 && e.n && e.n[hit[0]] ? e.n[hit[0]] : 'New monthly ranks for ' + hit.length + ' saved funds', b: hit.length === 1 ? 'Monthly quartile: ' + e.q[hit[0]][0] + ' to ' + e.q[hit[0]][1] : '', u: e.u });
    else L.push({ id: e.id, t: e.t, b: e.b || '', u: e.u });
  });
  return L;
}
self.addEventListener('push', function (e) {
  e.waitUntil(Promise.all([prefs(), fetch(SCOPE + 'data/alerts.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : { events: [] }; }).catch(function () { return { events: [] }; })]).then(function (a) {
    var p = a[0], L, o = { icon: SCOPE + 'icons/icon-192.png', badge: SCOPE + 'icons/icon-192.png', tag: 'sif-radar', data: { u: '/' } }, t;
    if (p.hello) { p.hello = 0; t = 'Alerts are on'; o.body = 'At most 2 a week from SIF Radar. You can switch them off on the site at any time.'; }
    else {
      L = alertText(p, a[1].events || []);
      if (!L.length) { t = 'SIF Radar'; o.body = 'There is a new update on the site.'; }
      else if (L.length === 1) { t = L[0].t; o.body = L[0].b || 'Tap to see the details.'; o.data.u = L[0].u; }
      else { t = L.length + ' updates from SIF Radar'; o.body = L.slice(0, 3).map(function (x) { return x.t; }).join('\n'); }
      o.actions = [{ action: 'pause', title: 'Pause 7 days' }, { action: 'choose', title: 'Choose alerts' }];   // Android only; an iPhone shows no buttons
      p.had = (p.had || []).concat((L || []).map(function (x) { return x.id; })).slice(-60);
    }
    return Promise.all([self.registration.showNotification(t, o), savePrefs(p)]);
  }));
});
/* "Pause 7 days" on an alert: kept on the phone and told to the sender, so nothing is sent until that day. If the sender cannot be reached, the alerts box opens instead. */
function pause7() {
  var z = new Date(Date.now() + 198e5 + 7 * 864e5).toISOString().slice(0, 10);
  return Promise.all([prefs(), self.registration.pushManager.getSubscription(), fetch(SCOPE + 'feedback-config.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })]).then(function (a) {
    var p = a[0], s = a[1]; if (!s || !/^https:\/\/script\.google\.com\//.test(a[2].url)) throw 0;
    return fetch(a[2].url + '?a=alkey').then(function (r) { return r.json(); }).then(function (k) { if (!(k.v >= 14)) throw 0; return fetch(a[2].url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ sifAlert: 1, a: 'on', u: s.endpoint, s: p.s || [], g: p.g === 0 ? 0 : 1, x: p.x || [], z: z }) }); })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw 0; p.z = z; return savePrefs(p); })
      .then(function () { return self.registration.showNotification('Alerts are paused for 7 days', { body: 'They start again by themselves. You can change this with the bell on the site.', icon: SCOPE + 'icons/icon-192.png', badge: SCOPE + 'icons/icon-192.png', tag: 'sif-radar', silent: true, data: { u: '/' } }); });
  }).catch(function () { return self.clients.openWindow(SCOPE + '?alerts=1'); });
}
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  if (e.action === 'pause') { e.waitUntil(pause7()); return; }
  var u = e.action === 'choose' ? SCOPE + '?alerts=1' : new URL(((e.notification.data || {}).u || '/').replace(/^\//, ''), SCOPE).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cl) {
    for (var i = 0; i < cl.length; i++) if (cl[i].navigate && cl[i].focus) return cl[i].navigate(u).then(function (w) { return (w || cl[i]).focus(); }).catch(function () { return self.clients.openWindow(u); });
    return self.clients.openWindow(u);
  }));
});
