const C='casa-v12',A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icone-r-192.png','./icone-r-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('casa-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const leitor=u.host==='cdn.jsdelivr.net';if(u.origin!==location.origin&&!leitor)return;
 const guarda=res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};
 e.respondWith(leitor?caches.match(r).then(h=>h||fetch(r).then(guarda)):fetch(r,{cache:'no-cache'}).then(guarda).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))))});
