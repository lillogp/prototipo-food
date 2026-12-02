/* Versione web chiusa: questo service worker toglie se stesso e le copie salvate, così il browser non propone più di installare Frog's come app. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { var k = await caches.keys(); await Promise.all(k.map(function (x) { return caches.delete(x); })); } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
    try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} }); } catch (x) {}
  })());
});
