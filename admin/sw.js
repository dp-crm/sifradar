/* SIF Radar admin app shell. Only the app's own page and icons are stored; data and visitor numbers are never cached. */
var V="sifadmin-v8",SHELL=["./","manifest.webmanifest","icon-192.png","icon-180.png"],SC=self.registration.scope;
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf("sifadmin-")===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||r.url.indexOf(SC)!==0)return;
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(V).then(function(h){h.put(SC,c)});return x}).catch(function(){return caches.match(SC)}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r)}));
});
