// verify_obrazy_navrh.js — návrh obrazu do banky nesmí ownerovi přijít, dokud neprojde kritérii (docs/postup-obraz.md).
//
// Proč (owner 2026-12-02): „proč vytváříš takhle dlouhý obraz bez toho, aniž bys ho prošel kritikou, o které jsme se už bavili?“ ·
// „proč he works the clay? není to stejné jako she is doing?“ · „ty to zapomeneš, jak to vynucovat? … pravidla nečteš“. CODE-read
// psal přepisy obrazů Kenaz (P22) bez kroků postupu: 17–21 slov, „he/she/someone“ bez důvodu, slova bez místa ve významu. Kontrola
// tvaru (docs/eval/2026-09-26-obrazy/kontrola_tvaru.py) osobu poznávala jen podle podstatných jmen — zájmena he/she propouštěla — a byla
// dobrovolná. Proto: návrhy obrazů žijí v souborech docs/eval/**/obrazy-navrh.json a tahle kontrola je pustí do commitu jen celé.
//
// Pravidla (zdroj v závorce):
//   - nejvýš 16 slov (RUNAR_DESIGN „Délka a tvar obrazu“: kolem 12; ownerem chválené 11–16);
//   - osoba (he, she, someone, woman…) jen s polem osoba_duvod — „pokud se obraz obejde bez té osoby, je tam zbytečná“ (DECISIONS 2026-11-14 (6));
//   - KAŽDÉ plnovýznamové slovo obrazu má v poli slova svůj význam v člověku — „každý prvek v obraze má svůj význam“ (owner 2026-12-02);
//     úhel pohledu (blízko, daleko, z dálky) do obrazu nepatří, dodá ho úhel (owner 2026-12-02);
//   - seeker: v ději | pozorovatel | jen čtenář (owner 2026-12-02: seeker nikdy semínko, kůň, pes);
//   - sféra, islandská verze a záznam ověření islandštiny (CLAUDE.md §2: Greynir + korpus), škrtací zkouška (postup-obraz 3.2) napsaná;
//   - doména: Land | Craft | Hearth | Wayfaring | Body a žádná moderní technika (owner 2026-12-02: „všech pět“ · „moderní asi zatím
//     vyřadíme a budeme doplňovat až později“; seznam MODERNI se rozšíří, až owner moderní obrazy vrátí).
//
//   node scripts/verify_obrazy_navrh.js          kontrola všech docs/eval/**/obrazy-navrh.json (FAIL zastaví commit, rychle_kontroly.py)
//   node scripts/verify_obrazy_navrh.js --test   útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const MAX = 16;
const OSOBA = /\b(he|she|his|her|him|they|them|their|someone|somebody|stranger|neighbours?|woman|man|boy|girl|child|children|kids?|friend|people|person|everyone|smith|farmer|mother|father)\b/i;
const SEEKER = ['v ději', 'pozorovatel', 'jen čtenář'];
const DOMENY = ['Land', 'Craft', 'Hearth', 'Wayfaring', 'Body'];
const MODERNI = /\b(phone|phones|screen|laptop|computer|email|message|car|cars|bus|train|engine|motor|office|plastic|power cut|switch(es|ed)? on|light switch|bulb|socket|traffic|elevator|lift|napkin)\b/i;
const FUNKCNI = new Set(('a an the and or but so of in on at to from by with for as into onto over under than then that this these those it its is are was were be been ' +
  'has have had do does did not no only just still each one every all any some while when where until because if there here up out off back down away again ' +
  'what which who whom whose own same such very too also').split(' '));

function obsahova(en) { return (en.toLowerCase().match(/[a-z']+/g) || []).filter((w) => !FUNKCNI.has(w) && !/^(you|your)$/.test(w)); }

function zkontroluj(soubor, data) {
  const v = [];
  const obrazy = (data && data.obrazy) || [];
  if (!obrazy.length) v.push(soubor + ': pole obrazy je prázdné');
  for (const o of obrazy) {
    const kde = soubor + ' ' + (o.id || '?');
    const en = String(o.en || '');
    const n = en.split(/\s+/).filter(Boolean).length;
    if (!en) v.push(kde + ': chybí en');
    if (n > MAX) v.push(kde + ': ' + n + ' slov (nejvýš ' + MAX + ') — škrtej vysvětlování a úhel pohledu, ne příčinu ani důsledek');
    const os = en.match(OSOBA);
    if (os && !String(o.osoba_duvod || '').trim()) v.push(kde + ': osoba „' + os[0] + '“ bez osoba_duvod — obejde se obraz bez ní? (DECISIONS 2026-11-14 (6))');
    if (!SEEKER.includes(o.seeker)) v.push(kde + ': seeker musí být ' + SEEKER.join(' | '));
    if (!String(o.sfera || '').trim()) v.push(kde + ': chybí sfera');
    if (!DOMENY.includes(o.domena)) v.push(kde + ': domena musí být ' + DOMENY.join(' | ') + ' (owner 2026-12-02)');
    const mod = en.match(MODERNI);
    if (mod) v.push(kde + ': moderní věc „' + mod[0] + '“ — moderní obrazy jsou zatím vyřazené (owner 2026-12-02)');
    if (!String(o.is || '').trim()) v.push(kde + ': chybí islandská verze (is)');
    if (!String(o.is_overeno || '').trim()) v.push(kde + ': chybí is_overeno (Greynir + korpus, CLAUDE.md §2)');
    if (!String(o.skrtaci || '').trim()) v.push(kde + ': chybí skrtaci (kdo + sloveso po vyškrtání přívlastků, postup-obraz 3.2)');
    const slova = o.slova || {};
    const bez = [...new Set(obsahova(en))].filter((w) => !Object.keys(slova).some((k) => k.toLowerCase().split(/\s+/).includes(w)));
    if (bez.length) v.push(kde + ': slovo bez místa ve významu: ' + bez.join(', ') + ' — každé slovo obrazu má v poli slova svůj význam v člověku, jinak pryč');
    for (const [k, vyz] of Object.entries(slova)) if (!String(vyz || '').trim()) v.push(kde + ': slovo „' + k + '“ nemá význam');
  }
  return v;
}

function najdi(dir, out) {
  if (!fs.existsSync(dir)) return out;
  for (const x of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, x.name);
    if (x.isDirectory()) najdi(p, out); else if (x.name === 'obrazy-navrh.json') out.push(p);
  }
  return out;
}

function test() {
  const dobry = { obrazy: [{ id: 'T1', en: 'Under the lamp a hairline crack shows in the cup.', is: 'x', is_overeno: 'Greynir OK', sfera: 'S1', seeker: 'pozorovatel', domena: 'Hearth',
    skrtaci: 'prasklina se ukáže', slova: { lamp: 'pozornost zblízka', 'hairline crack': 'co tam bylo celou dobu', shows: 'odhalení', cup: 'něco známého' } }] };
  const sel = [];
  const utok = (jm, fn) => { const c = JSON.parse(JSON.stringify(dobry)); fn(c.obrazy[0]); if (!zkontroluj('t', c).length) sel.push(jm); };
  if (zkontroluj('t', dobry).length) sel.push('správný obraz neprošel: ' + zkontroluj('t', dobry).join(' · '));
  utok('17 slov', (o) => { o.en = 'Under the lamp a hairline crack shows in the cup that looked whole from across the room.'; });
  utok('he bez důvodu', (o) => { o.en = 'He holds the cup under the lamp.'; o.slova.holds = 'drží'; });
  utok('she bez důvodu', (o) => { o.en = 'Under the lamp she sees a hairline crack in the cup.'; o.slova.sees = 'vidí'; });
  utok('slovo bez významu', (o) => { o.en = 'Under the lamp a hairline crack shows in the old cup.'; });
  utok('bez seekera', (o) => { delete o.seeker; });
  utok('bez islandštiny', (o) => { o.is = ''; });
  utok('bez ověření IS', (o) => { o.is_overeno = ''; });
  utok('bez škrtací zkoušky', (o) => { o.skrtaci = ''; });
  utok('bez domény', (o) => { delete o.domena; });
  utok('moderní věc', (o) => { o.en = 'In the power cut a hairline crack shows in the cup.'; o.slova['power cut'] = 'x'; });
  if (sel.length) { console.log('FAIL scripts/verify_obrazy_navrh.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_obrazy_navrh --test: 10 útoků chyceno, správný obraz prošel');
}

if (process.argv[2] === '--test') test();
else {
  const soubory = najdi(path.join(ROOT, 'docs', 'eval'), []);
  const vady = [];
  for (const s of soubory) {
    const rel = path.relative(ROOT, s).replace(/\\/g, '/');
    let d = null; try { d = JSON.parse(fs.readFileSync(s, 'utf8')); } catch (e) { vady.push(rel + ': není platný JSON'); continue; }
    vady.push(...zkontroluj(rel, d));
  }
  if (vady.length) { for (const v of vady) console.log('FAIL  ' + v); process.exit(1); }
  console.log('OK  návrhy obrazů: ' + soubory.length + ' souborů, každé slovo má význam, osoby se zdůvodněním, nejvýš ' + MAX + ' slov');
}
