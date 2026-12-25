// Náhled: jeden soupis druhů textu pro celou appku (owner 2026-12-25: „pokud maji vladtni styl je to chyba. texty maji byt stejne. kde by se meli
// sjednotit? navrhy! to plati pro vsechno v apce.“). CODE-web. Osm SKUTEČNÝCH obrazovek z v2/ (headless Chrome, server odpojený): vlevo dnešní živé
// styly (commit PRED), vpravo tytéž obrazovky, když si každý text vezme jeden ze sedmi druhů. Skript zároveň spočítá, kolik podob textu na nich je.
//   node docs/nahledy/2026-12-25-druhy-textu.build.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..'), V2 = path.join(ROOT, 'v2'), LIT = path.join(__dirname, '2026-12-25-literata');
const PRED = '04eed96';   // poslední commit před Literatou = to, co je živé
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const zPred = (f) => cp.execFileSync('git', ['-C', ROOT, 'show', PRED + ':v2/' + f], { maxBuffer: 1 << 26 });
// Appka se servíruje celá z commitu PRED, ať se do náhledu nemíchá rozdělaná práce.
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]).replace(/^\/v2\//, '');
  try { const b = zPred(u); r.writeHead(200, { 'Content-Type': TYPY[path.extname(u)] || 'application/octet-stream' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); }
});
const TEXT = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?';
const VETA = '\u2726 What waits until later still takes up room in the day.';

const PRIPRAVA = `(async function () {
  callProxy = async function () { return { text: ${JSON.stringify(TEXT + '\n\n' + VETA)}, reading_id: 'x' }; };
  syncFreeBalance = loadJournal = fetchUserProfile = _loadServerLastImage = _rodJazyk = _rodPushNacti = async function () {};
  stream = async function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
  var prazdno = new Proxy(function () {}, { get: function (o, k) { return k === 'then' ? function (ok) { ok({ data: [], error: null }); } : function () { return prazdno; }; } });
  sb.from = function () { return prazdno; };
  _rodVidet = function () { return true; }; _rodSmi = function () { return false; };
  currentUser = { id: 'nahled', email: 'x@example.invalid' }; userTier = 'premium'; lang = 'en'; profileLoaded = true;
  updateAuthUI(); updateBanners(); updateUIText(); _rodPaint(); userCredits = 5;
  document.querySelectorAll('.modal-overlay').forEach(function (m) { m.classList.remove('open', 'show'); });
  window.__k = RUNES.find(function (r) { return r.n === 'Kenaz'; });
  window.__snim = function (el) {
    el.querySelectorAll('[data-pryc]').forEach(function (e) { e.removeAttribute('data-pryc'); });
    el.querySelectorAll('*').forEach(function (e) { if (!e.closest('svg') && !e.getClientRects().length && e.tagName !== 'OPTION') e.setAttribute('data-pryc', ''); });
    var k = el.cloneNode(true);
    k.querySelectorAll('[data-pryc],script').forEach(function (e) { e.remove(); });
    k.querySelectorAll('*').forEach(function (e) { [].slice.call(e.attributes).forEach(function (a) { if (/^on/.test(a.name)) e.removeAttribute(a.name); }); });
    return k.outerHTML.replace(/<!--[\\s\\S]*?-->/g, '');
  };
  return 'ok';
})()`;
const APP = "window.__snim(document.querySelector('.app'))";
const OBR = {   // klíč: [popisek, příprava, co vyfotit, kus textu, který tam musí být]
  reading: ['Rune Reading', `showAppTab('reading'); resetReader(); _readingMode = 'mine'; startReading(); readerRune = window.__k; await readRune();`, APP, 'half a sentence'],
  liferune: ['Life Rune', `showAppTab('liferune'); (function () { var s = document.getElementById('tree-life-rune-section'), e = document.getElementById('tree-reading-exists');
    [].forEach.call(s.children, function (c) { if (!c.contains(e)) c.style.display = 'none'; }); for (var p = e; p !== s; p = p.parentElement) p.style.display = 'block'; s.style.display = 'block';
    [].forEach.call(e.parentElement.children, function (c) { if (c !== e) c.style.display = 'none'; });
    document.getElementById('tree-rune-name-exists').textContent = 'KENAZ';
    document.getElementById('tree-rune-glyph-exists').innerHTML = '<span class="rlbl-glyph">' + runeSvg(window.__k, { frame: true, cls: 'rlbl-stone' }) + '</span>';
    document.getElementById('tree-reading-text').innerHTML = t('coll_rune').Kenaz.map(escapeHtml).join('<br><br>'); })();`, APP, 'only a step ahead'],
  runeday: ['Rune of the Day', `_rodUkaz('Kenaz', t('coll_rune').Kenaz.join('\\n\\n'), 'en'); showAppTab('runeday');`, APP, 'only a step ahead'],
  collection: ['Runes Collection', `showAppTab('collection'); await new Promise(function (r) { setTimeout(r, 400); }); (function () { var c = [].find.call(document.querySelectorAll('.coll-cell'), function (x) { return /kenaz/i.test(x.textContent); });
    openCollDetail(window.__k, c, true); document.querySelector('.coll-grid').style.display = 'none'; })();`, APP, 'only a step ahead'],
  journal: ['Journal', `showAppTab('journal'); renderJournal([{ id: 'j1', kind: 'single', rune_name: 'Kenaz', rune_glyph: 'k', lang: 'en', created_at: '2026-12-24T10:00:00Z', short_text: ${JSON.stringify(TEXT + '\n\n' + VETA)}, deep_text: '' }]); toggleJournalEntry(0);`, APP, 'half a sentence'],
  form: ['New reading', `showAppTab('reading'); resetReader();`, APP, ''],
  ucty: ['Walk with Rúnar', `openJourney();`, "window.__snim(document.getElementById('journey-modal'))", ''],
  menu: ['Menu', `document.getElementById('journey-modal').classList.remove('open'); openSidePanel();`, "window.__snim(document.getElementById('side-panel'))", ''],
};

// SEDM DRUHŮ TEXTU — v appce by to byl jeden blok na začátku runar-reader.css; tady přebíjí dnešní styly, proto !important.
const DRUHY = [
  { n: 'Rúnarův text', css: "font-family:'Literata',serif;font-style:normal;font-size:var(--read-size);line-height:var(--read-line);color:#E6E2D8;opacity:1", kde: 'čtení, výklady, odpovědi na otázky, životní runa, runa dne, Kolekce, deník, návody', u: 'Two things can matter at once and still not fit into the same moment.',
    s: '.out-txt,.tree-reading-text,.coll-rune-text p,.coll-detail-shape,.coll-audio-text,.rlbl-tvar,.jcard-text,.jcard-excerpt,.guide p' },
  { n: 'Rúnarova věta', css: "font-family:'Literata',serif;font-style:italic;font-size:calc(var(--read-size)*.96);line-height:1.55;color:var(--gold);opacity:1", kde: 'zlatá myšlenka pod čtením a v deníku, citáty', u: 'What waits until later still takes up room in the day.',
    s: '.reading-thought,.jcard-thought,.hero-quote,.tree-growth-quote,.journey-here' },
  { n: 'Poznámka', css: "font-family:'Literata',serif;font-style:normal;font-size:15px;line-height:1.6;color:var(--muted);opacity:1", kde: 'vysvětlení, úvody záložek, nápovědy, drobný text v oknech a v menu', u: 'Rúnar speaks from this place in life.',
    s: '.note,.fine,.journey-ft,.tree-intro,.tree-intro p,.tree-gate-text,.tree-reveal-intro,.modal-sub,.tn-text,.ask-hint,.pill,.rune-info,.coll-detail-kw,.journey-note,.journey-foot,.journey-gift,.journey-pr small,.sp-tier-desc,.sp-tier-detail,.ask-teaser,.form-hint,.hero-sub,.jcard-date,.auth-consent' },
  { n: 'Pole a slova člověka', css: "font-family:'Literata',serif;font-style:normal;font-size:16px;line-height:1.5", kde: 'psaní do polí, otázka pro Rúnara, výběry, ceny', u: 'I am deciding whether to take on more work',
    s: '.txt,.num,.ask-input,.ask-lbl,.ask-question,.jcard-question,.journal-filter-select,.journey-pr' },
  { n: 'Jméno runy, nadpis okna', css: "font-family:'Cinzel',serif;font-weight:400;font-size:20px;letter-spacing:3px;color:var(--gold);opacity:1", kde: 'jméno runy všude stejně, nadpisy oken', u: 'KENAZ',
    s: '.rlbl-name,.tree-rune-name,.coll-detail-en,#rod-result .flbl,.jcard-name,.modal-title' },
  { n: 'Nadpis oddílu', css: "font-family:'Cinzel',serif;font-size:12.5px;letter-spacing:2px;color:var(--gold);opacity:1", kde: 'popisky nad poli, oddíly v menu a v Kolekci', u: 'HOW RÚNAR SEES THE RUNE',
    s: '.flbl,.journal-pane-title,.card-lbl,.coll-audio-lbl,.guide-lbl,.tree-rune-label,.side-panel-lbl,.journey-nm,.redeem-lbl,.jcard-layer-lbl,.side-panel-brand,.sp-curr-tier-name,.journal-pane-count,.coll-no-audio' },
  { n: 'Tlačítko a záložka', css: "font-family:'Cinzel',serif;font-size:12.5px;letter-spacing:1.5px;opacity:1", kde: 'všechna tlačítka, záložky a položky menu', u: 'HEAR RÚNAR SPEAK',
    s: '.btn-full,.btn-upgrade,.btn-half,.btn-voice,.btn-random,.ask-btn,.redeem-btn,.mode-btn,.reading-mode-btn,.lang-btn,.sp-item,.sp-delete-btn,.sp-toggle,.sp-path-toggle,.journey-per button,.app-tab,.app-tab-primary,.jcard-audio-btn' },
];
// Pořadí: obecnější druh napřed, ať jméno runy v runě dne (.flbl) vyhraje nad nadpisem oddílu.
const SJEDNOCENO = ':root{--read-size:18px;--read-line:1.7}body{font-family:\'Literata\',serif}\n' + [5, 0, 1, 2, 3, 4, 6].map((i) => DRUHY[i].s + '{' + DRUHY[i].css.replace(/;|$/g, '!important;') + '}').join('\n')
  + '\n.app-tab,.app-tab-primary{font-size:clamp(10.4px,3vw,12.5px)!important;letter-spacing:.2px!important}.pill.on{color:var(--gold)!important}.ask-input::placeholder,.txt::placeholder{color:var(--muted)}'
  + '.lang-btn.active,.reading-mode-btn.active{color:#000!important}.journey-pr{color:var(--gold)!important}.opt{font-size:inherit!important;letter-spacing:inherit!important}.journal-filter-select{letter-spacing:0!important;font-size:15px!important;text-transform:none!important}';

const MERENI = `(function () { var m = {}; document.querySelectorAll('body *').forEach(function (e) {
  if (e.closest('svg') || !e.getClientRects().length) return;
  var t = [].map.call(e.childNodes, function (n) { return n.nodeType === 3 ? n.data : ''; }).join('').trim();
  if (!/[a-z]{2}/i.test(t) && !(e.tagName === 'INPUT' && !/checkbox|radio|range/.test(e.type))) return;
  var c = getComputedStyle(e), k = [c.fontFamily.split(',')[0].replace(/"/g, ''), Math.round(parseFloat(c.fontSize) * 10) / 10, c.fontStyle].join(' ');
  (m[k] = m[k] || []).push((e.id ? '#' + e.id : '.' + e.className) + ' «' + (t || e.placeholder || '').slice(0, 24) + '»'); }); return JSON.stringify(m); })()`;

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'druhy-'));
  const ch = cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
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
  const s = {};
  for (const [k, [jm, js, co, musi]] of Object.entries(OBR)) {
    await ev(`(async function () { ${js} })()`); await sleep(1200); s[k] = await ev(co);
    if (musi && !s[k].includes(musi)) throw new Error('na obrazovce ' + jm + ' chybí text');
  }

  const inl = (css, d) => css.replace(/url\(([^)]+\.woff2)\)/g, (m, x) => 'url(data:font/woff2;base64,' + fs.readFileSync(path.join(d, x)).toString('base64') + ')');
  const pisma = inl(zPred('fonts/fonts.css').toString('utf8'), path.join(V2, 'fonts')) + inl(fs.readFileSync(path.join(LIT, 'literata.css'), 'utf8'), LIT);
  const dnes = zPred('runar-reader.css').toString('utf8');
  const OBAL = '\n*{scrollbar-width:none}*::-webkit-scrollbar{display:none}.app{padding-bottom:40px}.modal-overlay{position:static!important;display:flex!important}.side-panel{position:static!important;width:auto!important;height:auto!important}';
  const nove = dnes.replace(/'Cormorant Garamond'/g, "'Literata'") + SJEDNOCENO;

  // měření: kolik různých podob textu (písmo, velikost, řez) je na osmi obrazovkách dnes a sjednoceně
  const mer = {};
  for (const [v, css] of [['dnes', dnes], ['nove', nove]]) {
    const vse = {};
    for (const k of Object.keys(OBR)) {
      const f = (await cmd('Page.getFrameTree')).result.frameTree.frame.id;
      await cmd('Page.setDocumentContent', { frameId: f, html: '<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>' + pisma + css + OBAL + '</style></head><body>' + s[k] + '</body></html>' });
      await sleep(250);
      const m = JSON.parse(await ev(MERENI)); const w = await ev('document.documentElement.scrollWidth'); if (w > 390) console.log('⚠️ přetéká', v, k, w);
      for (const x in m) (vse[x] = vse[x] || []).push(k + ': ' + m[x][0]);
    }
    mer[v] = vse; console.log(v, 'podob textu:', Object.keys(vse).length);
  }
  for (const x of Object.keys(mer.nove).sort()) console.log('  ', x, '|', mer.nove[x].slice(0, 3).join(' · '));
  ch.kill(); srv.close();

  const D = { s, dnes: pisma + dnes + OBAL, nove: pisma + nove + OBAL };
  const radky = DRUHY.map((d, i) => '<tr><td>' + (i + 1) + '. ' + d.n + '</td><td class="uk"><span style="' + d.css.replace(/"/g, "'") + '">' + d.u + '</span></td><td>' + d.kde + '</td></tr>').join('');
  const html = `<!doctype html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jeden soupis druhů textu</title>
<style>
${pisma}
:root{--read-size:18px;--read-line:1.7;--gold:#FFBF00;--muted:#8ba5c0}
body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.5 system-ui,sans-serif;padding:24px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h1.dal{margin-top:40px}p{margin:0 0 14px;color:#a9b8c8;max-width:62em}
table{border-collapse:collapse;max-width:1120px}td{border-top:1px solid #223;padding:12px 18px 12px 0;vertical-align:middle;font-size:15px;color:#a9b8c8}td:first-child{color:#dfe6ee;white-space:nowrap}.uk{min-width:21em;background:#0a0c12;padding-left:18px}
.prep{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}.prep button{font:inherit;font-size:15px;background:#10151f;color:#dfe6ee;border:1px solid #33415a;padding:8px 14px;cursor:pointer}.prep button.on{border-color:#FFBF00;color:#FFBF00}
.rada{display:flex;gap:26px;align-items:flex-start;overflow-x:auto}.sl{flex:0 0 390px}.sl h2{font-size:17px;margin:0 0 8px}
iframe{width:390px;border:1px solid #223;display:block;background:#0a0c12}
</style></head><body>
<h1>Sedm druhů textu pro celou appku</h1>
<p>Každý text v appce by byl jeden z těchto sedmi. Změní se na jednom místě a projeví se všude.</p>
<table>${radky}</table>
<h1 class="dal">Stejné obrazovky: dnes a sjednoceně</h1>
<p>Na těchto osmi obrazovkách je dnes ${Object.keys(mer.dnes).length} různých podob textu (písmo, velikost, řez), po sjednocení ${Object.keys(mer.nove).length}. Text životní runy a runy dne je výplň z Kolekce.</p>
<div class="prep">${Object.entries(OBR).map(([k, o], i) => '<button data-k="' + k + '"' + (i ? '' : ' class="on"') + '>' + o[0] + '</button>').join('')}</div>
<div class="rada"><div class="sl"><h2>Dnes</h2><iframe data-v="dnes"></iframe></div><div class="sl"><h2>Sjednoceně</h2><iframe data-v="nove"></iframe></div></div>
<script>
var D = ${JSON.stringify(D).replace(/<\//g, '<\\/')};
function kresli(k) { document.querySelectorAll('iframe').forEach(function (f) {
  f.onload = function () { var v = function () { f.style.height = f.contentDocument.body.scrollHeight + 'px'; }; v(); f.contentDocument.fonts.ready.then(v); setTimeout(v, 600); };
  f.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>' + D[f.dataset.v] + 'body{min-height:0!important}</style></head><body>' + D.s[k] + '</body></html>'; }); }
document.querySelector('.prep').onclick = function (e) { var k = e.target.dataset.k; if (!k) return; this.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === e.target); }); kresli(k); };
kresli('reading');
</script></body></html>`;
  fs.writeFileSync(path.join(__dirname, '2026-12-25-druhy-textu.html'), html);
  console.log('zapsáno', Math.round(html.length / 1024) + ' kB');
  process.exit(0);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
