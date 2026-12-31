// verify_casy_hlasu.js — časy hlasu: výklad zlatí tu část, kterou hlas právě čte, podle ČASŮ SLOV (ne odhadu), a jen když sedí. Smoke ㊠.
// Proč (2026-12-19, owner „ano, zapni ukládání časů“; lab docs/eval/2026-12-19-casy-hlasu/): appka do té doby odhadovala z délky textu
// (o 0,4–1,0 s napřed). elevenlabs-proxy bere od ElevenLabs /with-timestamps a _shared/voice_casy.ts z času znaků spočítá začátek
// každého slova čtení; appka (_vtZacatky v v2/runar-reading.js) z nich vezme začátek první věty každé části.
// Co hlídá (§19: protlačit skutečný vstup produkčními funkcemi):
//   (1) casySlov na SKUTEČNÉ odpovědi ElevenLabs (scripts/golden/casy_hlasu_vzorek.json, EN + IS, vstup jako produkce + značky režie):
//       čas začátku každé části = čas jejího prvního znaku ve vstupu hlasu, nalezený nezávisle (hledáním textu).
//   (2) nesedí-li slova (jiný text, slovo navíc/chybí, rozbité zarovnání) → null, nikdy časy ke špatným slovům (§19.2).
//   (3) _vtZacatky z runar-reading.js s časy → začátky částí z časů; s jiným počtem slov nebo bez časů → odhad jako dřív.
//   (4) cesta kódem: proxy volá /with-timestamps, vrací casy u nového i uloženého hlasu, uložený čte select("*") a casy píše zvlášť
//       (bez sloupce nesmí přestat jít přehrání), appka casy přiřadí k tomu hlasu před jeho přehráním.
//   node scripts/verify_casy_hlasu.js        · --test = kontrola sama sebe (rozbité kopie musí padnout)
'use strict';
const fs = require('fs'), path = require('path'), url = require('url');
const R = path.join(__dirname, '..') + path.sep;
const cti = (p) => fs.readFileSync(R + p, 'utf8');

function zacatkyZHtml(src, stav) {
  // _vtSlov + _vtZacatky z produkčního souboru, s náhradním DOM
  const m1 = src.match(/function _vtSlov\(t\) \{[^\n]*\}/), m2 = src.match(/function _vtZacatky\(\) \{[\s\S]*?\n\}/);
  if (!m1 || !m2) return null;
  const doc = { getElementById: (id) => id === 'cap-a' ? stav.audio : (id === 'out' ? stav.out : null) };
  return new Function('_hdr', 'document', m1[0] + '\n' + m2[0] + '\nreturn _vtZacatky();')({ outId: 'out' }, doc);
}
function vystup(casti) {
  const segs = casti.map((t) => ({ textContent: t }));
  return { innerText: casti.join(' '), querySelectorAll: () => segs };
}

async function kontrola(soubory) {
  const vady = [];
  const ne = (ok, co) => { if (!ok) vady.push(co); };
  const tmp = path.join(R, 'scripts', '.casy_hlasu_tmp_' + process.pid + '.ts');
  fs.writeFileSync(tmp, soubory.casy);
  let m;
  try { m = await import(url.pathToFileURL(tmp).href + '?v=' + Date.now()); }
  catch (e) { return ['voice_casy.ts nejde načíst: ' + e.message]; }
  finally { fs.unlinkSync(tmp); }
  const { casySlov } = m;

  // (1) skutečná odpověď ElevenLabs
  const vz = JSON.parse(soubory.vzorek);
  ne(vz.vzorky && vz.vzorky.length >= 2 && vz.vzorky.some((v) => v.lang === 'is'), '(1) vzorek nemá EN i IS');
  for (const v of vz.vzorky || []) {
    const text = v.casti.join(' '), a = v.alignment, slova = text.split(/\s+/);
    ne(a.characters.join('') === v.vstup, `(1) ${v.lang}: zarovnání nepokrývá vstup hlasu`);
    ne(/\[[a-z ]+\]\S/.test(v.vstup) || /\S\[[a-z ]+\]/.test(v.vstup), `(1) ${v.lang}: vzorek nemá značku těsně u slova (nic by nezkoušel)`);
    const c = casySlov(text, a);
    if (!c) { vady.push(`(1) ${v.lang}: casySlov na skutečné odpovědi vrátil null`); continue; }
    ne(c.length === slova.length, `(1) ${v.lang}: ${c.length} časů na ${slova.length} slov`);
    ne(c.every((x, i) => i === 0 || x >= c[i - 1]), `(1) ${v.lang}: časy jdou zpátky`);
    let pos = 0, k = 0;
    v.casti.forEach((cast) => {
      const prvni = cast.split(/\s+/)[0];
      const i = v.vstup.indexOf(prvni, pos);
      const cekam = Math.round(a.character_start_times_seconds[i] * 100) / 100;
      ne(i >= 0 && Math.abs(c[k] - cekam) < 0.011, `(1) ${v.lang}: část „${prvni}…“ ${c[k]} s, ve zvuku ${cekam} s`);
      pos = i + prvni.length; k += cast.split(/\s+/).length;
    });
  }
  // (2) nesedí-li slova → null
  const v0 = (vz.vzorky || [])[0];
  if (v0) {
    const t0 = v0.casti.join(' ');
    ne(casySlov(t0.replace(/stands/, 'sits'), v0.alignment) === null, '(2) jiné slovo v čtení dalo časy');
    ne(casySlov(t0 + ' navíc', v0.alignment) === null, '(2) slovo navíc v čtení dalo časy');
    ne(casySlov(t0.split(' ').slice(1).join(' '), v0.alignment) === null, '(2) chybějící první slovo dalo časy');
    ne(casySlov(t0.split(' ').slice(0, -1).join(' '), v0.alignment) === null, '(2) hlas řekl víc slov, než má čtení, a prošlo to');
    ne(casySlov(t0, { characters: v0.alignment.characters, character_start_times_seconds: [1, 2] }) === null, '(2) rozbité zarovnání dalo časy');
    ne(casySlov(t0, null) === null && casySlov(t0, {}) === null, '(2) bez zarovnání dalo časy');
    ne(JSON.stringify(casySlov('a — b', { characters: [...'a — b'], character_start_times_seconds: [0, .1, .2, .3, .4] })) === '[0,0.4,0.4]',
       '(2) slovo bez písmen nedostalo čas dalšího slova');
  }
  // (3) _vtZacatky z appky
  const src = soubory.reading;
  const casti = ['one two three', 'four five', 'six'];
  const zc = zacatkyZHtml(src, { out: vystup(casti), audio: { duration: 10, _vtCasy: [0.5, 1, 1.5, 4, 4.5, 8] } });
  ne(JSON.stringify(zc) === JSON.stringify([0.05, 0.4, 0.8]), '(3) s časy: začátky částí ' + JSON.stringify(zc) + ', čekám [0.05,0.4,0.8]');
  const odhad = zacatkyZHtml(src, { out: vystup(casti), audio: { duration: 10, _vtCasy: null } });
  const spatne = zacatkyZHtml(src, { out: vystup(casti), audio: { duration: 10, _vtCasy: [0.5, 1, 1.5, 4, 4.5] } });
  ne(Array.isArray(odhad) && odhad.length === 3 && odhad[0] === 0 && odhad[1] > 0.4, '(3) bez časů neběží odhad: ' + JSON.stringify(odhad));
  ne(JSON.stringify(spatne) === JSON.stringify(odhad), '(3) jiný počet slov nepadl na odhad: ' + JSON.stringify(spatne));
  // (4) cesta kódem
  const px = soubory.proxy;
  ne(/text-to-speech\/\$\{EL_VOICE_ID\}\/with-timestamps`/.test(px) && !/text-to-speech\/\$\{EL_VOICE_ID\}\/stream`/.test(px), '(4) proxy nevolá /with-timestamps');
  ne(/const casy = casySlov\(text, elData\.alignment\)/.test(px), '(4) proxy nepočítá casy z textu čtení a zarovnání');
  ne(/json\(\{ audio_url: `data:audio\/mpeg;base64,\$\{b64\}`, casy:/.test(px), '(4) nový hlas nevrací casy');
  ne(/stored: true, casy:/.test(px), '(4) uložený hlas nevrací casy');
  ne(/from\("voice_tickets"\)\.select\("\*"\)\.eq\("id", zamek\)/.test(px), '(4) uložený hlas nečte select("*") — bez sloupce casy by přehrání padlo');
  ne(/update\(\{ path: ulozit \}\)/.test(px) && /update\(\{ casy \}\)/.test(px), '(4) casy se nepíšou zvlášť od cesty k hlasu');
  // od 2026-12-31 zůstává hlas i s časy u svého čtení (_rt.hlas) a do přehrávače ho dává _hlasDoPrehravace, i po návratu z druhého jazyka
  ne(/_rt\.hlas = \{ blob: await hlasBlob\(data\.audio_url\), casy: data\.casy \};/.test(src), '(4) appka neuloží casy ke hlasu čtení');
  ne(/audio\._vtCasy = Array\.isArray\(hlas\.casy\) \? hlas\.casy : null;[^\n]*\n\s*audio\.src = /.test(src), '(4) appka nepřiřadí casy k hlasu před jeho načtením');
  return vady;
}

function soubory() {
  return { casy: cti('supabase/functions/_shared/voice_casy.ts'), vzorek: cti('scripts/golden/casy_hlasu_vzorek.json'),
           reading: cti('v2/runar-reading.js'), proxy: cti('supabase/functions/elevenlabs-proxy/index.ts') };
}

(async () => {
  if (process.argv.includes('--test')) {
    const S = soubory();
    const UTOKY = [
      ['interpunkce se nepřeskočí', 'casy', (s) => s.replace('.replace(/[\\p{P}\\p{S}]/gu, "")', '')],
      ['značky se čtou jako slova', 'casy', (s) => s.replace('if (c === "[") { zavri(); vZnacce = true; continue; }', '')],
      ['slovo navíc projde', 'casy', (s) => s.replace('if (h !== hlas.length) return null;', '')],
      ['appka bere časy bez kontroly počtu', 'reading', (s) => s.replace('if (n === c.length) return', 'return')],
      ['hlas u čtení ztratí časy', 'reading', (s) => s.replace('casy: data.casy };', 'casy: null };')],
      ['časy až po načtení hlasu', 'reading', (s) => s.replace(/(  audio\._vtCasy = Array[^\n]*\n)(  audio\.src = [^\n]*\n)/, '$2$1')],
      ['proxy zpátky na /stream', 'proxy', (s) => s.replace('}/with-timestamps`', '}/stream`')],
      ['uložený hlas čte jen path a casy', 'proxy', (s) => s.replace('.select("*").eq("id", zamek)', '.select("path, casy").eq("id", zamek)')],
    ];
    let spatne = 0;
    for (const [jm, kde, f] of UTOKY) {
      const K = { ...S }; K[kde] = f(S[kde]);
      if (K[kde] === S[kde]) { console.log('FAIL  --test: útok „' + jm + '“ nic nezměnil'); spatne++; continue; }
      const v = await kontrola(K);
      if (!v.length) { console.log('FAIL  --test: rozbitá kopie „' + jm + '“ prošla'); spatne++; }
    }
    console.log(spatne ? 'FAIL  časy hlasu --test: ' + spatne + ' útoků prošlo' : 'OK  časy hlasu --test: ' + UTOKY.length + ' rozbitých kopií chyceno');
    process.exit(spatne ? 1 : 0);
  }
  const vady = await kontrola(soubory());
  vady.forEach((v) => console.log('FAIL  ' + v));
  console.log(vady.length ? 'FAIL  časy hlasu: ' + vady.length + ' vad' : 'OK  časy hlasu: skutečná odpověď EN+IS, nesoulad → odhad, appka i proxy po celé cestě');
  process.exit(vady.length ? 1 : 0);
})();
