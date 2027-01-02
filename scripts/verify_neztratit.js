// verify_neztratit.js — co člověk zadal, napsal nebo zapnul, to mu zůstane, a když něco nejde, dozví se to (CODE-tune 2026-12-30).
//
// Proč: kolo hledání děr 2026-12-30 (owner „pokračuj v hledání dalších děr a oprav je“). Skutečná appka v prohlížeči, databáze a server podvržené
// (nic neodejde ven, model se nevolá).
// (A) datum zadané před přihlášením se uloží dřív, než vznikne životní runa, a po novém otevření je text i runa zpět · (B) účet s textem bez
// data vidí svou runu, ne formulář · (C) neuložené datum člověka nepustí dál · (D) oslovení zvolené před přihlášením zůstane novému účtu ·
// (E) kód bez sítě: „nejde spojit“, 429 „moc pokusů“, špatný kód dál „nefunguje“ · (F) hotový rozbor jména je po otevření vidět ·
// (G) selhání u životní runy i rozboru se řekne a nabídka se vrátí · (H) okno se jmény počká na profil · (I) hlas v Kolekci nehraje po ‹ BACK ·
// (J) hlas bez signálu to řekne a po návratu signálu hraje · (K) zpět telefonu zavře okno i na hlavní obrazovce · (L) zaseknutá databáze skončí
// hláškou · (M) ohlédnutí nepřepíše poznámku z jiného zařízení a rozepsaný text přežije nové načtení · (N) hlášení: text přežije zavření a druhé
// klepnutí nic nepošle · (O) upozornění patří tomu, kdo je zapnul, a zaniklý odběr se obnoví · (P) ťuknuté upozornění běžící appku nenačte znovu ·
// (Q) ztracená odpověď runy dne nenabídne nový tah · (R) runa dne se nepřepíše do jazyka, ve kterém appka jen startuje · (S) nic nepřeteče na 320 px · (W) čekání mluví jazykem appky · (Ě) poznámka uložená během načítání deníku nezmizí · (X) neuložené jméno se neztratí · (Y) nápověda a zásady v jazyce appky ·
// (U) překlep v datu narození jde opravit, dokud text životní runy nevznikl; neuložená změna nechá platit staré datum ·
// (Z) účet, kterému se při přihlášení nezaložil profil, ho dostane při dalším spuštění; nejde-li to, appka to řekne a datum nehlásí jako uložené ·
// (V) prohlížeč, který ukládat nedovolí, i plné úložiště: appka nastartuje, jazyk i oslovení jdou přepnout.
// (Ú) pomalá síť: co člověk píše, zavírá nebo přepíná, než odpověď přijde (zpráva Rúnarovi, hlášení, souhlasy, upozornění, smazání účtu, datum, kód).
// (Ď) deník se 400 čteními: řádky mimo obrazovku se nerozměřují a ze záznamu se člověk vrátí na týž řádek, i když do něj připsal poznámku.
// Neumí: skutečné upozornění a gesto zpět na telefonu.
//   node scripts/verify_neztratit.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..'));
const { spust } = require('./utils/appka_situace.js');
const POMOC = `window.vid = function (i) { var e = document.getElementById(i); return !!e && e.getClientRects().length > 0; }; window.txt = function (i) { return (document.getElementById(i) || {}).textContent || ''; };
 window.toasty = []; if (!window.__t) { window.__t = showToast; showToast = function (m) { window.toasty.push(m); return window.__t.apply(null, arguments); }; }
 window.cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }; window.cekejNa = async function (f, ms) { for (var i = 0; i < ms / 50; i++) { try { if (f()) return true; } catch (e) {} await cekej(50); } return false; }; 1`;
const PRIHLAS = `openAuthModal(); document.getElementById('auth-email').value = 'test@example.com'; await sendLoginCode(); document.getElementById('auth-code').value = '123456'; await verifyLoginCode();
 await cekejNa(function () { return currentUser && profileLoaded && priznakyNacteny; }, 8000); await cekej(300);`;

(async () => {
  const { situace, konec, relace, UCET, KLIC, sleep, zkousky } = await spust(140);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const pust = zkousky(ok);
  // Profil v databázi i se zámkem životní runy (sql/2026-07-19_life_rune_immutable.sql) a výchozími hodnotami sloupců.
  const db = (init) => {
    const d = Object.assign({ id: UCET.id, tier: 'rune_seeker', credits_balance: 0, free_balance: 1, month_units: 0, name: 'Bjorn', norse_name: null, address_pref: 'name', lang: 'en', dob_day: null, dob_month: null,
      dob_year: null, address_gender: 'hk', is_tester: false, analytics_opt_out: false, life_rune_text: null, name_lore_text: null, name_lore_count: 0 }, init);
    const b = { d, patche: [], proxy: null, novy: false, spadni: false };
    b.odpoved = (u, met, telo) => {
      if (/auth\/v1\/verify/.test(u)) { const r = relace(3600); if (b.novy) r.user = Object.assign({}, UCET, { created_at: new Date().toISOString() }); return { telo: r }; }
      if (/auth\/v1\/user/.test(u) && b.novy) return { telo: Object.assign({}, UCET, { created_at: new Date().toISOString() }) };
      if (/auth\/v1\/otp/.test(u)) return { telo: {} };
      if (/functions\/v1\/claude-proxy/.test(u) && met === 'POST') return b.proxy ? b.proxy(JSON.parse(telo)) : null;
      if (!/user_profiles/.test(u)) return null;
      if (met === 'PATCH') { const p = JSON.parse(telo); b.patche.push(p);
        if (b.spadni || (d.life_rune_text && ['dob_day', 'dob_month', 'life_rune_text', 'life_rune_number'].some((k) => k in p && p[k] !== d[k]))) return { kod: 403, telo: { code: '42501', message: 'life rune already set; it is immutable' } };
        Object.assign(d, p); return { telo: [{ id: d.id }] }; }
      return { telo: met === 'GET' ? [d] : [] };
    };
    return b;
  };
  const beh = (s, k) => s.ev('(async () => {' + k + '})()');
  const navstevnik = async (s) => { await s.ev(`${KLIC.replace('getItem', 'removeItem')}; localStorage.removeItem('runar_ucet'); location.reload(); 1`); await sleep(700); await s.az('startHotov && !currentUser', 10000); await s.ev(POMOC); };
  const znovu = async (s) => { await s.ev('location.reload(); 1'); await sleep(700); await s.az('startHotov && currentUser && profileLoaded && priznakyNacteny', 10000); await s.ev(POMOC); };

  const davky = [[
    pust.bind(null, '(A)', async () => {
      const b = db({}), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await navstevnik(s);
      b.proxy = () => { if (!b.d.dob_day) b.bezData = true; b.d.life_rune_text = 'Text of the rune.'; b.d.life_rune_lang = 'en'; b.d.life_rune_number = 14; return { telo: { text: 'Text of the rune.' } }; };
      const a = await beh(s, `showAppTab('liferune'); document.getElementById('tree-dob-d').value = '5'; document.getElementById('tree-dob-m').value = '5'; await setTreeDOB(); ${PRIHLAS} showAppTab('liferune');
        var runa = calcLifeRune(5, 5).n; document.getElementById('tree-rs-reveal-btn').click(); await cekejNa(function () { return vid('tree-reading-text'); }, 4000); return { runa: runa, text: txt('tree-reading-text') };`);
      const den = b.d.dob_day; await znovu(s);
      const c = await beh(s, `showAppTab('liferune'); await cekej(300); return { formular: vid('tree-no-dob'), text: txt('tree-reading-text'), tema: txt('tree-tema') };`);
      ok('(A) datum zadané před přihlášením se uloží před textem životní runy a po novém otevření je vše zpět', den === 5 && !b.bezData && /Text of/.test(a.text) && !c.formular && /Text of/.test(c.text), { a, den, bezData: b.bezData, c });
    }),
    pust.bind(null, '(Z)', async () => {
      const bez = async (zalozit) => { const b = db({}), puv = b.odpoved; b.radek = false;
        b.odpoved = (u, met, telo) => { if (/user_profiles/.test(u)) { if (met === 'POST') { if (zalozit) b.radek = true; return zalozit ? { telo: [] } : { kod: 503, telo: { message: 'x' } }; } if (!b.radek && met !== 'OPTIONS') return { telo: [] }; } return puv(u, met, telo); };
        const s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.ev(POMOC); await s.az('profileLoaded || profileLoadFailed', 8000);
        const v = await beh(s, `await cekejNa(function () { return profileLoaded || profileLoadFailed; }, 4000); var a = { nacteno: profileLoaded, selhalo: profileLoadFailed, volne: userFreeBalance };
          readerUser.d = 5; readerUser.m = 5; _datumUlozeno = false; a.datum = await _ulozDatum(); return a;`); v.den = b.d.dob_day; return v; };
      const [ano, ne] = await Promise.all([bez(true), bez(false)]);
      ok('(Z) účet bez profilu ho při spuštění dostane; nejde-li založit, appka to řekne a datum nehlásí jako uložené', ano.nacteno && ano.volne === 1 && ano.datum && ano.den === 5 && !ne.nacteno && ne.selhalo && !ne.datum && ne.den === null, { ano, ne });
    }),
    pust.bind(null, '(B)', async () => {
      const b = db({ life_rune_text: 'Old text.', life_rune_lang: 'en', life_rune_number: 14 }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.ev(POMOC);
      const a = await beh(s, `showAppTab('liferune'); await cekej(300); return { formular: vid('tree-no-dob'), text: txt('tree-reading-text'), tema: txt('tree-tema').toUpperCase(), ma: rnSplit(RUNES[13]).name.toUpperCase() };`);
      ok('(B) účet s textem bez data vidí svou runu, ne formulář', !a.formular && /Old text/.test(a.text) && a.tema.indexOf(a.ma) >= 0, a);
    }),
    pust.bind(null, '(C) (G) (H)', async () => {
      const b = db({ norse_name: 'Sigrún' }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.ev(POMOC);
      b.spadni = true;
      const c = await beh(s, `showAppTab('liferune'); await cekej(200); document.getElementById('tree-dob-d').value = '5'; document.getElementById('tree-dob-m').value = '5'; await setTreeDOB();
        return { formular: vid('tree-no-dob'), den: document.getElementById('tree-dob-d').value, rekl: toasty.indexOf(t('err_save_failed')) >= 0, nabidka: vid('tree-rs-reveal-btn') };`);
      ok('(C) neuložené datum: řekne to, formulář zůstane i se zadáním a k runě nepustí', c.formular && c.den === '5' && c.rekl && !c.nabidka, c);
      b.spadni = false; b.proxy = () => ({ kod: 503, telo: { error: 'server_error' } });
      const g = await beh(s, `await setTreeDOB(); toasty.length = 0; document.getElementById('tree-rs-reveal-btn').click(); await cekejNa(function () { return toasty.length; }, 6000); await cekej(100);
        var o = { rekl: toasty.indexOf(t('reading_error')) >= 0, nabidka: vid('tree-rs-reveal-btn'), cekani: vid('tree-loading') }; toasty.length = 0;
        document.getElementById('name-lore-btn').click(); await cekejNa(function () { return toasty.length; }, 6000); o.jmeno = toasty.indexOf(t('reading_error')) >= 0; o.jmenoZnovu = vid('name-lore-btn'); return o;`);
      ok('(G) selhání životní runy i rozboru jména se řekne a tlačítko je zpět', g.rekl && g.nabidka && !g.cekani && g.jmeno && g.jmenoZnovu, g);
      const h = await beh(s, `profileLoaded = false; ucetZnam = false; norseName = ''; openNamesEdit(); await cekej(100); var hned = document.getElementById('name-overlay').classList.contains('open');
        norseName = 'Sigrún'; profileLoaded = true; await cekej(500); return { hned: hned, pak: document.getElementById('name-overlay').classList.contains('open'), pole: document.getElementById('name-norse-input').value };`);
      ok('(H) okno se jmény se otevře, až když jsou jména načtená', !h.hned && h.pak && h.pole === 'Sigrún', h);
    }),
    pust.bind(null, '(D) (E)', async () => {
      const b = db({}), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); b.novy = true; await navstevnik(s);
      const e = await beh(s, `var o = {}, puv = window.fetch, co = null; window.fetch = function (u) { return co && /auth.v1.(verify|otp)/.test(String((u && u.url) || u)) ? co() : puv.apply(window, arguments); };
        var odp = function (k, m) { return function () { return Promise.resolve(new Response(JSON.stringify({ code: k, error_code: 'x', msg: m }), { status: k, headers: { 'Content-Type': 'application/json' } })); }; };
        var kod = async function () { document.getElementById('auth-code').value = '123456'; await verifyLoginCode(); return txt('st-auth'); };
        openAuthModal(); document.getElementById('auth-email').value = 'test@example.com'; await sendLoginCode();
        co = function () { return Promise.reject(new TypeError('Failed to fetch')); }; o.bezSite = (await kod()) === t('auth_offline'); await sendLoginCode(); o.emailBezSite = txt('st-auth') === t('auth_offline');
        co = odp(503, 'x'); o.vypadek = (await kod()) === t('auth_offline'); co = odp(429, 'Request rate limit reached'); o.moc = (await kod()) === t('auth_rate');
        co = odp(403, 'Token has expired or is invalid'); o.spatny = (await kod()) === t('auth_code_bad'); co = null; closeAuthModal(); return o;`);
      ok('(E) kód: výpadek, moc pokusů a špatný kód mají každý svou větu', e.bezSite && e.emailBezSite && e.vypadek && e.moc && e.spatny, e);
      const d = await beh(s, `setLang('is'); setGender('kvk'); ${PRIHLAS} return { rod: userGender, ulozeno: localStorage.getItem('runar_gender') };`);
      for (let i = 0; i < 80 && b.d.address_gender !== 'kvk'; i++) await sleep(100);   // zápis do databáze doběhne až po přihlášení
      ok('(D) oslovení zvolené před přihlášením zůstane novému účtu', d.rod === 'kvk' && d.ulozeno === 'kvk' && b.d.address_gender === 'kvk', { d, db: b.d.address_gender });
    }),
  ], [
    pust.bind(null, '(F) (S)', async () => {
      const b = db({ norse_name: 'Sigrún', dob_day: 5, dob_month: 5, life_rune_text: 'LR', life_rune_lang: 'en', life_rune_number: 14, name_lore_text: 'What the name carries.', name_lore_for: 'Sigrún', name_lore_count: 2 });
      const s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.ev(POMOC);
      const f = await beh(s, `showAppTab('liferune'); await cekej(300); return { text: vid('name-lore-text') && txt('name-lore-text'), tlacitko: vid('name-lore-btn') };`);
      ok('(F) hotový rozbor jména je po otevření vidět bez klepnutí', f.text === 'What the name carries.' && !f.tlacitko, f);
      await s.c('Emulation.setDeviceMetricsOverride', { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
      const p = await beh(s, `var o = {}, sirka = function () { return document.documentElement.scrollWidth; }; norseName = 'Aðalsteinnsigurbjörnþorvaldurhallgrímurx'; _renderNameLore(); await cekej(200); o.jmeno = sirka();
        showAppTab('reading'); var r = document.getElementById('redeem-section') || document.querySelector('.redeem-section'); if (r) { r.style.display = 'block'; r.removeAttribute('hidden'); } await cekej(200); o.kod = sirka(); o.poleKodu = !!r && r.getClientRects().length > 0;
        var q = document.createElement('div'); q.className = 'ask-question'; q.textContent = 'https://example.com/' + 'a'.repeat(160); document.getElementById('apane-reading').appendChild(q); await cekej(100); o.otazka = sirka();
        o.napovedy = []; for (var j of ['en', 'is']) { setLang(j); for (var k of ['area', 'seek', 'intention', 'qpriv']) { toggleFormHint(k); await cekej(40); var h = document.querySelector('.hint-tgl[data-hint="' + k + '"]'), v = h.querySelector('.hint-veta');
          if (h.getClientRects().length) o.napovedy.push(!!v && v.getBoundingClientRect().right <= 320.5); toggleFormHint(k); await cekej(20); } } return o;`);
      ok('(S) na 320 px nic nepřeteče: dlouhé jméno, pole na kód karty, dlouhý odkaz v otázce', p.jmeno === 320 && p.kod === 320 && p.poleKodu && p.otazka === 320, p);
      ok('(S) na 320 px se vejde i věta na místě „?“ u popisků formuláře, EN i IS', p.napovedy.length >= 6 && p.napovedy.every(Boolean), p.napovedy);
    }),
    pust.bind(null, '(X)', async () => {
      const b = db({ name: 'Bjorn' }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.az('currentUser && profileLoaded && priznakyNacteny', 10000); await s.ev(POMOC);
      b.spadni = true;
      const x = await beh(s, `var ote = function () { return document.getElementById('name-overlay').classList.contains('open'); }; openNamesEdit(); await cekej(200); document.getElementById('name-prompt-input').value = 'Sigga'; toasty.length = 0; await saveName(); return { okno: ote(), pole: document.getElementById('name-prompt-input').value, rekl: toasty.indexOf(t('err_save_failed')) > -1, jmeno: profileName, lze: !document.getElementById('name-card-btn').disabled };`);
      b.spadni = false;
      const x2 = await beh(s, `await saveName(); return { okno: document.getElementById('name-overlay').classList.contains('open'), jmeno: profileName, stitek: txt('auth-user-label') };`);
      ok('(X) neuložené jméno: řekne to, okno i zadání zůstane a druhý pokus ho uloží', x.okno && x.pole === 'Sigga' && x.rekl && x.jmeno === 'Bjorn' && x.lze && !x2.okno && x2.jmeno === 'Sigga' && x2.stitek === 'Sigga' && b.d.name === 'Sigga', { x, x2, db: b.d.name });
    }),
    pust.bind(null, '(Y)', async () => {
      const b = db({ lang: 'is' }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }), y = [];
      await s.ev(`localStorage.removeItem('runar_lang'); 1`); b.d.lang = 'is'; await znovu(s);   // islandsky od začátku, jazyk nikdy nepřepnutý
      const v = await beh(s, `var d = document.createElement('div'); d.innerHTML = t('auth_consent_txt'); return { lang: lang, volba: localStorage.getItem('runar_lang'), odkazy: [document.getElementById('sp-guide-link').href, document.getElementById('sp-privacy-link').href, d.querySelector('a').href] };`);
      for (const u of v.odkazy) { await s.ev(`window.__stara = 1; location.href = ${JSON.stringify(u)}; 1`); await s.az(`!window.__stara && document.readyState === 'complete'`, 8000); y.push(await s.ev(`document.documentElement.lang + ' ' + (document.getElementById('back-btn') || {}).textContent`)); }
      ok('(Y) nápověda i zásady se otevřou v jazyce appky, i když ho člověk nikdy nepřepnul', v.lang === 'is' && !v.volba && y.length === 3 && y.every((x) => /^is /.test(x) && !/BACK/.test(x)), { v, y });
    }),
    pust.bind(null, '(W)', async () => {
      const b = db({ is_tester: true }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.az('currentUser && profileLoaded && priznakyNacteny && !_rodHleda', 10000); await s.ev(POMOC);
      const w = await beh(s, `var o = {}, tema = function (id) { return document.querySelector('#' + id + ' .runa-tema').textContent; }, r = RUNES[0], motta = function () { return ['motto_image', 'motto_mirror', 'motto_paths'].map(function (k) { return t(k); }); };
        window.callProxy = function () { return new Promise(function (ok) { window.__pust = ok; }); };
        setLang('en'); greetingShown = false; showTopbarGreeting(); showAppTab('runeday'); _rodCti(r); await cekej(150); var en = tema('rod-state'); o.ceka = _rodStav === 'ceka';
        var veta = function () { return document.querySelector('#rod-state .reading-loading-motto').textContent; }, v0 = veta(); o.stejna = true; for (var i = 0; i < 12; i++) { updateUIText(); if (veta() !== v0) o.stejna = false; }
        setLang('is'); await cekej(50); o.nadpis = document.querySelector('#rod-state .whispers-loading-label').textContent === t('reading_loading'); o.motto = motta().indexOf(document.querySelector('#rod-state .reading-loading-motto').textContent) > -1;
        var d = document.createElement('div'); d.innerHTML = runaTemaHtml(r); o.runa = tema('rod-state') === d.textContent && tema('rod-state') !== en; o.pozdrav = [t('greet_hello'), t('greet_again')].indexOf(document.getElementById('topbar-greeting').textContent) > -1;
        window.__pust({ text: 'Text of the day.', rune: r.n }); for (var i = 0; i < 60 && _rodStav === 'ceka'; i++) await cekej(50); await cekej(50); o.text = _rodStav === 'text'; window.__pust({ error: 'x' }); await cekej(50);
        setLang('en'); await cekej(50); o.runaText = tema('rod-result') === en; return o;`);
      ok('(W) jazyk přepnutý během čekání na runu dne: čekání, jméno runy i pozdrav se přepnou hned, bez odpovědi serveru', w.ceka && w.stejna && w.nadpis && w.motto && w.runa && w.pozdrav && w.text && w.runaText, w);
    }),
    pust.bind(null, '(U)', async () => {
      const b = db({ dob_day: 5, dob_month: 5 }), s = await situace({ ulozena: 3600, odpoved: b.odpoved }); await s.ev(POMOC);
      const KROK = `var odkaz = function () { return Array.prototype.find.call(document.querySelectorAll('.lr-datum'), function (e) { return e.getClientRects().length > 0; }); };
        var stav = function () { return { runa: txt('tree-tema-teaser').toUpperCase(), formular: vid('tree-no-dob'), nabidka: vid('tree-rs-reveal-btn'), odkaz: !!odkaz() }; }, jm = function (d, m) { return rnSplit(calcLifeRune(d, m)).name.toUpperCase(); };`;
      const t1 = await beh(s, KROK + `var o = {}; showAppTab('liferune'); await cekej(300); o.pred = stav(); o.popis = odkaz() && odkaz().textContent === t('lr_datum_btn'); o.stara = jm(5, 5); o.nova = jm(20, 9);
        odkaz().click(); await cekej(100); o.po = stav(); o.pole = document.getElementById('tree-dob-d').value + '/' + document.getElementById('tree-dob-m').value; return o;`);
      b.spadni = true;
      const t2 = await beh(s, KROK + `document.getElementById('tree-dob-d').value = '20'; document.getElementById('tree-dob-m').value = '9'; toasty.length = 0; await setTreeDOB(); return { stav: stav(), rekl: toasty.indexOf(t('err_save_failed')) >= 0, plati: readerUser.d + '/' + readerUser.m, pole: document.getElementById('tree-dob-d').value };`);
      b.spadni = false; const vDb = b.d.dob_day;
      const t3 = await beh(s, KROK + `await setTreeDOB(); await cekej(100); return stav();`);
      const vDb2 = b.d.dob_day + '/' + b.d.dob_month; let poslano = '';
      b.proxy = (x) => { poslano = b.d.dob_day + '/' + b.d.dob_month; b.d.life_rune_text = 'Text of the rune.'; b.d.life_rune_lang = 'en'; b.d.life_rune_number = 1; return { telo: { text: 'Text of the rune.' } }; };
      const t4 = await beh(s, KROK + `document.getElementById('tree-rs-reveal-btn').click(); await cekejNa(function () { return vid('tree-reading-text'); }, 4000); zmenDatum(); await cekej(100); return { stav: stav(), text: vid('tree-reading-text') };`);
      ok('(U) datum jde opravit do vzniku textu, neuložená změna nechá staré a po textu už odkaz není',
        !t1.EXC && t1.pred.nabidka && t1.popis && t1.stara !== t1.nova && t1.pred.runa.indexOf(t1.stara) >= 0 && t1.po.formular && !t1.po.nabidka && t1.pole === '5/5'
        && t2.stav.formular && t2.rekl && t2.plati === '5/5' && t2.pole === '20' && vDb === 5
        && !t3.formular && t3.nabidka && t3.runa.indexOf(t1.nova) >= 0 && vDb2 === '20/9' && poslano === '20/9'
        && t4.text && !t4.stav.formular && !t4.stav.odkaz, { t1, t2, vDb, t3, vDb2, poslano, t4 });
    }),
    pust.bind(null, '(V)', async () => {
      const zkus = async (skript, ulozena) => {
        const s = await situace({ ulozena, profil: { lang: 'en' } }); await s.c('Page.addScriptToEvaluateOnNewDocument', { source: skript });
        await s.ev('window.__stara = 1; location.reload(); 1'); const start = await s.az(`!window.__stara && startHotov && !document.documentElement.classList.contains('uvod')`, 10000);
        return Object.assign({ start: !!start }, await s.ev(`(async () => { var o = {}; try { setLang('is'); o.is = lang; setLang('en'); o.en = lang; setGender('kvk'); o.rod = userGender; showAppTab('collection'); o.zalozka = activeAppTab; } catch (e) { o.chyba = e.message; } return o; })()`));
      };
      const zakaz = `['localStorage', 'sessionStorage'].forEach(function (j) { Object.defineProperty(window, j, { configurable: true, get: function () { throw new DOMException('denied', 'SecurityError'); } }); });`;
      const plno = `Storage.prototype.setItem = function () { throw new DOMException('full', 'QuotaExceededError'); };`;
      const a = await zkus(zakaz, 0), c = await zkus(plno, 3600), dobre = (o) => o.start && o.is === 'is' && o.en === 'en' && o.rod === 'kvk' && o.zalozka === 'collection' && !o.chyba;
      ok('(V) bez povoleného ukládání i s plným úložištěm appka nastartuje a jazyk i oslovení jdou přepnout', dobre(a) && dobre(c), { a, c });
    }),
    pust.bind(null, '(I) (J)', async () => {
      const nahr = ['Fehu', 'Uruz', 'Thurisaz'].map((r) => ({ rune_name: r, lang: 'en', version: 1, text: 'Text of ' + r, audio_url: '/audio/ritual_en.mp3?r=' + r, ready: true }));
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u) => /runar_static_audio/.test(u) ? { telo: nahr } : null }); await s.ev(POMOC);
      const g = async (e) => { const r = await s.c('Runtime.evaluate', { expression: '(async () => {' + e + '})()', awaitPromise: true, returnByValue: true, userGesture: true }); return r.exceptionDetails ? { EXC: (r.exceptionDetails.exception || {}).description } : r.result && r.result.value; };
      const i = await g(`window.__a = []; var p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (__a.indexOf(this) < 0) __a.push(this); return p.call(this); };
        showAppTab('collection'); await cekejNa(function () { return _collNacteno; }, 4000); openCollDetail(RUNES[0]); await cekej(800); document.getElementById('coll-misto').click(); await cekej(500); document.getElementById('nav-back').click(); await cekej(1200);
        if (_SVICKY.coll) svickaPrepni('coll'); await cekej(800);   // totéž co ▶ na zamčené obrazovce: opuštěný hlas nesmí jít pustit (samotné ticho hlídá i prohlížeč, 2026-12-31)
        var poZpet = __a.filter(function (a) { return !a.paused; }).length; openCollDetail(RUNES[1]); await cekej(800); document.getElementById('coll-misto').click(); var hraje = await cekejNa(function () { return __a.some(function (a) { return !a.paused; }); }, 5000);
        return { poZpet: poZpet, hraje: hraje, naraz: __a.filter(function (a) { return !a.paused; }).length };`);
      ok('(I) hlas v Kolekci: ‹ BACK rozehrávající se hlas zruší, ze zamčené obrazovky už nejde pustit a další runa mluví sama', i.poZpet === 0 && i.hraje && i.naraz === 1, i);
      if (process.env.RUNAR_BEZ_ZVUKU) throw new Error('NEUMÍ zvuk, stroj nemá zvukovou kartu');
      await g(`__a.forEach(function (a) { a.pause(); }); closeCollDetail(); await cekej(300); openCollDetail(RUNES[2]); await cekej(800);`);
      await s.c('Network.enable'); await s.c('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
      const j1 = await g(`toasty.length = 0; __a.length = 0; document.getElementById('coll-misto').click(); await cekejNa(function () { return toasty.length; }, 6000); return toasty.slice();`);
      await s.c('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
      const j2 = await g(`await cekej(300); document.getElementById('coll-misto').click(); return await cekejNa(function () { var a = document.getElementById('coll-a'); return a && !a.paused && a.currentTime > 0; }, 6000);`);
      ok('(J) hlas bez signálu to řekne a po návratu signálu na první klepnutí hraje', j1.length === 1 && j2 === true, { j1, j2 });
      // Safari a Firefox nechají přehrávač po chybě „hrát“ (2027-01-02); Chrome ne, proto se tu chyba hrajícímu zvuku podstrčí.
      const j3 = await g(`var a = document.getElementById('coll-a'); toasty.length = 0; Object.defineProperty(a, 'error', { configurable: true, get: function () { return { code: 2 }; } }); a.dispatchEvent(new Event('error')); await cekej(200); var o = { ticho: a.paused, stav: _SVICKY.coll._stav().stav, rekl: toasty.length }; delete a.error; return o;`);
      ok('(J) nahrávka, která se přeruší, se netváří, že hraje', j3.ticho === true && j3.stav !== 'jede' && j3.rekl === 1, j3);
    }),
    pust.bind(null, '(Ď)', async () => {
      const D = Array.from({ length: 400 }, (_, i) => ({ id: 'r' + i, rune_name: ['Fehu', 'Isa', 'Kenaz'][i % 3], rune_glyph: 'x', lang: 'en', short_text: 'The ice holds still. '.repeat(i % 7 + 1).replace(/\. (?=T)/g, ', '), area: 'work', note: null, note_later: null, drawn_at: new Date(Date.now() - i * 864e5).toISOString() }));
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u, m, telo) => { if (!/\/readings\?/.test(u)) return null; const id = (/[?&]id=eq\.(\w+)/.exec(u) || [])[1], r = D.find((x) => x.id === id);
        if (m === 'PATCH' && r) { Object.assign(r, JSON.parse(telo)); return { telo: [{ id }] }; } return { telo: r ? [r] : D }; } }); await s.ev(POMOC);
      const d = await beh(s, `var o = {}, rad = function (k) { return document.querySelector('#journal-list [data-k="' + k + '"]'); }, top = function () { return rad('cr200').getBoundingClientRect().top; }; showAppTab('journal'); await cekejNa(function () { return rad('cr399'); }, 6000); await cekej(200);
        o.umi = CSS.supports('content-visibility', 'auto') && !!rad('cr0').checkVisibility; o.videt = o.umi && rad('cr1').firstElementChild.checkVisibility({ contentVisibilityAuto: true }); o.daleko = o.umi && rad('cr300').firstElementChild.checkVisibility({ contentVisibilityAuto: true });
        rad('cr200').scrollIntoView({ block: 'center' }); await cekej(300); var pred = top(); otevriZaznam('cr200'); await cekej(300); zavriZaznam(); await cekej(300); o.zpet = Math.round(top() - pred);
        pred = top(); otevriZaznam('cr200'); await cekej(200); var n = document.getElementById('jn-cr200'); n.value = 'A long note of my own. '.repeat(8); n.dispatchEvent(new Event('input', { bubbles: true })); await denikUloz('cr200'); o.ulozeno = (_journalCache[200].note || '').length > 50; await cekej(200); zavriZaznam(); await cekej(400); o.poPoznamce = Math.round(top() - pred); return o;`);
      ok('(Ď) velký deník: řádky mimo obrazovku se nerozměřují, návrat ze záznamu na týž řádek i po uložené poznámce', (!d.umi || (d.videt && !d.daleko)) && Math.abs(d.zpet) <= 2 && d.ulozeno && Math.abs(d.poPoznamce) <= 2, d);
    }),
    // Uložení poznámky, zatímco běží načtení puštěné před ním (na GitHubu 2027-01-02 vypadla poznámka z obrazovky, v databázi byla).
    pust.bind(null, '(Ě)', async () => {
      const R = [{ id: 'r0', rune_name: 'Fehu', rune_glyph: 'x', lang: 'en', short_text: 'The ice holds still.', area: 'work', note: null, note_later: null, drawn_at: new Date(Date.now() - 864e5).toISOString() }], DNY = [{ den: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), rune: 'Isa', text: 'A day.', lang: 'en', note: null, note_later: null, created_at: new Date(Date.now() - 2 * 864e5).toISOString() }];
      let po = 0; const s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u, m, telo) => { const T = /\/readings\?/.test(u) ? R : /\/rune_day\?/.test(u) ? DNY : null; if (!T) return null;
        if (m === 'PATCH') { Object.assign(T[0], JSON.parse(telo)); return { telo: [{ id: 'r0', den: DNY[0].den }] }; } const jeden = /[?&](id|den)=eq\./.test(u); return { telo: JSON.parse(JSON.stringify(/maybe|den=eq/.test(u) && !jeden ? [] : T)), po: jeden ? 0 : po }; } }); await s.ev(POMOC);
      await beh(s, `showAppTab('journal'); await cekejNa(function () { return document.querySelectorAll('#journal-list .j-row').length === 2 && !_jBezi; }, 8000); return 1;`);
      const v = {};
      for (const [jm, k] of [['cteni', 'cr0'], ['den', 'd' + DNY[0].den]]) { po = 1200;
        v[jm] = await beh(s, `var k = '${k}', o = {}, zaz = function () { return _jZaznamy().find(function (z) { return z.k === k; }).e.note; }; otevriZaznam(k); var n = document.getElementById('jn-' + k); n.value = 'My own words.'; n.dispatchEvent(new Event('input', { bubbles: true }));
          loadJournal(); await cekej(100); o.bezi = !!_jBezi; await denikUloz(k); o.hned = zaz(); o.pak = o.hned; for (var i = 0; i < 90; i++) { await cekej(18); if (zaz() !== o.hned) o.pak = 'zmizela'; } await cekejNa(function () { return !_jBezi; }, 5000); o.nakonec = zaz(); o.pole = document.getElementById('jn-' + k).value; zavriZaznam(); return o;`); po = 0; }
      ok('(Ě) poznámka uložená během načítání deníku z obrazovky nezmizí, u čtení i u runy dne', ['cteni', 'den'].every((j) => v[j].bezi && [v[j].hned, v[j].pak, v[j].nakonec, v[j].pole].every((x) => x === 'My own words.')), v);
    }),
    pust.bind(null, '(K) (N)', async () => {
      const hlaseni = [], s = await situace({ ulozena: 3600, profil: { is_tester: true }, odpoved: (u, m, telo) => { if (/bug_reports/.test(u) && m === 'POST') { hlaseni.push(telo); return /refused text/.test(telo) ? { kod: 400, telo: { code: '23514', message: 'check' } } : { kod: 201, telo: [] }; } return null; } }); await s.ev(POMOC);
      // Na výsledek se čeká, ne 400 ms: na vytíženém stroji GitHubu dorazil krok zpět později a zkouška spadla bez vady appky (2027-01-02).
      const zpet = (zavreno) => `history.back(); await cekejNa(function () { return ${zavreno}; }, 3000);`, klid = `await cekejNa(function () { return !_hist.uklid; }, 1500); await cekej(80);`;
      const k = await beh(s, `var o = {}; openLine(); await cekej(200); ${zpet("!document.getElementById('line-modal').classList.contains('open')")} o.okno = !document.getElementById('line-modal').classList.contains('open') && typeof showAppTab === 'function'; ${klid}
        document.getElementById('side-panel').classList.add('open'); await cekej(200); ${zpet("!document.querySelector('.side-panel.open')")} o.panel = !document.querySelector('.side-panel.open'); ${klid}
        openLine(); await cekej(150); closeLine(); await cekej(100); ${klid} o.krok = _hist.krok; o.obrazovka = activeAppTab; return o;`);
      ok('(K) zpět telefonu zavře okno i menu na hlavní obrazovce a po zavření nezbude krok navíc', k.okno && k.panel && k.krok === false && k.obrazovka === 'runar', k);
      const n = await beh(s, `var o = {}, ov = document.getElementById('br-ov'); document.getElementById('br-btn').click(); document.getElementById('br-msg').value = 'a long report'; ov.click(); await cekej(300);
        document.getElementById('br-btn').click(); o.drzi = document.getElementById('br-msg').value; await cekej(200); ${zpet("!ov.classList.contains('on')")} o.zpet = !ov.classList.contains('on'); ${klid}
        document.getElementById('br-btn').click(); document.querySelectorAll('.br-type')[0].click(); var tl = document.getElementById('br-send'); tl.click(); await cekej(500); tl.click(); await cekejNa(function () { return !ov.classList.contains('on'); }, 9000); await cekej(300);
        document.getElementById('br-btn').click(); o.poOdeslani = document.getElementById('br-msg').value; o.lze = !tl.disabled; return o;`);
      ok('(N) hlášení: text přežije zavření, zpět telefonu panel zavře, druhé klepnutí nic nepošle', n.drzi === 'a long report' && n.zpet && hlaseni.length === 1 && n.poOdeslani === '' && n.lze, { n, poslano: hlaseni.length });
      // 2027-01-01: odmítnuté hlášení se nesmí tvářit jako uložené a zkoušet se při každém startu; klávesnice (klik bez pointerdown) zachytí text, který je na obrazovce teď
      const o = await beh(s, `var o = {}, b = document.getElementById('br-btn'); document.getElementById('br-ov').classList.remove('on'); showAppTab('collection'); await cekej(300);
        b.dispatchEvent(new PointerEvent('pointerdown')); b.click(); var stary = document.getElementById('br-flag').textContent; document.getElementById('br-ov').click(); await cekej(200);
        showAppTab('journal'); await cekej(300); b.click(); o.klavesnice = !!stary && document.getElementById('br-flag').textContent !== stary;
        document.querySelectorAll('.br-type')[0].click(); document.getElementById('br-msg').value = 'refused text'; document.getElementById('br-send').click(); await cekejNa(function () { return document.getElementById('br-status').textContent === t('err_save_failed'); }, 9000); await cekej(100);
        o.text = document.getElementById('br-msg').value; o.otevrene = document.getElementById('br-ov').classList.contains('on'); o.fronta = JSON.parse(localStorage.getItem('bug_queue') || '[]').length;
        o.vzkaz = document.getElementById('br-status').textContent === t('err_save_failed'); o.lze = !document.getElementById('br-send').disabled; return o;`);
      ok('(N) hlášení odmítnuté databází: text zůstane v okně, appka to řekne a nezkouší ho donekonečna; klávesnice zachytí dnešní obrazovku', o.klavesnice && o.text === 'refused text' && o.otevrene && o.fronta === 0 && o.vzkaz && o.lze, o);
    }),
    pust.bind(null, '(L) (M)', async () => {
      const cteni = { id: 'r0', rune_name: 'Fehu', rune_glyph: 'ᚠ', lang: 'en', short_text: 'The kettle whistles.', deep_text: '', area: 'Career & Creativity', drawn_at: '2026-12-20T10:00:00Z', note: null, note_later: null }, zapisy = [];
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u, m, telo) => { if (!/rest.v1.readings/.test(u)) return null; if (m === 'PATCH') { zapisy.push(JSON.parse(telo)); return { telo: [{ id: 'r0' }] }; } return { telo: [cteni] }; } }); await s.ev(POMOC);
      const pis = `var pis = function (id, x) { var e = document.getElementById(id); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); };`;
      const m = await beh(s, pis + `showAppTab('journal'); await cekejNa(function () { return document.querySelector('#journal-list .j-row'); }, 5000); otevriZaznam('cr0'); await cekej(200); pis('jl-cr0', 'looking back'); await denikUloz('cr0'); pis('jn-cr0', 'half a thou'); return { roz: JSON.stringify(_jRozepsane) };`);
      await znovu(s);
      const m2 = await beh(s, `showAppTab('journal'); await cekejNa(function () { return document.querySelector('#journal-list .j-row'); }, 5000); otevriZaznam('cr0'); await cekej(200); return document.getElementById('jn-cr0').value;`);
      ok('(M) uloží se jen změněné pole a rozepsaná poznámka přežije nové načtení stránky', JSON.stringify(zapisy) === '[{"note_later":"looking back"}]' && m2 === 'half a thou', { zapisy, m, m2 });
      const l = await beh(s, `SB_STROP_MS = 500; toasty.length = 0; var puv = window.fetch; window.fetch = function (u, o) { return /rest.v1/.test(String((u && u.url) || u)) ? new Promise(function (ok, ne) { if (o && o.signal) o.signal.addEventListener('abort', function () { ne(new DOMException('aborted', 'AbortError')); }); }) : puv.apply(window, arguments); };
        denikUloz('cr0'); await cekej(100); var tl = document.querySelector('#journal-open .btn-voice[data-k]'), vypnute = tl.disabled; await cekejNa(function () { return toasty.length; }, 3000); window.fetch = puv; return { vypnute: vypnute, rekl: toasty.slice(), pole: document.getElementById('jn-cr0').value, lze: !tl.disabled };`);
      ok('(L) zaseknutá databáze: SAVE řekne, že se nepovedlo, a text zůstane', l.vypnute && l.rekl.length === 1 && l.pole === 'half a thou' && l.lze, l);
    }),
  ], [
    pust.bind(null, '(O)', async () => {
      let radky = []; const zapsal = [];
      const s = await situace({ ulozena: 3600, odpoved: (u, m, telo) => { if (!/push_subscriptions/.test(u)) return null;
        if (m === 'POST') { radky = [].concat(JSON.parse(telo)); zapsal.push(radky[0].user_id.slice(-3)); return { kod: 201, telo: [] }; } if (m === 'DELETE') { radky = []; return { telo: [] }; } return { telo: radky }; } }); await s.ev(POMOC);
      const o = await beh(s, `var sub = function () { return { endpoint: 'https://fcm.googleapis.com/fcm/send/x', toJSON: function () { return { endpoint: this.endpoint, keys: { p256dh: 'a', auth: 'b' } }; }, unsubscribe: async function () { window.__sub = null; return true; } }; };
        window.__sub = sub(); window.__novy = 0; Object.defineProperty(Notification, 'permission', { configurable: true, get: function () { return 'granted'; } }); Notification.requestPermission = async function () { return 'granted'; };
        Object.defineProperty(navigator, 'serviceWorker', { configurable: true, value: { ready: Promise.resolve({ pushManager: { getSubscription: async function () { return window.__sub; }, subscribe: async function () { window.__novy++; return window.__sub = sub(); } } }) } });
        var o = {}, A = currentUser; await rodPushZapni(); o.zapnul = _rodPush.stav; window.__sub = null; window.__novy = 0; await _rodPushNacti(); o.obnoveno = _rodPush.stav + window.__novy;
        await _rodPushOdhlas(); currentUser = Object.assign({}, A, { id: '00000000-0000-4000-8000-000000000999', email: 'b@example.com' }); isTester = true; window.__sub = window.__sub || sub(); await _rodPushNacti(); o.druhy = _rodPush.stav; o.odber = !!window.__sub;
        currentUser = A; window.__novy = 0; await _rodPushNacti(); o.zpatky = _rodPush.stav; await rodPushVypni(); window.__novy = 0; await _rodPushNacti(); o.vypnul = _rodPush.stav + window.__novy; return o;`);
      ok('(O) upozornění: zaniklý odběr se obnoví, druhý účet je nezdědí, vypnuté zůstane vypnuté', o.zapnul === 'on' && o.obnoveno === 'on1' && o.druhy === 'off' && !o.odber && o.zpatky === 'on' && o.vypnul === 'off0' && zapsal.indexOf('999') < 0, { o, zapsal });
    }),
    pust.bind(null, '(P)', async () => {
      // stránka: odpoví na zprávu ze sw.js, nic nenačte znovu
      const s = await situace({ ulozena: 3600, odpoved: (u, m) => /rest.v1.rune_day/.test(u) && m === 'GET' ? { telo: [] } : null }); await s.ev(POMOC);
      const p = await beh(s, `window.__tyz = 1; denikPis('x1', 'note', 'half a sentence'); var k = new MessageChannel(), odp = null; k.port1.onmessage = function () { odp = true; };
        navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: 'runar-runa-dne', ports: [k.port2] })); await cekejNa(function () { return _rodStav === 'tah'; }, 4000); return { odp: odp, stav: _rodStav, obrazovka: activeAppTab, roz: JSON.stringify(_jRozepsane), tyz: window.__tyz };`);
      ok('(P) ťuknuté upozornění otevře v běžící appce tah runy dne a rozepsané zůstane', p.odp && p.stav === 'tah' && p.obrazovka === 'runeday' && /half a sentence/.test(p.roz) && p.tyz === 1, p);
      // service worker: načte adresu znovu, jen když okno neodpoví
      const klepni = async (odpovi) => { const co = [], posl = {}; const okno = { url: 'https://x.test/runar-reader.html', postMessage: (d, porty) => { co.push(d); if (odpovi) porty[0].postMessage(1); }, navigate: async () => { co.push('navigate'); return okno; }, focus: async () => { co.push('focus'); } };
        const sandbox = { URL, Promise, MessageChannel, setTimeout, clearTimeout, console, caches: {}, fetch: () => {}, self: { registration: { scope: 'https://x.test/' }, location: { hostname: 'x.test' }, addEventListener: (n, f) => { posl[n] = f; }, clients: { matchAll: async () => [okno], openWindow: async () => { co.push('open'); } }, skipWaiting() {} } };
        vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'v2', 'sw.js'), 'utf8'), sandbox); let hotovo; posl.notificationclick({ notification: { close() {}, data: { url: 'https://x.test/runar-reader.html?rod=1' } }, waitUntil: (w) => { hotovo = w; } }); await hotovo; return co.join(' '); };
      const a = await klepni(true), b = await klepni(false);
      ok('(P) service worker běžící okno jen přenese dopředu, stránku načte jen bez odpovědi', a === 'runar-runa-dne focus' && b === 'runar-runa-dne navigate focus', { a, b });
    }),
    pust.bind(null, '(Q)', async () => {
      let radek = null, ztrat = true;
      const s = await situace({ ulozena: 3600, odpoved: (u, m) => { if (/rest.v1.rune_day/.test(u) && m === 'GET') return { telo: radek ? [radek] : [] };
        if (/claude-proxy/.test(u) && m === 'POST') { radek = radek || { rune: 'Fehu', text: 'Text of the day.', lang: 'en' }; if (ztrat) { ztrat = false; return { kod: 502, telo: 'x' }; } return { telo: { text: radek.text, rune: radek.rune, stored: true } }; } return null; } }); await s.ev(POMOC);
      const q = await beh(s, `await cekej(300); rodOtevri(); await cekejNa(function () { return _rodStav === 'tah'; }, 4000); document.querySelectorAll('#rod-grid .rb')[0].click(); await cekejNa(function () { return _rodStav === 'uvod'; }, 9000); var po = _rodStav;
        rodOtevri(); await cekejNa(function () { return _rodStav === 'text'; }, 9000); await cekej(200); return { po: po, stav: _rodStav, runa: _rodText.runa && _rodText.runa.n };`);
      ok('(Q) runa dne: po ztracené odpovědi se ukáže runa, která padla, ne nový tah', q.po === 'uvod' && q.stav === 'text' && q.runa === 'Fehu', q);
    }),
    pust.bind(null, '(R)', async () => {
      const zadosti = [], s = await situace({ ulozena: 3600, profil: { lang: 'en' }, odpoved: (u, m, telo) => { if (/rest.v1.rune_day/.test(u) && m === 'GET') return { telo: [{ rune: 'Fehu', text: 'English text.', lang: 'en' }] };
        if (/claude-proxy/.test(u) && m === 'POST') { zadosti.push(1); return { telo: { text: 'Islenskur texti.', rune: 'Fehu' } }; } return null; } });
      await s.c('Page.addScriptToEvaluateOnNewDocument', { source: `if (!window.__f) { window.__f = window.fetch; window.fetch = function (u, o) { var a = arguments; return /user_profiles/.test(String((u && u.url) || u)) ? new Promise(function (r) { setTimeout(r, 500); }).then(function () { return window.__f.apply(window, a); }) : window.__f.apply(window, a); }; }` });
      await s.ev(`localStorage.removeItem('runar_lang'); 1`); await znovu(s);
      const r = await beh(s, `await cekej(700); return { lang: lang, text: _rodText.text, ui: _rodText.ui };`);
      ok('(R) runa dne anglického účtu se na novém zařízení nepřepíše do islandštiny', r.lang === 'en' && /English text/.test(r.text) && r.ui === 'en' && zadosti.length === 0, { r, zadosti: zadosti.length });
    }),
    pust.bind(null, '(T)', async () => {   // zavření panelu udělá krok zpět v historii a ten rozjeté načtení zruší (nactiZnovu v runar-pohyb.js)
      const s = await situace({ ulozena: 3600 }), videl = [];
      for (const poradi of ['klik(); window._reportZavri();', 'window._reportZavri(); klik();']) {
        await s.az('startHotov && currentUser', 10000); await s.ev(POMOC);
        await beh(s, `document.getElementById('br-btn').click(); await cekej(200); window.__stara = _hist.krok; _swNabidniObnovu(); var klik = function () { document.getElementById('sw-update').click(); }; setTimeout(function () { ${poradi} }, 30);`);
        await sleep(1500); videl.push(await s.ev(`typeof window.__stara === 'undefined'`));
      }
      ok('(T) výzva „nová verze“ appku obnoví, i když se právě zavírá panel', videl.join() === 'true,true', { videl });
    }),
    // Pomalá síť (2027-01-02): odpověď se drží, dokud ji zkouška nepustí, a člověk mezitím píše, zavírá a ťuká dál.
    pust.bind(null, '(Ú)', async () => {
      const b = db({ is_tester: true, tester_consent_at: '2026-01-01T00:00:00Z', question_consent_at: null, norse_name: 'Sigrún' }), hlaseni = [];
      const s = await situace({ ulozena: 3600, odpoved: (u, m, telo) => /send-line/.test(u) ? { telo: { ok: true } } : /bug_reports/.test(u) && m === 'POST' ? (hlaseni.push(JSON.parse(telo).message), { kod: 201, telo: [] }) : b.odpoved(u, m, telo) });
      await s.ev(POMOC);
      await s.ev(`(function () { var f = window.fetch; window.drzi = null; window.cekaji = []; window.fetch = function (u) { var a = arguments, z = String((u && u.url) || u); if (!drzi || !drzi.test(z)) return f.apply(window, a);
        return new Promise(function (ok, ne) { cekaji.push(function (spadni) { spadni ? ne(new TypeError('Failed to fetch')) : f.apply(window, a).then(ok, ne); }); }); };
        window.drz = function (re) { drzi = re; cekaji.length = 0; }; window.drzeno = function (n) { return cekejNa(function () { return cekaji.length >= (n || 1); }, 9000); }; window.pole = function (i) { return document.getElementById(i); }; })(); 1`);
      const l = await beh(s, `var o = {}; openLine(); pole('line-text').value = 'first'; drz(/send-line/); var p = sendLine(); await drzeno(); pole('line-text').value = 'first and more'; drzi = null; cekaji[0](); await p; await cekej(100);
        o.text = pole('line-text').value; o.okno = pole('line-modal').classList.contains('open'); o.rekl = toasty.indexOf(t('line_sent')) >= 0; toasty.length = 0;
        pole('line-text').value = 'first and more'; drz(/send-line/); p = sendLine(); await drzeno(); closeLine(); drzi = null; cekaji[0](true); await p; o.nezdar = toasty.indexOf(t('line_err')) >= 0; o.zustal = pole('line-text').value; await cekej(700); return o;`);
      ok('(Ú) zpráva Rúnarovi: co člověk připsal při odesílání, zůstane, a nezdar se dozví i se zavřeným oknem', l.text === 'first and more' && l.okno && l.rekl && l.nezdar && l.zustal === 'first and more', l);
      const h = await beh(s, `var o = {}, typ = function () { document.querySelectorAll('.br-type')[0].click(); }; pole('br-btn').click(); typ(); pole('br-msg').value = 'one'; drz(/bug_reports/); pole('br-send').click(); await drzeno(); pole('br-ov').click(); await cekej(700);
        pole('br-btn').click(); typ(); pole('br-send').click(); await cekej(200); o.dvakrat = cekaji.length; pole('br-msg').value = 'two'; drzi = null; cekaji.forEach(function (x) { x(); }); await cekejNa(function () { return pole('br-status').textContent; }, 5000); await cekej(1600);
        o.text = pole('br-msg').value; o.okno = pole('br-ov').classList.contains('on'); o.lze = !pole('br-send').disabled; pole('br-msg').value = ''; window._reportZavri(); await cekej(700); return o;`);
      ok('(Ú) hlášení: druhé, psané při odesílání prvního, zůstane v okně a první neodejde dvakrát', h.text === 'two' && h.okno && h.lze && h.dvakrat === 1 && hlaseni.join() === 'one', { h, hlaseni });
      const q = await beh(s, `var o = {}; testerConsentAt = null; questionConsentAt = null; analyticsOptOut = false; _syncPrivacyUI(); _showQuestionConsent(pole('r-question')); var cb = pole('q-consent-cb');
        drz(/user_profiles/); cb.click(); await drzeno(); cb.click(); await cekej(100); drzi = null; cekaji.forEach(function (x) { x(); }); await cekejNa(function () { return questionConsentAt; }, 5000); await cekej(200); o.souhlas = !!questionConsentAt; o.skrt = cb.checked;
        cb = pole('sp-optout-toggle'); drz(/user_profiles/); cb.click(); await drzeno(); cb.click(); await cekej(200); o.zapisu = cekaji.length; drzi = null; cekaji.slice().reverse().forEach(function (x, i) { setTimeout(x, i * 400); }); await cekej(1500); o.skrt2 = cb.checked; o.appka = analyticsOptOut; return o;`);
      ok('(Ú) souhlasy: dokud se volba ukládá, druhé ťuknutí ji nepřevrátí a databáze, appka i zaškrtnutí říkají totéž', q.souhlas && q.skrt && q.appka === b.d.analytics_opt_out && q.skrt2 === !q.appka, { q, db: b.d.analytics_opt_out });
      const r = await beh(s, `var o = { vypnuti: 0 }, z = rodPushZapni, v = rodPushVypni; rodPushZapni = function () {}; rodPushVypni = function () { o.vypnuti++; }; _rodPush.stav = 'off'; _rodPushKresli(); var cb = document.querySelector('#rod-push input'); cb.click(); cb.click(); rodPushZapni = z; rodPushVypni = v;
        o.zpet = (_rodPushKresli(), !document.querySelector('#rod-push input').disabled); return o;`);
      ok('(Ú) upozornění: druhé ťuknutí při zapínání ho nenechá zapnuté proti vůli', r.vypnuti === 0 && r.zpet, r);
      const d = await beh(s, `var o = {}; openDeleteModal(); drz(/delete-account/); var p = confirmDeleteAccount(); await drzeno(); pole('dam-cancel').click(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); o.okno = pole('delete-account-modal').classList.contains('open');
        drzi = null; cekaji[0](true); await p; o.chyba = vid('dam-error'); pole('dam-cancel').click(); o.pak = pole('delete-account-modal').classList.contains('open'); await cekej(700); return o;`);
      ok('(Ú) smazání účtu: odeslaná žádost se netváří jako zrušená, po nezdaru okno zavřít jde', d.okno && d.chyba && !d.pak, d);
      const n = await beh(s, `var o = {}; readerUser.d = readerUser.m = null; _lifeRuneText = null; showAppTab('liferune'); await cekej(200); pole('tree-dob-d').value = '5'; pole('tree-dob-m').value = '5'; drz(/user_profiles/); var p1 = setTreeDOB(); await drzeno(); pole('tree-dob-d').value = '6'; var p2 = setTreeDOB(); await cekej(200);
        o.zapisu = cekaji.length; drzi = null; cekaji.slice().forEach(function (x, i) { x(i === 0); }); await p1; await p2; o.den = readerUser.d; return o;`);
      ok('(Ú) datum narození: dokud se ukládá, druhé ťuknutí nic neposílá a appka nemá jiné datum než databáze', n.zapisu === 1 && (n.den || null) === b.d.dob_day, { n, db: b.d.dob_day });
      const k = await beh(s, `var o = {}; openAuthModal(); pole('auth-email').value = 'test@example.com'; drz(/auth.v1.otp/); var p1 = sendLoginCode(); await drzeno(); var p2 = sendLoginCode(); await cekej(300); o.zadosti = cekaji.length; drzi = null; cekaji.forEach(function (x) { x(); }); await p1; await p2; await cekej(300);
        pole('auth-code').value = '123456'; drz(/auth.v1.verify/); p1 = verifyLoginCode(); await drzeno(); p2 = verifyLoginCode(); await cekej(300); o.overeni = cekaji.length; cekaji.forEach(function (x) { x(true); }); drzi = null; await p1; await p2; o.chyba = txt('st-auth') === t('auth_offline'); pole('auth-code').value = '123456'; drz(/auth.v1.verify/); p1 = verifyLoginCode(); o.znovu = await drzeno(); cekaji.forEach(function (x) { x(true); }); await p1; closeAuthModal(); return o;`);
      ok('(Ú) přihlášení: dvojí ťuknutí pošle jednu žádost o kód a jedno ověření, po nezdaru jde zkusit znovu', k.zadosti === 1 && k.overeni === 1 && k.chyba && k.znovu, k);
    }),
  ]];
  for (const d of davky) await Promise.all(d.map((f) => f()));
  const spatne = res.filter((r) => r.startsWith('FAIL'));
  res.sort().forEach((r) => console.log(r));
  console.log(spatne.length ? 'FAIL  neztratit: ' + spatne.length + ' z ' + res.length : 'neztratit: ' + res.length + ' zkoušek, co člověk zadal, mu zůstane a selhání se řekne');
  konec(spatne.length ? 1 : 0);
})();
