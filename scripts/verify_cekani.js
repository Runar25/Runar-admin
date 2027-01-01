// verify_cekani.js — čekání na text a tah z mřížky: kámen se světlem místo dýchající značky (CODE-tune 2027-01-01).
//
// Proč: owner 2027-01-01 (W-57) „ano, udělej čekání všude jako v náhledu“, (W-58) runa dne losuje jako u čtení. Náhled
// docs/nahledy/2027-01-01-cekani-na-text.html. Skutečná appka v prohlížeči, odpovědi serveru podvržené, model se nevolá.
// (A) světlo jde po vnějším obrysu každého z 25 kamenů, ne po vnitřní čáře rámu · (B) jedna runa: kámen stojí od začátku, světlo ho obíhá, po textu
// stojí na témže místě a světlo zhasne; když text nepřijde, kámen zmizí s čekáním · (C) čtyři výklady totéž, světlo navštíví každý kámen po řadě ·
// (D) výběr v mřížce: světlo jednou oběhne vybraný kámen a leží přesně na něm · (E) runa dne losuje během světel a padne jen runa, která smí;
// ťuknutí na kámen los zruší · (F) runa dne a životní runa čekají s kamenem, Ask, význam jména a načítání profilu se značkou, kterou jde světlo ·
// (G) jazyk přepnutý při čekání světlo nezhasne · (H) při omezeném pohybu nic nesvítí ani neběží a runa dne padne hned.
// Netvrdí nic o časech (návrh, jde je měnit) ani o tom, zda se pohyb líbí.
//   node scripts/verify_cekani.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
// Odpověď proxy se drží, dokud ji zkouška nepustí: pust_({…}).
const ZAKLAD = `callProxy = function () { return new Promise(function (ok) { window.pust_ = function (o) { ok(Object.assign({ text: 'The gate stands open.', reading_id: 'x' }, o || {})); }; }); };
  loadJournal = function () {}; syncFreeBalance = async function () {}; window.fetchUserProfile = async function () {}; loadLifeRuneFromDB = async function () {};
  window.cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  window.svetla = function (k) { return [].filter.call(document.querySelectorAll(k + ' .obeh'), function (e) { return e.getClientRects().length > 0; }).length; };
  window.videt = function (k) { return [].filter.call(document.querySelectorAll(k), function (e) { return e.getClientRects().length > 0; }); };
  window.kde = function (k) { return JSON.stringify(videt(k).map(function (e) { var r = e.getBoundingClientRect(); return [r.left, r.top + scrollY, r.width].map(Math.round); })); };
  window.pohyb = function (re) { return document.getAnimations().filter(function (a) { return re.test(a.animationName || '') && a.playState === 'running'; }); };
  window.znacky = function (k) { return [].filter.call(document.querySelectorAll(k + ' .whispers-loading-star .znacka-svetlo'), function (e) { return e.getClientRects().length > 0; }).length; };
  window.hvezdy = function (k) { return [].filter.call(document.querySelectorAll(k + ' .whispers-loading-star'), function (e) { return e.getClientRects().length > 0; }).length; };`;
const TAH = "resetReader(); showAppTab('reading'); startReading(); ";

(async () => {
  const { situace, konec, zkousky } = await spust(100);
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
      const b = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); readRune(); await cekej(250);
        var o = { svetel: svetla('#layer1-lbl'), bezi: pohyb(/^obeh/).length, hvezd: hvezdy('#reader-output'), napis: document.getElementById('reading-loading-txt').textContent === t('reading_loading'),
          pod: document.getElementById('reading-loading').getBoundingClientRect().top >= document.querySelector('#layer1-lbl .tema-jmeno').getBoundingClientRect().bottom, a: kde('#layer1-lbl .tema-kamen') };
        _hdr && updateUIText(); await cekej(50); o.poJazyku = svetla('#layer1-lbl');
        pust_(); await cekej(900); o.b = kde('#layer1-lbl .tema-kamen'); o.pak = svetla('body'); o.ceka = document.getElementById('reading-loading').getClientRects().length; o.text = document.getElementById('out-short').textContent; return o;`);
      ok('(B) jedna runa: kámen se světlem stojí nad čekáním a s textem se nehne', b.svetel === 1 && b.bezi === 1 && !b.hvezd && b.napis && b.pod && b.a === b.b && b.a !== '[]' && !b.pak && !b.ceka && /gate/.test(b.text), b);
      ok('(G) překreslení hlavičky při čekání světlo nezhasne', b.poJazyku === 1, b.poJazyku);
      const e = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); readRune(); await cekej(200); pust_({ error: 'overloaded', text: '' }); await cekej(200);
        return { kamenu: document.querySelectorAll('#layer1-lbl .tema-kamen').length, ceka: document.getElementById('reading-loading').getClientRects().length, hlaska: document.getElementById('st-reader').textContent };`);
      ok('(B) text nepřišel: kámen zmizí s čekáním a důvod je vidět', e.kamenu === 0 && !e.ceka && !!e.hlaska, e);
    }),
    pust('(C)', async () => {
      const s = await nova();
      for (const [m, n] of [['norns', 3], ['kriz', 5], ['horseshoe', 7], ['yggdrasil', 9]]) {
        const c = await s.beh(TAH + `_setSpreadMode('${m}'); var k = document.querySelectorAll('#reader-grid .rb'); for (var x = 0; x < ${n}; x++) { k[x].click(); await readRune(); } readRune(); await cekej(200);
          var o = { rada: [], naraz: 0, a: kde('.vt .rlbl-stone'), hvezd: hvezdy('#reader-output') };
          for (var i = 0; i <= ${n}; i++) { o.rada.push(videt('.vt .rlbl-glyph').findIndex(function (g) { return !!g.querySelector('.obeh'); })); o.naraz = Math.max(o.naraz, svetla('.vt'));
            pohyb(/^obeh/).forEach(function (a) { a.finish(); }); await cekej(60); }
          pust_(); await cekej(700); o.b = kde('.vt .rlbl-stone'); o.pak = svetla('body'); return o;`);
        const rada = [...Array(n).keys(), 0].join();
        ok('(C) ' + m + ': kameny stojí ve tvaru výkladu, světlo jde po řadě a s textem se nic nehne', c.rada.join() === rada && c.naraz === 1 && c.a === c.b && JSON.parse(c.a).length === n && !c.hvezd && !c.pak, c);
      }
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
        pust_(); await cekej(400); o.b = kde('#rod-result .tema-kamen'); return o;`);
      ok('(F) runa dne čeká s kamenem, který se s textem nehne, a světlo přežije přepnutí jazyka', f.rod === 1 && !f.rodZnacek && f.jazyk === 1 && f.a === f.b && f.a !== '[]', f);
      const z = await s.beh(MRIZKA + `rodNahoda(); await cekej(500); document.querySelectorAll('#rod-grid .rb')[2].click(); await cekej(900); var r = RUNES.indexOf(_rodCteRunu); pust_({ text: '', error: 'x' }); await cekej(700); return { r: r, stav: _rodStav, vyp: document.getElementById('rod-random').disabled };`);
      ok('(E) ťuknutí na kámen los zruší a platí', z.r === 2 && z.stav !== 'ceka' && !z.vyp, z);
      const l = await s.beh(`showAppTab('liferune'); _lifeRuneText = ''; generateLifeRuneReading(); await cekej(300); var o = { kamen: svetla('#tree-loading'), znacek: hvezdy('#tree-loading') };
        pust_(); await cekej(300); _treeCekani(''); o.profil = znacky('#tree-loading'); document.getElementById('tree-loading').style.display = 'none';
        o.jmeno = (_cekaniHtml().match(/znacka-svetlo/g) || []).length; return o;`);
      const q = await s.beh(TAH + `document.querySelectorAll('#reader-grid .rb')[6].click(); readRune(); await cekej(150); pust_(); await cekej(700); document.getElementById('ask-runar').style.display = 'block';
        document.getElementById('ask-input').value = 'What now?'; _needsQuestionConsent = function () { return false; }; askRunar(); await cekej(150); var n = znacky('#ask-runar'); pust_(); await cekej(400); return { n: n, pak: znacky('#ask-runar') };`);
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
