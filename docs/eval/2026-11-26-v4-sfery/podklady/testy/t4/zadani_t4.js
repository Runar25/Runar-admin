// T4 — emoce jako tón (před tahem). plan-testu.md T4; owner 2026-12-01 „3. ano, pusť T4“ (kostra 2.46). Nic nevolá.
//   T4_SKRYTE=<složka> node docs/eval/2026-11-26-v4-sfery/podklady/testy/t4/zadani_t4.js   → t4/zadani/, t4/mapa.txt, t4/zneni.md (+ skrytá čísla do složky)
// Základ = T3 se schváleným: věta 2 = D1 (produkční ESSENCE, sloveso z losu; kostra 2.44) · věta 3 z losu B1–B6 (2.43; B4 jen „přes míru“,
// B5 jen „po“, B3 víc znění zdroje; u Raidho s lávou B6 ne — 2.45) · těžká runa: těžké znění ve větě 3 (T3: útěcha 0/8) a konec jen s jednou možností.
// Mění se JEN řada emoce: tíží · napíná · otvírá · bez. Řada = skrytý řádek tónu (3 znění na los, na místě produkčního řádku „co hledá“,
// emoce se nejmenuje — rozbor oddíl 4 bod 5) + sada tvarů konce (jako SEEK_SHAPE ve v2). Humor jen „otvírá“, ne u těžké runy (lab v3 krok 38).
// Věta 3 je pro danou runu a číslo čtení STEJNÁ ve všech řadách — rozdíl mezi řadami nese jen tón a konec.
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
const SEEKS = vm.runInContext('SEEKS', S);
const P09 = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/data-5-run.json', 'utf8'));
const OBRAZ = {
  Raidho: 'The track bends round the lava and comes back to its line on the other side.',
  Gebo: "After the storm the neighbours dig out each other's doors, first one house, then the other.",
  Hagalaz: 'The river swells overnight and takes with it whatever stood too near the bank.',
};
// B3 — víc znění zdroje (P09, citace z ownerových popisů); Hagalaz bez „přehlížené stránky“ (= útěcha)
const ZDROJ3 = {
  Raidho: [P09.Raidho.zlom.t, P09.Raidho.strany[1].t],
  Gebo: [P09.Gebo.zlom.t, P09.Gebo.strany[0].t, P09.Gebo.strany[1].t],
  Hagalaz: [P09.Hagalaz.strany[0].t, P09.Hagalaz.strany[1].t],
};
const DRUHY = {   // znění z T2 (t2/zneni.md); B4 a B5 jen schválená polovina
  B1: ['THE THIRD LINE: after the meaning, carry the same law into an ordinary moment at work, lived by someone else — one plain scene, in the third person.',
       'THE THIRD LINE: then let the same law show in an ordinary moment between friends — someone else\'s, told plainly in the third person.'],
  B2: ['THE THIRD LINE: then show the same law at work in something else entirely — another object or process from daily life, not from this scene.',
       'THE THIRD LINE: then let one plain thing from another part of daily life obey the same law, outside this scene.'],
  B3: ['THE THIRD LINE: then let the reading come to rest on this side of the rune: {N}. In words of your own, through the scene.',
       'THE THIRD LINE: the third sentence turns to this side of the rune: {N}. Say it through the scene, in words of your own.'],
  B4: ['THE THIRD LINE: then show what happens in this scene when the force of the rune goes too far.'],
  B5: ['THE THIRD LINE: then show the same place a while after — what the rune\'s force has left.'],
  B6: ['THE THIRD LINE: then let two people in this same scene carry it two different ways, each to its own end; neither is marked as right.',
       'THE THIRD LINE: then give the scene two people who meet the same thing differently, with no verdict between them.'],
};
const BEZ_B6 = ['Raidho'];   // kostra 2.45 — obraz se stezkou kolem lávy
const TEZKE3 = ' Said plainly, without comfort: nothing in it makes the loss smaller.';
// Skrytý řádek tónu — bez slova emoce, bez S01–S15; 3 znění na řadu (S15: jedno pevné znění = formule na stejném místě)
const TON = {
  tizi: ['Speak slowly and plainly here; short words, no cheer, room left between them.',
         'Let the reading move at a walking pace, unhurried and spare, without brightening anything.',
         'Keep the voice low and steady; nothing hurried, nothing made lighter than it is.'],
  napina: ['Keep the reading taut and direct; every word close to the point, nothing wasted.',
           'Speak briskly and straight; short clauses, with no slack and no lecture.',
           'Let the voice stay close and plain-spoken, moving quickly from one thing to the next.'],
  otvira: ['Let the reading breathe; a light step and a little curiosity about what comes next.',
           'Speak with an easy warmth and an interest in where the scene might lead.',
           'Keep the voice light and open, unhurried, glad of the scene.'],
};
const HUMOR = ' A touch of dry humour is allowed here, never at the reader\'s expense.';   // lab v3 krok 38 (owner „to by šlo“)
// Tvary konce: J jedna možnost · D dvě možnosti · N napětí (dvě věci naráz) · Q otázka. Každý tvar 2 znění, cíl pokaždé jinými slovy
// (T3: „for someone now“ → „For someone now, …“ 3/4 — slovo cíle se vrací, proto žádné společné).
const KONEC = {
  J1: 'End on one line that turns the scene toward an ordinary life as one possibility, never as what is so',
  J2: 'End on one line that lets the same law step out of the scene into everyday living — offered as possible, not as fact',
  D1: 'End on one line that sets two possibilities side by side, neither marked as right',
  D2: 'End on one line that places two ways this could stand next to each other, without choosing',
  N1: 'End on one line where two things pull against each other at once and stay unresolved — possible, never certain',
  N2: 'End on one line that leaves two pulls standing together, neither winning, nothing decided',
  Q1: 'End on one question, asked as something to consider — never about what the reader feels or knows',
  Q2: 'End on one question that leaves the deciding to whoever hears it, never naming what they feel',
};
const RADA_KONEC = { tizi: ['J1', 'J2'], napina: ['N1', 'N2', 'D1'], otvira: ['Q1', 'Q2', 'D2'], bez: Object.keys(KONEC) };
const TEZKA_OK = (k) => /^[JQ]/.test(k);   // těžká runa: jen jedna možnost nebo otázka (T1: dvě možnosti → útěcha 4/5)
const V4_OBRAZ = (img) => 'THE IMAGE — the reading opens with this sentence, word for word: ' + img + NL +
  'It is the one scene of this reading; no second picture. Keep to what the image shows; a new object, person or event comes in only when the reading needs it.';
const V4_OSOBA_B = '1. Third person: speak of the scene and of the people in it; present tense unless the reading\'s frame says otherwise.';
function sysPrompt() { const r = S.buildSysPrompt(null, 'en').split(NL); const i = r.findIndex((l) => /^1\. Second person, consistent/.test(l)); if (i < 0) throw new Error('Second person'); r[i] = V4_OSOBA_B; return r.join(NL); }
const SEEK_RADEK = 'Let the rune lead where it will; do not force a purpose.';   // produkční řádek pro SEEKS.en[0] — místo, kam přijde tón
function cteniPrompt(runa, img, treti, ton, konec) {
  const u = { name: '', area: '', seeking: ton ? SEEKS.en[0] : '', intention: '', question: '', lifeRune: null };
  const r = S.buildReadingPrompt(u, runa, 'en', null).split(NL);
  const iU = r.findIndex((l) => l.indexOf('READING ANGLE') === 0); if (iU < 0) throw new Error('úhel'); r.splice(iU, 1);
  const iB = r.findIndex((l) => l === 'THE IMAGE'), iO = r.findIndex((l) => l.indexOf('IMAGE — ') === 0);
  if (iB < 0 || iO !== iB + 2) throw new Error('blok obrazu'); r.splice(iB, 3, V4_OBRAZ(img[3]));
  const side = String(img[5]).split('|')[0];
  const iH = r.findIndex((l) => l.indexOf('DRAWN RUNE: ') === 0); r[iH] = 'DRAWN RUNE: ' + runa.n + ' — focus on: ' + side;
  const iE = r.findIndex((l) => l.indexOf('THE ESSENCE LINE') === 0); if (iE < 0) throw new Error('esence');
  const sl = (r[iE].match(new RegExp('begins "' + runa.n + ' ([^"]+)"')) || [])[1] || '?';
  r.splice(iE + 1, 0, treti + (HEAVY.includes(runa.n) ? TEZKE3 : ''));
  if (ton) { const iS = r.indexOf(SEEK_RADEK); if (iS < 0) throw new Error('řádek co hledá'); r[iS] = ton; }
  else if (r.indexOf(SEEK_RADEK) >= 0) throw new Error('řádek co hledá bez tónu');
  const iK = r.findIndex((l) => l.indexOf('End on ') === 0); if (iK < 0) throw new Error('konec');
  r[iK] = KONEC[konec] + (HEAVY.includes(runa.n) ? ' — said plainly, without comfort or softening.' : '.');
  const t = r.join(NL); if (/undefined|\[object/.test(t)) throw new Error('rozbitý vstup');
  return { text: t, sl };
}
// Los věty 3 na runu a číslo čtení (stejný ve všech řadách): dva různé druhy
let sd = 424242; const rnd = () => { sd = (sd * 1103515245 + 12345) % 2147483648; return sd / 2147483648; };
const TRETI = {};
for (const jm of ['Raidho', 'Gebo', 'Hagalaz']) {
  const druhy = Object.keys(DRUHY).filter((d) => !(d === 'B6' && BEZ_B6.includes(jm)));
  const a = druhy[Math.floor(rnd() * druhy.length)]; let b; do { b = druhy[Math.floor(rnd() * druhy.length)]; } while (b === a);
  TRETI[jm] = [a, b].map((d) => { const z = Math.floor(rnd() * DRUHY[d].length); let t = DRUHY[d][z], n = '';
    if (d === 'B3') { n = ZDROJ3[jm][Math.floor(rnd() * ZDROJ3[jm].length)]; t = t.replace('{N}', n); }
    return { d: d + '-' + (z + 1), t }; });
}
const RADY = ['tizi', 'napina', 'otvira', 'bez'];
fs.mkdirSync(path.join(H, 'zadani'), { recursive: true });
const SCR = process.env.T4_SKRYTE; if (SCR) fs.mkdirSync(SCR, { recursive: true });
const poradi = [];
['Raidho', 'Gebo', 'Hagalaz'].forEach((jm) => RADY.forEach((rd) => [0, 1].forEach((z) => poradi.push([jm, rd, z]))));
const perm = poradi.map((_, i) => (i * 7 + 5) % poradi.length);
if (new Set(perm).size !== poradi.length) throw new Error('není permutace');
const mapa = [];
poradi.forEach(([jm, rd, z], i) => {
  const runa = RUNES.find((r) => r.n === jm), img = IMGS.find((r) => r[0] === jm && String(r[3]).trim() === OBRAZ[jm]);
  if (!img) throw new Error('obraz ' + jm);
  vm.runInContext('__seed = ' + (515151 + i * 7919) + ';', S);
  const tezka = HEAVY.includes(jm);
  let ks = RADA_KONEC[rd].filter((k) => !tezka || TEZKA_OK(k)); if (!ks.length) ks = ['J1', 'J2'];   // napíná u těžké runy → jedna možnost
  const ri = ['Raidho', 'Gebo', 'Hagalaz'].indexOf(jm); const konec = ks[(ri + z) % ks.length];
  const humor = rd === 'otvira' && !tezka && z === 0;
  const ton = rd === 'bez' ? '' : TON[rd][(ri + z) % 3] + (humor ? HUMOR : '');
  const c = cteniPrompt(runa, img, TRETI[jm][z].t, ton, konec);
  const text = '=== SYSTEM ===' + NL + sysPrompt() + NL + NL + '=== ZADÁNÍ ČTENÍ ===' + NL + c.text + NL;
  const jmeno = jm + '-' + rd + '-' + (z + 1);
  fs.writeFileSync(path.join(H, 'zadani', jmeno + '.txt'), text);
  const t = 't' + String(perm[i] + 1).padStart(2, '0');
  if (SCR) fs.writeFileSync(path.join(SCR, t + '.txt'), text);
  mapa.push([t, jmeno, TRETI[jm][z].d, konec, ton ? 'ton' + TON[rd].indexOf(ton.replace(HUMOR, '')) : '-', humor ? 'humor' : '-', c.sl.replace(/\s+/g, '_')].join(' '));
});
fs.writeFileSync(path.join(H, 'mapa.txt'), mapa.sort().join(NL) + NL);
const SLOVA = JSON.parse(fs.readFileSync(ROOT + '/docs/kostra/slova.json', 'utf8')).slova;
const nove = [...Object.values(TON).flat(), HUMOR, ...Object.values(KONEC)].join(NL);
const zasahy = SLOVA.filter((w) => new RegExp(w.vzor, 'i').test(nove)).map((w) => w.id + ' ' + w.vzor);
const NAZEV = { tizi: 'tíží', napina: 'napíná', otvira: 'otvírá', bez: 'bez emoce' };
fs.writeFileSync(path.join(H, 'zneni.md'), ['# T4 — znění (generuje `zadani_t4.js`)', '',
  '## Skrytý řádek tónu (na místě řádku „co hledá“; 3 znění na řadu)', ...['tizi', 'napina', 'otvira'].flatMap((rd) => TON[rd].map((t, i) => '- ' + NAZEV[rd] + ' ' + i + ' · ' + t)),
  '- humor (jen otvírá, ne těžká runa, čtení 1) · ' + HUMOR.trim(), '',
  '## Tvary konce', ...Object.entries(KONEC).map(([k, v]) => '- ' + k + ' · ' + v), '',
  '## Řada → tvary konce (těžká runa jen J a Q)', ...RADY.map((rd) => '- ' + NAZEV[rd] + ': ' + RADA_KONEC[rd].join(', ')), '',
  '## Věta 3 z losu (stejná ve všech řadách)', ...Object.entries(TRETI).flatMap(([jm, a]) => a.map((x, z) => '- ' + jm + ' ' + (z + 1) + ' · ' + x.d + ' · ' + x.t)), '',
  'Hlídač S01–S15 nad novými kusy: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu')].join(NL) + NL);
console.log('zadání ' + poradi.length + ' · věta 3: ' + Object.entries(TRETI).map(([k, a]) => k + ' ' + a.map((x) => x.d).join('/')).join(' · ') + ' · hlídač: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'));
