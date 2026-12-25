// Náhled: kde bude ovládání velikosti textu a řádkování (owner 2026-12-25: „zabudovat upravu velikosti textu a ratadkovani pro text vykladu … bud do menu
// nebo primo u vykaldu.nebo jinak. chtel bych vydet navrhy!, to plati i pro staticke runy“). CODE-web.
// Tři telefony (u textu · v menu · v horní liště), v každém čtyři SKUTEČNÉ obrazovky appky z v2/ (headless Chrome, server odpojený), už písmem Literata.
//   node docs/nahledy/2026-12-25-velikost-textu.build.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..'), V2 = path.join(ROOT, 'v2'), LIT = path.join(__dirname, '2026-12-25-literata');
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPY[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
const CTENI = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?\n\n\u2726 What waits until later still takes up room in the day.';

// Životní runa a runa dne: texty si appka tvoří pro každého zvlášť, proto je tu jako výplň text téže runy z Kolekce (jen kvůli vzhledu).
const PRIPRAVA = `(async function () {
  callProxy = async function () { return { text: ${JSON.stringify(CTENI)}, reading_id: 'x' }; };
  syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = _rodJazyk = _rodPushNacti = async function () {};
  stream = async function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
  var prazdno = new Proxy(function () {}, { get: function (o, k) { return k === 'then' ? function (ok) { ok({ data: [], error: null }); } : function () { return prazdno; }; } });
  sb.from = function () { return prazdno; };   // databáze odpojená: Kolekce se vykreslí hned, bez čekání na síť
  _rodVidet = function () { return true; }; _rodSmi = function () { return false; };
  currentUser = { id: 'nahled', email: 'x@example.invalid' }; userTier = 'premium'; lang = 'en'; profileLoaded = true;
  updateAuthUI(); updateBanners(); updateUIText(); _rodPaint();
  document.querySelectorAll('.modal-overlay').forEach(function (m) { m.classList.remove('open', 'show'); });
  var _aa = document.getElementById('aa'); if (_aa) _aa.remove();   // vlastní Aa appky (ve stavbě) pryč, ukazují se jen návrhy
  window.__k = RUNES.find(function (r) { return r.n === 'Kenaz'; });
  window.__snim = function (el) {
    el.querySelectorAll('[data-pryc]').forEach(function (e) { e.removeAttribute('data-pryc'); });
    el.querySelectorAll('*').forEach(function (e) { if (!e.closest('svg') && !e.getClientRects().length) e.setAttribute('data-pryc', ''); });
    var k = el.cloneNode(true);
    k.querySelectorAll('[data-pryc],script').forEach(function (e) { e.remove(); });
    k.querySelectorAll('*').forEach(function (e) { [].slice.call(e.attributes).forEach(function (a) { if (/^on/.test(a.name)) e.removeAttribute(a.name); }); });
    return k.outerHTML.replace(/<!--[\\s\\S]*?-->/g, '');
  };
  return 'ok';
})()`;
const OBR = {
  reading: `showAppTab('reading'); resetReader(); _readingMode = 'mine'; userCredits = 5; startReading(); readerRune = window.__k; await readRune();`,
  liferune: `showAppTab('liferune'); (function () { var s = document.getElementById('tree-life-rune-section'), e = document.getElementById('tree-reading-exists');
    [].forEach.call(s.children, function (c) { if (!c.contains(e)) c.style.display = 'none'; }); for (var p = e; p !== s; p = p.parentElement) p.style.display = 'block'; s.style.display = 'block';
    [].forEach.call(e.parentElement.children, function (c) { if (c !== e) c.style.display = 'none'; });
    document.getElementById('tree-rune-name-exists').textContent = 'KENAZ';
    document.getElementById('tree-rune-glyph-exists').innerHTML = '<span class="rlbl-glyph">' + runeSvg(window.__k, { frame: true, cls: 'rlbl-stone' }) + '</span>';
    document.getElementById('tree-reading-text').innerHTML = t('coll_rune').Kenaz.map(escapeHtml).join('<br><br>'); })();`,
  runeday: `_rodUkaz('Kenaz', t('coll_rune').Kenaz.join('\\n\\n'), 'en'); showAppTab('runeday');`,
  collection: `showAppTab('collection'); await new Promise(function (r) { setTimeout(r, 400); }); (function () { var c = [].find.call(document.querySelectorAll('.coll-cell'), function (x) { return /kenaz/i.test(x.textContent); });
    openCollDetail(window.__k, c, true); document.querySelector('.coll-grid').style.display = 'none'; })();`,
};

async function snimky() {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'velikost-'));
  const ch = cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--window-size=390,1200', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  try {
    let port = null;
    for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) { /* ještě nenaběhl */ } }
    const pg = (await (await fetch('http://127.0.0.1:' + port + '/json/list')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
    let id = 0; const cek = {};
    ws.onmessage = (m) => { const d = JSON.parse(m.data); if (cek[d.id]) { cek[d.id](d); delete cek[d.id]; } };
    const cmd = (method, params) => new Promise((ok) => { const i = ++id; cek[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (e) => {
      const r = (await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result;
      if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text);
      return r.result.value;
    };
    await cmd('Page.enable'); await cmd('Network.enable'); await cmd('Network.setBlockedURLs', { urls: ['*supabase.co*', '*elevenlabs*'] });
    await cmd('Emulation.setDeviceMetricsOverride', { width: 390, height: 1200, deviceScaleFactor: 1, mobile: true });
    await cmd('Page.navigate', { url: 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html' });
    for (let i = 0; i < 80; i++) { await sleep(150); if (await ev("typeof readRune === 'function' && document.readyState === 'complete'")) break; }
    await sleep(1000); await ev(PRIPRAVA);
    const o = {};
    for (const [k, js] of Object.entries(OBR)) { await ev(`(async function () { ${js} })()`); await sleep(1300); o[k] = await ev("window.__snim(document.querySelector('.app'))"); }
    o.lista = await ev("window.__snim(document.querySelector('header.topbar'))");
    await ev('openSidePanel()'); await sleep(500); o.menu = await ev("window.__snim(document.getElementById('side-panel'))");
    for (const [k, h] of Object.entries(o)) console.log(k, Math.round(h.length / 1024) + ' kB', k in OBR ? (/only a step ahead|half a sentence/.test(h) ? 'text je' : '❌ CHYBÍ TEXT') : '');
    return o;
  } finally { ch.kill(); srv.close(); }
}

const CSS = `
:root{--read:#E6E2D8;--read-size:18px;--read-line:1.7;}
html{scrollbar-width:none}html::-webkit-scrollbar{display:none}
.app{padding-bottom:60px;}
.out-txt,.tree-reading-text,#cd-rune-text p,.coll-detail-shape,.coll-audio-text{font-style:normal!important;font-size:var(--read-size)!important;line-height:var(--read-line)!important;color:var(--read)!important;}
.reading-thought{font-size:calc(var(--read-size)*.96);line-height:1.55;}
.app-tabs button{font-size:10.4px;letter-spacing:.2px;}
.app-tabs-primary button{font-size:10.4px;letter-spacing:.4px;}
.btn-voice,#start-over-btn{font-size:12.5px;}.ask-btn{font-size:12px;}
.ask-input{font-size:16px;}.ask-input::placeholder{color:var(--muted);}
.rlbl-name{font-size:20px;letter-spacing:3px;color:var(--gold-soft);}
.vta{background:none;border:0;color:var(--gold);font-family:'Cinzel',serif;font-size:17px;width:44px;height:44px;padding:0;cursor:pointer;}
.vta-tady{position:relative;}
.vta-tady>.vta{position:absolute;right:0;top:0;z-index:3;}
#single-layer1>.vta{right:10px;top:16px;}#cd-rune-lbl>.vta{top:-15px;}
.ovl label{display:block;font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:1.5px;color:var(--muted);margin-bottom:14px;}
.ovl b{float:right;color:var(--gold);font-weight:400;letter-spacing:0;}
.ovl input{width:100%;accent-color:#FFBF00;margin-top:9px;display:block;height:20px;}
.ovl .zpet{background:none;border:0;color:var(--gold);font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:1.5px;cursor:pointer;padding:6px 0;}
.okno{display:none;position:absolute;right:0;top:46px;width:236px;background:var(--panel);border:1px solid var(--border);padding:16px;z-index:9;text-align:left;}
#single-layer1>.okno{right:10px;top:60px;}#cd-rune-lbl>.okno{top:30px;}
.pruh{display:none;position:fixed;left:0;right:0;bottom:0;background:var(--panel);border-top:1px solid var(--gold);padding:16px 18px 12px;z-index:60;}
.pruh .dve{display:flex;gap:20px;}.pruh label{flex:1;}
.pruh .spod{display:flex;justify-content:space-between;}
.ano{display:block!important;}
.side-panel{transition:none;}
.vzor{font-size:var(--read-size);line-height:var(--read-line);color:var(--read);margin:0 0 14px;}`;

const HRANI = `(function () {
  var V = window.VAR, O = window.OBR, r = document.documentElement.style, hodn = { f: 18, l: 1.7 };
  var POLE = '<label>TEXT SIZE <b class="vf"></b><input class="sf" type="range" min="15" max="21" step="1"></label><label>LINE SPACING <b class="vl"></b><input class="sl" type="range" min="1.5" max="1.9" step="0.05"></label>';
  var all = function (s, f) { [].forEach.call(document.querySelectorAll(s), f); };
  function ukaz() {
    r.setProperty('--read-size', hodn.f + 'px'); r.setProperty('--read-line', hodn.l);
    all('.sf', function (e) { e.value = hodn.f; }); all('.sl', function (e) { e.value = hodn.l; });
    all('.vf', function (e) { e.textContent = hodn.f + ' px'; }); all('.vl', function (e) { e.textContent = String(hodn.l); });
  }
  document.addEventListener('input', function (e) { if (e.target.matches('.sf')) hodn.f = +e.target.value; else if (e.target.matches('.sl')) hodn.l = +e.target.value; else return; ukaz(); });
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('.zpet')) { hodn = { f: 18, l: 1.7 }; ukaz(); }
    else if (t.closest('.vta')) { var o = V === 'c' ? document.querySelector('.pruh') : t.closest('.vta-tady').querySelector('.okno'); o.classList.toggle('ano'); }
    else if (t.closest('.hotovo')) document.querySelector('.pruh').classList.remove('ano');
    else if (t.closest('.hamburger-btn')) menu(true);
    else if (t.closest('.side-panel-close') || t.id === 'side-overlay') menu(false);
    else if (!t.closest('.ovl')) all('.okno.ano', function (x) { x.classList.remove('ano'); });
    if (t.closest('a')) e.preventDefault();
  });
  function menu(a) { document.getElementById('side-panel').classList.toggle('open', a); document.getElementById('side-overlay').classList.toggle('open', a); }
  window.obrazovka = function (k) {
    document.getElementById('tu').innerHTML = O[k]; menu(false); window.scrollTo(0, 0);
    if (V === 'a') {
      var kam = document.querySelector({ reading: '#single-layer1', liferune: '#tree-reading-exists', runeday: '#rod-result', collection: '#cd-rune-lbl' }[k]);
      kam.classList.add('vta-tady');
      kam.insertAdjacentHTML('beforeend', '<button class="vta" aria-label="Text size">Aa</button><div class="okno ovl">' + POLE + '<button class="zpet">RESET</button></div>');
    }
    ukaz();
  };
  if (V === 'b') document.getElementById('sp-lang-sec').insertAdjacentHTML('afterend', '<div class="side-panel-section ovl"><div class="side-panel-lbl">READING TEXT</div><p class="vzor">What waits until later still takes up room.</p>' + POLE + '<button class="zpet">RESET</button></div>');
  if (V === 'c') {
    document.querySelector('.hamburger-btn').insertAdjacentHTML('beforebegin', '<button class="vta" aria-label="Text size" style="margin:-12px -8px;flex-shrink:0">Aa</button>');
    document.body.insertAdjacentHTML('beforeend', '<div class="pruh ovl"><div class="dve">' + POLE + '</div><div class="spod"><button class="zpet">RESET</button><button class="zpet hotovo">DONE</button></div></div>');
  }
  window.obrazovka('reading');
  window.otevri = function () { if (V === 'b') menu(true); else document.querySelector('.vta').click(); };
})();`.replace("if (t.closest('.zpet')) {", "if (t.closest('.zpet') && !t.closest('.hotovo')) {");

(async () => {
  const s = await snimky();
  const inl = (f, d) => fs.readFileSync(path.join(d, f), 'utf8').replace(/url\(([^)]+\.woff2)\)/g, (m, x) => 'url(data:font/woff2;base64,' + fs.readFileSync(path.join(d, x)).toString('base64') + ')');
  const cinzel = inl('fonts.css', path.join(V2, 'fonts')).split('@font-face').filter((b, i) => i === 0 || /'Cinzel'/.test(b)).join('@font-face');
  const css = cinzel + inl('literata.css', LIT) + fs.readFileSync(path.join(V2, 'runar-reader.css'), 'utf8').replace(/'Cormorant Garamond'/g, "'Literata'") + CSS;
  const D = { css, s, js: HRANI };
  const html = `<!doctype html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Velikost textu a řádkování: tři návrhy</title>
<style>
body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.5 system-ui,sans-serif;padding:24px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}p{margin:0 0 14px;color:#a9b8c8;max-width:62em}
.prep{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.prep button{font:inherit;font-size:15px;background:#10151f;color:#dfe6ee;border:1px solid #33415a;padding:8px 14px;cursor:pointer}
.prep button.on{border-color:#FFBF00;color:#FFBF00}
.rada{display:flex;gap:22px;align-items:flex-start;overflow-x:auto;padding-bottom:12px}
.sl{flex:0 0 390px}.sl h2{font-size:17px;margin:0 0 4px}.sl p{font-size:14.5px;min-height:4.6em;margin:0 0 10px}
iframe{width:390px;height:780px;border:1px solid #223;display:block;background:#0a0c12}
</style></head><body>
<h1>Velikost textu a řádkování: tři návrhy</h1>
<p>Vyber obrazovku, změní se ve všech třech telefonech. Pak v nich zkus ovládání. Text životní runy a runy dne je jen výplň z Kolekce.</p>
<div class="prep"><button data-k="reading" class="on">Rune Reading</button><button data-k="liferune">Life Rune</button><button data-k="runeday">Rune of the Day</button><button data-k="collection">Runes Collection</button></div>
<div class="rada">
<div class="sl"><h2>A. U každého textu</h2><p>„Aa“ stojí v rohu textu a otevře malé okno přímo nad ním.</p><iframe data-v="a"></iframe></div>
<div class="sl"><h2>B. V menu</h2><p>Oddíl „Reading text“ v menu pod jazykem, s ukázkovou větou.</p><iframe data-v="b"></iframe></div>
<div class="sl"><h2>C. V horní liště</h2><p>Jedno „Aa“ v liště na všech obrazovkách, ovládání vyjede dole a text nad ním se mění před očima.</p><iframe data-v="c"></iframe></div>
</div>
<script>
var D = ${JSON.stringify(D).replace(/<\//g, '<\\/')};
var ramy = document.querySelectorAll('iframe');
ramy.forEach(function (f) {
  f.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>' + D.css + '</style></head><body>' + D.s.lista + '<div id="tu"></div><div class="side-overlay" id="side-overlay"></div>' + D.s.menu
    + '<script>window.VAR=' + JSON.stringify(f.dataset.v) + ';window.OBR=parent.D.s;' + D.js + '<\\/script></body></html>';
  f.onload = function () { f.contentWindow.otevri(); };
});
document.querySelector('.prep').onclick = function (e) {
  var k = e.target.dataset.k; if (!k) return;
  this.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === e.target); });
  ramy.forEach(function (f) { f.contentWindow.obrazovka(k); });
};
</script></body></html>`;
  fs.writeFileSync(path.join(__dirname, '2026-12-25-velikost-textu.html'), html);
  console.log('zapsáno', Math.round(html.length / 1024) + ' kB');
  process.exit(0);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
