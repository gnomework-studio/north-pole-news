importScripts('./audio-manifest.js');

const CACHE_NAME = 'npnn-north-pole-v5';
const AUDIO_VERSION = self.NPNN_AUDIO_VERSION || '2026-v1';
const AUDIO_CACHE = self.NPNN_AUDIO_CACHE_NAME || `npnn-audio-${AUDIO_VERSION}`;
const NETWORK_TIMEOUT_MS = 3000;

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './episodes.js',
  './audio-manifest.js',
  './audio-engine.js',
  './app.js',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/studio-banner.jpg',
  './assets/fonts/fraunces-latin.woff2',
  './assets/fonts/jetbrains-mono-latin.woff2',
  './assets/fonts/plus-jakarta-sans-latin.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => {
            if (key === CACHE_NAME || key === AUDIO_CACHE) return false;
            if (key.startsWith('npnn-audio-')) return true;
            return true;
          })
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

function buildRangeResponse(buf, rangeHeader) {
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  if (!m) {
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(total),
        'Accept-Ranges': 'bytes'
      }
    });
  }
  let start = m[1] === '' ? Math.max(0, total - Number(m[2])) : Number(m[1]);
  let end = m[2] === '' ? total - 1 : Math.min(total - 1, Number(m[2]));
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      statusText: 'Range Not Satisfiable',
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }
  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(chunk.byteLength),
      'Accept-Ranges': 'bytes'
    }
  });
}

function isAppShellRequest(url) {
  const p = url.pathname;
  return (
    p.endsWith('/') ||
    p.endsWith('.html') ||
    p.endsWith('.js') ||
    p.endsWith('.css') ||
    p.endsWith('.webmanifest')
  );
}

function contentTypeMatchesRequest(url, res, request) {
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (!ct) return false;
  const p = url.pathname.toLowerCase();

  if (p.endsWith('/') || p.endsWith('.html')) return ct.includes('text/html');
  if (p.endsWith('.js')) return ct.includes('javascript');
  if (p.endsWith('.css')) return ct.includes('text/css');
  if (p.endsWith('.webmanifest') || p.endsWith('.json')) {
    return ct.includes('manifest+json') || ct.includes('application/json');
  }
  if (p.endsWith('.mp3')) return ct.includes('audio');
  if (p.endsWith('.woff2')) {
    return ct.includes('font/woff2') || ct.includes('application/font-woff2') || ct.includes('font/');
  }
  if (p.endsWith('.woff')) {
    return ct.includes('font/') || ct.includes('application/font-woff');
  }
  if (p.endsWith('.png')) return ct.includes('image/png');
  if (p.endsWith('.jpg') || p.endsWith('.jpeg')) return ct.includes('image/jpeg');
  if (p.endsWith('.webp')) return ct.includes('image/webp');
  if (p.endsWith('.svg')) return ct.includes('image/svg+xml');
  if (p.endsWith('.ico')) return ct.includes('image/');

  const dest = request && request.destination ? request.destination : '';
  if (dest === 'document') return ct.includes('text/html');
  if (dest === 'script') return ct.includes('javascript');
  if (dest === 'style') return ct.includes('text/css');
  if (dest === 'font') return ct.includes('font/') || ct.includes('application/font');
  if (dest === 'audio') return ct.includes('audio');
  if (dest === 'image') return ct.includes('image/');
  return false;
}

function isCacheableResponse(url, res, request) {
  if (!res || !res.ok || res.status !== 200) return false;
  if (res.redirected) return false;
  if (res.type === 'opaque') return false;
  return contentTypeMatchesRequest(url, res, request);
}

function fetchWithTimeout(request, timeoutMs = NETWORK_TIMEOUT_MS) {
  if (typeof AbortController !== 'undefined') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const isNavigate = typeof Request !== 'undefined' && request instanceof Request && request.mode === 'navigate';
    const input = isNavigate ? request.url : request;
    const init = isNavigate
      ? { signal: controller.signal, credentials: 'same-origin' }
      : { signal: controller.signal };
    return fetch(input, init).finally(() => clearTimeout(timer));
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Network timeout')), timeoutMs);
    fetch(request)
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

async function networkFirstWithCacheFallback(request, url) {
  try {
    const res = await fetchWithTimeout(request, NETWORK_TIMEOUT_MS);
    if (isCacheableResponse(url, res, request)) {
      const clone = res.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
      return res;
    }
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallbackDoc = await caches.match('./index.html');
      if (fallbackDoc) return fallbackDoc;
    }
    return res;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallbackDoc = await caches.match('./index.html');
      if (fallbackDoc) return fallbackDoc;
    }
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const cacheKey = url.origin + url.pathname;

  // 1. MP3 audio files: full Range (206) support both online & offline (never cache.put a 206 or captive portal!)
  if (url.origin === self.location.origin && url.pathname.endsWith('.mp3')) {
    const rangeHeader = event.request.headers.get('range');

    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cached = await cache.match(cacheKey);
        if (cached) {
          if (rangeHeader) {
            const buf = await cached.arrayBuffer();
            return buildRangeResponse(buf, rangeHeader);
          }
          return cached;
        }

        // Not cached yet: pass Range request straight to network, and quietly cache full 200 audio in background
        if (rangeHeader) {
          event.waitUntil(
            fetch(cacheKey)
              .then((fullRes) => {
                if (isCacheableResponse(url, fullRes, event.request)) {
                  return cache.put(cacheKey, fullRes);
                }
              })
              .catch(() => {})
          );
          return fetch(event.request);
        }

        const netRes = await fetch(event.request);
        if (isCacheableResponse(url, netRes, event.request)) {
          cache.put(cacheKey, netRes.clone());
        }
        return netRes;
      })
    );
    return;
  }

  // 2. Local HTML/JS/CSS/webmanifest: Network-first (~3s timeout) with cache fallback & captive-portal guard
  if (url.origin === self.location.origin && isAppShellRequest(url)) {
    event.respondWith(networkFirstWithCacheFallback(event.request, url));
    return;
  }

  // 3. External assets: Network-first (~3s timeout) with cache fallback & captive-portal guard
  if (url.origin !== self.location.origin) {
    event.respondWith(networkFirstWithCacheFallback(event.request, url));
    return;
  }

  // 4. Static local images/icons/fonts: Cache-first with network fallback & response validation
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (isCacheableResponse(url, res, event.request)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
