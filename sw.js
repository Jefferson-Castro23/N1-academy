const C='n1-v8',F=['./','index.html','app-v2.js','app-v3.js','app-v4.js','app-v5.js','app-v6.js','app-v7.js','app-v8.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('n1-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Primero internet para recibir cambios; sin conexión, usa la copia guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
