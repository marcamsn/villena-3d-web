// Guarda la página y el juego en el aparato: la segunda vez abre sin volver a bajarlo, y también sin cobertura.
// VERSION la pone scripts/publicar.mjs. Página y juego van siempre en pareja: el juego se pide con su versión, y nunca se mezcla uno nuevo con otro viejo.
const V='628d9b86deae',C='villena-'+V,JUEGO='juego.js?v='+V,ESPERA=4000;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);
 try{const r=await fetch('./',{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes(JUEGO))throw Error('la página servida es de otra versión');await c.put('./',r);
  for(const f of[JUEGO,'app.webmanifest','icono-192.png'])await c.add(f)}catch(x){await caches.delete(C);throw x}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('villena-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;
 // la página: de la red, para tener siempre lo último; si no contesta pronto, la guardada
 if(q.mode=='navigate'){if(u.pathname!=new URL('./',location).pathname)return;
  e.respondWith((async()=>{const g=await caches.match('./',{cacheName:C}),r=fetch(q);if(!g)return r;r.catch(()=>{});return Promise.race([r.then(r=>r.ok?r:g,()=>g),new Promise(s=>setTimeout(s,ESPERA,g))])})());return}
 e.respondWith((async()=>await caches.match(q,{cacheName:C})||fetch(q))())});
