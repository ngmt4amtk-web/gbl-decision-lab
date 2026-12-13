const prefix='decision-practice-',cacheName=prefix+'20261213.1';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=='GET')return;
 if(url.origin===self.location.origin&&req.mode==='navigate'){
  event.respondWith((async()=>{let c=await caches.open(cacheName);try{const x=await fetch(req);if(x.ok)await c.put('./',x.clone());return x}catch{return await c.match('./')||Response.error()}})());return
 }
 if(req.destination==='image'||url.href.endsWith('manifest.webmanifest')){
  event.respondWith((async()=>{const c=await caches.open(cacheName),old=await c.match(req);if(old)return old;
  let r=await fetch(req);if(r.ok&&r.type!=='opaque')try{await c.put(req,r.clone())}catch{}return r})())
 }
});
