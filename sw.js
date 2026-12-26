// Saha Denetimi – çevrimdışı önbellek. Sayfa ağ varsa güncellenir, yoksa önbellekten açılır.
const SURUM = 'saha-63';
const DOSYALAR = ['./', './index.html', './manifest.webmanifest', './ikon-192.png', './ikon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(y => { if (y && y.ok) { const k = y.clone(); caches.open(SURUM).then(c => c.put(e.request, k)); } return y; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(y => y || caches.match('./index.html'))));
});
