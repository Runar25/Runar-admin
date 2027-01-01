// T0a (plan-testu.md, 2026-11-28, CODE-read): zadání V4 pro T1 — postavené PRODUKČNÍ cestou v2 (buildSysPrompt, buildReadingPrompt přes vm,
// seedovaný Math.random) a změněné jen v kusech, které V4 mění. Nic nevolá (owner 2026-11-28: „první testy určitě tady bez volání API“).
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t0/zadani_v4.js        → t0/zadani/<runa>-<obraz>-<rameno>.txt + t0/slova-kontrola.txt
// Změny proti v2 (kostra-v4.md 2.27–2.29):
//   1. bez úhlu otevření (řádka READING ANGLE pryč — tentýž postup jako scripts/utils/gen_direct.js odeberUhel)
//   2. blok THE IMAGE + řádka IMAGE → obraz zazní doslova jako první věta (ve v2 je „zdroj“, aby se NEopisoval; ve V4 má zůstat)
//   3. charakter, řádka 1 „Second person, consistent“: rameno A pryč · B třetí osoba · C beze změny (obrácená páka, §25)
//   4. bez oblasti, hledání, času a jména (ve V4 nejsou; hledání do Asku)
// Obraz: z banky v2 jen obrazy bez „you/your“ (obraz zazní doslova a čtení má být ve 3. osobě), dva první v pořadí banky.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, NL = String.fromCharCode(10);
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.lang = 'en';
S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js'])
  vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
vm.runInContext('var __seed = 0; Math.random = function () { __seed = (__seed * 1103515245 + 12345) % 2147483648; return __seed / 2147483648; };', S);
const preseed = (i) => vm.runInContext('__seed = ' + (424242 + i * 7919) + ';', S);

const RUNY = ['Raidho', 'Gebo', 'Hagalaz'];
const VYBER = {   // t0/vyber.md (T0b, 2026-11-28) — Gebo má jen dva dobré obrazy bez „you“
  Raidho: ['The track bends round the lava and comes back to its line on the other side.', 'On the old route over the mountain heath, each cairn can be seen from the last.'],
  Gebo: ["After the storm the neighbours dig out each other's doors, first one house, then the other.", 'One hand holds something out, and the other receives it.'],
  Hagalaz: ['The river swells overnight and takes with it whatever stood too near the bank.', 'In the night the gale tore the old fence down, and the field lies open.'],
};
const RUNES = vm.runInContext('RUNES', S), IMGS = vm.runInContext('RUNE_IMAGES', S);

// ── nové kusy V4 (EN). Každé slovo prošlo otázkou „vadilo by mi ve čtení doslova?“ (RUNAR_DESIGN „Slova“); hlídač S01–S15 níž.
const V4_OBRAZ = (img) => [
  'THE IMAGE — the reading opens with this sentence, word for word: ' + img,
  'It is the one scene of this reading. What follows stays inside this scene and takes it one step on; no second picture. Keep to what the ' +
  'image shows; a new object, person or event comes in only when the reading needs it.',
].join(NL);
const V4_OSOBA_B = '1. Third person: speak of the scene and of the people in it; present tense unless the reading\'s frame says otherwise.';
const RAMENA = { A: 'řádka o osobě pryč', B: 'třetí osoba', C: 'v2 beze změny (druhá osoba)' };

function sysPrompt(rameno) {
  const s = S.buildSysPrompt(null, 'en');
  const radky = s.split(NL);
  const i = radky.findIndex((l) => /^1\. Second person, consistent/.test(l));
  if (i < 0) throw new Error('řádka „Second person“ v charakteru nenalezena — charakter se změnil, uprav skript');
  if (rameno === 'A') { radky.splice(i, 1); for (let j = i; j < radky.length && /^\d\. /.test(radky[j]); j++) radky[j] = radky[j].replace(/^(\d)\./, (m, d) => (d - 1) + '.'); }
  if (rameno === 'B') radky[i] = V4_OSOBA_B;
  return radky.join(NL);
}

function cteniPrompt(runa, img) {
  const u = { name: '', area: '', seeking: '', intention: '', question: '', lifeRune: null };
  let p = S.buildReadingPrompt(u, runa, 'en', null);
  const radky = p.split(NL);
  const iUhel = radky.findIndex((l) => l.indexOf('READING ANGLE') === 0);
  if (iUhel < 0) throw new Error('úhel nenalezen'); radky.splice(iUhel, 1);
  const iBlok = radky.findIndex((l) => l === 'THE IMAGE');
  const iObraz = radky.findIndex((l) => l.indexOf('IMAGE — ') === 0);
  if (iBlok < 0 || iObraz !== iBlok + 2) throw new Error('blok obrazu nemá tvar v2 (THE IMAGE / text / IMAGE —) — uprav skript');
  radky.splice(iBlok, 3, V4_OBRAZ(img[3]));
  // hlavička: slovo významu obrazu (sféra v prvních testech = slovo významu, plan-testu.md oddíl 0)
  const iHlava = radky.findIndex((l) => l.indexOf('DRAWN RUNE: ') === 0);
  radky[iHlava] = 'DRAWN RUNE: ' + runa.n + ' — focus on: ' + String(img[5]).split('|')[0];
  return radky.join(NL);
}

// hlídač slov se známým účinkem — jen nad NOVÝMI kusy (zbytek je produkce v2, ta už prošla)
const SLOVA = JSON.parse(fs.readFileSync(ROOT + '/docs/kostra/slova.json', 'utf8')).slova;
function hlidac(text) {
  return SLOVA.filter((w) => new RegExp(w.vzor, 'i').test(text)).map((w) => w.id + ' ' + w.vzor + ' — ' + w.co_dela);
}

fs.mkdirSync(path.join(H, 'zadani'), { recursive: true });
const prehled = [];
let n = 0;
RUNY.forEach((jm) => {
  const runa = RUNES.find((r) => r.n === jm);
  // Obrazy podle T0b (t0/vyber.md): dva nejvýš v pořadí soudců se stavem „dobrý“. Do 2026-11-28 tu byly „první dva v bance“ — u Gebo to byly
  // právě dva obrazy, které oba soudci vyřadili (moře dává a bere = jedna síla, ne dar mezi dvěma).
  const obrazy = VYBER[jm].map((t) => IMGS.find((r) => r[0] === jm && String(r[3]).trim() === t));
  if (obrazy.some((o) => !o)) throw new Error(jm + ': obraz z výběru není v bance — banka se změnila, pusť znovu síto');
  if (obrazy.length < 2) throw new Error(jm + ': méně než 2 obrazy bez „you“');
  obrazy.forEach((img, oi) => {
    Object.keys(RAMENA).forEach((ram) => {
      preseed(n++);
      const sys = sysPrompt(ram), user = cteniPrompt(runa, img);
      const soubor = jm + '-' + (oi + 1) + '-' + ram + '.txt';
      fs.writeFileSync(path.join(H, 'zadani', soubor), '=== SYSTEM ===' + NL + sys + NL + NL + '=== ZADÁNÍ ČTENÍ ===' + NL + user + NL);
      prehled.push(soubor + ' · ' + RAMENA[ram] + ' · obraz: ' + img[3]);
    });
  });
});
const nove = [V4_OBRAZ('<obraz>'), V4_OSOBA_B].join(NL);
const zasahy = hlidac(nove);
fs.writeFileSync(path.join(H, 'slova-kontrola.txt'), [
  'T0a — zadání V4 pro T1 (' + new Date().toISOString().slice(0, 10) + ')', '',
  'Nové kusy V4:', nove, '',
  'Hlídač S01–S15 nad novými kusy: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'), '',
  'Zadání (' + prehled.length + '):', ...prehled,
].join(NL) + NL);
console.log('zadání: ' + prehled.length + ' · hlídač: ' + (zasahy.length ? zasahy.join(' | ') : 'bez zásahu'));
