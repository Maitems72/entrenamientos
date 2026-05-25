const CACHE = 'entreno-v1';
const ARCHIVOS = ['./index.html', './manifest.json', './icon.svg'];

// Al instalar, guarda los archivos en caché
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(c => c.addAll(ARCHIVOS))
    );
    self.skipWaiting();
});

// Al activar, borra cachés antiguas
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// Al pedir un archivo: primero busca en caché, luego en red
self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(cached => cached || fetch(e.request))
    );
});
