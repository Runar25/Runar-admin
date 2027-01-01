// verify_klavesnice.js — appka jde ovládat klávesnicí a čtečkou obrazovky: každé tlačítko má jméno a ovladatelné je jen to, co je navrchu.
//
// Proč (CODE-tune 2027-01-01, owner „pokračuj v hledání dalších děr a oprav je“): nikdo to do té doby nezkoušel. Tab procházel zavřenou
// nabídkou za okrajem obrazovky (až k „Delete account“), z otevřeného okna utekl na stránku pod ním, Escape nabídku nezavřel, křížky a
// popisky formuláře čtečka četla beze jména a u jazyka, druhu čtení a výkladu neřekla, co je vybrané.
// Jak: skutečná appka (utils/appka_situace.js). Jména bere ze stromu přístupnosti prohlížeče (to, co dostane čtečka), ne z atributů v kódu.
//   (A) jména na všech obrazovkách a v oknech, EN i IS · (B) nabídka klávesnicí: otevřít, Tab zůstane uvnitř, Escape zavře, zaostření zpět
//   (C) každé okno: stránka pod ním je mimo ovládání a po zavření zase celá ovladatelná · (D) vybraná volba je řečená
// Neumí: jestli se text dobře poslouchá, hlášení (#br-panel) a administraci; skutečnou čtečku nepouští.
//   node scripts/verify_klavesnice.js            RUNAR_JEN=B = jedna zkouška (útoky)
'use strict';
const path = require('path');
const { spust } = require(path.join(__dirname, 'utils', 'appka_situace.js'));
let fail = 0;
const ok = (popis, v, info) => { if (v) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis + (info ? ' — ' + info : '')); } };
const CTENI = [1, 2, 3].map((i) => ({ id: '00000000-0000-4000-8000-0000000000a' + i, rune_name: 'Fehu', rune_glyph: 'ᚠ', lang: 'en', short_text: 'Cattle in the byre.',
  deep_text: 'Cattle in the byre. What would you count first?', area: 'work', drawn_at: '2026-12-2' + i + 'T12:00:00Z', question: '', follow_up: null, note: '', note_later: '', reading_mode: 'single' }));
const odpoved = (u, m) => /\/readings/.test(u) && m === 'GET' ? { telo: CTENI } : null;
const PROXY = "callProxy = async function () { return { text: 'Cattle in the byre, breath rising in the cold. What would you count first?', reading_id: 'x' }; }; ";
const OBRAZOVKY = { Rúnar: "showAppTab('runar')", čtení: "showAppTab('reading')", 'tah runy': "showAppTab('reading'); startReading()",
  'hotové čtení': PROXY + "showAppTab('reading'); startReading(); readerRune = RUNES[0]; await readRune()",
  deník: "showAppTab('journal')", 'životní runa': "showAppTab('liferune')", kolekce: "showAppTab('collection')", 'runa v kolekci': "showAppTab('collection'); openCollDetail(RUNES[0])",
  nabídka: 'openSidePanel()', návod: "navodOtevri('guide')" };
const OKNA = { 'auth-modal': 'openAuthModal()', 'journey-modal': 'openJourney()', 'line-modal': 'openLine()', 'name-overlay': 'openNamesEdit()', 'delete-account-modal': 'openDeleteModal()',
  'install-modal': "document.getElementById('install-modal').classList.add('open')", 'wts-modal': "document.getElementById('wts-modal').classList.add('open')",
  'tester-consent-modal': "_tcmOtevri(document.getElementById('tester-consent-modal'))", 'lang-switch-modal': "openLangSwitchModal('is')" };

(async () => {
  const { situace, konec, sleep, zkousky } = await spust(100);
  const pust = zkousky(ok);
  const klavesa = async (s, k, kod) => { for (const type of ['keyDown', 'keyUp']) await s.c('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: kod, ...(k === 'Enter' && type === 'keyDown' ? { text: '\r' } : {}) }); };
  const start = async (lang) => { const s = await situace({ ulozena: 3600, profil: { tier: 'rune_seeker', lang, credits_balance: 5 }, odpoved });
    await s.ev(`setLang('${lang}')`); await s.az(`!document.documentElement.classList.contains('uvod')`, 12000); return s; };
  // prvky bez jména, jak je vidí čtečka; jméno = aspoň dvě písmena nebo číslice, samotné „✕“ jméno není
  const bezeJmena = async (s) => {
    const t = await s.c('Accessibility.getFullAXTree'), uzly = (t.nodes || []).filter((n) => !n.ignored && /^(button|link|textbox|checkbox|radio|combobox|slider|switch|tab|image|dialog)$/.test((n.role || {}).value));
    const ven = [];
    for (const n of uzly.filter((x) => !/[\p{L}\p{N}]{2,}|^\d$/u.test(String((x.name || {}).value || '')))) {
      const d = ((await s.c('DOM.describeNode', { backendNodeId: n.backendDOMNodeId })).node || {}), a = d.attributes || [], at = {};
      for (let i = 0; i < a.length; i += 2) at[a[i]] = a[i + 1];
      if (/^br-/.test(at.id || '')) continue;
      ven.push(n.role.value + ' „' + ((n.name || {}).value || '') + '“ ' + (at.id ? '#' + at.id : '.' + (at.class || d.nodeName)));
    }
    return { pocet: uzly.length, ven: [...new Set(ven)] };
  };

  const jmena = (lang) => pust('(A) jména ' + lang, async () => {
    const s = await start(lang); await s.c('Accessibility.enable');
    const vady = []; let celkem = 0;
    for (const [jm, akce] of Object.entries(OBRAZOVKY)) {
      const r = await s.ev(`(async () => { ${akce}; return 'ok'; })()`); await sleep(700);
      if (r !== 'ok') { vady.push(jm + ': stav se nepodařilo navodit'); continue; }
      const b = await bezeJmena(s); celkem += b.pocet; if (b.pocet < 5) vady.push(jm + ': jen ' + b.pocet + ' prvků'); if (b.ven.length) vady.push(jm + ': ' + b.ven.slice(0, 4).join(', '));
      await s.ev(`closeSidePanel()`);
    }
    await s.ev('navodZavri()'); await s.az(`document.getElementById('navod').hidden`, 3000);
    for (const [id, akce] of Object.entries(OKNA)) {
      await s.ev(akce); await sleep(150); const b = await bezeJmena(s); celkem += b.pocet; if (b.ven.length) vady.push(id + ': ' + b.ven.slice(0, 4).join(', '));
      await s.ev(`document.querySelectorAll('.modal-overlay.open').forEach((m) => m.classList.remove('open'))`);
    }
    ok('(A) každé tlačítko, pole a okno má pro čtečku jméno, ' + lang.toUpperCase() + ' (' + celkem + ' prvků)', !vady.length && celkem > 200, vady.join(' · '));
  });

  const nabidka = () => pust('(B)', async () => {
    const s = await start('en'); await s.ev(`showAppTab('reading')`); await sleep(400);
    const dosah = await s.ev(`[...document.querySelectorAll('#side-panel button,#side-panel a,#side-panel input')].filter((e) => !e.closest('[inert]')).length`);
    ok('(B) zavřená nabídka není na klávesnici', dosah === 0, dosah + ' prvků za okrajem obrazovky');
    await s.ev(`document.getElementById('hamburger-btn').focus()`); await klavesa(s, 'Enter', 13);
    await s.az(`document.getElementById('side-panel').classList.contains('open')`, 2000); await sleep(150);
    const uvnitr = `(() => { const a = document.activeElement; return a === document.body || /^br-/.test(a.id) ? '' : a.closest('#side-panel') ? 'v' : a.id || a.className || a.tagName; })()`;
    const prvni = await s.ev(uvnitr), ven = []; let vni = 0;
    for (let i = 0; i < 30; i++) { await klavesa(s, 'Tab', 9); const x = await s.ev(uvnitr); if (x === 'v') vni++; else if (x) ven.push(x); }
    ok('(B) otevřená nabídka: zaostření jde do ní a Tab z ní neuteče na stránku pod ní', prvni === 'v' && vni > 8 && !ven.length, 'první ' + prvni + ', uvnitř ' + vni + ', venku ' + [...new Set(ven)].slice(0, 4));
    await klavesa(s, 'Escape', 27); await sleep(200);
    const po = await s.ev(`[document.getElementById('side-panel').classList.contains('open'), document.activeElement.id, document.querySelector('.app').inert]`);
    ok('(B) Escape nabídku zavře a zaostření je zpátky na jejím tlačítku', po && po[0] === false && po[1] === 'hamburger-btn' && po[2] === false, JSON.stringify(po));
  });

  const okna = () => pust('(C)', async () => {
    const s = await start('en'); const vady = [];
    const vse = await s.ev(`[...document.querySelectorAll('.modal-overlay')].map((m) => m.id)`);
    vse.filter((x) => !OKNA[x]).forEach((x) => vady.push(x + ': nové okno, které zkouška nezná'));
    for (const [id, akce] of Object.entries(OKNA)) {
      await s.ev(`showAppTab('reading'); document.getElementById('nav-sipka').focus(); ${akce}; 1`); await sleep(180);
      const o = await s.ev(`[document.getElementById('${id}').classList.contains('open'), document.querySelector('.app').inert, document.querySelector('.topbar').inert, !!document.getElementById('${id}').inert, !!document.activeElement.closest('#${id}')]`);
      if (JSON.stringify(o) !== '[true,true,true,false,true]') vady.push(id + ' otevřené ' + JSON.stringify(o));
      await s.ev(`document.getElementById('${id}').classList.remove('open')`); await sleep(60);
      const z = await s.ev(`[document.querySelector('.app').inert, document.querySelector('.topbar').inert, document.activeElement.id]`);
      if (JSON.stringify(z) !== '[false,false,"nav-sipka"]') vady.push(id + ' zavřené ' + JSON.stringify(z));
    }
    // okno otevřené z nabídky: nabídka je pod ním, po zavření okna je stránka volná
    await s.ev(`document.getElementById('hamburger-btn').focus(); openSidePanel(); 1`); await sleep(80);
    await s.ev(`openDeleteModal(); closeSidePanel(); 1`); await sleep(150);
    const d = await s.ev(`[!!document.activeElement.closest('#delete-account-modal'), document.getElementById('side-panel').inert]`);
    await klavesa(s, 'Escape', 27); await sleep(150);
    const p = await s.ev(`[document.querySelector('.app').inert, document.activeElement.id]`);
    if (JSON.stringify([d, p]) !== '[[true,true],[false,"hamburger-btn"]]') vady.push('okno z nabídky ' + JSON.stringify([d, p]));
    ok('(C) ' + Object.keys(OKNA).length + ' oken: stránka pod oknem nejde ovládat, po zavření jde celá a zaostření se vrátí', !vady.length, vady.join(' · '));
  });

  const volby = () => pust('(D)', async () => {
    const s = await start('is'); await s.ev(`showAppTab('reading'); setGender('kvk'); switchReadingMode('someone'); updateSidePanelLang(); 1`);
    const stav = (sel) => s.ev(`[...document.querySelectorAll('${sel}')].map((b) => [b.classList.contains('active') || b.classList.contains('on'), b.getAttribute('aria-pressed')])`);
    const vady = [];
    const over = async (jm, sel, nejmin) => { const x = await stav(sel) || []; if (x.length < nejmin || !x.some((y) => y[0]) || x.some((y) => String(y[0]) !== (y[1] || 'false'))) vady.push(jm + ' ' + JSON.stringify(x)); };
    await over('jazyk', '#sp-btn-en,#sp-btn-is', 2); await over('rod', '#fg-kk,#fg-kvk,#fg-hk', 3); await over('pro koho', '.reading-mode-btn', 2);
    await s.ev(`startReading(); _setSpreadMode('norns'); 1`); await sleep(300); await over('výklad', '.mode-btn', 5);
    await s.ev(`_setSpreadMode('single'); 1`); await sleep(200); await s.ev(`document.querySelectorAll('#reader-grid .rb')[3].click(); 1`); await sleep(200); await over('runa v mřížce', '#reader-grid .rb', 25);
    ok('(D) vybraný jazyk, rod, pro koho, výklad a runa jsou řečené i čtečce', !vady.length, vady.join(' · ').slice(0, 400));
  });

  // dvě a dvě: čtyři celé appky naráz by pomalejší počítač nestihl
  await Promise.all([jmena('en'), nabidka()]);
  await Promise.all([jmena('is'), okna()]);
  await volby();
  konec(fail ? 1 : 0);
})();
