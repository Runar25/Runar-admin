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

// „pridane“ (2026-12-25): štítek návrhu se hlídá jen v řádcích, které commit PŘIDÁVÁ. Starší návrhy vznikly za tehdejších pravidel; bez tohohle
// by nové hlášení chybějící stavby zablokovalo každý další zápis do záznamu pokusů.
function kontrola(cti, existuje, hesla, staged, pridane) {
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
  // (5) 2026-12-30 (H328, H329): slova s významem runy v každé sféře jen v jednom používaném obraze; a jména řádků, které balíček
  // vynechává, musí v kartě pořád být.
  for (const h of hesla) for (const [sfera, k] of Object.entries(Z.slovaVObrazech(cti(h) || '')))
    if (k.length > 1) v.push(h + ': sféra ' + sfera + ' má slova s významem runy ve dvou používaných obrazech (' + k.join(', ') + ') — nejvýš jeden (oddíl 4.1)');
  for (const [co, x] of Object.entries(Z.VYNECHAT)) for (const [cesta, jmena] of Object.entries(x.soubory)) {
    const radky = (cti(cesta) || '').split('\n').filter((r) => r.startsWith('|'));
    if (!radky.length) continue;
    const je = new Set(radky.map((r) => r.split('|')[1].trim().replace(/\*\*/g, '')));
    for (const j of jmena) if (!je.has(j)) v.push('scripts/utils/zdroje.js: balíček „' + co + '“ vynechává řádek „' + j + '“, který v ' + cesta + ' není — oprav jméno, nebo výjimku smaž');
  }
  for (const s of staged) {
    const t = cti(s);
    if (!t) continue;
    if (/<!-- balicek:/.test(t)) for (const x of Z.over(t)) v.push(s + ': ' + x);
    // (4) 2026-12-19 (Rúnar V4, owner: „nástroj to dokonce hlásil („chybí schválené sféry“) a já to přešel!!! jak je to možné? jak to nejlépe
    // opravit?“): štítek návrhu v záznamu pokusů nebo v labu (… · V4 · proposal · package <otisk>) se přepočítá; hlásí-li balíček pro ten druh
    // a runu MISSING, zápis neprojde. Výjimka jen se značkou „package MISSING“ a důvodem v témže řádku (návrh vznikl dřív, owner ho přesto chce vidět).
    for (const r of (pridane ? pridane(s) : t).split('\n')) {
      // 2027-01-01 (H379): bez schválených sfér se text ke sféře nepíše ani na zkoušku. Výjimka „package MISSING“ i štítek bez otisku balíčku
      // tudy pustily plán pěti run, který začínal obrazy. Pořadí kroků: docs/postup-v4.md.
      const q = r.match(/(?:^|[|*\s])(single|image|mirror|lantern|thought) · ([A-Z][a-z]+)(?:, [A-Z][a-z]+)* · [^|]*?· V4 · proposal/);
      const bezSfer = q ? Z.balicek(q[1], 'V4', [q[2]], null, { cti: (x) => cti(x) }).chybi.filter((x) => /^sféry runy/.test(x)) : [];
      if (bezSfer.length) { v.push(s + ': návrh „' + q[1] + ' · ' + q[2] + '“, ale runa nemá schválené sféry — napřed sféry ownerovi (docs/postup-v4.md), výjimka není'); continue; }
      const m = r.match(/(?:^|[|*\s])([a-z][a-z ]*?) · ([A-Z][a-z]+)(?:, [A-Z][a-z]+)* · [^|]*?· (V4|v2) · (?:proposal|BLOCKED) · package ([0-9a-f]{10})/);
      if (!m || /package MISSING/.test(r)) continue;
      const b = Z.balicek(m[1].trim(), m[3], [m[2]], null, { cti: (x) => cti(x) });
      if (b.chybi.length) v.push(s + ': návrh „' + m[1].trim() + ' · ' + m[2] + '“ vznikl, ale balíček hlásí MISSING APPROVED SOURCE (' + b.chybi.join(' · ') +
        ') — napřed ať owner schválí, co chybí; výjimka jen se značkou „package MISSING“ a důvodem v řádku');
    }
  }
  return v;
}

function realne() {
  const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
  const existuje = (p) => fs.existsSync(path.join(ROOT, p));
  let hesla = [];
  try { hesla = fs.readdirSync(path.join(ROOT, 'docs/runy')).filter((f) => /\.md$/.test(f) && !/\.is\.md$/.test(f)).map((f) => 'docs/runy/' + f); } catch (e) {}
  let staged = [];
  try { staged = require('child_process').execSync('git diff --cached --name-only', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter((x) => /^docs\/runy\/.*\.zkouseno\.md$/.test(x) || /^docs\/eval\/.*\.md$/.test(x)); } catch (e) {}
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
  // 2026-12-19: štítek návrhu u runy, jejíž balíček hlásí MISSING (Isa bez hesla v sadě → chybí záznam pokusů i oddíl) → FAIL; se značkou projde
  const ZK = 'docs/runy/isa.zkouseno' + '.md';
  chk('8. štítek návrhu bez schválených sfér → FAIL', R({ 'kostra/KOSTRA.md': K.replace('| entry |', '| entry + spheres |'), [ZK]: '| 19 | mirror · Isa · M1 · v1 (new) · V4 · proposal · package eee87d29e6 — x |\n' }, [ZK]).some((x) => /nemá schválené sféry/.test(x)));
  const KS = K.replace('| entry |', '| entry + spheres |'), L19 = (konec) => '| 19 | mirror · Isa · M1 · v1 (new) · V4 · proposal' + konec + ' |\n';
  const SE = S['docs/runy/isa.md'] + '## 4. Spheres ✅ (owner 2026-12-08, H120)\n', KN = KS.replace('`kostra/runar.md`', '`kostra/neni' + '.md`');
  chk('9. sféry jsou, chybí něco jiného: se značkou „package MISSING“ a důvodem projde, bez ní ne', !R({ 'kostra/KOSTRA.md': KN, 'docs/runy/isa.md': SE, [ZK]: L19(' · package eee87d29e6 — x | package MISSING: written before') }, [ZK]).some((x) => /MISSING/.test(x))
    && R({ 'kostra/KOSTRA.md': KN, 'docs/runy/isa.md': SE, [ZK]: L19(' · package eee87d29e6 — x') }, [ZK]).some((x) => /MISSING/.test(x)));
  chk('15. bez schválených sfér výjimka „package MISSING“ nepomůže → FAIL', R({ 'kostra/KOSTRA.md': KS, [ZK]: L19(' · package eee87d29e6 — x | package MISSING, trial') }, [ZK]).some((x) => /nemá schválené sféry/.test(x)));
  chk('16. bez schválených sfér neprojde ani štítek bez otisku balíčku → FAIL', R({ 'kostra/KOSTRA.md': KS, [ZK]: L19(' — x') }, [ZK]).some((x) => /nemá schválené sféry/.test(x)));
  chk('17. se schválenými sférami štítek bez otisku projde', !R({ 'kostra/KOSTRA.md': KS, 'docs/runy/isa.md': SE, [ZK]: L19(' — x') }, [ZK]).some((x) => /sféry/.test(x)));
  { const zm = { 'kostra/KOSTRA.md': K.replace('| entry |', '| entry + spheres |'), [ZK]: '| 19 | mirror · Isa · M1 · v1 (new) · V4 · proposal · package 0000000000 — x | 2026-12-19 | 🔶 | x |\n' };
    const s = Object.assign({}, S, zm), c = (p) => (p in s ? s[p] : null);
    chk('10. starý návrh v záznamu (commit ho nepřidává) další zápis neblokuje', kontrola(c, (p) => p in s, ['docs/runy/isa.md'], [ZK], () => '| 20 | poznámka |').length === 0);
    chk('11. přidávaný návrh s balíčkem MISSING → FAIL', kontrola(c, (p) => p in s, ['docs/runy/isa.md'], [ZK], () => s[ZK]).length === 1); }
  { const H = (stav) => '## 3. Spheres\n### 3.3 Keeping\n| a | x | y | ✅ |\n| e | x | y | ✅ · waits (first wave) |\n## 4.1 Meaning words ✅ (owner 2026-12-30, H1)\nThe image words of Kenaz (light, fire) are meaning words.\n## 7. Images\n' +
      '| K1 | The fire burns. | x | S3 | w | ✅ H1 | o | u | l | ✅ 3.3a |\n| K2 | Two fires. | x | S3 | w | ✅ H1 | o | u | l | ' + stav + ' |\n';
    chk('12. slovo s významem ve dvou používaných obrazech sféry → FAIL', R({ 'docs/runy/isa.md': H('✅ 3.3a') }).some((x) => /ve dvou používaných/.test(x)));
    chk('13. druhý obraz v záloze (napětí čeká) se nepočítá', !R({ 'docs/runy/isa.md': H('✅ 3.3e') }).some((x) => /ve dvou používaných/.test(x)));
    chk('14. vynechávaný řádek, který v kartě není → FAIL', R({ 'kostra/runar.md': '| what | d |\n|---|---|\n| other | x |\n' }).some((x) => /vynechává řádek/.test(x))); }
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
  const pridane = (s) => require('child_process').execFileSync('git', ['diff', '--cached', '-U0', '--', s], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
    .split('\n').filter((r) => r.startsWith('+') && !r.startsWith('+++')).map((r) => r.slice(1).replace(/\r$/, '')).join('\n');
  const v = kontrola(x.cti, x.existuje, x.hesla, x.staged, pridane);
  if (v.length) { v.forEach((y) => console.log('FAIL  ' + y)); process.exit(1); }
  console.log('OK    balíček zdrojů: tabulka v kostra/KOSTRA.md ukazuje jen na existující zdroje, ✅ v heslech run nese ownerovo slovo' + (x.staged.length ? ', návrhy v commitu sedí s balíčkem' : ''));
}
