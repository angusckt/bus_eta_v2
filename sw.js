self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  if (url.includes('etabus.gov.hk') || url.includes('rt.data.gov.hk')) {
    return;
  }
  event.respondWith(fetch(event.request));
});
