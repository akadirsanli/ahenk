// İnternet varsa hep güncel sürüm, yoksa son açılan sürüm
const C='ahenk';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','ikon-192.png','ikon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 // ayırma modeli büyük: bir kez iner, sonra cihazdan açılır
 if(new URL(e.request.url).pathname.includes('/ayir/')){e.respondWith(caches.open(C+'-model').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(e.request,r.clone()));return r}))));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
