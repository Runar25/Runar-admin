// ㉧ SW PRECACHE = VŠECHNO, CO READER NAČÍTÁ, A ČERSTVÉ (obchvat HTTP cache).
//
// PROČ: 2026-09-14, nalezeno ŽIVĚ při ověřování meaning-tapu. Dvě vady najednou:
//  1. JS_SHELL v sw.js nenesl 7 souborů, které runar-reader.html načítá (names, registry,
//     reporter, rune-popup, tree-prod, branch, trunk) — fetch handler je ukládal až za běhu.
//  2. Instalace (`c.addAll(JS_SHELL)`) i ten běhový fetch jdou PŘES HTTP CACHE prohlížeče
//     (GitHub Pages max-age=600) — nový worker si tak uložil STARÉ byty pod novou verzi:
//     cache `runar-v398` prokazatelně nesla runar-rune-popup.js bez `_kwExpand`.
// Výsledek: bump verze negarantoval čerstvý kód. Kontrola drží obojí.
//
// CO SE TU TVRDÍ: (a) každý lokální <script src> a runar-reader.css z runar-reader.html je
// v JS_SHELL; (b) instalace staví Requesty s {cache:'reload'}. Bod (b) je kontrola TVARU
// (chování cache nejde v nodu protlačit) — důvod, proč tu smí být: chybění té značky je
// přesně vada, která se 2026-09-14 projevila na produkci, a jiná plocha na ni není (§19.3).
//
//   node scripts/verify_sw_shell.js
const fs = require('fs');
const D = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';

let fail = 0;
const rekni = (ok, popis) => { if (ok) console.log('  ✓ ' + popis); else { fail++; console.log('  ✗ ' + popis); } };

const html = fs.readFileSync(D + 'runar-reader.html', 'utf8');
const sw = fs.readFileSync(D + 'sw.js', 'utf8');

// Lokální soubory, které HTML načítá (skripty + hlavní CSS; ne CDN).
const nacita = [];
for (const m of html.matchAll(/src="([^"]+\.js)"/g)) if (!/^https?:/.test(m[1])) nacita.push(m[1]);
for (const m of html.matchAll(/href="([^"]+\.css)"/g)) if (!/^https?:/.test(m[1])) nacita.push(m[1]);

// JS_SHELL ze sw.js.
const mShell = sw.match(/const JS_SHELL = \[([\s\S]*?)\];/);
rekni(!!mShell, 'sw.js má JS_SHELL');
const shell = mShell ? [...mShell[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];

const chybi = nacita.filter((f) => !shell.some((s) => s.endsWith('/' + f)));
rekni(!chybi.length, 'každý soubor z runar-reader.html je v precache (' + nacita.length + ' souborů)'
      + (chybi.length ? ' — CHYBÍ: ' + chybi.join(', ') : ''));

// 2026-12-29 (CODE-tune): stránky appky jdou z cache své verze. HTML mimo precache = první otevření po nové verzi smíchá nové HTML se starým
// JS a bez signálu se appka po výměně verze neotevře vůbec (změřeno). Chování ve skutečném prohlížeči tvrdí verify_verze_hlaseni.js.
const strany = ['runar-reader.html', 'runar-help.html', 'runar-privacy.html'].filter((f) => !shell.includes('./' + f));
rekni(!strany.length, 'stránky appky jsou v precache' + (strany.length ? ' — CHYBÍ: ' + strany.join(', ') : ''));

// Změna souboru z precache bez nové verze by se k lidem nedostala: poslední commit, který na něj sáhl, musí nést i sw.js nebo být starší.
{
  const git = (a) => require('child_process').spawnSync('git', ['-C', D + '..', ...a], { encoding: 'utf8' });
  const posl = (c) => (git(['log', '-1', '--format=%H', '--', ...c]).stdout || '').trim();
  const a = posl(shell.map((x) => 'v2/' + x.replace(/^\.\//, '')).concat('hosting/_headers')), b = posl(['v2/sw.js']);
  rekni(!!a && !!b && git(['merge-base', '--is-ancestor', a, b]).status === 0, 'poslední změna souboru z precache má i novou verzi sw.js' + (a && b ? '' : ' — git log nic nevrátil'));
}

// Worker převezme okna, až jsou načtená (sw.js oknaNactena): spuštěný sw.js s podvrženým oknem, které odpoví pozdě nebo vůbec.
const prevzeti = (odpovi) => new Promise((ven) => {
  const ud = {}, casy = []; let odpovedelo = false;
  const self = { location: { hostname: 'x' }, registration: { scope: 'https://x/' }, addEventListener: (j, f) => { ud[j] = f; }, skipWaiting: () => { ven({ odpovedelo, cekalo: casy }); },
    clients: { matchAll: () => Promise.resolve([{ postMessage: (z, p) => { if (odpovi && z === 'runar-nacteno') setTimeout(() => { odpovedelo = true; p[0].postMessage(1); p[0].close(); }, 60); } }]) } };
  require('vm').runInNewContext(sw, { self, URL, Request: function (u) { this.url = u; }, Response, MessageChannel, Promise, console,
    setTimeout: (f, ms) => { casy.push(ms); return odpovi ? 0 : setTimeout(f, 20); }, caches: { open: () => Promise.resolve({ addAll: () => Promise.resolve() }) } });
  ud.install({ waitUntil: () => {} });
  setTimeout(() => ven(null), 2000).unref();
});

// Duplikáty a mrtvé položky (soubor v seznamu, který neexistuje) — obojí tichá past.
const dvakrat = shell.filter((x, i) => shell.indexOf(x) !== i);
rekni(!dvakrat.length, 'v precache nic dvakrát' + (dvakrat.length ? ' — ' + dvakrat.join(', ') : ''));
const mrtve = shell.filter((s) => {
  const rel = s.replace(/^\.\//, '');
  try { fs.accessSync(D + rel); return false; } catch (e) { return true; }
});
rekni(!mrtve.length, 'každá položka precache existuje na disku — addAll je vše-nebo-nic, mrtvý soubor by instalaci celou shodil'
      + (mrtve.length ? ' — MRTVÉ: ' + mrtve.join(', ') : ''));

rekni(/addAll\(JS_SHELL\.map\(u => new Request\(u, \{ cache: 'reload' \}\)\)\)/.test(sw),
      "instalace jde s {cache:'reload'} — jinak si nový worker uloží staré byty z HTTP cache");

// 2026-12-22 (CODE-tune): appka běží na dvou adresách (GitHub Pages pod /Runar-admin/v2/, Cloudflare v kořeni). Pevná cesta by na druhé
// z nich shodila celou instalaci workeru (addAll je vše-nebo-nic) nebo otevřela nainstalovanou appku na 404 — a na první by to nikdo nepoznal.
const pevne = [['sw.js', shell.some((x) => !x.startsWith('./'))],
  ['manifest.json', (() => { const m = JSON.parse(fs.readFileSync(D + 'manifest.json', 'utf8')); return [m.start_url, m.scope, ...m.icons.map((i) => i.src)].some((x) => !x || /^(\/|https?:)/.test(x)); })()],
  ['runar-auth.js', !/serviceWorker\.register\('sw\.js', \{ scope: '\.\/' \}\)/.test(fs.readFileSync(D + 'runar-auth.js', 'utf8'))]].filter((x) => x[1]).map((x) => x[0]);
rekni(!pevne.length, 'cesty appky jsou relativní (sw.js, manifest.json, registrace workeru)' + (pevne.length ? ' — PEVNÁ CESTA: ' + pevne.join(', ') : ''));

// 2026-12-25 (CODE-tune): ikona z manifestu mimo precache = nainstalovaná appka ji po změně jména nemá z čeho vzít; název = jen „Rúnar“ (T-18),
// stojí na startovní obrazovce Androidu pod ikonou.
const man = JSON.parse(fs.readFileSync(D + 'manifest.json', 'utf8'));
const bez = man.icons.map((i) => i.src).filter((x) => !shell.includes('./' + x));
rekni(!bez.length && man.name === 'Rúnar', 'ikony z manifestu jsou v precache a appka se jmenuje „Rúnar“' + (bez.length ? ' — CHYBÍ: ' + bez.join(', ') : ' (' + man.name + ')'));

// Start appky na Androidu = zlaté ᚱ, plocha = Rúnar (owner 2026-12-30). Výběr jako v Chromiu (manifest_icon_selector.cc): nejblíž nad žádanou
// velikostí, jinak největší pod ní; plocha 83 dp, start 192 dp, displeje 1,5× až 4×.
const maskov = man.icons.filter((i) => /maskable/.test(i.purpose)).map((i) => ({ src: i.src, v: parseInt(i.sizes, 10) }));
const vyber = (chci) => (maskov.filter((i) => i.v >= chci).sort((a, b) => a.v - b.v)[0] || maskov.slice().sort((a, b) => b.v - a.v)[0] || {}).src || '';
const spatneIkony = [1.5, 2, 2.25, 2.625, 2.75, 3, 3.5, 4].filter((h) => !/runar-ikona/.test(vyber(Math.round(83 * h))) || (h >= 2 && !/runar-start/.test(vyber(Math.round(192 * h)))));
rekni(!spatneIkony.length, 'na ploše je Rúnar, při startu zlaté ᚱ' + (spatneIkony.length ? ' — NE na displeji ' + spatneIkony.join(', ') + '×' : ''));

(async () => {
  // Hostování na Cloudflare (hosting/src/index.ts, 2027-01-01): adresa, která neexistuje, otevře člověku appku; chybějící soubor zůstane 404.
  const host = (await import(require('url').pathToFileURL(D + '../hosting/src/index.ts').href)).default;
  const odp = (cesta, rezim) => host.fetch({ url: 'https://app.therunekeeper.com' + cesta, method: 'GET', headers: new Headers(rezim ? { 'Sec-Fetch-Mode': rezim } : {}) },
  { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } });
  const str = await odp('/index.html', 'navigate'), obr = await odp('/icons/neni.png', 'no-cors'), kon = await odp('/neni.html', '');
  rekni(str.status === 302 && str.headers.get('Location') === 'https://app.therunekeeper.com/runar-reader.html' && obr.status === 404 && kon.status === 404,
    'neexistující adresa otevře appku, chybějící soubor je dál 404 (' + [str.status, obr.status, kon.status].join(', ') + ')');
  const ano = await prevzeti(true), ne = await prevzeti(false);
  rekni(!!ano && ano.odpovedelo === true, 'nová verze převezme okno, až ohlásí, že je načtené');
  rekni(!!ne && ne.cekalo[0] === 5000, 'okno, které neodpoví, novou verzi zdrží nejvýš 5 s', JSON.stringify(ne));
  console.log('');
  if (fail) { console.log('FAIL — ' + fail + ' kontrol precache neprošlo.'); process.exit(1); }
  console.log('OK    SW precache: úplný proti readeru (' + shell.length + ' položek) a instalace obchází HTTP cache.');
  process.exit(0);
})();
