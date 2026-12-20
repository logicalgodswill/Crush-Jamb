const C='sp-v4',F=['./','index.html','app.js','content.js','gen.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const up=r=>fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(x=>x.put(r,k))}return n});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
e.respondWith(r.url.includes('updates.json')?up(r).catch(()=>caches.match(r)):caches.match(r).then(h=>{const f=up(r).catch(()=>h);return h||f}))});
