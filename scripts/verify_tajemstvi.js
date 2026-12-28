// Tajný klíč nebo heslo v repu = FAIL. Repo je VEŘEJNÉ: co se jednou odešle, je venku, i když se to pak smaže (jediná oprava = nový klíč).
//
// Proč (CODE-tune 2026-12-28, owner „pokračuj v hledání dalších děr a oprav je“): historii prošla kontrola architektury jednou ručně, nový klíč
// by ale nezastavilo nic. Hledá dvojí:
//   1. tvary klíčů, které používáme (Anthropic, OpenAI, Supabase, Brevo, GitHub, Cloudflare v přiřazení, soukromý klíč, serverový JWT, DB s heslem);
//   2. přesně hodnoty z ~/.claude/runar-*.txt (klíče, hesla databází, heslo záloh) — jen na počítači, kde ty soubory jsou.
// HODNOTU NIKDY NEVYPISUJE, jen soubor, řádek a druh. Pouští ji pre-commit (--staged = přesně to, co jde do commitu) a smoke (celý strom).
// Hranice: klíč rozdělený na kusy nebo zakódovaný nepozná; binární soubory nečte.
//   node scripts/verify_tajemstvi.js [--staged]   · --test
'use strict';
const { spawnSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = process.env.RUNAR_ROOT || path.resolve(__dirname, '..');
const KLICE = process.env.RUNAR_KLICE_SLOZKA || path.join(os.homedir(), '.claude');

// Vzory pro git grep -E. Závorka uvnitř předpony je schválně: tenhle soubor tak sám sebe nenajde.
const VZORY = [
  ['klíč Anthropic', 'sk-an[t]-[a-z]+[0-9]*-[A-Za-z0-9_-]{20,}'],
  ['klíč OpenAI', 'sk-(pro[j]|svcacc[t])-[A-Za-z0-9_-]{20,}'],
  ['tajný klíč Supabase', 'sb_secre[t]_[A-Za-z0-9_-]{12,}'],
  ['přístup ke správě Supabase', 'sb[p]_[a-f0-9]{30,}'],
  ['klíč Brevo', 'xkeysi[b]-[a-f0-9]{30,}'],
  ['klíč GitHub', '(gh[pousr]_[A-Za-z0-9]{30,}|github_pa[t]_[A-Za-z0-9_]{30,})'],
  ['klíč Stripe', '(sk|rk)_liv[e]_[A-Za-z0-9]{20,}'],
  ['soukromý klíč', '-----BEGI[N] ([A-Z]+ )?PRIVATE KEY-----'],
  ['klíč v přiřazení', '(CLOUDFLARE_API_TOKE[N]|ELEVENLABS_API_KE[Y]|OPS_CRON_SECRE[T]|VAPID_PRIVATE_KE[Y])["\']? *[:=] *["\']?[A-Za-z0-9_-]{24,}'],
  ['databáze s heslem', 'postgres(ql)?://[^ :/"\']+:[^ @"\'<>{}$[]{6,}@[^ "\']*supabas[e]'],
  ['JWT', 'eyJ[A-Za-z0-9_-]{15,}\\.eyJ[A-Za-z0-9_-]{30,}\\.[A-Za-z0-9_-]{20,}'],
];

function grep(args, vstup) {
  const r = spawnSync('git', ['-C', ROOT, 'grep', '-nI', ...args], { input: vstup, encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.status !== 0 && r.status !== 1) throw new Error('git grep skončil kódem ' + r.status + ': ' + String(r.stderr).slice(0, 200));
  return r.stdout.split('\n').filter(Boolean).map((l) => { const m = /^(.+?):(\d+):([\s\S]*)$/.exec(l); return { soubor: m[1], radek: m[2], text: m[3] }; });
}
// Veřejný (anon) klíč Supabase je taky JWT a v appce být smí; tajný je ten s jinou rolí.
function jwtTajny(text) {
  return (text.match(/eyJ[\w-]{15,}\.eyJ[\w-]{30,}\.[\w-]{20,}/g) || []).some((t) => {
    try { return JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString('utf8')).role !== 'anon'; } catch (e) { return true; }
  });
}
function nase() {
  const out = [];
  let sb = []; try { sb = fs.readdirSync(KLICE).filter((f) => /^runar-.*\.txt$/.test(f)); } catch (e) {}
  for (const f of sb) {
    const s = fs.readFileSync(path.join(KLICE, f), 'utf8').trim();
    for (const h of s.split(/\s+/)) {
      if (h.length >= 12) out.push(h);
      const m = /^postgres(?:ql)?:\/\/[^:]+:(.+)@[^@]+$/.exec(h);   // samotné heslo databáze, i odkódované
      if (m) { for (const x of [m[1], (() => { try { return decodeURIComponent(m[1]); } catch (e) { return ''; } })()]) if (x.length >= 8) out.push(x); }
    }
  }
  return { soubory: sb.length, hodnoty: [...new Set(out)] };
}
function hledej(staged) {
  const nal = [];
  let kde = [], cesty = [];
  if (staged) {
    // jen soubory z tohohle commitu (celý index = 11 s); při víc než 300 souborech celý index
    const r = spawnSync('git', ['-C', ROOT, 'diff', '--cached', '--name-only', '--diff-filter=d', '-z'], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error('git diff --cached skončil kódem ' + r.status + ': ' + String(r.stderr).slice(0, 200));
    const st = r.stdout.split('\0').filter(Boolean);
    if (!st.length) return { nal, soubory: 0 };
    kde = ['--cached']; if (st.length <= 300) cesty = ['--', ...st.map((f) => ':(literal)' + f)];
  }
  for (const [druh, vzor] of VZORY) {
    for (const n of grep([...kde, '-E', '-e', vzor, ...cesty])) if (druh !== 'JWT' || jwtTajny(n.text)) nal.push([n.soubor, n.radek, druh === 'JWT' ? 'serverový JWT' : druh]);
  }
  const { soubory, hodnoty } = nase();
  if (hodnoty.length) for (const n of grep([...kde, '-F', '-f', '-', ...cesty], hodnoty.join('\n') + '\n')) nal.push([n.soubor, n.radek, 'hodnota z ~/.claude/runar-*.txt']);
  return { nal, soubory };
}

function test() {
  const { execFileSync } = require('child_process');
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'runar-tajne-')), kl = path.join(d, 'klice'), repo = path.join(d, 'repo');
  fs.mkdirSync(kl); fs.mkdirSync(repo);
  const X = 'Ab3'.repeat(12), jwt = (role) => ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9', Buffer.from(JSON.stringify({ iss: 'supabase', role, ref: 'zkouska' })).toString('base64url'), X].join('.');
  fs.writeFileSync(path.join(kl, 'runar-db-url.txt'), 'postgresql://postgres.x:' + 'Zkus%40' + 'ebniHeslo@host:5432/postgres');
  const P = { 'a.pem': '-----BEGIN ' + 'PRIVATE KEY-----', 'b.md': 'klic sk-' + 'ant-api03-' + X, 'c.env': 'X=sb_' + 'secret_' + X, 'd.js': "k='" + jwt('service_role') + "'",
    'e.txt': 'heslo je Zkus@' + 'ebniHeslo', 'f.yml': 'CLOUDFLARE_API_' + 'TOKEN: ' + X, 'g.sql': '-- postgresql://u:' + 'tajneheslo@db.x.supa' + 'base.co/postgres' };
  const OK = { 'ok.js': "a='" + jwt('anon') + "'; b='sb_publishable_" + X + "'", 'ok.yml': 'CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}', 'ok.md': 'klíč začíná sk-ant-api a sb_secret_…' };
  const g = (...a) => execFileSync('git', ['-C', repo, ...a], { stdio: 'pipe' });
  const beh = (...a) => spawnSync(process.execPath, [__filename, ...a], { encoding: 'utf8', env: Object.assign({}, process.env, { RUNAR_ROOT: repo, RUNAR_KLICE_SLOZKA: kl, GIT_INDEX_FILE: '' + path.join(repo, '.git', 'index') }) });
  const zle = [];
  try {
    g('init', '-q'); for (const [f, t] of Object.entries(OK)) fs.writeFileSync(path.join(repo, f), t + '\n'); g('add', '.');
    const c = beh(); if (c.status !== 0) zle.push('správné soubory označil: ' + c.stdout.slice(0, 200));
    for (const [f, t] of Object.entries(P)) {
      fs.writeFileSync(path.join(repo, f), t + '\n'); g('add', f); fs.writeFileSync(path.join(repo, f), 'uz smazano\n');   // tajemství je jen v indexu
      const r = beh('--staged');
      if (r.status !== 1 || r.stdout.indexOf(f + ':1') < 0) zle.push(f + ' propustil (kód ' + r.status + ')');
      if (r.stdout.indexOf(X) >= 0 || r.stdout.indexOf('ebniHeslo') >= 0) zle.push(f + ': hodnotu VYPSAL');
      g('rm', '-q', '-f', '--cached', f); fs.rmSync(path.join(repo, f), { force: true });
    }
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
  console.log(zle.length ? 'FAIL  verify_tajemstvi --test: ' + zle.join(' · ') : 'OK    verify_tajemstvi --test: ' + Object.keys(P).length + ' druhů tajemství chyceno a nevypsáno, veřejné klíče prošly');
  return zle.length ? 1 : 0;
}

if (process.argv.includes('--test')) process.exit(test());
const { nal, soubory } = hledej(process.argv.includes('--staged'));
for (const [f, r, druh] of nal) console.log('FAIL  ' + f + ':' + r + ' — ' + druh + ' ve veřejném repu. Smaž ho odtud; pokud už odešel na server, je prozrazený: vyrobit nový klíč (owner) a starý zneplatnit.');
if (nal.length) process.exit(1);
console.log('OK    žádný tajný klíč ani heslo v repu (' + VZORY.length + ' tvarů' + (soubory ? ', ' + soubory + ' souborů s našimi klíči přesně' : ', naše klíče tu nejsou, jen tvary') + ')');
