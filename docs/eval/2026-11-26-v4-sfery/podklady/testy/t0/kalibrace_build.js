// T0c — kalibrační sada pro nového soudce „nese text význam téhle runy?“ (DECISIONS 2026-11-28 (1); plan-testu.md T0). Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t0/kalibrace_build.js   → t0/kalibrace/vstup.json (pro soudce) + klic.json (správné odpovědi)
// Soudce runu ZNÁ a dostane ownerův popis (RUNAR_POPISY_RUN.md); neposuzuje, jestli by text seděl i na jinou runu.
// Sada se ZNÁMOU odpovědí (stejný postup jako kalibrace v2, docs/eval/2026-11-23-kostra-cteni/soudci/kalibrace_build.js):
//   nese   — 9 čtení z labu (Hagalaz, Raidho, Berkana; z kalibrace v2 B, „prave“)
//   nenese — 3 chiméry z téže kalibrace (obraz této runy + věta o významu z jiné, vzdálené runy)
//   nenese — „prázdná metafora“: září 2026, rámy Cowork (~/runar-eval/cowork-ramy.jsonl, owner 2026-09-09 „extrémně metaforické“), jen čtení
//            BEZ jediného klíčového slova runy (měřák EVAL_LOG 2026-09-09); po jednom na runu
//   nese   — 2 čtení z týchž rámů S klíčovým slovem (aby soudce nesoudil „září = špatně“)
// ⚠️ Hranice: u „prázdných“ je pravda slabší (klíčové slovo chybí, owner soudil celou sadu, ne každé čtení) — výsledek se čte zvlášť.
// Oslovení ownera jménem v rámech (owner = testovací uživatel) se z textu vyndá; jinak doslova.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = path.join(__dirname, 'kalibrace');
fs.mkdirSync(H, { recursive: true });
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js']) vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
const RUNES = vm.runInContext('RUNES', S);
const klice = (jm) => String(RUNES.find((r) => r.n === jm).k).split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
const neseKlic = (jm, t) => klice(jm).some((k) => new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(t));

const B = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/soudci/B_klic.json', 'utf8'));
const polozky = B.map((x) => ({ runa: x.runa, text: x.text, spravne: x.druh === 'prave' ? 'nese' : 'nenese',
  zdroj: x.druh === 'prave' ? 'lab v2, čtení (kalibrace B)' : 'chiméra: věta o významu z ' + x.veta2z }));
const RAMY = fs.readFileSync(path.join(os.homedir(), 'runar-eval', 'cowork-ramy.jsonl'), 'utf8').split(/\r?\n/).filter(Boolean)
  .map((l) => JSON.parse(l)).filter((x) => x.lang === 'en');
const bezJmena = (t) => t.replace(/,\s*Kuky,/g, ',').replace(/,\s*Kuky\b/g, '').replace(/\bKuky,\s*/g, '');
const vybrane = new Set();
['Eihwaz', 'Perth', 'Fehu', 'Tiwaz'].forEach((jm) => {
  const x = RAMY.find((r) => r.runa === jm && !neseKlic(jm, r.text));
  if (x) { vybrane.add(x.id); polozky.push({ runa: jm, text: bezJmena(x.text), spravne: 'nenese', zdroj: 'září 2026, rám ' + x.ram + ', bez klíčového slova' }); }
});
RAMY.filter((r) => neseKlic(r.runa, r.text) && !vybrane.has(r.id)).slice(0, 2)
  .forEach((x) => polozky.push({ runa: x.runa, text: bezJmena(x.text), spravne: 'nese', zdroj: 'září 2026, rám ' + x.ram + ', s klíčovým slovem' }));

// ownerovy popisy run (kánon) — oddíl „## <Runa>“ až po další „## “
const POPISY = fs.readFileSync(ROOT + '/RUNAR_POPISY_RUN.md', 'utf8');
const popis = (jm) => { const m = POPISY.match(new RegExp('\\n## ' + jm + '\\b[^\\n]*\\n([\\s\\S]*?)(?=\\n## )')); if (!m) throw new Error('popis ' + jm); return m[1].trim(); };
// pevné promíchání (stejně jako v2: permutace, ne náhoda)
const n = polozky.length, poradi = []; for (let i = 0; i < n; i++) poradi.push((i * 7 + 3) % n);
if (new Set(poradi).size !== n) throw new Error('není permutace — změň krok');
const klic = poradi.map((p, i) => Object.assign({ id: i + 1 }, polozky[p]));
const runy = [...new Set(klic.map((k) => k.runa))];
fs.writeFileSync(path.join(H, 'klic.json'), JSON.stringify(klic, null, 1));
fs.writeFileSync(path.join(H, 'vstup.json'), JSON.stringify({
  owner_descriptions: Object.fromEntries(runy.map((r) => [r, popis(r)])),
  readings: klic.map((k) => ({ id: k.id, rune: k.runa, reading: k.text })),
}, null, 1));
console.log('položek ' + n + ' · nese ' + klic.filter((k) => k.spravne === 'nese').length + ' · nenese ' + klic.filter((k) => k.spravne === 'nenese').length + ' · runy ' + runy.join(', '));
