self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open('bo').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

;(function jcSw(){const had=!!self.registration.active;
 self.addEventListener('install',()=>self.skipWaiting());
 self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();
  for(const n of await caches.keys()){const c=await caches.open(n);
   for(const q of await c.keys())if(q.url.startsWith(self.registration.scope))try{const r=await fetch(q.url,{cache:'reload'});if(r.ok)await c.put(q,r);else if(r.status===404)await c.delete(q)}catch(x){}}
  if(had)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()))})(); /* my04hqqi */
