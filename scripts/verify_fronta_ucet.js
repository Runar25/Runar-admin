// verify_fronta_ucet.js — smoke ㊿: fronta neuložených čtení a Asků patří účtu, který ji vytvořil (CODE-tune 2026-10-12).
//
// Proč: když server čtení nebo Ask nepotvrdí, appka si ho drží v úložišti prohlížeče (pendingReadings / pendingAsks) a pošle ho znovu
// (_flushPending → claude-proxy mode 'resave'). Do 2026-10-12 odešlo všechno, co ve frontě leželo, pod PRÁVĚ přihlášeným účtem — a resave
// ukládá podle JWT. Na sdíleném zařízení by se neuložené čtení jednoho člověka (jméno, otázka, text) zapsalo do deníku toho, kdo se
// přihlásí po něm. Nalezeno při inventuře úložiště pro zásady soukromí.
// Co dělá: protlačí skutečné _pendAdd a _flushPending (runar-utils.js) s podvrženým callProxy a localStorage: položka účtu A nese jeho
// id; pod účtem B se neodešle a zůstane ve frontě; pod A odejde a po potvrzení zmizí; položka bez id účtu (z doby před opravou) jde
// jako dřív. Neumí: server (resave sám vlastníka položky nekontroluje — ví jen JWT). Útok: scripts/protipriklady.py → PRIPADY.
//   node scripts/verify_fronta_ucet.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const V2 = path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..'), 'v2');
const store = {};
const S = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, Promise,
  localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} },
  setTimeout: () => 0, clearTimeout: () => {} };
S.window = S; S.self = S; S.globalThis = S;
vm.createContext(S);
let code = 'var currentUser = null; var lang = "en"; var __posl = [];\n'
         + 'var callProxy = async function (s, p, t, u, c, meta, mode) {\n'
         + '  __posl.push({ podpis: meta && meta.podpis, mode: mode, polozka: meta && (meta.ask_entry_id || meta.id), ucet: currentUser && currentUser.id });\n'
         + '  return { saved: true };\n};\n';
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-utils.js'])
  code += fs.readFileSync(path.join(V2, f), 'utf8') + '\n;\n';
try { vm.runInContext(code, S, { filename: 'fronta-ucet.js' }); }
catch (e) { console.log('FAIL  nepodařilo se načíst runar-utils.js: ' + e.message); process.exit(1); }
const run = (c) => vm.runInContext(c, S);
const fronta = (k) => JSON.parse(store[k] || '[]');
let fail = 0;
const ok = (c, m) => { console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fail++; };

(async () => {
  run('currentUser = { id: "A" };');
  run('_pendAdd("pendingReadings", { id: "rA", journal: { id: "rA", kind: "single" }, model_text: "x", podpis: "pR" });');
  run('_pendAdd("pendingAsks", { id: "qA", reading_id: "rA", question: "q", answer: "a", model_text: "a", podpis: "pQ" });');
  ok(fronta('pendingReadings')[0] && fronta('pendingReadings')[0].uid === 'A' && fronta('pendingAsks')[0] && fronta('pendingAsks')[0].uid === 'A',
     'položka ve frontě nese účet, který ji vytvořil');

  run('currentUser = { id: "B" }; __posl.length = 0;');
  await run('_flushPending()');
  const podB = run('__posl.slice()');
  ok(podB.length === 0, 'pod jiným účtem se cizí čtení ani Ask neodešle — odesláno: ' + JSON.stringify(podB));
  ok(fronta('pendingReadings').length === 1 && fronta('pendingAsks').length === 1, 'cizí položky zůstanou ve frontě pro svůj účet');

  run('currentUser = { id: "A" }; __posl.length = 0;');
  await run('_flushPending()');
  const podA = run('__posl.slice()');
  ok(podA.length === 2 && podA.every((x) => x.ucet === 'A' && x.mode === 'resave'), 'pod svým účtem odejdou obě — odesláno: ' + JSON.stringify(podA));
  ok(podA.map((x) => x.podpis).join() === 'pR,pQ', 'obě nesou podpis serveru (bez něj je resave odmítne)');
  ok(fronta('pendingReadings').length === 0 && fronta('pendingAsks').length === 0, 'po potvrzení serveru fronta zmizí');

  store.pendingReadings = JSON.stringify([{ id: 'rStara', journal: { id: 'rStara' }, model_text: 'x' }]);
  run('currentUser = { id: "B" }; __posl.length = 0;');
  await run('_flushPending()');
  ok(run('__posl.length') === 1, 'položka bez účtu (z doby před opravou) jde jako dřív');

  // ── Server položku odmítl kvůli podpisu (2026-12-29): bez podpisu pryč hned, s podpisem až po pátém odmítnutí, výpadek nezahodí nic ──
  run('currentUser = { id: "A" }; var __puvodni = callProxy; var __chyba = "unsigned"; callProxy = async function () { return { error: __chyba, status: 403 }; };');
  store.pendingReadings = JSON.stringify([{ id: 'bez', uid: 'A', journal: { id: 'bez' }, model_text: 'x' }, { id: 's', uid: 'A', journal: { id: 's' }, model_text: 'x', podpis: 'p' }]);
  store.pendingAsks = JSON.stringify([{ id: 'qs', uid: 'A', reading_id: 's', podpis: 'p' }]);
  const kolik = () => fronta('pendingReadings').map((x) => x.id).join() + '|' + fronta('pendingAsks').map((x) => x.id).join();
  await run('_flushPending()');
  ok(kolik() === 's|qs', 'odmítnutí: položka bez podpisu odejde z fronty, podepsaná zůstane — ' + kolik());
  run('__chyba = "server_error"'); for (let i = 0; i < 8; i++) await run('_flushPending()');
  ok(kolik() === 's|qs', 'výpadek serveru nezahodí nic — ' + kolik());
  run('__chyba = "unsigned"'); for (let i = 0; i < 3; i++) await run('_flushPending()');
  ok(kolik() === 's|qs', 'po čtvrtém odmítnutí podepsaná položka ještě čeká — ' + kolik());
  await run('_flushPending()');
  ok(kolik() === '|', 'páté odmítnutí ji zahodí, fronta je prázdná — ' + kolik());
  run('callProxy = __puvodni;');

  // ── Odpověď serveru se cestou ztratila (2026-12-29) ─────────────────────────────────────────────────────────────────────
  // Telefon přepne jinam, spojení spadne, server ale čtení dokončí, strhne a uloží. Skutečné callProxy (runar-app.js) tu dostane síť, která
  // spadne, a databázi, kde se text objeví až po chvíli; hodiny jsou falešné. Měří se, co appka vrátí obrazovce a jak dlouho člověk čeká.
  const app = fs.readFileSync(path.join(V2, 'runar-app.js'), 'utf8');
  const a1 = app.indexOf('var ZTRACENO_MS'), b1 = app.indexOf('// Vrátí true, pokud čtení za');
  if (a1 < 0 || b1 < a1) { console.log('FAIL  v runar-app.js chybí ZTRACENO_MS / callProxy'); process.exit(1); }
  const ztrata = async (o) => {
    let cas = 1e6, dotazu = 0;
    const X = { console: { log() {}, warn() {}, error() {} }, Promise, JSON, Math, Date: { now: () => cas }, casovyStrop: () => undefined,
      setTimeout: (f, ms) => { cas += ms; Promise.resolve().then(f); }, PROXY: 'x', _stinVezmi: () => undefined, updateAuthUI() {}, _prihlaseniVyprselo: () => false,
      currentUser: { id: 'A' }, userTier: 'premium', userCredits: 0,
      fetch: async () => { cas += o.spadlo; if (o.odhlasi) X.currentUser = null; throw new Error('Load failed'); } };
    const start = cas;
    const q = (tab) => { const e = {}; const p = { select: () => p, eq: (k, v) => { e[k] = v; return p; }, maybeSingle: async () => { dotazu++;
      if (o.bezSite && cas - start < o.bezSite) return { data: null, error: { message: 'Failed to fetch' } };
      const r = cas - start >= (o.hotovo ?? 1e9) ? o.radek : null;
      return { data: r && r.tab === tab && r.kdo === e[tab === 'readings' ? 'user_id' : 'id'] && (tab !== 'readings' || r.id === e.id) ? r : null, error: null }; } }; return p; };
    X.sb = { auth: { getSession: async () => { if (o.bezRelace) throw new Error('offline'); return { data: { session: { access_token: 't' } } }; } }, from: q };
    vm.createContext(X); vm.runInContext(app.slice(a1, b1), X);
    const r = await X.callProxy('s', 'p', 1, false, 1, o.journal, o.mode || '');
    return { r, ceka: Math.round((cas - start) / 1000), dotazu };
  };
  const JED = { id: 'r1', kind: 'single' }, radek = { tab: 'readings', kdo: 'A', id: 'r1', rune_glyph: 'ᚠ', short_text: 'Hotové čtení.', deep_text: '', follow_up: [{ id: 'q0', a: 'jiná' }, { id: 'q1', a: 'Odpověď.' }], prompt_draws: { image: 'x' } };
  let v = await ztrata({ spadlo: 2000, hotovo: 6000, radek, journal: JED });
  ok(v.r.text === 'Hotové čtení.' && v.r.reading_id === 'r1' && !v.r.error, 'spojení spadlo během čtení: hotové čtení se dohledá a ukáže — ' + JSON.stringify(v.r).slice(0, 90));
  v = await ztrata({ spadlo: 2000, hotovo: 6000, radek: Object.assign({}, radek, { rune_glyph: '✦', short_text: 'ᚠ FEHU', deep_text: 'Hotový výklad.' }), journal: { id: 'r1', kind: 'spread' } });
  ok(v.r.text === 'Hotový výklad.', 'totéž u výkladu z víc run (text, ne řádek run) — ' + v.r.text);
  v = await ztrata({ spadlo: 2000, hotovo: 5000, radek, mode: 'ask', journal: { kind: 'ask', reading_id: 'r1', ask_entry_id: 'q1' } });
  ok(v.r.text === 'Odpověď.' && v.r.ask_saved === true, 'Ask: dohledá se odpověď na TUHLE otázku — ' + v.r.text);
  v = await ztrata({ spadlo: 2000, hotovo: 5000, radek: { tab: 'user_profiles', kdo: 'A', life_rune_text: 'Životní runa.' }, mode: 'life_rune', journal: null });
  ok(v.r.text === 'Životní runa.', 'životní runa se dohledá v profilu — ' + v.r.text);
  v = await ztrata({ spadlo: 40000, bezSite: 45000, hotovo: 6000, radek, journal: JED });
  ok(v.r.text === 'Hotové čtení.', 'telefon spal a síť se vrátila později: čtení se dohledá — po ' + v.ceka + ' s');
  v = await ztrata({ spadlo: 40000, hotovo: 50000, radek, journal: JED });
  ok(v.r.text === 'Hotové čtení.', 'návrat po půl minutě, server ještě píše: čeká se dál a čtení se dohledá — po ' + v.ceka + ' s');
  v = await ztrata({ spadlo: 100, bezSite: 1e9, journal: JED });
  ok(v.r.error === 'network_error' && v.ceka < 2 && v.dotazu === 1, 'bez signálu od začátku: chyba hned, bez čekání — ' + v.ceka + ' s');
  v = await ztrata({ spadlo: 2000, journal: JED });
  ok(v.r.error === 'network_error' && v.ceka >= 25 && v.ceka <= 40, 'server čtení nedokončil: chyba do 40 s — ' + v.ceka + ' s');
  v = await ztrata({ spadlo: 2000, hotovo: 3000, radek: Object.assign({}, radek, { kdo: 'B' }), journal: JED });
  ok(v.r.error === 'network_error', 'čtení cizího účtu se neukáže');
  v = await ztrata({ spadlo: 2000, hotovo: 3000, radek, journal: JED, odhlasi: true });
  ok(v.r.error === 'network_error' && v.dotazu === 0, 'kdo se mezitím odhlásil, nic nedostane');
  v = await ztrata({ spadlo: 2000, journal: null });
  ok(v.r.error === 'network_error' && v.dotazu === 0 && v.ceka <= 2, 'čtení, které se neukládá (pro někoho jiného): chyba hned');
  v = await ztrata({ spadlo: 2000, journal: JED, bezRelace: true });
  ok(v.r.error === 'network_error' && v.dotazu === 0, 'požadavek vůbec neodešel: nic se nehledá');

  if (fail) { console.log('FAIL  fronta neuložených čtení: ' + fail + ' kroků neprošlo'); process.exit(1); }
  console.log('OK    fronta neuložených čtení patří účtu, který ji vytvořil — čtení i Ask; cizí zůstane ve frontě, stará jde jako dřív; ztracená odpověď se dohledá');
})();
