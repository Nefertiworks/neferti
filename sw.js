// The saved copy opens at once; a newer one is fetched behind it for the next time.
const C='neferti-icon';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.mode!=='navigate'||u.origin!==location.origin)return;
  const fresh=fetch('./',{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put('./',r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));e.respondWith(u.searchParams.has('app')?caches.match('./').then(r=>r||fresh):fresh.catch(()=>caches.match('./')))});
