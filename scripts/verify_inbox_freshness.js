// docs/inbox/ se má VYSÁVAT — tenhle alarm zviditelní, když se neděje.
//
// docs/inbox/ je záměrně mimo doc-kontroly (chaos OK, NENÍ pravda). Cena té svobody:
// když ho Cowork přestane třídit, stane se z něj tichý junk drawer. Cadence (Cowork
// projde inbox na začátku doc-session) je práce; TENHLE check je pojistka — dělá
// z „inbox se nevysává" hlučný stav místo tichého.
//
// 🔴 OD 2026-12-05 BRÁNA (owner k počítání, které nikoho nezastaví: „nevím, k čemu pomůže, že to dostanu do denního hlášení. jestli je to
// problém, tak se má řešit“): do té doby jen žluté ⚠ — dva handoffy ležely 46 dní a varování se ukazovalo při každém pushi měsíc.
// Soubor po lhůtě (nebo nad počtem) zastaví push, POKUD ho nedrží otevřená položka RUNAR_BACKLOG.md („- [ ]“ / „- [~]“ s jeho
// jménem nebo složkou) — taková položka je to „vysátí“: obsah má vlastníka a úkol. Uzavře-li se položka, soubor musí z inboxu pryč.
//
// Stáří = z GITU (commit, který soubor přidal), ne z filesystem mtime — ten se při
// checkoutu resetuje. Untracked soubory git čas nemají → kryje je práh POČTU.
//
//   node scripts/verify_inbox_freshness.js
const { execSync } = require('child_process');

const R = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '';
const DIR = 'docs/inbox/';

// ── laditelné prahy ─────────────────────────────────────────────────────────
const COUNT_MAX = 6;    // víc než tolik .md (mimo README) = nevysává se
const AGE_DAYS  = 10;   // soubor ležící déle = nevysává se

const sh = (cmd) => execSync(cmd, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 26 }).trim();

// tracked + untracked *.md v inboxu, mimo README (quotepath=off: jména s diakritikou bez escapů, ať sedí s výpisem logu níž)
const tracked   = sh('git -c core.quotepath=off ls-files "' + DIR + '*.md"').split('\n').filter(Boolean);
const untracked = sh('git -c core.quotepath=off ls-files --others --exclude-standard "' + DIR + '*.md"').split('\n').filter(Boolean);
const all = [...tracked, ...untracked].filter(p => p.split('/').pop().toLowerCase() !== 'readme.md');

const nowSec = Math.floor(Date.now() / 1000);
// První commit, který soubor přidal = jeho stáří v inboxu. 2026-11-28 (CODE-tune, owner „7. ano“ k rozboru pomalého pushe): dřív
// `git log` pro každý soubor zvlášť — 60 souborů = 60 procesů gitu, 11,7 s ve smoke. Teď jeden průchod logem inboxu: u každé cesty
// nejstarší commit, ve kterém se objeví (log jde od nejnovějšího, takže platí poslední zápis) — totéž jako dřív `--reverse` po souborech.
const prvniCommit = {};
{
  let ct = null;
  for (const l of sh('git -c core.quotepath=off log --format=@%ct --name-only -- "' + DIR + '"').split('\n')) {
    if (l.startsWith('@')) ct = parseInt(l.slice(1), 10);
    else if (l.trim() && ct !== null) prvniCommit[l.trim()] = ct;
  }
}
const ageDaysOf = (rel) => {
  if (!(rel in prvniCommit)) return null;    // untracked → git čas nezná
  return Math.floor((nowSec - prvniCommit[rel]) / 86400);
};

// Otevřené položky BACKLOGu (s číslem řádku): soubor drží ta, která jmenuje jeho jméno nebo jeho složku pod docs/inbox/.
const fs = require('fs');
let otevrene = [];
try { otevrene = fs.readFileSync(R + '/RUNAR_BACKLOG.md', 'utf8').split('\n').map((l, i) => ({ l, n: i + 1 })).filter((x) => /^\s*- \[[ ~]\]/.test(x.l)); } catch (e) {}
const drzi = (f) => {
  const jm = f.split('/').pop(), slozka = f.split('/').slice(0, -1).join('/') + '/';
  return otevrene.find((x) => x.l.includes(jm) || (slozka !== DIR && x.l.includes(slozka)));
};
const warnings = [], drzene = [];
const nedrzene = all.filter((f) => { const d = drzi(f); if (d) drzene.push(f + ' → RUNAR_BACKLOG.md:' + d.n); return !d; });
if (nedrzene.length > COUNT_MAX) {
  warnings.push('inbox se nevysává: ' + nedrzene.length + ' souborů bez položky v BACKLOGu (práh ' + COUNT_MAX + ')');
}
for (const f of nedrzene) {
  const age = ageDaysOf(f);
  if (age !== null && age > AGE_DAYS) {
    warnings.push('leží dlouho: ' + f + ' (' + age + ' dní, práh ' + AGE_DAYS + ') a nedrží ho žádná otevřená položka BACKLOGu');
  }
}

if (warnings.length) {
  console.log('FAIL  inbox: ' + warnings.length + ' — vysaj (kánon / DECISIONS / archive), nebo založ otevřenou položku BACKLOGu, která soubor jmenuje:');
  for (const w of warnings) console.log('  ' + w);
  process.exit(1);
}
console.log('OK    inbox: ' + all.length + ' souborů (mimo README)' + (drzene.length ? ', z toho ' + drzene.length + ' drží položka BACKLOGu' : '') + ', nic neleží bez vlastníka.');
process.exit(0);
