// Guarda la página y el juego en el aparato: la segunda vez abre sin volver a bajarlo, y también sin cobertura.
// VERSION la pone scripts/publicar.mjs. Página y juego van siempre en pareja: el juego se pide con su versión, y nunca se mezcla uno nuevo con otro viejo.
const V='02c5e2271450',C='villena-'+V,JUEGO='juego.js?v='+V,ESPERA=4000;
// Zonas lejanas de esta versión (las pone publicar.mjs). Van en su propia caja, que pasa de una versión a otra: se guarda la que se visita, y como el nombre lleva su huella,
// una que no cambia no se baja otra vez y una vieja no puede servirse a un juego nuevo
const ZONAS=["campo_1.3a5aea022c65.js","campo_2.aafd54783890.js","campo_3.846722ac6138.js","campo_4.ed17e4598aee.js","campo_5.64532258fb49.js","campo_6.dc4e006c9cb5.js","campo_7.b87d40d1e862.js","campo_8.8c10cf9c145e.js","campo_9.7d0053c347a2.js","campo_10.0ae41eec7728.js","campo_11.06e7c1e6d014.js","campo_12.9f767ac0b259.js","campo_13.87d436455aa4.js","campo_14.b399330a89da.js","campo_15.bb60afe87f52.js","campo_16.38f48f40370f.js","virtudes.6d5958303f91.js","cv812_1.3e0575af9392.js","cv812_2.e388769e7a2d.js","cv812_3.0531e05ee1a6.js","cv812_4.9d38f9710f67.js","a31_1.b2bed3652161.js","a31_2.6fc7a56a97c1.js","a31_3.a2ac50bd940d.js","a31_4.030920614f66.js","a31_5.d17f7fdcd221.js","a31_6.50c75470e3ee.js","a31_7.954627b33ba7.js","a31_8.4638be38a251.js","a31_9.153f95f092fa.js","a31_10.7d9141c5d5d2.js","a31_11.c612efb08235.js","a31_12.de596d90dce9.js","a31_13.4a7696eafdd6.js","a31_14.20bcd5e7fee3.js","fondo.bb25847083d2.js","laencina.464a4cc22506.js"],CZ='zonas-villena',zona=u=>/\/zonas\/([\w.-]+\.js)$/.exec(u.pathname)?.[1];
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
