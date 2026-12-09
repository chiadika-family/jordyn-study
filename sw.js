// Minimal pass-through service worker for Jordyn's Study App (/jordyn-study/).
// It never caches anything: every request (index.html, JS bundles, Firebase / cloud sync,
// ?family= and ?view=parent URLs) goes straight to the network, so nothing is served stale.
// Saved progress in localStorage / IndexedDB is not touched.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Network-only pass-through.
  event.respondWith(fetch(event.request));
});
