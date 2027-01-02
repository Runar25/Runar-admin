// verify_vstupy.js — co do appky přijde zvenku, ji nesmí zastavit: poškozené údaje v telefonu, neúplné řádky z databáze, kód opsaný z karty (CODE-tune 2026-12-31).
//
// Proč: kolo hledání děr 2026-12-31 (owner „pokračuj v hledání dalších děr a oprav je“). Neznámý jazyk uložený v telefonu nespustil appku vůbec;
// kód z karty bez pomlček byl „neexistuje“ a po pěti pokusech čtvrt hodiny čekání; pole pod 16 px iPhone při psaní přiblíží a stránku nevrátí.
// Skutečná appka v prohlížeči, databáze a server podvržené (nic neodejde ven).
// (A) každé čtení z úložiště telefonu vrátí poškozenou hodnotu (kromě přihlášení): appka nastartuje, všechny záložky, jazyk, menu i tah se otevřou
//     bez výjimky a na obrazovce není „undefined“ ani „NaN“ · (B) totéž s prázdným a s neznámým profilem a s deníkem, kde řádkům chybí hodnoty ·
// (C) kód opsaný bez pomlček, s mezerami, malými písmeny i s jinou pomlčkou odejde ve správném tvaru, i Enterem a jen jednou; rozepsaný další kód
//     po úspěchu nezmizí, ani když se píše, než první projde · (D) žádné pole, kam člověk píše, nemá písmo pod 16 px a kód se vejde celý i na 320 px.
// (E) odkaz otevřený uvnitř Instagramu, Facebooku a podobných appek: přihlášení nabídne jen kód na e-mail, Google tam končí chybou 403
//     (2027-01-01); v běžném prohlížeči a v appce z plochy je obojí.
// (F) kus kódu a velmi dlouhé slovo (vložený odkaz) ve jménech, otázce, poznámkách i textech: kód se ukáže jako text a stránka se na 320 px
//     neroztáhne do strany (2027-01-02: runa dne, životní runa, deník i čtení šly roztáhnout).
// Neumí: skutečný iPhone (přiblížení se pozná jen podle velikosti písma, které ho spouští).
//   node scripts/verify_vstupy.js
'use strict';
const path = require('path');
const { spust } = require('./utils/appka_situace.js');
// Hodnoty, které úložiště vydá místo skutečných: rozbitý JSON, jiný tvar, než appka čeká, i obyčejné slovo.
const VADNE = ['{', 'null', '[null]', '{"x":null}', '123', '[{}]'];
const CHYBY = `window.__ch = []; addEventListener('error', function (e) { __ch.push(String(e.message) + ' @' + String(e.filename).split('/').pop() + ':' + e.lineno); });
  addEventListener('unhandledrejection', function (e) { __ch.push('slib: ' + String(e.reason && e.reason.message || e.reason)); });`;
const PODVRH = (h) => `(function () { var psane = {}, g = Storage.prototype.getItem, s = Storage.prototype.setItem, m = window.__cteno = {};
  Storage.prototype.setItem = function (k, v) { psane[k] = 1; return s.call(this, k, v); };
  Storage.prototype.getItem = function (k) { if (/^sb-/.test(k) || psane[k]) return g.call(this, k); m[k] = 1; return ${JSON.stringify(h)}; }; })();`;
const PROJDI = `(async () => { var spi = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }, v = { pady: [] }, zkus = function (n, f) { try { f(); } catch (e) { v.pady.push(n + ': ' + e.message); } };
  v.start = typeof startHotov !== 'undefined' && !!startHotov && !document.querySelector('.uvod');
  for (var z of ['reading', 'liferune', 'collection', 'journal']) { zkus(z, function () { showAppTab(z); }); await spi(150); if (!document.getElementById('apane-' + z).getClientRects().length) v.pady.push(z + ' není vidět'); }
  for (var i = 0; i < 80 && v.start && !_jNacteno && !_jChyba; i++) await spi(100);   // deník přijde až z databáze
  for (var b of [].slice.call(document.querySelectorAll('#journal-list .j-row'))) { zkus('záznam', function () { otevriZaznam(b.getAttribute('data-k')); }); await spi(50); }
  v.radku = document.querySelectorAll('#journal-list .j-row').length;
  // Účet se musí opravdu načíst a jazyk být známý: chybu při načítání profilu appka spolkne, sama o sobě by nebyla vidět.
  for (var i = 0; i < 40 && !profileLoaded && !profileLoadFailed; i++) await spi(100);
  v.ucet = profileLoaded && !profileLoadFailed && (lang === 'is' || lang === 'en') || { nacteno: profileLoaded, selhalo: profileLoadFailed, jazyk: lang };
  zkus('tah', function () { startReading(); }); await spi(100); zkus('jazyk', function () { setLang(lang === 'is' ? 'en' : 'is'); }); await spi(150);
  zkus('menu', function () { openSidePanel(); }); await spi(80); zkus('menu', function () { closeSidePanel(); });
  v.chyby = Array.from(new Set(window.__ch)); v.smeti = document.body.innerText.match(/undefined|NaN|\\[object|Invalid Date|\\bnull\\b/g); v.klicu = Object.keys(window.__cteno || {}).length; return v; })()`;

(async () => {
  const { situace, konec, UID, sleep, zkousky } = await spust(120);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const pust = zkousky(ok);
  const beh = (s, k) => s.ev('(async () => {' + k + '})()');
  const projdi = async (opts, hodnota) => {
    const s = await situace(Object.assign({ ulozena: 3600, profil: { tier: 'premium' } }, opts));
    await s.c('Page.enable'); await s.c('Page.addScriptToEvaluateOnNewDocument', { source: CHYBY + (hodnota ? PODVRH(hodnota) : '') });
    // Jazyk z účtu appka převezme jen na zařízení, kde si ho člověk ještě nezvolil; zkušební stránka ho má zvolený předem.
    await s.ev((opts.noveZarizeni ? `localStorage.removeItem('runar_lang'); ` : '') + 'location.reload(); 1'); await sleep(700);
    try { await s.az(`typeof startHotov !== 'undefined' && startHotov && !document.querySelector('.uvod')`, 8000); } catch (e) { /* řekne v.start */ }
    const v = await s.ev(PROJDI);
    return Object.assign(v, { dobre: v.start && v.ucet === true && !v.pady.length && !v.chyby.length && !v.smeti });
  };
  const id = (n) => 'aaaaaaaa-0000-4000-8000-00000000000' + n, ted = new Date().toISOString(), D = { user_id: UID, note: null, note_later: null, deep_text: null, area: null, drawn_at: ted };
  const radky = [{ id: id(1), rune_name: null, rune_glyph: null, lang: null, short_text: null }, { id: id(2), rune_name: 'NEZNAMA', rune_glyph: '?', lang: 'cs', short_text: '', area: 'xyz' },
    { id: id(3), rune_name: 'KRIZ', rune_glyph: '✦', lang: 'en', short_text: null, deep_text: 'x', area: 'spread' }, { id: id(4), rune_name: 'NORNS', rune_glyph: '✦', lang: 'is', short_text: '··· · ', area: 'spread', drawn_at: null },
    { id: id(5), rune_name: 'Kenaz', rune_glyph: 'ᚲ', lang: 'en', short_text: 'Text.', drawn_at: 'nesmysl' }].map((r) => Object.assign({}, D, r));

  const davky = [[
    pust.bind(null, '(A)', async () => {
      const v = {}; for (const h of VADNE) { const r = await projdi({}, h); v[h] = r.dobre && r.klicu >= 10 ? 1 : r; }
      ok('(A) poškozené údaje v telefonu: appka nastartuje a všechno se otevře (' + VADNE.length + ' druhů)', Object.values(v).every((x) => x === 1), v);
    }),
  ], [
    pust.bind(null, '(B)', async () => {
      const prazdny = await projdi({ profil: { tier: null, credits_balance: null, free_balance: null, month_units: null, month_key: null, name: null, lang: null, address_pref: null, address_gender: null, dob_day: null, dob_month: null } });
      const cizi = await projdi({ noveZarizeni: true, profil: { tier: 'neexistuje', lang: 'cs', address_pref: 'x', address_gender: 'x', dob_day: 31, dob_month: 2, month_key: 'x' } });
      const denik = await projdi({ odpoved: (u, m) => /rest\/v1\/readings/.test(u) && m === 'GET' ? { telo: radky } : null });
      ok('(B) prázdný a neznámý profil i deník s chybějícími hodnotami: nic nespadne a „undefined“ nikde není', prazdny.dobre && cizi.dobre && denik.dobre && denik.radku === radky.length, { prazdny, cizi, denik });
    }),
    pust.bind(null, '(C) (D)', async () => {
      const kody = [], s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u, m, telo) => /functions\/v1\/redeem-code/.test(u) && m === 'POST' ? (kody.push(JSON.parse(telo).code), { telo: { success: true, credits_added: 5, new_balance: 5 } }) : null });
      await s.az(`startHotov && !document.querySelector('.uvod')`, 10000);
      await beh(s, `showAppTab('reading'); toggleRedeem(); await new Promise(function (r) { setTimeout(r, 300); });`);
      for (const k of ['runar7k3mp9qx', ' RUNAR 7K3M P9QX ', 'runar–7k3m—p9qx', 'RUNAR-7K3M-P9QX', 'NECO-JINEHO'])
        await beh(s, `document.getElementById('redeem-input').value = ${JSON.stringify(k)}; await redeemCode();`);
      const tvary = kody.splice(0);
      const e = await beh(s, `var i = document.getElementById('redeem-input'), en = function () { i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); }; i.value = 'RUNAR-7K3M-P9QX';
        var f = window.fetch, st = document.getElementById('st-redeem'); window.fetch = function (u) { var a = arguments; return /redeem-code/.test(String(u)) ? new Promise(function (r) { setTimeout(r, 400); }).then(function () { return f.apply(window, a); }) : f.apply(window, a); };   // pomalá síť: další kód se píše dřív, než první projde
        en(); en(); i.value = 'RUNAR-2'; for (var n = 0; n < 200 && !/\\bok\\b/.test(st.className); n++) await new Promise(function (r) { setTimeout(r, 50); }); await new Promise(function (r) { setTimeout(r, 4200); }); return { videt: i.getClientRects().length > 0, text: i.value };`);
      ok('(C) kód opsaný z karty odejde ve správném tvaru, Enterem jednou, a rozepsaný další kód nezmizí', tvary.slice(0, 4).every((k) => k === 'RUNAR-7K3M-P9QX') && tvary[4] === 'NECO-JINEHO' && kody.length === 1 && e.videt && e.text === 'RUNAR-2', { tvary, enter: kody, e });
      await s.c('Emulation.setDeviceMetricsOverride', { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
      const d = await beh(s, `var i = document.getElementById('redeem-input'); i.value = 'HAGALAZ-MMMM-WWWW'; await new Promise(function (r) { setTimeout(r, 200); });
        var pole = [].filter.call(document.querySelectorAll('input,textarea,select'), function (x) { return ['checkbox', 'radio', 'range', 'hidden', 'file', 'button'].indexOf(x.type) < 0 && !x.readOnly && !/^img-pin/.test(x.id); });
        return { poli: pole.length, male: pole.filter(function (x) { return parseFloat(getComputedStyle(x).fontSize) < 16; }).map(function (x) { return x.id; }), hlaseni: !!document.getElementById('br-msg'), presah: i.scrollWidth - i.clientWidth };`);
      ok('(D) každé pole má písmo aspoň 16 px a kód karty se na 320 px vejde celý', d.poli >= 12 && d.hlaseni && !d.male.length && d.presah <= 0, d);
    }),
  ], [
    pust.bind(null, '(E)', async () => {
      const A = 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) ', I = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ';
      const uvnitr = { instagramIphone: I + 'Mobile/15E148 Instagram 380.0.0.28.84 (iPhone15,2; iOS 18_5; en_IS)', facebookIphone: I + 'Mobile/15E148 [FBAN/FBIOS;FBAV/512.0.0.40.99;FBDV/iPhone15,2]',
        instagramAndroid: A.replace('SM-S921B', 'SM-S921B; wv') + 'Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 Instagram 380.0.0.40.109 Android', jinaAndroid: A.replace('SM-S921B', 'SM-S921B; wv') + 'Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36' };
      const venku = { chrome: A + 'Chrome/140.0.0.0 Mobile Safari/537.36', samsung: A + 'SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36', safari: I + 'Version/18.5 Mobile/15E148 Safari/604.1', zPlochy: I + 'Mobile/15E148' };
      const s = await situace({ ulozena: 3600 }), vady = {};
      for (const [jm, ua] of Object.entries(Object.assign({}, uvnitr, venku))) {
        await s.c('Emulation.setUserAgentOverride', { userAgent: ua });
        const v = await beh(s, `closeAuthModal(); openAuthModal(); await new Promise(function (r) { setTimeout(r, 60); }); var je = function (q) { var e = document.querySelector(q); return !!e && e.getClientRects().length > 0; };
          return { ua: navigator.userAgent, google: je('#auth-modal .btn-google'), nebo: je('#auth-modal .auth-divider'), email: je('#auth-email') && je('#auth-magic-btn') };`);
        const ma = !uvnitr[jm]; if (v.ua !== ua || v.google !== ma || v.nebo !== ma || !v.email) vady[jm] = v;
      }
      ok('(E) uvnitř Instagramu a Facebooku se nabídne jen kód na e-mail, v běžném prohlížeči i Google', !Object.keys(vady).length, vady);
    }),
    pust.bind(null, '(F)', async () => {
      const KOD = '<img src=x onerror=window.__zle=1>', vady = {};
      await Promise.all([['kod', KOD + ' $& {n}'], ['dlouhe', 'https://example.com/' + 'W'.repeat(300)]].map(async ([druh, T]) => {
        const jm = T.slice(0, 40), R0 = { user_id: UID, lang: 'en', drawn_at: new Date(Date.now() - 864e5).toISOString(), note: T, note_later: T, deep_text: '', question: T.slice(0, 160), follow_up: [{ id: 'a', q: T.slice(0, 160), a: T }] };
        const radky = [Object.assign({ id: 'aaaaaaaa-0000-4000-8000-000000000001', rune_name: 'Fehu', rune_glyph: 'ᚠ', short_text: T, area: T.slice(0, 60) }, R0), Object.assign({ id: 'aaaaaaaa-0000-4000-8000-000000000002', rune_name: 'NORNS', rune_glyph: '✦', short_text: 'ᚠ FEHU', area: 'spread' }, R0, { deep_text: T })];
        const s = await situace({ ulozena: 3600, profil: { tier: 'premium', is_tester: true, name: jm, norse_name: jm, life_rune_text: T, life_rune_lang: 'en', life_rune_number: 1, name_lore_text: T, name_lore_for: jm, name_lore_count: 1 },
          odpoved: (u, m) => /rest.v1.readings/.test(u) && m === 'GET' ? { telo: radky } : /rest.v1.rune_day/.test(u) && m === 'GET' ? { telo: [{ den: new Date().toISOString().slice(0, 10), rune: 'Isa', lang: 'en', text: T, note: T, note_later: null }] } : null });
        await s.c('Emulation.setDeviceMetricsOverride', { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
        const v = await beh(s, `var ce = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }, o = { mist: 0, siroko: [], T: ${JSON.stringify(T)} }; callProxy = async function () { return { text: o.T, reading_id: 'x' }; }; questionConsentAt = 'x';
          var krok = async function (n, f) { await f(); await ce(350); o.mist++; var w = document.documentElement.scrollWidth; if (w > 321) o.siroko.push(n + ' ' + w); };
          await krok('Rúnar', function () { showAppTab('runar'); }); await krok('menu', function () { openSidePanel(); }); closeSidePanel(); await krok('runa dne', function () { showAppTab('runeday'); }); await krok('životní runa', function () { showAppTab('liferune'); });
          showAppTab('journal'); for (var i = 0; i < 100 && document.querySelectorAll('#journal-list .j-row').length < 3; i++) await ce(50); var k = [].map.call(document.querySelectorAll('#journal-list .j-row'), function (x) { return x.getAttribute('data-k'); }); o.zaznamu = k.length; await krok('deník', function () {});
          for (var x of k) { await krok('záznam', function () { otevriZaznam(x); }); zavriZaznam(); }
          await krok('čtení', async function () { showAppTab('reading'); document.getElementById('r-question').value = o.T.slice(0, 160); startReading(); document.querySelectorAll('#reader-grid .rb')[3].click(); await readRune(); });
          await krok('Ask', async function () { document.getElementById('ask-input').value = o.T.slice(0, 160); await askRunar(); o.ask = document.querySelector('.ask-question').textContent === o.T.slice(0, 160); }); await krok('jména', function () { openNamesEdit(); });
          o.kod = !!window.__zle || document.querySelectorAll('img[src="x"]').length; delete o.T; return o;`);
        if (v.EXC || v.mist !== 11 || v.zaznamu !== 3 || v.siroko.length || v.kod || !v.ask) vady[druh] = v;
      }));
      ok('(F) kus kódu a dlouhé slovo v textech: nic se nespustí a stránka se neroztáhne', !Object.keys(vady).length, vady);
    }),
  ]];
  await Promise.all(davky.map(async (d) => { for (const f of d) await f(); }));
  res.sort((a, b) => a.slice(6).localeCompare(b.slice(6))).forEach((r) => console.log(r));
  const vad = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(vad ? 'FAIL  vstupy: ' + vad + ' z ' + res.length : 'OK    vstupy: ' + res.length + ' zkoušek, poškozené údaje, neúplné řádky, opsaný kód ani prohlížeč uvnitř jiné appky nikoho nezastaví');
  konec(vad || !res.length ? 1 : 0);
})().catch((e) => { console.log('FAIL  vstupy: ' + (e && e.stack)); process.exit(1); });
