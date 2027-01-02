// verify_jine_zobrazeni.js — appka u lidí, kterým ji telefon nebo prohlížeč ukazuje jinak než nám (CODE-tune 2027-01-01).
//
// Proč: kolo hledání děr 2027-01-01 (owner „pokračuj v hledání dalších děr a oprav je“). Při větším písmu telefonu se uřízla rada pod jménem runy,
// nabídka, přepínač jazyka i záložky cesty; vysoký kontrast smazal tlačítko nabídky; vytištěné čtení bylo žluté a světle šedé na bílém.
// (A) písmo 130 a 200 % (víc Android nedovolí), EN i IS: na žádné obrazovce ani v okně se neuřízne, nepřeteče z vlastního prvku ani nezačne jezdit do stran nic, co je při 100 % celé (text zkrácený třemi tečkami smí) ·
// (B) vysoký kontrast: tlačítko nabídky, šipka u jména a čáry u noty jsou vidět · (C) tisk: čtení černě, bez lišt a tlačítek ·
// (D) překladač v prohlížeči, který každý text obalí vlastním prvkem: čtení (celé věty, ne po slovech), význam runy, deník i přepnutí jazyka fungují.
// (F) nikde v appce nestojí znak, který iPhone kreslí jako barevný obrázek (✉ a ⬇ v nabídce, 2027-01-02) · 
// (G) iPad, který se hlásí jako Mac: instalace na plochu v nabídce je a návod je pro Safari (2027-01-02) ·
// (E) HOW IT WORKS u názvu obrazovky (2027-01-01): na 320–1280 px, EN i IS, při písmu 100–200 % i s připnutou nabídkou nesedí na názvu ani na nabídce;
// kde se slova nevejdou, stojí „?“; plocha pro prst aspoň 44 px · Neumí: skutečný telefon a skutečný překladač; písmo zvětšuje vlastností, kterou používá Chrome na Androidu.
//   node scripts/verify_jine_zobrazeni.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
const ZAKLAD = `window.__chyby = []; window.addEventListener('error', function (e) { __chyby.push(String(e.message)); }); window.addEventListener('unhandledrejection', function (e) { __chyby.push('slib: ' + (e.reason && e.reason.message || e.reason)); });
  window.cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  callProxy = function () { return Promise.resolve({ text: 'The gate stands open, and the road waits beyond it. A hand rests on the cold wood.', reading_id: 'x' }); };
  loadJournal = function () {}; syncFreeBalance = async function () {}; _loadServerLastImage = async function () {};
  window.zaznam = function (i) { return { id: 'd' + i, rune_name: RUNES[i].n, rune_glyph: 'x', lang: 'en', short_text: 'The light holds.', deep_text: '', area: null, drawn_at: new Date(Date.now() - i * 864e5).toISOString() }; };
  window.cteni = async function (n) { resetReader(); showAppTab('reading'); startReading(); document.querySelectorAll('#reader-grid .rb')[n].click(); await readRune(); };
  window.pismo = async function (p) { var s = document.getElementById('zk-pismo') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'zk-pismo' })); s.textContent = 'html,body,*{-webkit-text-size-adjust:' + p + '%!important}'; await cekej(120); };
  window.uriznute = function () { return [].filter.call(document.querySelectorAll('body *'), function (e) {
    if (e.closest('svg') || !e.getClientRects().length || !e.textContent.trim()) return false;
    var c = getComputedStyle(e), r = e.getBoundingClientRect(); if (c.visibility !== 'visible' || +c.opacity === 0 || c.textOverflow === 'ellipsis' || r.right <= 0 || r.left >= innerWidth) return false;
    var text = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); });
    return /hidden|clip/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 3 || (text || c.overflowX !== 'visible') && e.clientWidth && e.scrollWidth > e.clientWidth + 3 || text && (r.right > innerWidth + 2 || r.left < -2);
  }).map(function (e) { return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + '.' + String(e.className).trim().split(/\\s+/).join('.') + ' „' + e.textContent.trim().slice(0, 24) + '“'; }); }; 1`;
const OBRAZOVKY = {
  'Rúnar': "showAppTab('runar')", 'formulář': "showAppTab('reading'); resetReader()", 'nabídka': "document.querySelector('.nav-sipka').click()", 'mřížka': "document.querySelector('.nav-sipka').click(); startReading()", 'čtení': 'await cteni(3)',
  'výklad': "resetReader(); startReading(); _setSpreadMode('yggdrasil'); var k = document.querySelectorAll('#reader-grid .rb'); for (var x = 0; x < 9; x++) { k[x].click(); await readRune(); } await readRune()",
};
const OKNA = {
  'deník': "renderJournal([zaznam(1), zaznam(2)]); showAppTab('journal')", 'záznam': "otevriZaznam('cd1')", 'runa dne': "showAppTab('runeday')", 'text runy dne': "_rodUkaz('Kenaz', 'In the dark, a thing is free to be any size.', 'en')",
  'životní runa': "showAppTab('liferune')", 'Kolekce': "showAppTab('collection')", 'menu': 'openSidePanel()', 'přihlášení': 'closeSidePanel(); openAuthModal()', 'cesta': 'closeAuthModal(); openJourney()', 'jména': 'closeJourney(); openNamesEdit()',
};
(async () => {
  const { situace, konec, zkousky } = await spust(120);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const nova = async (jazyk) => { const s = await situace({ ulozena: 3600, profil: { tier: 'premium', credits_balance: 50 } });
    await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await s.az("!document.documentElement.classList.contains('uvod')", 10000); await s.ev(ZAKLAD); if (jazyk === 'is') await s.ev("setLang('is'); 1"); s.beh = (k) => s.ev('(async () => {' + k + '})()'); return s; };
  const pust = zkousky(ok);
  const pismo = (jazyk, mista, co) => pust('(A) ' + jazyk + ' ' + co, async () => {
    if (process.env.RUNAR_PROHLIZEC) throw new Error('NEUMÍ -webkit-text-size-adjust');   // Firefox ani WebKit na Windows ho nemají (jiny_prohlizec.js)
    const s = await nova(jazyk), vady = []; let zvetsilo = true;
    for (const [m, kod] of Object.entries(mista)) {
      const r = await s.beh(`${kod}; await cekej(250); await pismo(100); var z = uriznute(), p0 = parseFloat(getComputedStyle(document.querySelector('.topbar')).fontSize), v = []; for (var p of [130, 200]) { await pismo(p); uriznute().forEach(function (x) { if (z.indexOf(x) < 0) v.push(p + ' %: ' + x); }); } var p1 = parseFloat(getComputedStyle(document.querySelector('.topbar')).fontSize); await pismo(100); return { v: v, vetsi: p1 > p0 * 1.3 };`);
      if (!r || r.EXC) vady.push([m, r]); else { if (r.v.length) vady.push([m, r.v.slice(0, 9)]); zvetsilo = zvetsilo && r.vetsi; }
    }
    ok('(A) větší písmo telefonu, ' + jazyk.toUpperCase() + ', ' + co + ': nic se neuřízne', !vady.length && zvetsilo, { vady, zvetsilo });
  });
  await Promise.all([
    pismo('en', OBRAZOVKY, 'čtení'), pismo('is', OBRAZOVKY, 'čtení'), pismo('en', OKNA, 'ostatní'), pismo('is', OKNA, 'ostatní'),
    pust('(B) (C)', async () => {
      const s = await nova('en'); await s.beh('await cteni(3);');
      await s.c('Emulation.setEmulatedMedia', { media: '', features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: 'dark' }] });
      const b = await s.beh(`await cekej(150); var f = function (e, p) { return getComputedStyle(e, p); }, pod = f(document.body).backgroundColor; return { aktivni: matchMedia('(forced-colors:active)').matches, pod: pod, nabidka: f(document.querySelector('.hamburger-btn span')).backgroundColor, sipka: f(document.getElementById('auth-user-label'), '::after').backgroundColor, cara: f(document.querySelector('.nota-cara'), '::before').borderTopWidth };`);
      ok('(B) vysoký kontrast: nabídka, šipka u jména a čáry u noty jsou vidět', b.aktivni && b.nabidka !== b.pod && b.sipka !== b.pod && b.nabidka !== 'rgba(0, 0, 0, 0)' && b.sipka !== 'rgba(0, 0, 0, 0)' && b.cara === '1px', b);
      await s.c('Emulation.setEmulatedMedia', { media: 'print', features: [] });
      const c = await s.beh(`await cekej(150); var v = function (q) { return [].filter.call(document.querySelectorAll(q), function (e) { return e.getClientRects().length; }).length; }, o = document.getElementById('out-short'); return { barva: getComputedStyle(o).color, papir: getComputedStyle(document.body).backgroundColor, text: v('#out-short'), kamen: v('#layer1-lbl .rune-svg'), navic: v('.topbar,#br-btn,#start-over-btn,#ask-input,.nota-misto') };`);
      // barva se čte na nové kopii: Firefox si po přepnutí třídy při tisku nechá u starého prvku původní výpočet (2027-01-02); web tu třídu nepřepíná
      const w = await s.beh(`document.body.classList.remove('appka'); var e = document.getElementById('out-short'), n = e.cloneNode(true); e.parentElement.appendChild(n); var b = getComputedStyle(n).color; n.remove(); document.body.classList.add('appka'); return b;`);
      ok('(C) tisk na webu (stejný soubor stylů, karta Rúnakort) zůstává v barvách', w === 'rgb(230, 226, 216)', w);
      ok('(C) tisk: kámen a čtení černě na bílém, bez lišt a tlačítek', c.barva === 'rgb(0, 0, 0)' && c.papir === 'rgb(255, 255, 255)' && c.text === 1 && c.kamen >= 1 && !c.navic, c);
    }),
    pust('(D)', async () => {
      const s = await nova('en');
      await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });   // i s výpisem po slovech
      const d = await s.beh(`var NE = /^(SCRIPT|STYLE|TEXTAREA|INPUT|FONT)$/;
        function obal(k) { var w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT), u = []; while (w.nextNode()) u.push(w.currentNode); u.forEach(function (n) { if (!n.data.trim() || !n.parentNode || NE.test(n.parentNode.nodeName) || n.parentNode.closest('svg')) return; var a = document.createElement('font'), b = document.createElement('font'); a.appendChild(b); n.parentNode.replaceChild(a, n); b.textContent = n.data + '~'; }); }
        document.documentElement.classList.add('translated-ltr');   // takhle přeloženou stránku značí Chrome
        obal(document.body); new MutationObserver(function (z) { z.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 3) { if (n.parentNode && n.parentNode.nodeName !== 'FONT') obal(n.parentNode); } else if (n.nodeType === 1 && n.nodeName !== 'FONT') obal(n); }); }); }).observe(document.body, { childList: true, subtree: true });
        await cteni(3); for (var i = 0; i < 40 && !document.getElementById('ask-runar').getClientRects().length; i++) await cekej(200); await cekej(1900); var o = { slov: document.querySelectorAll('#out-short .word').length, cteni: document.getElementById('out-short').textContent, ask: document.getElementById('ask-runar').getClientRects().length };
        document.querySelector('#layer1-lbl .rlbl-glyph').click(); await cekej(200); o.vyznam = vyznamOtevreny(); document.querySelector('#nav-back').click(); await cekej(200);
        renderJournal([zaznam(1), zaznam(2)]); showAppTab('journal'); otevriZaznam('cd1'); await cekej(200); o.denik = /light holds/.test(document.getElementById('journal-open').textContent);
        resetReader(); setLang('is'); await cekej(200); o.is = document.getElementById('nav-nazev').textContent; setLang('en'); await cekej(200); o.en = document.getElementById('nav-nazev').textContent; o.obaleno = document.querySelectorAll('font').length; o.chyby = __chyby; return o;`);
      ok('(D) překladač v prohlížeči appku nerozbije', /gate stands open,/.test(d.cteni) && d.ask && !d.slov && d.vyznam && d.denik && d.is !== d.en && /^journal~/i.test(d.en) && d.obaleno > 100 && !d.chyby.length, d);
    }),
    pust('(F)', async () => {
      const s = await nova('en'), vady = [], ZNAKY = '/[\\u2194-\\u21aa\\u231a-\\u23f3\\u25aa-\\u25fe\\u2600-\\u2604\\u260e-\\u2668\\u267b-\\u267f\\u2692-\\u26ff\\u2702-\\u2712\\u2714\\u2716\\u271d-\\u27bf\\u2934-\\u2b55]|\\p{Emoji_Presentation}/u';
      for (const j of ['en', 'is']) for (const [m, kod] of Object.entries(Object.assign({}, OBRAZOVKY, OKNA))) {
        const r = await s.beh(`setLang('${j}'); var ib = document.getElementById('sp-install-btn'); ib.style.display = ''; ${kod}; await cekej(150); var o = [], n, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while ((n = w.nextNode())) { var e = n.parentElement; if (${ZNAKY}.test(n.data) && e.getClientRects().length && !/^(SCRIPT|STYLE)$/.test(e.nodeName)) o.push(n.data.trim().slice(0, 30)); } return o;`);
        if (!Array.isArray(r) || r.length) vady.push([j, m, r]);
      }
      ok('(F) žádný znak, který iPhone kreslí jako barevný obrázek', !vady.length, vady.slice(0, 5));
    }),
    pust('(G)', async () => {
      const s = await nova('en');
      const g = await s.beh(`var b = document.getElementById('sp-install-btn'), o = {}, jako = function (p, d) { Object.defineProperty(navigator, 'userAgent', { value: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15', configurable: true }); Object.defineProperty(navigator, 'platform', { value: p, configurable: true }); Object.defineProperty(navigator, 'maxTouchPoints', { value: d, configurable: true }); _installPrompt = null; _updateInstallBtn(); return b.style.display !== 'none'; };
        o.mac = jako('MacIntel', 0); o.ipad = jako('MacIntel', 5); await installPWA(); o.navod = document.getElementById('install-modal-body').textContent; closeInstallModal(); return o;`);
      ok('(G) iPad: tlačítko INSTALL v nabídce a návod pro Safari; na Macu bez nabídky prohlížeče nic', g.ipad === true && g.mac === false && /Safari/.test(g.navod), g);
    }),
    pust('(E)', async () => {
      const s = await nova('en'), vady = [], slova = {};
      for (const [w, pin] of [[320], [360], [390], [1000], [1000, 1], [1280, 1]]) {
        await s.c('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 1000 });
        for (const j of ['en', 'is']) for (const p of w < 1000 ? [100, 130, 200] : [100]) {
          const r = await s.beh(`if (lang !== '${j}') setLang('${j}'); resetReader(); showAppTab('reading'); if (_navLista().classList.contains('nav-pripnuto') !== ${!!pin}) navPripni(); await pismo(${p}); await cekej(120);
            var b = document.getElementById('jak-btn'), x = document.getElementById('jak-txt'), u = b.classList.contains('jak-uzko'), rb = b.getBoundingClientRect(), g = document.createRange(), vlevo = 0;
            document.querySelectorAll('#nav-nazev,#nav-sipka svg,#nav-dal,.nav-polozka').forEach(function (e) { if (!e.getClientRects().length || getComputedStyle(e).visibility !== 'visible') return; if (e.lastChild && !e.matches('svg')) { g.selectNodeContents(e); } else g.selectNode(e); vlevo = Math.max(vlevo, g.getBoundingClientRect().right); });
            return { uzko: u, mezera: Math.round((u ? rb.left + 10 : x.getBoundingClientRect().left) - vlevo), vyska: rb.height, sirka: rb.width, zprava: innerWidth - rb.right, jmeno: b.getAttribute('aria-label'), text: x.textContent, otaznik: getComputedStyle(b, '::after').content };`);
          const kde = j + ' ' + w + (pin ? ' připnuto' : '') + ' ' + p + ' %'; slova[kde] = r.uzko;
          if (r.EXC || r.mezera < 4 || r.vyska < 44 || r.sirka < 44 || r.zprava < 0 || !r.jmeno || r.jmeno !== r.text || r.uzko !== (r.otaznik === '"?"')) vady.push([kde, r]);
        }
      }
      ok('(E) HOW IT WORKS nesedí na názvu obrazovky ani na nabídce; kde se nevejde, je tam „?“', !vady.length, vady);
      ok('(E) na 360 a 390 px při běžném písmu a na počítači stojí celá slova', ['en 360 100 %', 'is 360 100 %', 'en 390 100 %', 'is 390 100 %', 'en 1000 100 %', 'en 1280 připnuto 100 %'].every((k) => slova[k] === false), slova);
    }),
  ]);
  res.forEach((r) => console.log(r));
  const vad = res.filter((r) => /^FAIL/.test(r)).length;
  console.log(vad ? 'FAIL  jiné zobrazení: ' + vad + ' vad' : 'OK    větší písmo, kontrast, tisk a překladač (' + res.length + ' zkoušek)');
  konec(vad ? 1 : 0);
})();
