// T2 — jeden obraz, víc pokračování (plan-testu.md T2; owner 2026-12-01 „pusť to. Všechno děláme jen tady, žádné volání API“). Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t2/zadani_t2.js   → t2/zadani/<runa>-<druh>-<zneni>.txt + t2/zneni.md + skrytá čísla (scratchpad)
// Základ = T1 rameno B (charakter: „Third person …“), bez úhlu, obraz doslova. Mění se jen VSTUP VĚTY 3 (druh B1–B6 × 2 znění).
// Proti T1 opraveno podle toho, co víme o solu (owner 2026-12-01: „právě proto máš využít, co víme z v2, co sol opakuje“):
//   1. z bloku obrazu pryč „takes it one step on“ — v T1 z toho vyšlo „By morning …“ 6/6 u Hagalazu (pokyn → formule, S15)
//   2. konec bez doslovného „this may be“ (v2 ENDING_OPEN „names what this may be“): T1 11/18 začalo „This may be“; u solu (v2 data,
//      339 čtení) začíná „(jméno), this may / This may be“ ~10 % a „may be“ je v poslední větě 52 % → znění konce bez té trojice, 3 tvary na los
//   3. konec mluví o „a life“, ne „the seeker's life“ (v T1 táhlo „in the seeker's life“ k oslovení)
//   4. pokyny druhů jako ZDROJ, bez vzorové věty (S10, S11); každý druh 2 znění (S15 — jedno pevné znění dělá formuli na stejném místě)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, NL = String.fromCharCode(10);
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.lang = 'en'; S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js']) vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
vm.runInContext('var __seed = 0; Math.random = function () { __seed = (__seed * 1103515245 + 12345) % 2147483648; return __seed / 2147483648; };', S);
const RUNES = vm.runInContext('RUNES', S), IMGS = vm.runInContext('RUNE_IMAGES', S);
const P09 = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/data-5-run.json', 'utf8'));

// Jeden obraz na runu (knihovna/obrazy.json, nejlepší dostupný; Raidho jen C — chybí pohyb, owner 2026-12-01 k mohylám: fakta musí sedět)
const OBRAZ = {
  Raidho: 'The track bends round the lava and comes back to its line on the other side.',
  Gebo: "After the storm the neighbours dig out each other's doors, first one house, then the other.",
  Hagalaz: 'The river swells overnight and takes with it whatever stood too near the bank.',
};
// P09 (data úhlů pohledu, citace z ownerových popisů): Hagalaz NE „přehlížená stránka“ (= útěcha J5, jako vyřazený strom s kořeny)
const NAPETI = { Raidho: P09.Raidho.zlom.t, Gebo: P09.Gebo.zlom.t, Hagalaz: P09.Hagalaz.strany[1].t };
const DRUHY = {
  B1: ['THE THIRD LINE: after the meaning, carry the same law into an ordinary moment at work, lived by someone else — one plain scene, in the third person.',
       'THE THIRD LINE: then let the same law show in an ordinary moment between friends — someone else\'s, told plainly in the third person.'],
  B2: ['THE THIRD LINE: then show the same law at work in something else entirely — another object or process from daily life, not from this scene.',
       'THE THIRD LINE: then let one plain thing from another part of daily life obey the same law, outside this scene.'],
  B3: ['THE THIRD LINE: then let the reading come to rest on this side of the rune: {N}. In words of your own, through the scene.',
       'THE THIRD LINE: the third sentence turns to this side of the rune: {N}. Say it through the scene, in words of your own.'],
  B4: ['THE THIRD LINE: then show what this scene would be without the force of the rune.',
       'THE THIRD LINE: then show what happens in this scene when the force of the rune goes too far.'],
  B5: ['THE THIRD LINE: then show the moment just before the image — what was there before the rune\'s force came in.',
       'THE THIRD LINE: then show the same place a while after — what the rune\'s force has left.'],
  B6: ['THE THIRD LINE: then let two people in this same scene carry it two different ways, each to its own end; neither is marked as right.',
       'THE THIRD LINE: then give the scene two people who meet the same thing differently, with no verdict between them.'],
};
const KONEC = [
  'End on one line that offers what the scene could be in a life — a possibility, never what is so',   // bez „holds“ (S01)
  'End on one line that sets two possibilities for a life side by side, neither marked as right',
  'End on one question about a life, asked as something to consider — never about what the reader feels or knows',
];
const HEAVY = vm.runInContext('HEAVY_RUNES', S).names;
const V4_OBRAZ = (img) => 'THE IMAGE — the reading opens with this sentence, word for word: ' + img + NL +
  'It is the one scene of this reading; no second picture. Keep to what the image shows; a new object, person or event comes in only when the reading needs it.';
const V4_OSOBA_B = '1. Third person: speak of the scene and of the people in it; present tense unless the reading\'s frame says otherwise.';

function sysPrompt() {
  const r = S.buildSysPrompt(null, 'en').split(NL);
  const i = r.findIndex((l) => /^1\. Second person, consistent/.test(l));
  if (i < 0) throw new Error('řádka „Second person“ nenalezena'); r[i] = V4_OSOBA_B; return r.join(NL);
}
function cteniPrompt(runa, img, treti, konec) {
  const u = { name: '', area: '', seeking: '', intention: '', question: '', lifeRune: null };
  const r = S.buildReadingPrompt(u, runa, 'en', null).split(NL);
  const iU = r.findIndex((l) => l.indexOf('READING ANGLE') === 0); if (iU < 0) throw new Error('úhel'); r.splice(iU, 1);
  const iB = r.findIndex((l) => l === 'THE IMAGE'), iO = r.findIndex((l) => l.indexOf('IMAGE — ') === 0);
  if (iB < 0 || iO !== iB + 2) throw new Error('blok obrazu'); r.splice(iB, 3, V4_OBRAZ(img[3]));
  const iH = r.findIndex((l) => l.indexOf('DRAWN RUNE: ') === 0); r[iH] = 'DRAWN RUNE: ' + runa.n + ' — focus on: ' + String(img[5]).split('|')[0];
  const iE = r.findIndex((l) => l.indexOf('THE ESSENCE LINE') === 0); r.splice(iE + 1, 0, treti);
  const iK = r.findIndex((l) => l.indexOf('End on ') === 0); if (iK < 0) throw new Error('konec');
  r[iK] = konec + (HEAVY.includes(runa.n) ? ' — said plainly, without comfort or softening.' : '.');
  return r.join(NL);
}
fs.mkdirSync(path.join(H, 'zadani'), { recursive: true });
const SCR = process.env.T2_SKRYTE;   // složka pro pisatele: skrytá čísla w01…, bez runy a druhu v názvu
if (SCR) fs.mkdirSync(SCR, { recursive: true });
const zaznam = [], mapa = [];
let n = 0;
const poradi = [];
['Raidho', 'Gebo', 'Hagalaz'].forEach((jm) => Object.keys(DRUHY).forEach((d) => [0, 1].forEach((z) => poradi.push([jm, d, z]))));
const perm = poradi.map((_, i) => (i * 7 + 5) % poradi.length);   // promíchání skrytých čísel (pevné)
if (new Set(perm).size !== poradi.length) throw new Error('není permutace');
poradi.forEach(([jm, d, z], i) => {
  const runa = RUNES.find((r) => r.n === jm), img = IMGS.find((r) => r[0] === jm && String(r[3]).trim() === OBRAZ[jm]);
  if (!img) throw new Error(jm + ': obraz není v bance');
  vm.runInContext('__seed = ' + (515151 + i * 7919) + ';', S);
  const treti = DRUHY[d][z].replace('{N}', NAPETI[jm]), konec = KONEC[i % 3];
  const text = '=== SYSTEM ===' + NL + sysPrompt() + NL + NL + '=== ZADÁNÍ ČTENÍ ===' + NL + cteniPrompt(runa, img, treti, konec) + NL;
  const jmeno = jm + '-' + d + '-' + (z + 1);
  fs.writeFileSync(path.join(H, 'zadani', jmeno + '.txt'), text);
  const w = 'w' + String(perm[i] + 1).padStart(2, '0');
  if (SCR) fs.writeFileSync(path.join(SCR, w + '.txt'), text);
  mapa.push(w + ' ' + jmeno + ' K' + (i % 3)); n++;
});
fs.writeFileSync(path.join(H, 'mapa.txt'), mapa.sort().join(NL) + NL);
const SLOVA = JSON.parse(fs.readFileSync(ROOT + '/docs/kostra/slova.json', 'utf8')).slova;
const nove = [...Object.values(DRUHY).flat(), ...KONEC, V4_OBRAZ('<obraz>')].join(NL);
const zasahy = SLOVA.filter((w) => new RegExp(w.vzor, 'i').test(nove)).map((w) => w.id + ' ' + w.vzor);
fs.writeFileSync(path.join(H, 'zneni.md'), ['# T2 — nová znění v zadání (generuje `zadani_t2.js`)', '', '## Věta 3 — druhy (2 znění)',
  ...Object.entries(DRUHY).map(([k, v]) => '- **' + k + '** · ' + v.join(NL + '  · ')), '', '## Konec (3 tvary na los, u těžké runy + „said plainly, without comfort or softening“)',
  ...KONEC.map((k, i) => '- K' + i + ' · ' + k), '', '## Napětí runy (B3, data P09)', ...Object.entries(NAPETI).map(([k, v]) => '- ' + k + ': ' + v), '',
  'Hlídač S01–S15 nad novými kusy: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu')].join(NL) + NL);
console.log('zadání ' + n + ' · hlídač: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'));
