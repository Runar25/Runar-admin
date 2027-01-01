// vrstvy_v4.js — všechny vrstvy V4 na jedné stránce: kostra/vrstvy-v4.json (buňka = slovo + doslovná citace řádku) → kostra/vrstvy-v4.md.
//
// Proč (owner 2027-01-01, H364): u pravidla „kde se Rúnar ptá“ jsem napsal, že Lucerna 2 se ptá na další krok, a Lucernu 1 vynechal; karta
// i pravidlo T27 přitom říkaly správně, že je to všímavost. Změřeno: od 24. 12. četla session karty a pravidla z příkazové řádky 886×, z toho
// 733× s řádky uříznutými (nejčastěji na 300 znaků), a zbytek si domyslela. Hlídat, jak kdo čte, nestačí (lab jádra čtení oddíl o uříznutých výpisech, 2026-12-19);
// proto stránka, kterou jde přečíst celou, a v ní nic, co by nestálo doslova v řádku, který to vlastní. Mapa sama není pravidlo.
//
// Kontrola (volá ji scripts/verify_kostra_v4.js, tedy každý commit a smoke):
//   - citace stojí doslova v uvedeném řádku (jinak se karta změnila a mapa lže);
//   - každá vrstva má všech pět buněk: citaci, nebo „open“ s důvodem (díra je vidět, netváří se jako hotová);
//   - otázky „waits“ jsou v docs/stav/CODE-v4.md — zodpovězená otázka tak nezůstane v mapě viset;
//   - vygenerovaná stránka odpovídá zdroji.
// Tabulka je zároveň definice „layers“ v scripts/utils/pojmy.json: uz_vime.js, které se pouští před každým návrhem, ji vytiskne celou nahoře.
// Jestli je buňka platná (✅) nebo jen návrh (🔶), se čte z řádku karty, nikdo to nepíše ručně.
// Hranice: stroj pozná změněnou citaci, ne to, že krátké slovo citaci špatně shrnuje — proto je citace na stránce vedle slova.
//
//   node scripts/utils/vrstvy_v4.js            kontrola
//   node scripts/utils/vrstvy_v4.js --zapis    přegeneruje stránku
//   node scripts/utils/vrstvy_v4.js "Lantern 2"   celé zdrojové řádky jedné vrstvy, neuříznuté
//   node scripts/utils/vrstvy_v4.js --test     útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/');
const ZDROJ = 'kostra/vrstvy-v4.json', STRANKA = 'kostra/vrstvy-v4.md', STAV = 'docs/stav/CODE-v4.md';
const SLOUPCE = ['does', 'speaks', 'you', 'image', 'length'];
const zkousky = require('./zkousky_v4.js');   // 2027-01-01 (H370): sloupec „tried“ — stav se počítá ze záznamu zkoušek, do mapy ho nikdo nepíše
const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
const holy = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

// řádek „soubor#jméno“: řádek tabulky podle první buňky, odrážka „- **Jméno**“ i s pokračováním, nebo pravidlo T.. z JSON
function radek(odkud, soubory, ctiF) {
  const i = odkud.indexOf('#'), soubor = soubory[odkud.slice(0, i)], jmeno = odkud.slice(i + 1);
  if (!soubor) return { chyba: 'neznámý soubor „' + odkud.slice(0, i) + '“' };
  const t = ctiF(soubor);
  if (t == null) return { chyba: soubor + ' nejde přečíst' };
  if (soubor.endsWith('.json')) {
    let r; try { r = JSON.parse(t).rules.filter((x) => x.id === jmeno); } catch (e) { return { chyba: soubor + ' není platný JSON' }; }
    return r.length === 1 ? { soubor, text: r[0].rule + ' ' + r[0].understanding, platny: true } : { chyba: jmeno + ' v ' + soubor + ' není' };
  }
  const ls = t.split('\n');
  const shoda = ls.map((l, k) => [l, k]).filter(([l]) => (l.startsWith('|') ? l.split('|')[1].trim().replace(/\*\*/g, '') === jmeno : l.startsWith('- **' + jmeno + '**') || (/^\d+\. /.test(l) && l.includes('**' + jmeno + ':**'))));
  if (shoda.length !== 1) return { chyba: 'řádek „' + jmeno + '“ je v ' + soubor + ' ' + shoda.length + '× (má být jednou)' };
  let [text, k] = shoda[0];
  if (!text.startsWith('|')) while (/^ {2}\S/.test(ls[k + 1] || '')) text += ' ' + ls[++k].trim();
  return { soubor, text, platny: !/🔶/.test(text) && !(/❓/.test(text) && !/✅|🔒|➜/.test(text)) };
}

function slozit(data, ctiF, stav) {
  const v = [], out = { radky: [], citace: [] }, zk = zkousky.prehled(ctiF);
  v.push(...zk.v);
  const mimo = Object.entries(zk.stavy).filter(([k]) => !(data.layers || []).some((l) => l.writes === k)).map(([k, s]) => '**' + k + '** ' + s.text);   // druh bez vlastní vrstvy (obraz) nesmí zmizet
  for (const l of data.layers || []) {
    const bunky = [], cit = [];
    for (const s of SLOUPCE) {
      const b = l[s];
      if (!b || (!b.open && !(b.short && b.quote && b.from))) { v.push(ZDROJ + ': ' + l.name + ' / ' + s + ' — chybí citace, nebo „open“ s důvodem'); continue; }
      if (b.open) { bunky.push('❓ ' + b.open); continue; }
      const r = radek(b.from, data.files, ctiF);
      if (r.chyba) { v.push(ZDROJ + ': ' + l.name + ' / ' + s + ' — ' + r.chyba); continue; }
      if (!holy(r.text).includes(holy(b.quote))) { v.push(ZDROJ + ': ' + l.name + ' / ' + s + ' — citace „' + b.quote.slice(0, 60) + '…“ v řádku ' + b.from + ' nestojí; přečti řádek celý a srovnej mapu'); continue; }
      const z = r.platny ? '✅' : '🔶';
      bunky.push(z + ' ' + b.short);
      cit.push('- ' + data.columns[s] + ' ' + z + ' “' + b.quote + '” — `' + r.soubor.split('/').pop() + '`, ' + b.from.split('#')[1]);
    }
    for (const q of l.waits || []) if (stav == null || !new RegExp('\\*\\*' + q + '\\*\\*').test(stav)) v.push(ZDROJ + ': ' + l.name + ' čeká na ' + q + ', ale ' + STAV + ' ji nevede — otázka je zodpovězená, nebo chybí');
    if (l.writes && !zk.stavy[l.writes]) v.push(ZDROJ + ': ' + l.name + ' — druh „' + l.writes + '“ žádná karta nemá');
    const zs = l.writes ? ((l.row ? zk.radky[l.writes + '#' + l.row] : zk.stavy[l.writes]) || {}).text : '⛔ no definition to try';
    out.radky.push('| **' + l.name + '** | ' + bunky.join(' | ') + ' | ' + zs + ' | ' + ((l.waits || []).join(', ') || '—') + ' |');
    out.citace.push('**' + l.name + '**\n' + cit.join('\n'));
  }
  if (!(data.layers || []).length) v.push(ZDROJ + ': žádná vrstva');
  // co platí ve všech vrstvách — čistý čtenář stránky (2027-01-01) nepoznal, jestli smí vrstva radit a kde smí stát jméno runy
  // 2027-01-01 Gemini: pravidla jen pro čtení stála mezi společnými a zamčená společná chyběla → dva seznamy
  const seznam = (klic) => {
    const s = [];
    for (const b of data[klic] || []) {
      const r = radek(b.from, data.files, ctiF);
      if (r.chyba) v.push(ZDROJ + ': ' + klic + ' — ' + r.chyba);
      else if (!holy(r.text).includes(holy(b.quote))) v.push(ZDROJ + ': ' + klic + ' — citace „' + b.quote.slice(0, 60) + '…“ v řádku ' + b.from + ' nestojí');
      else s.push('- ' + (r.platny ? '✅' : '🔶') + ' ' + b.short + ' — “' + b.quote + '” (`' + r.soubor.split('/').pop() + '`, ' + b.from.split('#')[1] + ')');
    }
    if (!s.length) v.push(ZDROJ + ': chybí „' + klic + '“');
    return s.join('\n');
  };
  const vsude = seznam('everywhere'), cteni = seznam('reading');
  // číslo otázky bez vysvětlení nikomu nic neřekne: každá čekající otázka má na stránce jednu větu, a žádná věta nezbývá po zodpovězené
  // 2027-01-01 (H371): pravidla, která si odporují, stojí na stránce, dokud je owner nerozhodne — do té doby je nikdo neviděl, protože se řádky nikdy neporovnaly mezi sebou
  const kr = zkousky.krizem(ctiF); v.push(...kr.v);
  const rozpory = kr.disagree.map((x) => '- **' + x.waits + '** ' + x.what).join('\n') || '- none known';
  const ceka = [...new Set((data.layers || []).flatMap((l) => l.waits || []).concat(kr.disagree.map((x) => x.waits)))].sort((x, y) => x.slice(2) - y.slice(2)), q = data.questions || {};
  for (const x of ceka) if (!q[x]) v.push(ZDROJ + ': questions — ' + x + ' nemá vysvětlení');
  for (const x of Object.keys(q)) if (!ceka.includes(x)) v.push(ZDROJ + ': questions — na ' + x + ' už žádná vrstva nečeká');
  const text = '# All layers of V4 on one page\n\n' +
    '**Generated** from `' + ZDROJ + '` by `scripts/utils/vrstvy_v4.js`; do not edit by hand. **Read this page whole before proposing anything about a layer.**\n' +
    'It holds no rule of its own: each cell is a short word for a sentence that stands in the row named below it.\n' +
    '✅ the row is valid · 🔶 the row is only a proposal · ❓ nobody has decided it. Full rows of one layer: `node scripts/utils/vrstvy_v4.js "Lantern 2"`.\n' +
    '*Tried* = a writer who knows nothing else wrote from exactly this wording, a blind reader read it, and the wording sorted texts the owner had already judged. Counted from `kostra/zkousky-v4.json`; one changed word and the trial no longer counts. Without ✅ here a layer may be written only as a trial, never as a library.\n' +
    '*Waits for* = a question the owner has not answered yet; after his answer the cells of that layer may still change, also a ✅ one. H and T numbers say where a row comes from.\n' +
    'Who gets which layer: the definition *Who gets what* in `' + data.files.map + '`.\n\n' +
    '<!-- definice:layers — generated; uz_vime.js prints it first -->\n| layer | ' + SLOUPCE.map((s) => data.columns[s]).join(' | ') + ' | tried | waits for |\n|' + '---|'.repeat(SLOUPCE.length + 3) + '\n' + out.radky.join('\n') +
    (mimo.length ? '\n\nTried, written outside these layers: ' + mimo.join(' · ') : '') + '\n\nIn every layer:\n' + vsude + '\n\nOnly in a reading:\n' + cteni + '\n\nWhat the questions are: ' + ceka.map((x) => '**' + x + '** ' + q[x]).join(' · ') + '.\n\nRules that still disagree with each other (found by comparing every rule of V4 with every other; until the owner decides, ask, do not pick one):\n' + rozpory + '\nRows changed since that comparison: `node scripts/utils/zkousky_v4.js --krizem`.\n<!-- /definice -->\n\n## Where each cell comes from, word for word\n' + out.citace.join('\n\n') + '\n';
  return { v, text };
}

function zkontroluj(ctiF) {
  ctiF = ctiF || cti;
  let d; try { d = JSON.parse(ctiF(ZDROJ)); } catch (e) { return [ZDROJ + ': chybí nebo není platný JSON — mapa vrstev V4 (H364)']; }
  if (!d) return [ZDROJ + ': chybí nebo není platný JSON — mapa vrstev V4 (H364)'];
  const s = slozit(d, ctiF, ctiF(STAV));
  if (!s.v.length && ctiF(STRANKA) !== s.text) s.v.push(STRANKA + ': neodpovídá zdroji — pusť node scripts/utils/vrstvy_v4.js --zapis');
  return s.v;
}

function test() {
  const S = { [ZDROJ]: cti(ZDROJ), [STRANKA]: cti(STRANKA) };
  const s = (zm) => (p) => (zm && p in zm ? zm[p] : p in S ? S[p] : cti(p));
  const sel = []; let n = 0;
  if (zkontroluj(s()).length) sel.push('správná mapa neprošla: ' + zkontroluj(s()).join(' · '));
  const utok = (jm, zm, co) => { n++; if (!zkontroluj(s(zm)).some((x) => co.test(x))) sel.push(jm); };
  const J = (f) => { const d = JSON.parse(S[ZDROJ]); f(d); return { [ZDROJ]: JSON.stringify(d) }; };
  const L2 = (d) => d.layers.find((x) => x.name === 'Lantern 2');
  utok('Lucerna 2 se ptá na další krok (chyba z 2027-01-01)', J((d) => { L2(d).speaks.quote = 'one question that leads to the next step'; }), /nestojí/);
  utok('buňka bez citace', J((d) => { delete L2(d).you.quote; }), /chybí citace/);
  utok('chybějící buňka', J((d) => { delete L2(d).length; }), /chybí citace/);
  utok('řádek, který v kartě není', J((d) => { L2(d).length.from = 'lantern#nothing'; }), /0×/);
  utok('zodpovězená otázka visí v mapě', J((d) => { L2(d).waits = ['V-1']; }), /V-1/);
  utok('ručně upravená stránka', { [STRANKA]: S[STRANKA].replace('mindfulness', 'next step') }, /neodpovídá zdroji/);
  utok('prázdná mapa', J((d) => { d.layers = []; }), /žádná vrstva/);
  utok('pravidlo pro všechny vrstvy, které nikde nestojí', J((d) => { d.everywhere[0].quote = 'the person should act today'; }), /everywhere/);
  utok('otázka bez vysvětlení', J((d) => { delete d.questions['V-49']; }), /V-49 nemá/);
  utok('vysvětlení zodpovězené otázky', J((d) => { d.questions['V-1'] = 'x'; }), /V-1 už žádná/);
  utok('mapa chybí', { [ZDROJ]: null }, /chybí/);
  { const d = JSON.parse(S[ZDROJ]), karta = d.files.lantern, t = cti(karta);
    utok('karta se změnila, mapa ne', { [karta]: t.replace('up to 25 words', 'up to 40 words') }, /nestojí/); }
  if (sel.length) { console.log('FAIL scripts/utils/vrstvy_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  vrstvy_v4 --test: ' + n + ' útoků chyceno, správná mapa prošla');
}

if (require.main === module) {
  const a = process.argv[2];
  if (a === '--test') test();
  else if (a === '--zapis') {
    const s = slozit(JSON.parse(cti(ZDROJ)), cti, cti(STAV));
    s.v.forEach((x) => console.log('FAIL  ' + x));
    if (s.v.length) process.exit(1);
    fs.writeFileSync(path.join(ROOT, STRANKA), s.text, 'utf8'); console.log('zapsáno: ' + STRANKA);
  } else if (a) {
    const d = JSON.parse(cti(ZDROJ)), l = d.layers.find((x) => x.name.toLowerCase().includes(a.toLowerCase()));
    if (!l) { console.log('CHYBA: vrstva „' + a + '“ není. Vrstvy: ' + d.layers.map((x) => x.name).join(' · ')); process.exit(1); }
    const uz = new Set();
    console.log(l.name + (l.waits.length ? ' — čeká na ' + l.waits.join(', ') : ''));
    for (const s of SLOUPCE) { const b = l[s]; if (b.open) console.log('\n[' + s + '] nerozhodnuto: ' + b.open); else if (!uz.has(b.from)) { uz.add(b.from); const r = radek(b.from, d.files, cti); console.log('\n' + b.from + ' ' + (r.platny ? '✅' : '🔶') + '\n' + (r.text || r.chyba)); } }
  } else { const v = zkontroluj(); v.forEach((x) => console.log('FAIL  ' + x)); if (v.length) process.exit(1); console.log('OK  mapa vrstev V4: každá citace stojí v řádku, který ji vlastní'); }
}
module.exports = { zkontroluj, radek };
