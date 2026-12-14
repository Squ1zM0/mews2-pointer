// Shell cache only. Never cache /api (key-bearing) or model traffic.
const CACHE="vnvnemix-device-v1";
const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.pathname.includes("/api/"))return; // network only
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok&&u.origin===location.origin){const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));}
    return r;
  }).catch(()=>caches.match("index.html"))));
});
