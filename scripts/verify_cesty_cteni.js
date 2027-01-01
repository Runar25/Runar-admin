// verify_cesty_cteni.js — cesty kolem čtení, na kterých se člověk zasekl nebo dostal něco cizího (CODE-tune 2026-12-30).
//
// Proč: kolo hledání děr 2026-12-30 (owner „pokračuj v hledání dalších děr a oprav je“). Skutečná appka v prohlížeči, relace vymyšlená, odpovědi
// serveru podvržené (nic neodejde ven, model se nevolá).
// (A) jedno čtení zdarma: výklad bez kreditů se řekne u volby, ‹ BACK a BEGIN pustí jednu runu · (B) odmítnuté okno „mluvit znovu“ neuloží jazyk ·
// (C) nové čtení v druhém jazyce selže: vrátí se původní celé · (D) přepnutí mezi dvěma jazyky vrátí i myšlenku, Ask a správné id čtení ·
// (E) kdo nemá na další čtení, přepne jazyk bez okna · (F) START OVER zastaví hlas · (G) odchod a návrat během psaní životní runy ·
// (H) tah „Let the runes decide“ nejde přečíst dřív, než skončí, a klepnutí na kámen ho zruší · (I) plný výklad: další kámen nezablokuje HEAR ·
// (J) volby jsou tlačítka se stavem · (K) přepínač upozornění po selhání ukáže vypnuto · (L) hlášení řekne „Sent“, až když je v databázi ·
// (M) hlas vyžádaný před přepnutím jazyka nehraje přes jiný text a po návratu jde pustit · (N) včerejší runa dne po půlnoci zmizí i při ťuknutí na záložku ·
// (O) runa dne: hlas starého textu nehraje přes nový ani po odchodu ze záložky.
// Netvrdí nic o tom, co odpoví server, ani o vzhledu.
//   node scripts/verify_cesty_cteni.js
'use strict';
const { spust } = require('./utils/appka_situace.js');
// čtení z podvržené odpovědi: text a id podle jazyka, za textem řádek myšlenky ✦
const PROXY = `window.__n = 0; window.__chyba = null; callProxy = async function (s, p, m, a, b, j, mode) { window.__n++; if (window.__chyba) return { error: window.__chyba };
  if (mode === 'ask') return { text: 'Answer ' + lang + '.', ask_saved: true }; return { text: 'Reading ' + lang + '.\\n\\n✦ Thought ' + lang + '.', reading_id: 'id-' + lang, model: 'x' }; };
  loadJournal = function () {}; syncFreeBalance = async function () {}; window.fetchUserProfile = async function () {}; `;
const CTENI = `showAppTab('reading'); startReading(); document.querySelectorAll('#reader-grid .rb')[0].click(); await readRune();`;
const VIDET = `window.vid = function (i) { var e = document.getElementById(i); return !!e && e.getClientRects().length > 0; }; window.txt = function (i) { return (document.getElementById(i) || {}).textContent || ''; };`;

(async () => {
  const { situace, konec, sleep, zkousky } = await spust(100);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const SEEKER = { tier: 'rune_seeker', free_balance: 1, credits_balance: 0, is_tester: false };
  const nova = async (profil) => { const s = await situace({ ulozena: 3600, profil }); await s.ev(VIDET + PROXY + '1'); s.beh = (k) => s.ev('(async () => {' + k + '})()'); return s; };
  // Jedna spadlá situace je nález té situace, ne konec ostatních.
  const pust = zkousky(ok);

  await Promise.all([
    pust('(A) (I)', async () => {
      const s = await nova(SEEKER);
      const a = await s.beh(`showAppTab('reading'); startReading(); var cena1 = txt('spread-cost'); _setSpreadMode('norns'); var rekl = txt('spread-cost').indexOf(_readingErrMsg('no_credits')) >= 0;
        document.querySelectorAll('#reader-grid .rb')[0].click(); await readRune(); var tazeno = _spreadCount(_spread3Runes); zpetNaFormular(); startReading();
        return { rekl: rekl, tazeno: tazeno, rezim: _spreadMode, tah: vid('reader-grid'), chyba: txt('st-setup'), cena: txt('spread-cost') === cena1, volani: window.__n };`);
      ok('(A) jedno čtení zdarma: nedostatek řečený u výkladu, zpět a začít pustí jednu runu', a.rekl && a.tazeno === 0 && a.rezim === 'single' && a.tah && !a.chyba && a.cena && a.volani === 0, a);
      const i = await s.beh(`userCredits = 5; _setSpreadMode('norns'); var k = document.querySelectorAll('#reader-grid .rb'); for (var x = 0; x < 3; x++) { k[x].click(); await readRune(); }
        k[7].click(); var volny = !document.getElementById('btn-speak').disabled && !readerRune, napis = txt('btn-speak') === t('speak_btn'); await readRune(); return { volny: volny, napis: napis, volani: window.__n, text: txt('s3-out') };`);
      ok('(I) plný výklad: další kámen nevybere nic a HEAR spustí čtení na první klepnutí', i.volny && i.napis && i.volani === 1 && /Reading en/.test(i.text), i);
    }),
    pust('(B) (C)', async () => {
      const s = await nova({});
      const b = await s.beh(CTENI + `setLang('is'); var okno = document.getElementById('lang-switch-modal').classList.contains('open'); cancelLangSwitch();
        return { okno: okno, lang: lang, ulozeno: localStorage.getItem('runar_lang') };`);
      ok('(B) odmítnuté okno „mluvit znovu“ jazyk neuloží', b.okno && b.lang === 'en' && b.ulozeno === 'en', b);
      const c = await s.beh(`window.__chyba = 'unavailable'; setLang('is'); await confirmLangSwitch();
        return { lang: lang, ulozeno: localStorage.getItem('runar_lang'), text: txt('out-short'), myslenka: vid('reading-thought') && txt('reading-thought'), hlavicka: !!document.querySelector('#layer1-lbl .rlbl-glyph'), ask: vid('ask-runar'), id: _lastReadingId, chyba: txt('st-reader') };`);
      ok('(C) čtení v druhém jazyce selže: původní se vrátí celé a důvod je vidět', c.lang === 'en' && c.ulozeno === 'en' && c.text === 'Reading en.' && /Thought en/.test(c.myslenka) && c.hlavicka && c.ask && c.id === 'id-en' && !!c.chyba, c);
    }),
    pust('(D) (M) (F)', async () => {
      const s = await nova({ question_consent_at: '2026-01-01T00:00:00Z' });
      const d = await s.beh(CTENI + `document.getElementById('ask-input').value = 'What now?'; _needsQuestionConsent = function () { return false; }; await askRunar(); setLang('is'); await confirmLangSwitch();
        var is = { text: txt('out-short'), m: txt('reading-thought'), id: _lastReadingId, ask: txt('ask-answer'), n: _askCount };
        setLang('en'); return { is: is, text: txt('out-short'), m: txt('reading-thought'), id: _lastReadingId, ask: vid('ask-answer') && txt('ask-answer'), n: _askCount, lang: lang, ulozeno: localStorage.getItem('runar_lang') };`);
      ok('(D) přepnutí mezi dvěma jazyky vrátí čtení i s myšlenkou, Askem a jeho id', d.is && d.is.text === 'Reading is.' && /Thought is/.test(d.is.m) && d.is.id === 'id-is' && !d.is.ask && d.is.n === 0
        && d.text === 'Reading en.' && /Thought en/.test(d.m) && d.id === 'id-en' && d.ask === 'Answer en.' && d.n === 1 && d.ulozeno === 'en', d);
      const m = await s.beh(`var puvodni = window.fetch, pust, telo, o2; window.fetch = function (u, o) { if (u !== EL_PROXY) return puvodni.apply(window, arguments); o2 = o; telo = telo || JSON.parse(o.body); return new Promise(function (r) { pust = r; }); };
        hlasBlob = async function () { return new Blob(['x']); }; var h = generateVoice(); for (var i = 0; i < 50 && !pust; i++) await new Promise(function (r) { setTimeout(r, 50); });
        setLang('is'); pust(new Response(JSON.stringify({ audio_url: 'https://x/y' }), { status: 200 })); await h; 
        var po = { text: txt('out-short'), prehravac: pruhVyska() > 0, src: document.getElementById('cap-a').getAttribute('src') };
        setLang('en'); var b = document.getElementById('cap-misto'), lze = !b.disabled && vid('cap-misto') && b.innerText.trim() === t('voice_btn'); o2 = null; await Promise.race([generateVoice(), new Promise(function (r) { setTimeout(r, 1000); })]); window.fetch = puvodni;
        return { lze: lze, podruhe: !!o2, znovu: !!document.getElementById('cap-a').getAttribute('src'), jazyk: telo.lang, id: telo.reading_id, prehravac: po.prehravac, src: po.src, text: po.text };`);
      ok('(M) hlas vyžádaný před přepnutím jazyka nehraje přes druhý text a po návratu k prvnímu jde pustit', m.jazyk === 'en' && m.id === 'id-en' && !m.prehravac && !m.src && m.text === 'Reading is.' && m.lze && !m.podruhe && m.znovu, m);
      const f = await s.beh(`var z = 0, p = svickaZtisVse; svickaZtisVse = function () { z++; p(); }; resetReader(); return { z: z, setup: vid('reader-setup') };`);
      ok('(F) START OVER zastaví hlas', f.z > 0 && f.setup, f);
    }),
    pust('(E) (J)', async () => {
      const s = await nova(SEEKER);
      const j = await s.beh(`showAppTab('reading'); var p = document.querySelector('#area-pills .pill:not(.pill-locked)'), pred = p.getAttribute('aria-pressed'); p.focus(); var ostri = document.activeElement === p; p.click();
        return { tag: p.tagName, ostri: ostri, pred: pred, po: p.getAttribute('aria-pressed'), volba: !!readerUser.area };`);
      ok('(J) volba formuláře jde vybrat klávesnicí a čtečka zná její stav', j.tag === 'BUTTON' && j.ostri && j.pred === 'false' && j.po === 'true' && j.volba, j);
      const e = await s.beh(CTENI + `userFreeBalance = 0; userCredits = 0; setLang('is'); return { okno: document.getElementById('lang-switch-modal').classList.contains('open'), lang: lang, text: txt('out-short'), n: window.__n };`);
      ok('(E) bez dalšího čtení se jazyk přepne bez okna a čtení zůstane', !e.okno && e.lang === 'is' && e.text === 'Reading en.' && e.n === 1, e);
    }),
    pust('(G) (N)', async () => {
      const s = await nova({});
      const g = await s.beh(`var pust; callProxy = function () { window.__n++; return new Promise(function (r) { pust = r; }); }; showAppTab('liferune'); generateLifeRuneReading(); generateLifeRuneReading(); showAppTab('reading'); showAppTab('liferune');
        var a = { ceka: vid('tree-loading'), nabidka: vid('tree-reveal-cta'), n: window.__n }; pust({ text: 'Life rune.' }); for (var k = 0; k < 100 && !(txt('tree-reading-text') && _lifeRuneBezi === null); k++) await new Promise(function (r) { setTimeout(r, 50); });   // na výsledek, ne na čas: 0,4 s na strojích GitHubu nestačilo (2027-01-01)
        a.text = txt('tree-reading-text'); a.bezi = _lifeRuneBezi; return a;`);
      ok('(G) odchod a návrat během psaní životní runy: dál se čeká, znovu se nenabízí', g.ceka && !g.nabidka && g.n === 1 && g.text === 'Life rune.' && g.bezi === null, g);
      const n = await s.beh(`_rodNacteno = currentUser.id + '|2020-01-01'; _rodMa = true; _rodStav = 'text'; showAppTab('reading'); showAppTab('runeday'); return { ma: _rodMa, den: _rodNacteno.indexOf('2020') < 0 };`);
      ok('(N) včerejší runa dne zmizí i při ťuknutí na záložku', n.ma === false && n.den, n);
    }),
    pust('(O)', async () => {
      const s = await nova({});
      const o = await s.beh(`var puvodni = window.fetch, pust = [], tela = [], hraje = 0; window.fetch = function (u, x) { if (u !== EL_PROXY) return puvodni.apply(window, arguments); tela.push(JSON.parse(x.body)); return new Promise(function (r) { pust.push(r); }); };
        var hlas = function () { return new Response(JSON.stringify({ audio_url: 'https://x/y' }), { status: 200 }); }, src = function () { return document.getElementById('rdv-a').getAttribute('src'); };
        _rodAdmin = function () { return true; }; hlasBlob = async function () { return new Blob(['x']); }; HTMLMediaElement.prototype.play = function () { hraje++; return Promise.resolve(); }; showAppTab('runeday'); _rodUkaz('Fehu', 'Texti dagsins.', 'is');
        var h = _rodHlas(); for (var i = 0; i < 40 && !pust[0]; i++) await new Promise(function (r) { setTimeout(r, 50); }); _rodUkaz('Fehu', 'Day text.', 'en'); pust[0](hlas()); await h; var cizi = src(), hralo = hraje;
        h = _rodHlas(); for (i = 0; i < 40 && !pust[1]; i++) await new Promise(function (r) { setTimeout(r, 50); }); showAppTab('reading'); pust[1](hlas()); await h; var poOdchodu = hraje; showAppTab('runeday'); svickaTuk('rdv'); window.fetch = puvodni;
        return { naTuk: hraje - poOdchodu, cizi: cizi, hralo: hralo, jazyk: tela[1].lang, text: tela[1].text, svuj: !!src(), poOdchodu: poOdchodu };`);
      ok('(O) runa dne: hlas starého textu nehraje přes nový, po odchodu ze záložky nezačne sám a po návratu ho nota pustí', o.naTuk === 1 && !o.cizi && o.hralo === 0 && o.jazyk === 'en' && o.text === 'Day text.' && o.svuj && o.poOdchodu === 0, o);
    }),
    pust('(H)', async () => {
      const s = await nova({});
      const h = await s.beh(`showAppTab('reading'); startReading(); var k = document.querySelectorAll('#reader-grid .rb'); k[0].click(); drawRandomRune(); var vyp = document.getElementById('btn-speak').disabled, bez = !readerRune;
        await new Promise(function (r) { setTimeout(r, 500); }); k[4].click(); var jm = readerRune.n; await new Promise(function (r) { setTimeout(r, 1500); });
        var zrus = { stejna: readerRune && readerRune.n === jm, volny: !document.getElementById('btn-random').disabled, sviti: document.querySelectorAll('#reader-grid .flashing').length };
        drawRandomRune(); for (var i = 0; i < 80 && !readerRune; i++) await new Promise(function (r) { setTimeout(r, 100); }); return { vyp: vyp, bez: bez, zrus: zrus, dotazeno: !!readerRune && !document.getElementById('btn-speak').disabled };`);
      ok('(H) náhodný tah: HEAR čeká na runu, klepnutí na kámen tah zruší, jinak dotáhne', h.vyp && h.bez && h.zrus.stejna && h.zrus.volny && h.zrus.sviti === 0 && h.dotazeno, h);
    }),
    pust('(K) (L)', async () => {
      const s = await nova({});
      const k = await s.beh(`_rodPush.stav = 'off'; _rodPush.sub = null; _rodPushKresli(); Notification.requestPermission = async function () { return 'granted'; };
        Object.defineProperty(navigator.serviceWorker, 'ready', { configurable: true, value: Promise.resolve({ pushManager: { subscribe: async function () { throw new Error('zkouska'); } } }) });
        var c = document.querySelector('#rod-push input'); c.checked = true; await rodPushPrepni(c); await new Promise(function (r) { setTimeout(r, 200); }); return { zapnuto: document.querySelector('#rod-push input').checked };`);
      ok('(K) upozornění se nepodařilo zapnout: přepínač ukáže vypnuto', k.zapnuto === false, k);
      const l = await s.beh(`var from = sb.from.bind(sb), pust = [], n = 0; sb.from = function (x) { return x !== 'bug_reports' ? from(x) : { insert: function () { n++; return new Promise(function (r) { pust.push(r); }); } }; };
        document.getElementById('br-btn') && document.getElementById('br-btn').click(); var typ = document.querySelector('.br-type'); typ && typ.click(); document.getElementById('br-msg').value = 'zkouska';
        var b = document.getElementById('br-send'); b.click(); b.click(); var hned = txt('br-status'), dvakrat = n; pust[0]({ error: { code: '500' } }); await new Promise(function (r) { setTimeout(r, 200); });
        var po = txt('br-status'); b.click(); var potreti = n; document.getElementById('br-btn').click(); document.querySelector('.br-type').click(); b.click(); pust[pust.length - 1]({ error: null }); await new Promise(function (r) { setTimeout(r, 200); });
        return { hned: hned, dvakrat: dvakrat, potreti: potreti, po: po === t('report_saved'), nakonec: txt('br-status') === t('report_sent') };`);
      ok('(L) hlášení: „Sent“ až z databáze, dvojí klepnutí pošle jedno', l.hned === '' && l.dvakrat === 1 && l.potreti === 1 && l.po && l.nakonec, l);
    }),
  ]);
  for (const r of res.sort((a, b) => a.slice(6).localeCompare(b.slice(6)))) console.log(r);
  const zle = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(zle ? '\nFAIL  ' + zle + ' selhalo' : '\nOK    cesty kolem čtení: všech ' + res.length + ' situací v prohlížeči');
  konec(zle ? 1 : 0);
})().catch((e) => { console.log('FAIL  běh kontroly: ' + (e && e.message)); process.exit(1); });
