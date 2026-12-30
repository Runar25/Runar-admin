// verify_denik.js — deník ve skutečném prohlížeči: jeden seznam, výběr, otevřený záznam, poznámky k runě dne i ke čtení, limit Rune Seekera.
//
// Proč (DECISIONS 2026-12-26 (4)): deník spojil dvě tabulky do jednoho seznamu a otevřený záznam ho na telefonu nahradí. Co by se rozbilo
// potichu: rozepsaná poznámka zmizí při ‹ BACK nebo překreslení, po ‹ BACK člověk začíná zase nahoře, Rune Seeker uvidí víc (nebo se mu
// deník tváří, že starší čtení nejsou), cizí deník zůstane po odhlášení na obrazovce, obnova relace ukáže „zatím žádná čtení“.
// Jak: Chrome bez okna, telefon 360 × 640 a počítač 1000/1280 px; databáze je podvržená v prohlížeči (sb.from), skutečná je blokovaná.
// Neumí: vzhled proti modelu a hlas (verify_hlas_appka.js E).
//   node scripts/verify_denik.js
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
// Podvržená databáze: 12 čtení po dvou dnech (sudé jednotlivé, liché výklad), runa dne každý den. Řadí a omezuje jako server.
const DB = `(() => {
  const den = (n) => { const d = new Date(Date.now() - n * 864e5), z = (x) => String(x).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
  const TEXT = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once.';
  const cti = []; for (let i = 0; i < 12; i++) cti.push(i % 2
    ? { id: 'r' + i, rune_name: 'NORNS', lang: 'en', short_text: 'ᚲ KENAZ · ᛃ JERA · ᚷ GEBO', deep_text: TEXT, area: 'spread', aol: 'Family & Home', note: null, note_later: null, drawn_at: den(i * 2 + 1) + 'T10:00:00Z' }
    : { id: 'r' + i, rune_name: RUNES[i].n, lang: 'en', short_text: TEXT, deep_text: '', area: 'Career & Creativity', note: null, note_later: null, drawn_at: den(i * 2 + 1) + 'T10:00:00Z' });
  const dny = []; for (let i = 0; i < 30; i++) dny.push({ den: den(i), rune: 'Isa', lang: 'en', text: 'Day ' + i + ' is still.', note: null, note_later: null, created_at: den(i) + 'T07:00:00Z' });
  window.__db = { readings: cti, rune_day: dny }; window.__dotazy = []; window.__zapisy = []; window.__zapisChyba = false;
  sb.from = function (tab) {
    const q = { tab, eq: {}, limit: 0, head: false, upd: null, ceka: window.__ceka || 20 }; window.__dotazy.push(q);
    const p = { select(s, o) { q.sel = s || ''; q.head = !!(o && o.head); return p; }, eq(k, v) { q.eq[k] = v; return p; }, or(v) { q.or = v; return p; }, order() { return p; }, limit(n) { q.limit = n; return p; }, range(a, b) { q.od = a; q.po = b; return p; }, update(v) { q.upd = v; return p; },
      then(ok, ne) { return new Promise((r) => setTimeout(r, q.ceka)).then(() => {
        if (q.upd) { if (window.__zapisChyba) return { error: { message: 'x' } }; if (!window.__db[tab]) return { error: null }; window.__zapisy.push(q); const rad = window.__zapisNic ? null : window.__db[tab].find((d) => tab === 'readings' ? d.id === q.eq.id : d.den === q.eq.den); if (rad) Object.assign(rad, q.upd); return { data: q.sel ? (rad ? [{}] : []) : null, error: null }; }
        if (window.__bezSloupcu && tab === 'readings' && q.sel.indexOf('note') >= 0) return { data: null, error: { code: '42703', message: 'column readings.note does not exist' } };
        const v = q.eq.user_id === 'denik' ? (window.__db[tab] || []) : []; return q.head ? { count: v.length, error: null } : { data: JSON.parse(JSON.stringify(q.limit ? v.slice(0, q.limit) : v.slice(q.od || 0, Math.min(q.po == null ? 1e9 : q.po + 1, (q.od || 0) + 1000)))), error: null }; }).then(ok, ne); } };
    return p; };
  syncFreeBalance = fetchUserProfile = _loadServerLastImage = async function () {}; _rodSmi = function () { return false; }; window.__den = true; _rodVidet = function () { return !!currentUser && window.__den; };
  window.__ucet = (tier, id) => { currentUser = { id: id || 'denik', email: 'x@example.invalid' }; userTier = tier; isTester = false; userName = profileName = 'Kuky'; userCredits = 9; profileLoaded = true; relaceCeka = false; updateAuthUI(); updateBanners(); updateUIText(); return 1; };
  return 1; })()`;

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const URL = 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { rekni(false, 'prohlížeč (Chrome/Edge) nenalezen'); srv.close(); process.exit(1); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'den-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  let poj = null;
  try {
    let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) {} }
    const pg = (await (await fetch('http://127.0.0.1:' + dp + '/json/list')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
    let id = 0; const wait = {}, exc = [];
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method === 'Runtime.exceptionThrown') exc.push(d.params.exceptionDetails); };
    poj = require('./utils/prohlizec_pojistky').zabezpec({ ws, proc, jmeno: 'deník', limitS: 120 });
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => { const r = await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); const x = r.result || {};
      if (x.exceptionDetails) throw new Error(((x.exceptionDetails.exception || {}).description || x.exceptionDetails.text || '').slice(0, 200) + ' v: ' + e.slice(0, 90)); return (x.result || {}).value; };
    const az = async (e, ms) => { for (let i = 0; i < (ms || 3000) / 50; i++) { if (await ev(e)) return true; await sleep(50); } return false; };
    const klik = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) throw new Error('není na co kliknout: ' + ${JSON.stringify(sel)}); e.click(); return 1; })()`);
    const vidim = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !!e && e.getClientRects().length > 0; })()`);
    const radky = () => ev(`[...document.querySelectorAll('#journal-list .j-row')].map((r) => r.getAttribute('data-k'))`);
    const sirka = (w, h, mobile) => cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile });
    const nacti = async () => {
      await cmd('Page.navigate', { url: 'about:blank' }); await cmd('Page.navigate', { url: URL });
      if (!await az(`typeof renderJournal === 'function' && document.readyState === 'complete' && !document.documentElement.classList.contains('uvod')`, 14000)) throw new Error('appka nenaběhla');
      await ev(DB);
    };
    const denik = async (tier) => { await ev(`__ucet('${tier}')`); await ev("showAppTab('runar'); showAppTab('journal'); 1"); await az("document.querySelector('#journal-list .j-row')"); await sleep(150); };
    // nic v deníku nepřečnívá obrazovku do stran a žádné jméno runy ani tlačítko není uříznuté (kámen runy text nemá, jen větší plochu pro prst; 2026-12-30)
    const PRETEK = `(() => { const v = [], w = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > w) v.push('stránka ' + document.documentElement.scrollWidth);
      document.querySelectorAll('#journal-content *').forEach((e) => { if (e.closest('svg') || !e.getClientRects().length) return; const r = e.getBoundingClientRect(); if (r.right > w + 1 || r.left < -1 || (e.matches('button:not(.rlbl-glyph),.coll-name') && e.scrollWidth > e.clientWidth + 1 && e.clientWidth)) v.push((e.className || e.tagName) + ' ' + Math.round(r.right)); }); return v.slice(0, 4); })()`;
    await cmd('Page.enable'); await cmd('Runtime.enable'); await sirka(360, 640, true);
    await cmd('Page.addScriptToEvaluateOnNewDocument', { source: "try{localStorage.setItem('runar_wts_seen','1');localStorage.setItem('runar_nabidka_videl','1');localStorage.setItem('runar_lang','en');}catch(e){}" });
    await nacti();

    poj.krok('jeden seznam');
    await denik('premium');
    let r = await radky();
    rekni(r.length === 42 && r.filter((k) => k[0] === 'd').length === 30, 'čtení i runa dne v jednom seznamu (12 + 30)', String(r.length));
    rekni(await ev(`(() => { const k = _jVidet.map((z) => z.kdy); return k.every((x, i) => !i || k[i - 1] >= x); })()`), 'seznam je podle času, nejnovější první');
    rekni(await ev(`document.querySelectorAll('.j-tab').length === 3 && document.querySelectorAll('#journal-list .j-row .atab-ikona').length === 30`), 'přepínač má tři volby a sluníčko je jen u runy dne');
    await klik('.j-tab:nth-child(2)'); r = await radky(); rekni(r.length === 12 && r.every((k) => k[0] === 'c'), 'READINGS = jen čtení', String(r.length));
    await klik('.j-tab:nth-child(3)'); r = await radky(); rekni(r.length === 30 && r.every((k) => k[0] === 'd'), 'RUNE OF THE DAY = jen runa dne', String(r.length));
    await klik('.j-tab:nth-child(1)'); await klik('#journal-volba');
    rekni(await ev(`document.querySelectorAll('#journal-pick .coll-cell').length`) === 25, 'ALL RUNES rozbalí 25 run');
    const chybi = await ev(`[...document.querySelectorAll('#journal-pick .coll-cell')].filter((b) => b.disabled !== b.classList.contains('locked')).length + '|' + document.querySelectorAll('#journal-pick .coll-cell:not([disabled])').length`);
    rekni(chybi === '0|' + await ev(`new Set([].concat(..._jZaznamy().map((z) => z.runy.map((x) => x.n)))).size`), 'svítí právě runy, které přišly', chybi);
    await ev("denikRuna('Jera'); 1"); rekni((await radky()).length === 6, 'výběr runy najde i výklady, ve kterých byla');
    const vyb = () => ev(`(() => { const g = document.querySelector('#journal-pick .coll-grid'), a = [...g.querySelectorAll('.active')]; return [g.classList.contains('vybrano'), a.map((b) => b.dataset.r).join(), document.getElementById('journal-volba').textContent, !!document.getElementById('journal-zrus')].join('|'); })()`);
    const v1 = await vyb(); await sleep(260); const vetsi = await ev(`(() => { const w = (s) => document.querySelector(s).getBoundingClientRect().width; return w('#journal-pick .active svg') / w('#journal-pick .coll-cell:not(.active) svg'); })()`);
    await klik('#journal-zrus'); const v2 = await vyb(); rekni(v1 === 'true|Jera|Jera|true' && vetsi > 1.2 && v2 === 'false||All runes|false' && (await radky()).length === 42, 'vybraná runa je větší, stojí na místě ALL RUNES a křížek výběr zruší', [v1, vetsi, v2].join(' ')); await ev("denikRuna('Jera'); 1");
    await ev("denikRuna('Jera'); 1"); await ev(`denikOblast(String(AREAS.en.indexOf('Family & Home'))); 1`); await ev("setLang('is'); 1");
    rekni((await radky()).length === 6, 'výběr oblasti najde výklady podle jejich oblasti a drží i v druhém jazyce', String((await radky()).length));
    const p1 = await ev(PRETEK); await ev(`denikOblast(_jStav.oblast); 1`); await klik('#journal-volba');
    rekni(!p1.length, 'výběr v IS na 360 px nic nepřečnívá', p1.join(' · '));

    poj.krok('otevření a návrat');
    await ev("setLang('en'); window.scrollTo(0, 700); 1"); await sleep(80);
    const y0 = await ev('window.scrollY'), kl = await ev(`[...document.querySelectorAll('#journal-list .j-row')].find((e) => e.getBoundingClientRect().top > 200).getAttribute('data-k')`);
    await klik(`.j-row[data-k="${kl}"]`);
    rekni(!await vidim('#journal-list') && await vidim('#journal-open .layer1') && await ev('window.scrollY') === 0, 'na telefonu otevřený záznam nahradí seznam a začíná nahoře');
    await klik('.j-next button'); const dal = await ev('_jStav.ote'); rekni(dal !== kl && await vidim('#journal-open .layer1'), 'předchozí a další přejde na sousední záznam', dal);
    await klik('#nav-back'); await sleep(80);
    rekni(await vidim('#journal-list') && Math.abs(await ev('window.scrollY') - y0) < 2, '‹ BACK vrátí na totéž místo v seznamu', await ev('window.scrollY') + ' místo ' + y0);
    await klik(`.j-row[data-k="${kl}"]`); await ev("navJdi('journal'); 1"); rekni(await vidim('#journal-list') && !await ev('_jStav.ote'), 'ťuknutí na JOURNAL v nabídce otevřený záznam zavře');
    const p2 = await ev(PRETEK); await ev("otevriZaznam('cr1'); setLang('is'); 1"); const p3 = await ev(PRETEK); await ev("setLang('en'); zavriZaznam(); 1");
    rekni(!p2.length && !p3.length, 'seznam ani otevřený výklad na 360 px nepřečnívá', p2.concat(p3).join(' · '));
    // 2026-12-30: kameny jsou různě vysoké, jména pod nimi ale stojí v každém řádku na jedné lince (všech 25 run po pěti)
    const linka = await ev(`(() => { const d = document.createElement('div'); d.className = 'j-runes'; d.innerHTML = RUNES.map((r) => '<span class="jcard-srune">' + runaKamenHtml(r, {}) + escapeHtml(rnSplit(r).name) + '</span>').join(''); document.getElementById('journal-content').appendChild(d);
      const rady = {}; [...d.children].forEach((e) => { const g = document.createRange(); g.selectNode(e.lastChild); (rady[Math.round(e.getBoundingClientRect().top)] = rady[Math.round(e.getBoundingClientRect().top)] || []).push(g.getBoundingClientRect().bottom); }); const r = Object.values(rady), nej = Math.max(...r.map((x) => Math.max(...x) - Math.min(...x))); d.remove(); return [r.length, Math.round(nej * 10) / 10]; })()`);
    rekni(linka[0] > 2 && linka[1] <= 1, 'jména run pod výkladem stojí v jedné lince', linka);

    poj.krok('poznámky');
    const dnes = await ev('_rodDnes()'), vcera = await ev(`_rodJ.rows.find((d) => String(d.den) < _rodDnes()).den`);
    await ev(`otevriZaznam('d${dnes}'); 1`); rekni(await vidim('#jn-d' + dnes) && !await vidim('#jl-d' + dnes), 'u dneška je jen poznámka, bez LOOKING BACK');
    await ev(`otevriZaznam('d${vcera}'); 1`); rekni(await vidim('#jn-d' + vcera) && await vidim('#jl-d' + vcera), 'u dne před dneškem je i LOOKING BACK');
    const pis = (i, co) => ev(`(() => { const e = document.getElementById('${i}'); e.value = ${JSON.stringify(co)}; e.dispatchEvent(new Event('input', { bubbles: true })); return 1; })()`);
    const pole = (i) => ev(`(document.getElementById('${i}') || {}).value`);
    await pis('jn-d' + vcera, 'half a thought'); await pis('jl-d' + vcera, 'later on');
    await klik('#nav-back'); await ev(`otevriZaznam('d${dnes}'); otevriZaznam('d${vcera}'); 1`);
    const vys = (i) => ev(`document.getElementById('${i}').offsetHeight`), v0 = await vys('jl-d' + vcera); await pis('jl-d' + vcera, 'one\ntwo\nthree'); const v3 = await vys('jl-d' + vcera); await pis('jl-d' + vcera, 'later on');
    rekni(v0 < 50 && v3 > v0 + 40 && await vys('jl-d' + vcera) === v0, 'pole poznámky má jeden řádek a roste s textem', [v0, v3].join());
    rekni(await pole('jn-d' + vcera) === 'half a thought' && await pole('jl-d' + vcera) === 'later on', 'rozepsaná poznámka přežije ‹ BACK i jiný záznam', await pole('jn-d' + vcera));
    await ev("setLang('is'); setLang('en'); 1"); await ev('loadJournal()'); await ev("showAppTab('reading'); showAppTab('journal'); 1"); await sleep(250);
    if (!await vidim('#jn-d' + vcera)) await ev(`otevriZaznam('d${vcera}'); 1`);
    rekni(await pole('jn-d' + vcera) === 'half a thought', 'rozepsaná poznámka přežije jazyk, nové načtení i odchod na jinou obrazovku', await pole('jn-d' + vcera));
    await ev('window.__zapisChyba = true; 1'); await ev(`denikUloz('d${vcera}')`);
    rekni(await pole('jn-d' + vcera) === 'half a thought' && await ev(`!!_jRozepsane['d${vcera}'].note`), 'když uložení selže, text v poli zůstane');
    await ev('window.__zapisChyba = false; 1'); await ev(`denikUloz('d${vcera}')`);
    const z = await ev(`JSON.stringify(window.__zapisy.map((q) => [q.tab, q.eq, q.upd]))`);
    rekni(z === JSON.stringify([['rune_day', { user_id: 'denik', den: vcera }, { note: 'half a thought', note_later: 'later on' }]]), 'uloží se jen note a note_later toho dne a toho účtu', z);
    await klik('#nav-back'); rekni(await ev(`document.querySelector('.j-row[data-k="d${vcera}"] .j-mine').textContent`) === '“half a thought”', 'uložená poznámka je hned v seznamu místo věty');
    // Poznámka ke čtení (2026-12-28, T-35): táž pole, jiná tabulka; databáze bez sloupců pole neukáže a deník se načte celý
    await ev("window.__zapisy = []; otevriZaznam('cr0'); 1"); await pis('jn-cr0', 'to the reading'); await pis('jl-cr0', 'years on');
    await ev('window.__zapisNic = true; 1'); await ev("denikUloz('cr0')"); const nic = [await ev('window.__db.readings[0].note'), await ev(`!!_jRozepsane.cr0.note`), await pole('jn-cr0')].join();
    await ev('window.__zapisNic = false; window.__zapisy = []; 1'); await ev("denikUloz('cr0')");
    const zc = await ev(`JSON.stringify(window.__zapisy.map((q) => [q.tab, q.eq, q.upd]))`); await klik('#nav-back');
    rekni(zc === JSON.stringify([['readings', { user_id: 'denik', id: 'r0' }, { note: 'to the reading', note_later: 'years on' }]]) && await ev(`document.querySelector('.j-row[data-k="cr0"] .j-mine').textContent`) === '“to the reading”', 'poznámka jde napsat i ke čtení: uloží se jen note a note_later a je hned v seznamu', zc);
    rekni(nic === ',true,to the reading', 'když databáze nezapíše ani řádek, appka netvrdí „uloženo“ a text zůstane', nic);
    await ev('window.__bezSloupcu = true; window.__db.readings.forEach((c) => { delete c.note; delete c.note_later; }); window.__dotazy = []; _jZapomen(); 1'); await denik('premium'); const bez = await radky(); await ev("otevriZaznam('cr0'); 1");
    rekni(bez.filter((k) => k[0] === 'c').length === 12 && await vidim('#journal-open .layer1') && !await vidim('#jn-cr0') && await ev(`window.__dotazy.filter((q) => q.tab === 'readings' && !q.head && !q.upd).length`) >= 2, 'než databáze sloupce poznámek dostane, deník se načte celý a pole u čtení se neukážou', String(bez.length));
    await ev('window.__bezSloupcu = false; window.__db.readings.forEach((c) => { c.note = c.note_later = null; }); zavriZaznam(); 1');

    // databáze vydá na dotaz nejvýš 1000 řádků (jako tady výš): deník s víc čteními se musí načíst celý, bez dvojníků
    const moc = await ev(`(async () => { const p = window.__db.readings, vz = p[0]; window.__db.readings = p.concat(Array.from({ length: 2100 - p.length }, (_x, i) => Object.assign({}, vz, { id: 'x' + i }))); _jZapomen(); await loadJournal();
      const n = _journalCache.length, j = new Set(_journalCache.map((c) => c.id)).size; window.__db.readings = p; _jZapomen(); await loadJournal(); return n + ',' + j + ',' + _journalCache.length; })()`);
    rekni(moc === '2100,2100,12', 'deník s 2 100 čteními se načte celý (databáze vydá nejvýš tisíc naráz)', moc);

    poj.krok('Rune Seeker');
    await denik('rune_seeker');
    const lim = await ev('TIERS.rune_seeker.journal'); r = await radky();
    rekni(await ev(`window.__dotazy.filter((q) => q.tab === 'readings' && !q.head).pop().limit`) === lim && r.filter((k) => k[0] === 'c').length === lim, 'Rune Seeker má posledních ' + lim + ' čtení', JSON.stringify(r));
    rekni(r[r.length - 1][0] === 'c' && await vidim('#journal-ghost') && /12/.test(await ev(`document.getElementById('journal-teaser-txt').textContent`)), 'pod nimi seznam končí, věta řekne, kolik jich je, a starší se tuší pod závojem', r[r.length - 1]);
    // závoj je pod seznamem vždy, takže rozhoduje, že k němu obrazovka dojede (do 2026-12-26 večer to kontrola neviděla)
    const uZavoje = "(() => { const r = document.getElementById('zavoj-denik').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()";
    await ev("window.scrollTo(0, 0); 1"); const predtim = await ev(uZavoje);
    await klik('#journal-volba'); rekni(!predtim && !await vidim('#journal-pick') && await az(uZavoje, 3000), 'zamčený výběr dovede k závoji, výběr neotevře', 'závoj vidět předem: ' + predtim); await ev("window.scrollTo(0, 0); 1");
    await klik('.j-tab:nth-child(3)'); r = await radky(); rekni(r.length === 30 && !await vidim('#zavoj-denik'), 'všechny své runy dne vidí pod RUNE OF THE DAY', String(r.length));
    await klik('#journal-volba'); rekni(await vidim('#journal-pick') && !await vidim('#journal-pick .pills'), 'výběr runy je u runy dne volný'); await ev("denikCo('all'); 1");
    rekni(!await vidim('#journal-pick') && !await ev('_jStav.runa'), 'zpět na ALL výběr zase zamkne');

    // přihlášení na deníku: první načtení ještě s limitem Rune Seekera doběhne až po druhém s pravým účtem
    const soubeh = await ev(`(async () => { __ucet('rune_seeker'); window.__ceka = 400; const a = loadJournal(); window.__ceka = 20; __ucet('premium'); const b = loadJournal(); await b; await a; return _jVidet.filter((z) => !z.den).length; })()`);
    rekni(soubeh === 12, 'pomalejší starší načtení nepřepíše novější (celý deník zůstane celý)', String(soubeh));

    poj.krok('komu co patří');
    await ev('window.__den = false; 1'); await denik('premium'); r = await radky();
    rekni(!await vidim('.j-tab') && r.length === 12 && r.every((k) => k[0] === 'c'), 'kdo runu dne otevřenou nemá, vidí jen čtení bez přepínače', String(r.length));
    await ev('window.__den = true; 1'); await denik('premium'); await ev(`otevriZaznam('d${vcera}'); 1`); await pis('jn-d' + vcera, 'secret');
    await ev("__ucet('premium', 'jiny')"); await ev('loadJournal()'); await sleep(120);
    rekni(await vidim('.j-none') && !(await radky()).length && !await ev(`document.getElementById('journal-content').textContent.includes('Kenaz') || JSON.stringify([_rodJ, _jRozepsane]).includes('secret')`), 'po změně účtu nezůstane nic z deníku předchozího');
    await denik('premium'); await ev("currentUser = null; userTier = 'visitor'; loadJournal()"); rekni(await vidim('#journal-gate') && !await vidim('#journal-content') && !await ev(`document.getElementById('journal-list').innerHTML`), 'návštěvník má bránu a prázdný deník');
    await ev("__ucet('premium'); relaceCeka = true; window.__dotazy = []; 1"); await ev('loadJournal()');
    rekni(await ev('window.__dotazy.length') === 0 && !await vidim('.j-none'), 'než server obnoví přihlášení, deník netvrdí, že je prázdný'); await ev('relaceCeka = false; 1');

    poj.krok('počítač');
    for (const w of [1000, 1280]) {
      await sirka(w, 800); await denik('premium');
      const d = await ev(`(() => { const l = document.getElementById('journal-left').getBoundingClientRect(), o = document.getElementById('journal-open').getBoundingClientRect(); return [l.width > 300, o.width > 400, o.left > l.right, Math.abs(o.top - l.top) < 30, !!document.querySelector('.j-row.active'), document.querySelector('.j-row.active').getAttribute('data-k') === _jVidet[0].k]; })()`), p = await ev(PRETEK);
      rekni(d.every(Boolean) && !p.length, 'na ' + w + ' px je seznam vlevo a záznam vpravo, dokud nevybereš, tak nejnovější', JSON.stringify(d) + p.join(' · '));
    }
    await ev(`document.getElementById('journal-left').scrollTop = 900; 1`); await klik('.j-row[data-k="cr4"]'); await sleep(60);
    rekni(await vidim('.j-row[data-k="cr4"].active') && await ev(`document.getElementById('journal-left').scrollTop > 300`) && await ev(`document.querySelector('#journal-open .tema-jmeno').textContent`) === (await ev('rnSplit(RUNES[4]).name')), 'kliknutí ukáže záznam vpravo a seznam zůstane, kde byl');
    rekni(!exc.length, 'žádná chyba v konzoli', exc.map((x) => (x.exception || {}).description || x.text).join(' · ').slice(0, 300));
  } catch (e) { rekni(false, 'kontrola deníku doběhla', e.message); }
  const dialogy = poj ? poj.hotovo() : [];
  if (dialogy.length) rekni(false, 'stránka otevřela dialog', dialogy.join(' · '));
  try { proc.kill(); } catch (e) {} srv.close(); await sleep(200); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  console.log(fail ? '\nFAIL  deník: ' + fail + ' selhalo' : '\nOK    deník: jeden seznam, návrat na místo, poznámky nemizí, limity a účty drží');
  process.exit(fail ? 1 : 0);
})();
