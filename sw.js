const C='scan-v6',F=['./','index.html','jspdf.umd.min.js','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// pages: network first so updates show up at once; everything else: cache first. Offline falls back to the cache.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const page=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
  if(page){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put('index.html',cp))}return n}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok&&u.origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n})))});
