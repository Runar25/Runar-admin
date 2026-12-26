// Změří skutečnou appku na telefonech ve více verzích. node mer_appku.js <verze,…> <jazyky> <rozměry> [stavy]
//   verze: zive | tune | sedm | navrh (tune + navrh.css)   rozměry: 360x640,390x700
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = 'C:/Users/zkuku/Downloads/Runar-admin', SEM = __dirname;
const [VER, JAZ, ROZ, JEN] = [(process.argv[2] || 'zive,tune').split(','), (process.argv[3] || 'en').split(','), (process.argv[4] || '360x640').split(','), process.argv[5] ? process.argv[5].split(',') : null];
const REV = { zive: '04eed96', tune: '594d8b6', sedm: '04eed96', navrh: '594d8b6', velky: '594d8b6', maly: '594d8b6' };
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
const DPR = +(process.env.DPR || 1);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cache = {};
const git = (rev, f) => { const k = rev + f; if (!(k in cache)) { try { cache[k] = cp.execFileSync('git', ['-C', ROOT, 'show', rev + ':v2/' + f], { maxBuffer: 1 << 27, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { cache[k] = null; } } return cache[k]; };
function navic(v) {
  if (/navrh|velky|maly/.test(v)) return fs.readFileSync(path.join(SEM, 'navrh.css'), 'utf8') + (v === 'velky' ? ':root{--read-size:21px;--read-line:1.8}' : v === 'maly' ? ':root{--read-size:16px;--read-line:1.55}' : '');
  if (v === 'sedm') { const s = fs.readFileSync(ROOT + '/docs/nahledy/2026-12-25-druhy-textu.build.js', 'utf8'); const a = s.indexOf('const DRUHY'), b = s.indexOf('const MERENI');
    return fs.readFileSync(ROOT + '/docs/nahledy/2026-12-25-literata/literata.css', 'utf8').replace(/url\(/g, 'url(fonts/') + new Function(s.slice(a, b) + ';return SJEDNOCENO')(); }
  return '';
}
const srv = http.createServer((q, r) => {
  const m = decodeURIComponent(q.url.split('?')[0]).match(/^\/([a-z]+)\/v2\/(.+)$/); if (!m) { r.writeHead(404); return r.end(); }
  let b = git(REV[m[1]], m[2]); if (!b && /literata/.test(m[2])) b = git('594d8b6', m[2]);
  if (!b) { r.writeHead(404); return r.end(); }
  if (m[2] === 'runar-reader.css') b = Buffer.from((m[1] === 'sedm' ? b.toString('utf8').replace(/'Cormorant Garamond'/g, "'Literata'") : b.toString('utf8')) + '\n' + navic(m[1]));
  r.writeHead(200, { 'Content-Type': TYPY[path.extname(m[2])] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(b);
});
const TX = { en: 'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?',
  is: 'Ketillinn flautar en blaðið á borðinu er aðeins hálfskrifað. Tvennt getur skipt máli í senn og samt ekki komist fyrir á sömu stundu. Stóllinn er dreginn frá, flautið þagnar og hálf setning stendur eftir á blaðinu. Þegar penninn snýr aftur að blaðinu, hvað er þá eftir af línunni sem stöðvaðist á miðri leið?' };
const VT = { en: '✦ What waits until later still takes up room in the day.', is: '✦ Það sem bíður til seinna tekur samt pláss í deginum.' };
const PRIPRAVA = (j) => `(async function () {
  var T = ${JSON.stringify(TX[j])}, V = ${JSON.stringify(VT[j])}; window.__T = T; window.__V = V;
  callProxy = async function (s, p, tok) { var n = _spreadMode === 'single' ? 1 : _spreadMode === 'norns' ? 3 : 9; return { text: Array(n).fill(T).join('\\n\\n') + '\\n\\n' + V, reading_id: 'x' }; };
  syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = _rodJazyk = _rodPushNacti = async function () {};
  maybeShowWhereToStart = _maybeShowTesterConsent = showTopbarGreeting = function () {};
  stream = async function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
  var prazdno = new Proxy(function () {}, { get: function (o, k) { return k === 'then' ? function (ok) { ok({ data: [], error: null }); } : function () { return prazdno; }; } }); sb.from = function () { return prazdno; };
  _rodVidet = function () { return true; }; _rodSmi = function () { return false; };
  document.documentElement.classList.remove('uvod'); document.querySelectorAll('.uvod').forEach(function (e) { e.classList.remove('uvod'); });
  window.__prihlas = function () { currentUser = { id: 'nahled', email: 'x@example.invalid' }; userName = 'Kuky'; userTier = 'premium'; userCredits = 75; profileLoaded = true; userTreeFounded = true; updateAuthUI(); updateBanners(); updateUIText(); _rodPaint(); };
  lang = '${j}'; try { setLang('${j}'); } catch (e) {} updateUIText();
  window.__k = RUNES.find(function (r) { return r.n === 'Kenaz'; });
  window.__zavri = function () { document.querySelectorAll('.modal-overlay').forEach(function (m) { m.classList.remove('open'); }); try { closeSidePanel(); } catch (e) {} };
  var st = document.createElement('style'); st.textContent = '*{animation-duration:0s!important;transition:none!important}'; document.head.appendChild(st);
  return 'ok'; })()`;
const AA = `(function () { var b = document.createElement('button'); b.className = 'aa-btn'; b.textContent = 'Aa'; var h = document.getElementById('hamburger-btn'); h.parentNode.insertBefore(b, h); return 1; })()`;
const LIST = `(function () { if (!document.querySelector('.aa-btn')) return; var s = getComputedStyle(document.documentElement), f = parseFloat(getComputedStyle(document.querySelector('.out-txt')).fontSize), d = document.createElement('div'), is = lang === 'is'; d.className = 'aa-list';
  d.innerHTML = '<div><label>' + (is ? 'LETURSTÆRÐ' : 'TEXT SIZE') + '<input type="range" min="15" max="21" value="' + f + '"></label><label>' + (is ? 'LÍNUBIL' : 'LINE SPACING') + '<input type="range" min="1.5" max="1.9" step="0.05" value="' + s.getPropertyValue('--read-line') + '"></label></div><div class="p"><button>' + (is ? 'ENDURSTILLA' : 'RESET') + '</button><button>' + (is ? 'LOKIÐ' : 'DONE') + '</button></div>'; document.body.appendChild(d); })();`;
const VYKLAD = (m, n) => `showAppTab('reading'); resetReader(); _readingMode='mine'; startReading(); _foundingPending = false; _setSpreadMode('${m}'); for (var i = 0; i < ${n}; i++) { readerRune = RUNES[i]; await readRune(); } await readRune();`;
const STAVY = {   // [akce, okno které roluje uvnitř (nebo null = stránka), co má být vidět bez rolování]
  uvod: ["showAppTab('reading');", null, '#begin-btn'],
  prihlaseni: ["__zavri(); openAuthModal();", '#auth-modal .modal', null],
  formular: ["__zavri(); __prihlas(); showAppTab('reading'); resetReader();", null, '#begin-btn'],
  tah: ["resetReader(); _readingMode='mine'; startReading();", null, '#btn-random'],
  tah9: ["_setSpreadMode('yggdrasil'); for (var i = 0; i < 4; i++) { readerRune = RUNES[i]; await readRune(); }", null, '#btn-random'],
  cteni: ["showAppTab('reading'); resetReader(); _readingMode='mine'; startReading(); _setSpreadMode('single'); readerRune = window.__k; await readRune();", null, '#out-short'],
  aa: [LIST, null, null],
  norny: ["(document.querySelector('.aa-list') || document.createElement('i')).remove(); " + VYKLAD('norns', 3), null, '#s3-norns-lbl'],
  yggdrasil: [VYKLAD('yggdrasil', 9), null, '#s9-yggdrasil-lbl'],
  zivotni: [`showAppTab('liferune'); (function () { var s = document.getElementById('tree-life-rune-section'), e = document.getElementById('tree-reading-exists');
    [].forEach.call(s.children, function (c) { if (!c.contains(e)) c.style.display = 'none'; }); for (var p = e; p !== s; p = p.parentElement) p.style.display = 'block'; s.style.display = 'block';
    [].forEach.call(e.parentElement.children, function (c) { if (c !== e) c.style.display = 'none'; });
    document.getElementById('tree-rune-name-exists').textContent = 'KENAZ'; document.getElementById('tree-rune-glyph-exists').innerHTML = '<span class="rlbl-glyph">' + runeSvg(window.__k, { frame: true, cls: 'rlbl-stone' }) + '</span>';
    document.getElementById('tree-reading-text').innerHTML = t('coll_rune').Kenaz.map(escapeHtml).join('<br><br>'); })();`, null, '#tree-reading-text'],
  runadne: ["_rodUkaz('Kenaz', t('coll_rune').Kenaz.join('\\n\\n'), lang); showAppTab('runeday');", null, '#rod-result .tree-reading-text'],
  kolekce: ["__zavri(); showAppTab('collection');", null, null],
  runa: ["(function () { var c = [].find.call(document.querySelectorAll('.coll-cell'), function (x) { return /kenaz/i.test(x.textContent); }); openCollDetail(window.__k, c, true); })();", null, null],
  denik: ["try { closeCollDetail(); } catch (e) {} showAppTab('journal'); renderJournal(['Kenaz','Fehu','Isa','Raido'].map(function (n, i) { return { id: 'j' + i, kind: 'single', rune_name: n, rune_glyph: 'k', lang: lang, created_at: '2026-12-2' + i + 'T10:00:00Z', short_text: __T + '\\n\\n' + __V, deep_text: '' }; }));", null, null],
  zapis: ["toggleJournalEntry(0);", null, null],
  ucty: ["openJourney();", '#journey-modal .modal', null],
  menu: ["__zavri(); openSidePanel();", '#side-panel', null],
  navod: ["__zavri(); showAppTab('reading'); resetReader(); document.getElementById('read-guide-lbl').click(); await new Promise(function (r) { setTimeout(r, 1200); });", null, null],
  dlouhe: ["userName = 'Aðalheiður Sigurðardóttir'; updateAuthUI(); showAppTab('collection');", null, null],
  pozdrav: ["userName = 'Kuky'; updateAuthUI(); var g = document.getElementById('topbar-greeting'); g.textContent = lang === 'is' ? 'Það er gaman að sjá þig.' : 'Good to see you again.'; g.style.transition = 'none'; g.classList.add('show');", null, null],
  jmeno: ["__zavri(); showNamePrompt(true);", '#name-overlay > *', null],
};
const MER = (okno, vid) => `(function () {
  var W = innerWidth, V = innerHeight, o = ${okno ? `document.querySelector('${okno}')` : 'null'}, doc = document.documentElement, r = {};
  var vid = function (e) { if (!e.getClientRects().length) return false; for (var x = e; x && x.nodeType === 1; x = x.parentElement) { var c = getComputedStyle(x); if (c.visibility === 'hidden' || +c.opacity === 0) return false; } return true; };
  r.vyska = o ? o.scrollHeight : document.body.scrollHeight; r.okno = o ? o.clientHeight : V; r.sirka = Math.max(doc.scrollWidth, o ? o.scrollWidth + W - o.clientWidth : 0) - W;
  var zlom = [], uzky = [], mim = [], mal = [], koren = o || document.body, min = {};
  koren.querySelectorAll('*').forEach(function (e) { if (e.closest('svg') || !vid(e)) return;
    var own = [].filter.call(e.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); }); if (!own.length) return;
    var c = getComputedStyle(e), rg = document.createRange(); rg.selectNodeContents(e); var rc = rg.getClientRects(), top = {}; [].forEach.call(rc, function (q) { if (q.width > 1) top[Math.round(q.top / 6)] = 1; });
    var fs = parseFloat(c.fontSize), radku = Math.round(rg.getBoundingClientRect().height / (parseFloat(c.lineHeight) || fs * 1.25)), t = e.textContent.trim().replace(/\\s+/g, ' '), jm = (e.id ? '#' + e.id : '.' + String(e.className).split(' ')[0]) + ' «' + t.slice(0, 26) + '»';
    if (/Cinzel/.test(c.fontFamily) && radku > 1 && Object.keys(top).length > 1) zlom.push(jm + ' ' + radku + 'ř');
    var b = e.getBoundingClientRect(); if (b.right > W + 1 && b.left < W - 1) mim.push(jm); if (e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(c.overflowX)) mim.push('useknuto ' + jm);
    if (fs < 10.4) mal.push(fs.toFixed(1) + ' ' + jm);
    if (t.length > 120 && !e.querySelector('p,div')) uzky.push(jm.split(' ')[0] + ' ' + Math.round(t.length / Math.max(1, radku)) + ' zn/ř × ' + radku + 'ř ' + fs + 'px');
  });
  r.zlom = zlom; r.radky = uzky; r.mimo = mim; r.male = mal.length; r.maleKde = mal.slice(0, 40);
  var c = ${vid ? `document.querySelector('${vid}')` : 'null'}; if (c && c.getClientRects().length) { var q = c.getBoundingClientRect(); r.cil = [Math.round(q.top + scrollY), Math.round(q.bottom + scrollY)]; }
  return r; })()`;

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const P = srv.address().port;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mer-')), VYST = process.env.VYST || path.join(os.tmpdir(), 'runar-mer'); fs.mkdirSync(VYST, { recursive: true });
  const ch = cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  setTimeout(() => { console.log('ČAS VYPRŠEL'); ch.kill(); process.exit(2); }, 100000).unref();
  let port = null; for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) { /* čeká */ } }
  const vysl = {}, prace = []; for (const v of VER) for (const j of JAZ) for (const d of ROZ) prace.push([v, j, d]);
  const jedna = async ([v, j, d]) => {
    const [w, h] = d.split('x').map(Number), key = [v, j, d].join(' ');
    const pg = await (await fetch('http://127.0.0.1:' + port + '/json/new?about:blank', { method: 'PUT' })).json();
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
    let id = 0; const cek = {}; ws.onmessage = (m) => { const x = JSON.parse(m.data); if (cek[x.id]) { cek[x.id](x); delete cek[x.id]; } };
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; cek[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => { const r = (await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
    await cmd('Page.enable'); await cmd('Network.enable'); await cmd('Network.setBlockedURLs', { urls: ['*supabase.co*', '*elevenlabs*'] });
    await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: DPR, mobile: w < 700 });
    await cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'Math.random = function () { return 0.3; };' });
    await cmd('Page.navigate', { url: 'http://127.0.0.1:' + P + '/' + v + '/v2/runar-reader.html' });
    for (let i = 0; i < 80; i++) { await sleep(150); if (await ev("typeof readRune === 'function' && document.readyState === 'complete'")) break; }
    await sleep(900); await ev(PRIPRAVA(j)); if (/navrh|velky|maly/.test(v)) await ev(AA); await ev('document.fonts.ready.then(function(){return 1})');
    vysl[key] = {};
    for (const [k, [akce, okno, cil]] of Object.entries(STAVY)) {
      try { await ev(`(async function () { ${akce} })()`); } catch (e) { vysl[key][k] = { chyba: String(e.message).slice(0, 160) }; continue; }
      if (JEN && !JEN.includes(k)) continue;
      await sleep(250); await ev('window.scrollTo(0,0)');
      if (/navrh|velky|maly/.test(v)) await ev(`(function () { var b = document.getElementById('hb-btn'); if (b) b.style.display = ${/^(cteni|norny|yggdrasil|zivotni|runadne|runa|zapis|aa)$/.test(k)} ? 'none' : ''; return 1; })()`);
      const m = vysl[key][k] = await ev(MER(okno, cil));
      if (process.env.FOTO !== '0') {
        if (okno) await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: Math.min(2600, m.vyska + 60), deviceScaleFactor: DPR, mobile: w < 700 });
        const s = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !okno, clip: { x: 0, y: 0, width: w, height: okno ? Math.min(2600, m.vyska + 60) : Math.min(3200, m.vyska), scale: 1 } });
        if (s.result) fs.writeFileSync(path.join(VYST, [k, v, j, d].join('_') + '.png'), Buffer.from(s.result.data, 'base64'));
        if (okno) await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: DPR, mobile: w < 700 });
      }
    }
    ws.close(); await fetch('http://127.0.0.1:' + port + '/json/close/' + pg.id);
  };
  const fr = prace.slice(); await Promise.all(Array.from({ length: 4 }, async () => { while (fr.length) await jedna(fr.shift()); }));
  ch.kill(); srv.close();
  fs.writeFileSync(path.join(VYST, 'mer_' + VER.join('-') + '_' + JAZ.join('-') + '_' + ROZ.join('-') + '.json'), JSON.stringify(vysl, null, 1));
  for (const j of JAZ) for (const d of ROZ) { console.log('\n== ' + j + ' ' + d + '   výška v obrazovkách (px) | cíl dole | Cinzel na víc řádků | mimo');
    for (const k of Object.keys(STAVY)) { if (JEN && !JEN.includes(k)) continue; console.log(k.padEnd(11) + VER.map((v) => { const m = vysl[[v, j, d].join(' ')][k]; return m.chyba ? 'CHYBA ' + m.chyba : ((m.vyska / m.okno).toFixed(1) + ' (' + m.vyska + ')').padEnd(12) + (m.cil ? ' ↓' + m.cil[1] : '').padEnd(7) + ' zl' + m.zlom.length + ' mim' + m.mimo.length + (m.mimo.length ? ' ' + m.mimo.slice(0, 2).join(',') : '') + ' <10.4:' + m.male + (m.sirka > 0 ? ' ŠÍŘKA+' + m.sirka : ''); }).join(' | ')); } }
  process.exit(0);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
