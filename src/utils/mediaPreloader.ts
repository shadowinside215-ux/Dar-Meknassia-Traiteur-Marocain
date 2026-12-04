import {
  HERO_RECEPTION_IMAGE_PATH,
  HERO_RECEPTION_VIDEO_PATH,
  LOGO_ASSET_PATH,
  MEDIA_ASSETS,
} from '../config/mediaAssets';

const MEDIA_CACHE_NAME = 'dar-meknassia-media-v1';

// In-memory registry of already-decoded image URLs so MediaFrame skips fade-in flashes on route/scroll changes
const decodedImageSet = new Set<string>();
// Retain strong references to preloaded Image instances so the browser keeps decoded bitmaps warm in memory
const warmImagePool: HTMLImageElement[] = [];

let accelerationStarted = false;

export function isImageDecoded(src: string): boolean {
  return decodedImageSet.has(src);
}

export function markImageDecoded(src: string): void {
  decodedImageSet.add(src);
}

function preloadAndDecodeImage(src: string): Promise<void> {
  if (decodedImageSet.has(src)) return Promise.resolve();

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    const finish = () => {
      decodedImageSet.add(src);
      warmImagePool.push(img);
      resolve();
    };

    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(finish)
        .catch(() => {
          if (img.complete && img.naturalWidth > 0) {
            finish();
          } else {
            resolve();
          }
        });
    } else {
      img.onload = finish;
      img.onerror = () => resolve();
    }
  });
}

async function warmUrlInCacheStorage(url: string): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(MEDIA_CACHE_NAME);
    const existing = await cache.match(url);
    if (existing) return;

    const res = await fetch(url, { credentials: 'same-origin' });
    if (res.ok) {
      await cache.put(url, res);
    }
  } catch {
    // Silently ignore cache quota / privacy mode restrictions
  }
}

function runWhenIdle(task: () => void, timeout = 1200): void {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(task, { timeout });
  } else {
    window.setTimeout(task, 220);
  }
}

/**
 * Initializes Cache-First media storage and eagerly preloads/decodes every image asset
 * in prioritized waves so pictures appear instantaneously across all pages regardless of Wi-Fi speed.
 */
export function initMediaAcceleration(): void {
  if (typeof window === 'undefined' || accelerationStarted) return;
  accelerationStarted = true;

  // 1. Register lightweight media-only Cache-First service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw-media.js', { scope: '/' }).catch(() => {
      // Gracefully continue with in-memory & CacheStorage preloading if SW registration is unavailable
    });
  }

  // 2. Priority Wave 1: Above-the-fold & immediate home showcase visuals
  const priorityUrls = Array.from(
    new Set([
      HERO_RECEPTION_IMAGE_PATH,
      LOGO_ASSET_PATH,
      MEDIA_ASSETS.maisonCake?.src,
      MEDIA_ASSETS.work07?.src,
      MEDIA_ASSETS.work01?.src,
      MEDIA_ASSETS.work11?.src,
      MEDIA_ASSETS.work12?.src,
      MEDIA_ASSETS.work04?.src,
      MEDIA_ASSETS.work06?.src,
      MEDIA_ASSETS.work10?.src,
      MEDIA_ASSETS.work08?.src,
    ].filter((u): u is string => Boolean(u)))
  );

  // 3. Priority Wave 2: All remaining authentic portfolio photos & video posters (~750 KB total)
  const allAssetUrls = Object.values(MEDIA_ASSETS)
    .map((asset) => asset.src)
    .concat([
      '/assets/media/videos/poster-reception-traiteur.webp',
      '/assets/media/videos/poster-table-gala-jardin.webp',
    ]);

  const secondaryUrls = Array.from(
    new Set(allAssetUrls.filter((url) => !priorityUrls.includes(url)))
  );

  // Start Wave 1 immediately
  void Promise.all(priorityUrls.map((url) => preloadAndDecodeImage(url))).then(() => {
    // Once Wave 1 is warm, eagerly load Wave 2 in small parallel batches so Wi-Fi never chokes
    runWhenIdle(() => {
      const batchSize = 4;
      const runBatch = async (startIdx: number) => {
        if (startIdx >= secondaryUrls.length) {
          // Persist hero video in CacheStorage after all lightweight photos are decoded
          runWhenIdle(() => {
            void warmUrlInCacheStorage(HERO_RECEPTION_VIDEO_PATH);
          }, 2500);
          return;
        }
        const slice = secondaryUrls.slice(startIdx, startIdx + batchSize);
        await Promise.all(slice.map((url) => preloadAndDecodeImage(url)));
        await Promise.all(slice.map((url) => warmUrlInCacheStorage(url)));
        void runBatch(startIdx + batchSize);
      };

      void Promise.all(priorityUrls.map((url) => warmUrlInCacheStorage(url))).then(() =>
        runBatch(0)
      );
    }, 800);
  });
}
