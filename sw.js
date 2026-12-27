// Guarda la app en el celular para abrirla sin señal. Con señal, busca siempre la última versión.
const V='vanta-44a997dacc',F='vanta-letra',A=['./','manifest.webmanifest','videos.js','icono-192.png','icono-iphone.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('vanta-')&&k!==V&&k!==F).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate'&&u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(V),g=await c.match('./');const red=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
  if(!g)return red;red.catch(()=>{});return Promise.race([red.then(r=>r.ok?r:g).catch(()=>g),new Promise(s=>setTimeout(()=>s(g),3500))])})());return}
 if(u.origin===location.origin){e.respondWith(caches.match(q).then(r=>r||fetch(q)));return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(F).then(async c=>{const g=await c.match(q);if(g)return g;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q,r.clone());return r}))});
