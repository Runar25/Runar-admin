// verify_administrace.js — administrace neuloží nic pod cizí jméno a neúspěch neřekne zeleně (CODE-tune 2026-12-30).
//
// Proč: kolo hledání děr 2026-12-30 (owner „pokračuj v hledání dalších děr a oprav je“). Skutečná runar-shrine.html v prohlížeči s pravidly
// obsahu ostré adresy, admin vymyšlený, databáze i funkce podvržené (nic neodejde ven, model ani hlas se nevolá).
// (A) hlas a uložení patří runě a jazyku, pro které text vznikl, i když admin mezitím klepne jinam; druhé uložení dostane vlastní číslo ·
// (B) neuložená oprava textu to řekne a pole nechá · (C) dárková dávka jde jedním zápisem, nejasný výsledek pošle zkontrolovat seznam ·
// (D) dávky přes tisíc kódů se sečtou celé, jméno dávky se nevykoná jako kód a kódy jdou zobrazit znovu · (E) pozdní odpověď na starší výběr
// nepřepíše přehled čtení · (F) hlášení řeknou, kolik jich je celkem · (G) ceník pro PAYBACK přijde přes funkci, když soubor na adrese není.
// Netvrdí nic o skutečné databázi, o oprávnění adminů ani o vzhledu.
//   node scripts/verify_administrace.js
'use strict';
const fs = require('fs'), path = require('path');
const { spust } = require('./utils/appka_situace.js');
const R = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..'));
const ADMIN = fs.readFileSync(path.join(R, 'v2', 'runar-config.js'), 'utf8').match(/const ADMIN_EMAILS = \['([^']+)'/)[1];

(async () => {
  const { situace, konec } = await spust(80);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const nova = async (odpoved) => {
    const s = await situace({ ulozena: 3600, stranka: '/runar-shrine.html', email: ADMIN, hotovo: "currentUser && document.querySelectorAll('#teach-grid .rb').length > 20", odpoved });
    await s.ev(`window.txt = function (i) { return (document.getElementById(i) || {}).textContent || ''; }; window.tr = function (i) { return (document.getElementById(i) || {}).className || ''; };
      window.pockej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); }; window.az_ = async function (f) { for (var i = 0; i < 200 && !f(); i++) await pockej(50); }; 1`);
    s.beh = (k) => s.ev('(async () => {' + k + '})()'); return s;
  };
  const pust = (nazev, f) => f().catch((e) => ok(nazev + ' doběhla', false, String(e && e.message)));

  await Promise.all([
    pust('(A)', async () => {
      const ulozeno = [], hlas = [];
      const s = await nova((u, m, t) => {
        if (/functions.v1.elevenlabs-proxy/.test(u)) { hlas.push(JSON.parse(t)); return { telo: { audio_url: 'data:audio/mpeg;base64,AAAA' } }; }
        if (/functions.v1.elevenlabs-static/.test(u)) { ulozeno.push(JSON.parse(t)); return { telo: { ok: true } }; }
        if (/functions.v1.claude-proxy/.test(u)) return { telo: { text: 'Text of the rune.' } };
        return null;
      });
      const a = await s.beh(`var k = document.querySelectorAll('#teach-grid .rb'); setLang('en'); k = document.querySelectorAll('#teach-grid .rb'); k[0].click(); await invokeRunar();
        k[5].click(); setLang('is'); await generateStaticVoice(); var nahled = txt('st-teach-voice') + tr('st-teach-voice'); await saveStaticVoice();
        document.querySelectorAll('#teach-grid .rb')[5].click(); await invokeRunar(); await generateStaticVoice(); await saveStaticVoice();
        return { nahled: nahled, r0: RUNES[0].n, r5: RUNES[5].n, verze: teachVersion, stav: txt('st-teach-voice') };`);
      ok('(A) hlas i uložení patří runě a jazyku, pro které text vznikl', !a.EXC && / ok/.test(a.nahled) && ulozeno.length === 2 && ulozeno[0].rune_name === a.r0 && ulozeno[0].lang === 'en' && hlas[0].lang === 'en'
        && ulozeno[1].rune_name === a.r5 && ulozeno[1].lang === 'is' && !!ulozeno[0].audio_b64, { a, ulozeno: ulozeno.map((x) => [x.rune_name, x.lang, x.version]) });
      ok('(A) číslo verze platí jen pro jedno uložení', a.verze === null && ulozeno.length === 2 && ulozeno.every((x) => x.version === 1), { a });
    }),
    pust('(B) (C)', async () => {
      let padni = null, zapisy = [];
      const s = await nova((u, m, t) => {
        if (m !== 'POST' || !/rest.v1.(gift_codes|runar_corrections)/.test(u)) return null;
        zapisy.push([/gift/.test(u) ? 'kody' : 'oprava', JSON.parse(t).length]);
        return padni || { telo: [] };
      });
      padni = { kod: 403, telo: { code: '42501', message: 'denied' } };
      const b = await s.beh(`document.getElementById('corr-from').value = 'a'; document.getElementById('corr-to').value = 'b'; await saveCorrection(); await pockej(200);
        return { trida: tr('st-corr'), text: txt('st-corr'), pole: document.getElementById('corr-from').value, mistni: localStorage.getItem('runar_corr') };`);
      ok('(B) neuložená oprava to řekne a pole nechá', !b.EXC && / err/.test(b.trida) && /Not saved/.test(b.text) && b.pole === 'a' && !b.mistni, b);
      padni = null; zapisy = [];
      const c = await s.beh(`showTab('codes'); document.getElementById('gc-count').value = '250'; document.getElementById('gc-batch').value = 'zk'; await generateCodes();
        return { trida: tr('st-gc'), kodu: document.querySelectorAll('#gc-code-list a').length };`);
      ok('(C) dávka 250 kódů jde jedním zápisem a kódy se ukážou', !c.EXC && JSON.stringify(zapisy) === '[["kody",250]]' && c.kodu === 250 && / ok/.test(c.trida), { c, zapisy });
      const d = await s.beh(`var puv = window.fetch; sb.from = function (t) { var q = { insert: async function () { return { error: { message: 'Failed to fetch' } }; }, select: function () { return q; }, order: function () { return q; }, range: async function () { return { data: [] }; } }; return q; };
        await generateCodes(); return { trida: tr('st-gc'), text: txt('st-gc') };`);
      ok('(C) bez odpovědi databáze pošle napřed zkontrolovat seznam', !d.EXC && / err/.test(d.trida) && /EXISTING BATCHES/.test(d.text), d);
    }),
    pust('(D) (E)', async () => {
      const KODY = Array.from({ length: 1200 }, (_, i) => ({ code: 'K' + String(i).padStart(4, '0'), batch_id: i < 1100 ? 'nova' : '<img src=x onerror=window.__zle=1>', credits: 10, used_by: null, used_at: i % 2 ? '2026-12-01' : null, created_at: '2026-12-01T00:00:00Z', design: 'o', lang: 'is' }));
      const s = await nova((u, m, t) => {
        if (/rest.v1.gift_codes/.test(u) && m === 'GET') { const q = new URL(u).searchParams, od = Number(q.get('offset') || 0), b = (q.get('batch_id') || '').replace(/^eq\./, '');
          return { telo: KODY.filter((x) => !b || x.batch_id === b).slice(od, od + Math.min(Number(q.get('limit') || 1000), 1000)) }; }
        return null;
      });
      const d = await s.beh(`showTab('codes'); await loadBatches(); await pockej(150); var el = document.getElementById('gc-batches'), tl = el.querySelectorAll('[data-davka]');
        var pocty = (el.textContent.match(/\\d+\\/\\d+/g) || []).join(); if (tl[1]) { tl[1].click(); await az_(function () { return document.querySelector('#gc-code-list a'); }); }
        return { pocty: pocty, zle: !!window.__zle, img: el.querySelectorAll('img').length, kodu: document.querySelectorAll('#gc-code-list a').length, prvni: (document.querySelector('#gc-code-list a') || {}).textContent, csv: generatedCodes.length };`);
      ok('(D) dávky přes tisíc kódů se sečtou celé a jméno dávky se nevykoná', !d.EXC && d.pocty === '550/1100,50/100' && !d.zle && d.img === 0, d);
      ok('(D) kódy starší dávky jdou zobrazit i stáhnout znovu', d.kodu === 100 && d.csv === 100 && /^K1100/.test(d.prvni || ''), d);
      const e = await s.beh(`showTab('readings'); await pockej(300); var puv = window.fetch, cekaji = []; window.fetch = function (u, o) { if (!/list-readings/.test(String(u))) return puv.apply(window, arguments);
          return new Promise(function (r) { cekaji.push(function (kdo) { r(new Response(JSON.stringify({ readings: [{ id: kdo, rune_name: 'Fehu', short_text: 'text ' + kdo, lang: 'en', created_at: '2026-12-01T00:00:00Z' }] }), { status: 200 })); }); }); };
        var a = loadReadings(), b = loadReadings(); await pockej(100); cekaji[1]('novy'); await b; await pockej(50); cekaji[0]('stary'); await a; await pockej(50); window.fetch = puv; return { n: cekaji.length, text: txt('readings-list') };`);
      ok('(E) pozdní odpověď na starší výběr nepřepíše novější', !e.EXC && e.n === 2 && /text novy/.test(e.text) && !/text stary/.test(e.text), e);
    }),
    pust('(F) (G)', async () => {
      const CENIK = fs.readFileSync(path.join(R, 'RUNAR_PRICING.md'), 'utf8');
      const s = await nova((u, m, t) => /functions.v1.list-reports/.test(u) ? { telo: /pricing/.test(t) ? { text: CENIK } : { reports: [{ id: '1', type: 'other', message: 'x' }], total: 409 } } : null);
      const f = await s.beh(`showTab('reports'); await az_(function () { return /newest/.test(txt('reports-list')); }); var text = txt('reports-list'); await loadPayback(); return { text: text.slice(0, 80), pb: txt('pb-root').slice(0, 160), chyba: document.querySelectorAll('#pb-root .pb-err').length };`);
      ok('(F) hlášení řeknou, kolik jich je celkem', !f.EXC && /newest 1 of 409/.test(f.text), f);
      ok('(G) PAYBACK na adrese bez docs dostane ceník přes funkci', !f.EXC && f.chyba === 0 && f.pb.length > 40 && !/Reading RUNAR/.test(f.pb), f);
    }),
  ]);
  res.sort().forEach((x) => console.log(x));
  const zle = res.filter((x) => /^FAIL/.test(x)).length;
  console.log(zle || res.length < 10 ? 'FAIL  administrace: ' + zle + ' z ' + res.length + ' zkoušek neprošlo' : 'OK    administrace ukládá pod správné jméno a neúspěch přizná (' + res.length + ' zkoušek)');
  konec(zle || res.length < 10 ? 1 : 0);
})();
