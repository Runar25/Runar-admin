// verify_svicka.js — svislá svíčka u mluveného textu nikdy nesahá pod jeho poslední řádek (CODE-tune 2026-12-30).
//
// Proč: owner 2026-12-30 „text v how a reading work a before we begin by mel byt vedle svikcy tak aby svicky nepretekla dolu pod text.
// zkontolovat i na ostatnich mistech. text muze pretekat svicku ale ne obracene.“ Do té doby držel krabičku pevný rozměr 280 px a svíčka
// u krátkého textu visela až 109 px pod ním (změřil CODE-web).
// Jak: skutečná appka v prohlížeči, EN i IS, písmo 15 px, běžné a 21 px, telefon 390 a 320 px: návod (každá stránka), BEFORE WE BEGIN, runa dne
// a Kolekce s krátkým i dlouhým textem. Měří se i svíčka vytažená (S.delka 1) se vším, co kreslí. V návodu navíc: na všech stránkách stejně vysoká.
// Neumí: vzhled hořící svíčky a skutečný telefon.
//   node scripts/verify_svicka.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
const KRATKY = 'Something is still moving under the ice, though nothing on the surface has changed. Two people stand on the bank and wait to see who takes the first step.';
const MERIC = `window.cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
 /* dno textu = spodek posledního řádku, ne odstavce: do 2026-12-30 se počítala i mezera pod odstavcem a 20 px přesahu u runy dne prošlo */
 window.dnoTextu = function (box) { var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), n, d = 0; while ((n = w.nextNode())) { if (!n.nodeValue.trim() || n.parentElement.closest('svg')) continue;
   var r = document.createRange(); r.selectNodeContents(n); var lh = parseFloat(getComputedStyle(n.parentElement).lineHeight) || 0; Array.prototype.forEach.call(r.getClientRects(), function (q) { if (q.height) d = Math.max(d, q.bottom + Math.max(0, (lh - q.height) / 2)); }); } return d; };
 window.presah = function (svg, box) { var t = dnoTextu(box), k = svg.getBoundingClientRect().bottom;
   svg.querySelectorAll('path,ellipse,circle,line,rect').forEach(function (e) { if (e.getAttribute('opacity') === '0' || e.closest('[opacity="0"]') || e.closest('clipPath,defs')) return; var b = e.getBoundingClientRect(); if (b.width || b.height) k = Math.max(k, b.bottom); });
   return Math.round(k - t); };
 window.vyska = function (id) { return Math.round(document.getElementById(id).getBoundingClientRect().height); }; 1`;

(async () => {
  const { situace, konec, sleep } = await spust(100);
  const vady = []; let mereni = 0;
  const jedna = async (jazyk, pismo, sirka) => {
    const kde = jazyk + ' ' + (pismo || 'běžné') + ' px, šířka ' + sirka + ': ';
    const s = await situace({ ulozena: 3600, profil: { tier: 'premium', lang: jazyk },
      odpoved: (u) => /runar_static_audio/.test(u) ? { telo: ['Fehu', 'Uruz'].map((r, i) => ({ rune_name: r, lang: jazyk, version: 1, text: i ? KRATKY + ' ' + KRATKY + ' ' + KRATKY : KRATKY, audio_url: '/audio/ritual_en.mp3', ready: true })) } : null });
    await s.c('Emulation.setDeviceMetricsOverride', { width: sirka, height: 844, deviceScaleFactor: 1, mobile: true });
    const r = await s.ev('(async () => {' + MERIC + `
      if (lang !== '${jazyk}') setLang('${jazyk}');
      ${pismo ? `document.documentElement.style.setProperty('--read-size', '${pismo}px');` : ''}
      var o = { navod: [], vysky: [] }; navodOtevri('guide'); await cekej(450);
      for (var i = 0; i < _navodStran(); i++) { o.navod.push(presah(document.getElementById('nav-sv'), document.getElementById('read-guide'))); o.vysky.push(vyska('nav-sv')); navodStrana(1); await cekej(20); }
      navodZalozka('ritual'); await cekej(60); o.ritual = presah(document.getElementById('rit-sv'), document.getElementById('ritual-box')); o.ritualV = vyska('rit-sv'); navodZavri(); await cekej(400);
      _rodAdmin = function () { return true; }; _rodUkaz('Fehu', ${JSON.stringify(KRATKY)}, lang); showAppTab('runeday'); await cekej(80); o.den = presah(document.getElementById('rdv-sv'), document.getElementById('rod-cteni')); o.denV = vyska('rdv-sv');
      showAppTab('collection'); for (var j = 0; j < 80 && !_collNacteno; j++) await cekej(50); o.kolekce = [];
      for (var k = 0; k < 2; k++) { openCollDetail(RUNES[k]); await cekej(500); poslechKolekce(); await cekej(1100); o.kolekce.push(presah(document.getElementById('coll-sv'), document.getElementById('cd-audio-text')), vyska('coll-sv')); closeCollDetail(); await cekej(200); }
      return o; })()`);
    if (!r || r.EXC) { vady.push(kde + 'nedoběhlo ' + JSON.stringify(r)); return; }
    mereni += r.navod.length + 4;
    r.navod.forEach((p, i) => { if (p > 0) vady.push(kde + 'návod, stránka ' + (i + 1) + ': svíčka ' + p + ' px pod textem'); });
    if (r.navod.length < 2 || new Set(r.vysky).size !== 1 || r.vysky[0] < 60) vady.push(kde + 'svíčka návodu nemá na všech stránkách stejnou a viditelnou výšku: ' + r.vysky);
    if (r.ritual > 0 || r.ritualV < 60) vady.push(kde + 'BEFORE WE BEGIN: přesah ' + r.ritual + ' px, výška ' + r.ritualV);
    if (r.den > 0 || r.denV < 60) vady.push(kde + 'runa dne: přesah ' + r.den + ' px, výška ' + r.denV);
    if (r.kolekce[0] > 0 || r.kolekce[2] > 0 || r.kolekce[1] < 50) vady.push(kde + 'Kolekce (krátký, dlouhý text; přesah a výška): ' + r.kolekce);
  };
  const vse = [['en', 0, 390], ['is', 0, 390], ['en', 15, 390], ['is', 15, 390], ['en', 21, 320], ['is', 21, 320]];
  await Promise.all(vse.map((x) => jedna(...x).catch((e) => vady.push(x.join(' ') + ' spadlo: ' + (e && e.message)))));
  vady.forEach((v) => console.log('FAIL  ' + v));
  console.log(vady.length ? 'FAIL  svíčka pod textem: ' + vady.length + ' vad' : 'svíčka: ' + mereni + ' míst (návod, BEFORE WE BEGIN, runa dne, Kolekce; EN i IS, tři velikosti písma), nikde pod textem');
  konec(vady.length || !mereni ? 1 : 0);
  await sleep(0);
})();
