// verify_svicka.js — hlas: nota pod runou stojí pořád, přehrávač se vysune z lišty, nic neleží přes text (CODE-tune 2026-12-31).
//
// Proč: owner 2026-12-31 „A nota nemuze prekryvat text“, „stred cisel na caru“, „uplne v pravo krizek na zavreni prehravace“, „mizejici notu nechat kde je“
// (DECISIONS 2026-12-31 (2), (3)); do 2026-12-30 tahle kontrola hlídala svíčku v okraji textu.
// Jak: skutečná appka v prohlížeči, EN i IS, písmo běžné, 15 a 21 px, telefon 390 a 320 px a počítač. Místa: čtení, runa dne, Kolekce, deník (nota
// pod runou + pruh z lišty) a návod s BEFORE WE BEGIN (přehrávač v panelu). Každé v klidu i za hlasu: osa = osa textu, nic přes okraj ani přes
// text, světlo jde s hlasem, zbývající čas za čarou v její výšce; pruh vyjede pod lištu, je neprůsvitný, stránka se posune o jeho výšku, při
// rolování zůstane a křížek vpravo hlas ukončí; čtený řádek po dohrání neuskočí. Hlas, který prohlížeč bez dotyku nepustí, čeká v pruhu a blikne.
// Nota (2027-01-01): při ťuknutí, za hlasu a při čekání se hýbe ta pod runou i ta v pruhu stejně, v klidu a při pauze stojí.
// Neumí: vzhled světla a skutečný telefon. Posun, čekání na hlas a zamčenou obrazovku zkouší verify_telefon.js.
//   node scripts/verify_svicka.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
const VETA = 'Something is still moving under the ice, though nothing on the surface has changed. Two people stand on the bank and wait to see who takes the first step. ';
const DLOUHY = Array(9).fill(VETA.trim()).join('\n\n');
const MERIC = `var cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
 var ram = function (e) { var r = document.createRange(); r.selectNodeContents(e); var q = [].filter.call(r.getClientRects(), function (x) { return x.width && x.height; });
   return { top: Math.min.apply(null, q.map(function (x) { return x.top; })), bottom: Math.max.apply(null, q.map(function (x) { return x.bottom; })), l: e.getBoundingClientRect().left, r: e.getBoundingClientRect().right }; };
 var osa = function (e) { var b = e.getBoundingClientRect(); return b.left + b.width / 2; }, stred = function (e) { var b = e.getBoundingClientRect(); return b.top + b.height / 2; };
 // nota se hýbe všude stejně (owner 2027-01-01, W-52 a hlášení c2eccded): pod runou i v pruhu naráz, jen její kresba, a světlo ji obtéká; v klidu stojí
 var noty = function (p) { return ['-misto', '-pb'].map(function (x) { var e = document.getElementById(p + x); return e && e.querySelector('svg'); }).filter(Boolean); };
 var hybe = function (p, pohyb, jmeno, v, kdy) { var jde = document.getAnimations().filter(function (x) { return /^(nota|svpDech)/.test(x.animationName || ''); }), n = noty(p), ma = function (e, a) { return jde.some(function (x) { return x.effect.target === e && x.animationName === a; }); };
   if (jde.length !== (pohyb ? 2 * n.length : 0) || (pohyb && !n.every(function (e) { return ma(e, pohyb) && ma(e.querySelector('.ob'), pohyb === 'notaBlik' ? 'notaObtec' : 'notaSvetlo'); }))) v.push(jmeno + ': nota se při ' + kdy + ' nehýbe, jak má (' + jde.map(function (x) { return x.animationName; }).join() + ')'); };
 var tukni = function (e, jmeno, v, kdy, p) { e.click(); hybe(p, 'notaBlik', jmeno, v, 'ťuknutí, ' + kdy); };
 // společné za hlasu: hraje, světlo je tam, kde hlas, čas stojí za čarou a v její výšce
 var zaHlasu = async function (jmeno, p, v) { var a = document.getElementById(p + '-a'), stopa = document.querySelector('#' + p + '-sv .svp-stopa'), cas = document.getElementById(p + '-cas');
   for (var i = 0; i < 60 && !(a.currentTime > 0.5 && a.duration > 0); i++) await cekej(100);   // WebKit zná délku někdy až po začátku (2027-01-02)
   if (a.paused || !(a.currentTime > 0.5)) { v.push(jmeno + ': hlas po ťuknutí na notu nehraje'); return false; }
   await cekej(500); hybe(p, 'notaDech', jmeno, v, 'hlasu'); if (_SVICKY[p]._stav().stav !== 'jede') v.push(jmeno + ': hlas hraje a čára to neukazuje');
   var x = parseFloat(getComputedStyle(stopa).getPropertyValue('--p')), q = a.currentTime / a.duration; if (!(x > 0) || Math.abs(x - q) > 0.05) v.push(jmeno + ': světlo je jinde než hlas (' + x + ' proti ' + q.toFixed(3) + ')');
   var r = document.createRange(); r.selectNodeContents(cas); var c = r.getBoundingClientRect(), s = stopa.getBoundingClientRect(), mereno = document.createElement('canvas').getContext('2d'), st = getComputedStyle(cas);
   if (!/^\\d+:\\d\\d$/.test(cas.textContent) || +st.opacity < 0.9) v.push(jmeno + ': zbývající čas chybí (' + cas.textContent + ')');
   if (c.left < s.right + 2) v.push(jmeno + ': čas leží přes čáru'); if (Math.abs((c.top + c.bottom) / 2 - (s.top + s.height / 2)) > 1.5) v.push(jmeno + ': čas je ' + ((c.top + c.bottom) / 2 - (s.top + s.height / 2)).toFixed(1) + ' px mimo výšku čáry');
   return true; };
 // panel návodu: přehrávač stojí v něm
 var panel = async function (jmeno, p, text) { var v = [], box = document.getElementById(p + '-svp'), a = document.getElementById(p + '-a'), nota = document.getElementById(p + '-pb'), cara = document.getElementById(p + '-sv');
   if (!box || !_SVICKY[p]) return [jmeno + ': přehrávač chybí']; var slova = box.parentElement.querySelector('.svp-slova');
   var geo = function (kdy) { var b = cara.getBoundingClientRect(), t = ram(text), n = nota.getBoundingClientRect(), w = ram(slova);
     if (b.width < 200 || b.height < 40) v.push(jmeno + ' ' + kdy + ': čára není vidět (' + Math.round(b.width) + '×' + Math.round(b.height) + ')');
     if (Math.abs(osa(box) - (t.l + t.r) / 2) > 1.5) v.push(jmeno + ' ' + kdy + ': čára je ' + (osa(box) - (t.l + t.r) / 2).toFixed(1) + ' px mimo osu textu');
     if (!slova.textContent || w.bottom > t.top + 1) v.push(jmeno + ' ' + kdy + ': slova u noty leží přes text (' + Math.round(w.bottom - t.top) + ' px)');
     if (Math.min(b.left, n.left) < 0 || Math.max(b.right, n.right) > innerWidth) v.push(jmeno + ' ' + kdy + ': přes okraj obrazovky'); };
   geo('v klidu'); if (Math.abs(osa(nota) - osa(box)) > 1.5) v.push(jmeno + ': nota v klidu není uprostřed (' + (osa(nota) - osa(box)).toFixed(1) + ' px)');
   a.muted = true; tukni(nota, jmeno, v, 'zapnutí', p); if (!await zaHlasu(jmeno, p, v)) return v;
   for (var j = 0; j < 20 && osa(nota) - cara.getBoundingClientRect().left > 22; j++) await cekej(100);
   if (osa(nota) - cara.getBoundingClientRect().left > 22) v.push(jmeno + ': nota za hlasu neodjela doleva');
   geo('za hlasu'); if (box.classList.contains('drzi')) v.push(jmeno + ': podklad čáry svítí, i když text nestojí pod ní'); if (pruhVyska()) v.push(jmeno + ': vysunul se i pruh z lišty');
   tukni(nota, jmeno, v, 'vypnutí', p); await cekej(950); hybe(p, null, jmeno, v, 'pauze'); if (!a.paused) v.push(jmeno + ': druhé ťuknutí hlas nezastavilo'); return v; };
 // místo hlasu pod runou a pruh z lišty; konec = dohraje, když člověk čte níž
 var misto = async function (jmeno, p, text, konec) { var v = [], m = document.getElementById(p + '-misto'), a = document.getElementById(p + '-a'), nad = m && m.querySelector('svg'), sl = m && m.querySelector('.nota-slova'), pruh = document.querySelector('.nota-pruh-in'), lista = document.querySelector('.nav-rada') || document.querySelector('.topbar');
   if (!m || !_SVICKY[p]) return [jmeno + ': nota pod runou chybí']; window.scrollTo(0, 0); await cekej(120);
   var geo = function (kdy) { var b = m.getBoundingClientRect(), t = ram(text), w = ram(sl), vis = getComputedStyle(m).visibility;
     if (b.height < 44 || b.width < 200 || vis !== 'visible') v.push(jmeno + ' ' + kdy + ': nota pod runou není vidět (' + Math.round(b.width) + '×' + Math.round(b.height) + ' ' + vis + ')');
     if (Math.abs(osa(m) - (t.l + t.r) / 2) > 1.5 || Math.abs(osa(nad) - osa(m)) > 1.5) v.push(jmeno + ' ' + kdy + ': nota je ' + (osa(nad) - (t.l + t.r) / 2).toFixed(1) + ' px mimo osu textu');
     if (Math.max(b.bottom, w.bottom) > t.top + 1) v.push(jmeno + ' ' + kdy + ': nota se slovy leží přes text (' + Math.round(Math.max(b.bottom, w.bottom) - t.top) + ' px)');
     if (sl.scrollWidth > sl.clientWidth + 1 || b.left < 0 || b.right > innerWidth) v.push(jmeno + ' ' + kdy + ': slova u noty se nevejdou (' + sl.scrollWidth + ' z ' + sl.clientWidth + ')');
     if (document.documentElement.scrollWidth > innerWidth) v.push(jmeno + ' ' + kdy + ': stránka přetéká do strany'); return b.top; };
   var y0 = geo('v klidu'); if (pruhVyska() || getComputedStyle(pruh.parentElement).visibility !== 'hidden') v.push(jmeno + ': pruh je venku, i když nic nehraje');
   hybe(p, null, jmeno, v, 'klidu'); svickaTvor(p); await cekej(60); hybe(p, 'notaCeka', jmeno, v, 'čekání na hlas'); _SVICKY[p].reset(); await cekej(450); hybe(p, null, jmeno, v, 'klidu po čekání');
   a.muted = true; tukni(m, jmeno, v, 'zapnutí', p); if (!await zaHlasu(jmeno, p, v)) return v; await cekej(250);
   var y1 = geo('za hlasu'), r = pruh.getBoundingClientRect(), n = document.getElementById(p + '-pb'), k = document.getElementById('nota-zavri'), kr = k.getBoundingClientRect(), naMiste = function (e) { var x = document.elementFromPoint(osa(e), stred(e)); return !!x && e.contains(x); };
   if (Math.abs(y1 - y0 - 48) > 1.5) v.push(jmeno + ': nota se za hlasu posunula o ' + (y1 - y0).toFixed(1) + ' px místo o výšku pruhu');
   if (Math.abs(r.bottom - _podListou()) > 2 || Math.abs(r.height - 48) > 1) v.push(jmeno + ': pruh nestojí pod lištou (' + Math.round(r.top) + '–' + Math.round(r.bottom) + ', lišta s pruhem ' + _podListou() + ')');
   if (!naMiste(n) || !naMiste(k)) v.push(jmeno + ': v pruhu nejde ťuknout na notu nebo na křížek'); if (/rgba\\(.*, ?0(\\.\\d+)?\\)|transparent/.test(getComputedStyle(pruh).backgroundColor)) v.push(jmeno + ': pruh je průsvitný');
   if (kr.width < 44 || kr.height < 44 || (innerWidth < 700 && innerWidth - kr.right > 1) || kr.left < document.getElementById(p + '-cas').getBoundingClientRect().right - 1) v.push(jmeno + ': křížek nestojí úplně vpravo (' + Math.round(kr.left) + '–' + Math.round(kr.right) + ')');
   await cekej(700); tukni(n, jmeno + ' v pruhu', v, 'vypnutí', p); await cekej(1000); hybe(p, null, jmeno, v, 'pauze'); tukni(n, jmeno + ' v pruhu', v, 'zapnutí', p); await cekej(1000); tukni(m, jmeno, v, 'vypnutí', p); await cekej(1000); tukni(m, jmeno, v, 'zapnutí', p); await cekej(300);
   window.scrollTo(0, 400); await cekej(250); if (ram(text).top >= y1) v.push(jmeno + ': text se neodroloval, přilepení nezměřeno'); else if (!naMiste(n)) v.push(jmeno + ': po odrolování není pruh vidět');
   if (konec) { var t0 = ram(text).top; a.dispatchEvent(new Event('ended')); a.pause(); for (var i = 0; i < 60 && pruhVyska(); i++) await cekej(50); var hned = ram(text).top - t0; await cekej(500); var pak = ram(text).top - t0;
     if (pruhVyska()) v.push(jmeno + ': pruh se po dohrání nezasunul'); if (Math.abs(hned) > 2 || Math.abs(pak) > 2) v.push(jmeno + ': čtený řádek po dohrání uskočil (' + hned.toFixed(1) + ', pak ' + pak.toFixed(1) + ' px)');
     window.scrollTo(0, 0); await cekej(100); m.click(); await cekej(600); }
   window.scrollTo(0, 0); await cekej(100); k.click(); await cekej(550);
   if (!a.paused || a.currentTime > 0.1 || pruhVyska() || getComputedStyle(pruh.parentElement).visibility !== 'hidden') v.push(jmeno + ': křížek hlas neukončil nebo pruh nezasunul');
   if (Math.abs(geo('po křížku') - y0) > 1.5) v.push(jmeno + ': po křížku nota nestojí tam, kde byla'); return v; };`;

(async () => {
  const { situace, konec, sleep } = await spust(170);
  const vady = []; let mereni = 0, vynechano = 0;
  const jedna = async (jazyk, pismo, sirka) => {
    const kde = jazyk + ' ' + (pismo || 'běžné') + ' px, šířka ' + sirka + ': ';
    const s = await situace({ ulozena: 3600, profil: { tier: 'premium', lang: jazyk },
      odpoved: (u) => /runar_static_audio/.test(u) ? { telo: [{ rune_name: 'Fehu', lang: jazyk, version: 1, text: DLOUHY, audio_url: '/audio/ritual_en.mp3', ready: true }] } : null });
    await s.c('Emulation.setDeviceMetricsOverride', { width: sirka, height: 700, deviceScaleFactor: 1, mobile: sirka < 800 });
    // Bez dotyku prohlížeč zvuk nepustí, stejně jako iPhone hlas, který dorazil až po ťuknutí: pruh zůstane venku a nota sama blikne (2026-12-31, 2027-01-01)
    const b = await s.ev(`(async () => { var ce = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }, o = {}; _rodAdmin = function () { return true; }; _rodUkaz('Fehu', 'Text.', lang); showAppTab('runeday'); await ce(200);
      svickaTvor('rdv'); document.getElementById('rdv-a').src = '/audio/ritual_en.mp3'; svickaHotovo('rdv'); await ce(600); var x = document.getElementById('rdv-svp'), S = _SVICKY.rdv; for (var i = 0; i < 100 && !(o.ceka = ceka_()) && S.a.paused; i++) await ce(50); function ceka_() { return S._stav().stav === 'stoji' && x.classList.contains('hotov') && pruhVyska() > 0 && document.getAnimations().some(function (q) { return q.animationName === 'notaBlik' && q.effect.target === x.querySelector('.svp-nota svg'); }); } o.hral = !S.a.paused;
      svickaStop('rdv'); return o; })()`);
    if (process.env.RUNAR_PROHLIZEC && b && b.hral) vynechano++;   // zkušební WebKit a Firefox pustí zvuk i bez ťuknutí, skutečný iPhone ne
    else if (!b || b.hral || !b.ceka) vady.push(kde + 'hlas, který prohlížeč nepustil, nečeká v pruhu ' + JSON.stringify(b));
    for (const type of ['mousePressed', 'mouseReleased']) await s.c('Input.dispatchMouseEvent', { type, x: 195, y: 2, button: 'left', clickCount: 1 });   // bez skutečného dotyku prohlížeč zvuk nepustí
    const r = await s.ev('(async () => {' + MERIC + `
      if (lang !== '${jazyk}') setLang('${jazyk}');
      ${pismo ? `document.documentElement.style.setProperty('--read-size', '${pismo}px');` : ''}
      var o = [], text = ${JSON.stringify(DLOUHY)};
      navodOtevri('guide'); await cekej(450); o.push(await panel('návod', 'nav', document.getElementById('read-guide')));
      navodZalozka('ritual'); await cekej(60); o.push(await panel('BEFORE WE BEGIN', 'rit', document.getElementById('ritual-box'))); navodZavri(); await cekej(400);
      _rodUkaz('Fehu', text, lang); showAppTab('runeday'); await cekej(80); _SVICKY.rdv.a.src = '/audio/ritual_en.mp3'; await cekej(200);
      o.push(await misto('runa dne', 'rdv', document.querySelector('#rod-cteni .tree-reading-text')));
      showAppTab('collection'); for (var j = 0; j < 80 && !_collNacteno; j++) await cekej(50); openCollDetail(RUNES[0]); await cekej(700); _SVICKY.coll.a.muted = true; _SVICKY.coll.a.src = '/audio/ritual_en.mp3'; await cekej(200);
      o.push(await misto('Kolekce', 'coll', document.getElementById('cd-shape'))); if (${sirka} < 1000) closeCollDetail(); await cekej(300);
      showAppTab('journal'); await loadJournal(); renderJournal([{ id: 'j1', rune_name: 'Kenaz', rune_glyph: 'ᚲ', lang: lang, short_text: text, deep_text: '', area: null, note: null, drawn_at: new Date().toISOString() }]); otevriZaznam('cj1'); await cekej(400); _SVICKY.jv.a.src = '/audio/ritual_en.mp3'; await cekej(200);
      o.push(await misto('deník', 'jv', document.querySelector('#journal-open .layer1 p, #journal-open .layer1 .tree-reading-text, #journal-open .layer1 .ltxt')));
      showAppTab('reading'); document.getElementById('reader-setup').style.display = 'none'; var t = document.getElementById('out-short'); t.textContent = text; t.style.whiteSpace = 'pre-line';
      for (var e = t; e && e.id !== 'apane-reading'; e = e.parentElement) e.style.display = 'block'; _hdr = { lblId: 'layer1-lbl', runes: [RUNES[5]], single: true }; _paintReadingHeader(); _hlasMisto(true); _SVICKY.cap.a.src = '/audio/ritual_en.mp3'; await cekej(400);
      o.push(await misto('čtení', 'cap', t, true));
      return o; })()`);
    if (!Array.isArray(r) || r.length !== 6) { vady.push(kde + 'nedoběhlo ' + JSON.stringify(r)); return; }
    mereni += r.length; r.forEach((v) => v.forEach((x) => vady.push(kde + x)));
  };
  const vse = [['en', 0, 390], ['is', 0, 390], ['en', 15, 390], ['is', 21, 320], ['en', 21, 320], ['is', 0, 1280]];
  await Promise.all(vse.map((x) => jedna(...x).catch((e) => vady.push(x.join(' ') + ' spadlo: ' + (e && e.message)))));
  vady.forEach((v) => console.log('FAIL  ' + v));
  if (vynechano) console.log('VYNECHÁNO  hlas, který prohlížeč nepustil: ' + process.env.RUNAR_PROHLIZEC + ' ho pustil i bez ťuknutí');
  console.log(vady.length ? 'FAIL  přehrávač: ' + vady.length + ' vad' : 'přehrávač: ' + mereni + ' míst (návod, BEFORE WE BEGIN, runa dne, Kolekce, deník, čtení; EN i IS, tři velikosti písma, telefon i počítač): nota pod runou stojí, pruh vyjede z lišty, nic přes text');
  konec(vady.length || !mereni ? 1 : 0);
  await sleep(0);
})();
