// zkousky_v4.js — byla definice vrstvy V4 opravdu použita? Zdroj kostra/zkousky-v4.json, zobrazuje stránka kostra/vrstvy-v4.md (sloupec „tried“).
//
// Proč (owner 2027-01-01, H370): „pokud neni definice vyzkousena jak muze obstat jako definice? za me je to cerna dira“. Měření téhož dne:
// z osmi druhů textu měly zkoušku na platném znění dva: runa dne (neobstála) a čtyři věty čtení, ty jen na Kenazu; platná slova o Lucerně 2 dala dechové cvičení a u ✦
// prošly všechny tři texty, které owner odmítl. Na papíře nebylo vidět nic z toho.
//
// Zkouška má dvě strany, obě na přesném znění:
//   dopředu  — pisatel bez znalosti projektu píše jen z definice, slepý čtenář čte: kolik z kolika prošlo, na kterých runách;
//   zpětně   — soudce třídí texty, o kterých už owner rozhodl, a verdikty nevidí: kolik schválených pustí, kolik odmítnutých zastaví.
// Třetí zkouška je KŘÍŽEM (2027-01-01, H371): čistý čtenář dostane všechna pravidla V4 naráz (--tabulka) a hledá dvě, která si odporují, říkají totéž
// jinak, nebo nemají jasný rozsah. Do té doby se řádky porovnávaly jen s ownerovými slovy (inventura 2026-12-24), nikdy mezi sebou, a stálo tam
// například „first person never“ vedle „welcome lines may speak in first person“. Porovnané znění drží otisk v „cross“.rows; nový nebo změněný řádek
// je neporovnaný a ano.py k němu „ano“ nezapíše. Rozpor, který čeká na ownera, stojí v „cross“.disagree a ukazuje ho stránka vrstev.
// Stav se POČÍTÁ z čísel, nikdo ho nepíše ručně. Zkouška platí jen pro otisk znění: změní-li se řádek, propadne.
//
//   node scripts/utils/zkousky_v4.js                     přehled
//   node scripts/utils/zkousky_v4.js --otisky "<druh>"    otisky řádků druhu (do záznamu zkoušky)
//   node scripts/utils/zkousky_v4.js --pro <karta> "<řádek>"   smí se k řádku zapsat „ano“? (volá ano.py) 0 = ano, 1 = ne
//   node scripts/utils/zkousky_v4.js --tabulka             všechna pravidla V4 celá, pro křížové porovnání
//   node scripts/utils/zkousky_v4.js --krizem [--zapis <id>]   co se ještě neporovnalo s ostatními (--zapis: právě porovnáno v běhu <id>)
//   node scripts/utils/zkousky_v4.js --test              útoky
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/');
const ZDROJ = 'kostra/zkousky-v4.json', KARTY = 'docs/eval/2026-11-26-v4-sfery/kostra-v4';
const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
const MIN_RUN = 3, MIN_TEXTU = 6;   // tři texty z jedné ruky nic nedokazují; šest na třech runách je nejmíň, co už něco říká
// 2027-01-01 (rozbor Gemini 0XsjAL4270yO): ✦ měla ✅, ač se po napsání vypustila půlka věty a texty se jen znovu roztřídily, a všechny tři odmítnuté texty byly otázky,
// takže zkouška ověřila jediný zákaz. Proto: „resorted“ (psáno z jiného znění, jen přetříděno) není ✅ a „reasons“ říká, kterými slovy definice zastavovala; jediný důvod nestačí.
// „built“ = texty schválně zkažené, každý jinou částí definice; do ownerem odmítnutých („stopped“) se nepočítají.
const MIN_DUVODU = 2;

// otisk znění: bez jména řádku a stavu, bez odkazů na registr a zvýraznění — přesun řádku ani nový odkaz zkoušku neruší, změna slova ano
const otisk = (text) => crypto.createHash('sha256').update(text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\((?:[^()]*\b(?:H\d+|V-\d+)[^()]*)\)/g, '').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 10);

function radky(text) {
  const o = {};
  for (const l of text.split('\n')) {
    if (!l.startsWith('|')) continue;
    const c = l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim());
    if (c.length >= 3 && !(c[0].replace(/\*\*/g, '') in o)) o[c[0].replace(/\*\*/g, '')] = { otisk: otisk(c.slice(1, -1).join(' ')), platny: /^(✅|🔒)/.test(c[c.length - 1]) };
  }
  return o;
}

function druhy(ctiF, karty) {
  const o = {};
  for (const k of karty) {
    const t = ctiF(KARTY + '/' + k); if (!t) continue;
    for (const m of t.matchAll(/^\*\*Needed to write — ([^*:]+):\*\*(.*)$/gm)) {
      const r = radky(t);
      o[m[1].trim()] = { karta: k, potreba: m[2].split(' — ')[0].replace(/🔶/g, '').split('·').map((x) => x.trim()).filter(Boolean).map((jm) => ({ jm, ...(r[jm] || { chybi: true }) })) };
    }
  }
  return o;
}

const pomer = (p) => (p ? p[0] + ' of ' + p[1] : '—');
function stav(druh, d, zkousky) {
  const z = zkousky.filter((x) => x.for === druh);
  if (!z.length) return { kod: 'never', text: '⛔ never' };
  const ted = d.potreba.filter((r) => !r.chybi);
  const sedi = z.filter((x) => ted.length && ted.every((r) => Object.values(x.rows).includes(r.otisk)));
  if (!sedi.length && ted.length > 1) {   // druh z víc definic, každá zkoušená zvlášť (Lucerna 1 a 2): platí nejhorší z nich
    const po = ted.map((r) => ({ jm: r.jm, s: stav(druh, { potreba: [r] }, zkousky) })), PORADI = ['never', 'changed', 'partly', 'works'];
    if (po.every((x) => !['never', 'changed'].includes(x.s.kod))) return { kod: po.map((x) => x.s.kod).sort((a, b) => PORADI.indexOf(a) - PORADI.indexOf(b))[0], text: po.map((x) => x.jm + ': ' + x.s.text).join(' · ') };
  }
  if (!sedi.length) return { kod: 'changed', text: '⛔ not in this wording' };
  const x = sedi[sedi.length - 1];
  const uplna = x.forward && x.kept && x.stopped;
  const jinak = uplna && x.runes.length >= MIN_RUN && x.forward[1] >= MIN_TEXTU && x.forward[0] * 3 >= x.forward[1] * 2 && x.kept[0] === x.kept[1] && x.stopped[0] === x.stopped[1];
  const obstala = jinak && !x.resorted && (x.reasons || []).length >= MIN_DUVODU;
  return { kod: obstala ? 'works' : 'partly', text: (obstala ? '✅ ' : '⚠ ') + (x.forward ? 'passed ' + pomer(x.forward) + ' on ' + x.runes.join(', ') : 'nothing written from it') + (x.kept ? '; lets through ' + pomer(x.kept) + ' approved' : '') + (x.stopped ? ', stops ' + pomer(x.stopped) + ' rejected' : '') + (x.built ? ' and ' + pomer(x.built) + ' made bad on purpose' : '') + (x.resorted ? '; written from an older wording, only sorted again' : '') + (jinak && (x.reasons || []).length < MIN_DUVODU ? '; only one ban was tested' : ''), zkouska: x };
}

function prehled(ctiF, karty) {
  ctiF = ctiF || cti; karty = karty || fs.readdirSync(path.join(ROOT, KARTY)).filter((f) => f.endsWith('.md') && !f.endsWith('.is.md'));
  const v = []; let d;
  try { d = JSON.parse(ctiF(ZDROJ)); } catch (e) { return { v: [ZDROJ + ': chybí nebo není platný JSON (H370)'], stavy: {} }; }
  if (!d) return { v: [ZDROJ + ': chybí nebo není platný JSON (H370)'], stavy: {} };
  const dr = druhy(ctiF, karty), stavy = {};
  if (!Object.keys(dr).length) v.push('žádná karta V4 neříká, co je potřeba k psaní — přehled zkoušek by byl prázdný');
  for (const x of d.trials || []) {
    const kde = ZDROJ + ': ' + (x.id || '?');
    if (!dr[x.for]) v.push(kde + ' — druh „' + x.for + '“ žádná karta nemá');
    if (!x.date || !x.where || !x.rows || !Object.keys(x.rows).length || !Array.isArray(x.runes)) v.push(kde + ' — chybí datum, místo, řádky nebo runy');
    for (const p of ['forward', 'kept', 'stopped', 'built']) if (x[p] && !(x[p].length === 2 && x[p][1] > 0 && x[p][0] >= 0 && x[p][0] <= x[p][1])) v.push(kde + ' — „' + p + '“ není poměr');
    if (!x.forward && !x.kept) v.push(kde + ' — zkouška bez výsledku');
    if (x.where && ctiF(x.where.split('#')[0]) == null) v.push(kde + ' — ' + x.where + ' neexistuje');
  }
  const radkyS = {};
  for (const k of Object.keys(dr)) { stavy[k] = stav(k, dr[k], d.trials || []); for (const r of dr[k].potreba) radkyS[k + '#' + r.jm] = stav(k, { potreba: [r] }, d.trials || []); }
  return { v, stavy, radky: radkyS, druhy: dr, trials: d.trials || [] };
}

// ---------- křížem: všechna pravidla proti sobě ----------
const PRAVIDLA = 'kostra/pravidla-textu.json', RUNAR = 'kostra/runar.md', MAPA = 'docs/eval/2026-11-26-v4-sfery/kostra-v4.md';
const BEZ_PRAVIDEL = /^#{2,3} (Gaps and open|Open and waiting|Waiting ideas|Sources|Not on this card|In the app today|Runes\b|On the table|Map|Cards|All of)/;
function vsechna(ctiF, karty) {
  const out = [], dej = (kde, jm, text, platny, ceka) => out.push({ kde, jm, text: text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(), otisk: otisk(text), platny, ceka: ceka || '' });
  let j = null; try { j = JSON.parse(ctiF(PRAVIDLA)); } catch (e) {}
  for (const r of (j && j.rules) || []) dej('pravidla-textu.json', r.id, 'applies to: ' + (r.applies_to || []).join(', ') + '. ' + r.rule + ' ' + (r.understanding || '') + (r.allowed ? ' Allowed: ' + r.allowed : ''), true);
  for (const p of [RUNAR, MAPA, ...karty.map((k) => KARTY + '/' + k)]) {
    const t = ctiF(p); if (!t) continue;
    const ls = t.split('\n'); let vynech = false;
    for (let i = 0; i < ls.length; i++) {
      if (/^#{2,3} /.test(ls[i])) vynech = BEZ_PRAVIDEL.test(ls[i]);
      if (vynech || /^\|\s*:?-/.test(ls[i]) || (/^\|/.test(ls[i]) && /^\|\s*:?-/.test(ls[i + 1] || ''))) continue;
      const kde = p.split('/').pop();
      if (ls[i].startsWith('|')) {
        const c = ls[i].split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim()); if (c.length < 2) continue;
        if (p === MAPA && !/^4J\d/.test(c[0])) continue;
        const sloupcu = p === RUNAR ? c.slice(1, 2) : p === MAPA ? c.slice(1) : c.slice(1, -1), st = p === MAPA ? '✅' : p === RUNAR ? c[2] : c[c.length - 1];
        if (c[0] !== '—') dej(kde, c[0].replace(/\*\*/g, ''), sloupcu.join(' '), !/🔶/.test(ls[i]) && !(/❓/.test(st) && !/✅|🔒|➜/.test(st)), (ls[i].match(/V-\d+/g) || []).join(', '));
      } else if (p !== RUNAR) {
        const m = ls[i].match(p === MAPA ? /^- \*\*([^*]+)\*\*/ : /^\*\*((?!State)[^*:]+):?\*\*/); if (!m) continue;
        let x = ls[i]; if (p === MAPA) while (/^ {2}\S/.test(ls[i + 1] || '')) x += ' ' + ls[++i].trim();
        dej(kde, m[1].replace(/:$/, ''), x, !/🔶/.test(x), (x.match(/V-\d+/g) || []).join(', '));
      }
    }
  }
  return out;
}
const kartyV4 = () => fs.readdirSync(path.join(ROOT, KARTY)).filter((f) => f.endsWith('.md') && !f.endsWith('.is.md'));
// do porovnání jde, co platí, návrhy, které čekají na ownera pod číslem, a návrhy, podle kterých by se psalo (Needed to write); ostatní návrhy se porovnají, až na ně dojde
function krizem(ctiF, karty) {
  ctiF = ctiF || cti; karty = karty || kartyV4();
  let d = null; try { d = JSON.parse(ctiF(ZDROJ)); } catch (e) {}
  const c = (d && d.cross) || {}, mam = new Set(c.rows || []), vse = vsechna(ctiF, karty), pise = new Set(Object.values(druhy(ctiF, karty)).flatMap((x) => x.potreba.map((r) => x.karta + '#' + r.jm))), jde = vse.filter((r) => r.platny || r.ceka || pise.has(r.kde + '#' + r.jm));
  const v = [];
  for (const x of c.disagree || []) if ((x.rows || []).length < 2 || !x.what || !/^V-\d+$/.test(x.waits || '')) v.push(ZDROJ + ': disagree „' + (x.what || '?').slice(0, 50) + '“ — chybí dva řádky, popis nebo otázka V-');
  return { vse, jde, chybi: jde.filter((r) => !mam.has(r.otisk)), mam, disagree: c.disagree || [], runs: c.runs || [], v };
}

// smí se k řádku zapsat ownerovo „ano“? Řádek, podle kterého se píše text, napřed potřebuje zkoušku téhož znění.
function pro(karta, radek, ctiF, karty) {
  ctiF = ctiF || cti; const p = prehled(ctiF, karty);
  const kr = krizem(ctiF, karty), me = kr.vse.find((x) => x.kde === karta && x.jm === radek);
  if (me && !kr.mam.has(me.otisk)) return 'řádek „' + radek + '“ (' + karta + ') v tomhle znění nikdo neporovnal s ostatními pravidly (H371): node scripts/utils/zkousky_v4.js --tabulka dej čistému čtenáři, rozpory vyřeš a pak --krizem --zapis <id>';
  const t = ctiF(KARTY + '/' + karta); if (!t) return null;
  const r = radky(t)[radek]; if (!r) return null;
  const pise = Object.entries(p.druhy || {}).find(([, d]) => d.karta === karta && d.potreba.some((x) => x.jm === radek));
  if (!pise) return null;
  return p.trials.some((x) => Object.values(x.rows).includes(r.otisk)) ? null : 'řádek „' + radek + '“ (' + karta + ') je definice, podle které se píše „' + pise[0] + '“, a jeho znění nikdo nevyzkoušel (H370). Napřed z něj nech psát a nech roztřídit rozhodnuté texty, výsledek zapiš do ' + ZDROJ;
}

function test() {
  const K = '**Needed to write — thought:** what · shape — while…\n| what | rule | state |\n|---|---|---|\n| what | takes away (H1) | ✅ H1 |\n| shape | one line | 🔶 proposal |\n| other | x | 🔶 |\n';
  const o = radky(K), T = { id: 'Z1', for: 'thought', date: 'd', runes: ['A', 'B', 'C'], rows: { what: o.what.otisk, shape: o.shape.otisk }, forward: [8, 9], kept: [4, 4], stopped: [3, 3], reasons: ['a', 'b'], where: 'lab' };
  const f = (karta, tr, rows) => (p) => (p === ZDROJ ? (tr === null ? null : JSON.stringify({ trials: tr, cross: { rows: rows || Object.values(radky(karta)).map((x) => x.otisk) } })) : p === 'lab' ? 'x' : p.endsWith('/k.md') ? karta : null);
  const s = (karta, tr) => prehled(f(karta, tr), ['k.md']), sel = []; let n = 0;
  const je = (jm, ok) => { n++; if (!ok) sel.push(jm); };
  je('dobrá zkouška obstojí', s(K, [T]).stavy.thought.kod === 'works' && !s(K, [T]).v.length);
  je('žádná zkouška', s(K, []).stavy.thought.kod === 'never');
  je('změněné slovo zkoušku ruší', s(K.replace('one line', 'two lines'), [T]).stavy.thought.kod === 'changed');
  je('nový odkaz na registr ji neruší', s(K.replace('(H1)', '(H1, H9)'), [T]).stavy.thought.kod === 'works');
  je('nový potřebný řádek ji ruší', s(K.replace('what · shape', 'what · shape · other'), [T]).stavy.thought.kod === 'changed');
  je('jedna runa nestačí', s(K, [{ ...T, runes: ['A'] }]).stavy.thought.kod === 'partly');
  je('pustí odmítnutý text', s(K, [{ ...T, stopped: [0, 3] }]).stavy.thought.kod === 'partly');
  je('zastaví schválený text', s(K, [{ ...T, kept: [1, 4] }]).stavy.thought.kod === 'partly');
  je('jen přetříděné není zkouška znění', s(K, [{ ...T, resorted: true }]).stavy.thought.kod === 'partly');
  je('jediný zákaz nestačí', s(K, [{ ...T, reasons: ['a'] }]).stavy.thought.kod === 'partly' && s(K, [{ ...T, reasons: undefined }]).stavy.thought.kod === 'partly');
  je('tři texty nestačí', s(K, [{ ...T, forward: [3, 3] }]).stavy.thought.kod === 'partly');
  je('jen zpětně', s(K, [{ ...T, forward: undefined }]).stavy.thought.kod === 'partly');
  je('slabý výsledek dopředu', s(K, [{ ...T, forward: [3, 9] }]).stavy.thought.kod === 'partly');
  { const a = { ...T, rows: { what: T.rows.what } }, b = { ...T, rows: { shape: T.rows.shape }, forward: [3, 9] };
    je('každý řádek má svou zkoušku, platí horší', s(K, [a, b]).stavy.thought.kod === 'partly' && s(K, [a, b]).radky['thought#what'].kod === 'works');
    je('jeden ze dvou řádků bez zkoušky', s(K, [a]).stavy.thought.kod === 'changed'); }
  je('zkouška bez výsledku', s(K, [{ ...T, forward: undefined, kept: undefined }]).v.some((x) => /bez výsledku/.test(x)));
  je('nesmyslný poměr', s(K, [{ ...T, kept: [5, 4] }]).v.some((x) => /není poměr/.test(x)));
  je('neznámý druh', s(K, [{ ...T, for: 'x' }]).v.some((x) => /žádná karta/.test(x)));
  je('místo, které není', s(K, [{ ...T, where: 'nic#1' }]).v.some((x) => /neexistuje/.test(x)));
  je('záznam chybí', s(K, null).v.length === 1);
  je('ano bez zkoušky zastaví', /nikdo nevyzkoušel/.test(pro('k.md', 'shape', f(K, []), ['k.md']) || ''));
  je('ano po zkoušce pustí', pro('k.md', 'shape', f(K, [T]), ['k.md']) === null);
  je('řádek, podle kterého se nepíše, pustí', pro('k.md', 'other', f(K, []), ['k.md']) === null);
  je('neporovnaný řádek „ano“ nedostane, ani když se podle něj nepíše', /neporovnal/.test(pro('k.md', 'other', f(K, [T], []), ['k.md']) || ''));
  je('změněné slovo porovnání ruší', /neporovnal/.test(pro('k.md', 'shape', f(K.replace('one line', 'two lines'), [T], [o.shape.otisk]), ['k.md']) || ''));
  je('návrh bez čísla otázky se do porovnání nepočítá, platný ano', (() => { const k = krizem(f(K, [], []), ['k.md']); return k.chybi.some((x) => x.jm === 'what') && !k.chybi.some((x) => x.jm === 'other'); })());
  { const g = (p) => (p === PRAVIDLA ? JSON.stringify({ rules: [{ id: 'T99', applies_to: ['all'], rule: 'r', understanding: 'u' }] }) : p === RUNAR ? '## Who\n| what | d | w | s |\n|---|---|---|---|\n| voice | calm | ✅ | x |\n' : p === MAPA ? '- **Who**: a\n  b V-7 🔶\n| id | p |\n|---|---|\n| 4J1 | m |\n' : f(K, [], [])(p)), k = krizem(g, ['k' + '.md']).jde.map((x) => x.jm);
    je('v porovnání jsou pravidla textů, karta Rúnara, jádro i mapa', ['T99', 'voice', '4J1', 'Who', 'what'].every((x) => k.includes(x)));
    const z = (a) => (p) => (p === PRAVIDLA ? JSON.stringify({ rules: [{ id: 'T99', applies_to: a, rule: 'r', understanding: 'u' }] }) : null);
    je('změna rozsahu je změna znění', krizem(z(['all']), []).jde[0].otisk !== krizem(z(['image']), []).jde[0].otisk); }
  je('rozpor bez otázky', krizem((p) => (p === ZDROJ ? JSON.stringify({ cross: { disagree: [{ what: 'x', rows: ['a'] }] } }) : null), []).v.length === 1);
  if (sel.length) { console.log('FAIL scripts/utils/zkousky_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  zkousky_v4 --test: ' + n + ' případů');
}

// jeden záznam na řádek, ať jde rozdíl v gitu přečíst
const ulozit = (d) => '{\n  "_what": ' + JSON.stringify(d._what) + ',\n  "trials": [\n' + d.trials.map((x) => '    ' + JSON.stringify(x)).join(',\n') + '\n  ],\n  "cross": {\n    "_what": ' + JSON.stringify(d.cross._what) + ',\n    "runs": [\n' + d.cross.runs.map((x) => '      ' + JSON.stringify(x)).join(',\n') + '\n    ],\n    "disagree": [\n' + d.cross.disagree.map((x) => '      ' + JSON.stringify(x)).join(',\n') + '\n    ],\n    "rows": ' + JSON.stringify(d.cross.rows) + '\n  }\n}\n';

if (require.main === module) {
  const [a, b, c] = process.argv.slice(2);
  if (a === '--test') test();
  else if (a === '--otisky') { const d = prehled().druhy[b]; if (!d) { console.log('CHYBA: druh „' + b + '“ není. Druhy: ' + Object.keys(prehled().druhy).join(' · ')); process.exit(1); } console.log(JSON.stringify(Object.fromEntries(d.potreba.map((x) => [x.jm, x.chybi ? 'CHYBÍ V KARTĚ' : x.otisk])))); }
  else if (a === '--tabulka') { let k = ''; for (const r of krizem().jde) { if (r.kde !== k) console.log('\n## ' + (k = r.kde)); console.log('[' + r.kde.replace(/\.(md|json)$/, '') + '#' + r.jm + '] ' + (r.platny ? 'VALID' : 'PROPOSED') + ' ' + r.text); } }
  else if (a === '--krizem') {
    const k = krizem(); k.v.forEach((x) => console.log('FAIL  ' + x));
    if (b === '--zapis') {
      if (!k.runs.some((x) => x.id === c)) { console.log('STOP: běh „' + c + '“ není v ' + ZDROJ + ' cross.runs — napřed ho zapiš (id, date, reader, where)'); process.exit(1); }
      const d = JSON.parse(cti(ZDROJ)); d.cross.rows = [...new Set(k.jde.map((r) => r.otisk))].sort();
      fs.writeFileSync(path.join(ROOT, ZDROJ), ulozit(d), 'utf8'); console.log('zapsáno: porovnáno ' + d.cross.rows.length + ' řádků (' + c + ')');
    } else { console.log('porovnáno ' + (k.jde.length - k.chybi.length) + ' z ' + k.jde.length + ' řádků'); k.chybi.forEach((r) => console.log('  neporovnáno: ' + r.kde + ' — ' + r.jm)); k.disagree.forEach((x) => console.log('  rozpor ' + x.waits + ': ' + x.what)); }
    if (k.v.length) process.exit(1);
  }
  else if (a === '--pro') { const x = pro(b, c); if (x) { console.log(x); process.exit(1); } }
  else { const p = prehled(); p.v.forEach((x) => console.log('FAIL  ' + x)); for (const [k, s] of Object.entries(p.stavy)) console.log((k + '                    ').slice(0, 18) + s.text); if (p.v.length) process.exit(1); }
}
module.exports = { prehled, pro, krizem };
