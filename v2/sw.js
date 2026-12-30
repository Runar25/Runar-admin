// Rúnar Service Worker — v1036
// Appka = jeden celek: stránky i JS/CSS/písma ze seznamu JS_SHELL jdou z cache TÉTO verze (2026-12-29). Ostatní HTML (shrine) ze sítě.
// Do té doby šlo HTML ze sítě a JS z cache: první otevření po nové verzi (vychází denně) jelo na novém HTML se starým JS, a protože
// výměna verze starou cache i s HTML smazala, appka se pak bez signálu neotevřela vůbec. Novou verzi stáhne worker na pozadí, appka ji
// nabídne (runar-auth.js _swNabidniObnovu) a příští otevření už na ní jede celé. Verzi proto musí zvednout i změna HTML (hooks/pre-commit.py).
// External (Supabase, ElevenLabs, fonts): pass-through, never intercepted.

// Text upozornění na runu dne píše appka (runar-runa-dne.js) do vlastní cache — activate ji nesmí smazat s ostatními (2026-11-18).
const NOTIF = 'runar-notif';
const CACHE = 'runar-v1036';
// Cesty relativní k sw.js (2026-12-22): tytéž soubory běží na runar25.github.io/Runar-admin/v2/ i na app.therunekeeper.com.
const JS_SHELL = [
  './runar-reader.html',
  './runar-help.html',
  './runar-privacy.html',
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
  './runar-pohyb.js',   // 2026-12-26: pohyb do stran, nabídka, „Aa“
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
  './fonts/literata-italic-latin-ext.woff2',
  './fonts/literata-italic-latin.woff2',
  './fonts/literata-latin-ext.woff2',
  './fonts/literata-latin.woff2',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/runar-ikona-192.png',
  './icons/runar-ikona-512.png',
  './icons/runar-ikona-192-maskable.png',
  './icons/runar-ikona-336-maskable.png',
  './icons/runar-start-512-maskable.png',
];

// Nová verze převezme okna, až žádné není uprostřed načítání: převzetí v tu chvíli dá stránce HTML staré a JS nové verze (změřeno 2026-12-29).
// Okno odpoví, jakmile má skripty načtené (runar-auth.js); kdo neodpoví (jiná stránka, uspané okno), na toho se čeká 5 s.
const oknaNactena = () => self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(okna => Promise.all(okna.map(o => new Promise(hotovo => {
  const k = new MessageChannel();
  k.port1.onmessage = hotovo;
  setTimeout(hotovo, 5000);
  o.postMessage('runar-nacteno', [k.port2]);
}))));

self.addEventListener('install', e => {
  e.waitUntil(
    // {cache:'reload'} obchazi HTTP cache prohlizece. Bez nej si NOVY worker pri instalaci
    // natahl STARE soubory z HTTP cache (GitHub Pages max-age=600) a ulozil je pod novou verzi
    // — videno zive 2026-09-14: cache runar-v398 nesla runar-rune-popup.js bez _kwExpand.
    caches.open(CACHE).then(c => c.addAll(JS_SHELL.map(u => new Request(u, { cache: 'reload' })))).then(oknaNactena).then(() => self.skipWaiting())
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

  // ── Soubor appky: jen z cache téhle verze, bez obnovování na pozadí (to by do ní přimíchalo soubory verze další). Dotaz za ? (?rod=1
  // z upozornění, ?code= z přihlášení) si čte stránka sama, na soubor nemá vliv. V cache není = prohlížeč ji vyklidil → síť.
  const koren = new URL(self.registration.scope).pathname;
  const soubor = './' + url.pathname.slice(koren.length);
  if (url.pathname.indexOf(koren) === 0 && JS_SHELL.includes(soubor)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(new URL(soubor, self.registration.scope).href, { ignoreVary: true })).then(r => r || fetch(e.request)));
    return;
  }

  // ── Ostatní HTML (shrine, kořen adresy): ze sítě; bez signálu uložená kopie, u kořene appka ──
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
        .catch(() => caches.open(CACHE).then(c => c.match(url.pathname === koren ? new URL('runar-reader.html', self.registration.scope).href : e.request, { ignoreSearch: true }))
          .then(r => r || Response.error()))
    );
    return;
  }

  // ── Zbytek (obrázky, soubory shrine): cache-first, na pozadí obnovit ──
  e.respondWith(
    caches.match(e.request).then(cached => {
      const networkFetch = fetch(e.request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return response;
      });
      if (cached) networkFetch.catch(() => {});   // bez signálu není co obnovit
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
        icon: new URL('icons/runar-ikona-192.png', scope).href,
        tag: 'rune-day',
        data: { url: (n && n.url) || scope },
      }))
  );
});
// Běžící appka si runu dne otevře sama (2026-12-30): navigate() ji načetl celou znovu a rozepsaná poznámka i čtení na obrazovce byly pryč.
// Neodpoví-li do vteřiny (starší verze appky, jiná stránka), načte se adresa jako dřív.
const otevriVOkne = o => new Promise(hotovo => {
  const k = new MessageChannel();
  k.port1.onmessage = () => hotovo(true);
  setTimeout(() => hotovo(false), 1000);
  o.postMessage('runar-runa-dne', [k.port2]);
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async list => {
      const okno = list.find(c => c.url.indexOf(self.registration.scope) === 0);
      if (okno) {
        if (await otevriVOkne(okno)) return okno.focus();
        try { const w = await okno.navigate(url); return (w || okno).focus(); } catch (err) { /* nekontrolované okno — otevřít nové */ }
      }
      return self.clients.openWindow(url);
    })
  );
});
