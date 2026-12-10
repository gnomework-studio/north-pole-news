const CACHE_NAME = 'npnn-north-pole-v4';
const AUDIO_CACHE = 'npnn-audio-v3';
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
  './assets/studio-banner.jpg'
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
          .filter((key) => key !== CACHE_NAME && key !== AUDIO_CACHE)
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const cacheKey = url.origin + url.pathname;

  // 1. MP3 audio files: full Range (206) support both online & offline (never cache.put a 206!)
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

        // Not cached yet: pass Range request straight to network, and quietly cache full 200 in background
        if (rangeHeader) {
          event.waitUntil(
            fetch(cacheKey)
              .then((fullRes) => {
                if (fullRes.status === 200) {
                  return cache.put(cacheKey, fullRes);
                }
              })
              .catch(() => {})
          );
          return fetch(event.request);
        }

        const netRes = await fetch(event.request);
        if (netRes.status === 200) {
          cache.put(cacheKey, netRes.clone());
        }
        return netRes;
      })
    );
    return;
  }

  // 2. Local HTML/JS/CSS/webmanifest: Network-first with cache fallback so updates always reach returning devices
  if (url.origin === self.location.origin && isAppShellRequest(url)) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // 3. External assets (optional fonts): Network-first with cache fallback
  if (url.origin !== self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // 4. Static local images/icons: Cache-first with network fallback
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
