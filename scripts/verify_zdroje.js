// verify_zdroje.js — balíček zdrojů drží (owner 2026-12-16, H172, H175, H178, H179; nástroj scripts/utils/zdroje.js).
//
// Proč: balíček je jediné místo, odkud pisatel smí brát. Kdyby tabulka „## Sources by kind of work“ v kostra/KOSTRA.md ukazovala na soubor,
// který neexistuje, nebo kdyby si session v hesle runy sama označila oddíl ✅ bez ownerova slova, balíček by tiše nesl špatné — a pisatel by
// mu věřil. Proto při každém commitu (rychle_kontroly.py) a ve smoke:
//   (1) tabulka existuje, každý druh má zdroje a každý zdroj existuje (odložený druh zdroje nemá);
//   (2) v hesle runy docs/runy/<runa>.md nese oddíl ✅ jen s odkazem na ownera (H…, D …, „owner 2026-…“) — jinak ho balíček bere jako návrh
//       a commit zastaví, ať se to napraví hned, ne až při psaní;
//   (3) návrh se hlavičkou balíčku (<!-- balicek: … -->), který se právě commituje (staged), sedí s balíčkem teď (otisk) a má vyplněný účel.
//       Starší návrhy se nehlídají: zdroj se mezitím změnit smí, hlídá se jen chvíle, kdy návrh vzniká.
// Hranice: kontrola nevidí, z čeho pisatel opravdu četl — jen co balíček nesl a co hlavička tvrdí (měření 2026-12-16: když se ptáš, odpovídají
// poctivě). Návrh BEZ hlavičky nepozná; to hlídají hook podagenta (pravidla_pri_dotyku.py) a kontrola zprávy ownerovi („Podle:“).
//   node scripts/verify_zdroje.js          kontrola
//   node scripts/verify_zdroje.js --test   útoky (musí padnout) + samotest zdroje.js
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const Z = require('./utils/zdroje.js');
const ODKAZ_OWNERA = /\bH\d{1,3}\b|\bD 20\d\d-\d\d-\d\d|owner,? 20\d\d-\d\d-\d\d/;

function kontrola(cti, existuje, hesla, staged) {
  const v = [];
  const kostra = cti('kostra/KOSTRA.md');
  const tab = kostra && Z.tabulka(kostra);
  if (!tab || !tab.length) return ['kostra/KOSTRA.md: chybí tabulka „## Sources by kind of work“ — balíček zdrojů nemá odkud brát'];
  for (const r of tab) {
    if (r.odlozeno) continue;
    if (!r.zdroje.length) v.push('kostra/KOSTRA.md: druh „' + r.druh + ' ' + r.verze + '“ nemá žádný zdroj');
    for (const z of r.zdroje) if (!existuje(z)) v.push('kostra/KOSTRA.md: druh „' + r.druh + ' ' + r.verze + '“ ukazuje na ' + z + ', který neexistuje');
    if (!/^(entry|collection|—)/.test(r.vyznam)) v.push('kostra/KOSTRA.md: druh „' + r.druh + ' ' + r.verze + '“ má neznámý význam runy „' + r.vyznam + '“ (entry · entry + spheres · collection)');
  }
  for (const h of hesla) {
    const t = cti(h) || '';
    for (const m of t.matchAll(/^## (.*✅.*)$/gm)) if (!ODKAZ_OWNERA.test(m[1])) v.push(h + ': oddíl „' + m[1].slice(0, 60) + '“ má ✅ bez odkazu na ownera (H…, D …, owner datum) — schválené je jen to, co owner řekl');
  }
  for (const s of staged) {
    const t = cti(s);
    if (!t || !/<!-- balicek:/.test(t)) continue;
    for (const x of Z.over(t)) v.push(s + ': ' + x);
  }
  return v;
}

function realne() {
  const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
  const existuje = (p) => fs.existsSync(path.join(ROOT, p));
  let hesla = [];
  try { hesla = fs.readdirSync(path.join(ROOT, 'docs/runy')).filter((f) => /\.md$/.test(f) && !/\.is\.md$/.test(f)).map((f) => 'docs/runy/' + f); } catch (e) {}
  let staged = [];
  try { staged = require('child_process').execSync('git diff --cached --name-only', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter((x) => /^docs\/eval\/.*\.md$/.test(x)); } catch (e) {}
  return { cti, existuje, hesla, staged };
}

function test() {
  const ok = [], chk = (jm, v) => ok.push([jm, !!v]);
  const K = '## Sources by kind of work\n| kind | version | sources | rune meaning |\n|---|---|---|---|\n| mirror | V4 | `kostra/runar.md` | entry |\n| rune of the day | V4 | postponed | — |\n## On the table\n';
  const S = { 'kostra/KOSTRA.md': K, 'kostra/runar.md': 'x', 'docs/runy/isa.md': '## 2. Meaning ✅ (owner 2026-12-16, H174)\n## 3. Words 🔶\n' };
  const R = (zm, staged) => { const s = Object.assign({}, S, zm || {}); return kontrola((p) => (p in s ? s[p] : null), (p) => p in s, ['docs/runy/isa.md'], staged || []); };
  const NV = 'docs/eval/x/n' + '.md';   // vymyšlený návrh (skládá se, ať ho kontrola odkazů nebere jako dokument)
  chk('1. správný stav projde', R().length === 0);
  chk('2. tabulka zdrojů chybí → FAIL', R({ 'kostra/KOSTRA.md': '# nic\n' }).length === 1);
  chk('3. zdroj, který neexistuje → FAIL', R({ 'kostra/KOSTRA.md': K.replace('`kostra/runar.md`', '`kostra/neni.md`') }).some((x) => /neexistuje/.test(x)));
  chk('4. ✅ v hesle bez odkazu na ownera → FAIL', R({ 'docs/runy/isa.md': S['docs/runy/isa.md'] + '## 8. Defs ✅ (approved)\n' }).some((x) => /bez odkazu na ownera/.test(x)));
  chk('5. neznámý význam runy → FAIL', R({ 'kostra/KOSTRA.md': K.replace('| entry |', '| whatever |') }).some((x) => /neznámý význam/.test(x)));
  chk('6. staged návrh bez účelu (hlavička s <fill in:) → FAIL', R({ [NV]: '<!-- balicek: kind=mirror version=V4 runes= fingerprint=0000000000 -->\nPurpose: <fill in: x>\n' }, [NV]).length >= 1);
  chk('7. nestaged návrh se nehlídá', R({ [NV]: '<!-- balicek: kind=mirror version=V4 runes= fingerprint=0000000000 -->\n' }, []).length === 0);
  for (const [jm, v] of ok) console.log((v ? 'OK    ' : 'FAIL  ') + jm);
  const r = require('child_process').spawnSync('node', [path.join(__dirname, 'utils', 'zdroje.js'), '--test'], { encoding: 'utf8' });
  const zt = (r.stdout || '').trim().split('\n').pop();
  console.log(zt);
  const spatne = ok.filter((x) => !x[1]).length + (r.status ? 1 : 0);
  console.log(spatne ? 'FAIL  verify_zdroje --test: ' + spatne + ' nesedí' : 'OK    verify_zdroje --test: ' + ok.length + ' útoků + samotest zdroje.js');
  process.exit(spatne ? 1 : 0);
}

if (process.argv[2] === '--test') test();
else {
  const x = realne();
  const v = kontrola(x.cti, x.existuje, x.hesla, x.staged);
  if (v.length) { v.forEach((y) => console.log('FAIL  ' + y)); process.exit(1); }
  console.log('OK    balíček zdrojů: tabulka v kostra/KOSTRA.md ukazuje jen na existující zdroje, ✅ v heslech run nese ownerovo slovo' + (x.staged.length ? ', návrhy v commitu sedí s balíčkem' : ''));
}
