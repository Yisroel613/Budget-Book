// Budget Book offline support: keeps a copy of the app on the device so it opens without internet.
// It only stores the app's own files. Your budget data is never sent anywhere.
const CACHE='budget-book-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(req,{ignoreSearch:true});
    const net=fetch(req).then(r=>{if(r&&r.ok&&(new URL(req.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(req.url)))c.put(req,r.clone());return r}).catch(()=>hit);
    return hit||net}))});
