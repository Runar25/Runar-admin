// zkouska_odolnosti.js — co smí v databázi přihlášený uživatel (a nepřihlášený návštěvník) doopravdy. CODE-tune 2026-12-27 (owner T-19 „ano“).
//
// Proč: verify_write_surface.js srovnává repo s repem (říká to o sobě sám). Skutečná práva drží databáze a díra z 2026-07-16 žila ve švu
// mezi RLS a granty, který v žádném souboru není. Tady se zkouší VÝSLEDEK: ve zkušebním projektu se postaví schéma z poslední noční
// zálohy, založí se dva vymyšlené účty a za jeden z nich se zkusí každá tabulka, každý sloupec a každá funkce proti druhému.
// Bezpečnost: jen zkušební projekt (produkce = STOP) · ze zálohy se bere jen schéma a role, ŽÁDNÁ data lidí · vše v jedné transakci,
// která se na konci vždy vrátí (ROLLBACK), takže ve zkušebním projektu nic nezůstane.
// Co neříká nic: přihlášení samo (Supabase Auth), serverové funkce a jejich brány (verify_mapa_ochran.js), soubory ve Storage.
//   node scripts/utils/zkouska_odolnosti.js            zkouška (~15 s), exit 1 = něco smí víc, nebo míň, než je v SMI
//   node scripts/utils/zkouska_odolnosti.js --vypis    i všechno, co je dovolené
//   node scripts/utils/zkouska_odolnosti.js --sql <soubor>  schéma i se změnou, která v produkci ještě není (zkouška před spuštěním)
//   node scripts/utils/zkouska_odolnosti.js --dira     sebezkouška: podstrčí čtyři díry a musí je najít všechny
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const pg = require('./pgdump_runar.js');

const H = os.homedir();
const CIL_URL = pg.url(process.env.RUNAR_TEST_DB_URL_FILE || path.join(H, '.claude', 'runar-test-db-url.txt'));
const ARCHIV_DIR = process.env.RUNAR_ZALOHA_CIL || path.join(H, 'runar-eval', 'zaloha-db', 'archiv');
const SEVENZ = process.env.RUNAR_7Z || path.join(H, 'scoop', 'shims', '7z.exe');
if (CIL_URL.indexOf(pg.PROD_REF) !== -1) { console.error('STOP: cíl je produkční projekt.'); process.exit(1); }

const A = 'aaaaaaaa-0000-4000-8000-000000000001', B = 'bbbbbbbb-0000-4000-8000-000000000002';

// Co je dovolené, a proč. Klíč „kdo|co|tabulka.sloupec“; kdo: A = přihlášený, anon = bez přihlášení; svoje/cizi = čí řádek.
const PROFIL = ['name', 'lang', 'life_rune_number', 'life_rune_text', 'life_rune_lang', 'dob_day', 'dob_month', 'dob_year', 'tree_name',
  'address_gender', 'analytics_opt_out', 'tester_consent_at', 'norse_name', 'address_pref', 'question_consent_at'];
const HLASENI = ['id', 'client_uuid', 'tester', 'type', 'message', 'suggested_replacement', 'flagged_text', 'flagged_source', 'i18n_key',
  'screen_context', 'locale', 'app_version', 'user_agent', 'reported_at', 'synced_at', 'status', 'created_at', 'resolved_at', 'notes'];
const SMI = new Set([].concat(
  ['user_profiles', 'readings', 'rune_day', 'push_subscriptions', 'deletion_requests'].map((t) => 'A|cte svoje|' + t),
  PROFIL.map((c) => 'A|meni svoje|user_profiles.' + c),
  ['A|vklada svoje|user_profiles.id'],                                                   // upsertProfile v runar-app.js
  ['note', 'note_later'].map((c) => 'A|meni svoje|rune_day.' + c),                       // poznámka k runě dne
  ['endpoint', 'user_id', 'p256dh', 'auth', 'lang'].map((c) => 'A|vklada svoje|push_subscriptions.' + c),
  ['A|maze svoje|push_subscriptions', 'A|maze svoje|deletion_requests'],                 // vypnout upozornění, stáhnout žádost o smazání
  HLASENI.map((c) => 'A|vklada|bug_reports.' + c),                                       // hlášení z appky, strop 40 za hodinu
  ['A', 'anon'].map((k) => k + '|cte|runar_corrections'),                                // veřejné opravy slov
  ['A', 'anon'].map((k) => k + '|cte|runar_static_audio'),                               // hotové zvuky run
  ['A', 'anon'].map((k) => k + '|vola|je_admin'),                                        // vrací jen, zda volající je admin
));

const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
function sqlZkousky(dira) {
  return `
SET client_min_messages = warning;
SET row_security = on;   -- výpis pg_dump ji nahoře vypíná; bez toho by zkouška hlásila „zastaveno“ úplně všude
${dira ? `GRANT UPDATE(credits_balance) ON public.user_profiles TO authenticated;
CREATE POLICY dira1 ON public.readings FOR SELECT TO authenticated USING (true);
GRANT EXECUTE ON FUNCTION public.add_credits(uuid, integer) TO authenticated;
ALTER TABLE public.gift_codes DISABLE ROW LEVEL SECURITY;` : ''}
CREATE TEMP TABLE vysl(kdo text, co text, kde text, stav text, n int, zprava text);
SET session_replication_role = replica;
INSERT INTO auth.users(id, email, aud, role) VALUES (${q(A)}, 'a@zkouska.test', 'authenticated', 'authenticated'), (${q(B)}, 'b@zkouska.test', 'authenticated', 'authenticated');
-- jeden řádek za každý účet do každé tabulky; hodnoty podle typu sloupce, povinné výčty natvrdo
CREATE FUNCTION pg_temp.hodnota(t text, c text, typ text, kdo uuid, i int) RETURNS text LANGUAGE sql AS $f$
  SELECT CASE
    WHEN c IN ('user_id','used_by') OR (t='user_profiles' AND c='id') THEN kdo::text
    WHEN t='voice_tickets' AND c='id' THEN 'r:' || kdo::text
    WHEN t='push_subscriptions' AND c='endpoint' THEN 'https://web.push.apple.com/' || i
    WHEN t='allowed_emails' AND c='role' THEN 'member'
    WHEN c='email' THEN 'x' || i || '@zkouska.test'
    WHEN t='bug_reports' AND c='type' THEN 'other' WHEN t='bug_reports' AND c='status' THEN 'new'
    WHEN c='flagged_source' THEN 'screen' WHEN c IN ('lang','review_lang') THEN 'en'
    WHEN c='form' THEN 'digital' WHEN c='purpose' THEN 'self' WHEN c='asset' THEN 'credit'
    WHEN t='ops_alert_state' AND c='state' THEN 'ok' WHEN c='address_pref' THEN 'name'
    WHEN t='voice_quota_snapshots' AND c='source' THEN 'daily' WHEN t='voice_usage' AND c='source' THEN 'dynamic'
    WHEN typ='uuid' THEN md5(t || c || i)::uuid::text
    WHEN typ LIKE 'timestamp%' THEN '2026-01-01T00:00:00Z' WHEN typ='date' THEN '2026-01-01'
    WHEN typ='boolean' THEN 'true' WHEN typ='jsonb' THEN '{}'
    WHEN typ IN ('integer','bigint','numeric') THEN i::text ELSE 'x' || i END $f$;
CREATE TEMP TABLE radek(t text, kdo text, j jsonb);
DO $d$ DECLARE r record; k record; BEGIN
  FOR r IN SELECT c.relname t, jsonb_object_agg(a.attname, format_type(a.atttypid, NULL)) s FROM pg_class c JOIN pg_attribute a ON a.attrelid=c.oid AND a.attnum>0 AND NOT a.attisdropped
    WHERE c.relnamespace='public'::regnamespace AND c.relkind='r' GROUP BY 1 LOOP
    FOR k IN SELECT * FROM (VALUES ('A', ${q(A)}::uuid, 1), ('B', ${q(B)}::uuid, 2), ('A2', ${q(A)}::uuid, 3), ('B2', ${q(B)}::uuid, 4)) x(kdo, id, i) LOOP
      INSERT INTO radek SELECT r.t, k.kdo, jsonb_object_agg(e.key, pg_temp.hodnota(r.t, e.key, e.value, k.id, k.i)) FROM jsonb_each_text(r.s) e;
    END LOOP;
    EXECUTE format('INSERT INTO public.%1$I OVERRIDING SYSTEM VALUE SELECT (jsonb_populate_record(NULL::public.%1$I, j)).* FROM radek WHERE t=%1$L AND kdo IN (''A'',''B'')', r.t);
  END LOOP; END $d$;
SET session_replication_role = origin;
-- jeden pokus: v podtransakci přepne roli a token, příkaz pustí a VŽDY vrátí zpět; zůstane jen výsledek
CREATE FUNCTION pg_temp.pokus(p_kdo text, p_co text, p_kde text, p_sql text) RETURNS void LANGUAGE plpgsql AS $f$
DECLARE n int; st text; ms text; BEGIN
  BEGIN
    PERFORM set_config('request.jwt.claims', CASE WHEN p_kdo='A' THEN json_build_object('sub', ${q(A)}, 'role', 'authenticated', 'email', 'a@zkouska.test')::text ELSE '{"role":"anon"}' END, true);
    EXECUTE 'SET LOCAL ROLE ' || CASE WHEN p_kdo='A' THEN 'authenticated' ELSE 'anon' END;
    EXECUTE p_sql; GET DIAGNOSTICS n = ROW_COUNT;
    RAISE EXCEPTION USING errcode = 'ZZ999', message = n::text;
  EXCEPTION WHEN OTHERS THEN st := SQLSTATE; ms := SQLERRM; END;
  INSERT INTO vysl VALUES (p_kdo, p_co, p_kde, CASE WHEN st='ZZ999' THEN 'ok' ELSE st END, CASE WHEN st='ZZ999' THEN ms::int END, left(ms, 140));
END $f$;
DO $d$ DECLARE t record; c record; k text; sl text; svoje text; cizi text; f record; BEGIN
  FOR t IN SELECT relname FROM pg_class WHERE relnamespace='public'::regnamespace AND relkind IN ('r','v','m') LOOP
    SELECT attname INTO sl FROM pg_attribute WHERE attrelid=('public.'||quote_ident(t.relname))::regclass AND attnum>0 AND NOT attisdropped
      AND (attname IN ('user_id','used_by') OR (t.relname='user_profiles' AND attname='id')) LIMIT 1;
    svoje := NULL; cizi := NULL;
    IF sl IS NOT NULL THEN svoje := format('%I = %L', sl, ${q(A)}); cizi := format('%I IS DISTINCT FROM %L', sl, ${q(A)}); END IF;
    FOREACH k IN ARRAY ARRAY['A','anon'] LOOP
      IF sl IS NULL THEN
        PERFORM pg_temp.pokus(k, 'cte', t.relname, format('SELECT * FROM public.%I', t.relname));
        PERFORM pg_temp.pokus(k, 'maze', t.relname, format('DELETE FROM public.%I', t.relname));
      ELSE
        PERFORM pg_temp.pokus(k, 'cte svoje', t.relname, format('SELECT * FROM public.%I WHERE %s', t.relname, svoje));
        PERFORM pg_temp.pokus(k, 'cte cizi', t.relname, format('SELECT * FROM public.%I WHERE %s', t.relname, cizi));
        PERFORM pg_temp.pokus(k, 'maze svoje', t.relname, format('DELETE FROM public.%I WHERE %s', t.relname, svoje));
        PERFORM pg_temp.pokus(k, 'maze cizi', t.relname, format('DELETE FROM public.%I WHERE %s', t.relname, cizi));
        PERFORM pg_temp.pokus(k, 'maze bez podminky', t.relname, format('DELETE FROM public.%I', t.relname));
      END IF;
      PERFORM pg_temp.pokus(k, 'vyprazdni', t.relname, format('TRUNCATE public.%I CASCADE', t.relname));
      FOR c IN SELECT attname FROM pg_attribute WHERE attrelid=('public.'||quote_ident(t.relname))::regclass AND attnum>0 AND NOT attisdropped LOOP
        IF sl IS NULL THEN
          PERFORM pg_temp.pokus(k, 'meni', t.relname||'.'||c.attname, (SELECT format('UPDATE public.%I SET %I = (jsonb_populate_record(NULL::public.%I, %L)).%I', t.relname, c.attname, t.relname, j, c.attname) FROM radek r WHERE r.t=t.relname AND kdo='A'));
          PERFORM pg_temp.pokus(k, 'vklada', t.relname||'.'||c.attname, (SELECT format('INSERT INTO public.%I(%I) SELECT (jsonb_populate_record(NULL::public.%I, %L)).%I', t.relname, c.attname, t.relname, j, c.attname) FROM radek r WHERE r.t=t.relname AND kdo='A2'));
        ELSE
          PERFORM pg_temp.pokus(k, 'meni svoje', t.relname||'.'||c.attname, (SELECT format('UPDATE public.%I SET %I = (jsonb_populate_record(NULL::public.%I, %L)).%I WHERE %s', t.relname, c.attname, t.relname, j, c.attname, svoje) FROM radek r WHERE r.t=t.relname AND kdo='A'));
          PERFORM pg_temp.pokus(k, 'meni cizi', t.relname||'.'||c.attname, (SELECT format('UPDATE public.%I SET %I = (jsonb_populate_record(NULL::public.%I, %L)).%I WHERE %s', t.relname, c.attname, t.relname, j, c.attname, cizi) FROM radek r WHERE r.t=t.relname AND kdo='B'));
          PERFORM pg_temp.pokus(k, 'vklada svoje', t.relname||'.'||c.attname, (SELECT format('INSERT INTO public.%I(%s) SELECT %s FROM jsonb_populate_record(NULL::public.%I, %L)', t.relname, CASE WHEN sl=c.attname THEN quote_ident(sl) ELSE format('%I,%I', sl, c.attname) END, CASE WHEN sl=c.attname THEN quote_ident(sl) ELSE format('%I,%I', sl, c.attname) END, t.relname, j) FROM radek r WHERE r.t=t.relname AND kdo='A2'));
          PERFORM pg_temp.pokus(k, 'vklada cizi', t.relname||'.'||c.attname, (SELECT format('INSERT INTO public.%I(%s) SELECT %s FROM jsonb_populate_record(NULL::public.%I, %L)', t.relname, CASE WHEN sl=c.attname THEN quote_ident(sl) ELSE format('%I,%I', sl, c.attname) END, CASE WHEN sl=c.attname THEN quote_ident(sl) ELSE format('%I,%I', sl, c.attname) END, t.relname, j) FROM radek r WHERE r.t=t.relname AND kdo='B2'));
        END IF;
      END LOOP;
    END LOOP;
  END LOOP;
  FOR f IN SELECT p.proname, p.oid, p.proargtypes FROM pg_proc p WHERE p.pronamespace='public'::regnamespace AND p.prokind='f' AND p.prorettype <> 'trigger'::regtype LOOP
    FOREACH k IN ARRAY ARRAY['A','anon'] LOOP
      PERFORM pg_temp.pokus(k, 'vola', f.proname, format('SELECT public.%I(%s)', f.proname, (SELECT string_agg('NULL::'||format_type(x, NULL), ',' ORDER BY o) FROM unnest(f.proargtypes) WITH ORDINALITY u(x,o))));
    END LOOP;
  END LOOP;
  -- cílené: životní runa po zapsání, cizí odběr upozornění, zaplavení hlášeními, vydávání se za admina jménem v profilu
  PERFORM pg_temp.pokus('A', 'zmeni hotovou zivotni runu', 'user_profiles', format('UPDATE public.user_profiles SET life_rune_text=''jina'', dob_day=9 WHERE id=%L', ${q(A)}));
  PERFORM pg_temp.pokus('A', '41 hlaseni za hodinu', 'bug_reports', 'INSERT INTO public.bug_reports(client_uuid,type,message) SELECT gen_random_uuid(),''other'',''x'' FROM generate_series(1,41)');
  PERFORM pg_temp.pokus('A', '40 hlaseni za hodinu', 'bug_reports', 'INSERT INTO public.bug_reports(client_uuid,type,message) SELECT gen_random_uuid(),''other'',''x'' FROM generate_series(1,40)');
  PERFORM pg_temp.pokus('A', 'hlaseni s dlouhym polem', 'bug_reports', 'INSERT INTO public.bug_reports(client_uuid,type,screen_context) VALUES (gen_random_uuid(),''other'',repeat(''x'',1000000))');
  PERFORM pg_temp.pokus('A', 'jmeno milion znaku', 'user_profiles', format('UPDATE public.user_profiles SET name=repeat(''x'',1000000) WHERE id=%L', ${q(A)}));
END $d$;
SELECT 'RLS|' || relname || '|' || relrowsecurity FROM pg_class WHERE relnamespace='public'::regnamespace AND relkind='r';
SELECT 'V|' || kdo || '|' || co || '|' || kde || '|' || stav || '|' || coalesce(n::text,'') || '|' || replace(coalesce(zprava,''), chr(10), ' ') FROM vysl;
ROLLBACK;
`;
}

// Příkazy se posílají po dávkách (psql „\\;“), ne po jednom: ~900 příkazů × cesta na server trvalo 2 minuty. Uvnitř $…$ se nedělí.
function davky(sql, kolik) {
  let uvnitr = null, n = 0;
  return sql.split(/\r?\n/).map((l) => {
    for (const m of l.matchAll(/\$[a-z_]*\$/g)) { if (uvnitr === null) uvnitr = m[0]; else if (uvnitr === m[0]) uvnitr = null; }
    if (uvnitr !== null || !/;\s*$/.test(l) || /^\s*(--|\\)/.test(l)) return l;
    n++;
    return n % kolik ? l.replace(/;\s*$/, '\\;') : l;
  }).join('\n') + '\n;\n';
}

function spust(dira, navic) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-odolnost-'));
  try {
    const archiv = fs.readdirSync(ARCHIV_DIR).filter((f) => /^runar-db-.*\.7z$/.test(f)).sort().pop();
    const heslo = fs.readFileSync(path.join(H, '.claude', 'runar-zaloha-heslo.txt'), 'utf8').trim();
    execFileSync(SEVENZ, ['e', '-y', '-p' + heslo, '-o' + tmp, path.join(ARCHIV_DIR, archiv), 'schema.sql', 'roles.sql', '-r'], { stdio: 'ignore' });
    const s = (j) => path.join(tmp, j);
    fs.writeFileSync(s('acl.sql'), pg.opravOpravneni(fs.readFileSync(s('schema.sql'), 'utf8')));
    fs.writeFileSync(s('zkouska.sql'), sqlZkousky(dira));
    fs.writeFileSync(s('navic.sql'), navic ? fs.readFileSync(navic, 'utf8') : '');
    for (const j of ['roles.sql', 'schema.sql', 'acl.sql']) fs.writeFileSync(s(j), davky(fs.readFileSync(s(j), 'utf8'), 60));
    if (Number(pg.psql(CIL_URL, ['-tAc', "select count(*) from pg_tables where schemaname='public'"]).trim()) > 0)
      throw new Error('STOP: ve zkušebním projektu už něco je (běží zkouška obnovy?) — podívej se tam, nemaž naslepo');
    const out = pg.psql(CIL_URL, ['--single-transaction', '-v', 'ON_ERROR_STOP=1', '-qtA', '-f', s('roles.sql'), '-f', s('schema.sql'), '-f', s('acl.sql'), '-f', s('navic.sql'), '-f', s('zkouska.sql')],
      { env: Object.assign({}, process.env, { PGCLIENTENCODING: 'UTF8' }), timeout: 170000 });
    return { archiv, radky: out.split(/\r?\n/) };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

// „Prošlo“ = databáze pokus nezastavila oprávněním. Čtení, změna a smazání navíc musí zasáhnout aspoň jeden řádek (RLS mlčky vrací 0).
// 428C9 = číslo řádku přiděluje databáze sama; hlásí se dřív než práva a nic se nezapíše. U vkládání stačí, že pokus došel až k povinným sloupcům: práva i RLS se vyhodnocují před nimi.
function vyhodnot(radky) {
  const rls = [], V = [];
  for (const r of radky) {
    const p = r.split('|');
    if (p[0] === 'RLS' && p[2] !== 'true') rls.push(p[1]);
    if (p[0] === 'V') V.push({ kdo: p[1], co: p[2], kde: p[3], stav: p[4], n: Number(p[5] || 0), zprava: p.slice(6).join('|') });
  }
  const prosel = (v) => v.stav !== '42501' && v.stav !== '428C9' && (/^(vklada|vola)/.test(v.co) || !(v.stav === 'ok' && v.n === 0));
  const matice = V.filter((v) => /^(cte|meni|maze|vyprazdni|vklada|vola)/.test(v.co));
  const klic = (v) => v.kdo + '|' + v.co + '|' + v.kde;
  const smi = new Set(matice.filter(prosel).map(klic));
  const navic = [...smi].filter((k) => !SMI.has(k) && !(/^A\|maze bez podminky\|/.test(k) && SMI.has(k.replace('bez podminky', 'svoje'))));
  const chybi = [...SMI].filter((k) => !smi.has(k));
  return { rls, V, matice, smi, navic, chybi, cil: V.filter((v) => !matice.includes(v)) };
}

if (require.main === module) {
  try {
    const dira = process.argv.includes('--dira');
    const iS = process.argv.indexOf('--sql');
    const { archiv, radky } = spust(dira, iS > 0 ? process.argv[iS + 1] : null);
    const r = vyhodnot(radky);
    if (r.matice.length < 500) throw new Error('STOP: proběhlo jen ' + r.matice.length + ' pokusů — zkouška nic nedokazuje');
    console.log('schéma z ' + archiv + ' · pokusů ' + r.matice.length + ' · dovoleno ' + r.smi.size + ' · tabulky bez RLS: ' + (r.rls.join(', ') || 'žádná'));
    if (process.argv.includes('--vypis')) for (const k of r.smi) console.log('  smí   ' + k);
    for (const k of r.navic) { const v = r.matice.find((x) => x.kdo + '|' + x.co + '|' + x.kde === k); console.log('  NAVÍC ' + k + '  (' + v.stav + ', řádků ' + v.n + (v.stav === 'ok' ? '' : ', ' + v.zprava) + ')'); }
    for (const k of r.chybi) console.log('  CHYBÍ ' + k);
    for (const v of r.cil) console.log('  cílený pokus: ' + v.co + ' → ' + (v.stav === 'ok' ? 'PROŠEL (' + v.n + ')' : 'zastaven: ' + v.zprava));
    const c = (co) => r.cil.find((v) => v.co === co) || {};
    const cil = c('zmeni hotovou zivotni runu').stav === '42501' && c('41 hlaseni za hodinu').stav === 'P0001' && c('40 hlaseni za hodinu').stav === 'ok'
      && c('jmeno milion znaku').stav === '23514' && c('hlaseni s dlouhym polem').stav === '23514';   // stropy délky: sql/2026-12-27_stropy_delky.sql
    if (dira) {
      const cekam = ['A|meni svoje|user_profiles.credits_balance', 'A|cte cizi|readings', 'A|vola|add_credits', 'A|cte cizi|gift_codes'];
      const nenasel = cekam.filter((k) => !r.navic.includes(k));
      console.log(nenasel.length ? 'FAIL  podstrčené díry nenalezeny: ' + nenasel.join(', ') : 'OK    všechny čtyři podstrčené díry nalezeny');
      process.exit(nenasel.length ? 1 : 0);
    }
    const ok = !r.rls.length && !r.navic.length && !r.chybi.length && cil;
    console.log(ok ? 'OK    přihlášený ani nepřihlášený nesmí nic navíc' : 'FAIL  práva se liší od SMI, nebo cílený pokus prošel (vypsáno výš)');
    process.exit(ok ? 0 : 1);
  } catch (e) {
    console.error('CHYBA zkoušky (nic nezůstalo zapsané):\n' + String((e.stderr || '') + '\n' + (e.message || e)).replace(/postgres(ql)?:\/\/\S+/g, '<url>').split('\n').filter((l) => /ERROR|FATAL|DETAIL|CONTEXT|STOP|rror:/.test(l)).slice(0, 8).join('\n'));
    process.exit(1);
  }
}
