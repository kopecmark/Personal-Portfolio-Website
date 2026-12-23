// Removes the service worker the old Gatsby site (gatsby-plugin-offline) installed
// in returning visitors' browsers, so they stop seeing the cached old site.
// Browsers fetch this file when checking the old worker for updates. Keep it.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach((client) => client.navigate(client.url));
  })());
});
