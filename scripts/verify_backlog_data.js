// verify_backlog_data.js — odškrtnutá položka v RUNAR_BACKLOG.md nese datum opravy i datum kontroly.
//
// Proč (owner 2026-12-05 k přehledu BACKLOGu: „přijde mi, že backlog není aktualizovaný. Pokud někdo něco opraví i bez toho, aby se díval,
// jestli je to v backlogu, tak to tam zůstane ležet. Má se vždy zapsat třeba čas, kdy se provedla kontrola a kdy oprava.“): týž den se
// našly dvě položky opravené 2026-11-01 a měsíc vedené jako otevřené (statické čtení Dagazu, Ask pro Rune Seekera) a o den dřív dvě další.
// Odškrtnutí bez data neřekne, jestli oprava proběhla a jestli ji někdo ověřil — a čtenář BACKLOGu ji musí znovu dohledávat.
// Co hlídá: řádek, který je oproti HEAD NOVĚ odškrtnutý („- [x]“), musí obsahovat „opraveno RRRR-MM-DD“ a „ověřeno RRRR-MM-DD“
// (nebo „kontrola RRRR-MM-DD“). Staré odškrtnuté řádky se neposuzují (vznikly před pravidlem).
// Co porovnává: je-li BACKLOG ve staged (pre-commit, i dočasný index commit_vlastni), HEAD × index; jinak HEAD × pracovní strom (smoke,
// protipříklady). Cizí necommitnuté odškrtnutí v pracovním stromě commit jiného souboru nezastaví (rychle_kontroly: vada není ve staged).
// Druhá půlka téhož pravidla: nacti_cteni.js --hotovo neuzavře hlášení, dokud v BACKLOGu visí otevřená položka s jeho id.
//   node scripts/verify_backlog_data.js          kontrola
//   node scripts/verify_backlog_data.js --test   samotest na ukázkách
const cp = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.resolve(__dirname, '..')).replace(/\\/g, '/');
const F = 'RUNAR_BACKLOG.md';
const DATUM = '\\d{4}-\\d{2}-\\d{2}';
const OPRAVENO = new RegExp('opraveno ' + DATUM), OVERENO = new RegExp('(ověřeno|kontrola) ' + DATUM);
const odskrtnute = (t) => t.split('\n').map((l, i) => ({ l: l.replace(/\r$/, ''), n: i + 1 })).filter((x) => /^\s*- \[x\]/i.test(x.l));

function posud(stary, novy) {
  const bylo = new Set(odskrtnute(stary).map((x) => x.l));
  return odskrtnute(novy).filter((x) => !bylo.has(x.l) && !(OPRAVENO.test(x.l) && OVERENO.test(x.l)));
}

if (process.argv.includes('--test')) {
  const pred = '- [ ] **A** něco\n- [x] ✅ *(staré bez data)* **B**\n- [ ] **C**\n';
  const P = [
    ['nově odškrtnutá bez dat', pred.replace('- [ ] **A**', '- [x] ✅ **A**'), 1],
    ['jen datum opravy', pred.replace('- [ ] **A**', '- [x] ✅ *(opraveno 2026-12-05 abc123)* **A**'), 1],
    ['oprava i ověření', pred.replace('- [ ] **A**', '- [x] ✅ *(opraveno 2026-12-05 abc · ověřeno 2026-12-05 v DB)* **A**'), 0],
    ['oprava i kontrola', pred.replace('- [ ] **C**', '- [x] *(opraveno 2026-11-01 · kontrola 2026-12-05)* **C**'), 0],
    ['staré odškrtnuté beze změny', pred, 0],
    ['nová položka rovnou odškrtnutá bez dat', pred + '- [x] **D** hotovo\n', 1],
  ];
  let spatne = 0;
  for (const [jm, novy, ceka] of P) { const n = posud(pred, novy).length; if (n !== ceka) { spatne++; console.log('FAIL  samotest: ' + jm + ' → ' + n + ', čekáno ' + ceka); } }
  console.log(spatne ? 'FAIL  samotest verify_backlog_data: ' + spatne + ' případů nesedí' : 'OK    samotest verify_backlog_data: ' + P.length + ' případů sedí');
  process.exit(spatne ? 1 : 0);
}

const git = (a) => cp.execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
let stary;
try { stary = git(['show', 'HEAD:' + F]); } catch (e) { console.log('OK    ' + F + ': HEAD ho nemá — není s čím porovnat'); process.exit(0); }
let staged = false;
try { cp.execFileSync('git', ['diff', '--cached', '--quiet', '--', F], { cwd: ROOT }); } catch (e) { staged = true; }
const novy = staged ? git(['show', ':' + F]) : fs.readFileSync(ROOT + '/' + F, 'utf8');
const vady = posud(stary, novy);
if (vady.length) {
  console.log('FAIL  ' + F + ': ' + vady.length + ' nově odškrtnut' + (vady.length === 1 ? 'á položka' : 'é položky') + ' bez data opravy a kontroly'
    + ' (owner 2026-12-05: „vždy zapsat čas, kdy se provedla kontrola a kdy oprava“) — doplň „opraveno RRRR-MM-DD <commit> · ověřeno RRRR-MM-DD <jak>“:');
  vady.forEach((x) => console.log('  ' + F + ':' + x.n + '  ' + x.l.slice(0, 110)));
  process.exit(1);
}
console.log('OK    ' + F + ': nově odškrtnuté položky nesou datum opravy i kontroly (' + (staged ? 'staged' : 'pracovní strom') + ' × HEAD)');
