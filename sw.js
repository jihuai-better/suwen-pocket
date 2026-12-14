// The production build injects a complete, versioned list, including lazy-loaded pages.
const VERSION = '0b7ce3fbcbab4274';
const PRECACHE = ["art/assessment-bamboo-640w.webp","art/assessment-bamboo.webp","art/autumn.webp","art/broth.webp","art/cranes.webp","art/dew.webp","art/diet-botanical-640w.webp","art/diet-botanical.webp","art/dusk.webp","art/forest.webp","art/hero-landscape-640w.webp","art/hero-landscape.webp","art/journal-scroll-640w.webp","art/journal-scroll.webp","art/kitchen.webp","art/menu.webp","art/moon.webp","art/movement.webp","art/notebook.webp","art/rest.webp","art/rituals.webp","art/single-crane.webp","art/spring.webp","art/summer.webp","art/tea.webp","art/winter.webp","assets/AssessmentView-DGQup62v.js","assets/DietStudioView-AQtUhKEd.js","assets/GlobalSearchModal-CflADTz4.js","assets/HealthReportModal-B_mJPLmS.js","assets/JournalView-CbvqJ6Qi.js","assets/PracticeView-Cr0HhYj0.js","assets/SharePosterModal-DDQcvqjg.js","assets/auricularAndMoxa-Cf9xTGAX.js","assets/everydayFoods-BEyu9Qzd.js","assets/footSoakData-BcfssJTn.js","assets/icons-vendor-DTEXEcSX.js","assets/index-CTys42si.css","assets/index-Ct14BJVB.js","assets/patternReasoning-kvleMD37.js","assets/react-vendor-YQh7oD7z.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/sanjiaoEngine-B8z5Fs5K.js","assets/tcm-core-data-DXkOFFAh.js","assets/tcmLessons-B4-ZkjkD.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
const prefix = 'suwen-rhythm-' + self.registration.scope + ':';
const current = prefix + VERSION;
const index = new URL('index.html', self.registration.scope).href;
const resources = new Set(PRECACHE.map((p) => new URL(p, self.registration.scope).href));

self.addEventListener('install', (event) => {
  if (!PRECACHE.length) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(current);
      await cache.addAll([...resources].map((url) => new Request(url, { cache: 'reload' })));
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      if (!PRECACHE.length) return;
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith(prefix) && k !== current).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !PRECACHE.length) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const shell =
    req.mode === 'navigate' && [self.registration.scope, index].includes(url.origin + url.pathname);
  const key = shell ? index : req.url;
  if (!resources.has(key)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(current);
      return (await cache.match(key)) || fetch(req);
    })(),
  );
});
