// heslo_db.js — po výměně hesla k databázi v Supabase uloží nové do ~/.claude/runar-db-url.txt (CODE-tune 2026-12-22, T-8).
//
// Proč: připojovací řetězec i s heslem se 2026-12-22 vypsal do místního přepisu session → owner heslo mění. Jediné místo, kde ho naše
// skripty čtou, je ~/.claude/runar-db-url.txt (noční záloha, export účtu, zprávy do Gmailu, kontrola adminů); edge funkce ho nepotřebují.
// Heslo tu proto nikdy neprojde argumentem, výpisem ani chatem: vezme se ze schránky Windows, vyzkouší se a teprve pak se soubor přepíše.
// Nejde-li se s ním připojit, soubor zůstane, jak byl. Po úspěchu se schránka vyprázdní.
//   1. Supabase → Project Settings → Database → Reset database password → Generate, Copy, Reset
//   2. node scripts/utils/heslo_db.js
//   node scripts/utils/heslo_db.js --test    sama sebe (bez schránky, sítě a skutečného souboru)
const fs = require('fs'), os = require('os'), path = require('path');
const { spawnSync } = require('child_process');

const SOUBOR = path.join(os.homedir(), '.claude', 'runar-db-url.txt');
const PSQL = path.join(process.env.RUNAR_PG_BIN || path.join(os.homedir(), 'scoop', 'apps', 'postgresql17', 'current', 'bin'), 'psql.exe');

// Proč je to, co je ve schránce, zjevně něco jiného než heslo (null = vypadá jako heslo). Hodnotu nikdy nevrací.
function neniHeslo(t) {
  if (!t) return 'schránka je prázdná';
  if (/\s/.test(t)) return 've schránce je text s mezerou nebo víc řádků, ne heslo';
  if (/^[a-z]+:\/\//i.test(t) || t.includes('YOUR-PASSWORD')) return 've schránce je adresa, ne samotné heslo';
  if (t.length < 12 || t.length > 200) return 'text ve schránce má ' + t.length + ' znaků; heslo ze Supabase jich mívá 16 a víc';
  return null;
}
// Heslo se do řetězce zapíše zakódované, jinak by ho znaky @ : / # % rozbily.
function sHeslem(adresa, heslo) {
  const m = /^(postgres(?:ql)?:\/\/[^:@\/]+):[^@\/]*@(.+)$/.exec(adresa.trim());
  if (!m) throw new Error('soubor s připojením nemá čekaný tvar');
  return m[1] + ':' + encodeURIComponent(heslo) + '@' + m[2];
}
function pripoji(adresa) {
  const u = new URL(adresa);
  const r = spawnSync(PSQL, ['-h', u.hostname, '-p', u.port || '5432', '-U', decodeURIComponent(u.username), '-d', u.pathname.slice(1), '-w', '-At', '-c', 'select 1'],
    { encoding: 'utf8', timeout: 20000, env: { ...process.env, PGPASSWORD: decodeURIComponent(u.password), PGSSLMODE: 'require', PGCONNECT_TIMEOUT: '10' } });
  if (r.error) return { ok: false, proc: 'psql nejde spustit (' + r.error.code + ')' };
  if (r.status === 0 && r.stdout.trim() === '1') return { ok: true };
  return { ok: false, proc: /password authentication failed|SASL|Wrong password/i.test(r.stderr) ? 'databáze heslo odmítla' : 'databáze neodpověděla, jak má' };
}

if (process.argv.includes('--test')) {
  const assert = require('assert');
  const stara = 'postgresql://postgres.abc:stare%40heslo@host.example:5432/postgres';
  const h = 'nove@h:e/s#l%o?123';
  const n = sHeslem(stara, h);
  assert.strictEqual(decodeURIComponent(new URL(n).password), h);
  assert.strictEqual(new URL(n).host, 'host.example:5432');
  assert.strictEqual(new URL(n).username, 'postgres.abc');
  assert.throws(() => sHeslem('neco jineho', h));
  assert.strictEqual(neniHeslo('Abcdefgh12345678'), null);
  for (const x of ['', 'a b c d e f g h i j', 'postgresql://x:y@z/p', 'kratke', 'radek1radek1\nradek2']) assert.ok(neniHeslo(x), JSON.stringify(x));
  console.log('OK    heslo_db.js: heslo se zvláštními znaky projde beze změny, adresa a uživatel zůstanou, cizí text ze schránky odmítne');
  process.exit(0);
}

const sch = spawnSync('powershell.exe', ['-NoProfile', '-Command', '[Console]::OutputEncoding=[Text.Encoding]::UTF8; Get-Clipboard -Raw'], { encoding: 'utf8', timeout: 20000 });
const heslo = String(sch.stdout || '').replace(/^\uFEFF/, '').trim();
const vada = neniHeslo(heslo);
if (vada) { console.error('Nic se nezměnilo: ' + vada + '. Zkopíruj nové heslo v Supabase a spusť to znovu.'); process.exit(1); }

const nova = sHeslem(fs.readFileSync(SOUBOR, 'utf8'), heslo);
let v;
for (let i = 0; i < 4; i++) {          // po resetu chvíli trvá, než nové heslo zná i pooler
  v = pripoji(nova);
  if (v.ok || v.proc.startsWith('psql')) break;
  if (i < 3) { console.log('Zatím ne (' + v.proc + '), za 10 s zkusím znovu…'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10000); }
}
if (!v.ok) { console.error('Nic se nezměnilo: ' + v.proc + '. Zkontroluj, že je ve schránce nové heslo a že jsi v Supabase potvrdil Reset, a spusť to znovu.'); process.exit(1); }
fs.writeFileSync(SOUBOR + '.nove', nova + '\n', { encoding: 'utf8', mode: 0o600 });
fs.renameSync(SOUBOR + '.nove', SOUBOR);
spawnSync('powershell.exe', ['-NoProfile', '-Command', 'Set-Clipboard -Value " "'], { timeout: 20000 });
console.log('Hotovo: nové heslo funguje a je uložené. Schránka je vyprázdněná.');
