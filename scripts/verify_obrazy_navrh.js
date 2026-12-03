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
//   - VRSTVA NAPŘED (owner 2026-12-03: „v zásadě stále nechápeš, jak se má tvořit obraz a proč jsem tě navedl na to, že se má jako první
//     udělat vrstva a pak na ni skládat obraz … řekl bych, že jsi to odignoroval“): CODE-read 2026-12-02 opravil 16 obrazů banky a význam
//     („sféru“) jim dopsal zpětně — stroj to pustil, protože hlídal slova, ne pořadí. Proto: soubor s návrhy má pole vrstvy (cesta k vrstvy.json
//     vedle), každý obraz pole vrstva („<Runa> S<n>“) a role (KAŽDÁ role té vrstvy → slova obrazu, která ji nesou). Vrstva sama: citace
//     z ownerova popisu runy (hledá se doslova v RUNAR_POPISY_RUN.md), mechanismus, situace, stín a 3–4 role se vztahem (postup-obraz 5.7, 5.10).
//     Výjimka PRED_VRSTVAMI: Kenaz P22 — sféry vznikly napřed (README §1), ale role k nim zapsané nejsou.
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

const PRED_VRSTVAMI = new Set(['docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json']);
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
let POPISY = null;
function popisy() {
  if (POPISY === null) { try { POPISY = norm(fs.readFileSync(path.join(ROOT, 'RUNAR_POPISY_RUN.md'), 'utf8')); } catch (e) { POPISY = ''; } }
  return POPISY;
}

function zkontrolujVrstvy(kde, vr, popisText) {
  const v = [];
  const runy = (vr && vr.runy) || {};
  if (!Object.keys(runy).length) v.push(kde + ': vrstvy bez run (pole runy)');
  if (!popisText) v.push(kde + ': RUNAR_POPISY_RUN.md nejde načíst — citace vrstev nelze ověřit');
  for (const [runa, sfery] of Object.entries(runy)) for (const [sid, x] of Object.entries(sfery || {})) {
    const k = kde + ' ' + runa + ' ' + sid;
    for (const p of ['nazev', 'mechanismus', 'situace', 'stin']) if (!norm(x[p])) v.push(k + ': chybí ' + p + ' (postup-obraz 5.7: lidská situace se stínem napřed)');
    const cit = Array.isArray(x.citace) ? x.citace : [];
    if (!cit.length) v.push(k + ': chybí citace z ownerova popisu runy — vrstva se bere z popisu, ne z obrazu');
    if (popisText) for (const c of cit) if (!popisText.includes(norm(c))) v.push(k + ': citace není doslova v RUNAR_POPISY_RUN.md: „' + c + '“');
    const role = Array.isArray(x.role) ? x.role : [];
    if (role.length < 3 || role.length > 4) v.push(k + ': ' + role.length + ' rolí (má být 3–4)');
    for (const r of role) if (!norm(r.role) || !norm(r.vztah)) v.push(k + ': role bez jména nebo vztahu');
  }
  return v;
}

function obsahova(en) { return (en.toLowerCase().match(/[a-z']+/g) || []).filter((w) => !FUNKCNI.has(w) && !/^(you|your)$/.test(w)); }

function zkontroluj(soubor, data, vrstvyData, popisText) {
  const v = [];
  const obrazy = (data && data.obrazy) || [];
  const sVrstvami = !PRED_VRSTVAMI.has(soubor);
  if (sVrstvami && !vrstvyData) v.push(soubor + ': chybí vrstvy (pole vrstvy → vrstvy.json) — napřed vrstva, pak obraz (owner 2026-12-03)');
  if (sVrstvami && vrstvyData) v.push(...zkontrolujVrstvy(soubor + ' → vrstvy', vrstvyData, popisText));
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
    if (sVrstvami && vrstvyData) {
      const m = String(o.vrstva || '').match(/^(\S+) (S\d+)$/);
      const vr = m && vrstvyData.runy && vrstvyData.runy[m[1]] && vrstvyData.runy[m[1]][m[2]];
      if (!vr) v.push(kde + ': vrstva „' + (o.vrstva || '') + '“ není ve vrstvách — obraz se skládá NA vrstvu, která už existuje');
      else {
        const enl = en.toLowerCase(), ro = o.role || {};
        for (const r of vr.role || []) {
          const sl = norm(ro[r.role]);
          if (!sl) v.push(kde + ': role „' + r.role + '“ nemá v obraze slovo — každá role vrstvy musí v obraze být');
          else for (const w of sl.toLowerCase().split(' ')) if (!enl.includes(w)) v.push(kde + ': role „' + r.role + '“ → „' + w + '“ v obraze není');
        }
        for (const k of Object.keys(ro)) if (!(vr.role || []).some((r) => r.role === k)) v.push(kde + ': role „' + k + '“ ve vrstvě ' + o.vrstva + ' není');
      }
    }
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
  const VR = { runy: { Kenaz: { S1: { nazev: 'Odhalení', citace: ['C'], mechanismus: 'm', situace: 's', stin: 'x',
    role: [{ role: 'pozornost', vztah: 'v' }, { role: 'co tam bylo', vztah: 'v' }, { role: 'známá věc', vztah: 'v' }] } } } };
  const dobry = { vrstvy: 'vrstvy.json', obrazy: [{ id: 'T1', vrstva: 'Kenaz S1', role: { pozornost: 'lamp', 'co tam bylo': 'hairline crack', 'známá věc': 'cup' }, en: 'Under the lamp a hairline crack shows in the cup.', is: 'x', is_overeno: 'Greynir OK', sfera: 'S1', seeker: 'pozorovatel', domena: 'Hearth',
    skrtaci: 'prasklina se ukáže', slova: { lamp: 'pozornost zblízka', 'hairline crack': 'co tam bylo celou dobu', shows: 'odhalení', cup: 'něco známého' } }] };
  const sel = [];
  const ZK = (c, vr) => zkontroluj('t', c, vr === undefined ? VR : vr, 'C');
  const utok = (jm, fn, fv) => {
    const c = JSON.parse(JSON.stringify(dobry)), vr = JSON.parse(JSON.stringify(VR));
    fn(c.obrazy[0]); if (fv) fv(vr);
    if (!ZK(c, vr).length) sel.push(jm);
  };
  if (ZK(dobry).length) sel.push('správný obraz neprošel: ' + ZK(dobry).join(' · '));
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
  if (!ZK(dobry, null).length) sel.push('bez vrstev');
  utok('vrstva, která neexistuje', (o) => { o.vrstva = 'Kenaz S9'; });
  utok('role bez slova v obraze', (o) => { delete o.role['známá věc']; });
  utok('role se slovem, které v obraze není', (o) => { o.role['známá věc'] = 'bowl'; });
  utok('role, kterou vrstva nemá', (o) => { o.role['navíc'] = 'lamp'; });
  utok('vrstva bez situace', () => {}, (vr) => { vr.runy.Kenaz.S1.situace = ''; });
  utok('citace mimo popis runy', () => {}, (vr) => { vr.runy.Kenaz.S1.citace = ['vymyšleno']; });
  utok('dvě role', () => {}, (vr) => { vr.runy.Kenaz.S1.role.pop(); });
  if (sel.length) { console.log('FAIL scripts/verify_obrazy_navrh.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_obrazy_navrh --test: 18 útoků chyceno, správný obraz prošel');
}

if (process.argv[2] === '--test') test();
else {
  const soubory = najdi(path.join(ROOT, 'docs', 'eval'), []);
  const vady = [];
  for (const s of soubory) {
    const rel = path.relative(ROOT, s).replace(/\\/g, '/');
    let d = null; try { d = JSON.parse(fs.readFileSync(s, 'utf8')); } catch (e) { vady.push(rel + ': není platný JSON'); continue; }
    let vr = null;
    if (d && typeof d.vrstvy === 'string') {
      try { vr = JSON.parse(fs.readFileSync(path.join(path.dirname(s), d.vrstvy), 'utf8')); } catch (e) { vady.push(rel + ': vrstvy „' + d.vrstvy + '“ nejdou načíst'); }
    }
    vady.push(...zkontroluj(rel, d, vr, popisy()));
  }
  if (vady.length) { for (const v of vady) console.log('FAIL  ' + v); process.exit(1); }
  console.log('OK  návrhy obrazů: ' + soubory.length + ' souborů, každý obraz na vrstvě s rolemi, každé slovo má význam, osoby se zdůvodněním, nejvýš ' + MAX + ' slov');
}
