// ㉝ DÉLKA ŽIVÝCH DOCŮ
//
// PROC: pravidlo „doc ~200 radku, 250 uz je moc" existuje od 2026-07-05. K 2026-08-21 melo
// DEVET zivych docu pres limit, jeden osminasobek (RUNAR_EVAL_LOG 1729 radek) — a nikdo nic
// nerekl, protoze delku NIC NEPOCITALO. Psalo se do nich dal, jako by se nechumelilo.
// Pravidlo bez zavory je preani.
//
// ⚠️ VYJIMKA S DATEM SAMA VYPRSI. Trvala vyjimka musi mit duvod, ktery plati porad (append-only
// log). Dluh je jina vec: dostane datum a po 30 dnech kontrola ZCERVENA. Bez toho by se z
// vyjimek stala tapeta — presne to, co u escape znacek uz jednou nastalo (35 holych znacek
// umlcelo cervenou a nikdo nepoznal, ktera je legitimni).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const LIMIT = 250;          // doc-owner pravidlo: ~200, 250 jeste OK
const DLUH_DNI = 30;        // dluh starsi nez tohle uz neni dluh, ale stav
const VAROVAT_DNI = 12;     // 2026-12-31: tolik dní předem varuje (týdenní úklid ho stihne vidět); do té doby vypršení čtyřikrát zastavilo push všem bez ohlášení

// CLAUDE.md (2026-10-21, owner „11. ano 12. ano“, DECISIONS 2026-10-21 (4)): z limitu řádků je vyňatý, a proto rostl bez zábrany
// (12,8 KB 2026-07-01 → 59 KB 2026-10-21, zkráceno na 27 KB). Drží ho strop v bajtech a zákaz historie — „do X tu stálo“, „Doloženo“,
// citace ownera s datem. Ty pravidlo nevynucují, jen ho ředí; patří do RUNAR_DECISIONS.md nebo docs/pravidla-duvody.md (§28).
// Řádky začínají „FAIL  CLAUDE.md“, aby commit s vadou zastavil už pre-commit (scripts/utils/rychle_kontroly.py), ne až pre-push.
// 2026-11-26 (CODE-read, owner 2026-11-25 „20. ano“): CLAUDE.md nejvýš 200 řádků (wc -l) — oficiální doporučení Claude Code, delší soubor
// snižuje dodržování. Do té doby byl z limitu řádků vyňatý (výjimka ve VYJIMKY smazána); zkrácení přesunulo tabulku souborů a popis
// systémů do docs/projekt-mapa.md. Strop v bajtech zůstává: chytí obejití řádkového stropu dlouhými řádky.
const CLAUDE_STROP_RADKY = 200;
const CLAUDE_STROP_B = 32000;
const CLAUDE_HISTORIE = [
  [/\bdo 20\d\d-\d\d-\d\d\b[^\n]{0,60}?\bst(á|a)l/i, '„do <datum> tu stálo“'],
  [/Doloženo/i, '„Doloženo“'],
  [/\bKUKY 20\d\d-\d\d-\d\d/, 'citace ownera s datem („KUKY <datum>“)'],
];
function kontrolaClaude() {
  const f = path.join(ROOT, 'CLAUDE.md');
  if (!fs.existsSync(f)) return [];
  // Bajty bez \r (2026-12-28): git dá do čisté kopie konce řádků CRLF, ve stromě je LF — tentýž commit tu prošel a pre-push ho zastavil všem.
  const cti = (x) => Buffer.from(fs.readFileSync(x, 'utf8').replace(/\r/g, ''));
  const buf = cti(f), vady = [];
  const radku = (buf.toString('utf8').match(/\n/g) || []).length;   // jako wc -l
  if (radku > CLAUDE_STROP_RADKY)
    vady.push('FAIL  CLAUDE.md má ' + radku + ' řádků, strop ' + CLAUDE_STROP_RADKY + ' — zkrať: detail k vlastníkovi (docs/projekt-mapa.md, pravidla-duvody.md, paměť), tady pravidlo + odkaz');
  if (buf.length > CLAUDE_STROP_B)
    vady.push('FAIL  CLAUDE.md má ' + buf.length + ' B, strop ' + CLAUDE_STROP_B + ' B — zkrať: důvody a historii do docs/pravidla-duvody.md, stav do docs/projekt-mapa.md');
  // Rozpočet VŽDY NAČTENÉHO textu (2026-12-20, owner „pust se do toho“ k T-2; DECISIONS 2026-12-20 (8)): CLAUDE.md + jeho importy (@cesta)
  // + memory/MEMORY.md se načtou každé session a po každém compactu. 2026-12-20 bylo 57 kB (pravidla se v tom ředila — definice od Gemini
  // zapadla, kniha selhání 2026-12-20-004821); po přesunu plného znění do docs/pravidla.md 41,6 kB. Strop jen klesá: zmenšíš-li, sniž ho.
  const VZDY_STROP_B = 42200;   // 2027-01-02 z 43 000: karta Rúnara odkazuje na pravidla textů, čtyři paměti pryč
  const importy = (buf.toString('utf8').match(/(?:^|\s)@([\w./-]+\.md)\b/g) || []).map((m) => m.trim().slice(1));
  let vzdy = buf.length, rozpis = ['CLAUDE.md ' + buf.length];
  for (const p of importy.concat(['memory/MEMORY.md'])) {
    const fp = path.join(ROOT, p);
    if (!fs.existsSync(fp)) { vady.push('FAIL  CLAUDE.md importuje ' + p + ', který neexistuje'); continue; }
    const n = cti(fp).length; vzdy += n; rozpis.push(p + ' ' + n);
  }
  if (vzdy > VZDY_STROP_B)
    // řádek pro každý soubor součtu: pre-commit zastaví jen vadu na commitovaném souboru a strop 2026-12-28 přetáhl MEMORY.md, ne CLAUDE.md
    for (const c of ['CLAUDE.md', ...importy, 'memory/MEMORY.md'])
      vady.push('FAIL  ' + c + ': vždy načtený text má ' + vzdy + ' B, strop ' + VZDY_STROP_B + ' B (' + rozpis.join(' · ') + ') — plné znění do docs/pravidla.md, '
              + 'pravidlo k souboru do scripts/utils/pravidla_mapa.json, paměť se spouští místo řádku v indexu');
  buf.toString('utf8').split('\n').forEach((l, i) => {
    for (const [re, co] of CLAUDE_HISTORIE)
      if (re.test(l)) { vady.push('FAIL  CLAUDE.md:' + (i + 1) + ' historie v CLAUDE.md (' + co + ') — patří do RUNAR_DECISIONS.md / docs/pravidla-duvody.md (§28)'); break; }
  });
  return vady;
}

// 2026-09-20: petici dluhum z 2026-08-21 vyprselo 30 dni a cerveny smoke zablokoval push
// VSEM lanam. Obnoveno s dnesnim datem (duvody nezmenene a dal plati — zadny z docu nejde
// zkratit jednostranne: DESIGN/PRICING ceka na ownera, EVAL_LOG na CODE-read, BACKLOG na
// uzavirani polozek). Ownerovi ohlaseno v konverzaci CODE-tune 2026-09-20.
const VYJIMKY = {
  // RUNAR_DECISIONS.md: výjimka „trvalá“ zrušena 2026-12-16 (owner „decision přece nemůže mít 15 000!!“) — soubor drží 7 dní,
  // starší záznamy přesouvá scripts/utils/rozhodnuti.py --archivuj do docs/archive/RUNAR_DECISIONS-RRRR-MM.md; přeteče-li strop, pusť ho.  // doc-links:ok 2026-12-16 záměrně: vzor jména archivu, ne soubor
  'RUNAR_DESIGN.md': { typ: 'trvala', duvod: 'Od 2026-12-16 (owner H169) PŮVOD a doklady, ne živý doc: co platí, drží karty kostry (kostra/runar.md, kostra/cteni-v2.md, kostra/slova-pro-model.md) a nové pravidlo se píše do karty, ne sem (hlavička docu). Neroste, jen se z něj čte původ — jako RUNAR_POPISY_RUN.md. Do 2026-12-19 dluh (970 řádků); dělit by znamenalo rozbít odkazy karet na jeho oddíly.' },
  'RUNAR_BACKLOG.md': { typ: 'dluh', datum: '2026-12-31', duvod: 'Roste s otevřenými úkoly. Zkrátí se uzavíráním položek, ne rozdělením. Obnoveno 2026-12-31 se zkrácením (backlog_uklid.py, 1274 → 1083; 2026-12-19 1296 → 1185) — další obnova jen se zkrácením.' },
  'RUNAR_PRICING.md': { typ: 'dluh', datum: '2026-12-31', duvod: 'Business model. Fyzické produkty odešly 2026-11-19 a obchody s PWA × nativní appkou 2026-12-19 do RUNAR_PRODUKTY.md, měření modelů z 2026-08-17 do archivu 2026-12-31 (575 → 458 → 431 → 402). Obnoveno 2026-12-31 se zkrácením — další obnova jen se zkrácením.' },
  'RUNAR_EVAL_LOG.md': { typ: 'dluh', datum: '2026-12-31', duvod: 'Měření se odsouvají do archivu po obdobích: 08-06→08-17 (2026-08-21), 08-18→09-30 (2026-11-19, 6584 → 1283), 10-01→10-31 (2026-12-19, 1284 → 472), zbytek 08-21 (2026-12-31, 472 → 410). Trvalé závěry drží Rejstřík pák. Obnoveno 2026-12-31 se zkrácením — další obnova jen se zkrácením.' },
  'RUNAR_POPISY_RUN.md': { typ: 'trvala', duvod: 'Sbirka 25+ samostatnych ownerovych popisu run (jeden na runu). Roste s poctem run, ne s driftem; rozdelenim by jedno misto (§20) zdedilo 25 mist. Delka neni znak toho, ze se doc rozjel.' },
};

function zivedocs() {
  const out = [];
  for (const f of fs.readdirSync(ROOT))
    if (/^(RUNAR_.*|CLAUDE)\.md$/.test(f)) out.push(f);
  const mem = path.join(ROOT, 'memory');
  if (fs.existsSync(mem))
    for (const f of fs.readdirSync(mem))
      if (f.endsWith('.md')) out.push('memory/' + f);
  return out.sort();
}

const dnes = new Date();
const stari = (d) => Math.round((dnes - new Date(d)) / 86400000);

let fail = 0;
const pres = [], brzy = [];
for (const rel of zivedocs()) {
  const n = fs.readFileSync(path.join(ROOT, rel), 'utf8').split('\n').length;
  if (n <= LIMIT) continue;
  const v = VYJIMKY[rel];
  if (!v) { fail++; pres.push({ rel, n, stav: 'BEZ VÝJIMKY' }); continue; }
  if (v.typ === 'trvala') { pres.push({ rel, n, stav: 'trvalá výjimka', duvod: v.duvod }); continue; }
  if (!v.datum) { fail++; pres.push({ rel, n, stav: 'DLUH BEZ DATA' }); continue; }
  const dni = stari(v.datum);
  if (dni > DLUH_DNI) { fail++; pres.push({ rel, n, stav: 'DLUH VYPRŠEL (' + dni + ' dní)', duvod: v.duvod }); }
  else if (DLUH_DNI - dni < VAROVAT_DNI) brzy.push(rel + ' (za ' + (DLUH_DNI - dni + 1) + ' dní)');
  if (dni <= DLUH_DNI) pres.push({ rel, n, stav: 'dluh, ' + dni + ' dní z ' + DLUH_DNI, duvod: v.duvod });
}

const vadyClaude = kontrolaClaude();
if (vadyClaude.length) {
  vadyClaude.forEach((v) => console.log(v));
  process.exit(1);
}

if (!fail) {
  console.log('  OK    živé docy: nic bez výjimky nepřesahuje ' + LIMIT + ' řádků; CLAUDE.md do ' + CLAUDE_STROP_RADKY + ' řádků, pod ' + CLAUDE_STROP_B + ' B a bez historie');
  pres.forEach((p) => console.log('       ℹ  ' + String(p.n).padStart(5) + '  ' + p.rel + '  — ' + p.stav));
  if (brzy.length) console.log('  ⚠ brzy zastaví push všem: ' + brzy.join(' · ') + ' — zkrať a obnov datum ve VYJIMKY');
  process.exit(0);
}
console.log('  ' + fail + ' doc(ů) přes ' + LIMIT + ' řádků bez platné výjimky:');
pres.forEach((p) => console.log('       ' + String(p.n).padStart(5) + '  ' + p.rel + '  — ' + p.stav
  + (p.duvod ? ('\n              ' + p.duvod) : '')));
console.log('       -> Buď doc zkrať/rozděl, nebo doplň VÝJIMKU s důvodem a datem');
console.log('          do scripts/verify_doc_length.js. Dluh po ' + DLUH_DNI + ' dnech vyprší.');
process.exit(1);
