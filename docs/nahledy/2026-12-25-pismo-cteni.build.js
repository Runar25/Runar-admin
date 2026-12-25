// Náhled k rozhodnutí o písmu čtení (owner 2026-12-25: zadání od Gemini, „napred by jsi je tu navrhl az je schavalim tak je udelame“). CODE-web.
// Vezme SKUTEČNOU obrazovku hotového čtení z v2/ (headless Chrome, server i databáze odpojené, text podstrčený) a ukáže ji třikrát vedle sebe:
// dnes · můj návrh · přesně podle Gemini. Písma appky jsou v souboru, Literata a Inter se v NÁHLEDU berou z Google Fonts (v appce by musela
// být u nás, DECISIONS 2026-10-10 (32)).
//   node docs/nahledy/2026-12-25-pismo-cteni.build.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..'), V2 = path.join(ROOT, 'v2');
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPY[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
const CTENI = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?\n\n\u2726 What waits until later still takes up room in the day.';

const SNIMEK = `(async function () {
  callProxy = async function () { return { text: ${JSON.stringify(CTENI)}, reading_id: 'x' }; };
  syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = async function () {};
  stream = async function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
  currentUser = { id: 'nahled', email: 'x@example.invalid' }; userTier = 'premium'; lang = 'en'; profileLoaded = true;
  updateAuthUI(); updateBanners(); updateUIText(); showAppTab('reading'); resetReader(); _readingMode = 'mine'; userCredits = 5;
  startReading(); readerRune = RUNES.find(function (r) { return r.n === 'Kenaz'; }); await readRune();
  await new Promise(function (r) { setTimeout(r, 1500); });
  var app = document.querySelector('.app');
  // jen viditelné prvky: skryté označit v živé stránce, z kopie vyhodit
  app.querySelectorAll('*').forEach(function (e) { if (!e.closest('svg') && !e.getClientRects().length) e.setAttribute('data-pryc', ''); });
  var k = app.cloneNode(true);
  k.querySelectorAll('[data-pryc],script').forEach(function (e) { e.remove(); });
  k.querySelectorAll('*').forEach(function (e) { [].slice.call(e.attributes).forEach(function (a) { if (/^on/.test(a.name)) e.removeAttribute(a.name); }); });
  return k.outerHTML.replace(/<!--[\\s\\S]*?-->/g, '');
})()`;

async function snimek() {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pismo-'));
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
    await cmd('Page.enable'); await cmd('Network.enable');
    await cmd('Network.setBlockedURLs', { urls: ['*supabase.co*', '*elevenlabs*'] });
    await cmd('Page.navigate', { url: 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html' });
    for (let i = 0; i < 80; i++) { await sleep(150); if (await ev("typeof readRune === 'function' && document.readyState === 'complete'")) break; }
    await sleep(1000);
    const h = await ev(SNIMEK);
    if (!/half a sentence stays/.test(h) || !/reading-thought/.test(h)) throw new Error('ve snímku není hotové čtení');
    return h;
  } finally { ch.kill(); srv.close(); }
}

// Návrh: text čtení Literata bez kurzívy, zlatá myšlenka zůstává kurzívou; záložky a tlačítka dál Cinzel, jen větší; čitelná nápověda v poli.
const TEXT = `
.out-txt{font-family:'Literata',serif;font-style:normal;font-size:var(--rf);line-height:var(--rl);}
.reading-thought{font-family:'Literata',serif;font-size:calc(var(--rf)*.96);line-height:1.55;}
.ask-lbl{font-family:'Literata',serif;}`;
const NAVRH = TEXT + `
.app-tabs button{font-size:10.4px;letter-spacing:.2px;}   /* víc se třemi záložkami na telefon 360 px nevejde */
.app-tabs-primary button,.btn-voice,#start-over-btn,.rlbl-name{font-size:12.5px;}
.ask-btn{font-size:12px;}
.ask-input{font-family:'Literata',serif;font-size:16px;}
.ask-input::placeholder{color:var(--muted);opacity:.75;}`;
const GEMINI = TEXT + `
:root{--border:#323F57;--border2:#323F57;--muted:#9BA4B5;}
.out-txt{color:#E6E2D8;}
.reading-thought{color:#E2B84F;}
.ask-lbl{color:#ECE8DF;}
.app-tabs button,.app-tabs-primary button,.btn-voice,#start-over-btn,.ask-btn{font-family:'Inter',sans-serif;font-weight:500;letter-spacing:.11em;}
#atab-reading,.ask-btn{color:#D9AC4B;}
.ask-btn{border-color:#D9AC4B;}
.app-tabs{border-color:#222C3E;}
.ask-input{font-family:'Inter',sans-serif;font-weight:400;}
.ask-input::placeholder{color:#7D8798;}
.rlbl-name{color:#8ba5c0;}`;
const SPOLECNE = `
:root{--rf:18px;--rl:1.7;}
html,body{overflow-x:hidden;}
.app{padding-bottom:14px;}
.layer1{position:relative;}
#aa{position:absolute;top:14px;right:12px;width:44px;height:44px;background:none;border:0;color:var(--gold);opacity:.75;font-family:'Cinzel',serif;font-size:15px;cursor:pointer;z-index:3;}
#aa:hover{opacity:1;}
#aa-okno{display:none;position:absolute;top:58px;right:12px;width:230px;background:var(--panel);border:1px solid var(--border);padding:14px 16px;z-index:4;font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:1.5px;color:var(--muted);}
#aa-okno.ano{display:block;}
#aa-okno label{display:block;margin-bottom:12px;}
#aa-okno b{float:right;color:var(--gold);font-weight:400;letter-spacing:0;}
#aa-okno input{width:100%;accent-color:#FFBF00;margin-top:8px;display:block;}
#aa-okno button{background:none;border:0;color:var(--gold);font:inherit;cursor:pointer;padding:8px 0;}
.is-ukazka{margin:0 16px 20px;padding-top:12px;border-top:1px solid rgba(46,74,112,.4);}
.is-ukazka span{display:block;font-family:'Cinzel',serif;font-size:11px;letter-spacing:2px;color:var(--muted);margin-bottom:6px;}`;
const AA = '<button id="aa" aria-label="Text size">Aa</button><div id="aa-okno"><label>TEXT SIZE <b id="vf">18 px</b><input id="sf" type="range" min="15" max="21" step="1" value="18"></label><label>LINE SPACING <b id="vl">1.7</b><input id="sl" type="range" min="1.5" max="1.9" step="0.05" value="1.7"></label><button id="zpet">RESET</button></div>';
const AA_JS = `(function(){var $=function(i){return document.getElementById(i)},r=document.documentElement.style;
function s(){r.setProperty('--rf',$('sf').value+'px');r.setProperty('--rl',$('sl').value);$('vf').textContent=$('sf').value+' px';$('vl').textContent=(+$('sl').value).toString();parent.postMessage('vyska','*')}
$('aa').onclick=function(){$('aa-okno').classList.toggle('ano')};$('sf').oninput=$('sl').oninput=s;$('zpet').onclick=function(){$('sf').value=18;$('sl').value=1.7;s()}})();`;

(async () => {
  const dom = await snimek();
  const fonty = fs.readFileSync(path.join(V2, 'fonts', 'fonts.css'), 'utf8')
    .replace(/url\(([^)]+\.woff2)\)/g, (m, f) => 'url(data:font/woff2;base64,' + fs.readFileSync(path.join(V2, 'fonts', f)).toString('base64') + ')');
  const css = fs.readFileSync(path.join(V2, 'runar-reader.css'), 'utf8');
  const D = { dom, css: fonty + css, spolecne: SPOLECNE, navrh: NAVRH, gemini: GEMINI, aa: AA, aajs: AA_JS };
  const html = `<!doctype html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Písmo čtení: dnes, návrh, Gemini</title>
<style>
body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.5 system-ui,sans-serif;padding:24px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}p{margin:0 0 18px;color:#a9b8c8;max-width:62em}
.rada{display:flex;gap:22px;align-items:flex-start;overflow-x:auto;padding-bottom:12px}
.sl{flex:0 0 390px}.sl h2{font-size:17px;margin:0 0 4px}.sl p{font-size:14.5px;min-height:6.2em;margin:0 0 10px}
iframe{width:390px;border:1px solid #223;display:block;background:#0a0c12}
</style></head><body>
<h1>Písmo čtení</h1>
<p>Třikrát stejná obrazovka appky na šířku telefonu. V návrhu a u Gemini klepni v rohu čtení na „Aa“ a posuň velikost nebo řádkování.</p>
<div class="rada">
<div class="sl"><h2>1. Dnes</h2><p>Text čtení je kurzíva písmem Cormorant, 19 px.</p><iframe data-v="dnes"></iframe></div>
<div class="sl"><h2>2. Můj návrh</h2><p>Text čtení rovným písmem Literata, zlatá věta zůstává kurzívou. Záložky a tlačítka drží dnešní písmo Cinzel, jsou jen větší. Barvy beze změny, opravená je nápověda v poli.</p><iframe data-v="navrh"></iframe></div>
<div class="sl"><h2>3. Přesně podle Gemini</h2><p>Stejný text čtení, ale záložky, tlačítka a pole písmem Inter a tlumenější barvy.</p><iframe data-v="gemini"></iframe></div>
</div>
<script>
var D = ${JSON.stringify(D).replace(/<\//g, '<\\/')};
var IS = '<div class="is-ukazka"><span>ICELANDIC SAMPLE</span><div class="out-txt">Flautan á katlinum gellur en blaðið á borðinu er aðeins hálfklárað.</div></div>';
function vyska(f) { f.style.height = f.contentDocument.body.scrollHeight + 'px'; }
document.querySelectorAll('iframe').forEach(function (f) {
  var v = f.dataset.v, nove = v !== 'dnes';
  f.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
    + (nove ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,400;1,400&family=Inter:wght@400;500&display=swap">' : '')
    + '<style>' + D.css + D.spolecne + (D[v] || '') + 'body{min-height:0!important}</style></head><body>' + D.dom + IS + (nove ? '<script>' + D.aajs + '<\\/script>' : '') + '</body></html>';
  if (nove) f.srcdoc = f.srcdoc.replace('id="single-layer1">', 'id="single-layer1">' + D.aa);
  f.onload = function () { vyska(f); if (f.contentDocument.fonts) f.contentDocument.fonts.ready.then(function () { vyska(f); }); setTimeout(function () { vyska(f); }, 1200); };
});
window.addEventListener('message', function (e) { if (e.data === 'vyska') document.querySelectorAll('iframe').forEach(vyska); });
</script></body></html>`;
  const ven = path.join(__dirname, '2026-12-25-pismo-cteni.html');
  fs.writeFileSync(ven, html);
  console.log('zapsáno', path.basename(ven), Math.round(html.length / 1024) + ' kB, snímek ' + Math.round(dom.length / 1024) + ' kB');
  process.exit(0);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
