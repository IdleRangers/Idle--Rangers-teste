/* Idle Rangers: guarda as imagens do jogo no aparelho. Os nomes das imagens mudam quando a
   imagem muda, então uma imagem guardada nunca fica velha. O resto (index.html) vem da internet. */
const C='ir-img-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!/\/img\/[0-9a-f]{16}\.(webp|png|jpg|gif)$/.test(u.pathname))return;
 e.respondWith(caches.open(C).then(c=>c.match(u.pathname).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(u.pathname,n.clone());return n}))))});
