// verify_na_sirku.js — appka na telefonu otočeném na šířku a vypršelé přihlášení mimo čtení. Smoke: skupina kontrol v prohlížeči.
//
// Proč (owner 2026-12-31 „pokračuj v hledání dalších děr a oprav je“; DECISIONS 2026-12-31 (4)): všechny kontroly appky měřily telefon na výšku
// nebo počítač. Na šířku ležel citát přes Rúnarovo jméno a za hlasu zbylo u výkladu z devíti run na text 9 px, protože tvar držel nahoře.
// Zpráva Rúnarovi, smazání účtu a dárkový kód při vypršelém přihlášení říkaly „zkus to za chvíli“ a další pokusy byly marné.
// (A) Rúnarova obrazovka (EN i IS): texty a tlačítko se nekryjí, vejdou se bez rolování a stránka není širší než displej; na výšku beze změny
// (B) výklad s hlasem: na text zbude aspoň 40 % obrazovky a čtená část stojí pod lištou, ne za ní; na výšku tvar dál drží nahoře
// (C) vypršelé přihlášení: otevře se přihlášení, okno pod ním ho nezakrývá, napsaný text i kód zůstanou
// Neumí: skutečný telefon (výřez displeje, lišta prohlížeče, která se schovává) a krásu; jen že se nic nekryje a nezmizí.
//   node scripts/verify_na_sirku.js
'use strict';
const { spust } = require('./utils/appka_situace');
let fail = 0;
const ok = (dobre, popis, info) => { if (!dobre) fail++; console.log((dobre ? 'OK    ' : 'FAIL  ') + popis + (dobre || info === undefined ? '' : ' — ' + JSON.stringify(info).slice(0, 600))); };
const T = 'The kettle whistles, but the page on the table is only half written. Two things can matter at once. The chair is pushed back, the whistle dies, and half a sentence stays on the page. ';
const SIRKY = [[568, 320], [667, 375], [740, 340], [844, 390], [932, 430]], VYSKY = [[390, 760], [768, 1024]];

(async () => {
  const { situace, konec, sleep, zkousky } = await spust(100);
  const pust = zkousky(ok);
  const okno = (s, w, h) => s.c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true });
  const beh = (s, k) => s.ev('(async () => { const spi = (ms) => new Promise((r) => setTimeout(r, ms)); ' + k + ' })()');

  await Promise.all([
    pust('(A)', async () => {
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' } });
      await s.az(`!document.querySelector('.uvod')`, 12000);
      const vady = []; let zmereno = 0;
      for (const jaz of ['en', 'is']) for (const [w, h] of SIRKY.concat(VYSKY)) {
        await okno(s, w, h);
        const r = await beh(s, `showAppTab('runar'); if (lang !== '${jaz}') setLang('${jaz}');
          // nejdelší věta, jaká tu může stát (věty se losují)
          const V = UI_TEXT.${jaz}.hero_phrases, sub = document.getElementById('ui-sub'); sub.textContent = V.slice().sort((a, b) => b.length - a.length)[0];
          const rod = document.getElementById('rod'); rod.hidden = false; scrollTo(0, 0); await spi(250);
          const box = (e) => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); };
          const T = ['hero-eyebrow-m', 'ui-title-m', 'hero-quote-m', 'hero-eyebrow', 'ui-title', 'hero-quote', 'ui-sub'].map((i) => document.getElementById(i)).filter((e) => e && e.getClientRects().length).map((e) => [e.id, box(e)]);
          T.push(['tlačítko', document.getElementById('rod-btn').getBoundingClientRect()]);
          const kryti = []; T.forEach((a, i) => T.slice(i + 1).forEach((c) => { const x = Math.min(a[1].right, c[1].right) - Math.max(a[1].left, c[1].left), y = Math.min(a[1].bottom, c[1].bottom) - Math.max(a[1].top, c[1].top); if (x > 1 && y > 1) kryti.push(a[0] + '×' + c[0]); }));
          const f = document.querySelector('.hero-portrait-wrap').getBoundingClientRect(), nad = document.querySelector('.topbar').getBoundingClientRect().bottom;
          return { kusu: T.length, jmeno: T.some((x) => /^ui-title/.test(x[0])), citat: T.some((x) => /^hero-quote/.test(x[0])), kryti, siroka: Math.max(innerWidth, document.documentElement.scrollWidth),
            vysoka: document.documentElement.scrollHeight, dno: Math.round(Math.max(...T.map((x) => x[1].bottom))), vrch: Math.round(Math.min(...T.map((x) => x[1].top)) - nad), foto: [Math.round(f.width), Math.round(f.height)] };`);
        zmereno += r.kusu === 5 ? 1 : 0;
        if (r.kusu !== 5 || !r.jmeno || !r.citat || r.kryti.length || r.siroka > w || r.dno > h || r.vysoka > h + 1 || r.vrch < 0 || r.foto[1] < h * 0.55 || (w < h && r.foto[0] !== w)) vady.push([jaz, w + '×' + h, r]);
      }
      ok(!vady.length && zmereno === 14, '(A) Rúnarova obrazovka na šířku i na výšku (EN, IS): nic se nekryje, vejde se bez rolování a není širší než displej', vady.length ? vady : zmereno);
    }),
    pust('(B)', async () => {
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' } });
      const mereni = (rez, kolik, w, h) => okno(s, w, h).then(() => beh(s, `
        callProxy = async function () { return { text: window.__t, reading_id: 'id-1', model: 'm' }; };
        showAppTab('reading'); resetReader(); startReading(); userCredits = 90; _setSpreadMode('${rez}');
        window.__t = JSON.stringify(RUNES.slice(0, ${kolik}).map((r) => ({ rune: r.n, text: ${JSON.stringify(T)} })));
        const k = document.querySelectorAll('#reader-grid .rb'); for (let x = 0; x < ${kolik}; x++) { k[x].click(); await readRune(); }
        const misto = document.getElementById('cap-misto'); if (!misto.getClientRects().length) await readRune(); await spi(300);
        // hlas běží na prostřední části: čas i délku podvrhnou vlastnosti přehrávače, kroky jsou z appky
        const a = document.getElementById('cap-a'); let cas = 0.01, stoji = false;
        Object.defineProperty(a, 'duration', { configurable: true, get: () => 60 }); Object.defineProperty(a, 'paused', { configurable: true, get: () => stoji });
        Object.defineProperty(a, 'currentTime', { configurable: true, get: () => cas, set: (v) => { cas = v; } });
        svickaTuk('cap'); await spi(400);
        _vtAkt = -1; _vtKrok(); await spi(900); cas = _vtZacatky()[${Math.floor(kolik / 2)}] * 60 + 0.5; _vtKrok(); await spi(1100);
        const lbl = document.querySelector('.vt-lepi.vt-bezi'), out = document.getElementById(_hdr.outId), c = out.querySelector('.rseg.on'), l = lbl && lbl.getBoundingClientRect(), dr = !!lbl && getComputedStyle(lbl).position === 'sticky';
        const od = Math.max(_podListou(), dr ? l.bottom : 0), r = c && c.getBoundingClientRect();
        const v = { lista: _podListou(), drzi: dr, naText: Math.round((innerHeight - od) / innerHeight * 100), cast: c && +c.getAttribute('data-seg'), podHornim: r && Math.round(r.top - od), z: innerHeight };
        stoji = true; delete a.duration; delete a.paused; delete a.currentTime; _vtKonec(); return v;`));
      const V = {};
      for (const [rez, kolik] of [['kriz', 5], ['yggdrasil', 9]]) V[rez] = await mereni(rez, kolik, 740, 340);
      V.vyska = await mereni('yggdrasil', 9, 390, 760);
      const dobre = (v, p) => v && v.cast === p && v.naText >= 40 && v.podHornim >= 0 && v.podHornim <= v.z * 0.62;
      ok(dobre(V.kriz, 2) && !V.kriz.drzi && dobre(V.yggdrasil, 4) && !V.yggdrasil.drzi, '(B) výklad s hlasem na šířku: tvar odjede s textem, čtená část stojí pod lištou', V);
      ok(dobre(V.vyska, 4) && V.vyska.drzi, '(B) na výšku tvar výkladu za hlasu dál drží nahoře', V.vyska);
    }),
    pust('(C)', async () => {
      const s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: (u) => /functions\/v1\/(send-line|delete-account|redeem-code)/.test(u) ? { kod: 401, telo: { error: 'Invalid session' } } : null });
      await s.az(`!document.querySelector('.uvod')`, 12000);   // úvodní obrazovka ťuknutí nepřijímá
      const stav = `const a = document.getElementById('auth-modal'), otevreno = a.classList.contains('open'), b = a.querySelector('.modal').getBoundingClientRect(), x = document.elementFromPoint(b.left + b.width / 2, b.top + 20);
        const v = { otevreno, navrchu: !!x && a.contains(x), hlaska: document.getElementById('st-auth').textContent }; closeAuthModal();`;
      const V = {};
      V.zprava = await beh(s, `openLine(); document.getElementById('line-text').value = 'My words'; await sendLine(); await spi(100); ${stav} openLine(); v.zustalo = document.getElementById('line-text').value; closeLine(); return v;`);
      V.smazani = await beh(s, `document.getElementById('delete-account-modal').classList.add('open'); await confirmDeleteAccount(); await spi(100); ${stav} v.zustalo = document.getElementById('dam-confirm').disabled ? '' : 'ano'; return v;`);
      V.kod = await beh(s, `document.getElementById('redeem-section').style.display = 'block'; document.getElementById('redeem-input').value = 'ABCD-1234'; await redeemCode(); await spi(100); ${stav} v.zustalo = document.getElementById('redeem-btn').disabled ? '' : document.getElementById('redeem-input').value; return v;`);
      const spatne = Object.keys(V).filter((k) => !(V[k].otevreno && V[k].navrchu && V[k].hlaska && V[k].zustalo));
      ok(!spatne.length && V.zprava.zustalo === 'My words', '(C) vypršelé přihlášení u zprávy, smazání účtu a kódu otevře přihlášení a nic napsaného se neztratí', V);
    }),
  ]);
  console.log(fail ? 'VERIFY NA SIRKU: ' + fail + ' FAIL' : 'VERIFY NA SIRKU: OK');
  konec(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL  kontrola spadla — ' + (e && e.stack)); process.exit(1); });
