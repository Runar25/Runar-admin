// zadani_zrcadlo.js — zadání pokusu P26 (CODE-v4, 2027-01-01): čtení z appky + jedna otázka. Jen skládá a vypisuje text, nic nevolá;
// volání je zvlášť v zkouska_zrcadlo.js, aby šlo zadání ukázat ownerovi před zkouškou.
// Otázka je slovo od slova ta, se kterou 2026-12-23 patřila ke čtení 4 z 5 Zrcadel (lab jádra čtení §34); přidaný je jen tvar. Úkol po větách
// (co je dobré · co přijde s tím · co to stojí) tu napřed byl a vypadl: model bere zadání doslova (P25) a vyšla by jedna šablona.
// Model nedostane napětí, jméno runy, vzorové Zrcadlo ani zakázaná slova (H241, H253).
//   node docs/eval/2027-01-01-zkousky-definic/zrcadlo-sol/zadani_zrcadlo.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..', '..', '..');

// Čtení a postava se berou z kódu appky, ne z opisu (§20).
function appka() {
  const c = { document: { getElementById() { return null; } }, console, localStorage: { getItem() { return null; } }, navigator: {} };
  c.window = c; vm.createContext(c);
  for (const f of ['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-utils.js', 'runar-character.js'])
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'v2', f), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  return c;
}

// klíč čtení → číslo řádku psaného Zrcadla v docs/runy/kenaz.zkouseno.md (jen pro slepé srovnání, model ho nedostane)
const CTENI = { konvice: 171, tuzka: 220, ohen: 209, vrchol: 206, lzice: 230 };
// Dvě ramena místo dvou stejných běhů (Gemini 2027-01-01: totéž zadání dvakrát dá skoro stejný text): A = otázka · B = otázka a řádek o ceně.
const RAMENA = ['A', 'B'];
const CENA = 'One of the three shows what it costs, also when it goes well.';

function cteni(c, klic) {
  const obraz = c.RUNE_IMAGES.filter((r) => r[0] === 'Kenaz' && r[12] === klic)[0], v = c.SFERY_VETY.Kenaz[klic];
  if (!obraz || !v) throw new Error('čtení „' + klic + '“ v appce není');
  return [obraz[3], v.v2[0], v.v3, v.v4].join('\n');
}

function zadani(text, rameno) {
  return 'A person has just read this reading:\n\n' + text + '\n\n'
    + 'Leave the picture behind. Where does the same thing happen between people, or inside an ordinary day?\n\n'
    + 'Tell what happens there, all the way the reading went, in three short statements, up to 45 words together. '
    + (rameno === 'B' ? CENA + ' ' : '')
    + 'They are true of anyone, in any part of life, and are not about the person reading.\n\n'
    + 'Return the three statements only.';
}

function psane(klic, napeti) {
  const t = fs.readFileSync(path.join(ROOT, 'docs/runy/kenaz.zkouseno.md'), 'utf8');
  const r = t.split('\n').filter((x) => x.startsWith('| ' + CTENI[klic] + ' | mirror'))[0];
  if (!r || (napeti && r.indexOf(napeti) < 0)) throw new Error('psané Zrcadlo #' + CTENI[klic] + ' není k napětí ' + napeti + ' (čtení ' + klic + ')');
  const m = r.match(/\*([A-Z][^*]{60,})\*/);
  if (!m) throw new Error('psané Zrcadlo #' + CTENI[klic] + ' nenalezeno');
  return m[1];
}

// Postava z appky káže „Second person … you“; Zrcadlo „you“ nemá (H288). Mění se jen tenhle řádek, zbytek je slovo od slova z appky.
const OSOBA = '1. Second person, consistent ("you", "your"); present tense unless the reading\'s frame says otherwise.';
const OSOBA_ZRCADLO = '1. Present tense; speak of people, not to the one who is reading.';
function postava(c) {
  const s = vm.runInContext("buildSysPrompt(null,'en')", c);
  if (!s || s.length < 1000) throw new Error('postava z appky se nenačetla');
  if (s.split(OSOBA).length !== 2) throw new Error('řádek o osobě v postavě z appky nesedí — zadání zkontroluj');
  return s.replace(OSOBA, OSOBA_ZRCADLO);
}

module.exports = { appka, postava, cteni, zadani, psane, CTENI, RAMENA };

if (require.main === module) {
  const c = appka();
  console.log('SYSTEM:\n' + postava(c) + '\n\nUSER, rameno A:\n' + zadani(cteni(c, 'konvice'), 'A') + '\n\nRameno B má navíc: ' + CENA);
  for (const k of Object.keys(CTENI)) { const n = c.SFERY_VETY.Kenaz[k].napeti; console.log('\n== ' + k + ' · napětí ' + n + ' ==\n' + cteni(c, k) + '\n[psané #' + CTENI[k] + '] ' + psane(k, n)); }
}
