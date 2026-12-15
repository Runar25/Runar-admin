// verify_obrazy_navrh.js — návrh obrazu do banky nesmí ownerovi přijít, dokud neprojde kritérii (docs/postup-obraz.md oddíl 5,
// systém: docs/eval/2026-11-26-v4-sfery/system-obrazu.md).
//
// Proč (owner 2026-12-02): „proč vytváříš takhle dlouhý obraz bez toho, aniž bys ho prošel kritikou, o které jsme se už bavili?“ ·
// „ty to zapomeneš, jak to vynucovat? … pravidla nečteš“. Návrhy obrazů žijí v docs/eval/**/obrazy-navrh.json a tahle kontrola je pustí
// do commitu jen celé (rychle_kontroly.py).
//
// Model (owner 2026-12-02: „máme vrstvy, které se dají vyložit zvlášť, a sféry, které jsou interakce mezi vrstvami“ · 2026-12-03: „pokud
// máme sféru, víme, co by měla dělat, a hledáme pro ni slova. Pokud máme slova, můžeme vymyslet obraz“):
//   VRSTVA  = síla nebo prvek runy s lidským významem (Hagalaz: síla zvenčí · co vypadalo pevně · co se ukáže …), citace z ownerova popisu;
//   SFÉRA   = jeden děj mezi vrstvami („V1 během chvíle vezme V2“), citace z popisu, situace se stínem;
//   SLOVO   = fyzická podoba vrstvy v jedné scéně (vlna, skriða, kroupy — ne pořád symbol runy);
//   JEVIŠTĚ = místo nebo zážitek, který zná skoro každý, z pěti domén (D 2026-12-02 (5)); ownerovy vzory (oheň v krbu, pláž, výšlap,
//             les) jsou měřítko síly, ne hranice seznamu (oprava Gemini 2026-12-03);
//   OBRAZ   = jeviště + slova + děj sféry v jedné větě.
// Chyba, kterou to zastavuje (CODE-read 2026-12-03, rozbor system-obrazu.md): „vrstvou“ jsem nazval sféru, každá sféra dostala vlastní
// scénu bez společných sil, a slepý soudce „runa z 25 jednořádků“ (proti DECISIONS 2026-11-28 (1)) táhl obrazy k symbolu runy — Hagalaz
// 3/3 kroupy, Isa 3/3 led, Raidho 3/3 cesta (owner: „když máš Hagalaz, tak jediný obraz, který dokážeš stvořit, je krupobití“).
//
// Pravidla obrazu (zdroj v závorce):
//   - nejvýš 16 slov (RUNAR_DESIGN „Délka a tvar obrazu“); osoba jen s osoba_duvod (DECISIONS 2026-11-14 (6));
//   - KAŽDÉ plnovýznamové slovo má v poli slova význam, který začíná vrstvou té runy (V1…) nebo J (jeviště) — „vše v obraze má svůj
//     význam“ (owner 2026-12-02); všechny vrstvy děje sféry v obraze jsou;
//   - sféra „<Runa> S<n>“ existuje, jeviště je ze seznamu jevišť; seeker, doména, žádná moderní technika (owner 2026-12-02);
//   - časové slovo (for years, in June) jen s cas_nese — proč nese runu;
//   - jednotky metrické — owner 2026-12-03: „já nejedu v mílích, ale km a metrech“;
//   - islandština + záznam ověření (CLAUDE.md §2), škrtací zkouška, posouzení soudcem, který runu ZNÁ (ne hádání runy);
//   - runa se třemi a více obrazy nesmí mít symbol runy (kroupy, led, cesta) ve všech.
// Výjimka PRED_SFERAMI: Kenaz P22 — vznikl před tímto modelem; kontroluje se jen tvar.
// Životní cyklus: soubor bez obrazů, s jedním obrazem, s obrazy jedné runy pod třemi (symbol se nepočítá), přesunutý do stare/ (nehledá se
// — hledá se jen jméno obrazy-navrh.json), sfery-vrstvy.json chybí nebo je rozbitý (FAIL s důvodem).
//
//   node scripts/verify_obrazy_navrh.js          kontrola všech docs/eval/**/obrazy-navrh.json (FAIL zastaví commit)
//   node scripts/verify_obrazy_navrh.js --test   útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const MAX = 16;
// Dolní mez slov není (owner 2026-12-05: „spodní hranice není … může to být klidně míň. ale musí to splňovat kritéria pro tvorbu
// obrazu“, DECISIONS 2026-12-05 (13)) — krátký obraz posoudí kritéria tvorby, ne počet slov.
const OSOBA = /\b(he|she|his|her|him|they|them|their|someone|somebody|stranger|neighbours?|woman|man|boy|girl|child|children|kids?|friend|people|person|everyone|smith|farmer|mother|father)\b/i;
const SEEKER = ['v ději', 'pozorovatel', 'jen čtenář'];
const DOMENY = ['Land', 'Craft', 'Hearth', 'Wayfaring', 'Body'];
// 2026-12-15 (CODE-tune, rozbor docs/audit/2026-12-15-pravidla-pro-texty P7): pouštělo „the power goes out“, „the switch“, „the fridge“ (0 ze 3).
const MODERNI = /\b(phone|phones|screen|laptop|computer|email|message|car|cars|bus|train|engine|motor|office|plastic|power cut|power (goes|went|is) (out|off)|switch(es|ed)? (on|off)|(the|a) switch|light switch|bulb|socket|traffic|elevator|lift|napkin|fridge|freezer|refrigerator|microwave|tv|television|wi-?fi|internet|app)\b/i;
const IMPERIAL = /\b(miles?|feet|foot|yards?|inch(es)?|pounds?|fahrenheit|acres?)\b/i;
// Časové slovo, které runu nenese (RUNAR_DESIGN „Délka a tvar obrazu“ 3; owner 2026-12-06: „žádné for years, tohle už jsem vysvětloval“).
// Do 2026-12-06 to hlídal jen docs/eval/2026-09-26-obrazy/kontrola_tvaru.py, který se musí pustit ručně. Výjimka = cas_nese (proč slovo nese runu).
// 2026-12-15 (P7): pouštělo „nine years ago“, „years later“, „since then“ (chytilo 1 ze 4) — počet slovem a „later/before/since“ přidány.
const CAS = /\b(yesterday|tomorrow|since then|last (week|month|year|summer|winter|spring|autumn)|(\d+|many|some|a few|few|several|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty) (days|weeks|months|years|decades) (ago|later|before|earlier)|(days|weeks|months|years|decades) (ago|later|before|earlier)|for (days|weeks|months|years|decades|ages|hours)|all (day|night|morning|evening|week|year|winter|summer)|a year ago|in (may|june|july|august|september|october|november|december|january|february|march|april))\b/i;
const SYMBOL = { Hagalaz: /\bhail/i, Isa: /\b(ice|icy|frozen|frost)/i, Raidho: /\b(road|path|trail|track)s?\b/i, Kenaz: /\b(fire|flame|torch|lamp|candle)/i };
const FUNKCNI = new Set(('a an the and or but so of in on at to from by with for as into onto over under than then that this these those it its is are was were be been ' +
  'has have had do does did not no only just still each one every all any some while when where until because if there here up out off back down away again ' +
  'what which who whom whose own same such very too also').split(' '));

const PRED_SFERAMI = new Set(['docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json']);
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
let POPISY = null;
function popisy() {
  if (POPISY === null) { try { POPISY = norm(fs.readFileSync(path.join(ROOT, 'RUNAR_POPISY_RUN.md'), 'utf8')); } catch (e) { POPISY = ''; } }
  return POPISY;
}

function zkontrolujSfery(kde, sf, popisText) {
  const v = [];
  const runy = (sf && sf.runy) || {};
  if (!Object.keys(runy).length) v.push(kde + ': žádné runy (pole runy)');
  if (!popisText) v.push(kde + ': RUNAR_POPISY_RUN.md nejde načíst — citace nelze ověřit');
  const jev = Array.isArray(sf && sf.jeviste) ? sf.jeviste : [];
  if (!jev.length) v.push(kde + ': chybí seznam jevišť (pole jeviste)');
  for (const j of jev) if (!norm(j.id) || !norm(j.nazev) || !norm(j.zdroj)) v.push(kde + ': jeviště bez id, názvu nebo zdroje');
  // jeviště z pěti domén, ne nahodile (D 2026-12-02 (5); oprava Gemini 2026-12-03, owner „Gemini verze je poslední správná“)
  for (const j of jev) if (!DOMENY.includes(j.domena)) v.push(kde + ': jeviště „' + (j.id || '?') + '“ bez domény ' + DOMENY.join(' | '));
  const cit = (k, c) => {
    if (!Array.isArray(c) || !c.length) { v.push(k + ': chybí citace z ownerova popisu runy'); return; }
    if (popisText) for (const x of c) if (!popisText.includes(norm(x))) v.push(k + ': citace není doslova v RUNAR_POPISY_RUN.md: „' + x + '“');
  };
  for (const [runa, r] of Object.entries(runy)) {
    const vr = (r && r.vrstvy) || {}, sfery = (r && r.sfery) || {};
    const n = Object.keys(vr).length;
    if (n < 3 || n > 6) v.push(kde + ' ' + runa + ': ' + n + ' vrstev (má být 3–6 sil runy)');
    for (const [id, x] of Object.entries(vr)) {
      const k = kde + ' ' + runa + ' ' + id;
      if (!/^V\d+$/.test(id)) v.push(k + ': id vrstvy musí být V<n>');
      if (!norm(x.nazev) || !norm(x.lidsky)) v.push(k + ': vrstva bez názvu nebo lidského významu');
      cit(k, x.citace);
      if (!Array.isArray(x.podoby) || x.podoby.length < 2) v.push(k + ': vrstva potřebuje aspoň 2 fyzické podoby (jinak je obraz pořád stejný symbol)');
    }
    if (!Object.keys(sfery).length) v.push(kde + ' ' + runa + ': žádná sféra');
    for (const [id, x] of Object.entries(sfery)) {
      const k = kde + ' ' + runa + ' ' + id;
      for (const p of ['nazev', 'deje', 'situace', 'stin']) if (!norm(x[p])) v.push(k + ': chybí ' + p + ' (sféra = děj mezi vrstvami se stínem)');
      // Souboj sil (owner 2026-12-05, kostra H71): hypotéza „sféra = souboj dvou sil“ se ověřuje u KAŽDÉ sféry, ne jednou pro všechny —
      // „každá runa je jiná“. A = souboj jde ukázat přímo v obraze (nerozhodnuto) · B = jedna síla vyhraje vždy (podstata runy), otevřená
      // je jen reakce člověka · C = stav po / odhalení / srovnání, tah je jen mezi sférou a stínem (věta 3). Bez zápisu sféra neprojde.
      const sb = x.souboj || {};
      if (!/^[ABC]$/.test(String(sb.typ || '')) || !norm(sb.proc)) v.push(k + ': chybí souboj {typ: A|B|C, proc} — ověř, jestli je sféra souboj dvou sil (kostra H71)');
      cit(k, x.citace);
      const vv = Array.isArray(x.vrstvy) ? x.vrstvy : [];
      if (vv.length < 2) v.push(k + ': sféra je děj mezi vrstvami — potřebuje aspoň 2 vrstvy');
      for (const z of vv) if (!vr[z]) v.push(k + ': vrstva ' + z + ' u runy není');
    }
  }
  return v;
}

function obsahova(en) { return (en.toLowerCase().match(/[a-z']+/g) || []).filter((w) => !FUNKCNI.has(w) && !/^(you|your)$/.test(w)); }

function zkontroluj(soubor, data, sfData, popisText) {
  const v = [];
  const obrazy = (data && data.obrazy) || [];
  const plny = !PRED_SFERAMI.has(soubor);
  if (plny && !sfData) v.push(soubor + ': chybí sfery (pole sfery → sfery-vrstvy.json) — napřed sféra a vrstvy, pak slova a obraz (owner 2026-12-03)');
  if (plny && sfData) v.push(...zkontrolujSfery(soubor + ' → sfery', sfData, popisText));
  if (!obrazy.length) v.push(soubor + ': pole obrazy je prázdné');
  const jevIds = new Set(((sfData && sfData.jeviste) || []).map((j) => j.id));
  const poRune = {};
  for (const o of obrazy) {
    const kde = soubor + ' ' + (o.id || '?');
    const en = String(o.en || '');
    const n = en.split(/\s+/).filter(Boolean).length;
    if (!en) v.push(kde + ': chybí en');
    if (n > MAX) v.push(kde + ': ' + n + ' slov (nejvýš ' + MAX + ')');
    const os = en.match(OSOBA);
    if (os && !String(o.osoba_duvod || '').trim()) v.push(kde + ': osoba „' + os[0] + '“ bez osoba_duvod (DECISIONS 2026-11-14 (6))');
    const cas = en.match(CAS);
    if (cas && !String(o.cas_nese || '').trim()) v.push(kde + ': časové slovo „' + cas[0] + '“ bez cas_nese (RUNAR_DESIGN „Délka a tvar obrazu“ 3)');
    if (!SEEKER.includes(o.seeker)) v.push(kde + ': seeker musí být ' + SEEKER.join(' | '));
    if (!String(o.sfera || '').trim()) v.push(kde + ': chybí sfera');
    if (!DOMENY.includes(o.domena)) v.push(kde + ': domena musí být ' + DOMENY.join(' | '));
    const mod = en.match(MODERNI);
    if (mod) v.push(kde + ': moderní věc „' + mod[0] + '“ (owner 2026-12-02)');
    const imp = en.match(IMPERIAL) || String(o.is || '').match(/\bmíl/i);
    if (imp) v.push(kde + ': jednotka „' + imp[0] + '“ — owner 2026-12-03: „já nejedu v mílích, ale km a metrech“');
    if (!String(o.is || '').trim()) v.push(kde + ': chybí islandská verze (is)');
    if (!String(o.is_overeno || '').trim()) v.push(kde + ': chybí is_overeno (Greynir + korpus, CLAUDE.md §2)');
    if (!String(o.skrtaci || '').trim()) v.push(kde + ': chybí skrtaci (postup-obraz 3.2)');
    const slova = o.slova || {};
    const bez = [...new Set(obsahova(en))].filter((w) => !Object.keys(slova).some((k) => k.toLowerCase().split(/\s+/).includes(w)));
    if (bez.length) v.push(kde + ': slovo bez místa ve významu: ' + bez.join(', '));
    for (const [k, vyz] of Object.entries(slova)) if (!String(vyz || '').trim()) v.push(kde + ': slovo „' + k + '“ nemá význam');
    if (plny && sfData) {
      // owner 2026-12-03 (kostra H64): co model s obrazem udělá, se ví napřed — system-obrazu.md oddíl 8
      if (!String(o.model_odhad || '').trim()) v.push(kde + ': chybí model_odhad — co model k obrazu nejspíš přidá (okolí, detail, úhel) a čeho se obraz musí vyvarovat (system-obrazu.md oddíl 8)');
      if (!String(o.posouzeni || '').trim()) v.push(kde + ': chybí posouzeni (soudce, který runu ZNÁ: nese sféru, nese význam podle popisu, věrohodnost podle zkušenosti, ownerovy vzory)');
      if (!jevIds.has(o.jeviste)) v.push(kde + ': jeviště „' + (o.jeviste || '') + '“ není v seznamu jevišť');
      const m = String(o.sfera || '').match(/^(\S+) (S\d+)$/);
      const runa = m && sfData.runy && sfData.runy[m[1]];
      const sf = runa && runa.sfery && runa.sfery[m[2]];
      if (!sf) v.push(kde + ': sféra „' + (o.sfera || '') + '“ není v sfery-vrstvy.json — obraz se skládá na sféru, která už existuje');
      else {
        (poRune[m[1]] = poRune[m[1]] || []).push(en);
        const nesene = new Set();
        for (const [k, vyz] of Object.entries(slova)) {
          const id = (String(vyz).match(/^\s*(V\d+|J)\b/) || [])[1];
          if (!id) v.push(kde + ': slovo „' + k + '“ — význam musí začínat vrstvou (V1…) nebo J (jeviště)');
          else if (id !== 'J' && !(runa.vrstvy || {})[id]) v.push(kde + ': slovo „' + k + '“ → ' + id + ', ale ta vrstva u runy ' + m[1] + ' není');
          else nesene.add(id);
        }
        for (const z of sf.vrstvy || []) if (!nesene.has(z)) v.push(kde + ': děj sféry potřebuje vrstvu ' + z + ' — v obraze ji nenese žádné slovo');
      }
    }
  }
  for (const [runa, ens] of Object.entries(poRune)) {
    const re = SYMBOL[runa];
    if (re && ens.length >= 3 && ens.every((e) => re.test(e))) v.push(soubor + ' ' + runa + ': všech ' + ens.length + ' obrazů stojí na symbolu runy (' + re.source + ') — význam runy je širší (owner 2026-12-03 „jediný obraz je krupobití“)');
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
  const SF = { jeviste: [{ id: 'plaz', nazev: 'chůze po pláži', zdroj: 'owner', domena: 'Land' }], runy: { Hagalaz: {
    vrstvy: { V1: { nazev: 'síla zvenčí', lidsky: 'l', citace: ['C'], podoby: ['vlna', 'kroupy'] }, V2: { nazev: 'co vypadalo pevně', lidsky: 'l', citace: ['C'], podoby: ['deka', 'stan'] },
      V3: { nazev: 'co je pryč', lidsky: 'l', citace: ['C'], podoby: ['a', 'b'] } },
    sfery: { S1: { nazev: 'Narušení', citace: ['C'], deje: 'V1 během chvíle vezme V2', vrstvy: ['V1', 'V2'], situace: 's', stin: 'x',
      souboj: { typ: 'B', proc: 'p' } } } } } };
  const ob = (id, en, slova) => ({ id, sfera: 'Hagalaz S1', jeviste: 'plaz', en, is: 'x', is_overeno: 'Greynir OK', seeker: 'v ději', domena: 'Land',
    skrtaci: 'vlna vezme deku', posouzeni: 'soudce zná runu: S1 sure', model_odhad: 'přidá okolí pláže', slova });
  const dobry = { sfery: 'sfery-vrstvy.json', obrazy: [ob('T1', 'On the beach one wave runs far and takes the shoes and the blanket.', { runs: 'V1 — běží', far: 'V1 — dál', shoes: 'V2 — co vypadalo bezpečně', beach: 'J — pláž', wave: 'V1 — síla zvenčí', takes: 'V1 — bere', blanket: 'V2 — co vypadalo bezpečně' })] };
  const sel = [];
  let pocet = 0;
  const ZK = (c, sf) => zkontroluj('t', c, sf === undefined ? SF : sf, 'C');
  const utok = (jm, fn, fs2) => {
    pocet++;
    const c = JSON.parse(JSON.stringify(dobry)), sf = JSON.parse(JSON.stringify(SF));
    fn(c.obrazy[0], c); if (fs2) fs2(sf);
    if (!ZK(c, sf).length) sel.push(jm);
  };
  if (ZK(dobry).length) sel.push('správný obraz neprošel: ' + ZK(dobry).join(' · '));
  utok('17 slov', (o) => { o.en = 'On the beach one wave runs far past all the rest and takes the blanket and the shoes away.'; });
  utok('for years bez důvodu', (o) => { o.en = 'For years one wave takes the blanket on the beach.'; o.slova.years = 'V1 — x'; });
  utok('all evening bez důvodu', (o) => { o.en = 'All evening one wave takes the blanket on the beach.'; o.slova.evening = 'V1 — x'; });
  utok('she bez důvodu', (o) => { o.en = 'On the beach one wave takes her blanket.'; });
  utok('slovo bez významu', (o) => { o.en = 'On the beach one wave takes the old blanket.'; });
  utok('bez seekera', (o) => { delete o.seeker; });
  utok('bez islandštiny', (o) => { o.is = ''; });
  utok('bez ověření IS', (o) => { o.is_overeno = ''; });
  utok('bez škrtací zkoušky', (o) => { o.skrtaci = ''; });
  utok('bez domény', (o) => { delete o.domena; });
  utok('moderní věc', (o) => { o.en = 'On the beach one wave takes the phone.'; o.slova.phone = 'V2 — x'; });
  // 2026-12-15 (P7): díry, kterými prošel text životní runy Isy
  utok('počet let slovem', (o) => { o.en = 'Nine years ago one wave took the blanket on the beach.'; o.slova.nine = 'V1 — x'; });
  utok('years later', (o) => { o.en = 'Years later one wave takes the blanket on the beach.'; o.slova.later = 'V1 — x'; });
  utok('lednice', (o) => { o.en = 'On the beach one wave takes the fridge.'; o.slova.fridge = 'V2 — x'; });
  utok('výpadek proudu', (o) => { o.en = 'The power goes out and one wave takes the blanket.'; o.slova.power = 'V2 — x'; });
  utok('míle', (o) => { o.en = 'A mile up the beach one wave takes the blanket.'; o.slova.mile = 'J — x'; });
  utok('bez posouzení', (o) => { o.posouzeni = ''; });
  utok('bez odhadu, co udělá model', (o) => { delete o.model_odhad; });
  utok('jeviště mimo seznam', (o) => { o.jeviste = 'kancelar'; });
  utok('sféra, která neexistuje', (o) => { o.sfera = 'Hagalaz S9'; });
  utok('slovo bez vrstvy', (o) => { o.slova.blanket = 'co vypadalo bezpečně'; });
  utok('slovo s vrstvou, kterou runa nemá', (o) => { o.slova.blanket = 'V7 — x'; });
  utok('děj sféry bez vrstvy V2', (o) => { o.slova.blanket = 'V1 — x'; o.slova.shoes = 'V1 — x'; });
  utok('všechny tři obrazy kroupy', (o, c) => { o.en = 'The hail takes the blanket.'; o.slova = { hail: 'V1 — x', takes: 'V1 — x', blanket: 'V2 — x' };
    c.obrazy.push({ ...o, id: 'T2' }, { ...o, id: 'T3' }); });
  pocet++; if (!ZK(dobry, null).length) sel.push('bez sfér');
  utok('citace mimo popis', () => {}, (sf) => { sf.runy.Hagalaz.vrstvy.V1.citace = ['vymyšleno']; });
  utok('vrstva s jedinou podobou', () => {}, (sf) => { sf.runy.Hagalaz.vrstvy.V1.podoby = ['kroupy']; });
  utok('sféra bez děje', () => {}, (sf) => { sf.runy.Hagalaz.sfery.S1.deje = ''; });
  utok('sféra bez ověřeného souboje', () => {}, (sf) => { delete sf.runy.Hagalaz.sfery.S1.souboj; });
  utok('souboj bez důvodu', () => {}, (sf) => { sf.runy.Hagalaz.sfery.S1.souboj.proc = ''; });
  utok('sféra s jednou vrstvou', () => {}, (sf) => { sf.runy.Hagalaz.sfery.S1.vrstvy = ['V1']; });
  utok('sféra s neznámou vrstvou', () => {}, (sf) => { sf.runy.Hagalaz.sfery.S1.vrstvy = ['V1', 'V9']; });
  utok('dvě vrstvy u runy', () => {}, (sf) => { delete sf.runy.Hagalaz.vrstvy.V3; });
  utok('bez jevišť', () => {}, (sf) => { sf.jeviste = []; });
  utok('jeviště bez domény', () => {}, (sf) => { delete sf.jeviste[0].domena; });
  utok('jeviště s doménou mimo pět', () => {}, (sf) => { sf.jeviste[0].domena = 'Current'; });
  // nesmí spadnout: dva obrazy s kroupami (pod tři se symbol nepočítá) a Kenaz P22 bez sfér
  const dva = JSON.parse(JSON.stringify(dobry));
  dva.obrazy[0].en = 'On the beach the hail takes the blanket and the shoes away.';
  dva.obrazy[0].slova = { beach: 'J — pláž', hail: 'V1 — x', takes: 'V1 — x', blanket: 'V2 — x', shoes: 'V2 — x' };
  dva.obrazy.push({ ...dva.obrazy[0], id: 'T2' });
  if (ZK(dva).length) sel.push('falešně červená: dva obrazy s kroupami (' + ZK(dva).join(' · ') + ')');
  const kenaz = { obrazy: [{ ...dobry.obrazy[0] }] };
  if (zkontroluj('docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json', kenaz, null, 'C').length) sel.push('falešně červená: Kenaz P22 bez sfér');
  // figura popření: opakování chytit, jednu větu a samotné „only“ pustit
  pocet++; if (!opakovaniFigury([{ kde: 'a', runa: 'Isa', en: 'The ice is not the end, only a pause.' }, { kde: 'b', runa: 'Isa', en: 'The river is not gone; it simply waits.' }]).length) sel.push('figura 2× u jedné runy');
  pocet++; if (!opakovaniFigury(Array.from({ length: 10 }, (_, i) => ({ kde: 'x' + i, runa: 'R' + i, en: i < 2 ? 'A circle closed, not a loss.' : 'The wave takes the shoes.' }))).length) sel.push('figura 2 z 10');
  if (opakovaniFigury([{ kde: 'a', runa: 'Kenaz', en: 'Kenaz is a light that reaches only a step ahead.' }, { kde: 'b', runa: 'Kenaz', en: 'Once the troll is named, no one sees plain rock.' }]).length) sel.push('falešně červená: samotné „only“ / samotné popření');
  { const rk = (zm) => Object.assign(['Kenaz', 'any', 'is', 'A b.', '', '', 'D', '', '', '', '', 'S4', 'x'], zm || {}), kn = [{ id: 'K', en: 'A b', is: 'is', sfera: 'Kenaz S4' }];
    if (vAppce([rk()], {}, kn).length) sel.push('obraz z knihovny v appce neprošel');
    if (vAppce([rk({ 12: undefined })], {}, []).length) sel.push('falešně červená: obraz v2 bez plánu vět');
    for (const [jm, r, sv, k] of [['obraz v appce bez návodu', rk(), {}, []], ['jiná islandština v appce', rk({ 2: 'annað' }), {}, kn], ['jiná sféra v appce', rk({ 11: 'S2' }), {}, kn],
      ['sváteční obraz bez návodu', rk({ 1: 'jol', 12: undefined }), { jol: {} }, []]]) { pocet++; if (!vAppce([r], sv, k).length) sel.push(jm); } }
  { const t = [{ id: 'K|x|0', v1: 'A b.', v3: 'The hand stops.' }], ok = { otisk: otiskVety('A b.', 'The hand stops.'), kamera: 'ruka', ctenar: 'p', datum: '2026-12-11', verdikt: 'projde' };
    const zv = (zm) => zkouskaVet(t, { vety: { 'K|x|0': Object.assign({}, ok, zm) } });
    if (zv({}).v.length || zv({}).pozor.length) sel.push('přečtená věta neprošla');
    if (zkouskaVet(t, { vety: { 'K|x|0': Object.assign({}, ok, { datum: '2026-12-15', pokyn: 'abc' }) } }, 'abc').v.length) sel.push('věta čtená pevným pokynem neprošla');
    if (zv({ verdikt: 'opravit', ceka: 'owner' }).v.length || zv({ verdikt: 'opravit', ceka: 'owner' }).pozor.length !== 1) sel.push('známá vada s důvodem má být POZOR');
    for (const [jm, vys] of [['věta bez slepého čtení', zkouskaVet(t, { vety: {} }).v], ['chybí celý záznam', zkouskaVet(t, null).v], ['změněné slovo po čtení', zkouskaVet([{ ...t[0], v3: 'The hand sings.' }], { vety: { 'K|x|0': ok } }).v],
      ['změněný obraz po čtení', zkouskaVet([{ ...t[0], v1: 'A c.' }], { vety: { 'K|x|0': ok } }).v], ['neprošla a nikdo neřekl proč zůstává', zv({ verdikt: 'vyhodit' }).v], ['záznam bez kamery', zv({ kamera: '' }).v],
      ['čtená po 2026-12-14 bez pevného pokynu', zv({ datum: '2026-12-14' }).v], ['čtená starým pokynem', zkouskaVet(t, { vety: { 'K|x|0': Object.assign({}, ok, { datum: '2026-12-15', pokyn: 'stary' }) } }, 'novy').v],
      ['pokyn smazaný', zkouskaVet(t, { vety: { 'K|x|0': Object.assign({}, ok, { datum: '2026-12-15', pokyn: '' }) } }, '').v]]) {
      pocet++; if (!vys.length) sel.push(jm); } }
  if (sel.length) { console.log('FAIL scripts/verify_obrazy_navrh.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_obrazy_navrh --test: ' + pocet + ' útoků chyceno, 2 správné případy prošly');
}

// ── Figura popření „X does not Y; it only Z“ — OPAKOVÁNÍ, ne figura sama (owner 2026-12-05: „takže to povolujeme“, kostra H74;
// k počítání: „k čemu nám to bude, pokud to bude jen někde ležet … najdi řešení“, DECISIONS 2026-12-05 (9): počet buď zastaví, nebo pryč).
// Jedna věta s figurou je v pořádku; vadí, když ji nese mnoho textů — čtenář pak každý den vidí tutéž stavbu. Měřeno: produkce se solem
// 0 z 277 EN čtení, celá produkce 5/277 (2 %); rané pokusy s Opusem 16/69 (23 %) — odtud dojem „tiku“ (kruh-rozbor.md oddíl 12).
// Brána: v knihovně V4 nejvýš 1 text s figurou na runu a nejvýš 1 z 10 textů celkem (od 10 textů). Vzor chytá popření + opravu
// („not … , only / simply / just“, „…, not a loss“), ne samotné „only“ ani samotné popření.
const FIGURA = [
  /\b(?:not|no|never|no longer|isn't|doesn't|don't|aren't|wasn't)\b[^.;:]{0,60}?(?:,|;|—|–|:)\s*(?:it\s+|they\s+|but\s+)?(?:is\s+|are\s+)?(?:only|simply|just)\b/i,
  /,\s+not\s+(?:a|an|the|to)?\s*[a-z]+(?:\s+[a-z]+){0,2}[.!?]?\s*$/i,
  /\b(?:do|does|is|are)\s+not\b[^.]{0,60}\.\s+(?:They|It)\s+[a-z]+/,   // „The runes do not predict your fate. They remind you…“
];
function figura(en) { return FIGURA.some(r => r.test(String(en || ''))); }
function opakovaniFigury(polozky) {   // polozky: [{kde, runa, en}]
  const v = [], sFig = polozky.filter(p => figura(p.en));
  const naRunu = {};
  for (const p of sFig) (naRunu[p.runa] = naRunu[p.runa] || []).push(p.kde);
  for (const [r, k] of Object.entries(naRunu)) if (k.length > 1) v.push('figura popření u runy ' + r + ' ' + k.length + '× (nejvýš 1): ' + k.join(', '));
  if (polozky.length >= 10 && sFig.length > Math.floor(polozky.length / 10))
    v.push('figura popření v ' + sFig.length + ' z ' + polozky.length + ' textů knihovny (nejvýš 1 z 10 — tatáž stavba všude): ' + sFig.map(p => p.kde).join(', '));
  return v;
}
module.exports = { figura, opakovaniFigury };

// ── Obraz V4 v appce musí mít záznam v knihovně (2026-12-08, owner: „děláš návrhy těch obrazů podle našeho návodu??“). Lab 2026-12-06 až 08 přidal osm obrazů
// rovnou do kódu; kontrola viděla jen obrazy-navrh.json, takže je návod (vrstvy → sféra → slova → posudek) minul. Teď: řádek RUNE_IMAGES s klíčem plánu vět
// (13. sloupec) nebo svátkem (IMG_SVATKY) má v knihovně záznam se STEJNÝM anglickým i islandským zněním. STARSI = skládačka Kenazu 2026-12-04 (slova a posudek
// v docs/eval/2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md); seznam se jen zkracuje.
const STARSI = new Set(['pisek', 'vrchol', 'lzice', 'svicka']);
function vAppce(radky, svatky, knihovna) {
  const v = [], n = (s) => norm(s).replace(/\.$/, '');
  for (const r of radky) {
    if (!(r[12] || svatky[r[1]]) || STARSI.has(r[12])) continue;
    const z = knihovna.find((o) => n(o.en) === n(r[3]));
    if (!z) v.push('v2/runar-character.js: obraz „' + r[3] + '“ (' + r[0] + ') není v knihovně V4 — napřed návod (system-obrazu.md oddíl 7), pak appka');
    else if (n(z.is) !== n(r[2])) v.push('v2/runar-character.js: obraz „' + r[3] + '“ má v appce jinou islandštinu než v knihovně (' + z.id + ')');
    else if (String(z.sfera || '').split(' ')[0] !== r[0] || (r[11] && z.sfera !== r[0] + ' ' + r[11])) v.push('v2/runar-character.js: obraz „' + r[3] + '“ je v appce ' + r[0] + ' ' + (r[11] || '') + ', v knihovně ' + z.sfera);
  }
  return v;
}
function radkyAppky() {
  const vm = require('vm'), S = { console, window: {}, document: { getElementById: () => null }, localStorage: { getItem: () => null, setItem() {} } };
  vm.createContext(S);
  for (const f of ['runar-config.js', 'runar-runes.js', 'runar-character.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'v2', f), 'utf8'), S);
  return { radky: vm.runInContext('RUNE_IMAGES.filter(function (r) { return !_imgVypnuto(r); })', S), svatky: vm.runInContext('IMG_SVATKY', S), plany: vm.runInContext('SFERY_VETY', S) };
}

// ── Věta 3 (posun děje) musí projít slepým čtením ve znění, které je v appce (2026-12-11, owner: „hvízdání v rukou je samozřejmě totální nesmysl. Jak to, že si to po
// sobě nekontroluješ?“). Příčina: posudek obrazu četl jen větu 1; pokračování konvice se po posudku změnilo a nové znění už nikdo nečetl, stálo v appce od
// 2026-12-08 a zvuk „vešel do pohybu“. Nesmysl nechytil ani lab, ani Gemini — četli, co se změnilo, ne co věta říká. Stroj fyziku nepozná; pozná, že ji nikdo
// nečetl: otisk = obraz + věta 3. Záznam píše slepý podagent, který nezná autora ani záměr (docs/postup-obraz.md oddíl 3 bod 8). Verdikt jiný než „projde“
// smí stát jen s polem ceka (proč je věta ještě v appce) — vypíše se jako POZOR, commit nezastaví.
const ZKOUSKA = 'docs/eval/2026-11-26-v4-sfery/knihovna/vety-zkouska.json';
const otiskVety = (v1, v3) => require('crypto').createHash('sha1').update(norm(v1) + '|' + norm(v3)).digest('hex').slice(0, 12);
// Owner 2026-12-13: „chyba u čtenářů mi přijde moc velká. Je to pořád dokola.“ Pokyn se psal pokaždé znovu → od 2026-12-14 se čte jen
// pevným pokynem (všechny bloky ``` v docs/slepy-ctenar.md); záznam nese jeho otisk. Změna pokynu = věty se čtou znovu (nový metr).
const POKYN = 'docs/slepy-ctenar.md', POKYN_OD = '2026-12-14';
function otiskPokynu(text) {
  if (text == null) { try { text = fs.readFileSync(path.join(ROOT, POKYN), 'utf8'); } catch (e) { text = ''; } }
  const b = text.split('```').filter((_, i) => i % 2 === 1).join('\n');
  return b.trim() ? require('crypto').createHash('sha1').update(norm(b)).digest('hex').slice(0, 12) : '';
}
function vetyDeje(radky, plany) {
  const ven = [];
  for (const [runa, obr] of Object.entries(plany || {})) for (const [klic, x] of Object.entries(obr)) {
    const r = radky.find((q) => q[0] === runa && q[12] === klic);
    if (r) (x.pokr || [x]).forEach((k, i) => ven.push({ id: runa + '|' + klic + '|' + i, v1: r[3], v3: k.z3 }));
  }
  return ven;
}
function zkouskaVet(vety, zaznam, pokyn) {
  const v = [], pozor = [], z = (zaznam && zaznam.vety) || {};
  if (pokyn === undefined) pokyn = otiskPokynu();
  for (const t of vety) {
    const q = z[t.id], kde = 'v2/runar-character.js: věta 3 „' + t.v3 + '“ (' + t.id + ') ';
    if (!q) v.push(kde + 'nemá slepé čtení — ' + ZKOUSKA);
    else if (q.otisk !== otiskVety(t.v1, t.v3)) v.push(kde + 'se od slepého čtení změnila — nech ji přečíst znovu a zapiš otisk ' + otiskVety(t.v1, t.v3));
    else if (!q.kamera || !q.ctenar || !/^20\d\d-\d\d-\d\d$/.test(q.datum || '')) v.push(kde + 'má záznam bez toho, co natočí kamera, kdo četl nebo kdy');
    else if (q.datum >= POKYN_OD && (!pokyn || q.pokyn !== pokyn)) v.push(kde + 'je čtená jinak než pevným pokynem ' + POKYN + (pokyn ? ' (pole pokyn má být ' + pokyn + ')' : ' — pokyn chybí'));
    else if (q.verdikt !== 'projde') (q.ceka ? pozor : v).push(kde + 'neprošla: ' + (q.nalez || '?') + (q.ceka ? ' — čeká: ' + q.ceka : ''));
  }
  return { v, pozor };
}

if (process.argv[2] === '--test') test();
else if (require.main === module) {
  const soubory = najdi(path.join(ROOT, 'docs', 'eval'), []);
  const vady = [], texty = [];
  for (const s of soubory) {
    const rel = path.relative(ROOT, s).replace(/\\/g, '/');
    let d = null; try { d = JSON.parse(fs.readFileSync(s, 'utf8')); } catch (e) { vady.push(rel + ': není platný JSON'); continue; }
    let sf = null;
    if (d && typeof d.sfery === 'string') {
      try { sf = JSON.parse(fs.readFileSync(path.join(path.dirname(s), d.sfery), 'utf8')); } catch (e) { vady.push(rel + ': sfery „' + d.sfery + '“ nejdou načíst'); }
    }
    vady.push(...zkontroluj(rel, d, sf, popisy()));
    for (const o of (d && Array.isArray(d.obrazy) ? d.obrazy : [])) {
      const sfr = String(o.sfera || '');
      texty.push({ kde: rel + ' ' + o.id, runa: sfr.includes(' ') ? sfr.split(' ')[0] : rel, en: o.en });   // bez jména runy ve sféře = runa souboru
    }
  }
  vady.push(...opakovaniFigury(texty));
  try {
    const a = radkyAppky(), kn = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/eval/2026-11-26-v4-sfery/knihovna/obrazy-navrh.json'), 'utf8')).obrazy || [];
    vady.push(...vAppce(a.radky, a.svatky, kn));
    let zk = null; try { zk = JSON.parse(fs.readFileSync(path.join(ROOT, ZKOUSKA), 'utf8')); } catch (e) { vady.push(ZKOUSKA + ': nejde načíst — ' + e.message); }
    const vz = zkouskaVet(vetyDeje(a.radky, a.plany), zk);
    vady.push(...vz.v); for (const t of vz.pozor) console.log('POZOR  ' + t);
  } catch (e) { vady.push('v2/runar-character.js: obrazy appky nejdou porovnat s knihovnou V4 — ' + e.message); }
  if (vady.length) { for (const v of vady) console.log('FAIL  ' + v); process.exit(1); }
  console.log('OK  návrhy obrazů: ' + soubory.length + ' souborů — sféra = děj mezi vrstvami, každé slovo nese vrstvu nebo jeviště, metrické jednotky, nejvýš ' + MAX + ' slov');
}
