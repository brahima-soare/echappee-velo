// Réseau d'abord, copie locale si la tablette est hors ligne
const C='echappee-6',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','img/alpes.webp','img/automne.webp','img/chalet.webp','img/cypres.webp','img/eau.webp','img/garrigue.webp','img/herbe.webp','img/lavande.webp','img/mas.webp','img/meleze.webp','img/melezeor.webp','img/melezeroux.webp','img/mer.webp','img/olivier.webp','img/pinparasol.webp','img/prairieseche.webp','img/provence.webp','img/rocher.webp','img/route.webp','img/sapin1.webp','img/sapin2.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
