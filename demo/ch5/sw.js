const ASSETS = [
    './',
    './index.html',
    './main.js'
];

const CACHE = 'my-cache-v1'

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)))
})

self.addEventListener('fetch', (event) => {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)))
});

self.addEventListener('message', async (event) => {
    const clients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true
    });

    for (const c of clients) {
        c.postMessage(event.data)
    }
})