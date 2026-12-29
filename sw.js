// Salva l'app nel telefono: rete se c'è, copia salvata se manca
const C='codice-v1';
const BASE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.cache==='reload')return; // il tasto Aggiorna va sempre in rete
  // i file dell'app vengono sempre ricontrollati, così le modifiche arrivano subito
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(e.request,own?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
