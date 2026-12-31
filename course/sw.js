// 새 버전을 먼저 받고, 인터넷이 없을 때만 저장해 둔 것을 쓴다
self.addEventListener('install',e=>e.waitUntil(caches.open('tong').then(c=>c.addAll(['./','data.js','lessons.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&!/version/.test(e.request.url)){const c=r.clone();e.waitUntil(caches.open('tong').then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
