// §19 guard: what can a logged-in user actually WRITE?
//
// This exists because of the 2026-07-16 hole: every layer looked right on its own
// (the RLS policy was a correct ROW filter, the grants were the Supabase default, the
// client wrote legitimate columns) and the hole lived in the SEAM between them — RLS
// cannot filter COLUMNS, so a table-wide UPDATE grant meant any user could PATCH
// credits_balance on their own row. Proven live: status 200, data: Array(1).
// No linter, review or security advisor sees a seam, because it is in no single file.
//
// So this check reads the two sides and compares them:
//   client side — every column v2/*.js writes to user_profiles
//   grant side  — the column list in sql/2026-07-16_user_profiles_column_grants.sql
//
// Three ways it goes red:
//   1. the client writes a column that is NOT granted
//        -> in production that is a 403 the client SWALLOWS into console.warn.
//           Silent. This is the one that will actually happen: someone adds a
//           profile field and nobody grants it.
//   2. the client writes a PRIVILEGED column -> the money is being written client-side
//   3. a PRIVILEGED column appears in the grant list -> the hole is being reopened
//
// LIMIT, stated honestly: this compares the repo against the repo. The DB is the real
// authority and it is not readable from here (no service-role key). The grants actually
// in force are audited by sql/audit_write_surface.sql, which the owner runs.
//
//   node scripts/verify_write_surface.js

const fs = require('fs');
const R = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/';

let TABLE = 'user_profiles';
let GRANT_SQL = 'sql/2026-07-16_user_profiles_column_grants.sql';

// Columns that decide money or authority. Written ONLY by edge functions via
// service_role (which bypasses grants). If any of these ever reaches the client
// or the grant list, that is the hole coming back.
let PRIVILEGED = [
  'tier', 'credits_balance', 'free_balance',
  'month_units', 'month_key', 'drip_week', 'is_tester',
  // 2026-09-12: rozbor jmena je zdarma a strop drzi tyhle tri. Kdyby je smel psat klient,
  // vynuloval by si je z konzole a mel rozbor dokola — presne tak to do 2026-09-12 fungovalo
  // s `name_lore_text`. Pise je jen claude-proxy.
  'name_lore_text', 'name_lore_for', 'name_lore_count',
];

// Production client only — tree-snapshots/ are archived copies, not shipped.
const CLIENT_FILES = fs.readdirSync(R + 'v2')
  .filter(f => f.endsWith('.js'))
  .map(f => 'v2/' + f);

// ── client side: columns written to the table ────────────────────────────────
// Matches .update({...}) / .insert({...}) / .upsert({...} , opts) after from('<table>').
// Only the FIRST object literal is taken — upsert's second argument is options
// (onConflict, ignoreDuplicates), not columns.
// 2026-10-11 (kolo 3 kontroly, podstrčeno naostro v kopii repa): from("user_profiles") s dvojitými uvozovkami a
// update(p) s objektem v proměnné prošly zeleně i se sloupcem credits_balance. Teď obojí uvozovky, a zápis, jehož
// sloupce nejsou vidět (argument není objektový literál), je chyba — nesmí projít tiše (§19.2).
function zkontroluj() {
const opaque = []; // "file:line" zápisů, jejichž sloupce z kódu nevyčteš
function clientWrites() {
  const found = new Map(); // column -> "file:line"
  for (const rel of CLIENT_FILES) {
    const src = fs.readFileSync(R + rel, 'utf8');
    const re = new RegExp(
      "from\\(\\s*['\"`]" + TABLE + "['\"`]\\s*\\)[\\s\\S]{0,200}?\\.(update|insert|upsert)\\(\\s*(\\{([^{}]*)\\})?",
      'g'
    );
    let m;
    while ((m = re.exec(src)) !== null) {
      const line = src.slice(0, m.index).split('\n').length;
      if (m[2] === undefined) { opaque.push(rel + ':' + line); continue; }
      for (const k of m[3].matchAll(/(\w+)\s*:/g)) {
        if (!found.has(k[1])) found.set(k[1], rel + ':' + line);
      }
    }
  }
  return found;
}

// ── grant side: the column list in the migration ─────────────────────────────
function grantedColumns() {
  const sql = fs.readFileSync(R + GRANT_SQL, 'utf8');
  const cols = new Set();
  for (const m of sql.matchAll(/grant\s+(?:update|insert)\s*\(([^)]*)\)/gi)) {
    for (const c of m[1].split(',')) {
      const name = c.trim().replace(/--.*$/, '').trim();
      if (name) cols.add(name);
    }
  }
  return cols;
}

const writes  = clientWrites();
const granted = grantedColumns();
let fail = 0;

if (writes.size === 0) {
  console.log('FAIL  no writes to ' + TABLE + ' found — the check lost its own surface');
  process.exit(1);
}
if (granted.size === 0) {
  console.log('FAIL  no granted columns parsed from ' + GRANT_SQL);
  process.exit(1);
}

// 0. a write whose columns cannot be read from the code cannot be checked — red, not a silent green
for (const where of opaque) {
  fail++;
  console.log('FAIL  ' + where + ' writes ' + TABLE + ' with a non-literal object — columns not visible to this check');
  console.log('      -> write the object literal inline: .update({ col: v }), so the grant comparison can see it.');
}

// 1. every column the client writes must be granted, or production 403s in silence
for (const [col, where] of writes) {
  if (!granted.has(col)) {
    fail++;
    console.log('FAIL  ' + where + ' writes "' + col + '" but no grant covers it');
    console.log('      -> 403 in production, swallowed by the client into console.warn.');
    console.log('      -> add it to ' + GRANT_SQL + ' AND run it against the DB.');
  }
}

// 2. the client must never write the money
for (const [col, where] of writes) {
  if (PRIVILEGED.includes(col)) {
    fail++;
    console.log('FAIL  ' + where + ' writes PRIVILEGED column "' + col + '"');
    console.log('      -> money/authority is written server-side only (claude-proxy, redeem-code).');
  }
}

// 3. nobody re-opens the hole from the SQL side
for (const col of granted) {
  if (PRIVILEGED.includes(col)) {
    fail++;
    console.log('FAIL  ' + GRANT_SQL + ' grants PRIVILEGED column "' + col + '" to the client');
  }
}

if (fail === 0) {
  console.log('OK    ' + TABLE + ': client writes ' + writes.size + ' columns, all granted, none privileged.');
  console.log('      granted: ' + [...granted].sort().join(', '));
  console.log('      (DB-side grants are audited separately: sql/audit_write_surface.sql)');
} else {
  console.log('\n' + fail + ' PROBLEM(S) — the write surface and the grants disagree.');
}
return fail;
}
let celkem = zkontroluj();
// 2026-11-17: deník runy dne — klient smí do rune_day psát JEN poznámky; runu, text, variantu a losy píše claude-proxy (service_role).
TABLE = 'rune_day';
GRANT_SQL = 'sql/2026-11-17_rune_day_poznamky.sql';
PRIVILEGED = ['user_id', 'den', 'rune', 'lang', 'text', 'text_id', 'draws', 'prompt_version', 'created_at'];
celkem += zkontroluj();
// 2026-12-28: poznámka ke čtení (T-35) — do readings smí klient psát JEN poznámky; text, cenu, model a výměny Asku píše server (service_role).
TABLE = 'readings';
GRANT_SQL = 'sql/2026-12-28_poznamka_ke_cteni.sql';
PRIVILEGED = ['id', 'user_id', 'rune_name', 'rune_glyph', 'lang', 'short_text', 'deep_text', 'area', 'aol', 'seeking', 'intention', 'question', 'drawn_at', 'life_rune', 'credits_used', 'follow_up',
  'prompt_version', 'address', 'reading_mode', 'prompt_draws', 'usage'];
celkem += zkontroluj();
// 2026-11-18: upozornění na runu dne — klient vkládá jen svůj odběr; kdy odešlo poslední upozornění píše rune-day-push (service_role).
TABLE = 'push_subscriptions';
GRANT_SQL = 'sql/2026-11-18_push_odbery.sql';
PRIVILEGED = ['created_at', 'last_sent'];
celkem += zkontroluj();
// 2026-12-05 (BACKLOG „credit_ledger.actor je vždy postgres“, owner „opravit“): uvnitř SECURITY DEFINER je current_user vždy vlastník
// funkce (postgres), takže autor zápisu z něj nejde poznat — kniha pohybů kreditů tak měla 150/150 „postgres“. Opraveno
// sql/2026-12-05_credit_ledger_actor.sql (role z JWT: auth.role(), bez JWT session_user). Kontrola: POSLEDNÍ definice každé funkce
// v datovaných migracích (pořadí podle jména souboru = datum) s „security definer“ nesmí current_user číst (komentáře se nepočítají).
// Hranice: vidí repo, ne DB — živý stav ověří dotaz na pg_proc (prosecdef + pg_get_functiondef ilike '%current_user%'), 2026-12-05 prázdný.
{
  const posledni = {};
  fs.readdirSync(R + 'sql').filter((f) => /^\d{4}-\d{2}-\d{2}_.*\.sql$/.test(f)).sort().forEach((f) => {
    const t = fs.readFileSync(R + 'sql/' + f, 'utf8');
    const re = /create\s+(?:or\s+replace\s+)?function\s+(?:public\.)?(\w+)\s*\(([\s\S]*?)\$\$([\s\S]*?)\$\$/gi;
    let m;
    while ((m = re.exec(t))) posledni[m[1].toLowerCase()] = { soubor: f, definer: /security\s+definer/i.test(m[2]), telo: m[3] };
    // pořadí v souboru: create i alter platí v tom pořadí, v jakém v migraci stojí (alter ... security invoker = 2026-11-02 brána životní runy)
    const ra = /alter\s+function\s+(?:public\.)?(\w+)\s*\([^)]*\)\s+security\s+(invoker|definer)/gi;
    while ((m = ra.exec(t))) { const k = m[1].toLowerCase(); if (posledni[k]) posledni[k] = Object.assign({}, posledni[k], { definer: m[2].toLowerCase() === 'definer', soubor: f }); }
  });
  let spatne = 0;
  for (const [jm, d] of Object.entries(posledni)) {
    const bezKomentaru = d.telo.replace(/--[^\n]*/g, '');
    if (d.definer && /\bcurrent_user\b/i.test(bezKomentaru)) {
      spatne++;
      console.log('FAIL  ' + jm + '() v sql/' + d.soubor + ': SECURITY DEFINER čte current_user — uvnitř je to vždy vlastník (postgres), ne kdo volal; použij auth.role() / session_user');
    }
  }
  if (!spatne) console.log('OK    SECURITY DEFINER funkce (' + Object.values(posledni).filter((d) => d.definer).length + ', poslední definice v sql/) nečtou current_user');
  celkem += spatne;
}
process.exit(celkem ? 1 : 0);
