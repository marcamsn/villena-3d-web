// Guarda la página y el juego en el aparato: la segunda vez abre sin volver a bajarlo, y también sin cobertura.
// VERSION la pone scripts/publicar.mjs. Página y juego van siempre en pareja: el juego se pide con su versión, y nunca se mezcla uno nuevo con otro viejo.
const V='4cd917ae3fc8',C='villena-'+V,JUEGO='juego.js?v='+V,ESPERA=4000;
// Zonas lejanas de esta versión (las pone publicar.mjs). Van en su propia caja, que pasa de una versión a otra: se guarda la que se visita, y como el nombre lleva su huella,
// una que no cambia no se baja otra vez y una vieja no puede servirse a un juego nuevo
const ZONAS=["virtudes.1f031cf5fada.js","cv812_1.efbc3cdc550b.js","cv812_2.b2e363ea9909.js","cv812_3.4bf9a1649191.js","cv812_4.c7949bb2bf44.js"],CZ='zonas-villena',zona=u=>/\/zonas\/([\w.-]+\.js)$/.exec(u.pathname)?.[1];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);
 try{const r=await fetch('./',{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes(JUEGO))throw Error('la página servida es de otra versión');await c.put('./',r);
  for(const f of[JUEGO,'app.webmanifest','icono-192.png'])await c.add(f)}catch(x){await caches.delete(C);throw x}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('villena-')&&k!=C)await caches.delete(k);{const c=await caches.open(CZ);for(const q of await c.keys())if(!ZONAS.includes(zona(new URL(q.url))))await c.delete(q)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;
 // la página: de la red, para tener siempre lo último; si no contesta pronto, la guardada
 if(q.mode=='navigate'){if(u.pathname!=new URL('./',location).pathname)return;
  e.respondWith((async()=>{const g=await caches.match('./',{cacheName:C}),r=fetch(q);if(!g)return r;r.catch(()=>{});return Promise.race([r.then(r=>r.ok?r:g,()=>g),new Promise(s=>setTimeout(s,ESPERA,g))])})());return}
 if(zona(u)){e.respondWith((async()=>{const g=await caches.match(q,{cacheName:CZ});if(g)return g;const r=await fetch(q);if(r.ok&&ZONAS.includes(zona(u))){const k=r.clone();e.waitUntil(caches.open(CZ).then(c=>c.put(q,k)).catch(()=>{}))}return r})());return}
 e.respondWith((async()=>await caches.match(q,{cacheName:C})||fetch(q))())});
