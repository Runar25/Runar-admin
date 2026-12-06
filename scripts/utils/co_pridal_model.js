// co_pridal_model.js — rozklad čtení: které slovo přišlo ze vstupu (zadání) a které model přidal sám. (CODE-read 2026-12-06, V4)
//
// Proč (owner 2026-12-06): „asi by bylo fajn kontrolovat, co si model vymyslí a na základě čeho“ · „když člověk čte hodně textu, tak si
// těch nuancí moc nevšimne … proto hledáme způsob, jak to ohlídat a při výkladu v appce odhalovat problémové“ · „pokud o tom sbíráme data,
// tak při např. 5 problémových musí automaticky vyskočit podívej se na tohle“ · „souhlasím s návrhem to udělat zpětně, protože to můžou být
// stále validní data“. Navazuje na ruční měření 53 čtení (docs/eval/2026-11-27-jak-model-pracuje/pro-gpt-gemini.md oddíl 5).
//
// Vstup: JSON z `node scripts/utils/najdi_cteni.js … --json-ven <soubor>` (záznamy {text, prompt, runy, zdroj, …}) — jen záznamy se zadáním.
// Výstup do konzole (jen slova a počty, žádné texty čtení — nesou jména): slova, která model přidal sám, seřazená podle počtu čtení,
// a u slov ze vstupu, ze kterého řádku zadání přišla. --prah N: slovo, které model sám přidal v ≥ N čteních, je PODEZŘELÉ (výchozí 5).
//   node scripts/utils/co_pridal_model.js <soubor.json> [--prah 5] [--top 40]
//   node scripts/utils/co_pridal_model.js --test      (útoky na měřák)
// Hranice: porovnání podle kmene slova (jednoduché odříznutí koncovek), ne lemmatizace; synonymum ze vstupu se počítá jako „model sám“.
// Vlastní jména (slovo s velkým písmenem uprostřed věty) a funkční slova se nepočítají.
'use strict';
const fs = require('fs');

const STOP = new Set(('a an the and or but if then so as at by for from in into of on onto off out over to up with without about above ' +
  'across after against along among around before behind below beside between beyond down during except inside near past since through ' +
  'toward towards under until upon within is are was were be been being am do does did done have has had having will would shall should ' +
  'can could may might must it its it\'s this that these those there here what which who whom whose when where why how all any both each ' +
  'few more most other some such no nor not only own same than too very just one two first i you your yours he him his she her hers we us ' +
  'our they them their me my mine itself himself herself themselves yourself something nothing anything everything someone no-one ' +
  'once yet ever even also again back away still').split(' '));
// pozn.: „still“ je ve STOP jako příslovce i přídavné jméno — model ho má mezi oblíbenými; počítá se zvlášť v OBLIBENA níž
const OBLIBENA = ['beneath', 'still', 'thin', 'while', 'unseen'];
const RUNY = new Set(('fehu uruz thurisaz ansuz raidho kenaz gebo wunjo hagalaz nauthiz isa jera eihwaz perth perthro algiz sowilo tiwaz ' +
  'berkana ehwaz mannaz laguz ingwaz othila dagaz blank rune runes').split(' '));

function kmen(w) {
  w = w.toLowerCase().replace(/[’']s$/, '').replace(/[’']/g, '');
  if (w.length > 5) w = w.replace(/(ings|ing|edly|ed|ies|es|ly)$/, '');
  else if (w.length > 3) w = w.replace(/s$/, '');
  return w;
}
function slova(text, vlastniVen) {
  const out = [];
  const vety = String(text).replace(/✦/g, '.').split(/(?<=[.!?])\s+/);
  for (const v of vety) {
    const t = v.match(/[A-Za-z][A-Za-z’'-]*/g) || [];
    t.forEach((w, i) => {
      if (vlastniVen && i > 0 && /^[A-Z]/.test(w)) return;              // vlastní jméno uprostřed věty (runa, jméno člověka)
      const l = w.toLowerCase();
      if (RUNY.has(l)) return;                                            // jméno runy i na začátku věty
      if (STOP.has(l) && !OBLIBENA.includes(l)) return;
      if (l.length < 3) return;
      out.push(l);
    });
  }
  return out;
}
function rozloz(cteni, prompt) {
  const pk = new Set(slova(prompt, false).map(kmen));
  const radky = String(prompt).split('\n');
  const vlastni = new Set(), zeVstupu = new Map();
  for (const w of slova(cteni, true)) {
    const k = kmen(w);
    if (pk.has(k)) {
      if (!zeVstupu.has(w)) {
        const r = radky.find((x) => slova(x, false).map(kmen).includes(k)) || '';
        zeVstupu.set(w, r.trim().slice(0, 40));
      }
    } else vlastni.add(w);
  }
  return { vlastni, zeVstupu };
}

function test() {
  const sel = [];
  const p = 'Open with this picture: The wet log hisses before it catches. Name Kenaz once.';
  const a = rozloz('The wet log hisses where it meets the fire, and grey smoke curls.', p);
  if (a.vlastni.has('log') || a.vlastni.has('hisses')) sel.push('slovo ze vstupu počítané jako vlastní');
  if (!a.vlastni.has('smoke') || !a.vlastni.has('grey')) sel.push('vlastní slovo nechycené');
  const b = rozloz('The wet log hisses.', p.replace('hisses', 'spits'));          // obrácená páka: slovo ze vstupu ubrat
  if (!b.vlastni.has('hisses')) sel.push('obrácená páka: ubrané slovo zůstalo „ze vstupu“');
  const c = rozloz('Kenaz shows the crack, Anna.', 'Name Kenaz once. The crack.');
  if (c.vlastni.has('kenaz') || c.vlastni.has('anna')) sel.push('vlastní jméno počítané jako slovo');
  const d = rozloz('Beneath the ice the water moves.', 'The ice. The water moves.');
  if (!d.vlastni.has('beneath')) sel.push('oblíbené slovo „beneath“ nechycené');
  if (sel.length) { console.log('FAIL co_pridal_model --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  co_pridal_model --test: 5 útoků chyceno');
}

if (process.argv[2] === '--test') { test(); process.exit(0); }
const soubor = process.argv[2];
if (!soubor) { console.error('použití: co_pridal_model.js <soubor.json> [--prah 5] [--top 40]'); process.exit(2); }
const arg = (k, d) => { const i = process.argv.indexOf(k); return i !== -1 ? process.argv[i + 1] : d; };
const PRAH = Number(arg('--prah', 5)), TOP = Number(arg('--top', 40));
const Z = JSON.parse(fs.readFileSync(soubor, 'utf8')).filter((x) => x.text && x.prompt);
const vlastniN = new Map(), vlastniKde = new Map(), radekN = new Map();
let soucetVlastnich = 0;
Z.forEach((x, i) => {
  const { vlastni, zeVstupu } = rozloz(x.text, x.prompt);
  soucetVlastnich += vlastni.size;
  for (const w of vlastni) { vlastniN.set(w, (vlastniN.get(w) || 0) + 1); (vlastniKde.get(w) || vlastniKde.set(w, []).get(w)).push((x.runy || []).join('+') || '?'); }
  for (const r of new Set(zeVstupu.values())) radekN.set(r, (radekN.get(r) || 0) + 1);
});
console.log('čtení se zadáním: ' + Z.length + ' · vlastních slov modelu na čtení (průměr): ' + (soucetVlastnich / Math.max(1, Z.length)).toFixed(1));
console.log('\nSLOVA, KTERÁ MODEL PŘIDAL SÁM (počet čtení · runy) — ⚠ PODEZŘELÉ = od ' + PRAH + ' čtení a aspoň 3 run (zvyk, ne rozvedení jednoho obrazu):');
[...vlastniN.entries()].sort((a, b) => b[1] - a[1]).slice(0, TOP).forEach(([w, n]) => {
  const r = [...new Set(vlastniKde.get(w).join('+').split('+'))].filter((x) => x && x !== '?');
  // Podezřelé = zvyk modelu: ≥ PRAH čtení A aspoň 3 různé runy. Slovo jen u jedné runy je spíš rozvedení toho obrazu než zvyk.
  const podez = n >= PRAH && r.length >= 3;
  console.log((podez ? '  ⚠ ' : '    ') + w.padEnd(16) + String(n).padStart(3) + '   ' + r.length + ' run: ' + r.slice(0, 6).join(', ') + (r.length > 6 ? ' …' : ''));
});
console.log('\nOBLÍBENÁ SLOVA (pro-gpt-gemini oddíl 5): ' + OBLIBENA.map((w) => w + ' ' + (vlastniN.get(w) || 0)).join(' · '));
console.log('\nŘÁDKY ZADÁNÍ, ZE KTERÝCH MODEL BERE SLOVA (počet čtení, začátek řádku):');
[...radekN.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).forEach(([r, n]) => console.log('  ' + String(n).padStart(3) + '  ' + (r || '(nenalezeno)')));
