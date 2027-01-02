const C='jedlo-v7';
const FILES=['./','index.html','potraviny.js','figtree.woff2','figtree-ext.woff2','zxing.min.js','manifest.webmanifest','fitness-192.png','fitness-512.png','fitness-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// Maz len vlastne stare cache, treningova appka ma na tej istej adrese svoju.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('jedlo-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request).then(m=>m||c.match('index.html')))));
});
