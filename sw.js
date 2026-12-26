const CACHE_NAME = 'dragon-pwa-v0.8.9';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './Ton_Minimal_English_Light.woff2',
  './Ton_Minimal_Thai_Light.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        ASSETS.map((asset) =>
          fetch(new Request(asset, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(asset, res) : null))
            .catch(() => null)
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = req.url || '';
  try {
    const pathname = new URL(url).pathname;
    if (pathname === '/live' || pathname.startsWith('/live/')) {
      return;
    }
  } catch {}
  if (
    req.method !== 'GET' ||
    url.includes('googleapis.com') ||
    url.includes('googleusercontent.com') ||
    url.includes('drive.google.com') ||
    url.includes('docs.google.com') ||
    url.includes('workers.dev') ||
    url.includes('fonts.googleapis.com') ||
    url.includes('fonts.gstatic.com')
  ) {
    return;
  }

  const isHtml =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    url.endsWith('/') ||
    url.endsWith('/index.html');

  if (isHtml) {
    const cleanUrl = url.split('#')[0];
    e.respondWith(
      fetch(cleanUrl, { cache: 'no-cache', credentials: 'same-origin' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => {
              c.put('./index.html', copy.clone()).catch(() => {});
              c.put('./', copy).catch(() => {});
            }).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});
