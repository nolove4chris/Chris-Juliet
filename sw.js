self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await caches.delete('cj-love-mobile-v3')
 await self.clients.claim()
})()))
