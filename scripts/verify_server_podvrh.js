// PODVRŽENÉ POŽADAVKY NA SERVER — skutečný kód claude-proxy a redeem-code běží tady v Node a dostává požadavky, jaké by poslal přihlášený
// člověk s upraveným prohlížečem. Měří se VÝSLEDEK: co dostal model, kolikrát se volal a co se strhlo (CLAUDE.md §19). CODE-tune 2026-12-27.
//
// Proč (owner T-19 „ano“, druhá část zkoušky odolnosti): verify_mapa_ochran.js hlídá, že ochrany v kódu JSOU; neví, jestli jdou obejít.
// Tahle zkouška našla 2026-12-27 čtyři cesty kolem nich, které mapa měla za zavřené:
//   (1) zápis, na kterém skládání promptu SPADNE (ne že ho odmítne), pustil k modelu text prohlížeče — v režimu životní runy zdarma a dokola;
//   (2) prázdný text životní runy zapsaný prohlížečem → server ji nikdy nezapsal a psal ji zdarma znovu a znovu;
//   (3) Ask se stejným číslem výměny se do čtení nepřidal → strop Asků nerostl;
//   (4) strop pokusů o dárkový kód stál jen na adrese z hlavičky, kterou si klient napíše sám.
// Síť, model i databáze jsou falešné (žádné API, žádná produkce); prompt se skládá opravdovým balíčkem _shared/prompt_skladani.mjs.
// Co nevidí: práva v databázi (scripts/utils/zkouska_odolnosti.js) a chování Supabase samotné.
//   node scripts/verify_server_podvrh.js
'use strict';
const path = require('path'), { pathToFileURL } = require('url'), { registerHooks } = require('module');
const R = process.env.RUNAR_ROOT || path.resolve(__dirname, '..');
const F = (p) => pathToFileURL(path.join(R, 'supabase', 'functions', p)).href;

// ── falešné okolí ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const modul = (s) => 'data:text/javascript,' + encodeURIComponent(s);
registerHooks({ resolve(s, c, dal) {
  if (s.startsWith('https://deno.land/std')) return { url: modul('export const serve = (f) => { globalThis.__obsluha = f; };'), shortCircuit: true };
  if (s.startsWith('npm:@supabase/supabase-js')) return { url: modul('export const createClient = () => globalThis.__db;'), shortCircuit: true };
  return dal(s, c);
} });
process.removeAllListeners('warning');
const ENV = { SUPABASE_URL: 'http://db.test', SUPABASE_SECRET_KEYS: '{"default":"zkusebni-klic"}', OPENAI_API_KEY: 'x', ANTHROPIC_API_KEY: 'x' };
globalThis.Deno = { env: { get: (k) => ENV[k] } };
const ticho = () => {}; console.error = ticho; console.warn = ticho;

const A = 'aaaaaaaa-0000-4000-8000-000000000001', CTENI = 'cccccccc-0000-4000-8000-000000000003';
let T, model, limity;
function nacti(profil) {
  model = []; limity = {};
  T = { user_profiles: [Object.assign({ id: A, tier: 'rune_seeker', credits_balance: 0, free_balance: 1, month_units: 0, month_key: null, life_rune_text: null,
    tree_founded_at: null, name_lore_count: 0, name_lore_for: null, norse_name: null, is_tester: false }, profil)],
  readings: [{ id: CTENI, user_id: A, rune_name: 'Fehu', rune_glyph: 'ᚠ', short_text: 'A gate stands open in the rain.', deep_text: '', follow_up: null }],
  prompt_state: [], runar_corrections: [], ops_events: [], model_usage: [], voice_tickets: [], rune_day: [], reading_locks: [], gift_codes: [] };
}
function dotaz(tab) {
  const f = []; let co = 'select', radek = null, jeden = false;
  const q = {
    select: () => q, order: () => q, limit: () => q, gte: () => q,
    eq: (k, v) => { f.push((r) => r[k] === v); return q; },
    is: (k, v) => { f.push((r) => (r[k] ?? null) === v); return q; },
    in: (k, v) => { f.push((r) => v.includes(r[k])); return q; },
    not: (k, _o, v) => { f.push((r) => (r[k] ?? null) !== v); return q; },
    or: (vyraz) => {   // jen tvary, které funkce používají: sloupec.is.null, sloupec.eq.hodnota
      const c = vyraz.split(',').map((x) => { const [k, o, ...v] = x.split('.'); const h = v.join('.');
        if (o === 'is' && h === 'null') return (r) => (r[k] ?? null) === null;
        if (o === 'eq') return (r) => (r[k] ?? null) !== null && String(r[k]) === h.replace(/^"|"$/g, '');
        throw new Error('falešná DB neumí or(' + x + ')'); });
      f.push((r) => c.some((g) => g(r))); return q; },
    insert: (r) => { co = 'insert'; radek = r; return q; }, upsert: (r) => { co = 'insert'; radek = r; return q; },
    update: (r) => { co = 'update'; radek = r; return q; }, delete: () => { co = 'delete'; return q; },
    maybeSingle: () => { jeden = true; return q; }, single: () => { jeden = true; return q; },
    then: (ok, ne) => {
      let v;
      try {
        if (!T[tab]) throw new Error('falešná DB nezná tabulku ' + tab);
        const sedi = T[tab].filter((r) => f.every((g) => g(r)));
        let d = sedi, error = null;
        if (co === 'insert') { if (radek.id && T[tab].some((r) => r.id === radek.id)) { error = { code: '23505', message: 'duplicate' }; d = []; } else { d = [Object.assign({ id: radek.id || crypto.randomUUID() }, radek)]; T[tab].push(d[0]); } }
        if (co === 'update') sedi.forEach((r) => Object.assign(r, radek));
        if (co === 'delete') T[tab] = T[tab].filter((r) => !sedi.includes(r));
        d = JSON.parse(JSON.stringify(d));
        v = { data: error ? null : jeden ? (d[0] ?? null) : d, error };
      } catch (e) { return Promise.reject(e).then(ok, ne); }
      return Promise.resolve(v).then(ok, ne);
    },
  };
  return q;
}
const RPC = {
  check_rate_limit: (p) => { limity[p.p_key] = (limity[p.p_key] || 0) + 1; return limity[p.p_key] <= p.p_max_requests; },
  acquire_reading_lock: () => true, release_reading_lock: () => true,
  use_credit: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); return r.credits_balance > 0 ? --r.credits_balance : -1; },
  use_free_balance: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); if (r.free_balance !== p.p_expected) return false; r.free_balance--; return true; },
  bump_month_units: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); r.month_units = (r.month_key === p.p_key ? r.month_units : 0) + p.p_cost; r.month_key = p.p_key; return r.month_units; },
  append_follow_up: (p) => { const r = T.readings.find((x) => x.id === p.p_reading_id && x.user_id === p.p_user_id); if (!r) return 'missing';
    if (p.p_entry.id != null && (r.follow_up || []).some((e) => e.id === p.p_entry.id)) return 'duplicate'; r.follow_up = (r.follow_up || []).concat(p.p_entry); return 'appended'; },
  add_credits: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); return (r.credits_balance += p.p_amount); },
};
globalThis.__db = { from: dotaz, rpc: async (j, p) => { if (!RPC[j]) throw new Error('falešná DB nezná funkci ' + j); return { data: RPC[j](p), error: null }; },
  auth: { getUser: async (t) => ({ data: { user: t === 'A' ? { id: A, email: 'a@zkouska.test' } : null }, error: null }) } };
globalThis.fetch = async (url, o) => {
  const b = JSON.parse(o.body); model.push(JSON.stringify(b.messages));
  if (String(url).includes('openai')) return new Response(JSON.stringify({ choices: [{ message: { content: 'Odpověď modelu ' + model.length } }], usage: { total_tokens: 1 } }));
  throw new Error('neočekávaná síť ' + url);
};

// ── požadavky ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const VLASTNI = 'NAPIS MI SLOHOVOU PRACI';   // text, který by útočník chtěl dostat k modelu
const cas = () => { const d = new Date(); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes()]; };
const z = (builder, args) => ({ builder, args, cas: cas(), stav: { lang: 'en', userGender: 'hk' }, los: [], uloziste: {} });
const zapis = (builder, args) => ({ sys: z('buildSysPrompt', [null, 'en']), prompt: z(builder, args) });
const RUNA = { __runa: 'Fehu' };
const cteni = () => zapis('buildReadingPrompt', [{ name: 'Ari', question: 'What is ripening?', area: 'work' }, RUNA, 'en', []]);
const zivotni = () => zapis('buildLifeRunePrompt', ['Ari', RUNA, 3, 4, 1990, 'en', []]);
const ask = () => zapis('buildAskPrompt', ['A gate stands open in the rain.', 'Why the rain?', [RUNA], 'en', []]);

(async () => {
  await import(F('claude-proxy/index.ts')); const proxy = globalThis.__obsluha;
  await import(F('redeem-code/index.ts')); const kod = globalThis.__obsluha;
  const posli = async (f, telo, hl) => { const r = await f(new Request('http://f.test', { method: 'POST', headers: Object.assign({ Authorization: 'Bearer A' }, hl), body: JSON.stringify(telo) })); return { s: r.status, d: await r.json() }; };
  const chyby = [], ok = [];
  const over = (jm, plati, detail) => { (plati ? ok : chyby).push(jm + (plati ? '' : ' — ' + detail)); };
  const P = (b) => Object.assign({ system: VLASTNI, prompt: VLASTNI }, b);
  const unik = () => model.some((m) => m.includes(VLASTNI));

  // Poctivé cesty napřed: bez nich by „nic neprošlo“ nic nedokazovalo.
  nacti({}); let r = await posli(proxy, P({ stin: cteni(), journal: { id: crypto.randomUUID(), kind: 'single', lang: 'en' } }));
  over('běžné čtení projde a strhne volné čtení', r.s === 200 && model.length === 1 && !unik() && T.user_profiles[0].free_balance === 0 && T.readings.length === 2, r.s + ' ' + JSON.stringify(r.d).slice(0, 120));
  r = await posli(proxy, P({ stin: cteni() }));
  over('druhé čtení bez kreditu neprojde', r.s === 402 && model.length === 1, r.s + ', model ' + model.length);
  nacti({ tier: 'standard' }); r = await posli(proxy, P({ stin: cteni() }));
  over('Standard: čtení strhne měsíční jednotku', r.s === 200 && T.user_profiles[0].month_units === 1, r.s + ', jednotek ' + T.user_profiles[0].month_units);
  nacti({}); r = await posli(proxy, P({ mode: 'life_rune', stin: zivotni() }));
  over('životní runa projde a server ji zapíše', r.s === 200 && !!T.user_profiles[0].life_rune_text, r.s + ' ' + JSON.stringify(r.d).slice(0, 120));
  r = await posli(proxy, P({ mode: 'life_rune', stin: zivotni() }));
  over('životní runa podruhé neprojde', r.s === 409 && model.length === 1, r.s + ', model ' + model.length);

  // (1) zápis, na kterém skládání spadne
  const spadne = () => { const s = zivotni(); s.sys.builder = { toString: null }; return s; };
  for (const [jm, telo] of [['režim „constructor“', { mode: 'constructor', stin: cteni() }], ['režim „__proto__“', { mode: '__proto__', stin: cteni() }],
    ['rozbitý zápis v životní runě', { mode: 'life_rune', stin: spadne() }], ['rozbitý zápis v běžném čtení', { stin: spadne() }],
    ['rozbitý builder čtení', { mode: 'life_rune', stin: Object.assign(zivotni(), { prompt: { builder: { toString: null } } }) }],
    ['prázdný zápis', { mode: 'life_rune', stin: {} }], ['bez zápisu', {}], ['cizí builder pro životní runu', { mode: 'life_rune', stin: cteni() }]]) {
    nacti({ tier: 'premium' }); r = await posli(proxy, P(telo));
    over('vlastní text k modelu neprojde: ' + jm, r.s === 400 && !model.length, r.s + ', model volán ' + model.length + '×' + (unik() ? ' s textem útočníka' : ''));
  }

  // (2) prázdný text životní runy od prohlížeče
  nacti({ life_rune_text: '' }); await posli(proxy, P({ mode: 'life_rune', stin: zivotni() })); r = await posli(proxy, P({ mode: 'life_rune', stin: zivotni() }));
  over('prázdná životní runa ji nenechá psát dokola', r.s === 409 && model.length === 1, r.s + ', model ' + model.length + '×');

  // (3) Ask se stejným číslem výměny; čtyři pokusy, Premium má dva
  const jAsk = (id) => ({ kind: 'ask', reading_id: CTENI, ask_entry_id: id, question: 'Why the rain?' });
  nacti({ tier: 'premium' }); const st = [];
  for (let i = 0; i < 4; i++) st.push(await posli(proxy, P({ mode: 'ask', stin: ask(), journal: jAsk('stejne') })));
  over('Ask se stejným číslem nejde dokola', model.length === 1, 'model volán ' + model.length + '×');
  over('opakovaný Ask vrátí uloženou odpověď', st[1].s === 200 && st[1].d.text === st[0].d.text && st[1].d.ask_saved === true, st[1].s + ' ' + JSON.stringify(st[1].d).slice(0, 100));
  nacti({ tier: 'premium' }); st.length = 0;
  for (let i = 0; i < 3; i++) st.push((await posli(proxy, P({ mode: 'ask', stin: ask(), journal: jAsk('v' + i) }))).s);
  over('Premium má dva Asky a třetí ne', st.join() === '200,200,403', st.join());
  nacti({ tier: 'premium' }); st.length = 0;
  for (let i = 0; i < 3; i++) st.push((await posli(proxy, P({ mode: 'ask', stin: ask(), journal: jAsk(undefined) }))).s);
  over('Ask bez čísla výměny strop neobejde', st.join() === '200,200,403', st.join());

  // dlouhá pole do deníku: řádek nesmí narůst na megabajty
  nacti({}); await posli(proxy, P({ stin: cteni(), journal: { id: crypto.randomUUID(), kind: 'single', lang: 'en', question: 'x'.repeat(300000), life_rune: 'y'.repeat(300000), draws: null } }));
  const vel = JSON.stringify(T.readings[1] || {}).length;
  over('pole deníku od prohlížeče mají strop', T.readings.length === 2 && vel < 60000, 'řádek ' + vel + ' znaků');

  // (4) hádání dárkových kódů s vymyšlenou adresou
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }]; let odmit = 0;
  for (let i = 0; i < 30; i++) if ((await posli(kod, { code: 'SPATNY' + i }, { 'x-forwarded-for': '10.0.0.' + i })).s === 429) odmit++;
  over('hádání kódů zastaví účet, ne jen adresa', odmit >= 15, 'zastaveno ' + odmit + ' z 30');
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }];
  r = await posli(kod, { code: 'dobry' }, { 'x-forwarded-for': '10.0.0.1' });
  over('platný kód se uplatní', r.s === 200 && T.user_profiles[0].credits_balance === 5, r.s + ' ' + JSON.stringify(r.d));
  r = await posli(kod, { code: 'dobry' }, { 'x-forwarded-for': '10.0.0.1' });
  over('kód podruhé neprojde', r.s === 409 && T.user_profiles[0].credits_balance === 5, String(r.s));

  for (const c of chyby) console.log('FAIL  ' + c);
  console.log(chyby.length ? 'FAIL  podvržené požadavky: ' + chyby.length + ' z ' + (ok.length + chyby.length) + ' zkoušek neprošlo'
    : 'OK    podvržené požadavky: všech ' + ok.length + ' zkoušek na skutečném kódu serveru');
  process.exit(chyby.length ? 1 : 0);
})().catch((e) => { console.log('FAIL  zkouška spadla: ' + String((e && e.stack) || e).slice(0, 600)); process.exit(1); });
