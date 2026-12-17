// verify_pravidla_textu.js — pravidla pro každý text Rúnara žijí jako data v kostra/pravidla-textu.json a stroj je drží (CODE-tune 2026-12-16).
//
// Proč: text životní runy Isy měl „Two sisters stopped speaking … That was nine years ago.“ (owner 2026-12-15: „tohle bylo už dávno řečeno, že
// nikdy! jak to, že to nevíš?“). Pravidlo leželo půlvětou pod cizím nadpisem karty obrazů, ostatní vrstvy ho neznaly a kontrola hlídala jen
// jeden soubor (rozbor docs/audit/2026-12-15-pravidla-pro-texty, P1–P7). Teď je pravidlo JEDNOU v datech, karta kostra/runar.md ho ukazuje
// každé session od startu a tahle kontrola z týchž dat:
//   1. data: každé pravidlo má id, rule, understanding (náš výklad, owner 2026-12-15: „vy to musíte mít zapsané tak, jak tomu rozumíte“),
//      weight, applies_to, source; id jednoznačná; každý vzor se dá přeložit;
//   2. ZKUŠEBNÍ SADA: každá odmítnutá věta (rejected_examples) padne na vzoru svého pravidla — jinak vzor díru má; pravidlo bez vzorů hlídá
//      jen slepý čtenář (vypíše se, netvrdí se zeleně, §19.2);
//   3. OBSAH: hesla run docs/runy/*.md (od prvního nadpisu „## “, bez `kódu`) nesmí obsahovat vzor pravidla s applies_to „all“.
// NETVRDÍ: smysl (rodinné drama bez slova „sister“ projde — na to slepý čtenář); texty v labech; výstup modelu za běhu.
//   node scripts/verify_pravidla_textu.js        · --test = útoky na kontrolu
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/') + '/';
const DATA = 'kostra/pravidla-textu.json';
const OBSAH = ['docs/runy/'];
const POVINNE = ['id', 'rule', 'understanding', 'weight', 'applies_to', 'source'];
const VAHY = ['fixed', 'decision', 'direction', 'example'];

function kontrola(data, soubory) {
  const vady = [], jenCtenar = [];
  const ids = new Set();
  for (const r of data.rules || []) {
    for (const k of POVINNE) if (r[k] === undefined || r[k] === '' || (Array.isArray(r[k]) && !r[k].length)) vady.push(DATA + '  ' + (r.id || '?') + ': chybí „' + k + '“');
    if (r.weight && !VAHY.includes(r.weight)) vady.push(DATA + '  ' + r.id + ': váha „' + r.weight + '“ není z ' + VAHY.join(' / '));
    if (ids.has(r.id)) vady.push(DATA + '  ' + r.id + ': id dvakrát');
    ids.add(r.id);
    const re = [];
    // 2026-12-17 (CODE-tune, heslo Kenazu): JS \b bez Unicode bere islandská písmena (ö, ð, þ) za nepísmeno — „tvö“ padalo na „tv“
    // (T11). Hranice slova se proto skládá z Unicode tříd a výraz běží s příznakem u.
    const HRANICE = '(?:(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_])|(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_]))';
    for (const p of r.patterns || []) { try { re.push(new RegExp(p.split('\\b').join(HRANICE), 'iu')); } catch (e) { vady.push(DATA + '  ' + r.id + ': vzor se nedá přeložit: ' + p); } }
    for (const ex of r.rejected_examples || []) {
      if (!re.length) { jenCtenar.push(r.id); continue; }
      if (!re.some((x) => x.test(ex))) vady.push(DATA + '  ' + r.id + ': odmítnutá věta projde vzorem — „' + ex + '“');
    }
    r._re = re;
  }
  for (const [p, text] of soubory) {
    const L = text.split(/\r?\n/);
    const od = L.findIndex((l) => /^## /.test(l));
    if (od < 0) continue;
    let zkouseno = false;
    for (let i = od; i < L.length; i++) {
      // 2026-12-16 (CODE-tune, podnět Rúnar V4; owner H178): oddíl „Already thought and tried“ je záznam pokusů — z podstaty jmenuje i to,
      // co owner odmítl (časový údaj, technika); hledat v něm vzory pravidel by nutilo odmítnuté věci přejmenovávat (2026-12-16 dvakrát).
      // Text hesla mimo ten oddíl (texty životní runy, obrazy…) se hlídá dál.
      if (/^## /.test(L[i])) zkouseno = /Already thought and tried/i.test(L[i]);
      if (zkouseno) continue;
      const t = L[i].replace(/`[^`]*`/g, ' ');
      for (const r of data.rules || []) {
        if (!(r.applies_to || []).includes('all')) continue;
        const hit = (r._re || []).map((x) => t.match(x)).find(Boolean);
        if (hit) { vady.push(p + ':' + (i + 1) + '  ' + r.id + ' (' + r.rule + ') „' + hit[0] + '“'); break; }
      }
    }
  }
  return { vady, jenCtenar: [...new Set(jenCtenar)] };
}

function soubory() {
  const out = [];
  for (const d of OBSAH) {
    let f = []; try { f = fs.readdirSync(ROOT + d).filter((x) => x.endsWith('.md')).sort(); } catch (e) { /* bez složky */ }
    for (const x of f) out.push([d + x, fs.readFileSync(ROOT + d + x, 'utf8')]);
  }
  return out;
}

if (process.argv.includes('--test')) {
  const zaklad = () => ({ rules: [{ id: 'T1', rule: 'No date.', understanding: 'u', weight: 'fixed', applies_to: ['all'], source: 's',
    patterns: ['\\b(years) (ago|later)\\b'], rejected_examples: ['Nine years ago it broke.'] }] });
  const ok = (d, s) => kontrola(d, s).vady.length === 0;
  const T = [
    ['čistá data a čistý text projdou', ok(zaklad(), [['docs/runy/a.md', '# A\n## 1\nIt stops.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
    ['text s vzorem padne', !ok(zaklad(), [['docs/runy/a.md', '# A\n## 1\nYears later it broke.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
    ['vzor v hlavičce před prvním ## se nepočítá', ok(zaklad(), [['docs/runy/a.md', '# A\nChangelog: years later removed.\n## 1\nIt stops.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
    ['vzor v oddílu „Already thought and tried“ se nepočítá, v oddílu za ním ano', ok(zaklad(), [['docs/runy/a.md', '# A\n## 1\nIt stops.\n## 13. Already thought and tried\n| 1 | years later | ❌ |']])
      && !ok(zaklad(), [['docs/runy/a.md', '# A\n## 13. Already thought and tried\n| 1 | years later | ❌ |\n## 14. Texts\nYears later it broke.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
    ['islandské slovo s ö (tvö) neprojde jako anglické „tv“, holé „tv“ ano', (() => { const d = zaklad(); d.rules[0].patterns = ['\\b(tv)\\b']; d.rules[0].rejected_examples = ['The tv is on.'];
      return ok(d, [['docs/runy/a.md', '# A\n## 1\nLýsir aðeins upp ykkur tvö.']]) && !ok(d, [['docs/runy/a.md', '# A\n## 1\nThe tv is on.']]); })()],  // doc-links:ok 2026-12-17 záměrně: vymyšlený soubor samotestu
    ['vzor v `kódu` se nepočítá', ok(zaklad(), [['docs/runy/a.md', '# A\n## 1\nSee `years later`.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
    ['odmítnutá věta, kterou vzor nechytí, padne', !ok((() => { const d = zaklad(); d.rules[0].rejected_examples.push('For a decade it broke.'); return d; })(), [])],
    ['pravidlo bez výkladu padne', !ok((() => { const d = zaklad(); delete d.rules[0].understanding; return d; })(), [])],
    ['dvě stejná id padnou', !ok((() => { const d = zaklad(); d.rules.push(Object.assign({}, d.rules[0])); return d; })(), [])],
    ['pravidlo jen pro jednu vrstvu se v heslech nehledá', ok((() => { const d = zaklad(); d.rules[0].applies_to = ['single reading']; return d; })(), [['docs/runy/a.md', '# A\n## 1\nYears later.']])],  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
  ];
  const zle = T.filter((x) => !x[1]);
  zle.forEach((x) => console.log('FAIL  ' + x[0]));
  console.log(zle.length ? 'FAIL  samotest pravidel pro texty: ' + zle.length + ' z ' + T.length : 'OK    samotest pravidel pro texty: ' + T.length + ' stavů');
  process.exit(zle.length ? 1 : 0);
}

let data;
try { data = JSON.parse(fs.readFileSync(ROOT + DATA, 'utf8')); } catch (e) { console.log('FAIL  ' + DATA + ': nejde přečíst (' + e.message + ')'); process.exit(1); }
const { vady, jenCtenar } = kontrola(data, soubory());
if (vady.length) {
  console.log('FAIL  pravidla pro texty (' + vady.length + '×) — kostra/pravidla-textu.json:');
  vady.slice(0, 40).forEach((v) => console.log('        ' + v));
  process.exit(1);
}
console.log('OK    pravidla pro texty: ' + data.rules.length + ' pravidel, každá odmítnutá věta padne na vzoru, hesla run bez porušení'
  + (jenCtenar.length ? ' · bez vzoru (jen slepý čtenář): ' + jenCtenar.join(', ') : ''));
