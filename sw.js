/* MultiTalking – service worker (cache-first app shell) */
const CACHE = 'mulititalking-v49';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-180.png',
  './dragon/d0.jpg',
  './dragon/d1.jpg',
  './dragon/d2.jpg',
  './dragon/d3.jpg',
  './dragon/d4.jpg',
  './dragon/d5.jpg',
  './dragon/d6.jpg',
  './dragon/d7.jpg',
  './items/hat_cylindry.png',
  './items/hat_kask.png',
  './items/hat_korona.png',
  './items/hat_sombrero.png',
  './items/hat_diadem.png',
  './items/hat_sombrero2.png',
  './items/mask_okulary.png',
  './items/mask_wenecka.png',
  './items/mask_wampir.png',
  './items/mask_robot.png',
  './items/mask_ninja.png',
  './items/top_szalik.png',
  './items/top_kamizelka.png',
  './items/top_fartuch.png',
  './items/top_peleryna.png',
  './items/top_sweter.png',
  './items/top_kimono.png'
];

self.addEventListener('install', (event) => {
  /* v46: instalacja NIGDY nie może się wywalać. Wcześniejsze addAll (~30 plików)
     przy jednym padającym żądaniu odrzucało całą instalację → nowy SW nigdy nie
     aktywował się i stary cache serwował stary index w nieskończoność.
     skipWaiting od razu; assety dogrywane w tle (i tak trafiają do cache przy fetchu). */
  event.waitUntil(self.skipWaiting());
  caches.open(CACHE)
    .then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a).catch(() => {}))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // build.txt: zawsze z sieci (auto-weryfikacja wersji w index.html)
  if (url.pathname.endsWith('build.txt')) {
    event.respondWith(fetch(req));
    return;
  }

  // Nawigacja: sieć najpierw, cache jako zapas (działa offline po pierwszej wizycie)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  // Zasoby: cache najpierw, potem sieć (i zapis do cache)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
