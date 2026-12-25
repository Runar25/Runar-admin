// Druhý náhled písma (owner 2026-12-25: „libi se mi tvoje navigace, vetsi text runy. gemini text, tvoje tlacitka. co zlata barva? … web se bude
// muset predelat aby to vsechno ladilo“). CODE-web. Nahoře appka složená z jeho výběru ve dvou zlatých, pod ní web dnes × s novým písmem.
// Obrazovku appky bere z prvního náhledu (2026-12-25-pismo-cteni.html), web fotí z web/site/ v headless Chrome s vloženým stylem; web/site/ nemění.
//   node docs/nahledy/2026-12-25-pismo-cteni-2.build.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const GF = 'https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,400;1,400&display=swap';   // jen náhled; v appce a na webu soubory u nás
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const prvni = fs.readFileSync(path.join(__dirname, '2026-12-25-pismo-cteni.html'), 'utf8');
const D1 = JSON.parse(prvni.match(/var D = (\{[\s\S]*?\});\nvar IS/)[1].replace(/<\\\//g, '</'));
const VYBER = D1.navrh + '\n.out-txt,.ask-lbl{color:#E6E2D8;}';
const ZLATA_GEMINI = '\n:root{--gold:#D9AC4B;}\n.reading-thought{color:#E2B84F;}';

// web: Cormorant → Literata, delší text a poznámky rovně, citáty dál kurzívou; Cinzel, barvy i rozvržení zůstávají. Literata je širší, proto menší px.
const WEB = `
body,input,.wait input,.w-lrf input{font-family:'Literata',serif!important}
.quote,.quote-m{font-family:'Literata',serif;color:#E6E2D8}
.w-text p,.w-shape{font-style:normal!important;font-size:18px!important;line-height:1.7!important;color:#E6E2D8!important}
.w-text p.w-q{font-style:italic!important;color:var(--gold)!important;font-size:17.3px!important;line-height:1.55!important}
.w-lr,.w-gloss,.note,.fine,.w-origin,.w-path .pr,.j-sub,.j-gift,.j-card p,.j-pk .u,.j-foot,.s-sub,.hint{font-style:normal!important}
.w-lr,.note,.w-gloss,.fine{font-size:15px!important;line-height:1.6}
.j-sub{font-size:18px!important}.j-card p{font-size:16px!important}.j-pk .u,.j-gift,.j-foot{font-size:14.5px!important}
.quote{font-size:20px!important}.wait input{font-size:16px!important}
.w-half,.w-nav{font-size:12.5px!important}.foot,.w-foot{font-size:11px!important}`;
const STRANY = [
  ['Úvodní stránka', '/web/site/index.html?lang=en', 1280, 720, 'full'],
  ['Stránka runy (telefon)', '/web/site/en/runes/kenaz/index.html', 390, 1000, 'pul'],
  ['Nabídka (zatím skrytá)', '/web/site/ferdin/index.html?lang=en', 390, 1000, 'pul'],
];

async function fotky() {
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPY[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pismo2-'));
  const ch = cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  try {
    let port = null;
    for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/)[0]; } catch (e) { /* ještě nenaběhl */ } }
    const jedna = async ([jmeno, url, w, h, tvar], nove) => {
      const pg = await (await fetch('http://127.0.0.1:' + port + '/json/new?about:blank', { method: 'PUT' })).json();
      const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
      let id = 0; const cek = {};
      ws.onmessage = (m) => { const d = JSON.parse(m.data); if (cek[d.id]) { cek[d.id](d); delete cek[d.id]; } };
      const cmd = (method, params) => new Promise((ok) => { const i = ++id; cek[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
      const ev = async (e) => (await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result.result.value;
      await cmd('Page.enable'); await cmd('Network.enable'); await cmd('Network.setBlockedURLs', { urls: ['*supabase.co*'] });
      await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
      await cmd('Page.navigate', { url: 'http://127.0.0.1:' + srv.address().port + url });
      for (let i = 0; i < 60; i++) { await sleep(150); if (await ev("document.readyState === 'complete'")) break; }
      await ev(`[].forEach.call(document.querySelectorAll('[data-l="en"]'), function (b) { if (b.tagName === 'BUTTON') b.click(); })`);
      if (nove) {
        await ev(`new Promise(function (ok) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ${JSON.stringify(GF)}; l.onload = l.onerror = ok; document.head.appendChild(l);
          var s = document.createElement('style'); s.textContent = ${JSON.stringify(WEB)}; document.head.appendChild(s); })`);
      }
      await sleep(500); await ev('document.fonts.ready.then(function () { return 1; })'); await sleep(900);
      const info = await ev(`JSON.stringify({ sirka: document.documentElement.scrollWidth, pisma: [].filter.call(Array.from(document.fonts), function (f) { return f.status === 'loaded'; }).map(function (f) { return f.family + ' ' + f.style; }).filter(function (x, i, a) { return a.indexOf(x) === i; }) })`);
      const s = (await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 84 })).result.data;
      ws.close();
      console.log(jmeno, nove ? 'nově' : 'dnes', info);
      return { jmeno, tvar, src: 'data:image/jpeg;base64,' + s };
    };
    return await Promise.all(STRANY.map(async (s) => [await jedna(s, false), await jedna(s, true)]));
  } finally { ch.kill(); srv.close(); }
}

(async () => {
  const web = await fotky();
  const D = { dom: D1.dom, css: D1.css, spolecne: D1.spolecne, aa: D1.aa, aajs: D1.aajs, dnesni: VYBER, gemini: VYBER + ZLATA_GEMINI };
  const par = (p) => '<h3>' + p[0].jmeno + '</h3><div class="rada ' + p[0].tvar + '"><figure><figcaption>Dnes</figcaption><img src="' + p[0].src + '" alt=""></figure><figure><figcaption>Nově</figcaption><img src="' + p[1].src + '" alt=""></figure></div>';
  const html = `<!doctype html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Písmo: tvůj výběr, dvě zlaté a web</title>
<style>
body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.5 system-ui,sans-serif;padding:24px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h1+p{margin:0 0 18px;color:#a9b8c8;max-width:62em}h1.dal{margin-top:46px}h3{font-size:17px;font-weight:600;margin:26px 0 8px}
.rada{display:flex;gap:22px;align-items:flex-start;overflow-x:auto;padding-bottom:12px}
.sl{flex:0 0 390px}.sl h2{font-size:17px;margin:0 0 10px}
iframe{width:390px;border:1px solid #223;display:block;background:#0a0c12}
figure{margin:0;flex:0 0 390px}.full figure{flex:0 0 620px}figcaption{color:#a9b8c8;margin-bottom:6px}img{width:100%;display:block;border:1px solid #223}
</style></head><body>
<h1>Appka: tvůj výběr ve dvou zlatých</h1>
<p>Navigace, jméno runy a tlačítka z mého návrhu, text čtení od Gemini. Sloupce se liší jen zlatou.</p>
<div class="rada">
<div class="sl"><h2>A. Dnešní zlatá</h2><iframe data-v="dnesni"></iframe></div>
<div class="sl"><h2>B. Zlatá od Gemini</h2><iframe data-v="gemini"></iframe></div>
</div>
<h1 class="dal">Web: dnes a s novým písmem</h1>
<p>Rozvržení, obraz a nadpisy zůstávají, mění se písmo textu. Zlatá je dnešní.</p>
${web.map(par).join('\n')}
<script>
var D = ${JSON.stringify(D).replace(/<\//g, '<\\/')};
function vyska(f) { f.style.height = f.contentDocument.body.scrollHeight + 'px'; }
document.querySelectorAll('iframe').forEach(function (f) {
  f.srcdoc = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="${GF}">'
    + '<style>' + D.css + D.spolecne + D[f.dataset.v] + 'body{min-height:0!important}</style></head><body>' + D.dom + '<script>' + D.aajs + '<\\/script></body></html>').replace('id="single-layer1">', 'id="single-layer1">' + D.aa);
  f.onload = function () { vyska(f); f.contentDocument.fonts.ready.then(function () { vyska(f); }); setTimeout(function () { vyska(f); }, 1200); };
});
window.addEventListener('message', function (e) { if (e.data === 'vyska') document.querySelectorAll('iframe').forEach(vyska); });
</script></body></html>`;
  fs.writeFileSync(path.join(__dirname, '2026-12-25-pismo-cteni-2.html'), html);
  console.log('zapsáno', Math.round(html.length / 1024) + ' kB');
  process.exit(0);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
