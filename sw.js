const CACHE='velmora-app-v15';
const CORE=['./','./index.html','./styles.css','./world.css','./report.css','./reviews.css','./realism.css','./orbit.css','./orbit.js','./header-360-fix.css','./compatibility.js','./compatibility.css','./auth.css','./app.js','./audio.js','./commerce.js','./invoice-pdf.js','./world.js','./pwa.js','./manifest.webmanifest','./vendor/three.module.js','./vendor/three.core.js','./public/icons/icon-192.png','./public/icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('velmora-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/')||url.pathname.includes('/downloads/'))return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy))}return response}).catch(()=>caches.match('./index.html')));return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>{
  try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone());return response;}
  catch(error){const old=await cache.match(event.request,{ignoreSearch:true});if(old)return old;throw error;}
 }));
});
