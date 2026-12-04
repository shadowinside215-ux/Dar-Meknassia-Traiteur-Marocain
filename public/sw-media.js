/**
 * Lightweight Media-Only Cache-First Service Worker for Dar Meknassia.
 * Exclusively caches static media under /assets/media/ (images & MP4 videos)
 * so photos and videos stay instantly available even on weak or unstable Wi-Fi,
 * while leaving HTML/JS/CSS untouched for always-fresh application updates.
 */
const MEDIA_CACHE_NAME = 'dar-meknassia-media-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('dar-meknassia-media-') && key !== MEDIA_CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function serveRangeFromCachedResponse(cachedResponse, rangeHeader) {
  const buffer = await cachedResponse.arrayBuffer();
  const totalLength = buffer.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);

  if (!match) {
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': cachedResponse.headers.get('Content-Type') || 'video/mp4',
        'Content-Length': String(totalLength),
        'Accept-Ranges': 'bytes',
      },
    });
  }

  const start = match[1] ? Number.parseInt(match[1], 10) : 0;
  const end = match[2] ? Math.min(Number.parseInt(match[2], 10), totalLength - 1) : totalLength - 1;

  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= totalLength) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${totalLength}` },
    });
  }

  const sliced = buffer.slice(start, end + 1);
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${totalLength}`,
      'Content-Length': String(sliced.byteLength),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith('/assets/media/')) {
    return;
  }

  const isVideo = url.pathname.endsWith('.mp4');

  if (isVideo) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA_CACHE_NAME);
        const cached = await cache.match(url.pathname);
        const rangeHeader = request.headers.get('range');

        if (cached) {
          if (rangeHeader) {
            return serveRangeFromCachedResponse(cached, rangeHeader);
          }
          return cached.clone();
        }

        // Stream directly over network on first view for instant start
        return fetch(request);
      })()
    );
    return;
  }

  // Images: strict Cache-First with network fallback & auto-populate
  event.respondWith(
    (async () => {
      const cache = await caches.open(MEDIA_CACHE_NAME);
      const cached = await cache.match(url.pathname);
      if (cached) return cached;

      const networkResponse = await fetch(request);
      if (networkResponse && networkResponse.ok) {
        cache.put(url.pathname, networkResponse.clone()).catch(() => {});
      }
      return networkResponse;
    })()
  );
});
