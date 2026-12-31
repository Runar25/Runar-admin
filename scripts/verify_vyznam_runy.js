// verify_vyznam_runy.js — význam runy po ťuknutí na kámen: jedna scéna všude, slova se vždy vejdou (CODE-tune 2026-12-30).
//
// Proč: DECISIONS 2026-12-30 (5). Do té doby měl význam tři podoby a okno zakrývalo čtení (hlášení 3e976e7b, 38c393a0). Owner: „at to mame vsude
// stejne“, „nemelo by to pretekat. automaticky zmenit velikost pisma?“. Skutečná appka v prohlížeči, relace vymyšlená, nic neodejde ven.
// (A) 25 run, EN i IS, šířky 320 / 390 / 1200, písmo „Aa“ nejmenší, běžné a největší: slova nejsou vyšší než kámen, nic nevyčnívá ze scény, kámen
//     slova nepřekrývá, skupina stojí uprostřed a text pod ní začíná až pod scénou · (B) výklady: vystoupí jen ťuknutá, jméno a místo pod ní, druhé
//     ťuknutí vrátí všechny přesně na místo; kameny se v klidu nepřekrývají (76737b42) · (C) na všech pěti místech táž scéna i rada, obojí jen do prvního ťuknutí · (D) ‹ BACK a zpět telefonu
//     zavřou napřed význam, pak teprve odejdou · (E) životní runa: slovo rozsvítí místo v textu, původ je pod řádkem se šipkou, ne pod „?“ ·
//     (F) za hlasu výkladu se význam neotvírá a otevřený se zavře · (G) kámen je tlačítko se stavem, ovládá se i klávesnicí.
// Netvrdí nic o skutečném telefonu ani o tom, jestli je pohyb hezký.
//   node scripts/verify_vyznam_runy.js [--foto <složka>]
'use strict';
const fs = require('fs'), path = require('path');
const { spust } = require('./utils/appka_situace.js');
const FOTO = process.argv.indexOf('--foto') > 0 ? process.argv[process.argv.indexOf('--foto') + 1] : '';
const POMOC = `window.__n = 0; callProxy = async function () { window.__n++; return { text: window.__text || 'The light holds. What do you see?\\n\\n✦ A thought.', reading_id: 'id-1', model: 'x' }; };
  loadJournal = function () {}; syncFreeBalance = async function () {}; window.fetchUserProfile = async function () {}; userCredits = 50;
  window.vid = function (e) { e = typeof e === 'string' ? document.querySelector(e) : e; return !!e && e.getClientRects().length > 0; };
  window.spi = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  // míry otevřené scény; koren = obal, ve kterém se hledá
  window.mira = function (koren) { var v = document.querySelector(koren + ' .vyz-ote'); if (!v) return null; var g = v.querySelector('.vyz-on'), s = v.querySelector('.vyz-slova'), R = function (e) { return e.getBoundingClientRect(); };
    var V = R(v), G = R(g), S = R(s), n = parseFloat(getComputedStyle(s).fontSize);
    return { slova: s.textContent, vyssi: S.height - G.height, vlevo: G.left - V.left, vpravo: V.right - S.right, mezera: S.left - G.right, stred: (G.left + S.right) / 2 - (V.left + V.right) / 2, svisle: Math.abs((G.top + G.bottom) - (S.top + S.bottom)) / 2,
      nahore: G.top - V.top, dole: V.bottom - G.bottom, kamen: G.width, pismo: n, videt: [].filter.call(v.querySelectorAll('.rlbl-glyph'), function (x) { return getComputedStyle(x).opacity === '1'; }).length }; };
  window.zle = function (m) { return !m || !m.slova ? 'nic' : m.vyssi > 1 ? 'slova vyšší než kámen o ' + m.vyssi.toFixed(1) : m.vlevo < -0.5 || m.vpravo < -0.5 ? 'vyčnívá ' + m.vlevo.toFixed(1) + '/' + m.vpravo.toFixed(1)
    : m.mezera < 12 ? 'kámen u slov ' + m.mezera.toFixed(1) : Math.abs(m.stred) > 1.5 ? 'mimo střed ' + m.stred.toFixed(1) : m.svisle > 1.5 ? 'svisle vedle ' + m.svisle.toFixed(1) : m.nahore < 0 || m.dole < 0 ? 'kámen ven ze scény' : m.pismo < 10 ? 'písmo ' + m.pismo : m.videt !== 1 ? 'vidět kamenů ' + m.videt : ''; };`;
const CTENI = `showAppTab('reading'); startReading(); document.querySelectorAll('#reader-grid .rb')[5].click(); await readRune(); await spi(300);`;
const RUNA = (id, rezim, kolik) => ({ id, rune_name: rezim, rune_glyph: '✦', lang: 'en', area: 'spread', short_text: ['ᚷ GEBO', 'ᛗ MANNAZ', 'ᛈ PERTH', '○ BLANK', 'ᚹ WUNJO'].slice(0, kolik).join(' · '), deep_text: 'Text.', drawn_at: new Date().toISOString() });

(async () => {
  const { situace, konec, zkousky } = await spust(110);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  // klid = bez pohybu (omezený pohyb v systému): měří se konečné rozmístění hned po ťuknutí
  const nova = async (sirka, klid) => { const s = await situace({ ulozena: 3600, profil: { tier: 'standard' } });
    await s.c('Emulation.setDeviceMetricsOverride', { width: sirka, height: 844, deviceScaleFactor: FOTO ? 2 : 1, mobile: sirka < 700 });
    if (klid) await s.c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await s.az(`!document.documentElement.classList.contains('uvod')`, 6000);
    await s.ev(POMOC + '1'); s.beh = (k) => s.ev('(async () => {' + k + '})()');
    s.foto = async (n) => { if (!FOTO) return; const r = await s.c('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(FOTO, n + '.png'), Buffer.from(r.data, 'base64')); };
    return s; };
  const pust = zkousky(ok);

  await Promise.all([
    pust('(A)', async () => {
      const vady = []; let n = 0, malo = 99;
      await Promise.all([320, 390, 1200].map(async (sirka) => {
        const s = await nova(sirka, true);
        const r = await s.beh(CTENI + `var out = [], n = 0, malo = 99; for (var L of ['en', 'is']) for (var aa of [15, 0, 21]) { lang = L; aa ? document.documentElement.style.setProperty('--read-size', aa + 'px') : document.documentElement.style.removeProperty('--read-size');
          for (var r of RUNES) { _hdr.runes = [r]; _paintReadingHeader(); document.querySelector('#layer1-lbl .rlbl-glyph').click(); n++; var m = mira('#layer1-lbl'), z = zle(m);
            if (m) malo = Math.min(malo, m.pismo); var pod = document.querySelector('#layer1-lbl .tema-jmeno').getBoundingClientRect().top - document.querySelector('#layer1-lbl .vyz').getBoundingClientRect().bottom; if (!z && pod < 0) z = 'jméno pod scénou zakryté';
            if (z) out.push([L, aa, r.n, z].join(' ')); vyznamZavri(); } } return { out: out, n: n, malo: malo, sirka: innerWidth };`);
        if (r.EXC) { vady.push(r.EXC); return; }
        n += r.n; malo = Math.min(malo, r.malo); r.out.forEach((x) => vady.push(sirka + ' ' + x));
      }));
      ok('(A) slova se vejdou vedle kamene: ' + n + ' měření, nejmenší písmo ' + malo.toFixed(1) + ' px', n === 450 && !vady.length, { n, vad: vady.length, prvni: vady.slice(0, 6) });
    }),
    pust('(B) (F)', async () => {
      const s = await nova(390, true), vady = [];
      for (const [rezim, kolik] of [['norns', 3], ['kriz', 5], ['horseshoe', 7], ['yggdrasil', 9]]) {
        const r = await s.beh(`showAppTab('reading'); resetReader(); startReading(); window.__n = 0; _setSpreadMode('${rezim}'); window.__text = JSON.stringify(RUNES.slice(3, ${3 + kolik}).map(function (r) { return { rune: r.n, text: 'Words about ' + r.n + '.' }; }));
          var k = document.querySelectorAll('#reader-grid .rb'); for (var x = 3; x < ${3 + kolik}; x++) { k[x].click(); await readRune(); } if (!window.__n) await readRune(); await spi(400);
          var H = '#' + _SPREAD_LBL['${rezim}'], kam = document.querySelectorAll(H + ' .rlbl-glyph'), mista = [].map.call(kam, function (g) { var q = g.getBoundingClientRect(); return Math.round(q.left) + ',' + Math.round(q.top - kam[0].closest('.vyz').getBoundingClientRect().top); }).join(' '), z = [];
          for (var i = 0; i < kam.length; i++) { kam[i].click(); var m = mira(H), c = zle(m), pod = document.querySelector(H + ' .vyz-pod'), J = rnSplit(RUNES[3 + i]).name;
            if (!c && pod.textContent.indexOf(J) !== 0) c = 'pod kamenem není jméno: ' + pod.textContent; if (!c && pod.querySelector('.vyz-misto').textContent !== _vtMisto(i)) c = 'místo chybí'; if (!c && !document.querySelector('.rseg[data-seg="' + i + '"].on')) c = 'část textu nesvítí';
            if (!c && kam[i].getAttribute('aria-expanded') !== 'true') c = 'stav tlačítka'; if (c) z.push(i + 1 + ' ' + c); if (i < kam.length - 1) kam[i].click(); }
          kam[i - 1].click(); await spi(600); var po = [].map.call(kam, function (g) { var q = g.getBoundingClientRect(); return Math.round(q.left) + ',' + Math.round(q.top - kam[0].closest('.vyz').getBoundingClientRect().top); }).join(' ');
          var K = [].map.call(document.querySelectorAll(H + ' .rlbl-stone'), function (x) { return x.getBoundingClientRect(); }), mez = 99;
          K.forEach(function (p, i) { K.forEach(function (q, j) { if (i !== j && q.top > p.top && Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && q.top - p.bottom < mez) mez = q.top - p.bottom; }); }); if (mez < 1) z.push('kameny přes sebe ' + mez.toFixed(1));
          return { n: kam.length, z: z, zpet: po === mista, ote: vyznamOtevreny(), sviti: document.querySelectorAll('.rseg.on').length };`);
        if (r.EXC || r.n !== kolik || r.z.length || !r.zpet || r.ote || r.sviti) vady.push([rezim, r]);
        if (FOTO) { await s.beh(`window.scrollTo(0, 0); document.querySelectorAll('#${{ norns: 's3-norns-lbl', kriz: 's5-kriz-lbl', horseshoe: 's7-horseshoe-lbl', yggdrasil: 's9-yggdrasil-lbl' }[rezim]} .rlbl-glyph')[1].click(); await spi(100); return 1;`); await s.foto('vyklad-' + rezim); await s.ev('vyznamZavri(); 1'); }
      }
      ok('(B) čtyři výklady: vystoupí jen ťuknutá, pod ní jméno a místo, její část svítí a druhé ťuknutí vrátí kameny na místo', !vady.length, vady);
      const f = await s.beh(`var a = document.getElementById('cap-a'), H = '#s9-yggdrasil-lbl', k = document.querySelectorAll(H + ' .rlbl-glyph'); k[2].click(); var pred = vyznamOtevreny();
        Object.defineProperty(a, 'duration', { get: function () { return 90; }, configurable: true }); Object.defineProperty(a, 'paused', { get: function () { return false; }, configurable: true }); _vtKrok(); var zaHlasu = vyznamOtevreny(); k[4].click(); return { pred: pred, zaHlasu: zaHlasu, po: vyznamOtevreny() };`);
      ok('(F) hlas výkladu význam zavře a ťuknutí za hlasu ho neotevře', f.pred && !f.zaHlasu && !f.po, f);
      // (H) tvar výkladu drží nahoře, jen když hlas opravdu hraje (owner 2026-12-30, T-46); po hlasu čtený řádek neuskočí
      const h = await s.beh(`var a = document.getElementById('cap-a'), H = document.getElementById('s9-yggdrasil-lbl'), hraje = false, cas = 30; Object.defineProperty(a, 'paused', { get: function () { return !hraje; }, configurable: true });
        Object.defineProperty(a, 'currentTime', { get: function () { return cas; }, set: function () {}, configurable: true }); document.querySelectorAll('.rseg').forEach(function (x) { x.textContent = new Array(12).join(x.textContent + ' '); });
        var lista = document.querySelector('#s9-yggdrasil-lbl').style.top, kde = async function (y) { window.scrollTo(0, y); await spi(250); return Math.round(H.getBoundingClientRect().top); }, strop = parseFloat(getComputedStyle(H).top);
        _vtKonec(); _vtNapoj(a); await spi(200); var klid = await kde(900), podklad = getComputedStyle(H).backgroundColor;
        hraje = true; a.dispatchEvent(new Event('play')); await spi(900); strop = _podListou(); var zaHlasu = Math.round(H.getBoundingClientRect().top), bg = getComputedStyle(H).backgroundColor;
        hraje = false; a.dispatchEvent(new Event('pause')); await spi(250); var pauza = Math.round(H.getBoundingClientRect().top);
        hraje = true; a.dispatchEvent(new Event('play')); await spi(900); var zas = Math.round(H.getBoundingClientRect().top);
        var s = [].filter.call(document.querySelectorAll('.rseg'), function (x) { return x.getClientRects().length; })[5], y0 = s.getBoundingClientRect().top, vyska = H.offsetHeight; hraje = false; a.dispatchEvent(new Event('pause')); a.dispatchEvent(new Event('ended')); var hned = s.getBoundingClientRect().top - y0; await spi(500); cas = 0; a.dispatchEvent(new Event('timeupdate')); await spi(50);   // přehrávač se po konci vrátí na začátek
        var maly = H.classList.contains('vt-hraje'), potom = Math.round((s.getBoundingClientRect().top - y0) * 10) / 10, narostl = H.offsetHeight - vyska; cas = 30; hraje = true; a.dispatchEvent(new Event('play')); await spi(100); var zase = H.classList.contains('vt-hraje'); hraje = false; cas = 0; a.dispatchEvent(new Event('pause')); await spi(50);   // křížek pruhu: pauza a začátek naráz
        return { maly: maly, krizek: zase && !H.classList.contains('vt-hraje'), strop: strop, klid: klid, zaHlasu: zaHlasu, pauza: pauza, zas: zas, bezPodkladu: podklad === 'rgba(0, 0, 0, 0)', podkladHlas: bg !== 'rgba(0, 0, 0, 0)', narostl: narostl, hned: Math.round(hned * 10) / 10, potom: potom, sviti: document.querySelectorAll('.rseg.on').length };`);
      ok('(H) tvar výkladu drží nahoře, jen když hlas hraje; pauza ho pustí, po hlasu i po křížku text neuskočí a tvar je velký', !h.EXC && h.krizek && h.klid < 0 && h.bezPodkladu && h.strop > 100 && Math.abs(h.zaHlasu - h.strop) <= 1 && h.podkladHlas && h.pauza < 0 && Math.abs(h.zas - h.strop) <= 1
        && h.narostl > 40 && !h.maly && Math.abs(h.hned) <= 2 && Math.abs(h.potom) <= 2 && !h.sviti, h);
    }),
    pust('(C) (D) (G)', async () => {
      const s = await nova(390, false), UMI = `localStorage.removeItem('runar_rune_tapped'); document.body.classList.remove('knows-rune');`;
      const rada = (k) => `(function () { var e = document.querySelector('${k}'); return { rada: vid(e.querySelector('.runa-rada')) && getComputedStyle(e.querySelector('.runa-rada')).visibility === 'visible' && e.querySelector('.runa-rada').textContent, lesk: [].filter.call(e.querySelectorAll('.lesk'), vid).length, kamenu: e.querySelectorAll('.rlbl-glyph').length }; })()`;
      const mista = [
        ['čtení', '#layer1-lbl', UMI + CTENI],
        ['životní runa', '#tree-tema', UMI + `_lifeRuneText = 'Kenaz is the torch. Its fire stays small.'; _lifeRuneLang = 'en'; showAppTab('liferune'); await spi(200); _showTreeReading(RUNES[5], false); for (var e = document.getElementById('tree-reading-exists'); e && e !== document.body; e = e.parentNode) if (e.style.display === 'none') e.style.display = ''; await spi(100);`],
        ['runa dne', '#rod-result', UMI + `showAppTab('runeday'); await spi(200); _rodUkaz('Kenaz', 'In the dark, a thing is free to be any size.', 'en'); await spi(200);`],
        ['záznam deníku', '#journal-open', UMI + `renderJournal([{ id: 'd1', rune_name: 'Kenaz', rune_glyph: 'ᚲ', lang: 'en', short_text: 'The light holds.', deep_text: '', area: null, drawn_at: new Date().toISOString() }, ${JSON.stringify(RUNA('d2', 'KRIZ', 5))}]); showAppTab('journal'); otevriZaznam('cd1'); await spi(300);`],
        ['výklad v deníku', '#journal-open', UMI + `otevriZaznam('cd2'); await spi(300);`],
      ], vady = [];
      for (const [nazev, koren, kod] of mista) {
        const a = await s.beh(kod + `return ${rada(koren)};`); await s.foto('1-' + nazev);
        const vice = nazev === 'výklad v deníku', ceka = vice ? 'Tap a rune for its meaning.' : 'Tap the rune for its meaning.';
        const b = await s.beh(`var g = document.querySelector('${koren} .rlbl-glyph'); g.click(); await spi(700); var m = mira('${koren}'); return { z: zle(m), okno: document.querySelectorAll('.rune-pop,.tema-vyznam,.vt-vyznam').length, umi: localStorage.getItem('runar_rune_tapped'), zpet: vid('#nav-back') };`); await s.foto('2-' + nazev);
        const d = await s.beh(`var t0 = activeAppTab; document.querySelector('#nav-back').click(); await spi(700); return { zavreno: !vyznamOtevreny(), tab: activeAppTab === t0 && vid('${koren} .rlbl-glyph'), po: ${rada(koren)} };`);
        const f = await s.beh(`document.querySelector('${koren} .rlbl-glyph').click(); await spi(700); var o = vyznamOtevreny(); history.back(); await spi(900); return { o: o, zavreno: !vyznamOtevreny(), videt: vid('${koren} .rlbl-glyph') };`);
        if (a.EXC || a.rada !== ceka || a.lesk !== a.kamenu || b.EXC || b.z || b.okno || b.umi !== '1' || !b.zpet) vady.push([nazev, a, b]);
        if (d.EXC || !d.zavreno || !d.tab || d.po.rada || d.po.lesk) vady.push([nazev + ' ‹ BACK', d]);
        if (f.EXC || !f.o || !f.zavreno || !f.videt) vady.push([nazev + ' zpět telefonu', f]);
      }
      ok('(C) (D) na pěti místech táž scéna, světlo a rada jen do prvního ťuknutí; ‹ BACK i zpět telefonu zavřou napřed význam', !vady.length, vady);
      const g = await s.beh(`showAppTab('reading'); await spi(500); var k = document.querySelector('#layer1-lbl .rlbl-glyph'); k.focus(); return { tag: k.tagName, stav: k.getAttribute('aria-expanded'), jm: k.getAttribute('aria-label'), ostri: document.activeElement === k };`);
      await s.c('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' }); await s.c('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
      const g2 = await s.beh(`await spi(600); return { ote: vyznamOtevreny(), stav: document.querySelector('#layer1-lbl .rlbl-glyph').getAttribute('aria-expanded') };`);
      ok('(G) kámen je tlačítko se jménem a stavem, Enter význam otevře', g.tag === 'BUTTON' && g.stav === 'false' && /meaning/.test(g.jm) && g.ostri && g2.ote && g2.stav === 'true', [g, g2]);
    }),
    pust('(E)', async () => {
      const s = await nova(390, true);
      const e = await s.beh(`_lifeRuneText = 'Isa is ice. Its stillness holds. Then it ends.'; _lifeRuneLang = 'en'; showAppTab('liferune'); await spi(200); _showTreeReading(RUNES[10], false); for (var x = document.getElementById('tree-reading-exists'); x && x !== document.body; x = x.parentNode) if (x.style.display === 'none') x.style.display = '';
        document.querySelector('#tree-tema .rlbl-glyph').click(); var w = document.querySelectorAll('#tree-tema button.vyz-slovo'), i = [].findIndex.call(w, function (b) { return b.textContent === 'stillness'; }); w[i].click();
        var hl = (document.querySelector('#tree-reading-text .kw-hl') || {}).textContent, drzi = vyznamOtevreny(), dosah = w[i].getBoundingClientRect(), nahore = document.elementFromPoint(dosah.left + 10, dosah.top + dosah.height / 2); w[i].click(); var zhas = !document.querySelector('.kw-hl');
        var b = document.querySelector('.odkud[aria-expanded]'), p = document.getElementById('tree-odkud-text'), o = [vid(p)]; b.click(); o.push(vid(p) && p.textContent === t('tree_lr_origin')); b.click(); o.push(vid(p));
        return { n: w.length, hl: hl, drzi: drzi, dosah: !!nahore && !!nahore.closest('.vyz-slovo'), zhas: zhas, puvod: o, otaznik: document.querySelectorAll('#tree-tema .hint-tgl').length, pod: b.getBoundingClientRect().top > document.getElementById('tree-reading-text').getBoundingClientRect().top };`);
      ok('(E) životní runa: slovo vedle kamene rozsvítí místo v textu, druhé ťuknutí zhasne; původ je pod řádkem se šipkou', e.n >= 3 && e.hl === 'stillness' && e.drzi && e.dosah && e.zhas && e.puvod.join() === 'false,true,false' && !e.otaznik && e.pod, e);
    }),
  ]);
  res.sort((a, b) => a.slice(6).localeCompare(b.slice(6))).forEach((r) => console.log(r));
  const f = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(f ? 'FAIL  význam runy: ' + f + ' z ' + res.length + ' zkoušek' : 'OK    význam runy: jedna scéna všude a slova se vejdou (' + res.length + ' zkoušek)');
  konec(f ? 1 : 0);
})();
