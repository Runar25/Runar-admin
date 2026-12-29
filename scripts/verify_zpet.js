// verify_zpet.js — ‹ BACK, tlačítko zpět telefonu a jednotná podoba run ve skutečném prohlížeči. Smoke ㋂.
//
// Proč (DECISIONS 2026-12-26 (7), 2026-12-27 (1); owner: „chtel bych ho videt porad … dostavame hloubeji a je potreba navrat … zkontrluj ze mame
// vse stejne“): ‹ BACK stojí v řádku se šipkou všude, kde je člověk hlouběji, a tlačítko zpět telefonu dělá totéž. Rozbije-li se to potichu,
// člověk uvízne v runě, zpět telefonu ho vyhodí z appky, nebo přijde o zaplacené čtení, od kterého odešel, zatímco se psalo.
// Jak: Chrome bez okna, 360 × 640 s dotykem a 1280 × 720. Krok zpět telefonu = history.back() (vyvolá totéž popstate). Supabase blokovaná,
// účet, čtení i runa dne podvržené jen v prohlížeči.
// Neumí: gesto zpět na skutečném telefonu (to zkouší člověk) a vzhled proti modelu; hlídá jen rozměry, které zadání určilo.
//   node scripts/verify_zpet.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fail = 0;
const rekni = (ok, popis, info) => { if (ok) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis + (info !== undefined ? ' — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); } };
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
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zpet-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  let poj = null;
  try {
    let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) {} }
    const pg = (await (await fetch('http://127.0.0.1:' + dp + '/json/list')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
    let id = 0; const wait = {}, exc = [];
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method === 'Runtime.exceptionThrown') exc.push(d.params.exceptionDetails); };
    poj = require('./utils/prohlizec_pojistky').zabezpec({ ws, proc, jmeno: '‹ BACK a krok zpět', limitS: 150 });
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => { const r = await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true, userGesture: true }); const x = r.result || {};
      if (x.exceptionDetails) throw new Error(((x.exceptionDetails.exception || {}).description || x.exceptionDetails.text || '').slice(0, 200) + ' v: ' + e.slice(0, 90)); return (x.result || {}).value; };
    const az = async (e, ms) => { for (let i = 0; i < (ms || 3000) / 50; i++) { if (await ev(e)) return true; await sleep(50); } return false; };
    const klik = async (sel) => { await ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) throw new Error('není na co kliknout: ' + ${JSON.stringify(sel)});
      const r = e.getBoundingClientRect(), n = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (r.top >= 0 && r.bottom <= innerHeight && n && !e.contains(n) && !n.contains(e)) throw new Error('na ' + ${JSON.stringify(sel)} + ' leží ' + (n.id || n.className)); if (e.click) e.click(); else e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); return 1; })()`); await sleep(60); };
    const vidim = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; })()`);
    const vlozeno = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return false; const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1 && r.left >= -1 && r.right <= innerWidth + 1; })()`);
    const klid = async () => { await sleep(80); await az('!_hist.uklid', 1500); await sleep(60); };   // úklid kroku v historii je opožděný
    const jdi = async (o) => { await ev(`navJdi('${o}'); 1`); await az(`activeAppTab === '${o}' && !document.querySelector('.nav-vedle,.nav-jede')`, 2000); await klid(); };   // z nabídky: obrazovka přijede ze strany
    const zpetTelefonu = async () => { await klid(); await ev('history.back(); 1'); await klid(); };
    const sirka = (w, h, mobile) => cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile });
    const PRIPRAV = `(() => { syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = async function () {}; _rodSmi = _rodVidet = function () { return !!currentUser; }; _rodNacti = async function () {}; _rodPushNacti = function () {};
      window.__odp = { text: ${JSON.stringify(TEXT)}, reading_id: 'x' }; window.__pust = null; window.__drz = false;
      callProxy = function () { return window.__drz ? new Promise((ok) => { window.__pust = () => ok(window.__odp); }) : Promise.resolve(window.__odp); };
      currentUser = { id: 'zpet', email: 'x@example.invalid' }; userTier = 'premium'; isTester = true; testerConsentAt = '2026-10-01'; userName = profileName = 'Kuky'; userCredits = 9; profileLoaded = true; updateAuthUI(); updateBanners(); updateUIText(); return 1; })()`;
    const nabehla = async () => { if (!await az(`typeof navJdi === 'function' && document.readyState === 'complete' && !document.documentElement.classList.contains('uvod')`, 14000)) throw new Error('appka nenaběhla'); };
    const nacti = async () => { await cmd('Page.navigate', { url: URL }); await sleep(150); await nabehla(); await ev(PRIPRAV); };
    await cmd('Page.enable'); await cmd('Runtime.enable'); await sirka(360, 640, true); await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await cmd('Page.addScriptToEvaluateOnNewDocument', { source: "try{localStorage.setItem('runar_wts_seen','1');localStorage.setItem('runar_nabidka_videl','1');localStorage.setItem('runar_lang','en');}catch(e){}" });
    await nacti();

    poj.krok('na obrazovkách samých');
    const nahore = []; for (const o of ['runar', 'reading', 'journal', 'collection', 'liferune', 'runeday']) { await ev(`showAppTab('${o}'); 1`); await sleep(60); if (await vidim('#nav-back')) nahore.push(o); }
    rekni(!nahore.length, 'na šesti obrazovkách samých ‹ BACK není', nahore);
    await ev("showAppTab('reading'); 1"); await sleep(60);
    const otaz = await ev(`(() => { const l = document.getElementById('area-lbl'), k = () => l.querySelector('.hint-tgl'), h0 = l.getBoundingClientRect().height, y0 = document.getElementById('area-pills').getBoundingClientRect().top;
      const znak = getComputedStyle(k(), '::after').content; k().click(); const veta = l.querySelector('.hint-veta'), po = document.getElementById('area-pills').getBoundingClientRect().top; document.querySelector('[data-hint=seek]').click();
      const v = [znak, !!veta && veta.textContent.length > 5, Math.abs(po - y0) <= 1, document.querySelectorAll('.hint-veta').length, !document.getElementById('hb-btn')]; toggleFormHint('seek'); return JSON.stringify(v); })()`);
    rekni(otaz === '["\\"?\\"",true,true,1,true]', '„?“ u popisku se ťuknutím promění ve větu v tomtéž řádku, nic se neposune a otevřená je jen jedna', otaz);

    poj.krok('Kolekce');
    await ev("showAppTab('collection'); 1"); await sleep(120); await ev('window.scrollTo(0, 160); 1'); await sleep(60);
    const y0 = await ev('window.scrollY');
    await klik('#coll-grid [data-rune="Tiwaz"]');
    rekni(await vidim('#cd-tema') && !await vidim('#coll-grid') && await ev('window.scrollY') === 0, 'na telefonu ťuknutá runa zabere celou obrazovku a začíná nahoře');
    // Runa vystoupí z mřížky (2026-12-28, T-36): let je jen kresba navíc. Po něm nesmí nic zbýt a kámen na stojanu musí být vidět; ťuknutí ho utne.
    const let_ = () => ev(`[document.querySelectorAll('.coll-let').length, document.querySelectorAll('.coll-otisk').length > 0, [...document.querySelectorAll('#cd-rack svg, #coll-grid svg')].filter((e) => e.style.visibility === 'hidden').length].join()`);
    const leti = await let_(); await sleep(900); const poLetu = await let_();
    rekni(leti === '1,true,1' && poLetu === '0,false,0', 'runa vystoupí z mřížky a po letu nezůstane nic navíc', [leti, poLetu]);
    await ev('closeCollDetail(); 1'); const domu = await let_(), yZpet = await ev('window.scrollY'); rekni(Math.abs(yZpet - y0) < 2, '‹ BACK vrátí do mřížky na totéž místo', [yZpet, y0]); await ev(`document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); 1`); const utnuto = await let_();
    rekni(domu === '1,true,1' && utnuto === '0,false,0' && await vidim('#coll-grid'), '‹ BACK: runa letí zpět do mřížky a ťuknutí let utne', [domu, utnuto]);
    await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await ev('window.scrollTo(0, 160); 1'); await klik('#coll-grid [data-rune="Tiwaz"]');
    rekni(await let_() === '0,false,0' && await vidim('#cd-tema'), 'při omezeném pohybu se runa otevře bez letu'); await cmd('Emulation.setEmulatedMedia', { features: [] });
    rekni(await vidim('#nav-back') && await ev(`document.activeElement.id`) === 'nav-back', '‹ BACK se ukáže a drží zaměření');
    const temaK = await ev(`(() => { const p = document.querySelector('#coll-detail'), k = [...document.querySelectorAll('#cd-rack div')].find((d) => d.lastChild.textContent === 'Tiwaz').firstChild.getBoundingClientRect(), j = document.querySelector('#cd-tema .tema-jmeno'), jr = j.getBoundingClientRect();
      return [Math.round(k.width), j.textContent, jr.top > k.bottom, Math.abs(k.left + k.width / 2 - innerWidth / 2) < 2, p.querySelectorAll('.coll-rune-text p').length, getComputedStyle(p.querySelector('.coll-otazka')).fontStyle]; })()`);
    rekni(temaK.join() === '104,Tiwaz,true,true,4,italic', 'otevřená runa: velký kámen uprostřed, jméno pod ním, čtyři odstavce, poslední je otázka', temaK);
    await ev('window.scrollTo(0, 9999); 1'); await sleep(60);
    rekni(await vlozeno('#nav-back') && await ev('window.scrollY') > 100, '‹ BACK je vidět i dole na stránce');
    // Stojan run (2026-12-27, W-16): prst na kamenech otáčí runy, ne obrazovky; text až po ustálení
    await ev('window.scrollTo(0, 0); 1'); await sleep(60);
    const stoj = () => ev(`(() => { const v = [...document.querySelectorAll('#cd-rack div')].filter((d) => d.style.display !== 'none' && +d.firstChild.style.opacity > .5).map((d) => [d.firstChild.getBoundingClientRect().left, d.lastChild.textContent]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).join();
      return [activeAppTab, document.querySelector('#cd-tema .tema-jmeno').textContent, activeCollRune.n, document.getElementById('cd-rune-text').textContent.includes(UI_TEXT[lang].coll_rune[activeCollRune.n][0]), v, document.getElementById('cd-rack').getAttribute('aria-valuetext')].join(' '); })()`);
    const ustal = () => az(`_stojan.cil === null && !_stojan.tah && !document.querySelector('#cd-body.swap')`, 2500);
    const dotyk = (type, x, y) => cmd('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    const tah = async (odkud, kam, y) => { await dotyk('touchStart', odkud, y); for (let k = 1; k <= 6; k++) { await dotyk('touchMove', odkud + (kam - odkud) * k / 6, y); await sleep(16); } await sleep(120); };
    const yS = await ev(`Math.round(document.getElementById('cd-rack').getBoundingClientRect().top + 80)`), kroku = await ev('history.length');
    await tah(250, 130, yS); const uprostred = await ev(`[document.querySelector('#cd-tema .tema-jmeno').textContent, activeCollRune.n].join()`); await dotyk('touchEnd'); await ustal();
    const s1 = await stoj(); rekni(uprostred === 'Berkana,Tiwaz' && s1 === 'collection Berkana Berkana true Tiwaz,Berkana,Ehwaz Berkana', 'tah po kamenech otočí na další runu: jméno hned, text po ustálení, záložka se nemění', [uprostred, s1]);
    const xL = await ev(`Math.round([...document.querySelectorAll('#cd-rack div')].find((d) => d.lastChild.textContent === 'Tiwaz').firstChild.getBoundingClientRect().left + 20)`);
    await dotyk('touchStart', xL, yS); await dotyk('touchEnd'); await ustal(); const s2 = await stoj(); rekni(/^collection Tiwaz Tiwaz true/.test(s2), 'ťuknutí na sousední kámen ho vybere', s2);
    await ev(`openCollDetail(RUNES[RUNES.length - 1]); document.getElementById('cd-rack').focus(); 1`); await sleep(60);
    await cmd('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }); await ustal();
    const s3 = await stoj(); rekni(/^collection Fehu Fehu true Blank,Fehu,Uruz Fehu$/.test(s3) && await ev(`document.activeElement.id`) === 'cd-rack', 'šipka otočí z poslední runy na první, zaměření zůstane na stojanu', s3);
    const skok = await ev(`(() => { const y = () => document.getElementById('cd-shape').getBoundingClientRect().top; const v = RUNES.map((r, i) => { _stojan.p = i; _stojanKresli(); return Math.round(y()); }); _stojan.p = 0; _stojanKresli(); return [...new Set(v)].length; })()`);
    rekni(skok === 1 && await ev('history.length') === kroku && await ev('document.documentElement.scrollWidth <= innerWidth'), 'při otáčení text pod stojanem neskáče, nepřibývají kroky zpět a stránka nejde do stran', skok);
    await klik('#nav-back'); await klid();
    rekni(await vidim('#coll-grid') && !await vidim('#cd-tema') && !await vidim('#nav-back') && await vlozeno('#coll-grid [data-rune="Fehu"]') && await ev(`document.activeElement.dataset.rune`) === 'Fehu', '‹ BACK vrátí do mřížky k runě, u které člověk na stojanu skončil', await ev('window.scrollY'));
    for (let i = 0; i < 2; i++) { await klik('#coll-grid [data-rune="Isa"]'); await zpetTelefonu();
      rekni(await vidim('#coll-grid') && !await vidim('#cd-tema') && await ev('activeAppTab') === 'collection' && await ev('location.pathname').then((p) => /reader/.test(p)), 'tlačítko zpět telefonu runu zavře a appku nechá otevřenou (' + (i + 1) + '×)'); }
    await klik('#coll-grid [data-rune="Isa"]'); await ev('openJourney(); 1'); await zpetTelefonu();
    rekni(!await ev(`!!document.querySelector('.modal-overlay.open')`) && await vidim('#cd-tema'), 'krok zpět zavře nejdřív okno nad runou, runa zůstane');
    await zpetTelefonu(); rekni(await vidim('#coll-grid'), 'další krok zpět vrátí do mřížky');
    await klik('#coll-grid [data-rune="Isa"]'); await jdi('journal');
    rekni(!await vidim('#nav-back') && await ev('!_hist.krok && !(history.state && history.state.hloub)'), 'odchod na jinou obrazovku krok navíc v historii uklidí');
    await jdi('collection'); rekni(await vidim('#nav-back') && await vidim('#cd-tema'), 'po návratu na Kolekci je runa pořád otevřená a ‹ BACK s ní');
    await ev("navJdi('collection'); 1"); await klid(); rekni(await vidim('#coll-grid') && !await vidim('#nav-back'), 'ťuknutí na RUNES COLLECTION v nabídce otevřenou runu zavře');
    await ev(`collAudioMap = { Isa: { en: [{ text: 'spoken words', audio_url: 'data:audio/mpeg;base64,' }] } }; _collNacteno = true; 1`); await klik('#coll-grid [data-rune="Isa"]');
    const h1 = await ev(`[document.getElementById('cd-audio-player').innerHTML, document.getElementById('cd-audio-text').textContent].join('')`); const h0 = await vidim('#cd-voice-btn'); await klik('#cd-voice-btn');
    rekni(h0 && h1 === '' && await vidim('#cd-audio-player .svp') && await ev(`document.getElementById('cd-audio-text').textContent`) === 'spoken words' && !await vidim('#cd-voice-btn'), 'hlas runy: napřed jen tlačítko, přehrávač a mluvený text až po ťuknutí', [h0, h1]);
    const sv = await ev(`(() => { const r = (i) => document.getElementById(i).getBoundingClientRect(), s = r('coll-sv'), t = r('cd-audio-text'); return s.height > 3 * s.width && s.left > t.left + 100 && s.right <= innerWidth && t.width > 100; })()`); rekni(sv, 'svíčka runy stojí svisle vpravo od mluveného textu');
    await klik('#nav-back'); rekni(await ev(`document.getElementById('cd-audio-player').innerHTML === ''`), '‹ BACK hlas runy zastaví'); await klid();
    await ev("currentUser = null; userTier = 'free_trial'; updateAuthUI(); _kresliKolekci(); 1"); await klik('#coll-grid [data-rune="Fehu"]');
    const sous = await ev(`_stojan.runy.map((r) => r.n).join() + ' ' + [...document.querySelectorAll('#cd-rack div')].filter((d) => d.style.display !== 'none').length`); rekni(sous === 'Fehu,Ansuz,Isa,Sowilo,Tiwaz 5', 'návštěvník má na stojanu jen odemčené runy', sous);
    await klik('#nav-back'); await klid(); await ev(PRIPRAV);

    poj.krok('tah a čtení');
    await ev("showAppTab('reading'); resetReader(); _readingMode = 'mine'; document.getElementById('r-question').value = ''; document.querySelector('#reader-setup .pill').click(); startReading(); 1"); await sleep(80);
    rekni(await vidim('#nav-back') && await ev(`document.querySelectorAll('#reader-grid .rb').length`) === 25 && !await ev(`!!document.getElementById('btn-zpet')`), 'v tahu je ‹ BACK v řádku a druhé tlačítko zpět pod mřížkou není');
    await klik('#reader-grid .rb:nth-child(3)'); await zpetTelefonu();
    rekni(await vidim('#reader-setup') && !await vidim('#reader-grid') && await ev(`!!document.querySelector('#reader-setup .pill.on, #reader-setup .pill.sel, #reader-setup .pill.active')`), 'krok zpět z tahu ukáže formulář s vyplněnými volbami');
    await ev('startReading(); 1'); await sleep(60);
    rekni(await ev(`document.getElementById('reader-rune-info').textContent === '' && document.getElementById('btn-speak').disabled && !document.querySelector('#reader-grid .rb.on')`), 'nový tah začíná bez runy z minula');
    await klik('#reader-grid .rb:nth-child(3)'); await sleep(350);
    const vyb = await ev(`(() => { const g = document.getElementById('reader-grid'), k = (n) => g.querySelector('.rb:nth-child(' + n + ') .rb-svg'), o = (e) => +getComputedStyle(e).opacity, p = (i) => getComputedStyle(document.getElementById(i)).position;
      return { on: o(k(3)), jiny: o(k(4)), jmeno: o(g.querySelector('.rb:nth-child(4) .rb-n')), vetsi: k(3).getBoundingClientRect().width / k(4).getBoundingClientRect().width, cist: p('btn-speak'), stin: getComputedStyle(document.getElementById('btn-speak')).boxShadow !== 'none', nahoda: p('btn-random') }; })()`);
    rekni(vyb.on === 1 && vyb.jiny < .6 && vyb.jmeno === 1 && vyb.vetsi > 1.2 && vyb.cist === 'sticky' && vyb.stin && vyb.nahoda === 'static',
      'vybraná runa je větší, ostatní kameny ztmavnou (jména ne) a u okraje drží hlavní tlačítko (W-17)', JSON.stringify(vyb));
    await ev('readRune(); 1'); await az(`document.getElementById('out-short').textContent.replace(/\\s+/g, ' ').trim().length >= ${TEXT.length - 5}`, 15000); await az('!_cteniBezi', 3000);
    rekni(await vidim('#reader-output') && await vidim('#nav-back'), 'u hotového čtení je ‹ BACK');
    const poz = await ev(`(async () => {
      const bg = (e) => getComputedStyle(e).backgroundColor, nic = 'rgba(0, 0, 0, 0)', l = document.getElementById('single-layer1'), v = document.createElement('div');
      v.innerHTML = '<div style="height:900px"></div><div class="vt-lepi" style="top:60px">x</div><div style="height:2400px"></div>'; document.body.appendChild(v);
      const h = v.children[1], y0 = scrollY, na = async (y) => { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); return bg(h); }, y = h.getBoundingClientRect().top + scrollY;
      const o = { cteni: bg(l) === nic, okraj: getComputedStyle(l).paddingLeft, klid: await na(y - 300) === nic, drzi: await na(y + 500) !== nic, zpet: await na(y - 300) === nic };
      v.remove(); scrollTo(0, y0); return o; })()`);
    rekni(poz.cteni && poz.okraj === '0px' && poz.klid && poz.drzi && poz.zpet, 'čtení nemá vlastní podklad ani vnitřní okraj, tvar výkladu ho má, jen dokud je přilepený', JSON.stringify(poz));
    const lr = await ev(`(() => { const d = document.createElement('div'); d.innerHTML = runaTemaHtml(RUNES[4], { nad: t('life_rune_lbl'), puvod: t('tree_lr_origin') }); document.body.appendChild(d);
      const b = d.querySelector('.hint-tgl'), p = d.querySelector('p'), v = () => (p.getClientRects().length > 0) + getComputedStyle(b, '::after').content, o = [v()]; b.click(); o.push(v()); b.click(); o.push(v()); d.remove(); return o.join() + (p.textContent === t('tree_lr_origin')); })()`);
    rekni(lr === 'false"?",true"×",false"?"true', 'původ životní runy je pod „?“: ťuknutí ho ukáže a „?“ změní v „×“, druhé schová (W-18)', lr);
    // Významy runy (hlášení 2026-12-29 3e976e7b, 38c393a0): skutečným ťuknutím, u velké runy řádek pod jménem, ve výkladu řádek pod tvarem; nikde
    // velký kámen v okně a nic nepřekrývá text. Kameny výkladu se pod sebou nedotýkají (76737b42).
    await ev(`(() => { const d = document.createElement('div'); d.id = 'zk-vyznam'; d.style.cssText = 'position:fixed;inset:0;z-index:999;background:#0a0c12;overflow:auto;padding-top:70px;text-align:center';
      d.innerHTML = '<div class="runa-tema">' + runaTemaHtml(RUNES[10], { lore: 'zk-lore' }) + '</div><p id="zk-lore" class="jcard-text">Isa is ice. Its stillness holds.</p><div class="layer1-lbl vt-lepi" id="zk-hlava"></div>';
      document.body.appendChild(d); window.__hdr0 = _hdr; _hdr = { lblId: 's5-kriz-lbl', single: false, runes: RUNES.slice(0, 5), cast: null };
      document.getElementById('zk-hlava').innerHTML = _vtHtml(_hdr.runes.map((r, i) => '<span class="rlbl-glyph" data-rune="' + rn(r) + '" data-kw="' + rk(r) + '" data-seg="' + i + '">' + runeSvg(r, { cls: 'rlbl-stone' }) + '</span>')); return 1; })()`);
    const oknoRuny = `[...document.querySelectorAll('.rune-pop')].some((p) => p.getClientRects().length)`;
    await klik('#zk-vyznam .tema-kamen'); await sleep(80);
    const v1 = await ev(`({ n: document.querySelectorAll('#zk-vyznam .tema-vyznam .rune-pop-kw-item').length, okno: ${oknoRuny} })`);
    await klik('#zk-vyznam .rune-pop-kw-item:nth-child(2)'); await sleep(60); const v2 = await ev(`(document.querySelector('#zk-lore .kw-hl') || {}).textContent`);
    await klik('#zk-vyznam .tema-kamen'); await sleep(60); const v3 = await ev(`document.querySelectorAll('#zk-vyznam .tema-vyznam').length`);
    rekni(v1.n === 5 && !v1.okno && v2 === 'stillness' && v3 === 0, 'ťuknutí na velkou runu ukáže významy pod jménem, význam rozsvítí místo v textu, druhé ťuknutí je schová', JSON.stringify([v1, v2, v3]));
    await klik('#zk-hlava .vt-p3 .rlbl-glyph'); await sleep(80);
    const v4 = await ev(`(() => { const r = document.querySelector('#zk-hlava .vt-vyznam'), k = [...document.querySelectorAll('#zk-hlava .rlbl-stone')].map((x) => x.getBoundingClientRect()); if (!r) return null;
      const mez = [[1, 0], [0, 2]].map(([a, b]) => k[b].top - k[a].bottom); return { jm: r.firstChild.textContent, kw: r.lastChild.textContent.length > 5, pod: r.getBoundingClientRect().top >= Math.max(...k.map((x) => x.bottom)), okno: ${oknoRuny}, mez: Math.min(...mez) }; })()`);
    rekni(v4 && v4.jm === 'Thurisaz' && v4.kw && v4.pod && !v4.okno && v4.mez >= 6, 've výkladu stojí jméno a významy ťuknuté runy pod tvarem a kameny se pod sebou nedotýkají', JSON.stringify(v4));
    await ev(`_hdr = window.__hdr0; document.getElementById('zk-vyznam').remove(); 1`);
    await klik('#nav-back'); await klid();
    rekni(await vidim('#reader-setup') && !await vidim('#reader-output') && !await vidim('#nav-back'), '‹ BACK z hotového čtení vede na formulář');

    poj.krok('návod z boku');
    const pan = 'navodOtevreny()', cekPan = async (o) => { await az(`navodOtevreny() === ${o} && !_navod.bezi`, 2500); await sleep(60); return await ev(pan) === o; };
    await klik('#read-guide-lbl'); const p1 = await cekPan(true); await klik('#navod-dal'); const p2 = await ev(`document.getElementById('navod-kde').textContent`);
    await zpetTelefonu(); const p3 = await cekPan(false) && await vidim('#reader-setup') && await ev(`activeAppTab`) === 'reading';
    rekni(p1 && p2.indexOf('2 /') === 0 && p3, 'nadpis návodu otevře panel, šipka listuje a tlačítko zpět telefonu panel zavře a zůstane ve čtení', JSON.stringify([p1, p2, p3]));
    await klid(); await klik('#reader-card1-lbl'); await cekPan(true); const p4 = await ev(`!document.getElementById('navod-ritual').hidden && document.getElementById('ritual-box').textContent.length > 50`);
    await ev(`window.__cl = document.elementFromPoint(10, 400); window.__cl.click(); 1`); const p5 = await ev(`window.__cl.id === 'navod-clona'`) && await cekPan(false);
    rekni(p4 && p5, 'BEFORE WE BEGIN otevře druhou záložku a ťuknutí vedle panel zavře', JSON.stringify([p4, p5]));
    await klid(); await ev(`navodOtevri('guide'); 1`); await cekPan(true);
    const tahni = (d) => ev(`(async () => { const l = document.getElementById('navod-list'), p = document.querySelector('#read-guide p'), u = (t, x) => p.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, clientX: x, clientY: 300 }));
      l.setPointerCapture = () => {}; u('pointerdown', 120); for (let i = 1; i <= 8; i++) { u('pointermove', 120 + ${d} * i / 8); await new Promise((r) => setTimeout(r, 40)); } u('pointerup', 120 + ${d}); return 1; })()`);
    await tahni(50); await sleep(350); const p6 = await ev(pan); await tahni(190); const p7 = await cekPan(false);
    rekni(p6 && p7, 'krátké odsunutí prstem panel vrátí, delší ho zavře', JSON.stringify([p6, p7])); await klid();

    poj.krok('čtení, od kterého člověk odešel');
    await ev('window.__drz = true; startReading(); 1'); await sleep(50); await klik('#reader-grid .rb:nth-child(5)'); await ev('readRune(); 1'); await az('!!window.__pust', 3000);
    await klik('#nav-back'); await klid(); const odl = await vidim('#reader-setup');
    await ev('window.__pust(); window.__drz = false; window.__pust = null; 1'); await az('!_cteniBezi', 15000); await sleep(100);
    rekni(odl && await vidim('#reader-output') && await ev(`document.getElementById('out-short').textContent.replace(/\\s+/g, ' ').trim().length`) >= TEXT.length - 5, 'čtení, od kterého člověk odešel ‹ BACK, zatímco se psalo, se po dopsání samo ukáže celé');
    await klik('#nav-back'); await klid();
    await ev(`window.__drz = true; startReading(); 1`); await sleep(50); await klik('#reader-grid .rb:nth-child(5)'); await ev('readRune(); 1'); await az('!!window.__pust', 3000); await klik('#nav-back');
    await ev('startReading(); 1'); await sleep(60); const zpetKCteni = await vidim('#reader-output') && !await vidim('#reader-grid'); await klik('#nav-back');
    rekni(zpetKCteni, 'BEGIN THE READING, zatímco se předchozí čtení píše, vrátí k němu a nezačne druhé');
    await ev(`const o = window.__odp; window.__odp = { error: 'server' }; window.__pust(); window.__drz = false; window.__pust = null; setTimeout(() => { window.__odp = o; }, 400); 1`); await az('!_cteniBezi', 6000); await sleep(450); await klid();
    rekni(await vidim('#reader-setup') && !await vidim('#reader-output') && !await vidim('#nav-back'), 'když se odložené čtení nepovede, zůstane formulář');

    poj.krok('runa dne');
    await ev("showAppTab('runar'); 1"); await sleep(60); await klik('#rod-btn'); await az(`document.querySelectorAll('#rod-grid .rb').length === 25 && _rodStav === 'tah'`, 4000);
    rekni(await ev('activeAppTab') === 'runeday' && await ev(`document.querySelectorAll('#rod-grid .rb').length`) === 25 && await vidim('#rod-grid') && await vidim('#nav-back') && !await ev(`!!document.querySelector('.modal-overlay.open')`), 'tlačítko u Rúnara otevře tah runy dne na obrazovce, ne v okně');
    await ev("_rodNacteno = ''; _rodPaint(); 1"); await sleep(60); rekni(await vidim('#rod-grid'), 'překreslení účtu rozdělaný tah runy dne nezahodí');   // dřív to útok zkoušel jen podle toho, jak rychle odpověděla databáze
    await ev("setLang('is'); 1"); await sleep(120); rekni(await ev(`document.querySelector('#rod-grid .rb:nth-child(3) .rb-n').textContent`) === 'Þurs' && await vidim('#rod-grid'), 'přepnutí jazyka uprostřed tahu přepíše jména run'); await ev("setLang('en'); 1"); await sleep(80);
    await zpetTelefonu(); rekni(await vidim('#rod-pane-btn') && !await vidim('#rod-grid') && !await vidim('#nav-back'), 'krok zpět z tahu runy dne vrátí na její úvod');
    await klik('#rod-pane-btn'); await az(`document.querySelectorAll('#rod-grid .rb').length === 25 && _rodStav === 'tah'`, 4000); await ev(`window.__odp = { error: 'server' }; 1`); await klik('#rod-grid .rb:nth-child(6)'); await sleep(120);
    rekni(await vidim('#rod-pane-btn') && (await ev(`document.getElementById('rod-err').textContent`)).length > 5 && !await ev('_rodBezi'), 'když se runa dne nepovede, je tu hláška a jde to zkusit znovu');
    await klik('#rod-pane-btn'); await az(`document.querySelectorAll('#rod-grid .rb').length === 25 && _rodStav === 'tah'`, 4000); await ev(`window.__odp = { text: ${JSON.stringify(TEXT)}, rune: 'Kenaz', reading_id: 'x' }; 1`); await klik('#rod-grid .rb:nth-child(6)'); await sleep(200);
    const rod = await ev(`[...document.querySelectorAll('#rod-result .tema-jmeno')].map((e) => e.textContent).join() + ' ' + Math.round((document.querySelector('#rod-result .tema-kamen') || { getBoundingClientRect: () => ({}) }).getBoundingClientRect().width)`);
    rekni(rod === 'Kenaz 104' && !await vidim('#rod-about') && !await vidim('#nav-back') && await vidim('#rod-result'), 'text runy dne: velký kámen, jméno pod ním, úvod ani ‹ BACK tu nejsou', rod);

    poj.krok('stejné kameny');
    const kam = {}; const sir = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return e && e.getClientRects().length ? Math.round(e.getBoundingClientRect().width) : 0; })()`);
    const ram = (sel) => ev(`(() => { const s = getComputedStyle(document.querySelector(${JSON.stringify(sel)})); return s.borderTopWidth + s.backgroundColor + s.boxShadow; })()`);
    await ev("showAppTab('collection'); 1"); await sleep(80); kam.kolekce = await sir('#coll-grid .coll-svg'); const r1 = await ram('#coll-grid .coll-cell');
    await ev("showAppTab('reading'); resetReader(); startReading(); 1"); await sleep(80); kam.tah = await sir('#reader-grid .rb-svg'); const r2 = await ram('#reader-grid .rb'); await ev('resetReader(); 1');
    await ev(`readerUser.d = 5; readerUser.m = 5; _lifeRuneText = 'Text.'; _lifeRuneLang = 'en'; showAppTab('liferune'); updateTreeTab(); 1`); await sleep(80); kam.zivotni = await sir('#tree-tema .tema-kamen');
    await ev(`_lifeRuneText = ''; updateTreeTab(); 1`); kam.pred = await sir('#tree-tema-cta .tema-kamen');
    rekni(JSON.stringify(kam) === '{"kolekce":50,"tah":50,"zivotni":104,"pred":104}' && r1 === r2 && r1 === '0pxrgba(0, 0, 0, 0)none', 'kámen v mřížkách 50 px bez rámečku, kámen jako téma 104 px, všude stejně', [kam, r1, r2]);

    poj.krok('dlouhé okno');
    await ev("openJourney(); document.querySelector('.modal-overlay.open .modal').scrollTop = 500; 1"); await sleep(80);
    const okno = await ev(`(() => { const m = document.querySelector('.modal-overlay.open .modal'), x = m.querySelector('.modal-close'), r = x.getBoundingClientRect(), n = document.elementFromPoint(r.left + 22, r.top + 22); return [m.scrollTop > 50, r.top >= m.getBoundingClientRect().top - 1, r.top < m.getBoundingClientRect().top + 40, x === n || x.contains(n), m.scrollWidth <= m.clientWidth]; })()`);
    rekni(okno.every(Boolean), 'křížek dlouhého okna drží v rohu i po sjetí dolů a okno nejde posouvat do stran', okno); await ev("document.querySelector('.modal-overlay.open .modal-close').click(); 1"); await sleep(80);

    // 2026-12-27: křížek s pozadím zakryl konec první věty („Walk“ → „W“); řádek textu ho musí obtéct ve všech oknech
    const KRIZ = `(() => { const v = []; document.querySelectorAll('.modal-overlay').forEach((o) => { const byl = o.classList.contains('open'); o.classList.add('open'); const m = o.querySelector('.modal-close');
      if (m && m.getClientRects().length) { m.parentElement.scrollTop = 0; const k = m.getBoundingClientRect(), w = document.createTreeWalker(m.parentElement, NodeFilter.SHOW_TEXT); let radku = 0;
        for (let t = w.nextNode(); t; t = w.nextNode()) { if (!t.nodeValue.trim() || m.contains(t)) continue; const g = document.createRange(); g.selectNodeContents(t);
          for (const b of g.getClientRects()) { radku++; if (b.width && Math.min(b.right, k.right) - Math.max(b.left, k.left) > 1 && Math.min(b.bottom, k.bottom) - Math.max(b.top, k.top) > 1) v.push(o.id + ' „' + t.nodeValue.trim().slice(0, 30) + '“'); } }
        if (!radku) v.push(o.id + ' bez textu, není co měřit'); window.__oken = (window.__oken || 0) + 1; }
      if (!byl) o.classList.remove('open'); }); return v; })()`;
    const zakryto = []; await ev('window.__oken = 0; 1');
    for (const [w, h, m] of [[360, 640, true], [1280, 720, false]]) { await sirka(w, h, m);
      for (const L of ['en', 'is']) { await ev(`setLang('${L}'); openJourney(); openLine(); openLangSwitchModal('${L === 'en' ? 'is' : 'en'}'); _tcmOtevri(document.getElementById('tester-consent-modal')); 1`); await sleep(100); for (const x of await ev(KRIZ)) zakryto.push(w + ' ' + L + ' ' + x); await ev(`closeJourney(); document.querySelectorAll('.modal-overlay.open').forEach((o) => o.classList.remove('open')); 1`); } }
    const oken = await ev('window.__oken'); await ev("setLang('en'); 1"); await sirka(360, 640, true); await sleep(80);
    rekni(!zakryto.length && oken >= 32, 'křížek v žádném okně nezakrývá text (EN i IS, telefon i počítač)', [oken, zakryto]);

    poj.krok('obnovení stránky v hloubce');
    await ev("showAppTab('collection'); 1"); await sleep(60); await klik('#coll-grid [data-rune="Isa"]'); await klid(); const st = await ev('!!(history.state && history.state.hloub)');
    await cmd('Page.reload'); await sleep(200); await nabehla(); await klid();
    rekni(st && await ev('!(history.state && history.state.hloub) && !_hist.krok') && !await vidim('#nav-back'), 'obnovení stránky u otevřené runy po sobě nenechá krok navíc');

    poj.krok('nápověda a zásady');
    await ev(PRIPRAV); const cteni = await ev(`(() => { const e = document.createElement('div'); e.className = 'out-txt'; document.body.appendChild(e); const s = getComputedStyle(e), v = s.fontSize + s.color + s.lineHeight; e.remove(); return v; })()`);
    for (const [str, sel] of [['runar-help.html', '#s1-body'], ['runar-privacy.html', '#s1-body']]) {
      await ev(`location.href = '${str}'; 1`); await az(`/${str}/.test(location.pathname) && document.readyState === 'complete' && !!document.querySelector('.nav-back')`, 8000); await sleep(150);
      const s = await ev(`(() => { const s = getComputedStyle(document.querySelector('${sel}')); window.scrollTo(0, 900); return s.fontSize + s.color + s.lineHeight; })()`);
      rekni(s === cteni && await vlozeno('.nav-back') && await ev('document.documentElement.scrollWidth <= innerWidth'), str + ': text jako čtení a ‹ BACK drží nahoře', [s, cteni]);
      await klik('.nav-back'); rekni(await az(`/runar-reader/.test(location.pathname) && document.readyState === 'complete'`, 8000), str + ': ‹ BACK vrátí, odkud člověk přišel'); await nabehla();
    }

    poj.krok('počítač');
    await cmd('Emulation.setTouchEmulationEnabled', { enabled: false }); await sirka(1280, 720); await nacti();
    await ev("showAppTab('collection'); 1"); await sleep(120); await klik('#coll-grid [data-rune="Isa"]');
    rekni(await vidim('#coll-grid') && await vidim('#cd-tema') && !await vidim('#nav-back'), 'na počítači je runa vedle mřížky a ‹ BACK není');
    await sirka(700, 720); await sleep(150); rekni(await vidim('#nav-back') && !await vidim('#coll-grid') && await vidim('#cd-tema'), 'po zúžení okna je otevřená runa přes celou obrazovku a ‹ BACK se objeví');
    await sirka(1280, 720); for (let k = 0; k < 20 && (await vidim('#nav-back') || !await vidim('#coll-grid')); k++) await sleep(150);   // zatížený počítač překreslí později
    rekni(!await vidim('#nav-back') && await vidim('#coll-grid'), 'po rozšíření zpátky vedle sebe'); await klid();
    await ev("showAppTab('reading'); 1"); await sleep(80); const n0 = await ev(`(() => { const r = document.getElementById('nav-sipka').getBoundingClientRect(); return r.left + r.width / 2; })()`);
    await ev('resetReader(); startReading(); 1'); await sleep(80);
    const n1 = await ev(`(() => { const r = document.getElementById('nav-sipka').getBoundingClientRect(), b = document.getElementById('nav-back').getBoundingClientRect(); return [r.left + r.width / 2, r.left - b.right, !document.getElementById('nav-dal').getClientRects().length]; })()`);
    rekni(Math.abs(n1[0] - n0) < 2 && n1[1] >= 0 && n1[1] < 60 && n1[2], '‹ BACK je na počítači hned vlevo od názvu, název se nehne a ‹ › zmizí', [n0, n1]);
    await ev('navPripni(); 1'); await sleep(150);
    const pn = await ev(`(() => { const b = document.getElementById('nav-back').getBoundingClientRect(), n = document.getElementById('nav-nab').getBoundingClientRect(), p = [...document.querySelectorAll('.nav-polozka')].filter((e) => e.getClientRects().length)[0].getBoundingClientRect(); return [b.top >= n.top - 1, b.bottom <= n.bottom + 1, b.right < p.left, b.left < 60]; })()`);
    rekni(await vidim('#nav-back') && pn.every(Boolean), 's připnutou nabídkou stojí ‹ BACK na jejím levém kraji', pn);
    await klik('#nav-back'); await klid(); rekni(await vidim('#reader-setup'), 'a vede zpátky');

    rekni(!exc.length, 'bez chyb JS', exc.map((x) => (x.exception && x.exception.description || x.text || '').split('\n')[0]).join(' | ').slice(0, 300));
  } catch (e) { rekni(false, 'kontrola se nedokončila', String(e && e.message || e).slice(0, 260)); }
  const dialogy = poj ? poj.hotovo() : [];
  if (dialogy.length) rekni(false, 'stránka otevřela dialog', dialogy.join(' · '));
  try { proc.kill(); } catch (e) {}
  srv.close();
  setTimeout(() => {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
    console.log(fail ? 'FAIL  ‹ BACK a krok zpět: ' + fail + ' selhalo' : 'OK    ‹ BACK, krok zpět telefonu a jednotné runy fungují (telefon i počítač)');
    process.exit(fail ? 1 : 0);
  }, 300);
})();
