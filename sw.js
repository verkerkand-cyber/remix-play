/* REMIX-PLAY-1 wrapper cache (each game's own app page). The games themselves are cached by /remix-games/next/sw.js */
const C='rplay-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).pathname.indexOf('/remix-play/')!==0) return;
  const key=r.url.split('?')[0]; e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(key,cp)); } return res; }).catch(()=>caches.match(key))); });
