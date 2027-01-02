// verify_cekani.js — čekání na text a tah z mřížky: kámen se světlem místo dýchající značky (CODE-tune 2027-01-01).
//
// Proč: owner 2027-01-01 (W-57) „ano, udělej čekání všude jako v náhledu“, (W-58) runa dne losuje jako u čtení. Náhled
// docs/nahledy/2027-01-01-cekani-na-text.html. Skutečná appka v prohlížeči, odpovědi serveru podvržené, model se nevolá.
// (A) světlo jde po vnějším obrysu každého z 25 kamenů, ne po vnitřní čáře rámu · (B) jedna runa: kámen stojí od začátku, světlo ho obíhá, po textu
// stojí na témže místě a světlo zhasne; když text nepřijde, kámen zmizí s čekáním · (C) čtyři výklady totéž, světlo navštíví každý kámen po řadě ·
// (D) výběr v mřížce: světlo jednou oběhne vybraný kámen a leží přesně na něm · (E) runa dne losuje během světel a padne jen runa, která smí;
// ťuknutí na kámen los zruší · (F) runa dne a životní runa čekají s kamenem, Ask, význam jména a načítání profilu se značkou, kterou jde světlo ·
// (G) jazyk přepnutý při čekání světlo nezhasne · (H) při omezeném pohybu nic nesvítí ani neběží a runa dne padne hned.
// (I) text se píše po slovech, každé začne zlaté a přejde do barvy textu, světlo předtím dohasne (W-59) · (J) při psaní jde pustit hlas, START OVER platí
// hned a Ask přijde až po dopsání · (K) výklad: hlas zlatí svou část už při psaní, dlouhý text se dopíše do 15 s.
// (M) text runy dne se po tahu píše stejně (W-77); uložený text, jiný jazyk a omezený pohyb ho ukážou hned celý a po odhlášení se neukáže nic.
// (L) čtečka obrazovky se dozví, že se čeká, a přečte došlý text (2027-01-01; do té doby mlčela).
// Netvrdí nic o ostatních časech (návrh, jde je měnit) ani o tom, zda se pohyb líbí.
//   node scripts/verify_cekani.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
// Odpověď proxy se drží, dokud ji zkouška nepustí: pust_({…}). Volání přijde až po dotazech do databáze, proto se na něj čeká: volano(ms) = počkej na
// volání a pak ještě ms, ať se ustálí obraz (2027-01-02: pevných 250 ms nestačilo na GitHubu, „pust_ is not defined“, appka byla v pořádku).
const ZAKLAD = `callProxy = function () { return new Promise(function (ok) { window.pust_ = function (o) { window.pust_ = null; ok(Object.assign({ text: 'The gate stands open.', reading_id: 'x' }, o || {})); }; }); };
  loadJournal = function () {}; syncFreeBalance = async function () {}; window.fetchUserProfile = async function () {}; loadLifeRuneFromDB = async function () {};
  window.cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }; window.pust_ = null;
  window.az_ = async function (f) { for (var i = 0; i < 400 && !f(); i++) await cekej(25); };
  window.volano = async function (ms) { await az_(function () { return window.pust_; }); await cekej(ms); };
  window.svetla = function (k) { return [].filter.call(document.querySelectorAll(k + ' .obeh'), function (e) { return e.getClientRects().length > 0; }).length; };
  window.videt = function (k) { return [].filter.call(document.querySelectorAll(k), function (e) { return e.getClientRects().length > 0; }); };
  window.kde = function (k) { return JSON.stringify(videt(k).map(function (e) { var r = e.getBoundingClientRect(); return [r.left, r.top + scrollY, r.width].map(Math.round); })); };
  window.pohyb = function (re) { return document.getAnimations().filter(function (a) { return re.test(a.animationName || '') && a.playState === 'running'; }); };
  window.znacky = function (k) { return [].filter.call(document.querySelectorAll(k + ' .whispers-loading-star .znacka-svetlo'), function (e) { return e.getClientRects().length > 0; }).length; };
  window.hvezdy = function (k) { return [].filter.call(document.querySelectorAll(k + ' .whispers-loading-star'), function (e) { return e.getClientRects().length > 0; }).length; };`;
const TAH = "resetReader(); showAppTab('reading'); startReading(); ";

(async () => {
  const { situace, konec, zkousky } = await spust(150);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const nova = async () => { const s = await situace({ ulozena: 3600, profil: { tier: 'premium', credits_balance: 50 } }); await s.ev(ZAKLAD + '1'); s.beh = (k) => s.ev('(async () => {' + k + '})()'); return s; };
  const pust = zkousky(ok);

  await Promise.all([
    pust('(A) (B) (D) (G)', async () => {
      const s = await nova();
      const a = await s.beh(`var vady = [], box = document.createElement('div'); document.body.appendChild(box);
        RUNES.forEach(function (r) { box.innerHTML = runeSvg(r) + obehHtml(r); var ram = box.querySelector('.rune-svg path'), p = box.querySelector('.obeh path'), v = ram.getBBox(), b = p && p.getBBox();
          if (!p || Math.abs(b.width - v.width) > v.width * .01 || Math.abs(b.height - v.height) > v.height * .01 || Math.abs(b.x - v.x) > v.width * .01 || /[^mMclhv\\d\\s.,e-]/.test(ram.getAttribute('d'))) vady.push([r.n, b && b.width / v.width, b && b.height / v.height]); });
        box.remove(); return { n: RUNES.length, vady: vady };`);
      ok('(A) světlo jde po vnějším obrysu všech 25 kamenů', a.n === 25 && !a.vady.length, a);
      const d = await s.beh(TAH + `var k = document.querySelectorAll('#reader-grid .rb')[6]; k.click(); var n = svetla('#reader-grid'); await cekej(450);
        var o = k.querySelector('.obeh').getBoundingClientRect(), c = k.querySelector('.rb-svg').getBoundingClientRect(), rozdil = Math.max(Math.abs(o.left - c.left), Math.abs(o.top - c.top), Math.abs(o.width - c.width));
        pohyb(/^obeh/).forEach(function (x) { x.finish(); }); await cekej(80); return { n: n, rozdil: rozdil, pak: document.querySelectorAll('.rb .obeh').length };`);
      ok('(D) vybraný kámen v mřížce světlo jednou oběhne a leží přesně na něm', d.n === 1 && d.rozdil < 1 && d.pak === 0, d);
      const b = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); var cte = readRune(); await volano(250);
        var o = { svetel: svetla('#layer1-lbl'), bezi: pohyb(/^obeh/).length, hvezd: hvezdy('#reader-output'), napis: document.getElementById('reading-loading-txt').textContent === t('reading_loading'),
          pod: document.getElementById('reading-loading').getBoundingClientRect().top >= document.querySelector('#layer1-lbl .tema-jmeno').getBoundingClientRect().bottom, a: kde('#layer1-lbl .tema-kamen') };
        _hdr && updateUIText(); await cekej(50); o.poJazyku = svetla('#layer1-lbl');
        pust_(); await cte; await cekej(800); o.b = kde('#layer1-lbl .tema-kamen'); o.pak = svetla('body'); o.ceka = document.getElementById('reading-loading').getClientRects().length; o.text = document.getElementById('out-short').textContent; return o;`);
      ok('(B) jedna runa: kámen se světlem stojí nad čekáním a s textem se nehne', b.svetel === 1 && b.bezi === 1 && !b.hvezd && b.napis && b.pod && b.a === b.b && b.a !== '[]' && !b.pak && !b.ceka && /gate/.test(b.text), b);
      ok('(G) překreslení hlavičky při čekání světlo nezhasne', b.poJazyku === 1, b.poJazyku);
      const e = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); var cte = readRune(); await volano(0); pust_({ error: 'overloaded', text: '' }); await cte; await cekej(200);
        return { kamenu: document.querySelectorAll('#layer1-lbl .tema-kamen').length, ceka: document.getElementById('reading-loading').getClientRects().length, hlaska: document.getElementById('st-reader').textContent };`);
      ok('(B) text nepřišel: kámen zmizí s čekáním a důvod je vidět', e.kamenu === 0 && !e.ceka && !!e.hlaska, e);
    }),
    pust('(C)', async () => {
      const s = await nova();
      for (const [m, n] of [['norns', 3], ['kriz', 5], ['horseshoe', 7], ['yggdrasil', 9]]) {
        const c = await s.beh(TAH + `_setSpreadMode('${m}'); var k = document.querySelectorAll('#reader-grid .rb'); for (var x = 0; x < ${n}; x++) { k[x].click(); await readRune(); } var cte = readRune(); await volano(200);
          var o = { rada: [], naraz: 0, a: kde('.vt .rlbl-stone'), hvezd: hvezdy('#reader-output') };
          for (var i = 0; i <= ${n}; i++) { o.rada.push(videt('.vt .rlbl-glyph').findIndex(function (g) { return !!g.querySelector('.obeh'); })); o.naraz = Math.max(o.naraz, svetla('.vt'));
            pohyb(/^obeh/).forEach(function (a) { a.finish(); }); await cekej(60); }
          pust_(); await cte; await cekej(800); o.b = kde('.vt .rlbl-stone'); o.pak = svetla('body'); return o;`);
        const rada = [...Array(n).keys(), 0].join();
        ok('(C) ' + m + ': kameny stojí ve tvaru výkladu, světlo jde po řadě a s textem se nic nehne', c.rada.join() === rada && c.naraz === 1 && c.a === c.b && JSON.parse(c.a).length === n && !c.hvezd && !c.pak, c);
      }
    }),
    // Čeká se na stav, ne na čas (2027-01-01): stroje GitHubu kreslí bez grafické karty málo snímků a přesně zlatý okamžik mezi nimi propadl.
    // Zlaté = skoro bez modré; barva textu ji má, průhledné slovo nemá nic.
    pust('(I) (J) (K)', async () => {
      const s = await nova();
      const DLOUHY = 'The gate stands open, and the road waits beyond it. '.repeat(14).trim();
      const JEDNA = TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); window.cte = readRune(); await volano(250); `;
      const i = await s.beh(JEDNA + `var k0 = document.querySelector('#layer1-lbl .obeh'); pust_({ text: ${JSON.stringify(DLOUHY)} });
        for (var n = 0; n < 60 && !document.querySelector('#layer1-lbl.wait-out'); n++) await cekej(10);
        var o = { tyz: document.querySelector('#layer1-lbl .obeh') === k0, slov: 0 }; for (var n = 0; n < 200 && document.querySelectorAll('#out-short .word.on').length < 4; n++) await cekej(20);
        var w = [].slice.call(document.querySelectorAll('#out-short .word')), on = w.filter(function (e) { return e.classList.contains('on'); }), b = function (e) { return getComputedStyle(e).color; }, text = b(document.getElementById('out-short'));
        o.slov = w.length; o.psano = on.length; o.text = text; o.skryte = b(w[w.length - 1]); for (var n = 0; n < 60 && !o.zlata; n++) { o.zlata = [].some.call(document.querySelectorAll('#out-short .word.on'), function (e) { var c = b(e).match(/[\\d.]+/g).map(Number); return c[0] > 150 && c[2] < c[0] * .4; }); await cekej(15); } o.vyska = document.getElementById('out-short').offsetHeight; for (var n = 0; n < 100 && b(on[0]) !== text; n++) await cekej(40); o.prvni = b(on[0]);
        o.hlas = !document.getElementById('cap-misto').disabled && !document.getElementById('cap-host').hidden; o.cely = document.getElementById('out-short').innerText.trim() === ${JSON.stringify(DLOUHY)}; o.zamek = !!_cteniBezi; o.ask = videt('#ask-runar').length;
        await cte; o.askPo = videt('#ask-runar').length; await cekej(2000); o.zbylo = document.querySelectorAll('#out-short .word').length; o.vyska2 = document.getElementById('out-short').offsetHeight; o.po = document.getElementById('out-short').textContent === ${JSON.stringify(DLOUHY)}; return o;`);
      ok('(I) text se píše po slovech: nové slovo je zlaté, za chvíli má barvu textu a řádky se nehýbou', i.tyz && i.psano > 3 && i.psano < i.slov && i.skryte === 'rgba(0, 0, 0, 0)' && i.zlata && i.prvni === i.text && i.text !== 'rgb(255, 191, 0)' && i.vyska === i.vyska2 && i.zbylo === 0 && i.po, i);
      ok('(J) při psaní jde pustit hlas s celým textem, Ask přijde až po dopsání', i.hlas && i.cely && !i.zamek && !i.ask && i.askPo === 1, i);
      const j = await s.beh(JEDNA + `pust_({ text: ${JSON.stringify(DLOUHY)} }); await cekej(1200); resetReader(); await cekej(100);
        var o = { formular: document.getElementById('reader-setup').style.display, ven: document.getElementById('reader-output').style.display }; await cte; await cekej(200);
        o.zpet = document.getElementById('reader-output').style.display; o.ask = document.getElementById('ask-runar').style.display !== 'none'; return o;`);   // zapnutý, ne viditelný: celé čtení je po START OVER skryté a zkouška by nic neviděla (útok prošel 2027-01-01)
      ok('(J) START OVER při psaní platí hned a staré čtení se nevrátí', j.formular === 'block' && j.ven === 'none' && j.zpet === 'none' && !j.ask, j);
      const k = await s.beh(TAH + `_setSpreadMode('norns'); var g = document.querySelectorAll('#reader-grid .rb'); for (var x = 0; x < 3; x++) { g[x].click(); await readRune(); } var cte = readRune(); await volano(200);
        pust_({ text: JSON.stringify({ reading: 'x', segments: [0, 1, 2].map(function (n) { return { rune: RUNES[n].n, text: 'Part ' + n + ' ' + ${JSON.stringify(DLOUHY)} }; }) }) }); await cekej(1300);
        var out = document.getElementById('s3-out'), casti = out.querySelectorAll('.rseg'), o = { casti: casti.length, pise: out.querySelectorAll('.word:not(.on)').length }; _vtUkaz(0); await cekej(2200);
        o.zlata = getComputedStyle(casti[0].querySelector('.word')).color; var t0 = performance.now(); await cte; o.trvalo = performance.now() - t0 + 3500; await cekej(2000);
        o.drzi = casti[0].isConnected && casti[0].classList.contains('on'); o.zbylo = out.querySelectorAll('.word').length; return o;`);
      ok('(K) výklad: hlas zlatí svou část už při psaní a dlouhý text se dopíše do 15 s', k.casti === 3 && k.pise > 50 && k.zlata === 'rgb(255, 191, 0)' && k.drzi && !k.zbylo && k.trvalo < 17000, k);
      await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      const h = await s.beh(JEDNA + `pust_({ text: ${JSON.stringify(DLOUHY)} }); await cekej(250); return { slov: document.querySelectorAll('#out-short .word').length, text: document.getElementById('out-short').textContent.length, ask: videt('#ask-runar').length };`);
      ok('(H) omezený pohyb: text stojí hned celý', !h.slov && h.text === DLOUHY.length && h.ask === 1, h);
    }),
    pust('(M)', async () => {
      const s = await nova(), DVA = ('The gate stands open, and the road waits beyond it. '.repeat(5).trim() + '\n\n').repeat(2).trim();
      const TAHNI = `pust_ = null; showAppTab('runeday'); _rodMa = false; _rodHleda = false; rodMrizka(); _rodNaStav('tah'); document.querySelectorAll('#rod-grid .rb')[2].click(); await volano(250); var T = ${JSON.stringify(DVA)}, R = function () { return document.getElementById('rod-cteni'); }, slov = function (x) { return R() ? R().querySelectorAll('.word' + (x || '')).length : 0; }; `;
      const m = await s.beh(TAHNI + `var k0 = document.querySelector('#rod-state .obeh'), a = kde('#rod-state .tema-kamen'); pust_({ text: T }); await az_(function () { return document.querySelector('#rod-state.wait-out'); });
        var o = { tyz: document.querySelector('#rod-state .obeh') === k0 && !!k0 }; await az_(function () { return slov('.on') > 3; }); var w = R().querySelectorAll('.word'); o.slov = w.length; o.psano = slov('.on'); o.odst = R().querySelectorAll('p').length; o.kamen = a === kde('#rod-result .tema-kamen');
        o.skryte = getComputedStyle(w[w.length - 1]).color; for (var n = 0; n < 60 && !o.zlata; n++) { o.zlata = [].some.call(R().querySelectorAll('.word.on'), function (e) { var c = getComputedStyle(e).color.match(/[\\d.]+/g).map(Number); return c[0] > 150 && c[2] < c[0] * .4; }); await cekej(15); }
        o.vyska = R().offsetHeight; showAppTab('runar'); await cekej(300); showAppTab('runeday'); await az_(function () { return slov() === 0; }); o.zbylo = slov(); o.vyska2 = R().offsetHeight; o.cely = R().textContent === T.replace('\\n\\n', ''); return o;`);
      ok('(M) runa dne: světlo dohasne, slova naskakují zlatá, řádky ani kámen se nehnou a po dopsání zbude prostý text', m.tyz && m.psano < m.slov && m.odst === 2 && m.kamen && m.skryte === 'rgba(0, 0, 0, 0)' && m.zlata && m.vyska === m.vyska2 && !m.zbylo && m.cely, m);
      const u = await s.beh(TAHNI + `_rodUkaz('Fehu', T, lang); var o = { ulozeny: slov() }; _rodNaStav('ceka'); await volano(0); _rodJazykBezi = true; setLang('is'); pust_({ text: T }); await az_(function () { return _rodStav === 'text'; }); await cekej(100); o.jazyk = slov(); o.cely = R().textContent === T.replace('\\n\\n', ''); _rodJazykBezi = false; setLang('en'); return o;`);
      ok('(M) runa dne: uložený text i text v jiném jazyce, než má appka, stojí hned celý', !u.ulozeny && !u.jazyk && u.cely, u);
      const z = await s.beh(TAHNI + `var p = currentUser, psal = false, puv = _rodUkaz; _rodUkaz = function () { psal = true; }; pust_({ text: T }); await az_(function () { return document.querySelector('#rod-state.wait-out'); }); currentUser = null; await cekej(700); currentUser = p; _rodUkaz = puv; _rodBezi = false; return { psal: psal };`);
      ok('(M) runa dne: odhlášení při dohasínání světla text neukáže', z.psal === false, z);
      await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      const h = await s.beh(TAHNI + `pust_({ text: T }); await az_(function () { return _rodStav === 'text'; }); return { slov: slov(), cely: R().textContent === T.replace('\\n\\n', '') };`);
      ok('(M) runa dne: při omezeném pohybu stojí text hned celý', !h.slov && h.cely, h);
    }),
    pust('(L)', async () => {
      const s = await nova();
      const r = await s.beh(`var e = document.getElementById('sr-say'), rekla = [], c = getComputedStyle(e), o = { role: e.getAttribute('role'), ve: e.getClientRects().length, sirka: e.offsetWidth, skryte: c.display === 'none' || c.visibility !== 'visible' };
        new MutationObserver(function () { if (e.textContent) rekla.push(e.textContent); }).observe(e, { childList: true, characterData: true, subtree: true });
        var ber = function () { var x = rekla.join(' | '); rekla.length = 0; return x; }, runa = function (n) { document.querySelectorAll('#reader-grid .rb')[n].click(); };
        ${TAH} runa(6); var cte = readRune(); await volano(250); pust_({ text: 'One.' }); await cte; await cekej(300); o.jedna = ber();
        document.getElementById('ask-runar').style.display = 'block'; document.getElementById('ask-input').value = 'What now?'; _needsQuestionConsent = function () { return false; }; cte = askRunar(); await volano(250); pust_({ text: 'Two.' }); await cte; await cekej(300); o.ask = ber();
        ${TAH} _setSpreadMode('norns'); for (var x = 0; x < 3; x++) { runa(x); await readRune(); } cte = readRune(); await volano(250); pust_({ text: 'Three.' }); await cte; await cekej(300); o.vyklad = ber();
        pust_ = null; showAppTab('runeday'); _rodMa = false; _rodHleda = false; rodMrizka(); _rodNaStav('tah'); document.querySelectorAll('#rod-grid .rb')[2].click(); await volano(250); pust_({ text: 'Four.' }); await az_(function () { return _rodStav !== 'ceka'; }); await cekej(300); o.den = ber();
        showAppTab('liferune'); _lifeRuneText = ''; cte = generateLifeRuneReading(); await volano(250); pust_({ text: 'Five.' }); await cte; await cekej(300); o.zivotni = ber(); o.ceka = t('reading_loading'); o.posloucha = t('ask_thinking'); return o;`);
      const ma = (x, a, b) => x === a + ' | ' + b;
      ok('(L) čtečce appka řekne, že se čeká, a přečte došlý text: jedna runa, výklad, Ask, runa dne, životní runa', r.role === 'status' && r.ve && r.sirka <= 1 && !r.skryte
        && ma(r.jedna, r.ceka, 'One.') && ma(r.ask, r.posloucha, 'Two.') && ma(r.vyklad, r.ceka, 'Three.') && ma(r.den, r.ceka, 'Four.') && ma(r.zivotni, r.ceka, 'Five.'), r);
    }),
    pust('(E) (F) (H)', async () => {
      const s = await nova();
      const MRIZKA = "pust_ = null; showAppTab('runeday'); _rodMa = false; _rodHleda = false; rodMrizka(); _rodNaStav('tah'); ";
      // povolená je jediná runa: náhoda by ji mezi 25 trefila jednou z 25
      const e = await s.beh(`_rodNedavne = function () { return Promise.resolve(RUNES.slice(0, 24).map(function (r) { return r.n; })); }; ` + MRIZKA + `var videne = {}, n = 0;
        new MutationObserver(function () { var f = document.querySelector('#rod-grid .flashing'); n++; if (f) videne[[].indexOf.call(f.parentNode.children, f)] = 1; }).observe(document.getElementById('rod-grid'), { subtree: true, attributes: true, attributeFilter: ['class'] });
        rodNahoda(); rodNahoda(); await cekej(300); var hned = _rodStav === 'tah' && !_rodCteRunu, vyp = document.getElementById('rod-random').disabled;
        for (var i = 0; i < 90 && _rodStav === 'tah'; i++) await cekej(100);
        return { hned: hned, vyp: vyp, kamenu: Object.keys(videne).length, runa: _rodCteRunu && RUNES.indexOf(_rodCteRunu), stav: _rodStav, zpet: !document.getElementById('rod-random').disabled };`);
      ok('(E) runa dne: světlo běží po kamenech, padne jen runa, která smí', e.hned && e.vyp && e.kamenu >= 6 && e.runa === 24 && e.stav === 'ceka' && e.zpet, e);
      const f = await s.beh(`var o = { rod: svetla('#rod-state'), rodZnacek: hvezdy('#rod-state'), a: kde('#rod-state .tema-kamen') }; setLang('is'); await cekej(80); o.jazyk = svetla('#rod-state'); setLang('en');
        await volano(0); pust_(); await az_(function () { return _rodStav !== 'ceka'; }); await cekej(300); o.b = kde('#rod-result .tema-kamen'); return o;`);
      ok('(F) runa dne čeká s kamenem, který se s textem nehne, a světlo přežije přepnutí jazyka', f.rod === 1 && !f.rodZnacek && f.jazyk === 1 && f.a === f.b && f.a !== '[]', f);
      const z = await s.beh(MRIZKA + `rodNahoda(); await cekej(500); document.querySelectorAll('#rod-grid .rb')[2].click(); await cekej(900); await volano(0); var r = RUNES.indexOf(_rodCteRunu); pust_({ text: '', error: 'x' }); await cekej(700); return { r: r, stav: _rodStav, vyp: document.getElementById('rod-random').disabled };`);
      ok('(E) ťuknutí na kámen los zruší a platí', z.r === 2 && z.stav !== 'ceka' && !z.vyp, z);
      const l = await s.beh(`showAppTab('liferune'); _lifeRuneText = ''; generateLifeRuneReading(); await volano(300); var o = { kamen: svetla('#tree-loading'), znacek: hvezdy('#tree-loading') };
        pust_(); await cekej(300); _treeCekani(''); o.profil = znacky('#tree-loading'); document.getElementById('tree-loading').style.display = 'none';
        o.jmeno = (_cekaniHtml().match(/znacka-svetlo/g) || []).length; return o;`);
      const q = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); var cte = readRune(); await volano(0); pust_(); await cte; await cekej(300); document.getElementById('ask-runar').style.display = 'block';
        document.getElementById('ask-input').value = 'What now?'; _needsQuestionConsent = function () { return false; }; cte = askRunar(); await volano(150); var n = znacky('#ask-runar'); pust_(); await cte; await cekej(200); return { n: n, pak: znacky('#ask-runar') };`);
      ok('(F) životní runa čeká s kamenem, kde kámen není, jde světlo značkou', l.kamen === 1 && !l.znacek && l.profil === 1 && l.jmeno === 1 && q.n === 1 && !q.pak, { l, q });
      await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      const h = await s.beh(MRIZKA + `_rodCteRunu = null; rodNahoda(); for (var i = 0; i < 12 && _rodStav === 'tah'; i++) await cekej(50); await cekej(100);
        var o = { runa: RUNES.indexOf(_rodCteRunu), svetel: svetla('#rod-state'), kamen: document.querySelectorAll('#rod-state .tema-kamen').length, pohybu: pohyb(/^obeh|breathe/).length }; _treeCekani(''); showAppTab('liferune'); document.getElementById('tree-loading').style.display = 'block'; o.znacka = znacky('#tree-loading'); return o;`);
      ok('(H) omezený pohyb: runa dne padne hned, kámen stojí a nic nesvítí', h.runa === 24 && !h.svetel && h.kamen === 1 && !h.pohybu && !h.znacka, h);
    }),
  ]);
  res.forEach((r) => console.log(r));
  const vad = res.filter((r) => /^FAIL/.test(r)).length;
  console.log(vad ? 'FAIL  čekání na text: ' + vad + ' vad' : 'OK    čekání na text a los runy dne (' + res.length + ' zkoušek)');
  konec(vad ? 1 : 0);
})();
