const V='sudanex-v6';const CORE=['os.html','offline.html','manifest.json','icon.svg','a1.js','a2.js','a3.js','a4.js','a5.js','a6.js'];
const CDN=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>0)).concat(CDN.map(u=>fetch(new Request(u,{mode:'no-cors'})).then(x=>c.put(u,x)).catch(()=>0))))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(l=>l.forEach(c=>{try{c.navigate(c.url)}catch(e){}})))});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin!==location.origin){if(CDN.indexOf(r.url)>-1)e.respondWith(caches.match(r.url).then(h=>h||fetch(r).then(x=>{const k=x.clone();caches.open(V).then(c=>c.put(r.url,k));return x})));return} // CDN script is cached; Supabase API and fonts go straight to the network
if(r.mode==='navigate'){const net=fetch(r.url,{cache:'no-store'}).then(x=>{if(x.ok&&u.pathname.endsWith('/os.html')){const k=x.clone();caches.open(V).then(c=>c.put('os.html',k))};return x});
const wait=new Promise(res=>setTimeout(()=>res(null),3000));
e.respondWith(Promise.race([net.catch(()=>null),wait]).then(x=>x||caches.match('os.html').then(h=>h||net.catch(()=>caches.match('offline.html')))));return}
e.respondWith(caches.match(r).then(h=>{const n=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)caches.open(V).then(c=>c.put(r,x.clone()));return x}).catch(()=>h);return h||n}))});
