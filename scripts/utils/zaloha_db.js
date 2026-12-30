// Automatická záloha produkční databáze Rúnara (KUKY 2026-10-10: „začneme dělat automaticky… zatím Free, před produkcí Supabase Pro“).
//
// Proč: `supabase backups list` 2026-10-10 vrátil prázdný seznam — Free plán nezálohuje (RUNAR_BACKLOG.md „Zálohy / DR“). Pro by
// zálohoval denně 7 dní, ale i pak chceme kopii nezávislou na účtu u Supabase a delší historii.
// Co dělá (bez Dockeru — `supabase db dump` ho vyžaduje, tady není):
//   1. každá tabulka public + auth.users (id, e-mail, časy) jako JSON, schéma (sloupce, politiky, funkce + kdo je smí spustit, RLS,
//      granty tabulek, indexy, rozšíření — od 2026-10-10; triggery, cizí klíče,
//      granty, buckety, seznam souborů) — přes `supabase db query --linked`, jen čtení;
//   2. kontrola: každá tabulka, která v databázi má řádky, je má i v exportu (jinak konec s chybou, archiv nevznikne);
//   3. 7z AES-256 se šifrovanými názvy (-mhe=on), heslo ze souboru MIMO repo i cíl (~/.claude/runar-zaloha-heslo.txt —
//      vytvoří se při prvním běhu; owner si ho MUSÍ uložit i jinam, bez něj je záloha k ničemu);
//   4. statické audio jen když se změnilo (otisk seznamu runar_static_audio) — mění se zřídka a má ~21 MB;
//   5. ověření archivu (`7z t`) a řádek do logu. Při chybě exit 1.
//   6. po úspěšné nové záloze smaže archivy DB starší než 30 dní — lokálně i na Drive (lhůta ze zásad soukromí, 2026-10-10).
//   node scripts/utils/zaloha_db.js --test-lhuta → samotest mazání v dočasných složkách (záloha neběží, nic skutečného se nemaže).
// Data nesou osobní údaje → nic z toho nejde do repa; skript sám žádné tajemství neobsahuje.
//   node scripts/utils/zaloha_db.js            → cíl z RUNAR_ZALOHA_CIL, jinak ~/runar-eval/zaloha-db/archiv
//   node scripts/utils/zaloha_db.js --cil <složka>
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');

const REPO = path.resolve(__dirname, '..', '..');
const ROOT = path.join(os.homedir(), 'runar-eval', 'zaloha-db');
const ai = process.argv.indexOf('--cil');
const CIL = ai > 0 ? process.argv[ai + 1] : (process.env.RUNAR_ZALOHA_CIL || path.join(ROOT, 'archiv'));
const HESLO = path.join(os.homedir(), '.claude', 'runar-zaloha-heslo.txt');
// Kopie na Google Drive účtu runar@therunekeeper.com (owner 2026-10-10: „google drive… runar@therunekeeper.com“) — Drive pro počítač
// ho připojuje jako H:. Synchronizaci do cloudu dělá Drive sám. Lokální kopie (CIL) zůstává: když Drive nesynchronizuje, záloha nezmizí.
const DRIVE = process.env.RUNAR_ZALOHA_DRIVE || 'H:/My Drive/Runar-zalohy';
const STAV = path.join(ROOT, 'stav-audio.json');
const LOG = path.join(ROOT, 'log.txt');
const DEN = new Date().toISOString().slice(0, 10);
const { uklidZbytky } = require('./zbytky_tmp');
const sedmz = require('./sedmz');   // heslo jde do 7z vstupem, ne argumentem (2026-12-27)
// Plné cesty: naplánovaná úloha nemusí mít v PATH scoop shims. A `--output-format json`: bez něj CLI pod plánovačem vypisuje tabulku
// místo JSON (2026-10-10: z plánovače padal dotaz, ručně ne). Změřeno týž den: JSON přepíná proměnná AI_AGENT (Claude Code ji
// nastavuje, plánovač ne) — `--output-format json` sám nestačí, proto ji skript nastaví sám.
const SUPABASE = process.env.RUNAR_SUPABASE || path.join(os.homedir(), 'scoop', 'shims', 'supabase.exe');

function log(m) {
  const r = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' ' + m;
  if (!process.env.RUNAR_ZALOHA_TICHY_LOG) fs.appendFileSync(LOG, r + '\n');   // samotest nepíše do skutečného logu
  console.log(r);
}
// Přechodná chyba Supabase se zkusí znovu (2026-10-15, CODE-tune): ráno po opravě kontroly padla záloha dvakrát po sobě na „unexpected
// login role status 520“ (Cloudflare) a o minutu později prošla. Noční úloha běží bez dozoru — jeden výpadek API znamenal noc bez zálohy.
// Tři pokusy s pauzou 20 s a 60 s; chyba SQL nebo oprávnění se neopakuje. Samotest: --test-prechodna.
const PRECHODNA = /status 5\d\d|error 5\d\d|ECONNRESET|ETIMEDOUT|EAI_AGAIN|ENOTFOUND|socket hang up|timed out|cloudflare/i;
function cekej(ms) { if (ms > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }
function spustSupabase(sql) {
  return execFileSync(SUPABASE, ['db', 'query', '--linked', sql, '--workdir', REPO, '--output-format', 'json'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, AI_AGENT: process.env.AI_AGENT || 'runar-zaloha' } });
}
function q(sql, spust = spustSupabase) {
  let s;
  for (let pokus = 1; ; pokus++) {
    try { s = spust(sql); break; } catch (e) {
      const t = String((e.stderr || '') + (e.stdout || '') || e.message);
      if (pokus < 3 && PRECHODNA.test(t)) {
        log('supabase přechodně selhal (pokus ' + pokus + ' ze 3), zkouším znovu: ' + t.replace(/\s+/g, ' ').slice(0, 120));
        const env = process.env.RUNAR_ZALOHA_CEKANI_MS;
        cekej(env != null ? Number(env) : (pokus === 1 ? 20000 : 60000));
        continue;
      }
      throw new Error('supabase selhal: ' + t.slice(0, 300));
    }
  }
  if (s.indexOf('{') < 0) throw new Error('supabase nevrátil JSON: ' + s.slice(0, 300));
  const j = JSON.parse(s.slice(s.indexOf('{')));
  if (!Array.isArray(j.rows)) throw new Error('dotaz selhal: ' + s.slice(0, 200));
  return j.rows;
}
// Výsledek zálohy do ops_events pro hlídání provozu (2026-10-14, DECISIONS 2026-10-14 (13)): edge funkce ops-watch pošle upozornění, když
// záloha selže nebo úspěch chybí déle než 26 h (pozná i zálohu, která vůbec neběžela). Jen čísla a zkrácená chybová hláška, žádná data.
// Zápis nesmí zálohu nikdy shodit — tabulka nemusí existovat (sql/2026-10-14_ops_watch.sql) nebo může být DB nedostupná.
function hlasProvoz(kind, detail) {
  try {
    q("insert into public.ops_events (kind, detail) values ('" + kind + "', '" + JSON.stringify(detail).replace(/'/g, "''") + "'::jsonb) returning id");
  } catch (e) { log('ops_events (' + kind + ') nezapsáno: ' + String(e.message).slice(0, 150)); }
}
// 2026-12-28 (owner „pokračuj v hledání dalších děr a oprav je“): když soubor s heslem zmizel, záloha si potichu vyrobila nové a starší archivy by
// nikdo neotevřel. Nové heslo smí vzniknout, jen když žádný archiv ještě není; a heslo musí otevřít aspoň jeden ze tří posledních archivů
// (tři: jeden poškozený archiv nesmí zálohování zastavit). Jinak záloha selže nahlas (backup_fail → e-mail).
function heslo(HESLO_ = HESLO, slozky = [CIL, DRIVE]) {
  const HESLO = HESLO_, archivy = slozky.flatMap((d) => { try { return fs.readdirSync(d).filter((f) => /^runar-db-.*\.7z$/.test(f)).map((f) => path.join(d, f)); } catch (e) { return []; } })
    .sort((a, b) => path.basename(b).localeCompare(path.basename(a)));
  if (!fs.existsSync(HESLO)) {
    if (archivy.length) throw new Error('soubor s heslem záloh zmizel, archivy už jsou: nové heslo nezakládám, vrať původní do ' + path.basename(HESLO));
    fs.mkdirSync(path.dirname(HESLO), { recursive: true });
    fs.writeFileSync(HESLO, crypto.randomBytes(24).toString('base64url') + '\n', { mode: 0o600 });
    log('vytvořeno nové heslo záloh: ' + HESLO + ' — ULOŽ HO I JINAM (správce hesel), bez něj nejde zálohu otevřít');
  }
  const h = fs.readFileSync(HESLO, 'utf8').trim();
  if (h.length < 20) throw new Error('heslo záloh je podezřele krátké');
  if (archivy.length && !archivy.slice(0, 3).some((a) => { try { sedmz.over(a, h); return true; } catch (e) { return false; } }))
    throw new Error('heslo záloh neotevře žádný ze tří posledních archivů: změnil se soubor ' + path.basename(HESLO) + '?');
  return h;
}
function zabal(archiv, soubory, h) {
  sedmz.zabal(archiv, soubory, h, 9);   // sám ověří, že archiv heslem otevřít jde a bez něj ne
}

// Lhůta záloh 30 dní (KUKY 2026-10-10 „7. ano, 30 dní“). Do té doby se archivy nemazaly vůbec — data smazaného účtu (e-mail, čtení)
// v nich zůstala natrvalo, zatímco zásady slibují „Delete your account… Everything goes“ (nález CODE-tune při psaní zásad, BACKLOG
// část 33). Maže se JEN archiv databáze `runar-db-RRRR-MM-DD.7z`, datum z názvu (čas změny Drive při synchronizaci přepisuje); archiv
// ze dne D zmizí v den D+30. Audio archivy osobní údaje nenesou a vznikají jen při změně — nemažou se. Běží až po úspěšné nové záloze.
// Co se smaže na Drive, padá do jeho koše; koš Google maže sám po 30 dnech (support.google.com/drive/answer/2375102).
const LHUTA_DNI = 30;
function smazStare(dnes, slozky) {
  const hranice = new Date(Date.parse(dnes + 'T00:00:00Z') - (LHUTA_DNI - 1) * 86400000).toISOString().slice(0, 10);
  const smazano = [];
  for (const dir of slozky) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      const m = /^runar-db-(\d{4}-\d{2}-\d{2})\.7z$/.exec(f);
      if (!m || m[1] >= hranice || m[1] === dnes) continue;
      fs.unlinkSync(path.join(dir, f));
      smazano.push(path.join(dir, f));
    }
  }
  return smazano;
}

// Kopie na Drive; když disk není (Drive pro počítač neběží / účet odpojen), chyba → exit 1 a řádek v logu, ať to není tiché.
// 2026-11-23: neběží-li Drive pro počítač, zkusit ho spustit a počkat (2026-11-11 až 19 nebyl připojený — 9 nocí jen lokální záloha).
// 2026-11-28 (zkouška naostro, owner „5. ano“, Drive ukončen přes Quit): dřív se spouštěl launch.bat přes shell — `spawn(…, {shell:true})`
// cestu neuvozuje, cmd dostal `C:/Program Files/…` rozdělené na mezeře a Drive se nespustil vůbec (po 3 min 0 procesů, záloha exit 1).
// Proto přímo GoogleDriveFS.exe z nejnovější složky verze (stejně ho hledá launch.bat), bez shellu.
const DRIVE_FS = 'C:/Program Files/Google/Drive File Stream';
function driveExe() {
  let verze = [];
  try { verze = fs.readdirSync(DRIVE_FS).filter((d) => /^\d+(\.\d+)*$/.test(d) && fs.existsSync(path.join(DRIVE_FS, d, 'GoogleDriveFS.exe'))); } catch (e) { return null; }
  const cislo = (d) => d.split('.').map(Number);
  verze.sort((a, b) => { const x = cislo(a), y = cislo(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (y[i] || 0) - (x[i] || 0); } return 0; });
  return verze.length ? path.join(DRIVE_FS, verze[0], 'GoogleDriveFS.exe') : null;
}
function pripojDrive() {
  const koren = path.parse(DRIVE).root;
  if (fs.existsSync(koren)) return true;
  const exe = driveExe();
  if (!exe) return false;
  try { require('child_process').spawn(exe, [], { detached: true, stdio: 'ignore' }).unref(); } catch (e) { return false; }
  const konec = Date.now() + 3 * 60 * 1000;
  while (Date.now() < konec) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5000);   // 5 s
    if (fs.existsSync(koren)) return true;
  }
  return false;
}
// Archivy, které jsou lokálně a na Disku chybí (výpadek Disku), se dokopírují — mezera se zacelí sama.
function dokopiruj() {
  const lok = CIL;
  const chybi = fs.readdirSync(lok).filter((f) => /^runar-db-\d{4}-\d{2}-\d{2}\.7z$/.test(f) && !fs.existsSync(path.join(DRIVE, f)));
  for (const f of chybi) fs.copyFileSync(path.join(lok, f), path.join(DRIVE, f));
  return chybi;
}
function naDrive(soubor) {
  if (!pripojDrive()) throw new Error('Google Drive není připojený (' + DRIVE + ') ani po pokusu ho spustit — lokální záloha je v ' + soubor);
  fs.mkdirSync(DRIVE, { recursive: true });
  const cil = path.join(DRIVE, path.basename(soubor));
  fs.copyFileSync(soubor, cil);
  if (fs.statSync(cil).size !== fs.statSync(soubor).size) throw new Error('kopie na Drive nesedí velikostí: ' + cil);
}

async function main() {
  fs.mkdirSync(ROOT, { recursive: true });
  fs.mkdirSync(CIL, { recursive: true });
  const h = heslo();
  uklidZbytky(log);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-zaloha-'));
  try {
    const tabulky = q("select tablename t from pg_tables where schemaname='public' order by 1").map((r) => r.t);
    const pocty = Object.fromEntries(q("select relname t, n_live_tup n from pg_stat_user_tables where schemaname='public'").map((r) => [r.t, Number(r.n)]));
    const souhrn = {};
    for (const t of tabulky) {
      let rows = q(`select * from public."${t}"`);
      // Prázdný export u tabulky, kde statistika hlásí řádky → rozhodne přesný počet. Proč (2026-10-15, CODE-tune): n_live_tup je jen
      // odhad a u reading_locks (zámky běžícího čtení, řádky hned mizí) zůstal na 1, i když tabulka byla prázdná — záloha kvůli tomu padala
      // každou noc od 2026-10-12 (log.txt), až ji 2026-10-15 nahlásilo hlídání provozu. Role zálohy (postgres) obchází RLS, takže count(*)
      // vidí totéž co export; druhý pokus o export kryje zámek, který mezi dotazy vznikl.
      if ((pocty[t] || 0) > 0 && rows.length === 0) {
        const n = Number((q(`select count(*) n from public."${t}"`)[0] || {}).n || 0);
        if (n > 0) rows = q(`select * from public."${t}"`);
        if (n > 0 && rows.length === 0) throw new Error('tabulka ' + t + ' má v DB ' + n + ' řádků, export 0');
      }
      fs.writeFileSync(path.join(tmp, 'public.' + t + '.json'), JSON.stringify(rows));
      souhrn[t] = rows.length;
    }
    const auth = q('select id, email, created_at, last_sign_in_at, raw_app_meta_data from auth.users order by created_at');
    fs.writeFileSync(path.join(tmp, 'auth.users.json'), JSON.stringify(auth));
    souhrn['auth.users'] = auth.length;
    fs.writeFileSync(path.join(tmp, 'schema.json'), JSON.stringify({
      sloupce: q("select table_name, column_name, data_type, is_nullable, column_default, ordinal_position from information_schema.columns where table_schema='public' order by table_name, ordinal_position"),
      politiky: q("select schemaname, tablename, policyname, permissive, roles::text, cmd, qual, with_check from pg_policies where schemaname in ('public','storage') order by 1,2,3"),
      funkce: q("select proname, pg_get_functiondef(oid) def from pg_proc where pronamespace='public'::regnamespace order by 1"),
      triggery: q("select event_object_table t, trigger_name, action_timing, event_manipulation, action_statement from information_schema.triggers where trigger_schema='public' order by 1,2"),
      cizi_klice: q("select conrelid::regclass::text tabulka, conname, pg_get_constraintdef(oid) def from pg_constraint where connamespace='public'::regnamespace order by 1,2"),
      granty_sloupcu: q("select table_name, grantee, privilege_type, string_agg(column_name, ',' order by column_name) cols from information_schema.column_privileges where table_schema='public' and grantee in ('anon','authenticated') group by 1,2,3 order by 1,2,3"),
      // 2026-10-10 (CODE-read): bez těchhle by obnova byla tichá díra — add_credits/use_credit smí dnes spustit JEN service_role,
      // nová funkce má výchozí EXECUTE pro PUBLIC; RLS a granty tabulek se při ručním CREATE TABLE taky nevezmou samy.
      opravneni_funkci: q("select p.proname, pg_get_function_identity_arguments(p.oid) args, r.rolname from pg_proc p cross join pg_roles r where p.pronamespace='public'::regnamespace and r.rolname in ('anon','authenticated','service_role') and has_function_privilege(r.oid, p.oid, 'EXECUTE') order by 1,3"),
      rls: q("select c.relname t, c.relrowsecurity rls, c.relforcerowsecurity force from pg_class c where c.relnamespace='public'::regnamespace and c.relkind='r' order by 1"),
      granty_tabulek: q("select table_name, grantee, string_agg(privilege_type, ',' order by privilege_type) prava from information_schema.role_table_grants where table_schema='public' and grantee in ('anon','authenticated','service_role') group by 1,2 order by 1,2"),
      indexy: q("select schemaname, tablename, indexname, indexdef from pg_indexes where schemaname in ('public','storage') order by 1,2,3"),
      rozsireni: q('select extname, extversion from pg_extension order by 1'),
      buckety: q('select id, public, file_size_limit from storage.buckets'),
      soubory: q("select bucket_id, name, (metadata->>'size') bajtu, created_at from storage.objects order by 1,2"),
    }));
    fs.writeFileSync(path.join(tmp, 'souhrn.json'), JSON.stringify({ kdy: new Date().toISOString(), radku: souhrn }));
    // Logický výpis pg_dump (roles.sql, schema.sql, data.sql) — z něj jde databázi skutečně obnovit (2026-10-16/18, CODE-read; owner
    // „bezpečnou zálohu uděláme jak?“, zkouška obnovy do Runar Testing prošla, RUNAR_BACKLOG „Zálohy / DR“). JSON výš zůstává jako
    // čitelná kopie. Selže-li výpis, archiv s JSON stejně vznikne a ops_events dostane backup_fail → hlídání provozu ohlásí problém.
    let pgChyba = null;
    try {
      const pg = require('./pgdump_runar.js');
      const urlSoubor = process.env.RUNAR_DB_URL_FILE || path.join(os.homedir(), '.claude', 'runar-db-url.txt');
      if (!fs.existsSync(urlSoubor)) throw new Error('chybí ' + urlSoubor + ' (připojovací řetězec session pooleru)');
      const vel = pg.vypis(pg.url(urlSoubor), tmp);
      log('pg_dump ok: ' + Object.entries(vel).map(([k, v]) => k + ' ' + v + ' B').join(', '));
    } catch (e) {
      pgChyba = String(e.message).replace(/postgres(ql)?:\/\/\S+/g, '<url>').replace(/\S+@\S+/g, '[adresa]').slice(0, 200);
      log('pg_dump CHYBA: ' + pgChyba);
    }
    const archivDb = path.join(CIL, 'runar-db-' + DEN + '.7z');
    zabal(archivDb, fs.readdirSync(tmp).map((f) => path.join(tmp, f)), h);
    naDrive(archivDb);
    const dokop = dokopiruj();   // 2026-11-23: archivy z výpadku Disku
    if (dokop.length) log('Drive: dokopírováno ' + dokop.length + ' archivů z výpadku: ' + dokop.join(', '));
    hlasProvoz('backup_ok', { bytes: fs.statSync(archivDb).size, tables: Object.keys(souhrn).length, pg_dump: !pgChyba });
    if (pgChyba) hlasProvoz('backup_fail', { error: 'pg_dump: ' + pgChyba });   // po backup_ok → stav „problem“ (stavy() v ops_souhrn.ts)
    log('DB ok → ' + archivDb + ' (' + fs.statSync(archivDb).size + ' B; ' + Object.entries(souhrn).map(([k, v]) => k + ' ' + v).join(', ') + ')');
    // Potvrzení mazání do ops_events (2026-10-16, owner: „chci vždy potvrzení … kde a co smazala. musíme mít kontroly!“): i nula — bez
    // záznamu nejde poznat, že mazání neběželo. Archiv leží na PC i na Drive → jména bez duplicit, souborů zvlášť. Registr MAZANI
    // (supabase/functions/_shared/ops_souhrn.ts, job backups_pc); selhání mazání zálohu neshodí, jen se nahlásí.
    try {
      const smazane = smazStare(DEN, [CIL, DRIVE]);
      smazane.forEach((f) => log('smazána záloha starší než ' + LHUTA_DNI + ' dní: ' + f));
      const jmena = [...new Set(smazane.map((f) => path.basename(f)))].sort();
      hlasProvoz('purge', { job: 'backups_pc', ok: true, deleted: jmena.length, files: smazane.length, items: jmena });
    } catch (e) {
      log('CHYBA mazání starých záloh: ' + e.message);
      hlasProvoz('purge', { job: 'backups_pc', ok: false, deleted: 0, error: String(e.message).slice(0, 120) });
    }

    // Audio jen při změně: otisk = seznam (jazyk, runa, verze, adresa, změna)
    const audio = JSON.parse(fs.readFileSync(path.join(tmp, 'public.runar_static_audio.json'), 'utf8'));
    const otisk = crypto.createHash('sha1').update(JSON.stringify(audio.map((r) => [r.lang, r.rune_name, r.version, r.audio_url, r.updated_at]).sort())).digest('hex');
    const minule = fs.existsSync(STAV) ? JSON.parse(fs.readFileSync(STAV, 'utf8')).otisk : null;
    if (otisk !== minule) {
      const adir = path.join(tmp, 'audio'); fs.mkdirSync(adir);
      for (const r of audio) {
        const res = await fetch(r.audio_url);
        if (!res.ok) throw new Error('audio ' + r.audio_url + ' → ' + res.status);
        fs.writeFileSync(path.join(adir, r.lang + '_' + String(r.rune_name).toLowerCase() + '_' + r.version + '.mp3'), Buffer.from(await res.arrayBuffer()));
      }
      const archivA = path.join(CIL, 'runar-audio-' + DEN + '.7z');
      zabal(archivA, [adir], h);
      naDrive(archivA);
      fs.writeFileSync(STAV, JSON.stringify({ otisk, kdy: DEN, souboru: audio.length }));
      log('audio změněné → ' + archivA + ' (' + audio.length + ' souborů, ' + fs.statSync(archivA).size + ' B)');
    } else {
      log('audio beze změny — nezálohuje se');
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });   // dočasná nešifrovaná data pryč (cesta z mkdtemp, nikdy prázdná)
  }
}
// Samotest lhůty: skutečná smazStare na dvou dočasných složkách (lokální + „Drive“), nikdy na CIL/DRIVE.
if (process.argv.includes('--test-lhuta')) {
  const dnes = '2026-11-15';
  const jmena = ['runar-db-2026-11-15.7z', 'runar-db-2026-10-17.7z', 'runar-db-2026-10-16.7z', 'runar-db-2026-10-01.7z',
    'runar-audio-2026-09-01.7z', 'runar-db-2026-09-01.7z.bak', 'jiny.txt'];
  const slozky = [fs.mkdtempSync(path.join(os.tmpdir(), 'runar-lhuta-a-')), fs.mkdtempSync(path.join(os.tmpdir(), 'runar-lhuta-b-'))];
  slozky.forEach((d) => jmena.forEach((j) => fs.writeFileSync(path.join(d, j), 'x')));
  const smazano = smazStare(dnes, slozky).map((f) => path.basename(f)).sort();
  const zbylo = slozky.map((d) => fs.readdirSync(d).sort().join(','));
  slozky.forEach((d) => fs.rmSync(d, { recursive: true, force: true }));
  // archiv z 10-16 je v den 11-15 starý 30 dní → pryč; z 10-17 (29 dní) zůstává; audio, .bak a cizí soubor nikdy
  const cekano = ['runar-db-2026-10-01.7z', 'runar-db-2026-10-01.7z', 'runar-db-2026-10-16.7z', 'runar-db-2026-10-16.7z'];
  const ok = JSON.stringify(smazano) === JSON.stringify(cekano) && zbylo[0] === zbylo[1]
    && zbylo[0] === 'jiny.txt,runar-audio-2026-09-01.7z,runar-db-2026-09-01.7z.bak,runar-db-2026-10-17.7z,runar-db-2026-11-15.7z';
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'lhůta ' + LHUTA_DNI + ' dní k ' + dnes + ': smazáno ' + JSON.stringify(smazano) + '; zůstalo ' + zbylo[0]);
  process.exit(ok ? 0 : 1);
}
// Samotest opakování (2026-10-15): skutečná q() s podstrčeným spouštěčem, bez sítě a bez čekání — 520 dvakrát a pak JSON → řádky po třech
// pokusech; chyba SQL → hned chyba (jeden pokus); 520 třikrát → chyba po třech pokusech.
if (process.argv.includes('--test-prechodna')) {
  process.env.RUNAR_ZALOHA_TICHY_LOG = '1'; process.env.RUNAR_ZALOHA_CEKANI_MS = '0';
  const chyba = (stderr) => Object.assign(new Error('selhalo'), { stderr });
  const e520 = 'Initialising login role...\n{"_tag":"Error","error":{"code":"LegacyDbConfigLoginRoleStatusError","message":"unexpected login role status 520: Error 520: Web server is returning an unknown error"}}';
  const eSql = 'ERROR: relation "public.neni" does not exist (SQLSTATE 42P01)';
  const spoustec = (plan) => { let n = 0; const f = () => { const k = plan[n++]; if (k === 'ok') return '{"rows":[{"ok":1}]}'; throw chyba(k === '520' ? e520 : eSql); }; f.pocet = () => n; return f; };
  const zkus = (plan) => { const f = spoustec(plan); try { return { r: q('select 1 as ok', f), n: f.pocet() }; } catch (e) { return { chyba: e.message, n: f.pocet() }; } };
  const a = zkus(['520', '520', 'ok']), b = zkus(['sql', 'ok']), c = zkus(['520', '520', '520', 'ok']);
  const ok = a.r && a.r.length === 1 && a.n === 3 && /SQLSTATE/.test(b.chyba || '') && b.n === 1 && /status 520/.test(c.chyba || '') && c.n === 3;
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'přechodná chyba Supabase: 520 → znovu (nejvýš 3 pokusy), chyba SQL hned · pokusy ' + [a.n, b.n, c.n].join('/'));
  process.exit(ok ? 0 : 1);
}
// Krok 7 (2026-10-11, KUKY „pravidelná záloha z konverzace… ať se nic neztratí“, DECISIONS 2026-10-11): šifrovaná kopie všech konverzací
// a hooků (zaloha_konverzaci.js). Běží VŽDY, i když záloha DB selže — do kola 3 kontroly (2026-10-11) jela jen po úspěchu DB, takže výpadek
// Supabase CLI by zastavil i zálohu konverzací, se kterou nesouvisí. Výsledek: DB selhala → exit 1; jen konverzace → exit 2.
function konverzace(pust, hlas) {
  pust = pust || (() => execFileSync(process.execPath, [path.join(__dirname, 'zaloha_konverzaci.js')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  hlas = hlas || (process.env.RUNAR_ZALOHA_TEST_DB_SELZE ? () => {} : hlasProvoz);   // zkouška do provozu nepíše
  try {
    const out = pust();
    log('konverzace: ' + out.trim().replace(/^OK\s+/, ''));
    hlas('talks_backup', { ok: true });
    return true;
  } catch (e) {
    log('CHYBA konverzace: ' + String((e.stdout || '') + (e.message || '')).trim().slice(0, 300));
    // Do 2026-12-28 selhání zůstalo jen v tomhle logu a v kódu 2 úlohy Windows, nikdo by se ho nedozvěděl. Text chyby ne: nese cesty na PC.
    hlas('talks_backup', { ok: false, chyba: 'see zaloha-db/log.txt on the PC' });
    return false;
  }
}
if (process.argv.includes('--test-konverzace')) {
  process.env.RUNAR_ZALOHA_TICHY_LOG = '1';
  const z = [], hlas = (k, d) => z.push(k + ':' + d.ok);
  const a = konverzace(() => 'OK    přepisy: 1 zabaleno', hlas), b = konverzace(() => { throw new Error('zkouška pádu C:/tajna/cesta'); }, hlas);
  const ok = a === true && b === false && z.join() === 'talks_backup:true,talks_backup:false';
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'záloha konverzací hlásí provozu úspěch i selhání: ' + z.join(' · '));
  process.exit(ok ? 0 : 1);
}
// Každou noc: nasazené edge funkce proti origin/main (2026-10-22, DECISIONS 2026-10-22 (11) bod 3 — tehdy jen v pondělí; od 2026-12-20 denně,
// owner „10 ano“: v5.56 stálo v DECISIONS jako nasazené, produkce běžela na starší verzi a týdenní kontrola by to našla až za 6 dní).
// Krok tady, ne nová úloha plánovače. Výsledek zapíše skript sám (ops_events deploy_drift, BEHY); jeho selhání zálohu neshodí.
function nasazeniProtiRepu() {
  const py = process.env.RUNAR_PYTHON || 'python';
  const r = require('child_process').spawnSync(py, ['-X', 'utf8', path.join(__dirname, 'nasazene_vs_repo.py'), '--provoz'],
    { encoding: 'utf8', timeout: 15 * 60 * 1000 });
  log('nasazené funkce × origin/main: ' + String((r.stdout || '') + (r.error ? r.error.message : '')).trim().split('\n').slice(-1)[0].slice(0, 200));
}
// Kdo hlídá hlídače (2026-12-28, owner „pokračuj v hledání dalších děr a oprav je“): všechna upozornění posílá ops-watch v cloudu e-mailem. Kdyby
// přestal běžet nebo přestal chodit e-mail, neozvalo by se nic. ops-watch hlídá, že proběhla tahle záloha; záloha hlídá, že odešel jeho ranní
// souhrn (06:00 UTC, v noci je starý ~21 h). E-mailem to říct nejde, proto soubor, který hook runar-oznameni.py ukáže každé session.
const HLIDKA_SOUBOR = path.join(os.homedir(), '.claude', 'runar-lane', '_provoz.txt');
function hlidkaZije(dotaz, ted, soubor) {
  let kdy;
  try { kdy = (dotaz("select max(created_at) as kdy from public.ops_events where kind = 'digest_sent'")[0] || {}).kdy || null; }
  catch (e) {   // DB nedostupná (2026-12-30): ops-watch v ní běží, takže mlčí taky — do té doby to stálo jen v logu tady
    log('hlídání provozu neověřeno: ' + String(e.message).slice(0, 150));
    fs.mkdirSync(path.dirname(soubor), { recursive: true });
    fs.writeFileSync(soubor, 'databáze v noci neodpověděla ani na jednoduchý dotaz, appka možná nejede (nebo byl jen počítač bez internetu; zjištěno ' + new Date(ted).toISOString().slice(0, 16) + ')');
    return null;
  }
  const h = kdy ? (ted - Date.parse(kdy)) / 3.6e6 : Infinity;
  if (h <= 26) { fs.rmSync(soubor, { force: true }); return true; }
  fs.mkdirSync(path.dirname(soubor), { recursive: true });
  fs.writeFileSync(soubor, 'ranní souhrn provozu naposledy odešel ' + (kdy ? String(kdy).slice(0, 16) + ' UTC' : 'nikdy') + ' (zjištěno ' + new Date(ted).toISOString().slice(0, 16) + ')');
  log('HLÍDÁNÍ PROVOZU MLČÍ: ' + fs.readFileSync(soubor, 'utf8'));
  return false;
}
if (process.argv.includes('--test-heslo')) {
  process.env.RUNAR_ZALOHA_TICHY_LOG = '1';
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-heslo-')), hs = path.join(d, 'h.txt'), arch = path.join(d, 'a'), f = path.join(d, 'x.txt');
  fs.mkdirSync(arch); fs.writeFileSync(f, 'x');
  const zk = () => { try { return heslo(hs, [arch]); } catch (e) { return 'CHYBA ' + e.message; } };
  const prvni = zk(), znovu = zk();
  sedmz.zabal(path.join(arch, 'runar-db-2026-12-01.7z'), [f], prvni, 1);
  const sArchivem = zk();
  fs.writeFileSync(path.join(arch, 'runar-db-2026-12-02.7z'), 'poškozený'); const poskozeny = zk();
  fs.writeFileSync(hs, 'jine-heslo-dlouhe-aspon-dvacet-znaku\n'); const jine = zk();
  fs.unlinkSync(hs); const zmizel = zk(), nezalozil = !fs.existsSync(hs);
  fs.rmSync(d, { recursive: true, force: true });
  const ok = prvni.length >= 20 && !/^CHYBA/.test(prvni) && znovu === prvni && sArchivem === prvni && poskozeny === prvni && /^CHYBA heslo záloh neotevře/.test(jine) && /^CHYBA soubor s heslem záloh zmizel/.test(zmizel) && nezalozil;
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'heslo záloh: první se založí, zmizelé ani vyměněné zálohu nepustí, jeden poškozený archiv nevadí');
  process.exit(ok ? 0 : 1);
}
if (process.argv.includes('--test-hlidka')) {
  process.env.RUNAR_ZALOHA_TICHY_LOG = '1';
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-hlidka-')), f = path.join(d, 'x', '_provoz.txt'), ted = Date.parse('2026-12-29T03:35:00Z');
  const zk = (kdy) => [hlidkaZije(() => [{ kdy }], ted, f), fs.existsSync(f)].join('/');
  const v = [zk('2026-12-28 06:00:12.09+00'), zk('2026-12-27 06:00:12.09+00'), zk('2026-12-28 06:00:12.09+00'), [hlidkaZije(() => { throw new Error('zkouška'); }, ted, f), fs.existsSync(f) && /databáze v noci neodpověděla/.test(fs.readFileSync(f, 'utf8'))].join('/'), zk('2026-12-28 06:00:12.09+00'), zk(null)];
  fs.rmSync(d, { recursive: true, force: true });
  const ok = v.join(' ') === 'true/false false/true true/false /true true/false false/true';
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'hlídání provozu mlčí: včerejší souhrn v pořádku, předvčerejší a žádný ohlásí, po nápravě hlášení zmizí · ' + v.join(' '));
  process.exit(ok ? 0 : 1);
}
if (process.env.RUNAR_ZALOHA_TEST_DB_SELZE) main = async () => { throw new Error('test: záloha DB selhala'); };   // jen samotest kroku 7
main().then(() => { if (!konverzace()) process.exitCode = 2; hlidkaZije(q, Date.now(), HLIDKA_SOUBOR); nasazeniProtiRepu(); })
  .catch((e) => { log('CHYBA: ' + e.message); hlasProvoz('backup_fail', { error: String(e.message).replace(/\S+@\S+/g, '[e-mail]').slice(0, 200) });
    konverzace(); if (!process.env.RUNAR_ZALOHA_TEST_DB_SELZE) hlidkaZije(q, Date.now(), HLIDKA_SOUBOR); nasazeniProtiRepu(); process.exit(1); });
