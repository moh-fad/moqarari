const V = 'miqrari-v10';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'qr.js', 'i18n.js', 'data/quran.js', 'manifest.webmanifest', 'icon.svg', 'fonts/amiri-quran-arabic-400-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // الشبكة أولاً عشان التحديثات توصل، والكاش إذا ما فيه نت
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
