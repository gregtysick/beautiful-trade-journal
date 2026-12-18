// Beautiful Trade Journal — install-target service worker.
//
// Deliberately pass-through: every request goes to the network unchanged.
// No content is cached, so this worker can never serve stale journal data
// after an image swap or while offline. It exists so browsers can offer a
// clean app install, and as a safe hook for future offline work.
const SW_VERSION = "btj-install-passthrough-1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
