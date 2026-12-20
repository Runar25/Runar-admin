// Ukládání dokumentů drží stroj, ne paměť session (owner 2026-11-28: „Vy si nic nepamatujete, takže pak to zase děláte, jak vás to napadne.“).
//
// Pravidlo (memory/working-style.md „Kde ukládat soubory“, docs/zdroje/README.md): doslovný vstup zvenku (GPT, Gemini, Cowork, owner)
// → docs/zdroje/ nebo konzultace/ labu, s hlavičkou; soukromé → soukrome/ (gitignore, repo je veřejné); náhled → docs/nahledy/; lab → README
// s otázkou a výsledkem. Hledá v tom všem scripts/utils/uz_vime.js. Tahle kontrola hlídá, co se dá poznat ze souborů:
//   (A) soubor v docs/zdroje/ s datem v názvu od 2026-11-28 má hlavičku Zdroj: · Datum: · Využito: (v prvních 8 řádcích);
//   (B) lab v docs/eval/ s datem v názvu od 2026-11-29 má README.md s řádkem „Otázka“ a „Výsledek“ nebo „Stav“
//       (starší laby README dostaly 2026-11-28 vygenerované z gitu);
//   (C) soukrome/ a „Claude outputs/“ jsou v .gitignore — bez toho by se soukromý podklad dostal do veřejného repa;
//   (D) docs/inbox/ nemá nové soubory s datem od 2026-11-29 — vstup má vlastní místo (inbox je jen pro podklady Dverg Tarotu, rune-cards).
// Starší soubory jsou mimo (vznikly před pravidlem; zpětně se nevymáhá — stejně jako ⑮).
//   (E) od 2026-12-16 (přestavba na kostru, plán docs/eval/2026-12-15-kostra-runara oddíl 3; owner „code read teď vytvořil spready mimo kostru
//       jakoby nic … každá session bude vždy vědět, kam zapisovat“): NOVÝ .md smí vzniknout jen na povoleném místě — karta v kostra/ (a je
//       jmenovaná v rozcestníku kostra/KOSTRA.md), heslo runy docs/runy/, lab docs/eval/<datum-jméno>/, postup docs/postup-*.md, archiv,
//       zdroje, audit, monitor, náhledy, pokusy docs/kostra/, paměť, kód. Nový kořenový RUNAR_*.md nebo jiný dokument mimo seznam = FAIL:
//       nové téma je karta v kostře nebo řádek „On the table“, ne další dokument vedle.
//   node scripts/verify_ulozeni.js        · --test = kontrola sama sebe na dočasné složce
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const R0 = (process.env.RUNAR_ROOT || path.resolve(__dirname, '..')).replace(/\\/g, '/');

function over(R) {
  const vady = [];
  const ls = (d) => { try { return fs.readdirSync(path.join(R, d), { withFileTypes: true }); } catch (_) { return []; } };
  const datum = (jm) => (/^(\d{4}-\d{2}-\d{2})/.exec(jm) || [])[1] || '';
  for (const x of ls('docs/zdroje')) {
    if (!x.isFile() || !/\.(md|txt)$/.test(x.name) || datum(x.name) < '2026-11-28') continue;
    const hl = fs.readFileSync(path.join(R, 'docs/zdroje', x.name), 'utf8').split(/\r?\n/).slice(0, 8).join('\n');
    const chybi = ['Zdroj:', 'Datum:', 'Využito:'].filter((k) => hl.indexOf(k) < 0);
    if (chybi.length) vady.push('docs/zdroje/' + x.name + ': chybí hlavička ' + chybi.join(' ') + ' (vzor docs/zdroje/README.md)');
  }
  for (const x of ls('docs/eval')) {
    if (!x.isDirectory() || datum(x.name) < '2026-11-29') continue;
    if (!fs.readdirSync(path.join(R, 'docs/eval', x.name)).length) continue;   // prázdná složka není lab (git ji neuloží; zůstane po útoku ㊵)
    const rm = path.join(R, 'docs/eval', x.name, 'README.md');
    if (!fs.existsSync(rm)) { vady.push('docs/eval/' + x.name + ': lab bez README.md (Otázka, Výsledek/Stav)'); continue; }
    const t = fs.readFileSync(rm, 'utf8');
    if (!/Otázka/.test(t) || !/Výsledek|Stav/.test(t)) vady.push('docs/eval/' + x.name + '/README.md: chybí řádek „Otázka“ nebo „Výsledek“/„Stav“');
  }
  let gi = ''; try { gi = fs.readFileSync(path.join(R, '.gitignore'), 'utf8'); } catch (_) {}
  for (const d of ['soukrome/', 'Claude outputs/']) if (!gi.split(/\r?\n/).some((l) => l.trim() === d)) vady.push('.gitignore: chybí „' + d + '“ — soukromý podklad by šel do veřejného repa');
  for (const x of ls('docs/inbox')) if (datum(x.name) >= '2026-11-29') vady.push('docs/inbox/' + x.name + ': nový vstup do inboxu — patří do docs/zdroje/, konzultace labu, soukrome/ nebo docs/nahledy/');
  return vady.concat(misto(R, noveMd(R)));
}

// (E) povolená místa pro NOVÝ .md (od 2026-12-16)
const POVOLENO = [/^kostra\/[^/]+\.md$/, /^docs\/runy\/[^/]+\.md$/, /^docs\/eval\/\d{4}-\d{2}-\d{2}-[^/]+\//, /^docs\/postup-[^/]+\.md$/,
  /^docs\/(archive|zdroje|audit|monitor|nahledy|kostra|strom|udrzba|findings|vegvisir|inbox|stav)\//, /^memory\//, /^(v2|web|supabase|sql|scripts|hooks|dverg-tarot|tree-lab[^/]*)\//,
  /(^|\/)README\.md$/,
  // 2026-12-20 (CODE-tune, DECISIONS 2026-12-20 (8)): plné znění pravidel §N — CLAUDE.md nese jen jednu větu na pravidlo; česky, není obsah (§31)
  /^docs\/pravidla\.md$/];
// docs/stav/<lane>.md = soubor stavu lane (CODE-read 2026-12-20, DECISIONS 2026-12-20 (5)); tvar hlídá verify_lane.py
function misto(R, nove) {
  const vady = [];
  let rozc = ''; try { rozc = fs.readFileSync(path.join(R, 'kostra/KOSTRA.md'), 'utf8'); } catch (_) {}
  for (const f of nove) {
    // 2026-12-16 (owner H169): islandské dvojče <x>.is.md existujícího EN dokumentu <x>.md není nové téma  // doc-links:ok 2026-12-16 záměrně: popis vzoru jmen, ne soubor
    if (/\.is\.md$/.test(f) && fs.existsSync(path.join(R, f.replace(/\.is\.md$/, '.md')))) continue;
    if (!POVOLENO.some((re) => re.test(f))) { vady.push(f + ': nový dokument mimo povolená místa — nové téma = karta v kostra/ (řádek v kostra/KOSTRA.md) nebo řádek „On the table“, práce = lab docs/eval/<datum-jméno>/'); continue; }
    if (/^kostra\/[^/]+\.md$/.test(f) && !/\.is\.md$/.test(f) && f !== 'kostra/KOSTRA.md' && rozc.indexOf(f) < 0) vady.push(f + ': karta, kterou rozcestník kostra/KOSTRA.md nejmenuje — přidej řádek do „Topics“');
  }
  return vady;
}
// Nové .md: přidané od 2026-12-16 (git) + přidané a dosud necommitnuté (index). Bez gitu (dočasná kopie testu) nic.
function noveMd(R) {
  const cp = require('child_process');
  const g = (a) => { try { return cp.execSync('git ' + a, { cwd: R, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }); } catch (_) { return ''; } };
  const s = new Set();
  g('log --diff-filter=A --since=2026-12-16T00:00 --name-only --format=').split('\n').concat(g('diff --cached --name-only --diff-filter=A').split('\n'))
    .map((x) => x.trim()).filter((x) => /\.md$/.test(x) && fs.existsSync(path.join(R, x))).forEach((x) => s.add(x));
  // necommitnuté a nepřidané: jen starší než 2 h (mladší = rozdělaná práce, stejná zvyklost jako kontroly souborů mimo git, smoke ㊵)
  const hranice = Date.now() - 2 * 3600 * 1000;
  g('ls-files --others --exclude-standard').split('\n').map((x) => x.trim())
    .filter((x) => /\.md$/.test(x) && fs.existsSync(path.join(R, x)) && fs.statSync(path.join(R, x)).mtimeMs < hranice).forEach((x) => s.add(x));
  return [...s];
}

function samotest() {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'ulozeni-')), mk = (rel, s) => { fs.mkdirSync(path.dirname(path.join(t, rel)), { recursive: true }); fs.writeFileSync(path.join(t, rel), s); };
  const ok = [], chk = (jm, v) => ok.push([jm, !!v]);
  mk('.gitignore', 'soukrome/\nClaude outputs/\n');
  mk('docs/zdroje/2026-11-30-gemini-x.md', '# x\nZdroj: Gemini\nDatum: 2026-11-30\nVyužito: zatím nic\n');
  mk('docs/zdroje/2026-09-25-gpt-stary.txt', 'bez hlavičky, starší');
  mk('docs/eval/2026-12-01-lab/README.md', '# lab\nOtázka: x\nStav: běží\n');
  mk('docs/eval/2026-08-01-stary/a.js', '');
  chk('1. správný stav projde (starší bez hlavičky i bez README se nevymáhá)', over(t).length === 0);
  mk('docs/zdroje/2026-11-30-gpt-bez.md', '# bez hlavičky\n');
  chk('2. nový zdroj bez hlavičky spadne', over(t).some((v) => /gpt-bez/.test(v)));
  fs.rmSync(path.join(t, 'docs/zdroje/2026-11-30-gpt-bez.md'));
  mk('docs/eval/2026-12-02-novy/a.js', '');
  chk('3. nový lab bez README spadne', over(t).some((v) => /2026-12-02-novy: lab bez README/.test(v)));
  mk('docs/eval/2026-12-02-novy/README.md', '# jen nadpis\n');
  chk('4. README bez Otázky spadne', over(t).some((v) => /chybí řádek/.test(v)));
  fs.mkdirSync(path.join(t, 'docs/eval/2026-12-04-prazdny'), { recursive: true });
  chk('4b. prázdná složka labu se nepočítá', !over(t).some((v) => /2026-12-04-prazdny/.test(v)));
  fs.rmSync(path.join(t, 'docs/eval/2026-12-02-novy'), { recursive: true });
  mk('.gitignore', 'soukrome/\n');
  chk('5. „Claude outputs/“ mimo .gitignore spadne', over(t).some((v) => /Claude outputs/.test(v)));
  mk('.gitignore', 'soukrome/\nClaude outputs/\n');
  mk('docs/inbox/2026-12-03-novy.md', 'x');
  chk('6. nový soubor v inboxu spadne', over(t).some((v) => /docs\/inbox\/2026-12-03/.test(v)));
  mk('kostra/KOSTRA.md', '| x | `kostra/runar.md` |');
  chk('7. nový kořenový RUNAR_*.md spadne', misto(t, ['RUNAR_NOVY.md']).length === 1);
  chk('8. karta jmenovaná v rozcestníku, heslo runy, lab, postup a archiv projdou', misto(t, ['kostra/runar.md', 'kostra/runar.is.md', 'docs/runy/isa.md', 'docs/eval/2026-12-16-x/a.md', 'docs/postup-y.md', 'docs/archive/z.md']).length === 0);
  chk('9. karta, kterou rozcestník nejmenuje, spadne', misto(t, ['kostra/nova.md']).length === 1);
  chk('10. dokument v nové složce docs/ spadne', misto(t, ['docs/spready/plan.md']).length === 1);
  mk('RUNAR_X.md', '# x');
  chk('11. IS dvojče existujícího kořenového docu projde, osamělé IS spadne', misto(t, ['RUNAR_X.is.md']).length === 0 && misto(t, ['RUNAR_Y.is.md']).length === 1);
  fs.rmSync(t, { recursive: true, force: true });
  for (const [jm, v] of ok) console.log((v ? 'OK    ' : 'FAIL  ') + jm);
  return ok.every(([, v]) => v) ? 0 : 1;
}

if (process.argv.includes('--test')) process.exit(samotest());
const vady = over(R0);
for (const v of vady) console.log('FAIL  ' + v);
if (vady.length) { console.log('FAIL  ukládání dokumentů: ' + vady.length + ' vad (kam co patří: memory/working-style.md „Kde ukládat soubory“)'); process.exit(1); }
console.log('OK    ukládání dokumentů: zdroje s hlavičkou, laby s README, soukromé mimo git, inbox bez nových vstupů, nové dokumenty jen na povolených místech');
