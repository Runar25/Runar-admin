// verify_telefon.js — appka na telefonu (375 × 812, dotyk): nic nepřetéká přes okraj obrazovky a stránka se nedá posouvat do strany.
//
// Proč (owner 2026-10-22 „5. 1 a 2, udělej to“, rozbor CODE-read „co nikdo nehlídá“, bod 5): kontroly v prohlížeči jedou v okně počítače;
// owner appku používá hlavně na telefonu a posunuté nebo přetékající prvky dnes najde jen on (DECISIONS 2026-10-13 — fotka a formulář
// zmizely, stránka zůstala posunutá; owner to poslal snímkem). Kontrola základu (㉼) mobilní rozložení výslovně neumí.
// Jak: Chrome bez okna s emulací telefonu (šířka 375, dotyk), appka z pracovního stromu, Supabase blokovaná (pojistky). Stavy: návštěvník —
// každá záložka, tah runy, okno cesty, menu; přihlášený Rune Seeker (podvržený jen v prohlížeči) — Spá s pruhem zůstatku, hotové čtení
// (proxy podvržená). V každém stavu: (a) šířka dokumentu ≤ šířka okna (žádné posouvání do strany); (b) žádný viditelný prvek s textem nebo
// tlačítko nesahá přes levý / pravý okraj — kromě prvků uvnitř kontejneru, který posouvání do strany dovoluje (overflow-x auto/scroll; oříznutí hidden/clip je vada).
// Prvek celý mimo obrazovku (zavřené boční menu čeká za pravým okrajem) se nepočítá — vada je přečuhování přes okraj.
// Neumí: překryv dvou prvků přes sebe, velikost písma, výšku (posouvání dolů je v pořádku).
// Přehrávač-svíčka (2026-10-29): stejné viditelné mezery nota → čas → svíčka → délka, svíčka přes většinu řádku, posun po svíčce
// (události ukazatele) přesune zvuk i svíčku tam a zpět a vosk za místem zmizí; malá svíčka rituálu se v IS vejde vedle nadpisu.
//   node scripts/verify_telefon.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const SIRKA = 375, VYSKA = 812;
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fail = 0;
const rekni = (ok, popis, info) => { if (ok) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis + (info ? ' — ' + info : '')); } };

const srv = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(path.normalize(ROOT)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  const typ = TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', vel = fs.statSync(f).size;
  // Range jako GitHub Pages / Supabase (2026-10-29): bez něj prohlížeč v nenačteném MP3 neskočí a posun po svíčce by nešel ověřit.
  const rg = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (rg) { const od = rg[1] ? +rg[1] : vel - +rg[2], po = rg[1] && rg[2] ? Math.min(+rg[2], vel - 1) : vel - 1;
    res.writeHead(206, { 'Content-Type': typ, 'Content-Range': 'bytes ' + od + '-' + po + '/' + vel, 'Content-Length': po - od + 1, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
    fs.createReadStream(f, { start: od, end: po }).pipe(res); return; }
  res.writeHead(200, { 'Content-Type': typ, 'Content-Length': vel, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});

// W = šířka telefonu, ne window.innerWidth: mobilní prohlížeč při širším obsahu stránku oddálí a innerWidth naroste (2026-10-22, útok).
const MERENI = `(() => {
  const W = ${SIRKA}, out = [];
  const docW = document.documentElement.scrollWidth;
  const vid = (e) => { if (!e.getClientRects().length) return false; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0) return false; } return true; };
  const vScroll = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o === 'auto' || o === 'scroll') return true; /* oříznuté (hidden/clip) se nevynechává — useknuté tlačítko je vada */ } return false; };
  document.querySelectorAll('body *').forEach((e) => {
    if (e.closest('svg') || /^(SCRIPT|STYLE|AUDIO)$/.test(e.tagName)) return;
    const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim();
    if (!own && !/^(BUTTON|INPUT|SELECT|TEXTAREA|A|IMG)$/.test(e.tagName)) return;
    if (!vid(e) || vScroll(e)) return;
    const r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    // celý mimo obrazovku = schovaný záměrně (zavřené boční menu za pravým okrajem); vada je jen přečuhování přes okraj
    if ((r.left < W - 1 && r.right > W + 1) || (r.right > 1 && r.left < -1)) out.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')) + ' [' + Math.round(r.left) + '–' + Math.round(r.right) + ' px] „' + own.slice(0, 40) + '“');
  });
  return { W, docW, mimo: out.slice(0, 6), pocet: out.length };
})()`;

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const URL = 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { rekni(false, 'prohlížeč (Chrome/Edge) nenalezen'); srv.close(); process.exit(1); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tel-'));
  // --autoplay-policy (2026-10-29): ťuknutí na notu tu nepřijde od člověka → bez přepínače bezhlavý Chrome play() odmítne a dohrání rituálu
  // nejde ověřit. Člověk na notu ťukne, gesto má.
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  let poj = null;
  try {
    let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) {} }
    const pg = (await (await fetch('http://127.0.0.1:' + dp + '/json/list')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
    let id = 0; const wait = {}; const exc = [];
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method === 'Runtime.exceptionThrown') exc.push(d.params.exceptionDetails); };
    poj = require('./utils/prohlizec_pojistky').zabezpec({ ws, proc, jmeno: 'appka na telefonu', limitS: 240 });
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => { const r = await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); const x = r.result || {}; return x.exceptionDetails ? null : (x.result || {}).value; };
    await cmd('Page.enable'); await cmd('Runtime.enable');
    await cmd('Emulation.setDeviceMetricsOverride', { width: SIRKA, height: VYSKA, deviceScaleFactor: 2, mobile: true });
    await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    const nacti = async () => { await cmd('Page.navigate', { url: URL }); for (let k = 0; k < 100; k++) { await sleep(150); if (await ev(`typeof showAppTab === 'function' && document.readyState === 'complete'`)) break; } await sleep(900);
      await ev(`(function(){ document.querySelectorAll('.modal-overlay.open').forEach(function (m) { m.classList.remove('open'); }); setLang('en'); return 1; })()`); };
    const RS = "currentUser = { id: 'tel-rs', email: 'rs@example.invalid' }; userTier = 'rune_seeker'; userCredits = 3; userFreeBalance = 0; profileLoaded = true; updateAuthUI(); updateBanners();";
    const PROXY = "callProxy = async function () { return { text: 'The cattle stand in the byre, breath rising in the cold. Fehu is the rune of what you keep and tend. What would you count first?', reading_id: 'tel' }; }; syncFreeBalance = async function () {}; loadJournal = async function () {}; _loadServerLastImage = async function () {}; fetchUserProfile = async function () {}; if (typeof stream === 'function') stream = async function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };";
    const STAVY = [
      ['návštěvník: Spá', null, "showAppTab('reading'); resetReader();"],
      ['návštěvník: tah runy', null, "startReading(); readerRune = RUNES[0]; readRune();"],
      ['návštěvník: Lestrar', null, "showAppTab('journal');"],
      ['návštěvník: Lífsrúnin', null, "showAppTab('liferune');"],
      ['návštěvník: Safn rúna', null, "showAppTab('collection');"],
      ['návštěvník: okno cesty', null, "showAppTab('reading'); openJourney();"],
      ['přihlášený: Spá s pruhem zůstatku', 'nove', RS + " showAppTab('reading'); resetReader();"],
      ['přihlášený: hotové čtení', null, PROXY + " startReading(); readerRune = RUNES[0]; await readRune();"],
    ];
    await nacti();
    const vady = [];
    for (const [jm, novaStranka, akce] of STAVY) {
      if (novaStranka) await nacti();
      const r0 = await ev(`(async function(){ try { ${akce} return 'ok'; } catch (e) { return 'ERR ' + e.message; } })()`);
      await sleep(700);
      const m = await ev(MERENI);
      if (r0 !== 'ok' || !m) { vady.push(jm + ': stav se nepodařilo navodit (' + r0 + ')'); continue; }
      if (m.docW > m.W + 1) vady.push(jm + ': stránka je širší než telefon (' + m.docW + ' > ' + m.W + ' px) — posouvá se do strany');
      if (m.pocet) vady.push(jm + ': ' + m.pocet + ' prvků přes okraj — ' + m.mimo.join(' · '));
    }
    // 2026-10-28 (owner: „nezapomeň, že jméno může být jakékoli délky, ne jen Kuky“): lišta přihlášeného s krátkým i dlouhým jménem —
    // po pozdravu (skutečná cesta showTopbarGreeting) i s otevřenou nabídkou (tužka) se nic viditelného nesmí překrývat. Do té doby se
    // dlouhé jméno měřilo jen ručně a pozdrav se u něj na telefonu smrskl na „G…“ nalepené na RÚNAR.
    // Konec pozdravu (DURATION_TOAST) se tu nespouští: v appce se zdraví jednou, tady pětkrát po sobě a časovač předchozího jména na
    // pomalém stroji sebral místo pozdravu dalšího („useknutý 88 z 129 px“, push 2026-12-26).
    const LISTA_PREKRYV = `(async function(jmeno, vnutPozdrav){ ${RS} userName = jmeno; updateAuthUI(); updateDropdown();
      var dd = document.getElementById('auth-dropdown'), g = document.getElementById('topbar-greeting'); dd.classList.remove('open'); g.classList.remove('show');
      greetingShown = false; var st0 = window.setTimeout; window.setTimeout = function(f, ms){ return ms >= DURATION_TOAST ? 0 : st0(f, ms); }; showTopbarGreeting(); window.setTimeout = st0; await new Promise(function(r){ setTimeout(r, DELAY_TOAST_IN + 150); }); if (vnutPozdrav) { g.style.transition = 'none'; g.textContent = 'Good to see you again, dear friend of the runes.'; g.classList.add('show'); }
      var mer = function(){ var b = [], orez = []; document.querySelectorAll('.topbar *').forEach(function(e){ if (dd.contains(e) || (e.closest('svg') && e.closest('svg') !== e) || (e.closest('#topbar-tuzka') && e.id !== 'topbar-tuzka')) return;
        if (e.id !== 'topbar-tuzka' && e.children.length && !(e.tagName === 'svg' || e.tagName === 'SVG')) return; if (!e.getClientRects().length) return; var r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        if (r.width < 1 || cs.opacity === '0' || cs.visibility === 'hidden') return; var k = e.id || e.className.baseVal || e.className || e.tagName; b.push([k, r]);
        if (e.id !== 'auth-user-label' && e.scrollWidth > e.clientWidth + 1) orez.push(k + ' useknutý (' + e.clientWidth + ' z ' + e.scrollWidth + ' px)'); });   // jméno se zkracuje výpustkou záměrně (max-width 160 px)

        var v = []; for (var i = 0; i < b.length; i++) for (var j = i + 1; j < b.length; j++) { var x = b[i][1], y = b[j][1];
          if (Math.min(x.right, y.right) - Math.max(x.left, y.left) > 1 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 1) v.push(b[i][0] + ' × ' + b[j][0]); } return v.concat(orez); };
      var v = mer(); toggleDropdown(); await new Promise(function(r){ setTimeout(r, 50); }); var v2 = mer().map(function(x){ return x + ' (nabídka otevřená)'; }); dd.classList.remove('open'); g.classList.remove('show'); g.style.transition = '';
      return v.concat(v2); })`;
    for (const jmeno of ['Jón', 'Kuky', 'Guðmundur', 'Aðalheiður Sigurðardóttir', 'Bartholomew-Alexander Þorsteinsson']) {
      const v = await ev(LISTA_PREKRYV + '(' + JSON.stringify(jmeno) + ', false)');
      if (!v) vady.push('lišta se jménem „' + jmeno + '“: nešlo změřit'); else if (v.length) vady.push('lišta se jménem „' + jmeno + '“: překryv nebo useknutí ' + v.join(' · '));
    }
    const vSab = await ev(LISTA_PREKRYV + '(' + JSON.stringify('Aðalheiður Sigurðardóttir') + ', true)');   // samotest: vnucený pozdrav, který se nevejde (2026-12-26 delší: jméno má na telefonu nejvýš 112 px a obyčejný pozdrav se vedle něj už vejde)
    if (!vSab || !vSab.some((x) => /topbar-greeting/.test(x))) vady.push('SAMOTEST: vnucený pozdrav u dlouhého jména (useknutý „G…“ u RÚNAR) kontrola nepoznala — ' + JSON.stringify(vSab));
    // 2026-10-29 večer (owner: „mám nastavenou appku na EN, ale dostanu IS rituál?“): nahrávka rituálu = jazyk appky. Dvě cesty, kde se
    // rozešly: přepnutí jazyka u hotového čtení se zrušeným oknem „Speak again in …?“ (appka zůstane v EN) a start s uloženou volbou.
    const RIT_OKNO = await ev(`(function(){ setLang(lang === 'en' ? 'is' : 'en'); var m = document.getElementById('lang-switch-modal');
      var r = { lang: lang, src: (document.getElementById('rit-a') || { getAttribute: function(){ return null; } }).getAttribute('src'), nav: (document.getElementById('nav-a') || { getAttribute: function(){ return null; } }).getAttribute('src'), okno: !!(m && m.classList.contains('open')) };
      if (m) m.classList.remove('open'); pendingLang = null; applyLangToggle(lang); return r; })()`);
    if (!RIT_OKNO || !RIT_OKNO.okno) vady.push('rituál × okno přepnutí jazyka: okno se neotevřelo, větev neověřena — ' + JSON.stringify(RIT_OKNO));
    else if (!new RegExp('ritual_' + RIT_OKNO.lang + '\\.mp3').test(RIT_OKNO.src || '')) vady.push('rituál po zrušeném přepnutí jazyka u čtení: appka ' + RIT_OKNO.lang + ', nahrávka ' + RIT_OKNO.src);
    else if (!new RegExp('navod_' + RIT_OKNO.lang + '\\.mp3').test(RIT_OKNO.nav || '')) vady.push('návod po zrušeném přepnutí jazyka u čtení: appka ' + RIT_OKNO.lang + ', nahrávka ' + RIT_OKNO.nav);
    // obyčejné přepnutí jazyka (owner: „když přepnu na jiný, tak se musí i rituál nastavit… všechno má být v té jazykové mutaci“)
    await nacti();
    for (const jaz of ['is', 'en']) {
      const r = await ev(`(function(){ setLang('${jaz}'); return { lang: lang, src: (document.getElementById('rit-a') || { getAttribute: function(){ return null; } }).getAttribute('src'), nav: (document.getElementById('nav-a') || { getAttribute: function(){ return null; } }).getAttribute('src') }; })()`);
      if (!r || r.lang !== jaz || !new RegExp('ritual_' + jaz + '\\.mp3').test(r.src || '')) vady.push('rituál po přepnutí jazyka na ' + jaz + ': ' + JSON.stringify(r));
      if (!r || !new RegExp('navod_' + jaz + '\\.mp3').test(r.nav || '')) vady.push('návod po přepnutí jazyka na ' + jaz + ': ' + JSON.stringify(r));
    }
    for (const jaz of ['en', 'is']) {
      await ev(`localStorage.setItem('runar_lang', '${jaz}'); 1`);
      await cmd('Page.navigate', { url: URL });
      for (let k = 0; k < 100; k++) { await sleep(150); if (await ev(`typeof showAppTab === 'function' && document.readyState === 'complete'`)) break; }
      await sleep(900);
      const r = await ev(`({ lang: lang, src: (document.getElementById('rit-a') || { getAttribute: function(){ return null; } }).getAttribute('src'), nav: (document.getElementById('nav-a') || { getAttribute: function(){ return null; } }).getAttribute('src'), host: (document.getElementById('ritual-voice') || {}).outerHTML })`);
      if (!r || r.lang !== jaz || !new RegExp('ritual_' + jaz + '\\.mp3').test(r.src || '')) vady.push('rituál po startu s uloženým jazykem ' + jaz + ': ' + JSON.stringify(r));
      if (!r || !new RegExp('navod_' + jaz + '\\.mp3').test(r.nav || '')) vady.push('návod po startu s uloženým jazykem ' + jaz + ': ' + JSON.stringify(r));
    }
    await nacti();
    // 2026-10-29 (owner: „přehrávač na mobilu má zbytečně velké mezery mezi play, časovou osou… pruh stopy je tím asymetricky menší“;
    // „když posunu na nějaké místo svíčky, tak by se tam měl vrátit i přehrávač“): přehrávač-svíčka (runar-svicka.js) na telefonu.
    // Mezery = od konce viditelné věci k začátku další (glyf noty, text času, kresba svíčky); dřív pruh .cap-seek 20 / 36 / 21 px.
    const PREHRAVAC = `(async function(vnut){ var v = [], sl = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
      showAppTab('reading'); document.getElementById('reader-output').style.display = 'block';
      var ap = document.getElementById('audio-player'); ap.classList.add('visible');
      // čekání na hlas (owner 2026-10-30 „10. ok“): svíčka se tvoří, sama se nedotvoří, bez vosku; po příchodu zvuku se dotvoří
      _capStop('cap'); svickaTvor('cap'); await sl(1500); var t1 = _SVICKY.cap._stav(); await sl(1500); var t2 = _SVICKY.cap._stav();
      if (t1.stav !== 'tvori' || !(t1.p < 0.95 && t2.p < t1.p && t2.p > 0.3)) v.push('svíčka při čekání na hlas se netvoří (' + t1.stav + ' ' + t1.p.toFixed(2) + ' → ' + t2.p.toFixed(2) + ')');
      if (t2.vosk) v.push('svíčka při čekání na hlas má vosk (' + t2.vosk + ' rampouchů)');
      var a = document.getElementById('cap-a'); a.muted = true; a.src = 'audio/ritual_en.mp3'; svickaHotovo('cap');
      for (var k = 0; k < 50 && !(isFinite(a.duration) && a.duration > 0); k++) await sl(100);
      await sl(2200); var t3 = _SVICKY.cap._stav();
      if (t3.stav !== 'klid' || t3.p > 0.001) v.push('svíčka se po příchodu hlasu nedotvořila (' + t3.stav + ' ' + t3.p.toFixed(2) + ')');
      if (!(isFinite(a.duration) && a.duration > 0)) return ['zvuk se nenačetl (délka ' + a.duration + ')'];
      var sv = document.getElementById('cap-sv'); if (vnut) sv.style.marginLeft = '26px'; await sl(150);
      var txt = function(e){ var r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
      var kr = function(s){ var l = 1e9, p = -1e9; s.querySelectorAll('path').forEach(function(x){ if (!x.getAttribute('d') || x.closest('[opacity="0"]') || getComputedStyle(x).opacity === '0') return;
        var b = x.getBoundingClientRect(); if (b.width || b.height) { l = Math.min(l, b.left); p = Math.max(p, b.right); } }); return { left: l, right: p }; };
      var ng = document.querySelector('#cap-pb svg').getBoundingClientRect(), c1 = txt(document.getElementById('cap-ct')), k1 = kr(sv), c2 = txt(document.getElementById('cap-dr'));
      var m = [c1.left - ng.right, k1.left - c1.right, c2.left - k1.right].map(Math.round), cs = getComputedStyle(ap);
      var vnitr = ap.getBoundingClientRect().width - 2 * (parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth)), podil = (k1.right - k1.left) / vnitr;
      if (Math.max.apply(null, m) - Math.min.apply(null, m) > 3 || Math.min.apply(null, m) < 6 || Math.max.apply(null, m) > 16)
        v.push('mezery nota → čas · čas → svíčka · svíčka → délka ' + m.join(' · ') + ' px (mají být stejné ±3 px a 6–16 px)');
      if (podil < 0.55) v.push('svíčka zabírá jen ' + Math.round(podil * 100) + ' % řádku');
      if (vnut) { sv.style.marginLeft = ''; return v; }
      var bod = function(q){ var r = sv.getBoundingClientRect(), st = _SVICKY.cap._stav(); return r.left + (st.x0 + (st.x1 - st.x0) * q) * r.width / st.W; };
      var tah = function(q, typ){ sv.dispatchEvent(new PointerEvent(typ, { clientX: bod(q), clientY: sv.getBoundingClientRect().top + 10, pointerId: 1, bubbles: true })); };
      var poloha = function(){ var b = function(id){ return Math.round(document.getElementById(id).getBoundingClientRect().left * 10) / 10; };
        return [b('cap-ct'), b('cap-sv'), b('cap-dr'), document.getElementById('cap-ct').textContent]; }, p0 = poloha();
      tah(0.7, 'pointerdown'); tah(0.7, 'pointerup'); await sl(150); var s1 = _SVICKY.cap._stav(), q1 = a.currentTime / a.duration, p1 = poloha();
      // owner 2026-10-29: „čas stopy stále posouvá i sfouknutí a svíčku“ — jiné číslice nesmí pohnout svíčkou ani časem vpravo
      if (p0[3] === p1[3]) v.push('posun nezměnil čas (' + p0[3] + ') — pohyb se nedá ověřit');
      else if (Math.abs(p0[1] - p1[1]) > 0.5 || Math.abs(p0[2] - p1[2]) > 0.5) v.push('čas ' + p0[3] + ' → ' + p1[3] + ' posunul svíčku o ' + (p1[1] - p0[1]).toFixed(1) + ' px a délku o ' + (p1[2] - p0[2]).toFixed(1) + ' px');
      tah(0.2, 'pointerdown'); tah(0.2, 'pointerup'); await sl(150); var s2 = _SVICKY.cap._stav(), q2 = a.currentTime / a.duration;
      if (Math.abs(q1 - 0.7) > 0.03 || Math.abs(s1.p - 0.7) > 0.03) v.push('posun na 70 %: zvuk ' + q1.toFixed(2) + ', svíčka ' + s1.p.toFixed(2));
      if (Math.abs(q2 - 0.2) > 0.03 || Math.abs(s2.p - 0.2) > 0.03) v.push('posun zpět na 20 %: zvuk ' + q2.toFixed(2) + ', svíčka ' + s2.p.toFixed(2));
      if (!(s1.vosk > s2.vosk)) v.push('vosk za místem po posunu zpět nezmizel (' + s1.vosk + ' → ' + s2.vosk + ' rampouchů)');
      // owner 2026-10-29: ovládání na zamčené obrazovce („zamčený ok“) a hlas se při přepnutí záložky zastaví („má se zastavit“)
      // owner 2026-10-30 „6. ok“: u jedné runy je na zamčené obrazovce tažená runa naší kresbou (PNG z runeSvg), ne ikona appky
      readerRune = RUNES[0]; _spreadMode = 'single'; svickaNazev('cap', 'Fehu', function () { return _spreadMode === 'single' ? readerRune : null; });
      svickaPrepni('cap'); await sl(1000);
      if (a.paused) v.push('hlas se po notě nerozehrál');
      var md = ('mediaSession' in navigator) ? navigator.mediaSession.metadata : undefined;
      if (md === undefined) v.push('prohlížeč kontroly nemá mediaSession — zamčená obrazovka neověřena');
      else if (!md || !md.title) v.push('zamčená obrazovka: hlas hraje bez názvu');
      else { var obrRuny = function () { return (((navigator.mediaSession.metadata || {}).artwork || [{}])[0].src || ''); };   // bez regexu: lomítko by šablona PREHRAVAC snědla
        for (var k4 = 0; k4 < 30 && obrRuny().indexOf('data:image/png') !== 0; k4++) await sl(100);
        var art = obrRuny();
        if (art.indexOf('data:image/png') !== 0 || art.length < 5000) v.push('zamčená obrazovka u jedné runy bez kresby runy (' + art.slice(0, 40) + ')'); }
      // výklad (owner „u výkladu více run mohou být všechny runy“): obraz se složí z run výkladu, je jiný než u jedné runy
      if (typeof obrRuny === 'function') { _lastDrawn = RUNES.slice(0, 5); svickaNazev('cap', 'Kriz', function () { return (_lastDrawn || []).filter(Boolean); });
      a.pause(); await sl(300); svickaPrepni('cap'); await sl(600);
      for (var k5 = 0; k5 < 30 && obrRuny() === art; k5++) await sl(100);
      if (obrRuny().indexOf('data:image/png') !== 0 || obrRuny() === art) v.push('zamčená obrazovka u výkladu bez obrazu run výkladu'); }
      readerRune = null; _lastDrawn = [];
      showAppTab('journal'); await sl(150); if (!a.paused) v.push('hlas hraje dál po přepnutí záložky'); showAppTab('reading');
      _capStop('cap'); ap.classList.remove('visible');
      setLang('is'); await sl(300);
      // 2026-10-31 (owner „kadidlo níž než text, znova, tohle už tu bylo“ — podruhé, proto kontrola): střed kresby kadidla (bez kouře)
      // = střed verzálek nadpisu ±1 px; měří inkoust, ne rámeček (rámeček ikony je čtverec, kresba K1 v něm sedí níž)
      var kl = document.getElementById('reader-card1-lbl'), kz = document.createElement('span');
      kz.style.cssText = 'display:inline-block;width:1px;height:0;vertical-align:baseline'; kl.appendChild(kz);
      var kb = kz.getBoundingClientRect().bottom; kl.removeChild(kz);
      var kcs = getComputedStyle(kl), kc = document.createElement('canvas').getContext('2d'); kc.font = kcs.fontWeight + ' ' + kcs.fontSize + ' ' + kcs.fontFamily;
      var kv = kb - kc.measureText('B').actualBoundingBoxAscent / 2, kt = 1e9, kd = -1e9;
      [].forEach.call(document.querySelectorAll('#card1-ikona svg > path'), function (p) { var b = p.getBBox(), M = p.getScreenCTM();
        [b.y, b.y + b.height].forEach(function (y) { var yy = M.d * y + M.f; kt = Math.min(kt, yy); kd = Math.max(kd, yy); }); });
      if (!(kd > kt)) v.push('kadidlo u BEFORE WE BEGIN chybí');
      else if (Math.abs((kt + kd) / 2 - kv) > 1) v.push('kadidlo u BEFORE WE BEGIN o ' + ((kt + kd) / 2 - kv).toFixed(1) + ' px mimo střed písmen (+ = níž)');
      // návod z boku (2026-12-29, owner „je dobra. pouzijem“): obě záložky se vejdou (IS), nota v ose svíčky, svíčka se vytáhne a hraje, návod se
      // s hlasem otočí na poslední stránku, po dohrání svíčka zmizí; přepnutí záložky a zavření hlas ztiší
      var PAN = [['guide', 'nav'], ['ritual', 'rit']], lis = document.getElementById('navod-list');
      for (var pi = 0; pi < PAN.length; pi++) {
        var zal = PAN[pi][0], pre = PAN[pi][1];
        navodOtevri(zal); await sl(700);
        var lb = lis.getBoundingClientRect(), sek = document.getElementById('navod-' + zal);
        if (!navodOtevreny() || sek.hidden || Math.round(lb.right) !== ${SIRKA} || lb.left < 30) { v.push('panel návodu ' + zal + ' se neotevřel zprava (' + Math.round(lb.left) + '–' + Math.round(lb.right) + ')'); continue; }
        [].forEach.call(lis.querySelectorAll('button,p,span'), function (e) { var b = e.getBoundingClientRect(); if (b.width && (b.left < lb.left - 1 || b.right > lb.right + 1)) v.push('panel ' + zal + ' (IS): ' + (e.id || e.tagName) + ' přes okraj ' + Math.round(b.left) + '–' + Math.round(b.right)); });
        if (sek.scrollHeight > sek.clientHeight + 1) v.push('panel ' + zal + ' (IS): stránka se do panelu nevejde (' + sek.scrollHeight + ' z ' + sek.clientHeight + ' px)');
        // 2026-10-31 (owner „nota musí být přímo nad svíčkou, zarovnat“): osa noty = osa svislé svíčky (kresba 7–27 px → osa 17 px od levé hrany SVG)
        var ns = document.querySelector('#' + pre + '-pb svg').getBoundingClientRect(), sx = document.getElementById(pre + '-sv').getBoundingClientRect().left + 17;
        if (Math.abs((ns.left + ns.right) / 2 - sx) > 1.5) v.push('nota panelu ' + pre + ' není nad svíčkou (o ' + ((ns.left + ns.right) / 2 - sx).toFixed(1) + ' px)');
        var au = document.getElementById(pre + '-a'); au.muted = true;
        for (var k6 = 0; k6 < 50 && !(isFinite(au.duration) && au.duration > 0); k6++) await sl(100);
        document.getElementById(pre + '-pb').click(); await sl(3000);
        var st = _SVICKY[pre]._stav();
        if (st.delka < 1 || au.paused) v.push('panel ' + pre + ': svíčka se nevytáhla nebo hlas nehraje (' + JSON.stringify(st) + ', paused ' + au.paused + ')');
        if (pre === 'nav') {   // stránky s hlasem: počet předělů = počet stránek, u třetího předělu stojí třetí stránka
          var pr = RUNAR_NAVOD_HLAS.is.strany, kde = document.getElementById('navod-kde');
          if (pr.length !== _navodStran() || RUNAR_NAVOD_HLAS.en.strany.length !== pr.length) v.push('návod má ' + _navodStran() + ' stránek, nahrávka ' + pr.length + ' předělů');
          // časy předělů proti délce textu (2026-12-29: porovnávaly se samy se sebou, takže špatné časy prošly). Podíl znaků × délka nahrávky
          // sedí na 1,8 s v IS a 0,4 s v EN; víc než 4 s = stránka se otáčí jinde, než kde hlas čte.
          for (var lj of ['en', 'is']) {
            var na = lj === 'is' ? au : new Audio(RUNAR_NAVOD_HLAS.en.src);
            for (var k9 = 0; k9 < 80 && !(isFinite(na.duration) && na.duration > 0); k9++) await sl(100);
            var zn = UI_TEXT[lj].guide_lines.map(function (x) { return x.replace(/<[^>]*>/g, '').length; }), vse = zn.reduce(function (a, b) { return a + b; }, 0);
            if (!(na.duration > 0)) v.push('nahrávka návodu ' + lj + ' se nenačetla');
            else RUNAR_NAVOD_HLAS[lj].strany.forEach(function (cas, i) {
              var cek = zn.slice(0, i * NAVOD_VET).reduce(function (a, b) { return a + b; }, 0) / vse * na.duration;
              if (Math.abs(cas - cek) > 4) v.push('návod ' + lj + ': stránka ' + (i + 1) + ' začíná v ' + cas + ' s, podle textu kolem ' + cek.toFixed(1) + ' s');
            });
          }
          au.currentTime = pr[2] + 0.3; for (var k8 = 0; k8 < 30 && kde.textContent.indexOf('3 /') !== 0; k8++) await sl(100);
          if (kde.textContent.indexOf('3 /') !== 0) v.push('hlas návodu neotočil stránku (je ' + kde.textContent + ')');
        }
        // 2026-12-27: na zatíženém počítači Chrome po skoku uvízl (8 s přesně na místě skoku, push neprošel, samotná kontrola 2× v pořádku)
        // → skok, po kterém se hlas nepohnul vůbec, jednou zopakovat; vada přehrávače se ukáže i podruhé.
        for (var pokus = 0; pokus < 2 && !au.ended; pokus++) {
          var cilS = Math.max(0, au.duration - 0.3 - pokus); if (pokus && au.currentTime > cilS + 1.05) break;
          au.currentTime = cilS;   // délku nenačtené MP3 prohlížeč jen odhadne → čekat na skutečný konec
          for (var k7 = 0; k7 < 80 && !au.ended; k7++) await sl(100);
        }
        var dohral = au.ended, kdeA = au.currentTime;   // po zmizení svíčky se zvuk vrátí na začátek → konec číst hned
        await sl(3800);
        if (!dohral) v.push('panel ' + pre + ': hlas nedohrál (' + kdeA.toFixed(1) + ' z ' + au.duration.toFixed(1) + ' s)');
        else if (_SVICKY[pre]._stav().delka !== 0) v.push('svíčka panelu ' + pre + ' po dohrání nezmizela');
        document.getElementById(pre + '-pb').click(); await sl(pre === 'nav' ? 400 : 2800);   // návod: přepnout, než se svíčka zapálí (hlas pak nesmí začít); rituál: zavřít za řeči
        if (pre === 'rit' && au.paused) v.push('panel rit: druhé přehrání nezačalo');
        if (pre === 'nav') navodZalozka('ritual'); else navodZavri();
        await sl(pre === 'nav' ? 2200 : 700); if (!au.paused) v.push('panel ' + pre + ': hlas hraje po ' + (pre === 'nav' ? 'přepnutí záložky' : 'zavření'));
        if (navodOtevreny()) { navodZavri(); await sl(600); }
        if (navodOtevreny()) v.push('panel návodu se nezavřel');
      }
      setLang('en'); return v; })`;
    const vPs = await ev(PREHRAVAC + '(true)');   // samotest: svíčka odsunutá o 26 px (vyhrazené místo vlevo, jako náhled 2) se musí poznat
    if (!vPs || !vPs.some((x) => /mezery/.test(x))) vady.push('SAMOTEST: odsunutou svíčku (nesouměrné mezery) kontrola nepoznala — ' + JSON.stringify(vPs));
    const vP = await ev(PREHRAVAC + '(false)');
    if (!vP) vady.push('přehrávač: nešlo změřit'); else vP.forEach((x) => vady.push('přehrávač: ' + x));
    // 2026-10-28 (hlášení 8a6f3ff6): statické stránky — zásady a nápověda (EN i IS), týž telefon a táž měření.
    const STRANKY = ['runar-privacy.html', 'runar-help.html'];
    for (const st of STRANKY) for (const jaz of ['en', 'is']) {
      await ev(`localStorage.setItem('runar_lang', '${jaz}'); 1`);   // stránka je v jazyce appky (přepínač na ní od 2026-10-28 není)
      await cmd('Page.navigate', { url: URL.replace('runar-reader.html', st) });
      for (let k = 0; k < 60; k++) { await sleep(150); if (await ev(`document.readyState === 'complete'`)) break; }
      await sleep(500);
      const m = await ev(MERENI);
      const jm = st + ' (' + jaz + ')';
      if (!m) { vady.push(jm + ': nešlo změřit'); continue; }
      if (m.docW > m.W + 1) vady.push(jm + ': stránka je širší než telefon (' + m.docW + ' > ' + m.W + ' px) — posouvá se do strany');
      if (m.pocet) vady.push(jm + ': ' + m.pocet + ' prvků přes okraj — ' + m.mimo.join(' · '));
      // 2026-12-24 (audit CODE-web): táž stránka na počítači — tabulka zásad tam měla 1 747 px (IS 2 468) a telefon to neviděl.
      await cmd('Emulation.setDeviceMetricsOverride', { width: 1024, height: 800, deviceScaleFactor: 1, mobile: false }); await sleep(150);
      const sirokaPc = await ev('document.documentElement.scrollWidth');
      await cmd('Emulation.setDeviceMetricsOverride', { width: SIRKA, height: VYSKA, deviceScaleFactor: 2, mobile: true }); await sleep(150);
      if (!(sirokaPc > 0 && sirokaPc <= 1025)) vady.push(jm + ': na počítači (1024 px) je stránka široká ' + sirokaPc + ' px — sloupce mimo obraz');
      if (process.env.RUNAR_TEL_SNIMEK) { const sn = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(path.join(process.env.RUNAR_TEL_SNIMEK, st.replace('.html', '') + '_' + jaz + '.png'), Buffer.from(sn.result.data, 'base64')); }
    }
    vady.forEach((v) => console.log('        ' + v));
    rekni(!vady.length, 'telefon ' + SIRKA + ' px: v ' + STAVY.length + ' stavech appky a na zásadách i nápovědě (EN, IS) nic nepřetéká přes okraj a stránka se neposouvá do strany; lišta s krátkým i dlouhým jménem bez překryvu; přehrávač se stejnými mezerami a posunem po svíčce', vady.length + ' vad(a)');
    rekni(!exc.length, 'bez chyb JS', exc.map((x) => (x.exception && x.exception.description || x.text || '').split('\n')[0]).join(' | ').slice(0, 300));
  } catch (e) { rekni(false, 'prohlížeč spadl', String(e && e.message || e).slice(0, 200)); }
  const dialogy = poj ? poj.hotovo() : [];
  if (dialogy.length) rekni(false, 'stránka otevřela dialog (sám potvrzen, jinak by kontrolu zablokoval)', dialogy.join(' · '));
  try { proc.kill(); } catch (e) {}
  srv.close();
  setTimeout(() => {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
    console.log(fail ? 'FAIL  appka na telefonu: ' + fail + ' selhalo' : 'OK    appka na telefonu: nic nepřetéká, nic se neposouvá do strany');
    process.exit(fail ? 1 : 0);
  }, 300);
})();
