// verify_tlacitko_runy.js — RUNE OF THE DAY u Rúnara je vidět jen do vytažení a vrátí se další den (CODE-tune 2026-12-30).
//
// Proč: owner 2026-12-30 „než si uživatel nechá runu dne vyložit a pak má zmizet do druhého dne“; na telefonu mu tlačítko viselo i po vytažení.
// Předtím (26. 12.) zase zůstalo schované přes půlnoc. Obě vady hlídá tahle kontrola naráz, aby oprava jedné nevrátila druhou.
// Jak: skutečná appka v prohlížeči, podvržená databáze i odpověď serveru, tah skutečným ťuknutím. Den posouvá přepsané _rodDnes.
// Neumí: skutečný telefon a skutečnou databázi.
//   node scripts/verify_tlacitko_runy.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
const RADEK = { rune: 'Fehu', text: 'Text of the day.', lang: 'en' };
// vidět = zabírá místo a není neviditelné; __videl hlídá každý snímek od načtení (probliknutí)
const HLIDAC = `window.__tl = function () { var e = document.getElementById('rod-btn'); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility === 'visible'; };
 window.__videl = 0; (function f() { if (window.__tl()) window.__videl++; requestAnimationFrame(f); })();
 var __si = window.__si || window.setInterval; window.__si = __si; window.setInterval = function (f, ms) { return __si(f, ms >= 30000 ? 150 : ms); };
 if (!window.__f) { window.__f = window.fetch; window.fetch = function (u) { var a = arguments; return /rune_day/.test(String((u && u.url) || u)) ? new Promise(function (r) { setTimeout(r, 400); }).then(function () { return window.__f.apply(window, a); }) : window.__f.apply(window, a); }; }`;   // databáze odpoví za 0,4 s jako doopravdy; hned = probliknutí nebylo vidět (našel útok 2026-12-30)

(async () => {
  const { situace, konec, sleep } = await spust(80);
  let vad = 0;
  const ok = (co, je, d) => { if (!je) vad++; console.log((je ? '  ok    ' : '  FAIL  ') + co + (je ? '' : ' — ' + JSON.stringify(d))); };
  const otevri = async (s) => { await s.ev('window.__stara = 1; 1'); await s.c('Page.reload', {}); await s.az('!window.__stara && startHotov && currentUser && profileLoaded && priznakyNacteny', 15000); };
  const situ = async (db) => { const s = await situace({ ulozena: 3600, profil: { lang: 'en' }, odpoved: (u, m) => {
    if (/rest.v1.rune_day/.test(u) && m === 'GET') return db.dole ? { kod: 503, telo: { message: 'x' } } : { telo: db.radek ? [db.radek] : [] };
    if (/claude-proxy/.test(u) && m === 'POST') { db.zadosti = (db.zadosti || 0) + 1; db.radek = RADEK; return { telo: { text: RADEK.text, rune: RADEK.rune } }; } return null; } });
    await s.c('Page.addScriptToEvaluateOnNewDocument', { source: HLIDAC }); await otevri(s); return s; };

  const tah = async () => {
    const db = { radek: null, dole: false }, s = await situ(db);
    ok('dnes netaženo: tlačítko u Rúnara je', await s.az(`__tl() && activeAppTab === 'runar'`, 4000));
    await s.ev(`document.getElementById('rod-btn').click(); 1`);
    ok('tlačítko vede rovnou k tahu na obrazovce runy dne', await s.az(`activeAppTab === 'runeday' && _rodStav === 'tah' && document.querySelectorAll('#rod-grid .rb').length === 25`, 5000), await s.ev('_rodStav'));
    await s.ev(`showAppTab('runar'); 1`); await sleep(150);
    ok('odchod bez vytažení: tlačítko zůstává', await s.ev('__tl()'));
    await s.ev(`document.getElementById('rod-btn').click(); 1`); await s.az(`_rodStav === 'tah'`, 5000);
    await s.ev(`document.querySelector('#rod-grid .rb').click(); 1`); await s.az(`_rodStav === 'text'`, 8000);
    await s.ev(`showAppTab('runar'); 1`); await sleep(150);
    ok('po vytažení tlačítko zmizí a nenechá po sobě díru', !await s.ev('__tl()') && await s.ev(`!document.getElementById('rod').getClientRects().length`));
    await s.ev(`_rodPaint(); updateAuthUI(); setLang('is'); setLang('en'); document.dispatchEvent(new Event('visibilitychange')); 1`); await sleep(500);
    ok('překreslení účtu, jazyk a návrat do appky ho nevrátí', !await s.ev('__tl()'));
    db.dole = true; await otevri(s); await sleep(3200);
    ok('appka otevřená znovu bez databáze: tlačítko se ani na okamžik neukáže', await s.ev('__videl') === 0, await s.ev('__videl'));
    db.dole = false; db.radek = null;   // půlnoc: appka je na očích, žádná událost nepřijde
    await s.ev(`window._rodDnes = function () { return '2099-01-02'; }; 1`);
    ok('další den se tlačítko vrátí samo, i když je appka celou dobu na očích', await s.az('__tl()', 4000));
    await s.ev(`_rodUkaz('Fehu', 'Text of the day.', 'en'); showAppTab('runeday'); window._rodDnes = function () { return '2099-01-03'; }; 1`); await sleep(700);
    ok('kdo o půlnoci čte svou runu, tomu text nezmizí', await s.ev(`_rodStav === 'text' && !!document.getElementById('rod-result').getClientRects().length`));
    db.zadosti = 0; await s.ev(`setLang('is'); 1`); await sleep(900); await s.ev(`setLang('en'); showAppTab('runar'); 1`);
    ok('jazyk přepnutý po půlnoci nad včerejší runou nevytáhne tu dnešní', !db.zadosti && await s.az('__tl()', 4000), db.zadosti);
    await s.ev(`_rodZnam(false); _rodUkaz('Fehu', 'Text of the day.', 'en', '2099-01-02'); showAppTab('runar'); 1`);   // tah před půlnocí, odpověď po ní
    ok('odpověď, která přišla až po půlnoci, nevezme dnešní tah', await s.ev(`_rodTazeno !== _rodKlic()`) && await s.az('__tl()', 4000));
    db.zadosti = 0; await s.ev(`_rodUkaz('Fehu', 'Texti dagsins.', 'is', '2099-01-02'); _rodJazyk(); 1`); await sleep(900);   // konec _rodCti: jazyk přepnutý během čekání; server by žádost vzal jako dnešní tah
    ok('ani když se během čekání přepnul jazyk', !db.zadosti && await s.ev(`_rodMa && _rodText.lang !== lang`), db.zadosti);
  };
  const jinde = async () => {
    const db = { radek: RADEK, dole: false }, s = await situ(db);
    await s.ev(`localStorage.removeItem('runar_rod_den'); 1`); await otevri(s); await sleep(3200);   // telefon o tahu neví (první otevření si ho už zapsalo)
    ok('taženo na jiném zařízení: tlačítko ani neproblikne', await s.ev('__videl') === 0 && await s.ev(`_rodMa`), await s.ev('__videl'));
    db.radek = null; await s.ev(`currentUser = Object.assign({}, currentUser, { id: '00000000-0000-4000-8000-000000000002' }); _rodTlacitko(); 1`);
    ok('vytaženo platí pro účet, ne pro telefon', await s.az('__tl()', 4000));
    await s.ev(`currentUser = null; _rodPaint(); 1`);
    ok('bez přihlášení tlačítko není', !await s.ev('__tl()'));
  };
  const vypadek = async () => {
    const s = await situ({ radek: null, dole: true });
    ok('databáze neodpovídá a telefon o tahu neví: tlačítko se do chvíle ukáže', await s.az('__tl()', 6000));
  };
  for (const r of await Promise.allSettled([tah(), jinde(), vypadek()])) if (r.status === 'rejected') ok('zkouška doběhla', false, String(r.reason));
  console.log((vad ? 'FAIL  ' : 'OK    ') + 'tlačítko runy dne u Rúnara: jen do vytažení, další den zpět' + (vad ? ' — ' + vad + ' vad' : ''));
  konec(vad ? 1 : 0);
})();
