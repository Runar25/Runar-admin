// Rúnar Service Worker — v943
// HTML: network-first (always fresh). JS/CSS/icons: cache-first (fast, offline ok).
// External (Supabase, ElevenLabs, fonts): pass-through, never intercepted.

// Text upozornění na runu dne píše appka (runar-runa-dne.js) do vlastní cache — activate ji nesmí smazat s ostatními (2026-11-18).
const NOTIF = 'runar-notif';
const CACHE = 'runar-v943';
const JS_SHELL = [
  '/Runar-admin/v2/runar-reader.css',
  '/Runar-admin/v2/runar-utils.js',
  // 2026-10-10: supabase-js u nás (dřív cdn.jsdelivr.net, SW externí nechytal) — bez precache by offline appka nenaběhla.
  '/Runar-admin/v2/vendor/supabase.min.js',
  '/Runar-admin/v2/runar-svicka.js',   // 2026-10-29: přehrávač-svíčka (čtení, Kolekce, deník, rituál)
  '/Runar-admin/v2/runar-journal.js',
  '/Runar-admin/v2/runar-tree.js',
  '/Runar-admin/v2/runar-auth.js',
  '/Runar-admin/v2/runar-reading.js',
  '/Runar-admin/v2/runar-app.js',
  '/Runar-admin/v2/runar-config.js',
  '/Runar-admin/v2/runar-client-errors.js',   // 2026-10-22: chyby appky → client-error
  '/Runar-admin/v2/runar-runes.js',
  '/Runar-admin/v2/runar-translations.js',
  '/Runar-admin/v2/runar-character.js',
  '/Runar-admin/v2/runar-svgs.js',
  // 2026-10-21: karta Rúnakort v okně cesty (kresba + vzhled + dva obrázky vzhledů s postavou)
  '/Runar-admin/v2/runar-runakort.js',
  '/Runar-admin/v2/runar-znacka.js',   // 2026-11-02: značka ᚱ kresbou
  '/Runar-admin/v2/runar-runakort.css',
  '/Runar-admin/v2/img/runar-bile.jpg',
  '/Runar-admin/v2/img/runar-zima.jpg',
  // 2026-10-22: Rúnarův portrét z repa (dřív Supabase Storage, 2,1 MB při každém čistém načtení — přetažený egress)
  '/Runar-admin/v2/img/runar-portrait.webp',
  // 2026-09-14: sedm souboru, ktere reader nacita a tady chybely — nebyly v precache, takze je
  // fetch handler ukladal az za behu PRES HTTP CACHE (stare byty pod novou verzi). Seznam ted
  // hlida kontrola ㉧ (verify_sw_shell.js) proti <script src> v runar-reader.html.
  '/Runar-admin/v2/runar-names.js',
  '/Runar-admin/v2/runar-names-registry.js',
  // engine kresby stromu tu od 2026-10-22 není — načítá ho runar-tree.js jen tomu, kdo strom vidí (DECISIONS 2026-10-22 (12))
  '/Runar-admin/v2/runar-reporter.js',
  // 2026-10-11: verze běžícího kódu pro hlášení (píše ji hook) — musí jít z TÉŽE cache jako ostatní JS, jinak by hlásila nasazenou.
  '/Runar-admin/v2/runar-verze.js',
  '/Runar-admin/v2/runar-rune-popup.js',
  '/Runar-admin/v2/runar-helper.js',
  '/Runar-admin/v2/runar-runa-dne.js',   // 2026-11-15: runa dne
  // 2026-10-10: písma u nás (dřív fonts.googleapis.com — externí, SW je nechytal); bez precache by offline padala na systémové písmo.
  '/Runar-admin/v2/fonts/fonts.css',
  '/Runar-admin/v2/fonts/cinzel-latin-ext.woff2',
  '/Runar-admin/v2/fonts/cinzel-latin.woff2',
  '/Runar-admin/v2/fonts/cormorant-garamond-italic-latin-ext.woff2',
  '/Runar-admin/v2/fonts/cormorant-garamond-italic-latin.woff2',
  '/Runar-admin/v2/fonts/cormorant-garamond-latin-ext.woff2',
  '/Runar-admin/v2/fonts/cormorant-garamond-latin.woff2',
  '/Runar-admin/v2/manifest.json',
  '/Runar-admin/v2/icons/apple-touch-icon.png',
  '/Runar-admin/v2/icons/web-app-manifest-192x192.png',
  '/Runar-admin/v2/icons/web-app-manifest-512x512.png',
  '/Runar-admin/v2/icons/web-app-manifest-192x192-maskable.png',
  '/Runar-admin/v2/icons/web-app-manifest-512x512-maskable.png',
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
