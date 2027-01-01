// verify_pohyb.js — pohyb do stran, nabídka u šipky, „Aa“ a Rúnarova obrazovka ve skutečném prohlížeči, skutečnými dotyky.
//
// Proč (DECISIONS 2026-12-26 (2)): od 2026-12-26 se v appce chodí jen tudy. Když se posun rozbije, člověk se nedostane ke čtení; když se spustí,
// kde nemá (posuvník hlasu, pole, okraj telefonu), utíká mu obrazovka pod rukou; a kdyby přepnutí zase mazalo hotové čtení, přijde o ně.
// Jak: Chrome bez okna, telefon 360 × 640 s dotykem (Input.dispatchTouchEvent, ne volání funkcí) a počítač 1280 × 720 s klávesami a myší.
// Supabase blokovaná (pojistky), přihlášený a čtení podvržené jen v prohlížeči.
// Neumí: setrvačnost prstu a krok zpět na skutečném telefonu (to zkouší člověk), vzhled proti modelu.
//   node scripts/verify_pohyb.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fail = 0;
const rekni = (ok, popis, info) => { if (ok) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis + (info ? ' — ' + info : '')); } };
const srv = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(path.normalize(ROOT)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
const TEXT = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. '.repeat(3).trim();

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const URL = 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { rekni(false, 'prohlížeč (Chrome/Edge) nenalezen'); srv.close(); process.exit(1); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'poh-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  let poj = null;
  try {
    let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) {} }
    const pg = (await (await fetch('http://127.0.0.1:' + dp + '/json/list')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
    let id = 0; const wait = {}, exc = [];
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method === 'Runtime.exceptionThrown') exc.push(d.params.exceptionDetails); };
    poj = require('./utils/prohlizec_pojistky').zabezpec({ ws, proc, jmeno: 'pohyb do stran', limitS: 180 });
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => { const r = await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); const x = r.result || {};
      if (x.exceptionDetails) throw new Error(((x.exceptionDetails.exception || {}).description || x.exceptionDetails.text || '').slice(0, 160) + ' v: ' + e.slice(0, 80)); return (x.result || {}).value; };
    const az = async (e, ms) => { for (let i = 0; i < (ms || 3000) / 60; i++) { if (await ev(e)) return true; await sleep(60); } return false; };
    const dotyk = (type, x, y) => cmd('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    const tah = async (x0, y0, x1, y1, pomalu) => { await dotyk('touchStart', x0, y0); const n = 6; for (let i = 1; i <= n; i++) { await dotyk('touchMove', x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); await sleep(pomalu ? 60 : 12); } await dotyk('touchEnd'); await sleep(120); await az('!_tah', 3000); await sleep(60); };
    // Oba dotyky naráz: pod zátěží by z ťuknutí bylo podržení. Ťuknutí hned po tahu prohlížeč občas sám spolkne (dojezd) — přijde dotyk, ale
    // žádné mousedown; appka o něm neví, tak se jednou zopakuje. Ťuknutí, které by spolkla appka, mousedown má a neopakuje se.
    const tuk = async (x, y) => { for (let i = 0; i < 2; i++) {
      await ev(`window.__myd = 0; window.__mydH || (window.__mydH = document.addEventListener('mousedown', () => { window.__myd++; }, true) || 1); 1`);
      await Promise.all([dotyk('touchStart', x, y), dotyk('touchEnd')]); await sleep(360); if (await ev('window.__myd')) return; await sleep(500); } };
    const stred = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    const tukNa = async (sel) => { const s = await stred(sel); if (!s) throw new Error('není na co ťuknout: ' + sel); await tuk(s[0], s[1]); };
    const stoji = async () => { let y = -1; for (let i = 0; i < 40; i++) { const n = await ev('window.scrollY'); if (n === y) return; y = n; await sleep(90); } };   // dojezd po tahu
    const nahoru = async () => { await stoji(); await ev('window.scrollTo(0, 0); 1'); await sleep(150); };
    const kde = () => ev('activeAppTab');
    const cisto = `!document.querySelector('.nav-vedle,.nav-jede') && !document.documentElement.classList.contains('nav-tah') && ['reader-hero','apane-reading','apane-journal','apane-collection','apane-liferune','apane-runeday'].every((i) => !document.getElementById(i).style.transform)`;
    const telefon = () => cmd('Emulation.setDeviceMetricsOverride', { width: 360, height: 640, deviceScaleFactor: 1, mobile: true });
    const nacti = async (priprava) => {
      const { result } = await cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'try{' + (priprava || '') + '}catch(e){}' });
      await cmd('Page.navigate', { url: 'about:blank' }); await cmd('Page.navigate', { url: URL });
      if (!await az(`typeof navJdi === 'function' && document.readyState === 'complete' && !document.documentElement.classList.contains('uvod')`, 14000)) throw new Error('appka nenaběhla');
      await cmd('Page.resetNavigationHistory');   // tah od okraje je v Chrome krok zpět: bez historie nemá kam, jinak by kontrole odnesl stránku
      await cmd('Page.removeScriptToEvaluateOnNewDocument', { identifier: result.identifier });
    };
    const VI = "localStorage.setItem('runar_wts_seen','1');localStorage.setItem('runar_nabidka_videl','1');localStorage.setItem('runar_lang','en');";
    const PRIHLAS = `(() => { syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = async function () {}; _rodSmi = function () { return false; };
      callProxy = async function () { return { text: ${JSON.stringify(TEXT)}, reading_id: 'x' }; };
      currentUser = { id: 'pohyb', email: 'x@example.invalid' }; userTier = 'rune_seeker'; isTester = true; testerConsentAt = '2026-10-01'; userName = profileName = 'Kuky'; userCredits = 9; profileLoaded = true; updateAuthUI(); updateBanners(); updateUIText(); return 1; })()`;
    await cmd('Page.enable'); await cmd('Runtime.enable'); await telefon(); await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    poj.krok('první spuštění');
    await nacti("localStorage.clear();localStorage.setItem('runar_lang','is');");
    rekni(await kde() === 'runar' && await ev(`!document.getElementById('reader-setup').getClientRects().length`), 'appka začíná na Rúnarově obrazovce, čtení na ní není');
    rekni(await az(`document.getElementById('wts-modal').classList.contains('open')`, 6000), 'napoprvé okno „Where to start“ na Rúnarově obrazovce');
    rekni(!await ev('_navOte()'), 'nabídka se přes okno „Where to start“ nerozbalí');
    await ev('closeWhereToStart(false); 1');
    rekni(await az('_navOte()', 3000), 'po okně „Where to start“ se nabídka jednou rozbalí sama');
    const nabIs = await ev(`[...document.querySelectorAll('.nav-polozka')].filter((b) => b.getClientRects().length).map((b) => b.id + (b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().right > 361 ? '!' : ''))`);
    rekni(nabIs.length === 4 && !nabIs.some((x) => /!/.test(x)), 'nabídka nepřihlášeného v IS na 360 px: čtyři položky a vejdou se', nabIs.join(' '));
    await nacti('');
    await sleep(1300);
    rekni(!await ev('_navOte()'), 'podruhé se nabídka sama nerozbalí');

    poj.krok('kruh nepřihlášeného');
    await nacti(VI);
    // výška 480: na 420 leží od 2027-01-01 (formulář bez řádků návodů) pole jména a tah v poli obrazovku měnit nemá
    const cesta = []; for (let i = 0; i < 5; i++) { await tah(290, 480, 90, 485); cesta.push(await kde()); }
    rekni(cesta.join() === 'reading,journal,collection,liferune,runar', 'posun doleva jde kruhem (nepřihlášený pět míst)', cesta.join());
    await tah(90, 480, 290, 485); rekni(await kde() === 'liferune' && await ev(cisto), 'posun doprava jde zpátky a po sobě uklidí', await kde());
    await ev(PRIHLAS); await ev("showAppTab('reading'); 1"); await stoji(); await sleep(300);
    // Appka překreslí formulář uprostřed tahu (doběhlo přihlášení): prvek pod prstem zmizí, posun musí dojet
    const pil = await ev(`(() => { const e = [...document.querySelectorAll('#apane-reading .pill')].find((x) => { const r = x.getBoundingClientRect(); return r.width; }); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); e.id = 'pod-prstem'; const r = e.getBoundingClientRect(); return [Math.max(120, Math.min(330, r.right - 12)), r.top + r.height / 2]; })()`);
    if (!pil) rekni(false, 'na čtení není tlačítko, na kterém by tah začal');
    else { await dotyk('touchStart', pil[0], pil[1]); await dotyk('touchMove', pil[0] - 30, pil[1]); await sleep(30); await ev("(document.getElementById('pod-prstem') || { remove() {} }).remove(); 1");   // appka ho mohla překreslit sama dřív — tím líp
     
      for (const d of [60, 90, 110]) { await dotyk('touchMove', pil[0] - d, pil[1]); await sleep(20); } await dotyk('touchEnd'); await sleep(120); await az('!_tah', 1500);
      rekni(await kde() === 'journal' && await ev(cisto), 'posun dojede, i když appka prvek pod prstem mezitím překreslí', await kde() + ' ' + await ev('!!_tah')); await ev("if (_tah) _navUklid(); 1"); }
    await ev(`window.__dot = []; ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach((t) => document.addEventListener(t, (e) => __dot.push([t.slice(5), e.touches[0] ? Math.round(e.touches[0].clientX) : '', Math.round(performance.now()), activeAppTab, e.target.id || e.target.className]), true)); 1`);
    const cesta6 = []; await ev("showAppTab('runar'); 1"); for (let i = 0; i < 6; i++) { await tah(290, 420, 90, 425); cesta6.push(await kde()); if (cesta6.length > 1 && cesta6[cesta6.length - 1] === cesta6[cesta6.length - 2]) console.log('        spolknutý posun: ' + await ev('JSON.stringify(window.__dot.slice(-20))')); }
    rekni(cesta6.join() === 'reading,journal,collection,liferune,runeday,runar', 'přihlášený má v kruhu i runu dne', cesta6.join());

    await ev("showAppTab('runar'); navJdi('reading'); showAppTab('collection'); 1"); await sleep(700);
    rekni(await kde() === 'collection' && await ev(cisto), 'rozjetý posun nepřepíše obrazovku, kterou mezitím otevřelo něco jiného', await kde());

    poj.krok('kdy se posouvat nemá');
    await ev("showAppTab('reading'); 1");
    await tah(200, 400, 150, 402, true); rekni(await kde() === 'reading' && await ev(cisto), 'krátký pomalý tah se vrátí');
    await tah(200, 500, 190, 250); rekni(await kde() === 'reading' && await ev('window.scrollY > 60'), 'posun nahoru a dolů roluje stránku, obrazovku nemění');
    await nahoru();
    await tah(8, 400, 220, 402); rekni(await kde() === 'reading', 'tah od okraje patří telefonu (krok zpět)');
    const pole = await stred('#r-name'); if (pole) { await tah(pole[0] + 60, pole[1], pole[0] - 120, pole[1]); rekni(await kde() === 'reading', 'tah v poli obrazovku nemění'); } else rekni(false, 'pole jména není vidět');

    poj.krok('nabídka');
    await ev("document.activeElement.blur(); 1"); await nahoru();
    await tukNa('#nav-sipka'); rekni(await az('_navOte()', 1500), 'ťuknutí na šipku nabídku rozbalí');
    const nab = await ev(`[...document.querySelectorAll('.nav-polozka')].filter((b) => b.getClientRects().length).map((b) => b.textContent)`);
    rekni(nab.length === 5 && !nab.some((x) => /R.NAR/.test(x)), 'nabídka má pět položek a není v ní RÚNAR', nab.join(' · '));
    const pred = await ev(`document.querySelectorAll('.pill.on,.pill.active,.pill.sel').length`), pilulka = await ev(`(() => { const p = [...document.querySelectorAll('.pill')].map((e) => e.getBoundingClientRect()).find((r) => r.top > 330 && r.bottom < 630); return p ? [p.left + p.width / 2, p.top + p.height / 2] : null; })()`);
    if (!pilulka) throw new Error('ve formuláři není pilulka pod nabídkou');
    await tuk(pilulka[0], pilulka[1]);
    rekni(!await ev('_navOte()') && await ev(`document.querySelectorAll('.pill.on,.pill.active,.pill.sel').length`) === pred, 'ťuknutí vedle nabídku jen zavře, nic pod ní nespustí');
    await tukNa('#nav-sipka'); await tah(200, 600, 200, 480); rekni(!await ev('_navOte()'), 'posun nahoru nabídku zavře'); await nahoru();
    await tukNa('#nav-sipka'); await tukNa('#atab-collection'); rekni(await kde() === 'collection' && !await ev('_navOte()') && await ev(`document.querySelectorAll('.coll-cell').length`) === 25, 'výběr v nabídce přepne a zavře ji; Kolekce má hned 25 run');
    rekni(!await stred('#coll-detail'), 'na telefonu se vysvětlení runy samo neotevře');
    await ev('window.scrollTo(0, 300); 1'); await stoji();
    const rada = await ev(`(() => { const r = document.getElementById('nav-rada').getBoundingClientRect(), l = document.querySelector('.topbar').getBoundingClientRect(); return [Math.round(r.top - l.bottom), document.getElementById('nav-nazev').textContent]; })()`);
    rekni(Math.abs(rada[0]) <= 1 && rada[1] === 'RUNES COLLECTION', 'šipka s názvem drží pod lištou i po sjetí dolů', rada.join(' '));
    await tukNa('#ui-brand'); rekni(await kde() === 'runar', 'nápis RÚNAR vede k Rúnarovi');

    poj.krok('Rúnarova obrazovka');
    for (const j of ['en', 'is']) { await ev(`setLang('${j}'); 1`); await sleep(120);
      const v = await ev(`(() => { const e = document.getElementById('ui-sub'), p = e.textContent; let m = 0, nej = ''; t('hero_phrases').forEach((x) => { e.textContent = x; const d = document.documentElement.scrollHeight - innerHeight; if (d > m) { m = d; nej = x; } }); e.textContent = p; return [m, !!document.getElementById('rod-btn').getClientRects().length, t('hero_phrases').length > 3, nej]; })()`);
      rekni(v[0] <= 1 && v[1] && v[2], 'Rúnar se na 360 × 640 vejde celý i s tlačítkem runy dne a s každou jeho větou (' + j + ')', JSON.stringify(v)); }
    const pozdrav = await ev(`(async () => { const g = document.getElementById('topbar-greeting'), l = document.querySelector('.topbar'); g.classList.remove('show'); l.classList.remove('zdravi'); greetingShown = false; showTopbarGreeting();
      await new Promise((r) => setTimeout(r, DELAY_TOAST_IN + 200)); const v = [g.classList.contains('show'), g.scrollWidth <= g.clientWidth + 1, !document.getElementById('ui-brand').getClientRects().length]; await new Promise((r) => setTimeout(r, DURATION_TOAST + 900 - DELAY_TOAST_IN)); v.push(!!document.getElementById('ui-brand').getClientRects().length); return v; })()`);
    rekni(pozdrav.every(Boolean), 'islandský pozdrav se na 360 px ukáže celý místo nápisu RÚNAR, ten se pak vrátí', JSON.stringify(pozdrav));
    await ev(`setLang('en'); _rodUkaz('Kenaz', ${JSON.stringify(TEXT)}, 'en'); 1`);
    await ev(`_rodPaint(); 1`);   // překreslení účtu po vytažení; životní cyklus tlačítka hlídá verify_tlacitko_runy.js
    rekni(!await stred('#rod-btn') && await ev(`document.getElementById('atab-runeday').style.display !== 'none'`), 'po vytažení tlačítko u Rúnara zmizí, obrazovka runy dne zůstává');
    // Appka otevřená přes půlnoc: ráno platí nový den, ne včerejší „už taženo“ (owner 2026-12-27: „já právě denní runu taženou neměl a byla schovaná“)
    const rano = await ev(`(async () => { const smi = _rodSmi, dnes = _rodDnes, od = sb.from; let den = '2026-12-26'; _rodSmi = () => true; _rodDnes = () => den;
      sb.from = function () { let d; const q = { select: () => q, eq: (k, v) => { if (k === 'den') d = v; return q; }, order: () => q, limit: async () => ({ data: [] }), maybeSingle: async () => ({ data: d === '2026-12-26' ? { rune: 'Kenaz', text: 'Text.', lang: 'en' } : null }) }; return q; };
      _rodNacteno = ''; _rodPaint(); await new Promise((r) => setTimeout(r, 120)); const vecer = _rodMa; den = '2026-12-27'; document.dispatchEvent(new Event('visibilitychange')); await new Promise((r) => setTimeout(r, 120)); const po = _rodMa;
      rodOtevri(); for (let i = 0; i < 12 && _rodStav !== 'tah'; i++) await new Promise((r) => setTimeout(r, 50)); const v = [vecer, po, activeAppTab, _rodStav]; _rodNaStav('uvod'); showAppTab('runar'); _rodSmi = smi; _rodDnes = dnes; sb.from = od; return v.join(); })()`);
    rekni(rano === 'true,false,runeday,tah', 'appka otevřená přes půlnoc ráno nabídne novou runu dne a tlačítko vede rovnou k tahu', rano);
    // Mřížka podle výšky: starší iPhone v prohlížeči i z plochy, malý Android, nízké okno — tlačítko pod runami je vždy na obrazovce
    const mriz = []; for (const [w, h] of [[375, 553], [375, 647], [360, 560], [320, 454], [1280, 620]]) for (const j of ['en', 'is']) { await ev(`_rodNaStav('uvod'); 1`);   // změna velikosti ve stavu „tah“ mřížku přepočítá sama a chybu by zakryla
     
      await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 1000 }); await sleep(120); await ev(`setLang('${j}'); showAppTab('runeday'); rodMrizka(); _rodNaStav('tah'); 1`); await sleep(60);
      const m = await ev(`(() => { const b = document.getElementById('rod-random').getBoundingClientRect(), r = [...document.querySelectorAll('#rod-grid .rb')].map((e) => e.getBoundingClientRect()); return [Math.round(b.bottom), r.length, Math.round(document.querySelector('#rod-grid .rb-svg').getBoundingClientRect().height), Math.round(Math.max(...r.map((x) => x.bottom)) - b.top)]; })()`);
      if (m[0] > h || m[1] !== 25 || m[2] < 33 || (h > 600 && m[3] > 0)) mriz.push(w + '×' + h + ' ' + j + ' ' + m.join('/')); }
    // přepnutí jazyka uprostřed tahu: islandská mřížka je vyšší a poslední řada nesmí zajet pod tlačítko
    await ev(`_rodNaStav('uvod'); 1`); await cmd('Emulation.setDeviceMetricsOverride', { width: 390, height: 780, deviceScaleFactor: 1, mobile: true }); await sleep(120); await ev(`setLang('en'); rodMrizka(); _rodNaStav('tah'); setLang('is'); 1`); await sleep(60);
    const pod = await ev(`Math.round(Math.max(...[...document.querySelectorAll('#rod-grid .rb')].map((e) => e.getBoundingClientRect().bottom)) - document.getElementById('rod-random').getBoundingClientRect().top)`);
    if (pod > 0) mriz.push('po přepnutí do IS poslední řada ' + pod + ' px pod tlačítkem');
    await telefon(); await ev(`setLang('en'); _rodNaStav('uvod'); showAppTab('runar'); 1`); await sleep(60);
    rekni(!mriz.length, 'tah runy dne se vejde na starší iPhone, malý Android i do nízkého okna, „Let the runes decide“ je vždy vidět', mriz.join(' · '));
    await ev(`currentUser.email = ADMIN_EMAILS[0]; updateAuthUI(); updateTabVisibility(); 1`);
    rekni(await ev(`treeVisibleFor() === false && !document.getElementById('atab-tree')`), 'strom v appce nikdo nevidí, ani admin');
    rekni(await ev(`[...document.querySelectorAll('.nav-polozka')].filter((b) => b.getClientRects().length).length`) === 5, 'admin má v nabídce týchž pět položek'); await ev(`currentUser.email = 'x@example.invalid'; updateAuthUI(); 1`);

    poj.krok('text na střed a zlatá linka');   // owner 2026-12-30 (W-44): pod runou nebo nadpisem uprostřed je i text uprostřed, co začíná vlevo, zůstává vlevo
    const osa = await ev(`(() => { const d = document.createElement('div'); d.style.width = '328px'; d.innerHTML = '<div class="layer1"><p class="jcard-text">a</p></div><p class="jcard-text">a</p><div class="j-month">MAY</div><div class="coll-detail-sep"></div><div class="coll-rune-text"><p>a</p></div><button class="j-row">a</button>'; document.body.appendChild(d);
      const z = (e) => getComputedStyle(e).textAlign, q = (s) => d.querySelector(s), i = (x) => document.getElementById(x), stred = [q('.layer1 .jcard-text'), q('.coll-rune-text p'), i('out-short'), i('s3-out'), i('s9-out'), i('cd-shape'), i('cd-audio-text'), i('tree-reading-text'), i('read-guide').querySelector('p')].map(z), vlevo = [q(':scope > .jcard-text'), q('.j-row'), i('ask-answer')].map(z);
      const linky = [q('.j-month'), q('.coll-detail-sep')].map((e) => { const r = e.getBoundingClientRect(), o = d.getBoundingClientRect(); return [Math.round(r.width), Math.round((r.left + r.right) / 2 - (o.left + o.right) / 2)]; }); d.remove(); return [stred.every((x) => x === 'center'), !vlevo.includes('center'), linky.every((x) => x[0] === 264 && Math.abs(x[1]) <= 1), stred, vlevo, linky]; })()`);
    rekni(osa[0] && osa[1], 'text pod runou uprostřed stojí na střed, i návod; řádky deníku a odpověď Asku vlevo', JSON.stringify(osa));
    rekni(osa[2], 'zlatá linka u měsíce a v Kolekci: 264 px a uprostřed', JSON.stringify(osa[5]));

    poj.krok('čtení zůstává');
    await ev(`(async () => { showAppTab('reading'); resetReader(); _readingMode = 'mine'; startReading(); readerRune = RUNES[0]; window.__cteni = readRune(); return 1; })()`);
    await ev(`window.__psano = () => [...document.querySelectorAll('#out-short span')].filter((x) => x.matches('.word.on')).map((x) => x.textContent).join('').length; window.__skryto = () => !!document.querySelector('#out-short .word:not(.on)'); 1`);
    await az(`__psano() > 20`, 6000);
    const rozepsano = await ev(`__psano()`);
    // text na střed: rozepsaný řádek se s dalším slovem nesmí posunout do stran
    const drzi = await ev(`(async () => { const s = document.querySelector('#out-short span'), a = s.getBoundingClientRect(), v = document.getElementById('out-short').offsetHeight; const n = __psano(); await new Promise((r) => setTimeout(r, 250)); const b = s.getBoundingClientRect(); return [__psano() > n, Math.abs(a.left - b.left) < 1, document.getElementById('out-short').offsetHeight === v, getComputedStyle(document.getElementById('out-short')).textAlign]; })()`);
    rekni(drzi[0] && drzi[1] && drzi[2] && drzi[3] === 'center', 'výklad se píše na střed a s dalším slovem se nic neposune', JSON.stringify(drzi));
    await tah(290, 500, 90, 505); const mimo = await kde();
    // Člověk je v deníku odrolovaný: nahoře na stránce by chybný posun (na 0) vidět nebyl
    await stoji(); await ev("document.getElementById('apane-journal').style.minHeight = '2400px'; window.scrollTo({ top: 600, behavior: 'instant' }); 1"); const bezi = await ev(`__skryto()`);
    await ev('window.__cteni.then(() => 1)'); await ev('_ukazVyklad(); 1'); await sleep(900); const posun = await ev('window.scrollY');   // _ukazVyklad = výklad právě dorazil (stránku posouvá on, ne konec psaní)
    await ev("document.getElementById('apane-journal').style.minHeight = ''; 1"); await nahoru();
    await tah(90, 420, 290, 425);
    const zpet = await ev(`[activeAppTab, document.getElementById('out-short').textContent.replace(/\\s+/g, ' ').trim().length, !!document.getElementById('out-short').getClientRects().length]`);
    rekni(mimo === 'journal' && zpet[0] === 'reading' && zpet[1] >= TEXT.length - 5 && zpet[2], 'čtení, od kterého člověk odejde, zatímco se píše (' + rozepsano + ' znaků), je po návratu celé', JSON.stringify([mimo, zpet, TEXT.length]));
    rekni(bezi && Math.abs(posun - 600) < 2, 'výklad, který dorazí a dopíše se jinde, nehýbe obrazovkou, na které člověk právě je', posun + ' místo 600, psalo se ještě: ' + bezi);
    await ev("showAppTab('runar'); showAppTab('reading'); 1"); rekni(await ev(`!!document.getElementById('out-short').getClientRects().length`), 'hotové čtení zůstane i přes Rúnarovu obrazovku');

    poj.krok('Aa');
    await sleep(300);
    rekni(await ev(`!!document.getElementById('aa-btn').getClientRects().length`), 'u čtení je „Aa“');
    await tukNa('#aa-btn'); rekni(await ev(`!document.getElementById('aa-okno').hidden`), 'ťuknutí na „Aa“ otevře panel');
    const px = `['#out-short', '#nav-nazev', '#start-over-btn'].map((q) => getComputedStyle(document.querySelector(q)).fontSize)`, p0 = await ev(px);
    const os0 = await ev(`(() => { const r = document.getElementById('aa-f').getBoundingClientRect(); return [r.left + 8, r.right - 4, r.top + r.height / 2]; })()`);
    await tah(os0[0] + (os0[1] - os0[0]) * 0.4, os0[2], os0[1], os0[2]); const p1 = await ev(px);
    rekni(await kde() === 'reading' && p1[0] === '21px' && p1[1] === p0[1] && p1[2] === p0[2], '„Aa“ tažením zvětší jen text ke čtení a obrazovku neposune', p0 + ' → ' + p1);
    await tukNa('#aa-done'); rekni(await ev(`document.getElementById('aa-okno').hidden && !document.querySelector('#br-ov.on')`), 'DONE panel zavře a nic jiného nespustí');   // tlačítko hlášení leželo přes DONE
    const vyklady = await ev(`(async () => { const v = [], sl = (ms) => new Promise((r) => setTimeout(r, ms));
      const VY = [['norns', 's3-norns-lbl', 's3-out', 'spread3-output', 3], ['kriz', 's5-kriz-lbl', 's5-out', 'spread5-output', 5], ['horseshoe', 's7-horseshoe-lbl', 's7-out', 'spread7-output', 7], ['yggdrasil', 's9-yggdrasil-lbl', 's9-out', 'spread9-output', 9]];
      for (const [jm, lbl, out, box, n] of VY) { _hideAllSpreadOutputs(); document.getElementById('single-layer1').style.display = 'none'; document.getElementById('reader-output').style.display = 'block'; document.getElementById(box).style.display = 'block'; document.getElementById(out).textContent = ${JSON.stringify(TEXT)}.repeat(4);
        _spreadMode = jm; _hdr = { lblId: lbl, outId: out, runes: RUNES.slice(0, n), single: false, cast: null }; _paintReadingHeader(); window.scrollTo(0, 700); await sl(60);
        if (document.getElementById(lbl).getBoundingClientRect().bottom > 0) v.push(jm + ': řada run drží nahoře i bez hlasu (T-46)');
        _vtBezi(true); _aaStav(); await sl(250);
        const b = document.getElementById('aa-btn').getBoundingClientRect(), l = document.getElementById(lbl).getBoundingClientRect(), r = document.getElementById('nav-rada').getBoundingClientRect();
        if (![[8, 12], [22, 20], [34, 30]].every((q) => document.elementFromPoint(b.left + q[0], b.top + q[1]) === document.getElementById('aa-btn'))) v.push(jm + ': na „Aa“ nejde ťuknout (' + [[8, 12], [22, 20], [34, 30]].map((q) => { const e = document.elementFromPoint(b.left + q[0], b.top + q[1]); return e ? e.tagName + '#' + e.id + '.' + e.className : 'nic'; }) + ')');
        if (l.top < r.bottom - 1.5) v.push(jm + ': přilepená řada run leží pod řádkem se šipkou (' + Math.round(l.top) + ' < ' + Math.round(r.bottom) + ')'); }
      return v; })()`);
    rekni(await ev(`/^.?Literata/.test(getComputedStyle(document.getElementById('s9-out')).fontFamily) && document.fonts.check('18px Literata')`), 'text ke čtení je písmem Literata');
    rekni(!vyklady.length, 've výkladech je „Aa“ volné a řada run, přilepená jen za hlasu, stojí pod řádkem se šipkou', vyklady.join(' · '));
    await nacti('');
    rekni(await ev(`getComputedStyle(document.getElementById('out-short')).fontSize`) === '21px', 'velikost z „Aa“ platí i po novém otevření'); await ev('aaZpet(); 1');
    rekni(await ev(`(showAppTab('reading'), _aaStav(), !document.getElementById('aa-btn').getClientRects().length)`), 'u formuláře „Aa“ není');

    poj.krok('počítač');
    await cmd('Emulation.setTouchEmulationEnabled', { enabled: false });
    await cmd('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
    await nacti(VI + "localStorage.removeItem('runar_pismo');"); await ev(PRIHLAS); await ev("showAppTab('runar'); 1");
    const klavesa = async (k) => { for (const type of ['keyDown', 'keyUp']) await cmd('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: k === 'ArrowRight' ? 39 : 37 }); await sleep(60); };
    const mys = async (sel) => { const s = await stred(sel); if (!s) throw new Error('není na co kliknout: ' + sel); for (const type of ['mousePressed', 'mouseReleased']) await cmd('Input.dispatchMouseEvent', { type, x: s[0], y: s[1], button: 'left', clickCount: 1 }); await sleep(330); };
    await klavesa('ArrowRight'); const k1 = await kde(); await klavesa('ArrowLeft'); await klavesa('ArrowLeft'); const k2 = await kde();
    rekni(k1 === 'reading' && k2 === 'runeday', 'klávesy se šipkami jdou kruhem', k1 + ' ' + k2);
    await mys('#nav-dal'); await mys('#nav-dal'); rekni(await kde() === 'reading', 'tlačítko › jde dál');
    await ev("document.getElementById('r-name') && document.getElementById('r-name').focus(); 1"); await klavesa('ArrowRight'); rekni(await kde() === 'reading', 'při psaní v poli šipky obrazovku nemění'); await ev('document.activeElement.blur(); 1');
    await mys('#nav-sipka'); await mys('#nav-pin');
    await nacti(''); await ev(PRIHLAS); await sleep(200);
    const pin = await ev(`(() => { const l = document.querySelector('.topbar').getBoundingClientRect(), i = document.querySelector('.hero-portrait-wrap img').getBoundingClientRect(), n = document.getElementById('nav-nab').getBoundingClientRect();
      const y = new Set([...document.querySelectorAll('.nav-polozka')].filter((b) => b.getClientRects().length).map((b) => Math.round(b.getBoundingClientRect().top)));
      return { drzi: _navLista().classList.contains('nav-pripnuto'), vRade: y.size === 1, vyska: Math.round(n.height), vListe: n.bottom <= l.bottom + 1 && n.top >= document.querySelector('.topbar-inner').getBoundingClientRect().bottom - 1, runarOd: Math.round(i.top - l.bottom), runarDo: Math.round(innerHeight - i.bottom), rada: getComputedStyle(document.getElementById('nav-rada')).visibility }; })()`);
    rekni(pin.drzi && pin.vRade && pin.vyska === 46 && pin.vListe && pin.runarOd >= -1 && pin.runarDo >= -1 && pin.rada === 'hidden', 'připnutá nabídka: pamatuje se, jeden řádek 46 px, nahradí řádek se šipkou a Rúnar je vidět celý', JSON.stringify(pin));
    await mys('#atab-liferune'); const obsah = await ev(`(() => { const p = document.getElementById('apane-liferune'), t = [...p.querySelectorAll('*')].find((e) => e.children.length === 0 && e.textContent.trim() && e.getClientRects().length); return t ? Math.round(t.getBoundingClientRect().top - document.querySelector('.topbar').getBoundingClientRect().bottom) : -999; })()`);
    rekni(await kde() === 'liferune' && obsah >= 0, 'obsah začíná pod připnutou nabídkou', String(obsah));
    await mys('#atab-collection'); await sleep(200);
    const dve = await ev(`(() => { const g = document.getElementById('coll-grid').getBoundingClientRect(), d = document.getElementById('coll-detail').getBoundingClientRect(), b = [...document.querySelectorAll('.coll-cell *')].filter((e) => e.scrollWidth > e.clientWidth + 1 && e.clientWidth); return [d.width > 400, d.left >= g.right, Math.abs(d.top - g.top) < 2, d.right <= innerWidth, document.querySelector('#cd-tema .tema-jmeno').textContent, b.length]; })()`);
    await mys('.coll-cell[data-rune="Isa"]'); const isa = await ev(`document.querySelector('#cd-tema .tema-jmeno').textContent`);
    rekni(dve.slice(0, 4).every(Boolean) && dve[4] === 'Fehu' && dve[5] === 0 && isa === 'Isa', 'Kolekce na počítači: runy vlevo, vysvětlení vpravo, napoprvé otevřená první runa', JSON.stringify(dve) + ' ' + isa);

    rekni(!exc.length, 'bez chyb JS', exc.map((x) => (x.exception && x.exception.description || x.text || '').split('\n')[0]).join(' | ').slice(0, 300));
  } catch (e) { rekni(false, 'kontrola se nedokončila', String(e && e.message || e).slice(0, 260)); }
  const dialogy = poj ? poj.hotovo() : [];
  if (dialogy.length) rekni(false, 'stránka otevřela dialog', dialogy.join(' · '));
  try { proc.kill(); } catch (e) {}
  srv.close();
  setTimeout(() => {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
    console.log(fail ? 'FAIL  pohyb do stran: ' + fail + ' selhalo' : 'OK    pohyb do stran, nabídka, „Aa“ a připnutí fungují');
    process.exit(fail ? 1 : 0);
  }, 300);
})();
