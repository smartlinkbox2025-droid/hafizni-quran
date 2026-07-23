const CACHE='hafizni-v2-photo-icon';
const APP=["./", "./index.html", "./style.css", "./app.js", "./manifest.webmanifest", "./favicon.ico", "./assets/icons/apple-touch-icon.png", "./assets/icons/icon-72x72.png", "./assets/icons/icon-96x96.png", "./assets/icons/icon-128x128.png", "./assets/icons/icon-144x144.png", "./assets/icons/icon-152x152.png", "./assets/icons/icon-180x180.png", "./assets/icons/icon-192x192.png", "./assets/icons/icon-384x384.png", "./assets/icons/icon-512x512.png", "./assets/icons/maskable-icon-192x192.png", "./assets/icons/maskable-icon-512x512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin===location.origin){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const y=x.clone();caches.open(CACHE).then(c=>c.put(e.request,y));return x})))}
});
