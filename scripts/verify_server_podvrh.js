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
const ENV = { SUPABASE_URL: 'http://db.test', SUPABASE_SECRET_KEYS: '{"default":"zkusebni-klic"}', OPENAI_API_KEY: 'x', ANTHROPIC_API_KEY: 'x', ELEVENLABS_API_KEY: 'x', OPS_CRON_SECRET: 'cron' };
globalThis.Deno = { env: { get: (k) => ENV[k] }, serve: (f) => { globalThis.__obsluha = f; } };
const ticho = () => {}; console.error = ticho; console.warn = ticho;

const A = 'aaaaaaaa-0000-4000-8000-000000000001', CTENI = 'cccccccc-0000-4000-8000-000000000003';
let T, model, limity;
function nacti(profil) {
  model = []; limity = {};
  T = { user_profiles: [Object.assign({ id: A, tier: 'rune_seeker', credits_balance: 0, free_balance: 1, month_units: 0, month_key: null, life_rune_text: null,
    tree_founded_at: null, name_lore_count: 0, name_lore_for: null, norse_name: null, is_tester: false }, profil)],
  readings: [{ id: CTENI, user_id: A, rune_name: 'Fehu', rune_glyph: 'ᚠ', short_text: 'A gate stands open in the rain.', deep_text: '', follow_up: null }],
  prompt_state: [], credit_ledger: [], runar_corrections: [], ops_events: [], model_usage: [], voice_tickets: [], rune_day: [], reading_locks: [], gift_codes: [] };
}
function dotaz(tab) {
  const f = []; let co = 'select', radek = null, jeden = false, odR = 0, poR = 1e9, kon = null;
  const g = (r, k) => { const [a, b] = String(k).split('->>'); return b ? (r[a] || {})[b] : r[a]; };   // sloupec->>klíč
  const q = {
    select: () => q, order: () => q, limit: (n) => { poR = Math.min(poR, odR + n - 1); return q; }, gte: (k, v) => { f.push((r) => r[k] == null || String(r[k]) >= String(v)); return q; }, lte: (k, v) => { f.push((r) => String(r[k]) <= String(v)); return q; }, ilike: () => { f.push(() => false); return q; }, neq: (k, v) => { f.push((r) => r[k] !== v); return q; }, range: (a, b) => { odR = a; poR = b; return q; },
    eq: (k, v) => { f.push((r) => g(r, k) === v); return q; },
    is: (k, v) => { f.push((r) => (r[k] ?? null) === v); return q; },
    in: (k, v) => { f.push((r) => v.includes(r[k])); return q; },
    not: (k, _o, v) => { f.push((r) => (r[k] ?? null) !== v); return q; },
    or: (vyraz) => {   // jen tvary, které funkce používají: sloupec.is.null, sloupec.eq.hodnota
      if (/and\(/.test(vyraz)) { f.push(() => false); return q; }   // zprávy po lhůtě (ops-watch) — tady žádné nejsou
      const c = vyraz.split(',').map((x) => { const [k, o, ...v] = x.split('.'); const h = v.join('.');
        if (o === 'is' && h === 'null') return (r) => (r[k] ?? null) === null;
        if (o === 'eq') return (r) => (r[k] ?? null) !== null && String(r[k]) === h.replace(/^"|"$/g, '');
        throw new Error('falešná DB neumí or(' + x + ')'); });
      f.push((r) => c.some((g) => g(r))); return q; },
    insert: (r) => { co = 'insert'; radek = r; return q; }, upsert: (r, o) => { co = 'insert'; radek = r; kon = (o || {}).onConflict || null; return q; },
    update: (r) => { co = 'update'; radek = r; return q; }, delete: () => { co = 'delete'; return q; },
    maybeSingle: () => { jeden = true; return q; }, single: () => { jeden = true; return q; },
    then: (ok, ne) => {
      let v;
      try {
        if (!T[tab]) throw new Error('falešná DB nezná tabulku ' + tab);
        if (vypadek[tab] && !--vypadek[tab]) return Promise.resolve({ data: null, error: { code: '', message: 'tajemstvi databaze' } }).then(ok, ne);   // n-tý dotaz na tabulku selže
        if (kon && tab === 'ops_alert_state') { for (const x of [].concat(radek)) { T[tab] = T[tab].filter((y) => y[kon] !== x[kon]); T[tab].push(x); } return Promise.resolve({ data: null, error: null }).then(ok, ne); }
        const sedi = T[tab].filter((r) => f.every((g) => g(r)));
        let d = sedi, error = null;
        if (co === 'insert') { if (radek.id && T[tab].some((r) => r.id === radek.id)) { error = { code: '23505', message: 'duplicate' }; d = []; } else { d = [Object.assign({ id: radek.id || crypto.randomUUID() }, radek)]; T[tab].push(d[0]); } }
        if (co === 'update') sedi.forEach((r) => Object.assign(r, radek));
        if (co === 'delete') T[tab] = T[tab].filter((r) => !sedi.includes(r));
        const pocet = sedi.length;
        if (co === 'select') d = d.slice(odR, Math.min(poR + 1, odR + 1000));   // jako PostgREST: nejvýš 1000 řádků, zbytek tiše chybí
        d = JSON.parse(JSON.stringify(d));
        v = { data: error ? null : jeden ? (d[0] ?? null) : d, error, count: pocet };
      } catch (e) { return Promise.reject(e).then(ok, ne); }
      return Promise.resolve(v).then(ok, ne);
    },
  };
  return q;
}
const RPC = {
  check_rate_limit: (p) => { limity[p.p_key] = (limity[p.p_key] || 0) + 1; if (T.rate_limits) T.rate_limits.push({ key: p.p_key, window_start: new Date().toISOString(), count: 1 }); return limity[p.p_key] <= p.p_max_requests; },
  acquire_reading_lock: (p) => { if (T.reading_locks.some((x) => x.user_id === p.p_user_id)) return false; T.reading_locks.push({ user_id: p.p_user_id, token: p.p_token }); return true; },
  release_reading_lock: (p) => { T.reading_locks = T.reading_locks.filter((x) => x.token !== p.p_token); return true; },
  use_credit: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); return r.credits_balance > 0 ? --r.credits_balance : -1; },
  use_free_balance: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); if (r.free_balance !== p.p_expected) return false; r.free_balance--; return true; },
  bump_month_units: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); r.month_units = (r.month_key === p.p_key ? r.month_units : 0) + p.p_cost; r.month_key = p.p_key; return r.month_units; },
  append_follow_up: (p) => { const r = T.readings.find((x) => x.id === p.p_reading_id && x.user_id === p.p_user_id); if (!r) return 'missing';
    if (p.p_entry.id != null && (r.follow_up || []).some((e) => e.id === p.p_entry.id)) return 'duplicate'; r.follow_up = (r.follow_up || []).concat(p.p_entry); return 'appended'; },
  add_credits: (p) => { const r = T.user_profiles.find((x) => x.id === p.p_user_id); (T.credit_ledger = T.credit_ledger || []).push({ id: 1, user_id: p.p_user_id, asset: 'credit', delta: p.p_amount, at: new Date().toISOString() }); return (r.credits_balance += p.p_amount); },
};
let podpisChyba = '', audio = [], vypadek = {}, rpcChyba = {}, rpcPresto = false;   // vypadek[tabulka] = kolikátý dotaz selže · rpcPresto = databáze to provedla, jen odpověď nedošla
globalThis.__db = { storage: { from: () => ({ upload: async (c) => { audio.push(c); return { error: null }; }, createSignedUrl: async (c) => podpisChyba ? { data: null, error: { message: podpisChyba } } : { data: { signedUrl: 'http://u/' + c } } }) }, from: dotaz, rpc: async (j, p) => { if (!RPC[j]) throw new Error('falešná DB nezná funkci ' + j); if (rpcChyba[j]) { if (rpcPresto) RPC[j](p); return { data: null, error: rpcChyba[j] }; } return { data: RPC[j](p), error: null }; },
  auth: { getUser: async (t) => ({ data: { user: t === 'A' ? { id: A, email: 'a@zkouska.test' } : null }, error: null }) } };
let solPrazdny = false, solText = null, claudeText = null, hlasStav = 200, hlasu = 0;
// Čekání funkcí mezi pokusy (mazání nahrávky na pozadí 2–20 s) se zkrátí tisíckrát: zkouška jím stála 50 z 51 s a běží jednou na každý útok
// (2026-12-30). Pokusů je pořád stejně a stropy, které volání ruší (abort), zůstávají v plné délce.
const casovac = globalThis.setTimeout;
globalThis.setTimeout = (f, ms, ...a) => casovac(f, ms >= 1000 && !/abort/.test(String(f)) ? ms / 1000 : ms, ...a);
globalThis.fetch = async (url, o) => {
  if (String(url).includes('elevenlabs.io')) {
    if (String(url).includes('text-to-speech')) { hlasu++; return hlasStav === 200 ? new Response(JSON.stringify({ audio_base64: 'AAAA', alignment: null })) : new Response('tajny duvod dodavatele', { status: hlasStav }); }
    return new Response(JSON.stringify({ character_count: 1, character_limit: 100000, history: [] }));
  }
  await new Promise((ok2) => setTimeout(ok2, 15));   // model chvíli píše — souběžné požadavky se opravdu potkají
  const b = JSON.parse(o.body); model.push(JSON.stringify(b.messages));
  if (String(url).includes('openai')) return new Response(JSON.stringify({ choices: [{ message: { content: solPrazdny ? '' : solText || 'Odpověď modelu ' + model.length } }], usage: { total_tokens: 1 } }));
  if (String(url).includes('anthropic')) return new Response(JSON.stringify({ model: 'claude-zkouska', content: [{ type: 'text', text: claudeText || 'Záložní text' }], usage: { input_tokens: 1 } }));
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
  await import(F('elevenlabs-proxy/index.ts')); const hlas = globalThis.__obsluha;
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

  // (5) souběžné požadavky (2026-12-29): strop rituálu a Asku se čte z databáze, takže bez zámku prošly všechny, než se zapsal první
  const naraz = async (n, telo) => (await Promise.all(Array.from({ length: n }, (_x, i) => posli(proxy, P(telo(i)))))).map((x) => x.s).sort().join();
  nacti({}); let ss = await naraz(4, () => ({ mode: 'life_rune', stin: zivotni() }));
  over('čtyři životní runy naráz zaplatí model jednou', ss === '200,429,429,429' && model.length === 1, ss + ', model ' + model.length + '×');
  over('zámek se po životní runě uvolní', !T.reading_locks.length, T.reading_locks.length + ' zámků');
  nacti({ tier: 'premium' }); ss = await naraz(5, (i) => ({ mode: 'ask', stin: ask(), journal: jAsk('s' + i) }));
  over('pět Asků naráz strop neobejde', model.length === 1 && ss === '200,429,429,429,429', ss + ', model ' + model.length + '×');
  st.length = 0; for (let i = 0; i < 2; i++) st.push((await posli(proxy, P({ mode: 'ask', stin: ask(), journal: jAsk('p' + i) }))).s);
  over('po souběhu má Premium pořád svůj druhý Ask', st.join() === '200,403', st.join());
  nacti({ norse_name: 'Ari' }); ss = await naraz(3, () => ({ mode: 'name_lore', stin: zapis('buildNameLorePrompt', ['Ari', null, 'en', []]) }));
  over('tři rozbory jména naráz zaplatí model jednou', model.length === 1 && T.user_profiles[0].name_lore_count === 1, ss + ', model ' + model.length + '×');
  nacti({ tier: 'premium', month_units: 74, month_key: new Date().toISOString().slice(0, 7) }); ss = await naraz(3, () => ({ stin: cteni() }));
  over('poslední měsíční čtení nejde vzít třikrát naráz', ss === '200,429,429' && T.user_profiles[0].month_units === 75, ss + ', jednotek ' + T.user_profiles[0].month_units);

  // (6) pád uvnitř serveru: člověk nedostane text výjimky, provoz se to dozví, zámek nezůstane viset
  nacti({}); const puvodni = RPC.use_free_balance; RPC.use_free_balance = () => { throw new Error('vnitrni tajemstvi'); };
  r = await posli(proxy, P({ stin: cteni() })); RPC.use_free_balance = puvodni; await new Promise((o2) => setTimeout(o2, 5));
  over('pád serveru: obecná hláška, záznam v provozu, zámek pryč', r.s === 500 && !JSON.stringify(r.d).includes('tajemstvi') && !T.reading_locks.length
    && T.ops_events.some((e) => e.kind === 'model_error' && e.detail.stage === 'exception'), r.s + ' ' + JSON.stringify(r.d) + ', zámků ' + T.reading_locks.length);
  nacti({}); const rozbite = async (t, hl) => (await proxy(new Request('http://f.test', { method: 'POST', headers: hl || {}, body: t }))).status;
  const bs = [await rozbite('{nejson'), await rozbite('null'), await rozbite('"text"')].join(); await new Promise((o2) => setTimeout(o2, 5));
  over('rozbité tělo od nepřihlášeného: 400 a žádný poplach', bs === '400,400,400' && !T.ops_events.length, bs + ', událostí ' + T.ops_events.length);

  // (7) prázdná odpověď modelu se platí → musí být v účtu, i když čtení napíše záloha
  nacti({}); solPrazdny = true; r = await posli(proxy, P({ stin: cteni() })); solPrazdny = false;
  over('prázdná odpověď modelu je v účtu plateb', r.s === 200 && r.d.text === 'Záložní text' && T.model_usage.length === 2 && T.model_usage[0].usage.empty === true, r.s + ', řádků účtu ' + T.model_usage.length);

  // (8) hlas: selhání neprozradí důvod, dozví se o něm provoz a čtení o hlas nepřijde
  const hp = () => ({ reading_id: CTENI }), hTab = () => { T.voice_usage = []; T.voice_quota_snapshots = []; };
  nacti({}); hTab(); hlasStav = 500; r = await posli(hlas, hp()); hlasStav = 200; await new Promise((o2) => setTimeout(o2, 5));
  over('selhaný hlas: obecná hláška, záznam v provozu, zámek pryč', r.s === 502 && !JSON.stringify(r.d).includes('tajny') && !T.voice_tickets.length
    && T.ops_events.some((e) => e.kind === 'voice_error' && e.detail.status === 500), r.s + ' ' + JSON.stringify(r.d) + ', zámků ' + T.voice_tickets.length);
  nacti({}); hTab(); delete T.model_usage; hlasu = 0; r = await posli(hlas, hp()); await new Promise((o2) => setTimeout(o2, 5));
  over('pád mezi zámkem a hlasem čtení o hlas nepřipraví', r.s === 500 && hlasu === 0 && !T.voice_tickets.length && T.ops_events.some((e) => e.kind === 'voice_error'), r.s + ', zámků ' + T.voice_tickets.length);
  nacti({}); hTab(); hlasu = 0; r = await posli(hlas, hp()); const r2 = await posli(hlas, hp());
  // Ztracený hlas (2027-01-01): soubor chybí, nebo výrobu utnula platforma a zůstal jen zámek → vyrobí se znovu; výpadek úložiště ani hlas,
  // který zazněl, se neplatí podruhé.
  const r0 = { s: r.s, n: hlasu }, hod = new Date(Date.now() - 36e5).toISOString(), zamek = (o) => { nacti({}); hTab(); hlasu = 0; T.voice_tickets = [Object.assign({ id: 'r:' + CTENI, user_id: A, path: null, created_at: hod }, o)]; };
  const ztr = {};
  for (const [jm, o, chyba, pouzito] of [['soubor chybí', { path: A + '/x.mp3' }, 'Object not found', 0], ['úložiště neodpovídá', { path: A + '/x.mp3' }, 'upstream timeout', 0], ['visící zámek', {}, '', 0],
    ['zaznělo, neuložilo se', {}, '', 1], ['hlas se právě tvoří', { created_at: new Date().toISOString() }, '', 0]]) {
    zamek(o); podpisChyba = chyba; if (pouzito) T.voice_usage.push({ id: 1, user_id: A, created_at: new Date(Date.parse(hod) + 3e4).toISOString() });
    const x = await posli(hlas, hp()); podpisChyba = ''; ztr[jm] = x.s + '/' + hlasu + '/' + T.voice_tickets.length + (T.voice_tickets[0]?.path ? 's' : '');
  }
  over('ztracený hlas se vyrobí znovu, zazněný a výpadek ne', JSON.stringify(Object.values(ztr)) === '["200/1/1s","503/0/1s","200/1/1s","409/0/1","409/0/1"]', JSON.stringify(ztr));
  hlasu = r0.n;
  over('hlas se zaplatí jednou a podruhé se pustí uložený', r.s === 200 && r2.s === 200 && r2.d.stored === true && hlasu === 1, [r.s, r2.s, hlasu].join() + ' ' + JSON.stringify(r2.d).slice(0, 80));

  // (9) mazání opuštěných účtů (2026-12-29): víc než tisíc účtů, platící až za tisícím, a člověk, který appku používá bez nového přihlášení
  await import(F('inactive-accounts/index.ts')); const uklid = globalThis.__obsluha;
  const STARE = '2021-01-01T00:00:00.000Z', uid = (i) => 'dddddddd-0000-4000-8000-' + String(i).padStart(12, '0'), N = 1200;
  const lide = Array.from({ length: N }, (_x, i) => ({ id: uid(i), email: 'u' + i + '@zkouska.test', last_sign_in_at: STARE, created_at: STARE }));
  nacti({}); T.user_profiles = lide.map((u, i) => ({ id: u.id, tier: i === 1150 ? 'premium' : 'rune_seeker', credits_balance: i === 1100 ? 5 : 0, is_tester: false }));
  T.inactive_notices = lide.map((u) => ({ user_id: u.id, last_activity: STARE, first_at: '2026-10-01T00:00:00.000Z', second_at: '2026-11-01T00:00:00.000Z' })); T.deletion_requests = [];
  T.readings = [{ id: 'ctu', user_id: uid(7), drawn_at: '2026-12-20T00:00:00.000Z' }]; T.rune_day = [{ user_id: uid(8), created_at: '2026-12-21T00:00:00.000Z' }];
  T.user_profiles = T.user_profiles.filter((x) => x.id !== uid(9));
  globalThis.__db.auth.admin = { listUsers: async ({ page, perPage }) => ({ data: { users: lide.slice((page - 1) * perPage, page * perPage) }, error: null }) };
  r = await posli(uklid, { mode: 'dry', now: '2026-12-29T00:00:00Z' }, { 'x-ops-secret': 'cron' });
  over('platícího ani člověka s kredity za tisícím účtem úklid nesmaže', r.d.chraneno === 2 && r.d.ucty === N, 'chráněno ' + r.d.chraneno + ', účtů ' + r.d.ucty);
  over('kdo appku používá bez nového přihlášení, není opuštěný', r.d.obnoveno === 2, 'obnoveno ' + r.d.obnoveno);
  over('účet bez profilu se nemaže a ohlásí se; ostatní opuštěné ano', r.d.chyb === 1 && r.d.smazano === N - 5, 'chyb ' + r.d.chyb + ', smazáno ' + r.d.smazano);

  // (10) hlášení chyb z telefonů (2026-12-29): skutečný skript appky na ostré adrese → skutečná funkce → řádek v provozu. Od 19. 11. nepřišlo
  // žádné a nebylo poznat, jestli je klid, nebo je cesta přerušená (do 2026-12-25 opravdu byla).
  await import(F('client-error/index.ts')); const chybaFn = globalThis.__obsluha;
  const vm = require('vm'), slysi = {}, odeslano = [], ADR = 'https://app.therunekeeper.com';
  const okno = { SB_URL: 'http://db.test', RUNAR_VERZE: 'v1008', activeAppTab: 'reading', lang: 'is', currentUser: { id: A }, URL, console,
    location: { href: ADR + '/runar-reader.html', origin: ADR }, sessionStorage: { getItem: () => null, setItem() {} }, Blob: function (c, t) { this.telo = c.join(''); this.typ = t.type; },
    navigator: { sendBeacon: (u, b2) => { odeslano.push([u, b2]); return true; } }, addEventListener: (k, f) => { slysi[k] = f; } };
  okno.window = okno; vm.createContext(okno); vm.runInContext(require('fs').readFileSync(path.join(R, 'v2', 'runar-client-errors.js'), 'utf8'), okno);
  slysi.error({ message: 'x is not a function', filename: ADR + '/runar-app.js', lineno: 12 }); okno.runarZaznam('voice arrived but did not play: a@b.is');
  slysi.error({ message: 'cizi', filename: 'https://cizi.test/x.js', lineno: 1 });
  nacti({}); const stavyCh = [];
  for (const [, b2] of odeslano) stavyCh.push((await chybaFn(new Request('http://f.test', { method: 'POST', headers: { origin: ADR, 'Content-Type': b2.typ }, body: b2.telo }))).status);
  const chd = T.ops_events.filter((e) => e.kind === 'client_error').map((e) => e.detail);
  over('chyba z telefonu dojde do provozu (skript i hlas), cizí skript a e-mail ne', stavyCh.join() === '204,204' && chd.length === 2 && chd[0].src === 'runar-app.js' && chd[0].line === 12
    && chd[0].ver === 'v1008' && chd[1].msg === 'voice arrived but did not play: <email>', stavyCh.join() + ' ' + JSON.stringify(chd));

  // (11) zpráva Rúnarovi (2026-12-29): e-mail, který spadne, nesmí shodit uloženou zprávu — člověk ji do té doby poslal znovu a nikdo se nedozvěděl,
  // že v Gmailu není. Skutečná send-line, Brevo podvržené: spadne / odmítne / vezme.
  await import(F('send-line/index.ts')); const zprava = globalThis.__obsluha, sit = globalThis.fetch; ENV.BREVO_API_KEY = 'x';
  const line = [];
  for (const brevo of [async () => { throw new TypeError('network'); }, async () => new Response('no', { status: 500 }), async () => new Response('{}', { status: 201 })]) {
    nacti({}); T.bug_reports = []; globalThis.fetch = (u, o) => String(u).includes('brevo') ? brevo() : sit(u, o);
    let o; try { o = await posli(zprava, { message: 'Halló', locale: 'is' }); } catch (e) { o = { s: 'pád', d: {} }; }
    line.push([o.s, o.d.ok === true, T.bug_reports.length, T.ops_events.filter((e) => e.kind === 'line_error' && !JSON.stringify(e.detail).includes('Halló')).length].join());
  }
  globalThis.fetch = sit;
  over('zpráva Rúnarovi bez e-mailu zůstane uložená, člověk dostane „ok“ a provoz upozornění; doručená nic nehlásí', line.join(' | ') === '200,true,1,1 | 200,true,1,1 | 200,true,1,0', line.join(' | '));

  // (12) výpadek databáze není „nemáš čtení“ a selhaný odečet se nesmí tvářit jako nula (2026-12-30)
  const pred = (min) => new Date(Date.now() - min * 60000).toISOString();
  const pockej = () => new Promise((o2) => setTimeout(o2, 5));
  nacti({ tier: 'premium' }); vypadek = { user_profiles: 1 }; r = await posli(proxy, P({ stin: cteni() })); vypadek = {}; await pockej();
  over('výpadek čtení profilu: „zkus to za chvíli“, ne „nemáš čtení“', r.s === 503 && r.d.error === 'unavailable' && !model.length && T.ops_events.some((e) => e.detail.stage === 'profile'), r.s + ' ' + JSON.stringify(r.d));
  nacti({}); vypadek = { user_profiles: 2 }; r = await posli(proxy, P({ stin: cteni() })); vypadek = {};
  over('výpadek při čtení volného zůstatku: také 503', r.s === 503 && !model.length, r.s + ' ' + JSON.stringify(r.d));
  const getUser = globalThis.__db.auth.getUser;
  globalThis.__db.auth.getUser = async () => ({ data: { user: null }, error: { name: 'AuthRetryableFetchError', status: 0, message: 'fetch failed' } });
  nacti({}); r = await posli(proxy, P({ stin: cteni() }));
  globalThis.__db.auth.getUser = async () => ({ data: { user: null }, error: { status: 403, message: 'invalid JWT' } });
  const r401 = await posli(proxy, P({ stin: cteni() })); globalThis.__db.auth.getUser = getUser;
  over('nedostupné přihlášení je 503, neplatné 401', r.s === 503 && r401.s === 401 && !model.length, r.s + ', ' + r401.s);
  for (const [jm, prof, fn] of [['kredit', { free_balance: 0, credits_balance: 3 }, 'use_credit'], ['volné čtení', {}, 'use_free_balance'], ['měsíční jednotka', { tier: 'standard' }, 'bump_month_units']]) {
    nacti(prof); rpcChyba = { [fn]: { code: '57014', message: 'timeout' } };
    r = await posli(proxy, P({ stin: cteni(), use_credit: fn === 'use_credit' })); rpcChyba = {}; await pockej();
    over('selhaný odečet (' + jm + '): čtení přijde, provoz to ví, zůstatek si server nevymýšlí', r.s === 200 && r.d.credits_remaining === undefined && T.ops_events.some((e) => e.kind === 'model_error' && e.detail.stage === 'deduct'),
      r.s + ', zůstatek ' + r.d.credits_remaining + ', události ' + JSON.stringify(T.ops_events.map((e) => e.detail.stage)));
  }
  nacti({ free_balance: 0, credits_balance: 3 }); r = await posli(proxy, P({ stin: cteni(), use_credit: true }));
  over('povedený odečet vrátí skutečný zůstatek', r.s === 200 && r.d.credits_remaining === 2, r.s + ', ' + r.d.credits_remaining);

  // (13) limit požadavků stojí hned za přihlášením: požadavek nad limit už prompt neskládá (stín se nezapíše)
  nacti({ tier: 'premium' }); limity['claude:user:' + A] = 10; r = await posli(proxy, P({ stin: cteni() })); await pockej();
  over('požadavek nad limit neskládá prompt', r.s === 429 && !T.ops_events.length && !model.length, r.s + ', událostí ' + T.ops_events.length);

  // (14) useknutá odpověď ve tvaru segmentů: člověk nesmí dostat syrový JSON ani za něj zaplatit
  const USEKNUTA = '[{"rune":"Fehu","text":"A gate stands op';
  nacti({}); solText = USEKNUTA; r = await posli(proxy, P({ stin: cteni() }));
  over('useknutá odpověď solu: čtení převezme záloha a účet obě volání má', r.s === 200 && r.d.text === 'Záložní text' && T.model_usage.length === 2 && T.model_usage[0].usage.broken === true, r.s + ' ' + String(r.d.text).slice(0, 60) + ', řádků ' + T.model_usage.length);
  nacti({}); claudeText = USEKNUTA; r = await posli(proxy, P({ stin: cteni() })); await pockej();
  over('useknutá i záloha: nic se nestrhne a nic se neukáže', r.s === 503 && !JSON.stringify(r.d).includes('gate stands') && T.user_profiles[0].free_balance === 1 && T.readings.length === 1, r.s + ', volných ' + T.user_profiles[0].free_balance);
  claudeText = null; nacti({}); solText = '```json\n[{"rune":"Fehu","text":"A gate stands open."}]\n```'; r = await posli(proxy, P({ stin: cteni() })); solText = null;
  over('celé segmenty v bloku kódu projdou', r.s === 200 && model.length === 1 && r.d.text.includes('A gate stands open.'), r.s + ', model ' + model.length + '×');

  // (15) smazání účtu a administrace
  await import(F('delete-account/index.ts')); const smaz = globalThis.__obsluha;
  globalThis.__db.auth.admin = { signOut: async () => ({ error: null }) };
  nacti({}); T.deletion_requests = []; T.push_subscriptions = [{ endpoint: 'e1', user_id: A }, { endpoint: 'e2', user_id: 'nekdo-jiny' }];
  r = await posli(smaz, {});
  over('žádost o smazání účtu hned vypne upozornění, cizí nechá', r.s === 200 && r.d.success && T.deletion_requests.length === 1 && T.push_subscriptions.map((x) => x.endpoint).join() === 'e2', r.s + ', odběrů ' + T.push_subscriptions.length);
  nacti({}); T.push_subscriptions = []; T.deletion_requests = []; vypadek = { deletion_requests: 1 }; r = await posli(smaz, {}); vypadek = {};
  over('selhaná žádost o smazání neprozradí text databáze', r.s === 500 && r.d.error === 'server_error', r.s + ' ' + JSON.stringify(r.d));
  const { smazUcet } = await import(F('_shared/smaz_ucet.ts'));
  nacti({}); T.allowed_emails = []; T.bug_reports = []; T.model_usage = [{ id: 1, user_id: A, reading_id: CTENI }, { id: 2, user_id: 'x', reading_id: 'jine' }];
  const sbS = Object.assign({}, globalThis.__db, { storage: { from: () => ({ list: async () => ({ data: [], error: null }) }) }, auth: { admin: { deleteUser: async () => ({ error: null }) } } });
  r = await smazUcet(sbS, A, null);
  over('smazaný účet nenechá odkaz na čtení v účtu plateb, cizí řádek zůstane', r.ok && T.model_usage[0].reading_id === null && T.model_usage[1].reading_id === 'jine', JSON.stringify(T.model_usage));
  await import(F('list-readings/index.ts')); const prehled = globalThis.__obsluha;
  const admini = (await import(F('_shared/admini.ts'))).ADMIN_EMAILS;
  globalThis.__db.auth.getUser = async () => ({ data: { user: { id: 'admin', email: admini[0] } }, error: null });
  nacti({ analytics_opt_out: true }); T.bug_reports = []; T.readings.push({ id: 'd2', user_id: 'bez-profilu', rune_name: 'Uruz' }, { id: 'd3', user_id: 'svoluje', rune_name: 'Isa' }); T.user_profiles.push({ id: 'svoluje', name: 'B' });
  r = await posli(prehled, {}); vypadek = { user_profiles: 1 }; const rp = await posli(prehled, {}); vypadek = {};
  over('čtení člověka, který nesvolil (nebo nevíme), se v administraci neukáže ani při výpadku profilů', r.s === 200 && r.d.readings.map((x) => x.id).join() === 'd3' && rp.s === 500 && !rp.d.readings, r.s + ' ' + JSON.stringify((r.d.readings || []).map((x) => x.id)) + ', ' + rp.s);
  await import(F('list-reports/index.ts')); const hlaseni = globalThis.__obsluha;
  nacti({}); T.bug_reports = Array.from({ length: 409 }, (_x, i) => ({ id: 'h' + i, status: 'new' })); r = await posli(hlaseni, {});
  over('seznam hlášení řekne, kolik jich je celkem', r.s === 200 && r.d.reports.length === 300 && r.d.total === 409, r.d.reports?.length + ' z ' + r.d.total);
  { const sit = globalThis.fetch; let volano = 0; globalThis.fetch = async () => { volano++; return new Response('CENIK'); };
    const a = await posli(hlaseni, { action: 'pricing' }), kdo = globalThis.__db.auth.getUser;
    globalThis.__db.auth.getUser = async () => ({ data: { user: { id: A, email: 'nekdo@zkouska.test' } }, error: null });
    const b = await posli(hlaseni, { action: 'pricing' }); globalThis.__db.auth.getUser = kdo; globalThis.fetch = sit;
    over('ceník pro PAYBACK dostane jen admin', a.s === 200 && a.d.text === 'CENIK' && b.s === 403 && volano === 1, a.s + ' ' + b.s + ' ' + volano); }
  await import(F('voice-usage/index.ts')); const spotreba = globalThis.__obsluha; ENV.ELEVENLABS_API_KEY = 'x';
  nacti({ is_tester: true }); T.voice_quota_snapshots = []; T.allowed_emails = []; const dnesIso = new Date().toISOString();
  T.voice_usage = Array.from({ length: 1300 }, (_x, i) => ({ id: i, user_id: A, chars: 10, model: 'eleven_v3', source: 'dynamic', created_at: dnesIso }));
  T.readings = Array.from({ length: 1200 }, (_x, i) => ({ id: 'r' + i, user_id: A, rune_name: 'Fehu', drawn_at: dnesIso }));
  globalThis.__db.auth.admin = { listUsers: async () => ({ data: { users: [{ id: A, email: 'a@zkouska.test' }] }, error: null }) };
  r = await posli(spotreba, { accounts: true, since: dnesIso.slice(0, 10) });
  const ucet = (r.d.accounts?.list || []).find((x) => x.email === 'a@zkouska.test');
  over('spotřeba hlasu a čtení se sečte i za tisícím řádkem', r.s === 200 && r.d.logged.n === 1300 && ucet?.total.readings === 1200 && ucet?.total.voices === 1300, 'hlasů ' + r.d.logged?.n + ', účet ' + JSON.stringify(ucet?.total && { c: ucet.total.readings, h: ucet.total.voices }));
  globalThis.__db.auth.getUser = getUser;

  // (16) hlídač provozu: ranní souhrn pozná, že kontrola po 15 minutách stojí, a starý uložený stav nebere za dnešní
  await import(F('ops-watch/index.ts')); const hlidac = globalThis.__obsluha; ENV.BREVO_API_KEY = 'x'; ENV.OPS_CRON_SECRET = 'cron';
  const sit2 = globalThis.fetch; let posta = [];
  globalThis.fetch = async (u, o) => String(u).includes('brevo') ? (posta.push(JSON.parse(o.body)), new Response('{}', { status: 201 })) : String(u).includes('therunekeeper.com/') && !String(u).includes('rdap') ? new Response('Rúnar') : /rdap/.test(String(u)) ? new Response('{}') : sit2(u, o);
  RPC.ops_kvoty = () => null;
  const ops = async (mode, tep, udal) => { nacti({}); posta = []; T.bug_reports = []; T.voice_usage = []; T.voice_quota_snapshots = []; T.readings = [];
    T.ops_alert_state = [{ key: 'voice', state: 'ok', changed_at: dnesIso }].concat(tep ? [{ key: 'check', state: 'ok', changed_at: pred(tep) }] : []);
    T.ops_events = [{ id: 0, kind: 'backup_ok', created_at: pred(60), detail: { bytes: 1 } }].concat(udal || []);
    const o = await posli(hlidac, { mode }, { 'x-ops-secret': 'cron' }); return { o, text: posta.map((p) => p.subject + '\n' + p.textContent).join('\n') }; };
  let s1 = await ops('digest', 10), s2 = await ops('digest', 180), s3 = await ops('digest', 0);
  over('souhrn ohlásí stojící kontrolu, živou ani ještě nezapsanou ne', /15-minute check has not run since/.test(s2.text) && /PROBLEM/.test(s2.text) && s1.text && !/15-minute/.test(s1.text) && !/15-minute/.test(s3.text), JSON.stringify([s1.o, s2.text.slice(0, 200), s3.o]).slice(0, 400));
  s1 = await ops('digest', 10, [1, 2, 3].map((i) => ({ id: i, kind: 'voice_error', created_at: pred(5), detail: {} })));
  over('souhrn hlásí poruchu, která právě trvá, i když uložený stav je „ok“', /Reading aloud is failing/.test(s1.text), s1.text.slice(0, 200));
  s1 = await ops('check', 180);
  over('kontrola po sobě nechá čas doběhnutí', Date.now() - Date.parse(T.ops_alert_state.find((x) => x.key === 'check').changed_at) < 60000, JSON.stringify(s1.o));
  s1 = await ops('check', 10, [{ id: 1, kind: 'purge', created_at: pred(120), detail: { job: 'el_history', ok: false, error: 'not_found', req: 'r1', od: 1 } }, { id: 2, kind: 'purge', created_at: pred(30), detail: { job: 'el_history', ok: true, deleted: 1 } }]);
  over('nesmazaný hlas u ElevenLabs drží stav otevřený, i když další mazání prošlo', T.ops_alert_state.some((x) => x.key === 'purge' && x.state === 'problem') && /1 recording still in the ElevenLabs history/.test(s1.text), JSON.stringify(T.ops_alert_state.filter((x) => x.key === 'purge')) + s1.text.slice(0, 200));
  globalThis.fetch = sit2;

  // (4) hádání dárkových kódů s vymyšlenou adresou
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }]; let odmit = 0;
  for (let i = 0; i < 30; i++) if ((await posli(kod, { code: 'SPATNY' + i }, { 'x-forwarded-for': '10.0.0.' + i })).s === 429) odmit++;
  over('hádání kódů zastaví účet, ne jen adresa', odmit >= 15, 'zastaveno ' + odmit + ' z 30');
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }];
  r = await posli(kod, { code: 'dobry' }, { 'x-forwarded-for': '10.0.0.1' });
  over('platný kód se uplatní', r.s === 200 && T.user_profiles[0].credits_balance === 5, r.s + ' ' + JSON.stringify(r.d));
  r = await posli(kod, { code: 'dobry' }, { 'x-forwarded-for': '10.0.0.1' });
  over('ztracená odpověď: druhý pokus řekne, že kredity přišly, a nic nepřidá', r.s === 200 && r.d.new_balance === 5 && T.user_profiles[0].credits_balance === 5, r.s + ' ' + JSON.stringify(r.d));
  const kd = () => posli(kod, { code: 'dobry' }, { 'x-forwarded-for': '10.0.0.1' });
  limity = {}; T.gift_codes[0].used_at = pred(60); T.credit_ledger[0].at = pred(60); r = await kd();
  over('kód podruhé neprojde', r.s === 409 && r.d.error === 'Code already used' && T.user_profiles[0].credits_balance === 5, r.s + ' ' + JSON.stringify(r.d));
  // funkce spadla mezi označením kódu a připsáním (2026-12-29): kód označený, v účetní knize nic
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: A, used_at: pred(30) }];
  const oba = await Promise.all([kd(), kd()]);
  over('nepřipsané kredity druhý pokus doplní, a to jednou, a provoz se to dozví', T.user_profiles[0].credits_balance === 5 && oba.some((x) => x.s === 200) && T.ops_events.some((e) => e.kind === 'redeem_error'),
    oba.map((x) => x.s).join() + ', zůstatek ' + T.user_profiles[0].credits_balance);
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: A, used_at: pred(0) }]; r = await kd();
  over('dokud první pokus může běžet, druhý nepřipisuje', r.s === 409 && T.user_profiles[0].credits_balance === 0, r.s + ', zůstatek ' + T.user_profiles[0].credits_balance);
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: 'nekdo-jiny', used_at: pred(30) }, { code: 'STARY', credits: 5, used_by: A, used_at: '2026-07-01T00:00:00Z' }, { code: 'SMAZANY', credits: 5, used_by: null, used_at: pred(30) }];
  const cizi = []; for (const c of ['DOBRY', 'STARY', 'SMAZANY']) cizi.push((await posli(kod, { code: c }, { 'x-forwarded-for': '10.0.0.1' })).s);
  over('cizí kód, kód smazaného účtu ani kód starší než účetní kniha nic nepřipíšou', cizi.join() === '409,409,409' && T.user_profiles[0].credits_balance === 0, cizi.join() + ', zůstatek ' + T.user_profiles[0].credits_balance);
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }]; const pc = RPC.add_credits; RPC.add_credits = () => { throw new Error('vnitrni tajemstvi'); };
  r = await kd(); RPC.add_credits = pc;
  over('pád při připsání: obecná hláška a záznam v provozu', r.s === 500 && !JSON.stringify(r.d).includes('tajemstvi') && T.ops_events.some((e) => e.kind === 'redeem_error'), r.s + ' ' + JSON.stringify(r.d));

  // ztracené spojení při připsání (2026-12-30): kredity mohly přijít, takže kód se nesmí vrátit jako nepoužitý
  nacti({}); limity = {}; T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }]; const pr2 = RPC.add_credits;
  rpcChyba = { add_credits: { code: '', message: 'TypeError: fetch failed' } }; rpcPresto = true; r = await kd(); rpcChyba = {}; rpcPresto = false;
  const poPadu = T.gift_codes[0].used_by; r = await kd();
  over('ztracená odpověď databáze při připsání kredity nezdvojí', poPadu === A && r.s === 200 && T.user_profiles[0].credits_balance === 5 && RPC.add_credits === pr2, 'označen ' + poPadu + ', ' + r.s + ', zůstatek ' + T.user_profiles[0].credits_balance);
  nacti({}); limity = {}; T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }];
  rpcChyba = { add_credits: { code: '57014', message: 'canceled' } }; r = await kd(); rpcChyba = {}; const vracen = T.gift_codes[0].used_by; const rz = await kd();
  over('odmítnuté připsání kód vrátí a druhý pokus projde', r.s === 500 && vracen === null && rz.s === 200 && T.user_profiles[0].credits_balance === 5, r.s + ', ' + rz.s + ', zůstatek ' + T.user_profiles[0].credits_balance);
  // jiný kód stejné hodnoty připsaný později nesmí schovat ten, který nepřišel
  nacti({}); limity = {}; T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: A, used_at: pred(30) }]; T.credit_ledger = [{ id: 1, user_id: A, asset: 'credit', delta: 5, at: pred(20) }]; r = await kd();
  over('nepřipsaný kód se doplní, i když mezitím přišel jiný za stejnou částku', r.s === 200 && T.user_profiles[0].credits_balance === 5, r.s + ' ' + JSON.stringify(r.d));

  // přihlašovací služba neodpovídá (2026-12-31): 503 u všeho, co volá čtenář, neplatné přihlášení dál 401
  const gu = globalThis.__db.auth.getUser, vsem = async () => { const o = []; for (const f of [hlas, kod, zprava, smaz]) { limity = {}; o.push((await posli(f, { reading_id: CTENI, lang: 'en', code: 'dobry', message: 'Hi' })).s); } return o.join(); };
  nacti({}); globalThis.__db.auth.getUser = async () => ({ data: { user: null }, error: { name: 'AuthRetryableFetchError', status: 0, message: 'fetch failed' } }); const nejde = await vsem();
  globalThis.__db.auth.getUser = async () => ({ data: { user: null }, error: { status: 403, message: 'invalid JWT' } }); const neplati = await vsem(); globalThis.__db.auth.getUser = gu;
  over('výpadek přihlašovací služby není „přihlášení vypršelo“ (hlas, kód, zpráva, smazání)', nejde === '503,503,503,503' && neplati === '401,401,401,401', nejde + ' · ' + neplati);
  // brzda pokusů neodpověděla (2026-12-31): výpadek se řekne jako výpadek a provoz se ho dozví; model, hlas ani kód se nepoužije.
  // Dárkový kód má brzdy dvě: před přihlášením se nic nezapisuje (jen log funkce), po něm ano.
  nacti({}); T.gift_codes = [{ code: 'DOBRY', credits: 5, used_by: null, used_at: null }]; hlasu = 0;
  rpcChyba = { check_rate_limit: { code: '57014', message: 'canceled' } };
  const vyp = [await kd(), await posli(proxy, P({ stin: cteni() })), await posli(hlas, { reading_id: CTENI, lang: 'en' })]; rpcChyba = {};
  const predPrihlasenim = T.ops_events.some((e) => e.kind === 'redeem_error'), rpc = globalThis.__db.rpc; limity = {};
  globalThis.__db.rpc = async (j, p) => (j === 'check_rate_limit' && p.p_key.startsWith('redeem:user:') ? { data: null, error: { code: '57014', message: 'canceled' } } : rpc(j, p));
  vyp.push(await kd()); globalThis.__db.rpc = rpc;
  over('výpadek při počítání pokusů není „příliš mnoho pokusů“', vyp.every((x) => x.s === 503) && !predPrihlasenim && ['redeem_error', 'model_error', 'voice_error'].every((k) => T.ops_events.some((e) => e.kind === k))
    && model.length === 0 && hlasu === 0 && !T.gift_codes[0].used_at, vyp.map((x) => x.s + ' ' + x.d.error).join(', ') + ', události ' + T.ops_events.map((e) => e.kind).join());

  // pořadník na webu (2026-12-31): „potvrď e-mail“ smí vidět jen ten, komu potvrzení odešlo. Do té doby ho dostal i třetí pokus po výpadku.
  await import(F('waitlist-join/index.ts')); const poradnik = globalThis.__obsluha, sitWl = globalThis.fetch;
  const wl = async (brevo, kolikrat) => { nacti({}); T.rate_limits = []; limity = {}; const o = []; globalThis.fetch = async (u, x) => (String(u).includes('doubleOptin') ? brevo() : String(u).includes('brevo') ? new Response('{}') : sitWl(u, x));
    for (let i = 0; i < kolikrat; i++) { const q = await posli(poradnik, { email: 'nekdo@zkouska.test' }); o.push(q.s + (q.d.ok ? ' ok' : ' ' + q.d.error)); } globalThis.fetch = sitWl; return o.join(', '); };
  const wlPad = await wl(async () => { throw new TypeError('network'); }, 3), wlDobre = await wl(async () => new Response('{}', { status: 201 }), 3), wlUz = await wl(async () => new Response('{"code":"duplicate_parameter"}', { status: 400 }), 3);
  over('pořadník: po výpadku se třetí pokus netváří jako registrace', wlPad === '502 server_error, 502 server_error, 429 rate_limited', wlPad);
  over('pořadník: kdo potvrzení dostal nebo už registrovaný je, vidí pořád totéž „ok“', wlDobre === '200 ok, 200 ok, 200 ok' && wlUz === wlDobre, wlDobre + ' · ' + wlUz);

  // runa dne bez popisu runy (owner 2026-12-31, H351): z knihovny, po přepnutí jazyka i od modelu; popis zůstane uložený
  const { KNIHOVNA: KN } = await import(F('_shared/runa_dne_knihovna.mjs')), { rozdelRunuDne } = await import(F('_shared/runa_dne_cast.mjs'));
  const den = (L) => ({ sys: z('buildSysPrompt', [null, L]), prompt: Object.assign(z('buildDayRunePrompt', [RUNA, L, []]), { stav: { lang: L, userGender: 'hk' } }) });
  const zazn = (d) => KN.texty.find((t) => t.runa === 'Fehu' && t.text === d.text);
  nacti({ is_tester: true }); r = await posli(proxy, P({ mode: 'rune_day', stin: den('en') }));
  const zKn = zazn(r.d), ulozEn = (T.rune_day[0] || {}).text; const rIs = await posli(proxy, P({ mode: 'rune_day', stin: den('is') })), zIs = zazn(rIs.d);
  over('runa dne z knihovny přijde bez popisu runy, i po přepnutí jazyka', r.s === 200 && !!zKn && !!zKn.popis && !r.d.text.includes(zKn.popis) && ulozEn === r.d.text && !!zIs && zIs.lang === 'is' && !rIs.d.text.includes(zIs.popis) && model.length === 0,
    r.s + '/' + rIs.s + ' ' + JSON.stringify([r.d, rIs.d]).slice(0, 200));
  nacti({ is_tester: true }); KN.texty.filter((t) => t.runa === 'Fehu').forEach((t, i) => T.rune_day.push({ user_id: A, den: '2020-01-' + (10 + i), rune: 'Fehu', text_id: t.id }));
  const pocet = T.rune_day.length; solText = 'Fehu stands for wealth.\n\nYou may have enough.\n\nToday, look at it.'; r = await posli(proxy, P({ mode: 'rune_day', stin: den('en') })); solText = null;
  const novy = T.rune_day[pocet] || {};
  over('runa dne od modelu přijde bez popisu, popis zůstane v draws', r.s === 200 && model.length === 1 && r.d.text === 'You may have enough.\n\nToday, look at it.' && novy.text === r.d.text && (novy.draws || {}).popis === 'Fehu stands for wealth.', r.s + ' ' + JSON.stringify([r.d, novy]).slice(0, 260));
  const vadne = KN.texty.filter((t) => !t.popis || !t.text || t.text.split(/\n\n/).length !== 2 || /^(Kannski talar hún|Hún |That |It )/.test(t.text) || /^(Auða rúnin|\S+) (stands for|represents|signifies|táknar|stendur fyrir|er rún)(?=[ ,])/.test(t.text)).map((t) => t.id);
  over('knihovna runy dne: každý text má popis zvlášť a sám s ním nezačíná', KN.texty.length > 250 && !vadne.length, KN.texty.length + ', vadné ' + vadne.join(', '));
  const jedenOdst = rozdelRunuDne('Isa stendur fyrir ís. Rúnin táknar bið. Kannski vantar þig hlé. Í dag er gott að bíða.'), nejde2 = rozdelRunuDne('Isa stands for ice.');
  over('text v jednom odstavci se rozdělí před první větou k člověku, nejasný zůstane celý', jedenOdst.popis === 'Isa stendur fyrir ís. Rúnin táknar bið.' && jedenOdst.text === 'Kannski vantar þig hlé. Í dag er gott að bíða.' && nejde2.text === 'Isa stands for ice.' && !nejde2.popis, JSON.stringify([jedenOdst, nejde2]));

  for (const c of chyby) console.log('FAIL  ' + c);
  console.log(chyby.length ? 'FAIL  podvržené požadavky: ' + chyby.length + ' z ' + (ok.length + chyby.length) + ' zkoušek neprošlo'
    : 'OK    podvržené požadavky: všech ' + ok.length + ' zkoušek na skutečném kódu serveru');
  process.exit(chyby.length ? 1 : 0);
})().catch((e) => { console.log('FAIL  zkouška spadla: ' + String((e && e.stack) || e).slice(0, 600)); process.exit(1); });
