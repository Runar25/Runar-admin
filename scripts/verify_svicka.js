// verify_svicka.js — přehrávač (světlo na zlatém proužku) stojí nad mluveným textem, na jeho ose, a za hlasu zůstává na očích (CODE-tune 2026-12-31).
//
// Proč: owner 2026-12-31 „světlo i do dnešní appky“ (zadání docs/nahledy/2026-12-30-prouzek-a-hladina/README.md): vedle textu už nic nestojí,
// text má celou šířku a osu runy; do 2026-12-30 tahle kontrola hlídala svíčku v okraji textu („text muze pretekat svicku ale ne obracene“).
// Jak: skutečná appka v prohlížeči, EN i IS, písmo běžné, 15 a 21 px, telefon 390 a 320 px. Místa: návod, BEFORE WE BEGIN, runa dne, Kolekce
// (čára nad textem) a čtení (pod textem). Každé v klidu i za hlasu: osa čáry = osa textu, nota v klidu uprostřed a za hlasu vlevo, nic přes okraj ani
// přes text, světlo jde s hlasem, a když text odjede, je čára pořád vidět (nahoře pod lištou, u čtení dole).
// Hlas, který prohlížeč bez dotyku nepustí, ukáže čára bliknutím.
// Neumí: vzhled světla a skutečný telefon. Posun, čekání na hlas a zamčenou obrazovku zkouší verify_telefon.js.
//   node scripts/verify_svicka.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
const VETA = 'Something is still moving under the ice, though nothing on the surface has changed. Two people stand on the bank and wait to see who takes the first step. ';
const DLOUHY = Array(9).fill(VETA.trim()).join('\n\n');
const MERIC = `var cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
 var ram = function (e) { var r = document.createRange(); r.selectNodeContents(e); var q = [].filter.call(r.getClientRects(), function (x) { return x.width && x.height; });
   return { top: Math.min.apply(null, q.map(function (x) { return x.top; })), bottom: Math.max.apply(null, q.map(function (x) { return x.bottom; })), l: e.getBoundingClientRect().left, r: e.getBoundingClientRect().right }; };
 // jedno místo: p = předpona, text = prvek s textem, pod = čára stojí pod textem, kam = čím se roluje
 var misto = async function (jmeno, p, text, pod, kam) { var v = [], box = document.getElementById(p + '-svp'), a = document.getElementById(p + '-a'), nota = document.getElementById(p + '-pb'), cara = document.getElementById(p + '-sv');
   if (!box || !_SVICKY[p]) return [jmeno + ': přehrávač chybí'];
   var osa = function (e) { var b = e.getBoundingClientRect(); return b.left + b.width / 2; }, geo = function (kdy) { var b = cara.getBoundingClientRect(), t = ram(text), n = nota.getBoundingClientRect();
     if (b.width < 200 || b.height < 40) v.push(jmeno + ' ' + kdy + ': čára není vidět (' + Math.round(b.width) + '×' + Math.round(b.height) + ')');
     if (Math.abs(osa(box) - (t.l + t.r) / 2) > 1.5) v.push(jmeno + ' ' + kdy + ': čára je ' + (osa(box) - (t.l + t.r) / 2).toFixed(1) + ' px mimo osu textu');
     if (pod ? b.top < t.bottom - 1 : b.bottom > t.top + 1) v.push(jmeno + ' ' + kdy + ': čára leží přes text (' + Math.round(pod ? t.bottom - b.top : b.bottom - t.top) + ' px)');
     if (Math.min(b.left, n.left) < 0 || Math.max(b.right, n.right) > innerWidth) v.push(jmeno + ' ' + kdy + ': přes okraj obrazovky'); };
   geo('v klidu'); if (Math.abs(osa(nota) - osa(box)) > 1.5) v.push(jmeno + ': nota v klidu není uprostřed (' + (osa(nota) - osa(box)).toFixed(1) + ' px)');
   a.muted = true; nota.click(); for (var i = 0; i < 60 && !(a.currentTime > 0.5); i++) await cekej(100);
   if (a.paused || !(a.currentTime > 0.5)) return v.concat(jmeno + ': hlas po ťuknutí na notu nehraje');
   await cekej(300); if (_SVICKY[p]._stav().stav !== 'jede') v.push(jmeno + ': hlas hraje a čára to neukazuje');
   for (var j = 0; j < 20 && osa(nota) - cara.getBoundingClientRect().left > 22; j++) await cekej(100);
   if (osa(nota) - cara.getBoundingClientRect().left > 22) v.push(jmeno + ': nota za hlasu neodjela doleva');
   var x = parseFloat(getComputedStyle(box.querySelector('.svp-stopa')).getPropertyValue('--p')), q = a.currentTime / a.duration; if (!(x > 0) || Math.abs(x - q) > 0.05) v.push(jmeno + ': světlo je jinde než hlas (' + x + ' proti ' + q.toFixed(3) + ')');
   if (kam) { kam(); await cekej(250); var b2 = cara.getBoundingClientRect(), t2 = ram(text), st = document.elementFromPoint(b2.left + 18, b2.top + 27);
     if (pod ? t2.bottom < innerHeight : t2.top > 60) v.push(jmeno + ': text se neodroloval, přilepení nezměřeno');
     else if (b2.top < 0 || b2.bottom > innerHeight + 1 || !st || !box.contains(st)) v.push(jmeno + ': po odrolování není čára za hlasu vidět (' + Math.round(b2.top) + ' px)'); }
   if (document.documentElement.scrollWidth > innerWidth) v.push(jmeno + ': stránka přetéká do strany'); if (!pod && !kam && box.classList.contains('drzi')) v.push(jmeno + ': podklad čáry svítí, i když text nestojí pod ní');
   a.pause(); return v; };`;

(async () => {
  const { situace, konec, sleep } = await spust(110);
  const vady = []; let mereni = 0;
  const jedna = async (jazyk, pismo, sirka) => {
    const kde = jazyk + ' ' + (pismo || 'běžné') + ' px, šířka ' + sirka + ': ';
    const s = await situace({ ulozena: 3600, profil: { tier: 'premium', lang: jazyk },
      odpoved: (u) => /runar_static_audio/.test(u) ? { telo: [{ rune_name: 'Fehu', lang: jazyk, version: 1, text: DLOUHY, audio_url: '/audio/ritual_en.mp3', ready: true }] } : null });
    await s.c('Emulation.setDeviceMetricsOverride', { width: sirka, height: 700, deviceScaleFactor: 1, mobile: true });
    // Bez dotyku prohlížeč zvuk nepustí, stejně jako iPhone hlas, který dorazil až po ťuknutí: čára to má ukázat bliknutím (2026-12-31)
    const b = await s.ev(`(async () => { var ce = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }, d = document.createElement('div'), o = {}; document.body.appendChild(d);
      d.innerHTML = svickaHtml('zk', '/audio/ritual_en.mp3', { autoplay: true }); svickaNapoj('zk'); var x = document.getElementById('zk-svp'); await ce(1300); o.sam = x.classList.contains('hotov') && !x.classList.contains('jede');
      await ce(1500); svickaPrepni('zk'); await ce(500); o.tuk = x.classList.contains('hotov') && !x.classList.contains('jede'); o.hral = !_SVICKY.zk.a.paused; _SVICKY.zk.zrus(); d.remove(); return o; })()`);
    if (!b || b.hral || !b.sam || !b.tuk) vady.push(kde + 'hlas, který prohlížeč nepustil, čára neukázala ' + JSON.stringify(b));
    for (const type of ['mousePressed', 'mouseReleased']) await s.c('Input.dispatchMouseEvent', { type, x: 195, y: 2, button: 'left', clickCount: 1 });   // bez skutečného dotyku prohlížeč zvuk nepustí
    const r = await s.ev('(async () => {' + MERIC + `
      if (lang !== '${jazyk}') setLang('${jazyk}');
      ${pismo ? `document.documentElement.style.setProperty('--read-size', '${pismo}px');` : ''}
      var o = [], text = ${JSON.stringify(DLOUHY)};
      navodOtevri('guide'); await cekej(450); o.push(await misto('návod', 'nav', document.getElementById('read-guide')));
      navodZalozka('ritual'); await cekej(60); o.push(await misto('BEFORE WE BEGIN', 'rit', document.getElementById('ritual-box'))); navodZavri(); await cekej(400);
      _rodAdmin = function () { return true; }; _rodUkaz('Fehu', text, lang); showAppTab('runeday'); await cekej(80); document.getElementById('rdv-a').src = '/audio/ritual_en.mp3'; await cekej(200);
      o.push(await misto('runa dne', 'rdv', document.querySelector('#rod-cteni .tree-reading-text'), false, function () { document.querySelector('#rod-cteni p:last-child').scrollIntoView({ block: 'end' }); }));
      showAppTab('collection'); for (var j = 0; j < 80 && !_collNacteno; j++) await cekej(50); openCollDetail(RUNES[0]); await cekej(500); poslechKolekce(); _SVICKY.coll.a.pause(); svickaStop('coll'); _SVICKY.coll.a.src = '/audio/ritual_en.mp3'; await cekej(700);
      o.push(await misto('Kolekce', 'coll', document.getElementById('cd-audio-text'), false, function () { window.scrollTo(0, 1e6); })); closeCollDetail(); await cekej(300);
      showAppTab('reading'); document.getElementById('reader-setup').style.display = 'none'; var t = document.getElementById('out-short'); t.textContent = text; t.style.whiteSpace = 'pre-line';
      for (var e = t; e && e.id !== 'apane-reading'; e = e.parentElement) e.style.display = 'block'; document.getElementById('audio-player').classList.add('visible'); _SVICKY.cap.a.src = '/audio/ritual_en.mp3'; await cekej(400);
      o.push(await misto('čtení', 'cap', t, true, function () { t.scrollIntoView({ block: 'start' }); }));
      return o; })()`);
    if (!Array.isArray(r) || r.length !== 5) { vady.push(kde + 'nedoběhlo ' + JSON.stringify(r)); return; }
    mereni += r.length; r.forEach((v) => v.forEach((x) => vady.push(kde + x)));
  };
  const vse = [['en', 0, 390], ['is', 0, 390], ['en', 15, 390], ['is', 21, 320], ['en', 21, 320]];
  await Promise.all(vse.map((x) => jedna(...x).catch((e) => vady.push(x.join(' ') + ' spadlo: ' + (e && e.message)))));
  vady.forEach((v) => console.log('FAIL  ' + v));
  console.log(vady.length ? 'FAIL  přehrávač: ' + vady.length + ' vad' : 'přehrávač: ' + mereni + ' míst (návod, BEFORE WE BEGIN, runa dne, Kolekce, čtení; EN i IS, tři velikosti písma), na ose textu, nic přes text a za hlasu na očích');
  konec(vady.length || !mereni ? 1 : 0);
  await sleep(0);
})();
