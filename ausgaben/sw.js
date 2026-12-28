/* THAILAND AKTUELL — Offline-First Broadsheet Service Worker (100% local, zero third-party requests) */
const CACHE_VERSION = 'thailand-aktuell-pwa-v5';
const STATIC_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/favicon.png',
  '/icon.svg',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/img/logo-emblem.png',
  '/fonts/fonts.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) =>
        Promise.all(
          STATIC_ASSETS.map((url) =>
            cache.add(url).catch(() => {
              // Ignore optional assets not present in current hosting root
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('thailand-aktuell-pwa-') && key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isCacheableSameOriginRequest(request) {
  if (request.method !== 'GET') return false;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;
  // Never cache dynamic API endpoints, Vite dev modules, editable root /img/ uploads, or latest.json
  if (url.pathname.startsWith('/api/')) return false;
  if (
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/@id/') ||
    url.pathname.startsWith('/node_modules/')
  ) {
    return false;
  }
  if (url.pathname.startsWith('/img/') && url.pathname !== '/img/logo-emblem.png') return false;
  if (url.pathname.endsWith('/latest.json') || url.pathname === '/latest.json') return false;
  return true;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (!isCacheableSameOriginRequest(request)) return;

  const url = new URL(request.url);
  const isHtmlNavigation =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('.html');
  const isFreshMediaManifest =
    url.pathname.endsWith('/shared-media.js') ||
    url.pathname === '/shared-media.js' ||
    url.pathname.endsWith('/archive-nav.js') ||
    url.pathname.endsWith('/issue-meta.json');

  // HTML editions, article pages & shared-media.js: Network-first with ETag revalidation
  // (`cache: 'no-cache'`) so newly pushed photos & daily issues appear immediately
  // without waiting for GitHub Pages' 10-minute HTTP max-age, falling back cleanly offline.
  if (isHtmlNavigation || isFreshMediaManifest) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            return isHtmlNavigation ? caches.match('/') : Response.error();
          })
        )
    );
    return;
  }

  // Fonts, local SVG/JPG/PNG/MP4 media, CSS & JS: Cache-first with background refresh
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
