/* LIVLIV offline service worker — generated at build time from src/pwa/sw-template.js */
const CACHE = 'livliv-mya72za0';
const PRECACHE = ["./","./index.html","./app/index-Bzyt_4X4.css","./app/index-BX_KFaT4.js","./icon.svg","./manifest.webmanifest","./assets/audio/voice/btn_houses.mp3","./assets/audio/voice/praise_excellent.mp3","./assets/audio/voice/praise_great.mp3","./assets/audio/voice/praise_nice.mp3","./assets/audio/voice/praise_wow.mp3","./assets/audio/voice/welcome.mp3","./assets/letters/handwritten/alef.png","./assets/letters/handwritten/ayin.png","./assets/letters/handwritten/bet.png","./assets/letters/handwritten/dalet.png","./assets/letters/handwritten/gimel.png","./assets/letters/handwritten/he.png","./assets/letters/handwritten/het.png","./assets/letters/handwritten/kaf.png","./assets/letters/handwritten/lamed.png","./assets/letters/handwritten/mem.png","./assets/letters/handwritten/nun.png","./assets/letters/handwritten/pe.png","./assets/letters/handwritten/qof.png","./assets/letters/handwritten/resh.png","./assets/letters/handwritten/samekh.png","./assets/letters/handwritten/shin.png","./assets/letters/handwritten/tav.png","./assets/letters/handwritten/tet.png","./assets/letters/handwritten/tsadi.png","./assets/letters/handwritten/vav.png","./assets/letters/handwritten/yod.png","./assets/letters/handwritten/zayin.png","./assets/letters/print/alef.png","./assets/letters/print/ayin.png","./assets/letters/print/bet.png","./assets/letters/print/dalet.png","./assets/letters/print/gimel.png","./assets/letters/print/he.png","./assets/letters/print/het.png","./assets/letters/print/kaf.png","./assets/letters/print/lamed.png","./assets/letters/print/mem.png","./assets/letters/print/nun.png","./assets/letters/print/pe.png","./assets/letters/print/qof.png","./assets/letters/print/resh.png","./assets/letters/print/samekh.png","./assets/letters/print/shin.png","./assets/letters/print/tav.png","./assets/letters/print/tet.png","./assets/letters/print/tsadi.png","./assets/letters/print/vav.png","./assets/letters/print/yod.png","./assets/letters/print/zayin.png"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => undefined))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pages: network first, offline falls back to the cached app.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))));
    return;
  }

  // Everything else: cache first, then network (and remember it).
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          const type = res.headers.get('content-type') || '';
          if (res.ok && !type.includes('text/html')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
