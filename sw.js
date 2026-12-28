const C='ronda-v4';self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png','sons/1-sirene.mp3','sons/2-bip-bip.mp3','sons/3-apito.mp3','sons/4-grilo.mp3','sons/5-voz-hora-da-ronda.mp3'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
