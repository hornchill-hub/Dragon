const CACHE_NAME = 'dragon-pwa-v0.9.13';
const ASSETS = [
  './',
  './index.html',
  './live.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './Ton_Minimal_English_Light.woff2',
  './Ton_Minimal_Thai_Light.woff2'
];

// Safari/iOS WebKit rejects navigation responses with res.redirected === true
// (e.g. Cloudflare Static Assets pretty-URL redirect /live.html -> /live).
async function toCleanResponse(res) {
  if (!res || !res.redirected) return res;
  const buf = await res.arrayBuffer();
  return new Response(buf, {
    status: res.status,
    statusText: res.statusText,
    headers: new Headers(res.headers),
  });
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        ASSETS.map((asset) =>
          fetch(new Request(asset, { cache: 'reload' }))
            .then((res) => (res && res.ok ? toCleanResponse(res).then((clean) => cache.put(asset, clean)) : null))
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
  if (
    req.method !== 'GET' ||
    url.includes('googleapis.com') ||
    url.includes('googleusercontent.com') ||
    url.includes('drive.google.com') ||
    url.includes('docs.google.com') ||
    url.includes('hc-live-drive.hornchill.workers.dev') ||
    url.includes('fonts.googleapis.com') ||
    url.includes('fonts.gstatic.com')
  ) {
    return;
  }

  let pathname = '';
  try { pathname = new URL(url).pathname; } catch {}

  const isLiveHtml =
    pathname.endsWith('/live') ||
    pathname.endsWith('/live/') ||
    pathname.endsWith('/live.html');
  const isHtml =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    pathname.endsWith('/') ||
    pathname.endsWith('/index.html') ||
    isLiveHtml;

  if (isHtml) {
    const cleanUrl = url.split('#')[0];
    const cacheKey = isLiveHtml ? './live.html' : './index.html';
    e.respondWith(
      fetch(cleanUrl, { cache: 'no-cache', credentials: 'same-origin' })
        .then(async (res) => {
          const clean = await toCleanResponse(res);
          if (clean && clean.ok) {
            const copy = clean.clone();
            caches.open(CACHE_NAME).then((c) => {
              c.put(cacheKey, copy.clone()).catch(() => {});
              if (!isLiveHtml) c.put('./', copy).catch(() => {});
            }).catch(() => {});
          }
          return clean;
        })
        .catch(() =>
          caches.match(cacheKey)
            .then((cached) => cached || (!isLiveHtml ? caches.match('./') : null))
            .then((cached) => (cached ? toCleanResponse(cached) : Response.error()))
        )
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => toCleanResponse(res)))
  );
});
