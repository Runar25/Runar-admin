// docs/inbox/ se má VYSÁVAT — tenhle alarm zviditelní, když se neděje.
//
// docs/inbox/ je záměrně mimo doc-kontroly (chaos OK, NENÍ pravda). Cena té svobody:
// když ho Cowork přestane třídit, stane se z něj tichý junk drawer. Cadence (Cowork
// projde inbox na začátku doc-session) je práce; TENHLE check je pojistka — dělá
// z „inbox se nevysává" hlučný stav místo tichého.
//
// ⚠️ ŽLUTÝ, NE ČERVENÝ: nikdy nefailuje (exit 0), jen tiskne varování. Plný inbox
// nesmí blokovat nesouvisející push — je to nudge, ne brána. (Vzor: ⑰ tiskne ℹ a
// prochází zeleně.) Sourozenec baseline+přírůstek u escape-značek.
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

const warnings = [];
if (all.length > COUNT_MAX) {
  warnings.push('inbox se nevysává: ' + all.length + ' souborů (práh ' + COUNT_MAX + ')');
}
for (const f of all) {
  const age = ageDaysOf(f);
  if (age !== null && age > AGE_DAYS) {
    warnings.push('leží dlouho: ' + f + ' (' + age + ' dní, práh ' + AGE_DAYS + ')');
  }
}

if (warnings.length) {
  for (const w of warnings) console.log('\u26a0  ' + w);       // ⚠ — viditelné, ale ne fatální
  console.log('\u2139  inbox NENÍ pravda a je mimo kontroly — čím déle leží, tím spíš se ztratí. Vysaj ho (kánon/DECISIONS/archive/backlog).');
} else {
  console.log('OK    inbox: ' + all.length + ' souborů (mimo README), čerstvé.');
}
process.exit(0);   // ⚠️ VŽDY 0 — informační, nikdy neblokuje push
