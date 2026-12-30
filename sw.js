// Çevrimdışı çalışma: sayfalar önce ağdan, sürüm adlı büyük dosyalar önbellekten
const S = 'kd12', C = 'kutsal-diyar-' + S + 'b', F = ['./', 'index.html', 'oyun.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'Baloo2.ttf', S + '.js', S + '.wasm', S + '.pck', S + '.audio.worklet.js', S + '.audio.position.worklet.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kutsal-diyar-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return; const eski = () => caches.match(q, { ignoreSearch: true });
  if (q.mode === 'navigate') e.respondWith(fetch(q).catch(eski)); else e.respondWith(eski().then(r => r || fetch(q))); });
