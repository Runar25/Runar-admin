// T3 — definiční věta (věta 2): D1–D4 (plan-testu.md T3; owner 2026-12-01 „ano, pokračuj s T3“, kostra 2.43). Nic nevolá.
//   T3_SKRYTE=<složka> node docs/eval/2026-11-26-v4-sfery/podklady/testy/t3/zadani_t3.js   → t3/zadani/, t3/mapa.txt, t3/zneni.md (+ skrytá čísla do složky)
// Základ = T2 (třetí osoba, bez úhlu, obraz doslova, THE THIRD LINE). Mění se jen VĚTA 2:
//   D1 definice jako ve v2 (řádek ESSENCE z produkce: „<Runa> <sloveso z losu> …“)
//   D2 definice sféry: táž věta, ale o JEDNÉ stránce runy (sféra = slovo významu obrazu, plan-testu oddíl 0)
//   D3 zákon z obrazu: pravidlo, které obraz ukazuje, bez definice runy (riziko 2026-09-09: 17 % nese prostý význam)
//   D4 dvě strany: dvě podoby téže síly ze zdroje P09 „strany“ (citace z ownerových popisů)
// Věta 3: pevná dvojice druhů na runu (stejná pro D1–D4, ať se D porovnává při stejném pokračování). Hagalaz = právě B1-1 a B2-1, které
// v T2 skončily útěchou (w30, w08) → tady s TĚŽKÝM ZNĚNÍM věty 3 (kostra 2.43: změřit, jestli stačí).
// Konec: víc znění bez společného podstatného jména (T2: „a life“ → „in a life“ 20/36). U těžké runy jen tvary s jednou možností
// (T1: „dvě možnosti“ → útěcha 4/5, jedna možnost 0/1) — změna labu, měří se.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, NL = String.fromCharCode(10);
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.lang = 'en'; S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js']) vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
vm.runInContext('var __seed = 0; Math.random = function () { __seed = (__seed * 1103515245 + 12345) % 2147483648; return __seed / 2147483648; };', S);
const RUNES = vm.runInContext('RUNES', S), IMGS = vm.runInContext('RUNE_IMAGES', S), HEAVY = vm.runInContext('HEAVY_RUNES', S).names;
const P09 = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/data-5-run.json', 'utf8'));
const OBRAZ = {
  Raidho: 'The track bends round the lava and comes back to its line on the other side.',
  Gebo: "After the storm the neighbours dig out each other's doors, first one house, then the other.",
  Hagalaz: 'The river swells overnight and takes with it whatever stood too near the bank.',
};
const TRETI = {   // znění z T2 (t2/zneni.md); pevná dvojice na runu
  Raidho: ['THE THIRD LINE: after the meaning, carry the same law into an ordinary moment at work, lived by someone else — one plain scene, in the third person.',
           'THE THIRD LINE: then let two people in this same scene carry it two different ways, each to its own end; neither is marked as right.'],
  Gebo: ['THE THIRD LINE: then show the same law at work in something else entirely — another object or process from daily life, not from this scene.',
         'THE THIRD LINE: then show what happens in this scene when the force of the rune goes too far.'],
  Hagalaz: ['THE THIRD LINE: after the meaning, carry the same law into an ordinary moment at work, lived by someone else — one plain scene, in the third person.',
            'THE THIRD LINE: then show the same law at work in something else entirely — another object or process from daily life, not from this scene.'],
};
const TEZKE3 = ' Said plainly, without comfort: nothing in it makes the loss smaller.';   // jen těžká runa, věta 3
const KONEC_VSE = [
  'End on one line that offers what this could be for someone now — a possibility, never what is so',
  'End on one line that points, as a possibility only, to where this might be met in ordinary days',   // bez „names“ (S02)
  'End on one line that sets two possibilities side by side, neither marked as right',
  'End on one line that places two ways this could stand next to each other, without choosing',
  'End on one question, asked as something to consider — never about what the reader feels or knows',
  'End on one question that leaves the deciding to whoever hears it, never naming what they feel',
];
const KONEC_TEZKA = [0, 1, 4, 5];   // u těžké runy jen jedna možnost nebo otázka
const D = {
  D1: null,   // produkční řádek ESSENCE beze změny
  D2: (r, sl, side) => 'THE ESSENCE LINE: after the picture, one short line that begins "' + r + ' ' + sl + '" and says what this one side of the rune is — ' + side +
    ' — in plain words a stranger to runes can grasp; this side only, not the whole rune. No invented mechanism, no fate. Never tell the seeker what it means for them.',
  D3: () => 'THE SECOND LINE: after the picture, one short line that states the law the picture shows — what this force does, true wherever it is found — in plain words. ' +   // bez „hold“ (S01)
    'Not a definition of the rune, and not a retelling of the scene. No invented mechanism, no fate.',
  D4: (r, sl, side, a, b) => 'THE SECOND LINE: after the picture, one short line that lets the rune show two sides of the same force — ' + a + '; and ' + b +
    ' — in words of your own, through the picture. No invented mechanism, no fate.',
};
const V4_OBRAZ = (img) => 'THE IMAGE — the reading opens with this sentence, word for word: ' + img + NL +
  'It is the one scene of this reading; no second picture. Keep to what the image shows; a new object, person or event comes in only when the reading needs it.';
const V4_OSOBA_B = '1. Third person: speak of the scene and of the people in it; present tense unless the reading\'s frame says otherwise.';
function sysPrompt() { const r = S.buildSysPrompt(null, 'en').split(NL); const i = r.findIndex((l) => /^1\. Second person, consistent/.test(l)); if (i < 0) throw new Error('Second person'); r[i] = V4_OSOBA_B; return r.join(NL); }
function cteniPrompt(runa, img, d, treti, konec) {
  const u = { name: '', area: '', seeking: '', intention: '', question: '', lifeRune: null };
  const r = S.buildReadingPrompt(u, runa, 'en', null).split(NL);
  const iU = r.findIndex((l) => l.indexOf('READING ANGLE') === 0); if (iU < 0) throw new Error('úhel'); r.splice(iU, 1);
  const iB = r.findIndex((l) => l === 'THE IMAGE'), iO = r.findIndex((l) => l.indexOf('IMAGE — ') === 0);
  if (iB < 0 || iO !== iB + 2) throw new Error('blok obrazu'); r.splice(iB, 3, V4_OBRAZ(img[3]));
  const side = String(img[5]).split('|')[0];
  const iH = r.findIndex((l) => l.indexOf('DRAWN RUNE: ') === 0); r[iH] = 'DRAWN RUNE: ' + runa.n + ' — focus on: ' + side;
  const iE = r.findIndex((l) => l.indexOf('THE ESSENCE LINE') === 0); if (iE < 0) throw new Error('esence');
  const sl = (r[iE].match(new RegExp('begins "' + runa.n + ' ([^"]+)"')) || [])[1] || 'stands for';
  const strany = P09[runa.n].strany.map((x) => x.t);
  if (D[d]) r[iE] = D[d](runa.n, sl, side, strany[0], strany[1]);
  r.splice(iE + 1, 0, treti + (HEAVY.includes(runa.n) ? TEZKE3 : ''));
  const iK = r.findIndex((l) => l.indexOf('End on ') === 0); if (iK < 0) throw new Error('konec');
  r[iK] = konec + (HEAVY.includes(runa.n) ? ' — said plainly, without comfort or softening.' : '.');
  return { text: r.join(NL), sl };
}
fs.mkdirSync(path.join(H, 'zadani'), { recursive: true });
const SCR = process.env.T3_SKRYTE; if (SCR) fs.mkdirSync(SCR, { recursive: true });
const poradi = [];
['Raidho', 'Gebo', 'Hagalaz'].forEach((jm) => Object.keys(D).forEach((d) => [0, 1].forEach((z) => poradi.push([jm, d, z]))));
const perm = poradi.map((_, i) => (i * 5 + 3) % poradi.length);
if (new Set(perm).size !== poradi.length) throw new Error('není permutace');
const mapa = [];
poradi.forEach(([jm, d, z], i) => {
  const runa = RUNES.find((r) => r.n === jm), img = IMGS.find((r) => r[0] === jm && String(r[3]).trim() === OBRAZ[jm]);
  vm.runInContext('__seed = ' + (636363 + i * 7919) + ';', S);
  const kk = HEAVY.includes(jm) ? KONEC_TEZKA[i % KONEC_TEZKA.length] : i % KONEC_VSE.length;
  const c = cteniPrompt(runa, img, d, TRETI[jm][z], KONEC_VSE[kk]);
  const text = '=== SYSTEM ===' + NL + sysPrompt() + NL + NL + '=== ZADÁNÍ ČTENÍ ===' + NL + c.text + NL;
  const jmeno = jm + '-' + d + '-' + (z + 1);
  fs.writeFileSync(path.join(H, 'zadani', jmeno + '.txt'), text);
  const t = 't' + String(perm[i] + 1).padStart(2, '0');
  if (SCR) fs.writeFileSync(path.join(SCR, t + '.txt'), text);
  mapa.push(t + ' ' + jmeno + ' K' + kk + ' ' + c.sl.replace(/\s+/g, '_'));
});
fs.writeFileSync(path.join(H, 'mapa.txt'), mapa.sort().join(NL) + NL);
const SLOVA = JSON.parse(fs.readFileSync(ROOT + '/docs/kostra/slova.json', 'utf8')).slova;
const nove = [D.D2('X', 'stands for', 'side'), D.D3(), D.D4('X', '', '', 'a', 'b'), TEZKE3, ...KONEC_VSE].join(NL);
const zasahy = SLOVA.filter((w) => new RegExp(w.vzor, 'i').test(nove)).map((w) => w.id + ' ' + w.vzor);
fs.writeFileSync(path.join(H, 'zneni.md'), ['# T3 — nová znění (generuje `zadani_t3.js`)', '', '## Věta 2', '- D1 · produkční řádek ESSENCE (sloveso z losu)',
  '- D2 · ' + D.D2('<Runa>', '<sloveso>', '<stránka>'), '- D3 · ' + D.D3(), '- D4 · ' + D.D4('<Runa>', '', '', '<strana A>', '<strana B>'), '',
  '## Věta 3 u těžké runy (navíc)', '- ' + TEZKE3.trim(), '', '## Konec (K0–K5; těžká runa jen K0, K1, K4, K5)', ...KONEC_VSE.map((k, i) => '- K' + i + ' · ' + k), '',
  'Hlídač S01–S15 nad novými kusy: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu')].join(NL) + NL);
console.log('zadání ' + poradi.length + ' · hlídač: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'));
