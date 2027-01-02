// verify_odchod_uctu.js — odhlášení platí vždy a nic po účtu v telefonu nezůstane; karta s QR se do otevřené appky dostane (CODE-tune 2026-12-29).
//
// Proč: kolo hledání děr 2026-12-29 (owner „pokračuj v hledání dalších děr a oprav je“). Skutečná appka v prohlížeči, relace vymyšlená, odpovědi
// Supabase podvržené (nic neodejde ven).
// (A) odhlášení odpojí upozornění na runu dne od účtu dřív, než skončí relace · (B) odhlášení s vypršelou relací, když server neodpovídá: do té
// doby knihovna vrátila chybu, relaci nechala a tlačítko neudělalo nic · (C) #kort=… v už otevřené appce předvyplní kód (stránka se nenačte znovu)
// · (D) runa dne, která dorazí po odhlášení, se neukáže · (E) jazyk přepnutý během čekání na runu dne: text skončí v novém jazyce · (F) odběr
// prohlížeče patřící jinému účtu se zruší a přepínač ukáže vypnuto, vlastní zůstane zapnutý · (G) jiný účet přihlášený z druhého okna: stránka
// začne znovu, nic z předchozího účtu nezůstane · (H) jazyk přepnutý, když se píše životní runa: uloží se s jazykem, ve kterém vznikla.
// Netvrdí nic o doručení upozornění ani o naskenování karty foťákem telefonu.
//   node scripts/verify_odchod_uctu.js
'use strict';
const { spust } = require('./utils/appka_situace.js');

(async () => {
  const { situace, konec, UCET, relace, b64, sleep, ref, KLIC, zkousky } = await spust(75);
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i))), pust = zkousky(ok);

  await Promise.all([
    pust('(A)', async () => {
      const rozsah = [], s = await situace({ ulozena: 3600, odpoved: (u) => { if (/auth.v1.logout/.test(u)) rozsah.push((u.match(/scope=(\w+)/) || [])[1]); return null; } });
      await s.ev("_rodPush.sub = { endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska' }; handleAuthBtn(); 1");
      const pryc = await s.az('!' + KLIC, 9000), d = s.volani.indexOf('DELETE /rest/v1/push_subscriptions'), l = s.volani.indexOf('POST /auth/v1/logout');
      ok('(A) odhlášení napřed odpojí upozornění na runu dne, pak skončí relaci', pryc && d >= 0 && l > d, { pryc, d, l });
      ok('(A) odhlásí se jen tohle zařízení, ostatní zůstanou přihlášená', rozsah.join() === 'local', rozsah);   // owner 2027-01-02, T-44
    }),
    pust('(B)', async () => {
      const s = await situace({ ulozena: -5000, token503: true });
      const pred = await s.ev(`!!${KLIC} && !!currentUser`);
      await s.ev('window.__stara = 1; handleAuthBtn(); 1');
      const nova = await s.az('!window.__stara && startHotov', 15000), stav = await s.ev(`({ klic: !!${KLIC}, ucet: !!localStorage.getItem('runar_ucet'), user: !!currentUser })`);
      ok('(B) vypršelá relace a server neodpovídá: odhlášení přesto platí', pred === true && nova && !stav.klic && !stav.user && !stav.ucet, { pred, nova, stav });
    }),
    pust('(C)', async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__stara = 1; location.hash = '#kort=FEHU-7K3M-P9QX'; 1");
      await s.az("document.getElementById('redeem-input').value", 3000);
      const k = await s.ev("({ kod: document.getElementById('redeem-input').value, videt: document.getElementById('redeem-section').style.display !== 'none', stejna: !!window.__stara, hash: location.hash })");
      ok('(C) karta s QR otevřená do běžící appky: kód je předvyplněný a z adresy zmizí', k.kod === 'FEHU-7K3M-P9QX' && k.videt && k.stejna && !k.hash, k);
    }),
    pust('(D)', async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__pust = null; callProxy = function () { window.__volani = (window.__volani || 0) + 1; return new Promise(function (r) { window.__pust = r; }); }; _rodCti(RUNES[0]); 1");
      await s.az('window.__pust', 3000);
      await s.ev("currentUser = null; updateAuthUI(); window.__pust({ text: 'Cizi text dne.', rune: RUNES[0].n }); 1");
      await s.az('!_rodBezi', 8000); await sleep(100);   // čeká na konec, ne na čas: po odpovědi ještě dohasíná světlo (450 ms)
      const d = await s.ev("({ ma: _rodMa, text: document.getElementById('rod-result').textContent.indexOf('Cizi text') >= 0, bezi: _rodBezi })");
      ok('(D) runa dne po odhlášení se neukáže a obrazovka nezamrzne', d.ma === false && !d.text && d.bezi === false, d);
    }),
    pust('(E)', async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__v = []; callProxy = function () { var L = lang; return new Promise(function (r) { window.__v.push({ L: L, r: r }); }); }; _rodCti(RUNES[0]); 1");
      await s.az('window.__v.length === 1', 3000);
      await s.ev("setLang('is'); window.__v[0].r({ text: 'English day.', rune: RUNES[0].n }); 1");
      const dva = await s.az('window.__v.length === 2', 3000);
      await s.ev("window.__v[1] && window.__v[1].r({ text: 'Dagurinn.', rune: RUNES[0].n }); 1"); await sleep(300);
      const e = await s.ev("({ jazyk: _rodText.lang, text: _rodText.text, druhe: window.__v[1] && window.__v[1].L })");
      ok('(E) jazyk přepnutý během čekání: runa dne skončí v novém jazyce', dva && e.jazyk === 'is' && e.text === 'Dagurinn.' && e.druhe === 'is', e);
    }),
    pust('(G)', async () => {
      const s = await situace({ ulozena: 3600 }), B = '00000000-0000-4000-8000-000000000002';
      const jiny = relace(3600); jiny.user = Object.assign({}, UCET, { id: B }); jiny.access_token = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: B, exp: jiny.expires_at, role: 'authenticated' }) + '.x';
      const tyz = await s.ev(`(async () => { window.__stara = 1; _lifeRuneText = 'Runa uctu A.'; await sb.auth._notifyAllSubscribers('SIGNED_IN', ${JSON.stringify(relace(3600))}, false); await new Promise((r) => setTimeout(r, 600)); return !!window.__stara; })()`);
      await s.ev(`localStorage.setItem('sb-${ref}-auth-token', ${JSON.stringify(JSON.stringify(jiny))}); setTimeout(function () { sb.auth._notifyAllSubscribers('SIGNED_IN', ${JSON.stringify(jiny)}, false); }, 0); 1`);
      const nova = await s.az('!window.__stara && startHotov && currentUser', 12000), g = await s.ev("({ id: currentUser && currentUser.id, runa: _lifeRuneText })");
      ok('(G) jiný účet z druhého okna: stránka začne znovu bez dat předchozího; týž účet ji neobnoví', tyz === true && nova && g.id === B && !g.runa, { tyz, nova, g });
    }),
    pust('(H)', async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__pust = null; callProxy = function () { return new Promise(function (r) { window.__pust = r; }); }; navJdi('liferune'); generateLifeRuneReading(); 1");
      const psal = await s.az('window.__pust', 3000);
      await s.ev("setLang('is'); window.__pust({ text: 'An English life rune.' }); 1"); await s.az('_lifeRuneText', 3000);
      const h = await s.ev('({ jazyk: _lifeRuneLang, app: lang, text: _lifeRuneText })');
      ok('(H) jazyk přepnutý během psaní životní runy: uloží se s jazykem, ve kterém vznikla', psal && h.app === 'is' && h.jazyk === 'en' && h.text === 'An English life rune.', { psal, h });
    }),
    ...[['cizí', [], 'off', true], ['cizí, ačkoli si ho prohlížeč pamatuje jako svůj', [], 'off', true, true], ['vlastní', [{ endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska' }], 'on', false]].map(([jm, odber, stav, zrusen, pamatuje]) => pust('(F)', async () => {
      const s = await situace({ ulozena: 3600, odber });
      const f = await s.ev(`(async () => { window.__zrusen = false; if (${!!pamatuje}) _rodPushCi(currentUser.id); const sub = { endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska', toJSON: function () { return { endpoint: this.endpoint, keys: { p256dh: 'a', auth: 'b' } }; }, unsubscribe: async function () { window.__zrusen = true; } };
        Object.defineProperty(navigator.serviceWorker, 'ready', { configurable: true, value: Promise.resolve({ pushManager: { getSubscription: async function () { return sub; } } }) });
        Object.defineProperty(Notification, 'permission', { configurable: true, get: function () { return 'granted'; } });
        await _rodPushNacti(); return { stav: _rodPush.stav, zrusen: window.__zrusen, sub: !!_rodPush.sub }; })()`);
      ok('(F) odběr upozornění v prohlížeči je ' + jm + ': přepínač ' + (stav === 'on' ? 'zapnutý' : 'vypnutý a odběr zrušený'), f.stav === stav && f.zrusen === zrusen && f.sub === !zrusen, f);
    })),
  ]);
  for (const r of res.sort((a, b) => a.slice(6).localeCompare(b.slice(6)))) console.log(r);
  const zle = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(zle ? '\nFAIL  ' + zle + ' selhalo' : '\nOK    odhlášení platí vždy, po účtu nic nezůstane, karta s QR se do otevřené appky dostane');
  konec(zle ? 1 : 0);
})().catch((e) => { console.log('FAIL  běh kontroly: ' + (e && e.message)); process.exit(1); });
