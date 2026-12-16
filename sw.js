/* Service worker: guarda o app para funcionar offline. Mude VERSION ao publicar uma atualização. */
const VERSION = 'deutsch-v1.2.5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/data-verbs.js', 'js/data-nouns.js', 'js/data-grammar.js', 'js/conj.js', 'js/decl.js', 'js/wiki.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Wiktionary e áudios vão direto à rede
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => hit || caches.match('index.html'));
      return hit || net;
    })
  );
});
