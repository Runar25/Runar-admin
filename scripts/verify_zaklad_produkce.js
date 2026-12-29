// Smoke ㉼ — ZÁKLAD PRODUKCE se nesmí ztratit. KUKY 2026-10-10: „nikdy do produkce nebudeš sahat tak, že z ní odstraníš to, co je
// její základ!!! nikdy! tohle si budeš kurva kontrolovat!“ Důvod: commit 2a3f03b (návštěvník rovnou k tahu) návštěvníkovi skryl Norny
// a po návratu do záložky Spá i Rúnarovu fotku — v kódu to vidět nebylo, jen za běhu. Owner to našel sám v produkci.
//
// Proto kontrola běží v SKUTEČNÉM prohlížeči (Chrome / Edge bez okna, DevTools protokol přes vestavěný WebSocket — žádné balíčky):
// appka z pracovního stromu na 127.0.0.1, čistý profil = návštěvník. Základ (rozšiřovat jen sem, jedno místo):
//   · Rúnarova fotka na Rúnarově obrazovce, kterou appka začíná · čtyři obrazovky v nabídce u šipky (Lífsrúnin, Spá, Lestrar, Safn rúna)
//     2026-12-26 (DECISIONS 2026-12-26 (2), owner „10. ano.“): fotka má vlastní obrazovku a záložky se rozbalují ze šipky pod lištou — dřív
//     stály obě nad formulářem. Základ zůstává: fotka je první, co člověk vidí, a každá obrazovka je na jedno ťuknutí ze šipky.
//   · všech pět výkladů (Ein rún, Nornir, Áttaviti, Skeifa, Yggdrasil) · 25 run v mřížce tahu · 25 run v Safn rúna
// Stavy: po načtení · po návratu do Spá z každé záložky · Start over (resetReader) · tah návštěvníka (startReading) ·
// přepnutí jazyka v tahu i na začátku ·
// simulovaný přihlášený (currentUser podvržený jen v prohlížeči testu; nic se nenačítá ani neukládá): Spá s fotkou, po startu tahu
// všech pět výkladů. Samotest na konci: kontrola sama rozbije Norny a fotku a musí to poznat.
// Chyby JS za běhu (od 2026-10-10): každá nezachycená výjimka během celého běhu — i při načítání stránky, v setTimeout a v promise
// (Runtime.exceptionThrown) — je vada. Důvod: při úklidu mrtvého kódu (g) prošla ㉼ OK i na stromě, kde start appky padal na
// ReferenceError (vrácené volání smazaného _initPrivacyBanner v DOMContentLoaded) — fotka, záložky i runy stály, jen zbytek startu
// se nespustil. Samotest: volání neexistující funkce v setTimeout musí kontrola zachytit.
// Neumí: skutečné přihlášení, mobilní rozložení, hlas, čtení přes proxy (návštěvník proxy nevolá a test tah neodesílá).
// Spuštění: node scripts/verify_zaklad_produkce.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const ROOT = process.env.RUNAR_ZAKLAD_ROOT ? path.resolve(process.env.RUNAR_ZAKLAD_ROOT) : path.resolve(__dirname, '..');   // jiný strom = test kontroly na staré verzi
const PROHLIZECE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'];
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
const cekej = (ms) => new Promise((r) => setTimeout(r, ms));

function server() {
  return new Promise((resolve) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    });
    s.listen(0, '127.0.0.1', () => resolve(s));
  });
}

async function prohlizec() {
  const exe = PROHLIZECE.find((p) => fs.existsSync(p));
  if (!exe) throw new Error('není Chrome ani Edge (' + PROHLIZECE.join(' | ') + ')');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-zaklad-'));
  const proc = cp.spawn(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--window-size=1280,900', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  const soubor = path.join(dir, 'DevToolsActivePort');
  // 2026-10-13 (CODE-read): číst ve smyčce s try, jako ostatní kontroly s prohlížečem — od souběhu kontrol ve smoke (předspuštění) Chrome
  // soubor občas ještě drží zamčený nebo nedopsaný a jednorázové čtení spadlo na EBUSY (pre-push 2026-10-13).
  let port = null, cesta = null;
  for (let i = 0; i < 100 && !cesta; i++) {
    await cekej(100);
    try { const r = fs.readFileSync(soubor, 'utf8').trim().split('\n'); if (r.length >= 2 && r[1].trim()) { port = r[0]; cesta = r[1]; } } catch (e) {}
  }
  if (!cesta) { proc.kill(); throw new Error('prohlížeč nenaběhl (' + exe + ')'); }
  const ws = new WebSocket('ws://127.0.0.1:' + port + cesta.trim());
  await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = () => err(new Error('DevTools WebSocket se nepřipojil')); });
  let id = 0; const cekaji = new Map(); const vyjimky = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && cekaji.has(m.id)) { cekaji.get(m.id)(m); cekaji.delete(m.id); }
    else if (m.method === 'Runtime.exceptionThrown') vyjimky.push(m.params.exceptionDetails);   // nezachycená chyba JS (i v setTimeout a v promise)
  };
  const posli = (method, params, sessionId) => new Promise((resolve, reject) => {
    const i = ++id; cekaji.set(i, (m) => (m.error ? reject(new Error(method + ': ' + m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: i, method, params: params || {}, sessionId }));
  });
  // pojistky (2026-10-11): limit, spadlý Chrome, dialog — scripts/utils/prohlizec_pojistky.js (㊺ visel v pre-pushi 48 minut). zavri() vrátí dialogy.
  const poj = require('./utils/prohlizec_pojistky').zabezpec({ ws, proc, jmeno: 'základ produkce (㉼)', limitS: 200 });
  const zavri = () => { const dialogy = poj.hotovo(); try { ws.close(); } catch (e) {} try { proc.kill(); } catch (e) {} try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} return dialogy; };
  return { posli, zavri, vyjimky };
}
const popisVyjimky = (d) => {
  const t = (d.exception && d.exception.description) || d.text || '?';
  return t.split('\n')[0] + (d.url ? ' (' + d.url.replace(/^.*\/v2\//, '') + ':' + (d.lineNumber + 1) + ')' : '');
};

// Měření základu — běží V PROHLÍŽEČI. Vrací seznam chyb (prázdný = v pořádku). Jediné místo, kde je základ vyjmenovaný.
const ZAKLAD = String.raw`(function (stav) {
  var ch = [];
  var vid = function (el) { if (!el) return false; var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  var hero = document.getElementById('reader-hero');
  var foto = hero && hero.querySelector('img[src*="runar-portrait"]');   // 2026-10-22: z repa (img/runar-portrait.webp), ne ze Supabase Storage
  if (!hero || !foto) ch.push(stav + ': Rúnarova fotka v HTML chybí');
  else if (activeAppTab === 'runar' && !vid(foto)) ch.push(stav + ': Rúnarova fotka skrytá');
  if (!vid(document.getElementById('nav-sipka'))) ch.push(stav + ': šipka nabídky není vidět');
  var bylaOtevrena = _navOte(); nabidka(true);
  ['atab-liferune', 'atab-reading', 'atab-journal', 'atab-collection'].forEach(function (id) { if (!vid(document.getElementById(id))) ch.push(stav + ': záložka ' + id + ' není v nabídce vidět'); });
  nabidka(bylaOtevrena);
  var karta = document.getElementById('reader-rune-card');
  if (activeAppTab === 'reading' && karta && getComputedStyle(karta).display !== 'none') {
    ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil'].forEach(function (m) { if (!vid(document.getElementById('mode-btn-' + m))) ch.push(stav + ': výklad mode-btn-' + m + ' není vidět'); });
    var n = document.querySelectorAll('#reader-grid .rb').length; if (n !== 25) ch.push(stav + ': mřížka tahu má ' + n + ' run, ne 25');
  }
  // 2026-12-27 (DECISIONS 2026-12-27 (4)): „?“ = vysvětlení, 1,35 × svého textu; šipka = rozbalí další obsah, kreslená 12 × 6 px. „+“ nikde.
  // (Do té doby „+“ 1,35 × textu; owner 2026-10-27 „jak to, že jsi nenačetl, jak má být velké plus?“ — §30, proto to hlídá stroj.)
  // ▾ u jména kreslená (clip-path), ne znak písma — znak má střed inkoustu jinde než střed boxu a při otočení poskočí.
  document.querySelectorAll('[aria-expanded],#read-guide-lbl').forEach(function (el) {   // nadpis návodu od 2026-12-29 otevírá panel, „?“ má dál
    if (!vid(el)) return;
    var a = getComputedStyle(el, '::after'), x = el.querySelector('.xp-plus'), kdo = '#' + (el.id || el.getAttribute('data-hint') || el.className);
    if (a.content === '"+"' || (x && x.textContent.trim())) ch.push(stav + ': ' + kdo + ' má „+“ místo „?“ nebo šipky');
    else if (a.content === '"?"') { var pom = parseFloat(a.fontSize) / parseFloat(getComputedStyle(el).fontSize); if (pom < 1.3 || pom > 1.4) ch.push(stav + ': „?“ u ' + kdo + ' je ' + pom.toFixed(2) + '× text, vzor 1,35×'); }
    else if (x && vid(x) && Math.round(x.getBoundingClientRect().width) !== 12) ch.push(stav + ': šipka u ' + kdo + ' není 12 px široká');
  });
  var jm = document.getElementById('auth-user-label');
  if (jm && getComputedStyle(jm, '::after').clipPath === 'none') ch.push(stav + ': ▾ u jména je znak písma — otáčí se mimo svou osu (má být kreslená, clip-path)');
  return ch;
})`;

async function main() {
  const srv = await server();
  const url = 'http://127.0.0.1:' + srv.address().port + '/v2/runar-reader.html';
  const b = await prohlizec();
  const chyby = [];
  try {
    const { targetId } = await b.posli('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await b.posli('Target.attachToTarget', { targetId, flatten: true });
    const ev = async (expr) => {
      const r = await b.posli('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error('chyba v appce: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text));
      return r.result.value;
    };
    await b.posli('Runtime.enable', {}, sessionId);   // od teď chodí Runtime.exceptionThrown — i z načítání stránky
    await b.posli('Page.navigate', { url }, sessionId);
    // 2026-10-14 (kolo 4, zátěž a souběh): 60 s podle hodin. Do té doby 120 kol × 250 ms = „30 s“ jen na volném stroji — při pre-push
    // (7 kontrol s prohlížečem souběžně + další session) appka jednou nenaběhla včas a push padl, samostatně ㉼ prošla. Skutečnou chybu
    // skriptu delší čekání neschová (typeof zůstane false a výjimku hlásí Runtime.exceptionThrown), jen ji ohlásí později.
    let pripraveno = false;
    const doKdy = Date.now() + 60000;
    while (Date.now() < doKdy && !pripraveno) {
      await cekej(250);
      // Připraveno = skripty načtené a formulář na místě. Do 2026-10-10 večer se čekalo na mřížku run — tu měl návštěvník hned jen
      // po 2a3f03b (bez formuláře); s vráceným formulářem se mřížka staví až po „DRAW A RUNE“.
      try { pripraveno = await ev("document.readyState === 'complete' && typeof showAppTab === 'function' && typeof startReading === 'function' && !!document.getElementById('reader-setup')"); } catch (e) {}
    }
    if (!pripraveno) throw new Error('appka v prohlížeči nenaběhla do 60 s (síť? chyba skriptu?) — ' + url);
    await cekej(800);
    const krok = async (popis, js) => {
      if (js) await ev('(async function(){ ' + js + ' })()');
      await cekej(700);   // přechody (hero max-height) a asynchronní překreslení
      (await ev(ZAKLAD + '(' + JSON.stringify(popis) + ')')).forEach((c) => chyby.push(c));
    };
    await krok('po načtení', '');
    if (await ev('activeAppTab') !== 'runar') chyby.push('appka nezačíná na Rúnarově obrazovce');
    for (const tab of ['liferune', 'journal', 'collection']) {
      await krok('Rúnar po návratu z ' + tab, "showAppTab('" + tab + "'); await new Promise(function(r){setTimeout(r,500)}); showAppTab('runar');");
      await krok('Spá po návratu z ' + tab, "showAppTab('" + tab + "'); await new Promise(function(r){setTimeout(r,500)}); showAppTab('reading');");
    }
    await krok('Start over', 'resetReader();');
    // Návštěvník má formulář (2026-10-10 večer, 2a3f03b vráceno): výklady a 25 run v tahu se u něj ukážou až po „DRAW A RUNE“
    // (startReading).
    const tahKrok = async (popis, js) => {
      await ev('(async function(){ ' + js + ' })()');
      await cekej(700);
      (await ev(ZAKLAD + '(' + JSON.stringify(popis) + ')')).forEach((c) => chyby.push(c));
    };
    await tahKrok('návštěvník: tah', 'resetReader(); startReading();');
    await tahKrok('tah po přepnutí jazyka', "setLang(lang === 'is' ? 'en' : 'is');");
    await krok('po přepnutí jazyka', "resetReader(); setLang(lang === 'is' ? 'en' : 'is');");
    // Safn rúna: všech 25 run (zamčené návštěvníkovi taky — jsou vidět, jen se nedají otevřít)
    const kol = await ev("(async function(){ showAppTab('collection'); for (var i=0;i<40;i++){ if (document.querySelectorAll('.coll-cell').length) break; await new Promise(function(r){setTimeout(r,250)}); } var n=document.querySelectorAll('.coll-cell').length; showAppTab('reading'); return n; })()");
    if (kol !== 25) chyby.push('Safn rúna má ' + kol + ' run, ne 25');
    // Simulovaný přihlášený: Spá s fotkou a po startu tahu všech pět výkladů (nic se nenačítá ani neukládá)
    // 2026-12-05 (BACKLOG „Kontrola základ produkce jednou spadla naprázdno“): „+“ u jména účtu v panelu (#sp-curr-toggle) vidí jen přihlášený —
    // návštěvníkovi ho _applyTierDesc schová. Kontrola ho tak změřila jen, když se stihla podívat před tím schováním (2026-11-14 pád 1,18×, pak
    // zelená), a 1,18× u přihlášených byla skutečná vada. _applyTierDesc() tady = rozbalovač vidět a změřený v každém běhu.
    await krok('přihlášený: Spá', "currentUser = { id: 'smoke-zaklad', email: 'smoke@example.invalid' }; userTier = 'rune_seeker'; showAppTab('reading'); resetReader(); _applyTierDesc();");
    await ev("startReading(); 0");
    await cekej(500);
    (await ev(ZAKLAD + '("přihlášený: tah")')).forEach((c) => chyby.push(c));
    // 2026-10-28 (owner k tužce vpravo od jména: „tohle tě mělo napadnout samotného, že to není žádoucí … nekontroluješ si to po sobě?“):
    // otevření nabídky pod jménem nesmí v liště pohnout ničím, co tam už stojí (jméno, kolečko s počtem čtení, ☰, RÚNAR). Ověřoval jsem jen
    // to nové (tužka je vidět, animace běží), ne to, co se kolem ní posunulo. Měří se, co v liště vidíš (prvky bez vnořených prvků; obal se smí rozšířit), bez nabídky samé a bez tužky.
    // Počítá se i průhledný pozdrav (#topbar-greeting): když se ukáže, nesmí uskočit (proto je tužka mimo tok řádku).
    const LISTA = "(async function(sab){ currentUser = { id: 'smoke-zaklad', email: 'smoke@example.invalid' }; userTier = 'rune_seeker'; profileLoaded = true; userFreeBalance = 1; userCredits = 2;"
      + " updateAuthUI(); updateDropdown(); var g0 = document.getElementById('topbar-greeting'); if (g0) { g0.textContent = 'Good to see you.'; g0.classList.add('show'); } var dd = document.getElementById('auth-dropdown'); dd.classList.remove('open');"
      + " var tz = document.getElementById('topbar-tuzka'); if (sab) { tz.style.position = 'static'; tz.style.transform = 'none'; }"
      + " var mer = function(){ var m = {}; document.querySelectorAll('.topbar *').forEach(function(e,i){ if (e.children.length || dd.contains(e) || e.closest('#topbar-tuzka') || !e.getClientRects().length) return; var r = e.getBoundingClientRect(); if (r.width < 1) return; m[(e.id || e.className || e.tagName) + '#' + i] = [r.left, r.top]; }); return m; };"
      + " var pred = mer(); toggleDropdown(); await new Promise(function(r){ setTimeout(r, 50); }); var po = mer(); dd.classList.remove('open');"
      + " return Object.keys(pred).filter(function(k){ return !po[k] || Math.abs(po[k][0] - pred[k][0]) > 1 || Math.abs(po[k][1] - pred[k][1]) > 1; })"
      + "   .map(function(k){ return k.split('#')[0] + (po[k] ? ' o ' + Math.round(po[k][0] - pred[k][0]) + ' px' : ' zmizelo'); }); })";
    const pohyb = await ev(LISTA + '(false)');
    if (pohyb.length) chyby.push('otevření nabídky pod jménem pohne v liště: ' + pohyb.join(', ') + ' (nové se přidává tak, aby stávající stálo)');
    const pohybSab = await ev(LISTA + '(true)');
    if (!pohybSab.length) chyby.push('SAMOTEST: tužka v toku řádku (pozdrav nebo jméno při otevření uskočí) kontrola nepoznala — ' + JSON.stringify(pohybSab));
    await ev("(function(){ var tz = document.getElementById('topbar-tuzka'); tz.style.position = ''; tz.style.transform = ''; return 1; })()");
    // Samotest: kontrola musí poznat skryté Norny i skrytou fotku (jinak by mlčela, i kdyby byly pryč)
    const sabot = await ev("(function(){ resetReader(); currentUser = null; startReading(); document.getElementById('mode-btn-norns').style.display = 'none'; return 1; })()");
    await cekej(300);
    const st = await ev(ZAKLAD + '("samotest")');
    await ev("document.querySelector('#reader-hero img[src*=\"runar-portrait\"]').style.display = 'none'; showAppTab('runar'); 1");
    st.push(...await ev(ZAKLAD + '("samotest")'));
    await ev("document.querySelector('#reader-hero img[src*=\"runar-portrait\"]').style.display = ''; showAppTab('reading'); 1");
    if (!sabot || !st.some((c) => /mode-btn-norns/.test(c)) || !st.some((c) => /fotka skrytá/.test(c))) chyby.push('SAMOTEST: kontrola nepoznala skryté Norny nebo fotku — ' + JSON.stringify(st));
    // Samotest rozbalovačů (2026-10-27): zmenšené „?“ u How a reading works a ▾ jako znak písma musí kontrola poznat.
    await ev("(function(){ resetReader(); var st = document.createElement('style'); st.id = '__rozbSab'; st.textContent = '.guide-lbl::after{font-size:1em !important}.auth-user::after{clip-path:none !important}'; document.head.appendChild(st); var l = document.getElementById('auth-user-label'); if (l) l.style.display = 'block'; return 1; })()");
    await cekej(300);
    const sr = await ev(ZAKLAD + '("samotest rozbalovačů")');
    await ev("(function(){ var st = document.getElementById('__rozbSab'); if (st) st.remove(); return 1; })()");
    if (!sr.some((c) => /„\?“ u #read-guide-lbl/.test(c)) || !sr.some((c) => /▾ u jména/.test(c))) chyby.push('SAMOTEST: kontrola nepoznala zmenšené „?“ nebo ▾ jako znak písma — ' + JSON.stringify(sr));
    // Samotest chyb za běhu: volání funkce, která neexistuje, mimo ev() (v setTimeout) — musí ho zachytit Runtime.exceptionThrown
    await ev("setTimeout(function () { __zakladSamotestNeexistuje(); }, 0); 1");
    await cekej(400);
    const sam = b.vyjimky.filter((d) => /__zakladSamotestNeexistuje/.test(popisVyjimky(d)));
    if (!sam.length) chyby.push('SAMOTEST: kontrola nepoznala chybu JS za běhu (volání neexistující funkce v setTimeout)');
    b.vyjimky.filter((d) => !sam.includes(d)).forEach((d) => chyby.push('chyba JS za běhu: ' + popisVyjimky(d)));
  } finally {
    b.zavri().forEach((d) => chyby.push('stránka otevřela dialog (sám potvrzen, jinak by kontrolu zablokoval): ' + d)); srv.close();
  }
  if (chyby.length) {
    chyby.forEach((c) => console.log('  ' + c));
    console.log('FAIL  základ produkce: ' + chyby.length + ' vad — fotka, záložky, výklady a runy nesmí z appky zmizet a appka nesmí padat (KUKY 2026-10-10)');
    process.exit(1);
  }
  console.log('OK    základ produkce v prohlížeči: fotka, 4 obrazovky v nabídce, 5 výkladů, 25 run (tah i Safn rúna), žádná chyba JS za běhu — 14 stavů návštěvníka i přihlášeného, rozbalovače podle vzoru (+ 1,35×, ▾ kreslená), otevření nabídky pod jménem lištou nepohne, samotest chytá skryté Norny, fotku i chybu JS');
}
main().catch((e) => { console.log('FAIL  základ produkce: ' + e.message); process.exit(1); });
