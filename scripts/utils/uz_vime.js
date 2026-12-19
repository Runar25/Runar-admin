// Co už víme a co už je hotové — DŘÍV, než se ownerovi něco navrhne nebo nahlásí jako nález.
// KUKY 2026-10-07: „teď mi hlásíš spoustu starých věcí… jak to, že nevíš, co jsme už dělali?“ Doklad téhož dne: první průchod
// auditu promptu nahlásil devět typů vad — grey hour, roots, Blank i Berkana byly opravené 25.–28. 9., home-field 6. 10., „You see
// the room more clearly“ owner 25. 9. označil za NE-vadu a „podobu oblasti jen jednou“ 3. 10. zamítl (DECISIONS 2026-10-03 (4)).
// Všechno to stálo v RUNAR_DECISIONS / RUNAR_BACKLOG; nikdo se tam před hlášením nepodíval. Stop-hook (~/.claude/runar-zprava-check.py)
// proto zprávu s návrhem zastaví, když v témže tahu neběžel tenhle příkaz.
//
// Hledá pojmy (bez ohledu na velikost písmen a diakritiku) ve všech kanonických RUNAR_*.md v kořeni, CLAUDE.md,
// memory/*.md a v poznámkách ownerových hlášení v databázi (bug_reports.notes + stav). U každého nálezu ukáže, kam patří (datovaný
// záznam / sekce backlogu) a značku stavu, je-li na řádku: ✅ hotovo · ✖ není vada · ⏸ odloženo · [ ] otevřené.
// 2026-11-28 (CODE-tune, owner: „Já to hledat nebudu. Vy to hledáte na můj dotaz. Pokud je něco někde schované, dlouhé, že to celé ani
// nečtete, tak na to vytvoř systém. Všeho bude jen přibývat. Vy si nic nepamatujete.“): JEDNO hledání na všechno, co máme — kromě kánonu
// i (1) TVOJE SLOVA: každá ownerova zpráva ze všech přepisů CODE i Cowork, včetně všeho, co vložil (GPT, Gemini, PDF) — rejstřík
// scripts/utils/rejstrik_ownera.js (mimo repo, dočítá jen nové); (2) LABY docs/eval (README i rozbory); (3) ZDROJE docs/zdroje, konzultace
// labů, docs/inbox, soukrome/ a „Claude outputs/“ (Cowork) — poslední dvě jsou v .gitignore, repo je veřejné; (4) zbytek docs/archive.
// Řazení: řádek s víc RŮZNÝMI pojmy napřed, pak novější — s přibývajícími docy by jinak relevantní nález zapadl pod stovky jednoslovných.
// Nález ukazuje soubor:řádek a nadpis sekce → čti jen tu sekci (Read s offset), ne celý dlouhý doc.
//   node scripts/utils/uz_vime.js <pojem> [<pojem> …] [--bez-db] [--bez-konverzaci] [--max 12] [--vse] [--strucne]
//   --vse = každá vrstva po řádcích (dřívější výstup) · --strucne = jen 8 nejlepších míst (hook při zprávě ownera, runar-oznameni.py)
// Víc pojmů = hledá se kterýkoli z nich. Výstup jen do konzole.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..');
const argv = process.argv.slice(2);
const MAX = Number((argv[argv.indexOf('--max') + 1]) || 12) || 12;
const pojmy = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--max');
if (!pojmy.length) { console.log('použití: node scripts/utils/uz_vime.js <pojem> [<pojem> …] [--bez-db]'); process.exit(1); }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Bez diakritiky na obou stranách (2026-10-11): „zalozeni“ najde „založení“ a naopak.
const bezd = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Synonyma (2026-12-01): pojem, který se píše víc způsoby (česky / anglicky / islandsky / v kódu), je v scripts/utils/pojmy.json jedna skupina.
// KONCEPTY = pro každý zadaný pojem seznam jeho podob; skóre řádku = počet RŮZNÝCH pojmů (synonyma téhož pojmu se nesčítají).
const norm0 = (t) => bezd(t).toLowerCase();
let SKUPINY = []; try { SKUPINY = JSON.parse(fs.readFileSync(path.join(__dirname, 'pojmy.json'), 'utf8')).skupiny.map((g) => g.map(norm0)); } catch (e) {}
const KONCEPTY = pojmy.map((p) => { const q = norm0(p); const g = SKUPINY.find((x) => x.includes(q)); return g ? [...new Set([q, ...g])] : [q]; });
const HLEDANE = [...new Set([].concat(...KONCEPTY))];
const ROZSIRENO = HLEDANE.filter((x) => !pojmy.map(norm0).includes(x));
const STRUCNE = argv.includes('--strucne');
const RE0 = new RegExp(HLEDANE.map((p) => esc(p)).join('|'), 'i');
const RE = { test: (t) => RE0.test(bezd(t)) };
const skore = (t) => { const n = norm0(t); return KONCEPTY.filter((k) => k.some((p) => n.includes(p))).length; };
// Soubory pod složkou (rekurzivně), nejnovější cesta napřed (laby a zdroje nesou datum v názvu).
function pod(dir, re, out = []) {
  let e; try { e = fs.readdirSync(path.join(REPO, dir), { withFileTypes: true }); } catch (_) { return out; }
  for (const x of e) {
    const rel = dir + '/' + x.name;
    if (x.isDirectory()) { if (!/^(node_modules|\.git|__pycache__)$/.test(x.name)) pod(rel, re, out); }
    else if (re.test(x.name)) out.push(rel);
  }
  return out.sort().reverse();
}
const stav = (t) => /✅|\[x\]|HOTOVO|opraveno|ZAVŘENO|NASAZENO/i.test(t) ? '✅' : /✖|NENÍ vada|není vada/i.test(t) ? '✖' : /⏸|ODLOŽ/i.test(t) ? '⏸' : /\[ \]|ČEKÁ|otevřen/i.test(t) ? '[ ]' : '  ';

function hledej(soubor, nadpis) {
  let s; try { s = fs.readFileSync(path.join(REPO, soubor), 'utf8'); } catch (e) { return []; }
  // ⛔ (CODE-read 2026-12-13): sekce, která nese „⛔ … nahradil“ (nadpis nebo řádek pod ním), už neplatí. Bez toho Claude týž den
  // poslal ownerovi jako hotovou Lucernu 1 text z oddílu, který lab 2026-12-11 sám vyřadil (retezec-gemini.md oddíl 12 → 14).
  const r = s.split(/\r?\n/), out = []; let h = '', nepl = false;
  for (let i = 0; i < r.length; i++) {
    if (nadpis.test(r[i])) { h = r[i].replace(/^#+\s*/, '').slice(0, 110); nepl = /⛔/.test(r[i]); }
    else if (/^\s*(\*\*)?⛔/.test(r[i])) nepl = true;
    if (RE.test(r[i])) out.push({ kde: soubor + ':' + (i + 1), h, stav: nepl ? '⛔ NEPLATÍ' : stav(r[i] + ' ' + (r[i - 1] || '')), radek: r[i].trim().slice(0, 170), skore: skore(r[i] + ' ' + h) });
  }
  return out;
}
const souhrn = [];
souhrn.push(['RUNAR_DECISIONS.md', hledej('RUNAR_DECISIONS.md', /^## \d{4}-\d{2}-\d{2}/)]);
// Archiv rozhodnutí (2026-12-16, scripts/utils/rozhodnuti.py) — bez něj by „DECISIONS 2026-10-21 (4)“ po přesunu nikdo nenašel.
for (const f of require('./rozhodnuti').soubory(REPO).filter((x) => x !== 'RUNAR_DECISIONS.md'))
  souhrn.push([f, hledej(f, /^## \d{4}-\d{2}-\d{2}/)]);
souhrn.push(['RUNAR_BACKLOG.md', hledej('RUNAR_BACKLOG.md', /^#{2,3} /)]);
// Archiv hotových a zamítnutých položek BACKLOGu (2026-10-12, scripts/utils/backlog_uklid.py): bez něj by po přesunu „už je hotové“ nikdo
// nenašel. Pokračovací řádky položek značku nemají — v archivu je všechno uzavřené, takže bez ✖ se hlásí jako ✅.
// Od 2026-10-12 i uzavřené záznamy přesunuté celé (RUNAR_BACKLOG_kontrola-architektury.md) — seznam se odvozuje z adresáře, ne opisuje.
try {
  for (const f of fs.readdirSync(path.join(REPO, 'docs', 'archive')).filter((x) => /^RUNAR_BACKLOG_.*\.md$/.test(x)).sort())
    // Odložené (výzkum promptu, Vegvísir — owner 2026-10-12 „prompt prakticky hotovo“) nejsou hotové: bez vlastní značky ⏸, ne ✅.
    souhrn.push(['docs/archive/' + f, hledej('docs/archive/' + f, /^#{2,4} /).map((x) => Object.assign(x, { stav: (x.stav === '✖' || (/odlozene/.test(f) && x.stav === '✅')) ? x.stav : /odlozene/.test(f) ? '⏸' : '✅' }))]);
} catch (e) {}
souhrn.push(['RUNAR_EVAL_LOG.md', hledej('RUNAR_EVAL_LOG.md', /^## \d{4}-\d{2}-\d{2}/)]);
// Archivy měření (docs/archive/RUNAR_EVAL_LOG-*.md; 2026-11-19 odešlo 08-18→09-30) — bez nich by „už je změřeno“ po přesunu nikdo nenašel.
try {
  for (const f of fs.readdirSync(path.join(REPO, 'docs', 'archive')).filter((x) => /^RUNAR_EVAL_LOG-.*\.md$/.test(x)).sort())
    souhrn.push(['docs/archive/' + f, hledej('docs/archive/' + f, /^#{2,3} \d{4}-\d{2}-\d{2}/)]);
} catch (e) {}
souhrn.push(['RUNAR_DESIGN.md', hledej('RUNAR_DESIGN.md', /^#{2,3} /)]);
// Ostatní kanonické docy v kořeni — seznam se odvozuje, ne opisuje (2026-10-11: chyběly RUNAR_TREE, PRICING, POPISY_RUN, PRIVACY;
// pokyn ownera ve RUNAR_TREE.md §2 tak uz_vime nenašel ani se správným pojmem).
for (const f of fs.readdirSync(REPO).filter((x) => /^RUNAR_.*\.md$/.test(x)).sort())
  if (!['RUNAR_DECISIONS.md', 'RUNAR_BACKLOG.md', 'RUNAR_EVAL_LOG.md', 'RUNAR_DESIGN.md'].includes(f)) souhrn.push([f, hledej(f, /^#{1,3} /)]);
souhrn.push(['CLAUDE.md', hledej('CLAUDE.md', /^#{2,3} /)]);
const mem = []; try { for (const f of fs.readdirSync(path.join(REPO, 'memory'))) if (/\.md$/.test(f)) mem.push(...hledej('memory/' + f, /^name:|^# /)); } catch (e) {}
souhrn.push(['memory/', mem]);
// ── Vrstvy mimo kánon (2026-11-28, hlavička) ──
const TEXT = /\.(md|txt)$/i;
const vrstva = (jm, soubory) => souhrn.push([jm, [].concat(...soubory.map((f) => hledej(f, /^#{1,4} /))), true]);
// 2026-12-16 (CODE-tune, přestavba K8): karty kostry (co platí) jako první vrstva; ve výpisu stojí nad nejlepšími nálezy, protože
// hledání dřív vracelo tisíce míst a nahoře staré laby (owner 2026-12-15: „sessions tvoří víc a víc obsahu … co má být nejdůležitější,
// má být vždy dostupné a hlavně aktuální“).
const KOSTRA_VRSTVA = 'kostra — co platí (karty, kostra/)';
vrstva(KOSTRA_VRSTVA, pod('kostra', TEXT));
// 2026-12-15 (Rúnar V4): hesla run, postupy a zásobník nikdo neprohledával — session je přes uz_vime nenašla.
vrstva('hesla run, postupy a zásobník (docs/runy, docs/*.md)', pod('docs/runy', TEXT).concat(fs.readdirSync(path.join(REPO, 'docs')).filter((x) => /\.md$/.test(x)).sort().map((x) => 'docs/' + x)));
vrstva('laby (docs/eval) — výzkum, ne kánon', pod('docs/eval', TEXT).filter((f) => !/\/konzultace\//.test(f)));
vrstva('zdroje — GPT, Gemini, Cowork, vložené texty (doslova; rozhodnutí je v kánonu)',
  pod('docs/zdroje', TEXT).concat(pod('docs/eval', TEXT).filter((f) => /\/konzultace\//.test(f)), pod('docs/inbox', TEXT), pod('soukrome', TEXT), pod('Claude outputs', TEXT)));
const KRYTO = /^docs\/archive\/(RUNAR_BACKLOG_|RUNAR_EVAL_LOG-)/;
vrstva('archiv (docs/archive) — historie', pod('docs/archive', TEXT).filter((f) => !KRYTO.test(f)));

// ── Výstup (2026-12-01, CODE-tune, owner „jde to udělat ještě lépe?“): na „runa dne V4“ dřív 332 řádků v 17 sekcích a týž záznam 4× (řádek
// po řádku). Teď: (1) NEJLEPŠÍ NÁLEZY napříč vším nahoře — seskupené po záznamu/sekci (jeden řádek = jedno místo + kolik řádků v něm),
// řazené: víc pojmů → novější → kánon před laby a zdroji; (2) pod tím každá vrstva jen počtem a třemi nejlepšími místy; --vse = vše
// po řádcích jako dřív. (3) Zrušené rozhodnutí se pozná: záznam DECISIONS, který pozdější záznam ruší („(8) neplatí“, „ruší (N)“,
// „opravuje (N) z DATUM“), nese ⚠ zrušeno → kým. Dřív (8) a (9) z 2026-11-26 vypadaly stejně platně.
let celkem = 0;
const DATUM = /(\d{4}-\d{2}-\d{2})/;
const PRIORITA = (jm) => /^RUNAR_DECISIONS|^RUNAR_BACKLOG|^CLAUDE|^memory|^tvoje/.test(jm) ? 0 : /^RUNAR_/.test(jm) ? 1 : /^laby/.test(jm) ? 2 : /^zdroje/.test(jm) ? 3 : 4;
// Zrušené záznamy DECISIONS: datum (N) → čím zrušeno
const zruseno = {}, zmeneno = {};
try {
  // 2026-12-16: celá historie (archiv docs/archive/RUNAR_DECISIONS-*.md + hlavní soubor) — jen hlavní soubor drží týden
  const r = require('./rozhodnuti').textVse(REPO).split(/\r?\n/);
  let hl = null, hd = '', telo = 0;
  for (const l of r) {
    const m = /^## (\d{4}-\d{2}-\d{2}) \((\d+)\)/.exec(l);
    if (m) { hl = m[1] + ' (' + m[2] + ')'; hd = m[1]; telo = 0; }
    if (!hl || ++telo > 12) continue;   // jen nadpis a první řádky záznamu — tam stojí, co ruší nebo mění
    for (const x of l.matchAll(/\((\d+)\)(?:\s+z\s+(\d{4}-\d{2}-\d{2}))?\s+neplat|(?:ruší|opravuje|nahrazuje)\s+(?:záznam\s+)?\((\d+)\)(?:\s+z\s+(\d{4}-\d{2}-\d{2}))?/gi)) {
      const cil = (x[2] || x[4] || hd) + ' (' + (x[1] || x[3]) + ')';
      if (cil !== hl) zruseno[cil] = hl;
    }
    // 2026-12-13 (CODE-read): tvar „Mění 2026-12-03 (2)“ / „ruší 2026-11-26 (8)“ (datum PŘED číslem) výš nechytal. 2026-12-03 (2)
    // „✦ ze všech výkladů pryč“ proto vypadal platně, i když ho 2026-12-06 (6) změnil — Runar-read na něm postavil návrh pro ownera
    // (owner 2026-12-13: „myšlenka je ve všech čteních už dlouho“). Mění = část platí dál, proto jiná značka než ZRUŠENO.
    for (const x of l.matchAll(/(mění|ruší|nahrazuje|opravuje|přebíjí)\s+(?:záznam\s+)?((?:\d{4}-\d{2}-\d{2}\s+\(\d+\)(?:\s*(?:,|a|i)\s*)?)+)/gi)) {
      for (const c of x[2].matchAll(/(\d{4}-\d{2}-\d{2})\s+\((\d+)\)/g)) {
        const cil = c[1] + ' (' + c[2] + ')';
        if (cil === hl || zruseno[cil]) continue;
        if (/^mění$/i.test(x[1])) zmeneno[cil] = hl; else zruseno[cil] = hl;
      }
    }
  }
} catch (e) {}
const skupiny = [];
for (const [jm, hity, podleCesty] of souhrn) {
  if (!hity.length) continue;
  celkem += hity.length;
  const g = new Map();
  hity.forEach((x, i) => {
    const soubor = x.kde.replace(/:\d+$/, '');
    const k = soubor + '#' + x.h;
    const datum = (DATUM.exec(x.h) || DATUM.exec(soubor) || [])[1] || '';
    const zaz = /^RUNAR_DECISIONS/.test(soubor) ? ((/^(\d{4}-\d{2}-\d{2}) \((\d+)\)/.exec(x.h) || [])[0] || '') : '';
    const pozice = podleCesty ? -i : i;   // laby a zdroje: pod() řadí od nejnovější; kánon roste na konec souboru
    const s = g.get(k);
    if (!s) g.set(k, { jm, soubor, h: x.h, nej: x, n: 1, datum, pozice, zrus: zaruseno(zaz), stav: x.stav });
    else { s.n++; if ((x.skore || 0) > (s.nej.skore || 0)) s.nej = x; if (x.stav.trim() && !s.stav.trim()) s.stav = x.stav; }
  });
  skupiny.push([jm, [...g.values()], hity.length]);
}
function zaruseno(zaz) { return zaz && zruseno[zaz] ? '⚠ ZRUŠENO → ' + zruseno[zaz] + ' '
  : zaz && zmeneno[zaz] ? '⚠ ZMĚNĚNO → ' + zmeneno[zaz] + ' (platí novější) ' : ''; }
const radkaSkupiny = (s) => ' ' + s.stav + ' ' + s.zrus + s.nej.kde + (s.h ? '  [' + s.h.slice(0, 100) + ']' : '') + (s.n > 1 ? '  (+' + (s.n - 1) + ' ř.)' : '')
  + '\n      ' + s.nej.radek.slice(0, 160);
const poradi = (a, b) => (b.nej.skore || 0) - (a.nej.skore || 0) || (b.datum || '').localeCompare(a.datum || '') || PRIORITA(a.jm) - PRIORITA(b.jm) || b.pozice - a.pozice;
// Tvoje slova (rejstřík ownerových zpráv) — do nejlepších nálezů i do vlastní vrstvy
let owner = [], ownerChyba = '';
if (!argv.includes('--bez-konverzaci')) {
  try { owner = require('./rejstrik_ownera.js').hledejOwner(HLEDANE, { koncepty: KONCEPTY }); } catch (e) { ownerChyba = String(e.message).slice(0, 120); }
}
const ownerSk = owner.map((x, i) => ({ jm: 'tvoje slova', soubor: 'přepis ' + x.zdroj + ' ' + x.sid, h: '', datum: (x.cas || '').slice(0, 10), pozice: -i, zrus: '', stav: '  ',
  n: 1, nej: { skore: x.skore, kde: (x.cas || '?').slice(0, 16).replace('T', ' ') + ' · ' + x.zdroj + ' ' + x.sid + ' · tvoje slova'
    + (x.delka > 2000 ? ' (dlouhá, ' + x.delka + ' znaků — celá: najdi_v_konverzacich.js)' : ''), radek: '…' + x.ukazka + '…' } }));
const vse = [].concat(...skupiny.map((s) => s[1]), ownerSk).sort(poradi);
const TOP = STRUCNE ? 8 : MAX;
// Platná definice nahoře (CODE-read 2026-12-13, scripts/verify_definice.js): pojem s jediným místem definice se vytiskne celý dřív než
// nálezy — ať session nepostaví návrh na jiném znění z laby nebo z paměti (owner: „pokaždé použiješ jinou definici“).
try {
  const DEF = JSON.parse(fs.readFileSync(path.join(__dirname, 'pojmy.json'), 'utf8')).definice || [];
  const q = pojmy.map(norm0).join(' ');
  for (const d of DEF) if ((d.spoust || []).some((x) => q.includes(norm0(x)))) {
    const t = fs.readFileSync(path.join(REPO, d.vlastnik), 'utf8');
    const m = new RegExp('<!-- definice:' + d.id + '\\b[^>]*-->([\\s\\S]*?)<!-- /definice -->').exec(t);
    if (m) console.log('## PLATNÁ DEFINICE — ' + d.nazev + ' (jediné místo: ' + d.vlastnik + '; jinak to nepiš, odkaž sem)\n' + m[1].trim() + '\n');
  }
} catch (e) {}
// Platné pravidlo nahoře (Rúnar V4 2026-12-19). Owner: „pokud máme 4 definice na jednu věc, ale nic, co by je spojilo, tak to není dobré …
// pořád se budou objevovat nová slova“. Zkouška skutečnosti stála na čtyřech místech pod čtyřmi jmény a session ownerovi napsala,
// že chybí. Řádek v kostra/pravidla-textu.json nese všechna jména téhož pravidla (also_called); zeptá-li se kdo kterýmkoli z nich,
// vytiskne se pravidlo i s tím, z čeho vzniklo. Nové slovo pro staré pravidlo = položka do also_called, ne nové pravidlo.
try {
  const PT = JSON.parse(fs.readFileSync(path.join(REPO, 'kostra/pravidla-textu.json'), 'utf8')).rules || [];
  const q = ' ' + pojmy.map(norm0).join(' ') + ' ';
  let CZJ = {}; try { CZJ = JSON.parse(fs.readFileSync(path.join(__dirname, 'pojmy.json'), 'utf8')).jmena_pravidel || {}; } catch (e) {}
  for (const r of PT) {
    const vsech = (r.also_called || []).concat(CZJ[r.id] || []);
    const jm = [r.rule].concat(vsech).filter((x) => norm0(x).length >= 6 && q.includes(norm0(x)));
    if (!jm.length || !vsech.length) continue;
    console.log('## PLATNÉ PRAVIDLO — ' + r.id + ' ' + r.rule + ' (jediné místo: kostra/pravidla-textu.json; není to nové, nepiš ho jinde)\n'
      + r.understanding + '\n  říká se mu také: ' + vsech.join(' · ') + '\n  z čeho vzniklo: ' + r.source + '\n');
  }
} catch (e) {}
if (ROZSIRENO.length) console.log('(hledáno i jako: ' + ROZSIRENO.join(' · ') + ' — synonyma ze scripts/utils/pojmy.json)');
const kostraSk = (skupiny.find((s) => s[0] === KOSTRA_VRSTVA) || [null, []])[1].slice().sort(poradi);
if (kostraSk.length) {
  console.log('\n## CO PLATÍ — karty kostry (' + kostraSk.length + ' míst; tohle je pravda, nálezy níž jsou podklad)');
  for (const s of kostraSk.slice(0, STRUCNE ? 4 : 8)) console.log(radkaSkupiny(s));
}
if (vse.length) {
  console.log('\n## NEJLEPŠÍ NÁLEZY napříč vším (' + vse.length + ' míst; víc pojmů → novější → kánon před laby) — čti jen tu sekci (soubor:řádek)');
  for (const s of vse.slice(0, TOP)) console.log(radkaSkupiny(s));
}
if (!STRUCNE) {
  console.log('\n## PODLE VRSTEV (počet; 3 nejlepší místa — celé po řádcích: --vse)');
  for (const [jm, sk, n] of skupiny) {
    const t = sk.slice().sort(poradi);
    console.log('\n# ' + jm + ' — ' + n + ' ř. v ' + sk.length + ' místech');
    for (const s of (argv.includes('--vse') ? t.slice(0, MAX) : t.slice(0, 3))) console.log(radkaSkupiny(s));
  }
  if (owner.length) {
    celkem += owner.length;
    console.log('\n# tvoje slova (owner v přepisech CODE i Cowork, i vložené texty) — ' + owner.length + ' zpráv');
    for (const s of ownerSk.slice().sort(poradi).slice(0, argv.includes('--vse') ? MAX : 3)) console.log(radkaSkupiny(s));
  }
}
if (ownerChyba) console.log('\n(tvoje slova nenačtena: ' + ownerChyba + ' — zkus node scripts/utils/najdi_v_konverzacich.js)');
if (!argv.includes('--bez-db') && !STRUCNE) {
  try {
    const kde = HLEDANE.map((p) => "message ilike '%" + p.replace(/'/g, "''") + "%' or notes ilike '%" + p.replace(/'/g, "''") + "%'").join(' or ');
    const sql = 'select left(id::text, 8) as id, created_at::date as den, status, left(coalesce(notes, \'\'), 160) as notes, left(message, 120) as message from bug_reports where '
      + kde + ' order by created_at desc limit ' + MAX;
    const src = cp.execSync('supabase db query --linked "' + sql.replace(/"/g, '\\"') + '"', { cwd: REPO, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    const j = JSON.parse(src.slice(src.search(/[\[{]/))); const rows = Array.isArray(j) ? j : j.rows;
    if (rows.length) {
      celkem += rows.length;
      console.log('\n## hlášení v databázi — ' + rows.length + ' (stav: new = nikdo nečetl · triaged = přečteno · fixed = hotovo)');
      for (const r of rows) console.log(' ' + (r.status === 'fixed' ? '✅' : r.status === 'triaged' ? '[ ]' : ' ●') + ' ' + r.den + ' ' + r.id + ' ' + r.status
        + (r.notes ? '\n      poznámka: ' + String(r.notes).replace(/\s+/g, ' ') : '') + '\n      hlášení: ' + String(r.message || '').replace(/\s+/g, ' '));
    }
  } catch (e) { console.log('\n(hlášení z databáze nenačtena: supabase CLI)'); }
}
console.log('\n' + (celkem ? 'Celkem ' + celkem + ' nálezů pro: ' + pojmy.join(' · ') + ' — hotové (✅) a zamítnuté (✖) ownerovi znovu nenavrhuj.'
  : 'Nic nenalezeno pro: ' + pojmy.join(' · ') + ' — zkus jiná slova (anglický termín, jméno runy, číslo verze).'));
