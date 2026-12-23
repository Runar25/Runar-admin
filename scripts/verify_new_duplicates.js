// Tvrzení, které v kánonu už jednou stojí, se právě píše podruhé. Zachytit to TEĎ.
//
// KUKY opakovaně: „drift a duplikáty jsou nejhorší" · §20: „nechci, aby informace žily na víc
// než jednom místě". Audit 2026-07-18 našel 97 rozporů nad ~12 fakty — každý začal druhou kopií.
// Yggdrasil kvůli tomu owner opravoval 5×: opraví se tři výskyty, čtvrtý přežije jako pravda.
//
// 2026-08-17 se to stalo znovu a přímo v pravidle o tom: do `memory/working-style.md` jsem vložil
// tvrzení „Claude drží memory/snapshots/ čerstvý průběžně" PODRUHÉ. Vlastní krok 2 postupu
// („grepni cílový soubor na pojem, který do něj neseš") jsem na sebe nepoužil. Tohle je ten grep.
//
// ⚠️ JEDNOTKA JE **TUČNÝ ÚSEK**, NE ŘÁDKA ANI VĚTA — a je to změřené, ne odhadnuté.
// První verze (2026-08-17) porovnávala celé řádky. Na skutečné vadě NESEDLA: doky jsou ručně
// zalamované, takže tytéž dvě tvrzení stály na řádkách, které se po pomlčce lišily. Změřeno na
// stavu, kde vada prokazatelně byla (commit dd0a245) i na dnešním kánonu:
//     jednotka          celkem   opakovaných (dnes)   chytí tu vadu?
//     tučný úsek ≥25      1905          2                 ANO
//     věta ≥60            2889          2                 ne (0 na vadném stavu)
//     8-gram ≥45         36675         93                 ano, ale v šumu
// V těchhle docích nese tučný úsek právě to tvrzení, o které jde; proto je jednotkou on.
//
// BLOKUJE každé opakování (od 2026-12-05 i starší — do té doby jen ℹ, viz konec souboru).
//
//   node scripts/verify_new_duplicates.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const MIN = 25;   // pod tím jsou to štítky („Proč:", „Pravidlo") a shoda nic neznamená

// Kánon = doky, kde má fakt bydlet právě jednou. VYNECHÁNO schválně:
//   RUNAR_DECISIONS.md — append-only log; nový záznam legitimně cituje starý
//   memory/snapshots/  — historie ke svému dni; opakování mezi dny je v pořádku
function kanon() {
  const out = [];
  for (const f of fs.readdirSync(ROOT)) {
    if (f === 'CLAUDE.md' || (f.startsWith('RUNAR_') && f.endsWith('.md') && f !== 'RUNAR_DECISIONS.md')) {
      out.push(f);
    }
  }
  // 2026-12-23: plné znění pravidel se 2026-12-20 přestěhovalo z CLAUDE.md sem; do dneška ho kontrola neviděla (útok v protipriklady.py prošel).
  if (fs.existsSync(path.join(ROOT, 'docs/pravidla.md'))) out.push('docs/pravidla.md');
  const mem = path.join(ROOT, 'memory');
  if (fs.existsSync(mem)) {
    for (const f of fs.readdirSync(mem)) if (f.endsWith('.md')) out.push('memory/' + f);
  }
  return out.sort();
}

// Základ srovnání: při pushi RUNAR_BASE = co už má server (pre-push), jinak HEAD (ruční běh před commitem). 2026-10-10: bez toho byla
// kontrola při pushi slepá — commitnutá práce = HEAD — a 3× zdvojený odstavec v BACKLOGu prošel.
const BASE = process.env.RUNAR_BASE || 'HEAD';
function git(args) {
  try {
    return execSync('git ' + args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch (e) {
    return null;   // není repo / soubor není v HEAD → chová se jako prázdný předchozí stav
  }
}

const norm = (t) => t.replace(/<!--[\s\S]*?-->/g, ' ').replace(/[*_`#>]/g, ' ')
  .replace(/\s+/g, ' ').trim().toLowerCase();

// Tučné úseky v jednom textu → mapa klíč → počet
//
// ⚠️ NE regexem `\*\*([^*]{20,})\*\*`. Ten páruje hvězdičky napřeskáčku: stojí-li před dlouhým
// úsekem krátký (**Proč:** … **dlouhé tvrzení**), spáruje se ZAVÍRACÍ dvojice prvního s OTVÍRACÍ
// druhého, sežere ji — a skutečný úsek se nikdy nezměří. Odhalily to stavy D+E rozbíjecího testu
// (samotná kontrola na nich mlčela) a znehodnotilo to i moje první měření kánonu.
// Správně: dělit na `**` a brát liché díly — pak jsou dvojice v pořadí, v jakém v textu jsou.
function tucne(text) {
  const m = new Map();
  const bezKodu = text.replace(/```[\s\S]*?```/g, ' ');
  const dily = bezKodu.split('**');
  for (let i = 1; i < dily.length; i += 2) {
    const obsah = dily[i];
    if (/\n\s*\n/.test(obsah)) continue;   // přes prázdný řádek = nepárová hvězdička, ne úsek
    const k = norm(obsah);
    if (k.length >= MIN) m.set(k, (m.get(k) || 0) + 1);
  }
  return m;
}

// RYCHLOST (2026-10-13, CODE-read; owner „proč ty commity trvají tak dlouho?“): dřív `git show BASE:soubor` zvlášť pro každý z ~90 docs
// a pamětí — 90 procesů gitu po ~80 ms = 7,6 s z celé kontroly. Teď JEDEN `git cat-file --batch` pro všechny; výsledek stejný (chybějící
// soubor = null jako dřív).
function headVse(rels) {
  const out = new Map();
  let buf;
  try {
    buf = execSync('git cat-file --batch', { cwd: ROOT, input: rels.map((r) => BASE + ':' + r).join('\n') + '\n',
                                             stdio: ['pipe', 'pipe', 'ignore'], maxBuffer: 1 << 28 });
  } catch (e) { return out; }   // není repo → prázdný předchozí stav (jako dřív)
  let i = 0;
  for (const rel of rels) {
    const nl = buf.indexOf(10, i);
    if (nl < 0) break;
    const hlava = buf.slice(i, nl).toString('utf8');
    i = nl + 1;
    const m = hlava.match(/^[0-9a-f]+ blob (\d+)$/);
    if (!m) continue;                                  // „… missing“ = soubor v BASE není
    const n = +m[1];
    out.set(rel, buf.slice(i, i + n).toString('utf8'));
    i += n + 1;                                        // obsah + koncový \n
  }
  return out;
}

const ted = new Map();     // klíč → [soubory]
const drive = new Map();   // klíč → počet v HEAD
let bezGitu = true;        // shodí se na false, jakmile se povede přečíst cokoli z HEAD
const SOUBORY = kanon();
const HEADY = headVse(SOUBORY);
for (const rel of SOUBORY) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) continue;
  for (const [k, n] of tucne(fs.readFileSync(p, 'utf8'))) {
    if (!ted.has(k)) ted.set(k, []);
    for (let i = 0; i < n; i++) ted.get(k).push(rel);
  }
  const head = HEADY.has(rel) ? HEADY.get(rel) : null;
  if (head !== null) {
    bezGitu = false;
    for (const [k, n] of tucne(head)) drive.set(k, (drive.get(k) || 0) + n);
  }
}

// Mimo git (nebo úplně nový strom) NENÍ s čím porovnat — pak by KAŽDÉ opakování vypadalo jako
// nové a kontrola by shodila smoke za cizí historii. Bez porovnání se proto jen hlásí, neblokuje.
if (bezGitu) {
  for (const [k, kde] of ted) if (kde.length > 1) drive.set(k, kde.length);
}

const nove = [], stare = [];
for (const [k, kde] of ted) {
  if (kde.length < 2) continue;
  const bylo = drive.get(k) || 0;
  const popis = kde.length + '× „' + k.slice(0, 66) + '…"\n      ' + [...new Set(kde)].join(' · ');
  if (kde.length > bylo) nove.push(popis + (bylo ? '   (v HEAD bylo ' + bylo + '×)' : ''));
  else stare.push(popis);
}

if (nove.length) {
  console.log('nové opakování tvrzení, které v kánonu UŽ stojí (§20 — jedna informace, jedno místo)');
  for (const n of nove) console.log('  • ' + n);
  console.log('  Buď to připiš k existujícímu, nebo tam nech odkaz. Druhá kopie se dřív či později rozejde.');
  if (stare.length) console.log('  (a ' + stare.length + ' starších opakování, ta smoke neshazují)');
  process.exit(1);
}
// 2026-12-05 (owner k počítání, které nikoho nezastaví: „jestli je to problém, tak se má řešit“): starší opakování do té doby jen ℹ —
// dvě visela bez následku. Teď FAIL i ona (v čisté kopii; mimo git, bez čeho porovnat, dál jen výpis — bezGitu výš).
if (stare.length && !bezGitu) {
  console.log('FAIL  ' + stare.length + ' opakování v kánonu (§20 — jedna informace, jedno místo; je-li to popisek, ne tvrzení, nedělej ho tučně):');
  for (const s of stare) console.log('  • ' + s);
  process.exit(1);
}
if (stare.length) {
  console.log('nic nového; POZOR na ' + stare.length + ' starší opakování v kánonu (mimo git — nelze porovnat)');
  for (const s of stare) console.log('  ℹ ' + s);
} else {
  console.log('žádné tvrzení v kánonu nestojí dvakrát');
}
