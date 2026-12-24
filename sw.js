const CACHE = 'diario-v2';
const FICHEIROS = ['./', 'index.html', 'manifest.json', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request, { ignoreSearch:true }).then(r => r || fetch(e.request))));
