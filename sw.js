// Jordyn's Study App moved to https://chiadika-kids-study-1a01dc.web.app/ (Dec 15, 2026).
// This replaces the old /jordyn-study/ service worker: it clears the old app caches, unregisters itself,
// and reloads open windows so they get the redirect page. It never touches localStorage (saved progress stays put).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("jordyn-study-")).map((k) => caches.delete(k)));
    await self.registration.unregister();
    // No forced reload: the redirect page handles every navigation itself (network-first), and a reload would drop the #hash.
  })());
});
