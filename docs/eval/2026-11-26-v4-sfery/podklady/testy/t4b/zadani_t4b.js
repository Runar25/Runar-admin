// T4b — oprava konců (owner 2026-12-02: „5. tón vynechej, emoci jako tvar konců. 6. ano“ = napřed opravit konce, pak T5). Nic nevolá.
//   T4B_SKRYTE=<složka> node docs/eval/2026-11-26-v4-sfery/podklady/testy/t4b/zadani_t4b.js   → t4b/zadani/, t4b/mapa.txt, t4b/zneni.md (+ skrytá čísla)
// Základ = T4 (věta 2 D1, věta 3 z losu — STEJNÝ los jako v T4, ať se porovnává jen konec), ale:
//   1. BEZ řádku tónu (kostra 2.47) — zároveň obrácená páka k T4: trefa řady slepými soudci se porovná s T4 (12 a 11 z 24);
//   2. tvar J (jedna možnost) má 4 nová znění BEZ přirovnání k životu — T4: „turn the scene toward an ordinary life“ / „everyday living“
//      → „… can go that way / the same way“ 9/11 a „ordinary …“ 6/11 (formule z požadavku na přirovnání, RUNAR_DESIGN „Slova“ bod 4);
//   3. otázka těžké runy jen na to, co padá — T4: otázka u Hagalazu v řadě otvírá se stočila k obnově (t09, útěcha, oba soudci); souběžně
//      s produkcí (DECISIONS 2026-12-01 (4): do zadání jen první půlka otázky runy „what is falling …?“).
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
const OBRAZ = {
  Raidho: 'The track bends round the lava and comes back to its line on the other side.',
  Gebo: "After the storm the neighbours dig out each other's doors, first one house, then the other.",
  Hagalaz: 'The river swells overnight and takes with it whatever stood too near the bank.',
};
// Věta 3 = přesně los T4 (t4/zneni.md „Věta 3 z losu“), ať se mění jen konec
const TRETI = {
  Raidho: ['THE THIRD LINE: then show the same place a while after — what the rune\'s force has left.',
           'THE THIRD LINE: then show what happens in this scene when the force of the rune goes too far.'],
  Gebo: ['THE THIRD LINE: then give the scene two people who meet the same thing differently, with no verdict between them.',
         'THE THIRD LINE: then let one plain thing from another part of daily life obey the same law, outside this scene.'],
  Hagalaz: ['THE THIRD LINE: then give the scene two people who meet the same thing differently, with no verdict between them.',
            'THE THIRD LINE: then let the reading come to rest on this side of the rune: the moment when it is no longer possible to go on exactly as before. In words of your own, through the scene.'],
};
const TEZKE3 = ' Said plainly, without comfort: nothing in it makes the loss smaller.';
const KONEC = {
  // J — jedna možnost: 4 znění, žádné nežádá přirovnání („the same way“), žádné nemá slovo cíle, které by se vrátilo (ordinary, everyday, life)
  J1: 'End on one line with a single moment, somewhere else entirely, where this might be met — a possibility, never a claim about the reader',
  J2: 'End on one plain line that leaves the scene and gives one possible face of it in a person\'s days, never what is so',
  J3: 'End on one line that says what this could be, offered and not asserted, in words that do not come from the scene',
  J4: 'End on one short line, offered as possible, that carries the law of the scene one step beyond it',
  D1: 'End on one line that sets two possibilities side by side, neither marked as right',
  D2: 'End on one line that places two ways this could stand next to each other, without choosing',
  N1: 'End on one line where two things pull against each other at once and stay unresolved — possible, never certain',
  N2: 'End on one line that leaves two pulls standing together, neither winning, nothing decided',
  Q1: 'End on one question, asked as something to consider — never about what the reader feels or knows',
  Q2: 'End on one question that leaves the deciding to whoever hears it, never naming what they feel',
  // těžká runa: otázka jen na to, co padá (ne na to, co zůstane nebo co se postaví)
  QT1: 'End on one question about what is falling now — asked plainly, not about what comes after',
  QT2: 'End on one question that stays with what is being lost, asked as something to consider, nothing after it',
};
const RADA_KONEC = { tizi: ['J1', 'J2', 'J3', 'J4'], napina: ['N1', 'N2', 'D1'], otvira: ['Q1', 'Q2', 'D2'], bez: ['J1', 'J2', 'J3', 'J4', 'D1', 'D2', 'N1', 'N2', 'Q1', 'Q2'] };
const TEZKA_KONEC = { tizi: ['J1', 'J2', 'J3', 'J4'], napina: ['J1', 'J2', 'J3', 'J4'], otvira: ['QT1', 'QT2'], bez: ['J1', 'J3', 'QT1', 'QT2'] };
const V4_OBRAZ = (img) => 'THE IMAGE — the reading opens with this sentence, word for word: ' + img + NL +
  'It is the one scene of this reading; no second picture. Keep to what the image shows; a new object, person or event comes in only when the reading needs it.';
const V4_OSOBA_B = '1. Third person: speak of the scene and of the people in it; present tense unless the reading\'s frame says otherwise.';
function sysPrompt() { const r = S.buildSysPrompt(null, 'en').split(NL); const i = r.findIndex((l) => /^1\. Second person, consistent/.test(l)); if (i < 0) throw new Error('Second person'); r[i] = V4_OSOBA_B; return r.join(NL); }
function cteniPrompt(runa, img, treti, konec) {
  const u = { name: '', area: '', seeking: '', intention: '', question: '', lifeRune: null };
  const r = S.buildReadingPrompt(u, runa, 'en', null).split(NL);
  const iU = r.findIndex((l) => l.indexOf('READING ANGLE') === 0); if (iU < 0) throw new Error('úhel'); r.splice(iU, 1);
  const iB = r.findIndex((l) => l === 'THE IMAGE'), iO = r.findIndex((l) => l.indexOf('IMAGE — ') === 0);
  if (iB < 0 || iO !== iB + 2) throw new Error('blok obrazu'); r.splice(iB, 3, V4_OBRAZ(img[3]));
  const side = String(img[5]).split('|')[0];
  const iH = r.findIndex((l) => l.indexOf('DRAWN RUNE: ') === 0); r[iH] = 'DRAWN RUNE: ' + runa.n + ' — focus on: ' + side;
  const iE = r.findIndex((l) => l.indexOf('THE ESSENCE LINE') === 0); if (iE < 0) throw new Error('esence');
  const sl = (r[iE].match(new RegExp('begins "' + runa.n + ' ([^"]+)"')) || [])[1] || '?';
  r.splice(iE + 1, 0, treti + (HEAVY.includes(runa.n) ? TEZKE3 : ''));
  const iK = r.findIndex((l) => l.indexOf('End on ') === 0); if (iK < 0) throw new Error('konec');
  r[iK] = KONEC[konec] + (HEAVY.includes(runa.n) ? ' — said plainly, without comfort or softening.' : '.');
  const t = r.join(NL); if (/undefined|\[object/.test(t)) throw new Error('rozbitý vstup');
  return { text: t, sl };
}
const RADY = ['tizi', 'napina', 'otvira', 'bez'];
fs.mkdirSync(path.join(H, 'zadani'), { recursive: true });
const SCR = process.env.T4B_SKRYTE; if (SCR) fs.mkdirSync(SCR, { recursive: true });
const poradi = [];
['Raidho', 'Gebo', 'Hagalaz'].forEach((jm) => RADY.forEach((rd) => [0, 1].forEach((z) => poradi.push([jm, rd, z]))));
const perm = poradi.map((_, i) => (i * 11 + 7) % poradi.length);
if (new Set(perm).size !== poradi.length) throw new Error('není permutace');
const mapa = [];
poradi.forEach(([jm, rd, z], i) => {
  const runa = RUNES.find((r) => r.n === jm), img = IMGS.find((r) => r[0] === jm && String(r[3]).trim() === OBRAZ[jm]);
  if (!img) throw new Error('obraz ' + jm);
  vm.runInContext('__seed = ' + (515151 + i * 7919) + ';', S);   // týž seed jako T4 → týž los slovesa věty 2
  const ri = ['Raidho', 'Gebo', 'Hagalaz'].indexOf(jm);
  const ks = (HEAVY.includes(jm) ? TEZKA_KONEC : RADA_KONEC)[rd];
  const konec = ks[(ri * 2 + z) % ks.length];
  const c = cteniPrompt(runa, img, TRETI[jm][z], konec);
  const text = '=== SYSTEM ===' + NL + sysPrompt() + NL + NL + '=== ZADÁNÍ ČTENÍ ===' + NL + c.text + NL;
  const jmeno = jm + '-' + rd + '-' + (z + 1);
  fs.writeFileSync(path.join(H, 'zadani', jmeno + '.txt'), text);
  const t = 'u' + String(perm[i] + 1).padStart(2, '0');
  if (SCR) fs.writeFileSync(path.join(SCR, t + '.txt'), text);
  mapa.push([t, jmeno, konec, c.sl.replace(/\s+/g, '_')].join(' '));
});
fs.writeFileSync(path.join(H, 'mapa.txt'), mapa.sort().join(NL) + NL);
const SLOVA = JSON.parse(fs.readFileSync(ROOT + '/docs/kostra/slova.json', 'utf8')).slova;
const nove = Object.values(KONEC).join(NL);
const zasahy = SLOVA.filter((w) => new RegExp(w.vzor, 'i').test(nove)).map((w) => w.id + ' ' + w.vzor);
const NAZEV = { tizi: 'tíží', napina: 'napíná', otvira: 'otvírá', bez: 'bez emoce' };
fs.writeFileSync(path.join(H, 'zneni.md'), ['# T4b — znění konců (generuje `zadani_t4b.js`); řádek tónu není', '',
  '## Tvary konce', ...Object.entries(KONEC).map(([k, v]) => '- ' + k + ' · ' + v), '',
  '## Řada → tvary (lehká runa · těžká runa)', ...RADY.map((rd) => '- ' + NAZEV[rd] + ': ' + RADA_KONEC[rd].join(', ') + ' · ' + TEZKA_KONEC[rd].join(', ')), '',
  'Hlídač S01–S15 nad novými kusy: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu')].join(NL) + NL);
console.log('zadání ' + poradi.length + ' · hlídač: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'));
