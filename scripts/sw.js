// Service worker template. At build time scripts/sw-plugin.ts fills in the
// version and the list of every file in dist/ and writes the result to
// dist/sw.js. The whole app is precached on install, so it works offline.

const VERSION = __VERSION__;
const ASSETS = __ASSETS__;

const PREFIX = 'dronozkousky-';
const CACHE = PREFIX + VERSION;
const INDEX = new URL('./index.html', self.location).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(
          ASSETS.map((url) => new Request(url, { cache: 'reload' })),
        ),
      ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

// The page asks the waiting worker to take over once the user agrees.
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  // The app uses hash routing, so every page is index.html.
  if (request.mode === 'navigate') {
    event.respondWith(
      caches
        .match(INDEX, { cacheName: CACHE, ignoreVary: true })
        .then((hit) => hit || fetch(request)),
    );
    return;
  }

  // ignoreVary: module scripts and CSS are requested with an Origin header
  // and servers often answer with `Vary: Origin`, which would never match
  // the entries stored during install.
  event.respondWith(
    caches
      .match(request, {
        cacheName: CACHE,
        ignoreSearch: true,
        ignoreVary: true,
      })
      .then((hit) => hit || fetch(request)),
  );
});
