// verify_dve_zarizeni.js — jeden účet otevřený na dvou zařízeních naráz nesmí nic ztratit ani tvrdit starý zůstatek (CODE-tune 2026-12-31).
//
// Proč: kolo hledání děr 2026-12-31. Deník otevřený od rána na počítači neví o poznámce, kterou člověk mezitím napsal v telefonu: uložením ji
// tiše přepsal. A appka, která v telefonu leží otevřená, po návratu dál tvrdila nula čtení, i když kredity mezitím přibyly jinde.
// Skutečná appka v prohlížeči, databáze podvržená a drží stav; „druhé zařízení“ = zkouška změní řádek v databázi mimo appku.
// (A) poznámka u čtení: obě verze zůstanou, i když je pole pořád aktivní (iPhone tlačítku fokus nedá) nebo se deník mezitím načetl znovu; smazání
//     starého textu nesmaže nový z telefonu; bez střetu se zapíše přesně to, co člověk napsal · (B) totéž u runy dne · (C) kredity a účet po návratu
//     do appky, nejvýš jednou za minutu.
// Neumí: dva zápisy v téže vteřině (mezi přečtením a zápisem je okamžik, ve kterém by druhý prošel).
//   node scripts/verify_dve_zarizeni.js
'use strict';
const { spust } = require('./utils/appka_situace.js');

(async () => {
  const { situace, konec, UID, zkousky } = await spust(100);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));
  const pust = zkousky(ok);
  const beh = (s, k) => s.ev('(async () => { var cekej = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };' + k + '})()');
  const ID = 'aaaaaaaa-0000-4000-8000-000000000001';
  const den = (d) => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
  // Databáze: jeden řádek čtení, jeden runy dne; GET vydá kopii, PATCH ji změní a vrátí
  const databaze = () => {
    const db = { cteni: { id: ID, user_id: UID, rune_name: 'Fehu', rune_glyph: 'ᚠ', lang: 'en', short_text: 'The kettle whistles.', deep_text: '', area: null, drawn_at: den(3) + 'T10:00:00Z', note: null, note_later: null },
      den: { user_id: UID, den: den(4), rune: 'Isa', lang: 'en', text: 'The ice holds.', note: null, note_later: null }, zapisy: [], dotazu: 0 };
    db.odpoved = (u, m, telo) => {
      const r = /\/readings/.test(u) ? db.cteni : /\/rune_day/.test(u) ? db.den : null;
      if (/\/user_profiles/.test(u) && m === 'GET') { db.dotazu++; return null; }
      if (!r) return null;
      if (m === 'PATCH') { const z = JSON.parse(telo); db.zapisy.push(z); Object.assign(r, z); return { telo: [Object.assign({}, r)] }; }
      return m === 'GET' ? { telo: [Object.assign({}, r)] } : null;
    };
    return db;
  };
  const otevri = (k) => `showAppTab('journal'); for (var i = 0; i < 50 && !document.querySelector('#journal-list .j-row'); i++) await cekej(100); isTester = true; await loadJournal(); await cekej(100); otevriZaznam(${k}); await cekej(100);`;
  const KC = `_jZaznamy().find(function (x) { return !x.den; }).k`, KD = `_jZaznamy().find(function (x) { return x.den; }).k`;
  const pis = (k, text) => `var el = document.getElementById('jn-' + ${k}); el.focus(); el.value = ${JSON.stringify(text)}; el.dispatchEvent(new Event('input', { bubbles: true }));`;
  const uloz = (k) => `await denikUloz(${k}); await cekej(80); return document.getElementById('jn-' + ${k}).value;`;
  const zkouska = async (r, k) => {
    const db = databaze(), s = await situace({ ulozena: 3600, profil: { tier: 'premium' }, odpoved: db.odpoved }), v = {};
    const cekam = () => db[r].note;
    await beh(s, otevri(k));
    // 1. bez střetu: přesně to, co napsal
    v.pole1 = await beh(s, pis(k, 'mine') + uloz(k)); v.bez = cekam();
    // 2. telefon mezitím připsal svoje; pole na počítači je pořád aktivní
    db[r].note = 'from the phone'; v.pole2 = await beh(s, pis(k, 'from the computer') + uloz(k)); v.oba = cekam();
    // 3. další uložení beze změny a s dopsáním nesmí spojený text zahodit
    await beh(s, uloz(k)); v.znovu = cekam();
    // 4. rozepsáno, telefon zapíše, deník se načte znovu, teprve pak uloženo
    db[r].note = null; await beh(s, 'await loadJournal(); await cekej(80);' + pis(k, 'draft here')); db[r].note = 'phone second'; await beh(s, 'await loadJournal(); await cekej(80);' + uloz(k)); v.poNacteni = cekam();
    // 5. na počítači smaže starý text, v telefonu mezitím nový
    db[r].note = 'old'; await beh(s, 'document.activeElement.blur(); await loadJournal(); await cekej(80);'); db[r].note = 'new from the phone'; v.pole5 = await beh(s, pis(k, '') + uloz(k)); v.smazani = cekam();
    v.dobre = v.bez === 'mine' && v.pole1 === 'mine' && /from the phone/.test(v.oba) && /from the computer/.test(v.oba) && v.pole2 === v.oba && v.znovu === v.oba
      && /phone second/.test(v.poNacteni) && /draft here/.test(v.poNacteni) && v.smazani === 'new from the phone' && v.pole5 === v.smazani;
    return v;
  };
  const davky = [[
    pust.bind(null, '(A)', async () => { const v = await zkouska('cteni', KC); ok('(A) poznámka u čtení psaná na dvou zařízeních: zůstanou obě a bez střetu se nic nepřidá', v.dobre, v); }),
    pust.bind(null, '(B)', async () => { const v = await zkouska('den', KD); ok('(B) totéž u runy dne', v.dobre, v); }),
  ], [
    pust.bind(null, '(C)', async () => {
      const db = databaze(), profil = { tier: 'rune_seeker', credits_balance: 0, free_balance: 0 }, s = await situace({ ulozena: 3600, profil, odpoved: db.odpoved });
      const navrat = (az) => `document.dispatchEvent(new Event('visibilitychange')); for (var i = 0; i < ${az ? 100 : 0} && !(${az || 1}); i++) await cekej(50); await cekej(${az ? 50 : 500}); return { chybi: lacksCredits(1), kredity: userCredits, ucet: userTier };`;
      const v = { pred: await beh(s, 'return { chybi: lacksCredits(1) };') };
      profil.credits_balance = 5; v.kredity = await beh(s, '_zustatekKdy = 0;' + navrat('userCredits === 5'));
      const d = db.dotazu; await beh(s, navrat()); await beh(s, navrat()); v.navic = db.dotazu - d;
      profil.tier = 'premium'; v.ucet = await beh(s, '_zustatekKdy = 0;' + navrat("userTier === 'premium'"));
      ok('(C) kredity a účet změněné jinde appka po návratu ví a neptá se dokola', v.pred.chybi === true && v.kredity.chybi === false && v.kredity.kredity === 5 && v.navic === 0 && v.ucet.ucet === 'premium', v);
    }),
  ]];
  await Promise.all(davky.map(async (d) => { for (const f of d) await f(); }));
  res.forEach((r) => console.log(r));
  const spatne = res.filter((r) => /^FAIL/.test(r)).length;
  console.log(spatne || !res.length ? 'FAIL  dvě zařízení: ' + spatne + ' z ' + res.length : 'OK    dvě zařízení: ' + res.length + ' zkoušky, poznámka ani zůstatek se neztratí');
  konec(spatne || !res.length ? 1 : 0);
})().catch((e) => { console.log('FAIL  dvě zařízení: ' + (e && e.stack || e)); process.exit(1); });
