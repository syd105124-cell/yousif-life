const V='sudanex-v5';const CORE=['os.html','offline.html','manifest.json','icon.svg','a1.js','a2.js','a3.js','a4.js','a5.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>0)))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(l=>l.forEach(c=>{try{c.navigate(c.url)}catch(e){}})))});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin!==location.origin)return; // Supabase, fonts, etc. always go straight to the network
if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store'}).then(x=>{const k=x.clone();{if(u.pathname.endsWith('/os.html'))caches.open(V).then(c=>c.put('os.html',k))};return x}).catch(()=>caches.match('os.html').then(x=>x||caches.match('offline.html'))));return}
e.respondWith(caches.match(r).then(h=>{const n=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)caches.open(V).then(c=>c.put(r,x.clone()));return x}).catch(()=>h);return h||n}))});
