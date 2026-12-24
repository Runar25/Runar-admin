// Rúnar Service Worker — v982
// HTML: network-first (always fresh). JS/CSS/icons: cache-first (fast, offline ok).
// External (Supabase, ElevenLabs, fonts): pass-through, never intercepted.

// Text upozornění na runu dne píše appka (runar-runa-dne.js) do vlastní cache — activate ji nesmí smazat s ostatními (2026-11-18).
const NOTIF = 'runar-notif';
const CACHE = 'runar-v982';
// Cesty relativní k sw.js (2026-12-22): tytéž soubory běží na runar25.github.io/Runar-admin/v2/ i na app.therunekeeper.com.
const JS_SHELL = [
  './runar-reader.css',
  './runar-utils.js',
  // 2026-10-10: supabase-js u nás (dřív cdn.jsdelivr.net, SW externí nechytal) — bez precache by offline appka nenaběhla.
  './vendor/supabase.min.js',
  './runar-svicka.js',   // 2026-10-29: přehrávač-svíčka (čtení, Kolekce, deník, rituál)
  './runar-journal.js',
  './runar-tree.js',
  './runar-auth.js',
  './runar-reading.js',
  './runar-app.js',
  './runar-adresa.js',   // 2026-12-23: stará adresa → app.therunekeeper.com
  './runar-config.js',
  './runar-client-errors.js',   // 2026-10-22: chyby appky → client-error
  './runar-runes.js',
  './runar-translations.js',
  './runar-character.js',
  './runar-svgs.js',
  // 2026-10-21: karta Rúnakort v okně cesty (kresba + vzhled + dva obrázky vzhledů s postavou)
  './runar-runakort.js',
  './runar-znacka.js',   // 2026-11-02: značka ᚱ kresbou
  './runar-runakort.css',
  './img/runar-bile.jpg',
  './img/runar-zima.jpg',
  // 2026-10-22: Rúnarův portrét z repa (dřív Supabase Storage, 2,1 MB při každém čistém načtení — přetažený egress)
  './img/runar-portrait.webp',
  // 2026-09-14: sedm souboru, ktere reader nacita a tady chybely — nebyly v precache, takze je
  // fetch handler ukladal az za behu PRES HTTP CACHE (stare byty pod novou verzi). Seznam ted
  // hlida kontrola ㉧ (verify_sw_shell.js) proti <script src> v runar-reader.html.
  './runar-names.js',
  './runar-names-registry.js',
  // engine kresby stromu tu od 2026-10-22 není — načítá ho runar-tree.js jen tomu, kdo strom vidí (DECISIONS 2026-10-22 (12))
  './runar-reporter.js',
  // 2026-10-11: verze běžícího kódu pro hlášení (píše ji hook) — musí jít z TÉŽE cache jako ostatní JS, jinak by hlásila nasazenou.
  './runar-verze.js',
  './runar-rune-popup.js',
  './runar-helper.js',
  './runar-runa-dne.js',   // 2026-11-15: runa dne
  // 2026-10-10: písma u nás (dřív fonts.googleapis.com — externí, SW je nechytal); bez precache by offline padala na systémové písmo.
  './fonts/fonts.css',
  './fonts/cinzel-latin-ext.woff2',
  './fonts/cinzel-latin.woff2',
  './fonts/cormorant-garamond-italic-latin-ext.woff2',
  './fonts/cormorant-garamond-italic-latin.woff2',
  './fonts/cormorant-garamond-latin-ext.woff2',
  './fonts/cormorant-garamond-latin.woff2',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/web-app-manifest-192x192.png',
  './icons/web-app-manifest-512x512.png',
  './icons/web-app-manifest-192x192-maskable.png',
  './icons/web-app-manifest-512x512-maskable.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    // {cache:'reload'} obchazi HTTP cache prohlizece. Bez nej si NOVY worker pri instalaci
    // natahl STARE soubory z HTTP cache (GitHub Pages max-age=600) a ulozil je pod novou verzi
    // — videno zive 2026-09-14: cache runar-v398 nesla runar-rune-popup.js bez _kwExpand.
    caches.open(CACHE).then(c => c.addAll(JS_SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== NOTIF).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Never intercept: external origins (Supabase, ElevenLabs, CDN, fonts)
  if (url.hostname !== self.location.hostname) return;
  if (e.request.method !== 'GET') return;
  // sw.js sám nikdy z cache: hlášení z něj čte NASAZENOU verzi (2026-10-11, runar-reporter.js); cache-first ho dřív vracel starý.
  if (url.pathname.endsWith('/sw.js')) return;
  // Zvuk (v2/audio/) jde rovnou ze sítě: přehrávač žádá kusy (Range, 206) a ty cache-first neumí — Safari pak nehraje (2026-10-28).
  if (url.pathname.indexOf('/audio/') !== -1) return;

  // ── HTML pages: network-first so user always gets latest code ──
  if (url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    e.respondWith(
      fetch(e.request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then(c => c.put(e.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(e.request)) // offline fallback
    );
    return;
  }

  // ── JS / icons / manifest: cache-first, update in background ──
  e.respondWith(
    caches.match(e.request).then(cached => {
      const networkFetch = fetch(e.request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return response;
      });
      return cached || networkFetch;
    })
  );
});

// ── Upozornění na runu dne (2026-11-18): server (rune-day-push) posílá push BEZ obsahu; text v jazyce uživatele je v cache NOTIF.
// Bez uloženého textu jen značka RÚNAR (§6) — upozornění se ukázat MUSÍ (userVisibleOnly), jinak prohlížeč odběr časem zruší.
self.addEventListener('push', e => {
  const scope = self.registration.scope;
  e.waitUntil(
    caches.open(NOTIF).then(c => c.match(new URL('__notif', scope).href)).then(r => (r ? r.json() : null)).catch(() => null)
      .then(n => self.registration.showNotification((n && n.title) || 'RÚNAR', {
        body: (n && n.body) || '',
        icon: new URL('icons/web-app-manifest-192x192.png', scope).href,
        tag: 'rune-day',
        data: { url: (n && n.url) || scope },
      }))
  );
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async list => {
      const okno = list.find(c => c.url.indexOf(self.registration.scope) === 0);
      if (okno) {
        try { const w = await okno.navigate(url); return (w || okno).focus(); } catch (err) { /* nekontrolované okno — otevřít nové */ }
      }
      return self.clients.openWindow(url);
    })
  );
});
