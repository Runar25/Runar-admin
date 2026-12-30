// ㉶ VÝBĚR OBRAZU PRO ADMINA (2026-10-06, KUKY „přidej výběr obrazu pro admina“) — owner testuje jednu runu opakovaně a chce
// tentýž obraz víckrát; sáček mu dával pokaždé jiný. Seed-and-assert produkční cestou (§19): reader UI (_paintImgPin, setImgPin)
// → IMG_PIN → _seasonalImagery → buildReadingPrompt / buildNornsPrompt → řádek obrazu a `focus on:` / `áhersla:` → _drawsSPinem.
// Hlídá: zvolený obraz padne i mimo svou oblast a sezónu · zvolený význam drží, „střídat“ střídá · sáček a „poslední obraz“ se
// nečerpají · ne-admin volbu nemá · bez volby se nic nemění · prompt_draws nese pin jen u čtení na zvoleném obraze.
// Mutace 2026-10-06: ne-admin s volbou · zvolený obraz čerpá sáček · zvolený význam ignorován · volba jen v sezóně · volba ne ve
// spreadu · volba jen v „povolené“ oblasti → všech 6 FAIL. Dvě mutace jsou v dosažitelných stavech bez rozdílu, proto je test
// chytit nemůže: nenulovat _imgPinPouzit na začátku (každá banka má kandidáta, takže se příznak vždy přepíše) a filtrovat zvolený
// obraz oblastí (_imgPodleOblasti při prázdném výsledku vrací vstup).
//   node scripts/verify_image_pin.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'v2') + path.sep;
const st = {}, el = {};
const mk = (id) => (el[id] = el[id] || { id, innerHTML: '', textContent: '', value: '', title: '', style: {}, classList: { add() {}, remove() {}, toggle() {} } });
const S = { console: { log() {}, warn() {}, error() {} }, setTimeout: () => 0, clearTimeout() {}, navigator: {}, location: { search: '', href: '' }, addEventListener() {},
  document: { getElementById: mk, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => mk('x') },
  localStorage: { getItem: (k) => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); }, removeItem: (k) => { delete st[k]; } } };
S.window = S; S.globalThis = S; vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-character.js', 'runar-utils.js', 'runar-reading.js'])
  vm.runInContext(fs.readFileSync(D + f, 'utf8') + '\n;\n', S);
// Červenec: zvolený „cold“ obraz (poryv) by sezónou nikdy neprošel — volba ho musí pustit.
vm.runInContext('var lang = "en"; var currentUser = null; var readerRune = null; var __RD = Date; Date = function () { return new __RD(2026, 6, 15); }; Date.now = __RD.now;' +
  'var __s = 7; Math.random = function () { __s = (__s * 1103515245 + 12345) % 2147483648; return __s / 2147483648; };', S);
let fail = 0;
const rekni = (ok, popis) => { if (ok) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis); } };
const IM = vm.runInContext('RUNE_IMAGES', S), RU = vm.runInContext('RUNES', S), ADMIN = vm.runInContext('ADMIN_EMAILS', S)[0];
const runa = (n) => RU.find((r) => r.n === n), H = runa('Hagalaz');
const poryv = IM.find((r) => r[0] === 'Hagalaz' && r[3].indexOf('The squall strikes') === 0);
const okno = IM.find((r) => r[0] === 'Hagalaz' && r[3].indexOf('The storm breaks the window') === 0);
const bez = (t) => t.replace(/\.\s*$/, '');
const u = (area) => ({ name: 'Kuky', area, seeking: '', question: '', intention: '' });
const fokus = (p, l) => { const m = p.match(new RegExp((l === 'is' ? 'áhersla' : 'focus on') + ': ([^·\\n]+)')); return m ? m[1].trim() : ''; };
const id = (row) => S._imgId(row);

// 1) UI: admin vybere runu a obraz; ne-admin volbu nemá
S.localStorage.setItem('runar_img_pin', JSON.stringify({ Hagalaz: { img: id(poryv), vyz: '' } }));
vm.runInContext('currentUser = { email: ' + JSON.stringify(ADMIN) + ' }; readerRune = RUNES.find(function (r) { return r.n === "Hagalaz"; });', S);
S._paintImgPin();
rekni(el['img-pin'].style.display === 'flex', 'admin s vybranou runou volbu vidí');
rekni(el['img-pin-img'].innerHTML.indexOf('selected') !== -1 && el['img-pin-img'].innerHTML.indexOf('The squall strikes') !== -1, 'uložený obraz je ve výběru označen');
rekni(el['img-pin-vyz'].style.display === '' && (el['img-pin-vyz'].innerHTML.match(/<option/g) || []).length === 3, 'obraz se dvěma významy nabídne „střídat“ + 2 významy');
// 2026-10-06: ve výběru jsou i obrazy mimo sezónu a jsou poznat (v červenci je „cold“ poryv mimo sezónu, „any“ obraz ne)
const vol = el['img-pin-img'].innerHTML.split('<option').slice(2);
const opt = (zac) => vol.find((o) => o.indexOf(zac) !== -1) || '';
rekni(vol.length === IM.filter((r) => r[0] === 'Hagalaz').length, 'výběr nabízí všechny obrazy runy včetně mimosezónních (' + vol.length + ')');
rekni(opt('The squall strikes').indexOf('not this time of year') !== -1 && opt('The squall strikes').indexOf('in winter') !== -1
  && opt('The river swells').indexOf('not this time of year') === -1, 'mimosezónní obraz je označen, celoroční ne');
vm.runInContext('currentUser = { email: "nekdo@example.com" };', S);
S._paintImgPin();
rekni(vm.runInContext('IMG_PIN', S) === null && el['img-pin'].style.display === 'none', 'ne-admin: volba skrytá a IMG_PIN prázdný (los jako vždy)');
vm.runInContext('currentUser = { email: ' + JSON.stringify(ADMIN) + ' };', S);
S._paintImgPin();

// 2) zvolený obraz padne i mimo sezónu (červenec × „cold“) a sáček se nečerpá
// Sáček obrazů TÉTO runy (klíče s „rune_“). Sezónní pool má vlastní sáček, který se čerpá při každém čtení (CLAUDE.md „Obraznost“)
// a obrazy run nevybírá — do srovnání nepatří. Napřed dva běžné losy, ať je co porovnávat.
const sacekRuny = () => JSON.stringify(Object.entries(st).filter(([k]) => /^(seasonbag_[a-z]+_rune_|seasonlast_rune_|seasonmotif_rune_)/.test(k)).sort());
vm.runInContext('IMG_PIN = null;', S);
S.buildReadingPrompt(u('Inner Growth'), H, 'en', []); S.buildReadingPrompt(u('Inner Growth'), H, 'en', []);
S._paintImgPin();
const pred = sacekRuny();
const fEN = [];
for (let i = 0; i < 4; i++) {
  const p = S.buildReadingPrompt(u('Inner Growth'), H, 'en', []);
  if (p.indexOf(bez(poryv[3])) === -1) { rekni(false, 'zvolený obraz v promptu (tah ' + (i + 1) + ')'); break; }
  fEN.push(fokus(p, 'en'));
  if (!vm.runInContext('_imgPinPouzit', S)) rekni(false, '_imgPinPouzit po tahu ' + (i + 1));
}
rekni(fEN.length === 4, 'zvolený „cold“ obraz padá i v červenci, 4 tahy ze 4');
rekni(new Set(fEN).size === 2, 'význam „střídat“ dál střídá (' + fEN.join(' / ') + ')');
const po = sacekRuny();
rekni(pred !== '[]' && pred === po, 'sáček obrazů runy ani „poslední obraz“ se zvoleným obrazem nečerpají');

// 3) admin zvolí i význam → drží v obou jazycích; obraz cizí oblasti padne i tam
el['img-pin-img'].value = id(okno); S.setImgPin();
el['img-pin-vyz'].value = '1'; S.setImgPin();
const ulozeno = JSON.parse(st.runar_img_pin).Hagalaz;
rekni(ulozeno.img === id(okno) && ulozeno.vyz === '1', 'setImgPin uloží obraz i význam');
const altEN = okno[5].split('|'), altIS = okno[4].split('|');
let drzi = true;
for (let i = 0; i < 3; i++) {
  const pe = S.buildReadingPrompt(u('Career & Creativity'), H, 'en', []);
  const pi = S.buildReadingPrompt(u('Career & Creativity'), H, 'is', []);
  if (pe.indexOf(bez(okno[3])) === -1 || pi.indexOf(bez(okno[2])) === -1 || fokus(pe, 'en') !== altEN[1] || fokus(pi, 'is') !== altIS[1]) drzi = false;
}
rekni(drzi, 'obraz jen pro Love/Family padne i v Career; zvolený význam drží (EN ' + altEN[1] + ', IS ' + altIS[1] + ')');
const pS = S.buildNornsPrompt(u(''), ['Fehu', 'Hagalaz', 'Isa'].map(runa), 'en', []);
rekni(pS.indexOf(bez(okno[3])) !== -1 && vm.runInContext('_imgPinPouzit', S) === true, 'spread se zvolenou runou bere zvolený obraz');

// 4) prompt_draws: pin jen u čtení na zvoleném obraze
const pP = S.buildReadingPrompt(u(''), H, 'en', []);
rekni(S._drawsSPinem(pP, 'en').pin === 1, 'prompt_draws.pin = 1 u čtení na zvoleném obraze');
const pI = S.buildReadingPrompt(u(''), runa('Isa'), 'en', []);
rekni(!S._drawsSPinem(pI, 'en').pin && vm.runInContext('_imgPinPouzit', S) === false, 'jiná runa: los jako vždy, bez pin');

// 5) volba zpět na „náhodně“ → los; obraz jen pro Love/Family se v Career zase nevylosuje
el['img-pin-img'].value = ''; S.setImgPin();
rekni(!JSON.parse(st.runar_img_pin).Hagalaz, '„náhodně“ volbu smaže');
let cizi = 0;
for (let i = 0; i < 60; i++) if (S.buildReadingPrompt(u('Career & Creativity'), H, 'en', []).indexOf(bez(okno[3])) !== -1) cizi++;
rekni(cizi === 0 && vm.runInContext('_imgPinPouzit', S) === false, 'bez volby: obraz cizí oblasti 0× z 60, pin se nezapisuje');

// 6) P22 2026-12-02 (owner „1. ano 2. všechny tři“, DECISIONS 2026-12-02 (8)): sféra obrazu řídí úhel, konec a ✦ — jen single.
//    Každý obraz Kenazu se sférou se zvolí (IMG_PIN) a zadání se postaví produkční cestou EN i IS (builder → _promptKonec → _promptDraws).
//    Mutace 2026-12-02: úhel bez sféry (jen _randomAngle) · konec bez věty sféry · ✦ jen z Kolekce · sféra i ve spreadu → každá FAIL.
{
  const SF = vm.runInContext('SFERY_RUN', S), K = runa('Kenaz'), UI = vm.runInContext('UI_TEXT', S);
  const ANG = { en: vm.runInContext('READING_ANGLES', S), is: vm.runInContext('READING_ANGLES_IS', S) };
  const sfRady = IM.filter((r) => r[0] === 'Kenaz' && r[11] && SF.Kenaz[r[11]] && !S._imgVypnuto(r));   // řízené sféry (SFERY_RUN); obraz se stálým čtením (13. sloupec) tu v EN s otázkou tazatele, bez otázky ho hlídá oddíl 7
  let uhel = 0, konec = 0, mysl = 0, draws = 0, n = 0, otRuny = 0;
  const uhlyVidene = {};
  for (const row of sfRady) {
    vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(row), vyz: '' } }) + ';', S);
    const sf = SF.Kenaz[row[11]];
    for (const L of ['en', 'is']) for (let i = 0; i < 12; i++) {
      n++;
      const p = S.buildReadingPrompt(Object.assign(u(''), { question: row[12] && L === 'en' ? 'What now?' : '' }), K, L, []) + S._promptKonec('SINGLE', [K], L, true);
      const d = S._promptDraws(p, L) || {};
      if (sf.uhly.indexOf(d.angle) === -1) uhel++;
      (uhlyVidene[row[11]] = uhlyVidene[row[11]] || new Set()).add(d.angle);
      if (p.indexOf(sf.konec[L]) === -1) konec++;
      if (/grow out of the rune's question|eiga rót í spurningu/.test(p)) otRuny++;   // 2026-12-04: sféra řídí konec sama (4f2fb126)
      const zdroj = sf.mysl ? sf.mysl[L] : UI[L].coll_rune.Kenaz[0];
      if (p.indexOf(zdroj) === -1 || (sf.mysl && p.indexOf(UI[L].coll_rune.Kenaz[0]) !== -1)) mysl++;
      if (d.sfera !== row[11] || d.sfera_runa !== 'Kenaz' || (sf.mysl ? d.sfera_mysl !== row[11] : d.sfera_mysl)) draws++;
    }
  }
  const vsechny = Object.keys(uhlyVidene).every((k) => uhlyVidene[k].size === SF.Kenaz[k].uhly.length);
  rekni(sfRady.length >= 3 && !uhel && vsechny, 'sféra → úhel jen z její sady (' + sfRady.length + ' obrazů, se stálým čtením v EN s otázkou, ' + n + ' zadání; každá sféra prošla všechny své úhly)');
  rekni(!konec, 'sféra → za tvarem konce věta sféry (' + n + '/' + n + ')');
  rekni(!otRuny, 'sféra → v konci není otázka runy z Kolekce (' + otRuny + ' z ' + n + ')');
  rekni(!mysl, 'sféra → ✦ ze zdroje sféry (S2, S3), S1 z Kolekce[0]');
  rekni(!draws, 'prompt_draws nese sfera, sfera_runa a sfera_mysl');
  // bez sféry beze změny: jiná runa, a Kenaz ve spreadu (sféra řídí jen single)
  vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(sfRady.find((r) => r[11] === 'S2')), vyz: '' } }) + ';', S);
  const pF = S.buildReadingPrompt(u(''), runa('Fehu'), 'en', []) + S._promptKonec('SINGLE', [runa('Fehu')], 'en', true);
  const dF = S._promptDraws(pF, 'en') || {};
  const pN = S.buildNornsPrompt(u(''), ['Fehu', 'Isa', 'Kenaz'].map(runa), 'en', []) + S._promptKonec('NORNS', ['Fehu', 'Isa', 'Kenaz'].map(runa), 'en', true);
  const dN = S._promptDraws(pN, 'en') || {};
  const zadnaVeta = (p) => !Object.keys(SF.Kenaz).some((k) => p.indexOf(SF.Kenaz[k].konec.en) !== -1 || (SF.Kenaz[k].mysl && p.indexOf(SF.Kenaz[k].mysl.en) !== -1));
  // Norny tu hlídají jen to, že sféra spread neřídí. 2026-12-03 až 2026-12-06 spready ✦ neměly (DECISIONS 2026-12-03 (2)); od v5.44 mají
  // vlastní ✦ výkladu bez obrazu (DECISIONS 2026-12-06 (6)) — ta nesmí nést větu ani myšlenku sféry, a to hlídá zadnaVeta.
  rekni(!dF.sfera && zadnaVeta(pF) && !dN.sfera && zadnaVeta(pN) && pN.indexOf('the point of this whole reading') !== -1,
    'bez sféry beze změny: Fehu single i Kenaz ve spreadu (Norny, ✦ výkladu) bez věty sféry');
  // 2026-12-04 (V4 skládačka, owner „1. ano“): obraz se štítkem, který SFERY_RUN nezná (A–Z), jede bez řízení — žádná věta ani ✦ sféry,
  //   prompt_draws bez sfera, slovo významu z řádku v zadání — a štítek najde READING COMPOSITION (stejný dotaz jako _slozeniCteni
  //   v runar-reading.js: řádek RUNE_IMAGES podle prvních 40 znaků obrazu z prompt_draws). Mutace 2026-12-04: _sfera s náhradou neznámého štítku za S1 → FAIL
  //   (štítek přidaný do SFERY_RUN je legitimní změna — obraz pak přejde do řízených výš).
  // 2026-12-20 (H206): Kenaz má v appce jen sféry hesla S1–S3, takže skutečný obraz se štítkem mimo SFERY_RUN už není — test by neměl na čem běžet.
  //   Proto si jeden podstrčí: kopie obrazu S2 bez plánu se štítkem S9 a vlastním začátkem věty; po testu se z RUNE_IMAGES zase odebere.
  const vzor = IM.find((r) => r[0] === 'Kenaz' && r[11] === 'S2' && !S._imgVypnuto(r));
  const podstrceny = vzor && Object.assign(vzor.slice(), { 2: 'Prófunarmynd utan kúlnanna: ' + vzor[2], 3: 'Test image outside the spheres: ' + vzor[3], 11: 'S9', 12: '' });
  if (podstrceny && !IM.some((r) => r[0] === 'Kenaz' && r[11] && !SF.Kenaz[r[11]] && !S._imgVypnuto(r))) IM.push(podstrceny);
  const volne = IM.filter((r) => r[0] === 'Kenaz' && r[11] && !SF.Kenaz[r[11]] && !S._imgVypnuto(r));
  let vVada = 0, vN = 0;
  for (const row of volne) for (const L of ['en', 'is']) for (let i = 0; i < 4; i++) {
    vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(row), vyz: '' } }) + ';', S);
    const p = S.buildReadingPrompt(u(''), K, L, []) + S._promptKonec('SINGLE', [K], L, true);
    const d = S._promptDraws(p, L) || {};
    vN++;
    const obr = String(d.image || '').slice(0, 40);
    const sl = IM.filter((x) => x[11] && (x[2].slice(0, 40) === obr || x[3].slice(0, 40) === obr))[0];
    const vetaSfery = Object.keys(SF.Kenaz).some((k) => p.indexOf(SF.Kenaz[k].konec[L]) !== -1 || (SF.Kenaz[k].mysl && p.indexOf(SF.Kenaz[k].mysl[L]) !== -1));
    if (d.sfera || d.sfera_mysl || vetaSfery || p.indexOf(L === 'is' ? row[4] : row[5]) === -1 || !sl || sl[11] !== row[11]) vVada++;
  }
  { const ix = IM.indexOf(podstrceny); if (ix !== -1) IM.splice(ix, 1); }
  rekni(volne.length >= 1 && !vVada, 'sféra bez řízení (štítek mimo SFERY_RUN): ' + volne.length + ' obrazů × EN/IS, ' + vN + ' zadání — bez věty a ✦ sféry, slovo významu v zadání, štítek v READING COMPOSITION');
  // 7) 2026-12-23 (owner H238 „zatim jdeme staticky, at muzeme dokoncit kenaz“): obraz Kenazu má v EN bez otázky celé čtení napsané předem
  //    (SFERY_VETY). Hlídá: každý zapnutý obraz Kenazu má své čtení · text a ✦ stojí v zadání doslova a právě jednou · nic, co by modelu řeklo text
  //    změnit (úhel, pravidla obrazu, délka, oblast, hledání, záměr, jméno) · věta 2 se jménem runy jednou ze čtyř, jen kde je napsaná ·
  //    prompt_draws nese obraz, klíč a jméno · s otázkou tazatele, islandsky a u jiné runy běžná cesta. Do v5.59 tu byl plán vět ze zdrojů (H226).
  //    Mutace 2026-12-23 (scripts/protipriklady.py): i pro IS · i s otázkou · jméno pokaždé · ✦ ne ze stálého čtení · rekvizita obrazu v ✦.
  const VP = vm.runInContext('SFERY_VETY', S), VT = vm.runInContext('SFERY_VETY_POKYN', S).en;
  const zapnute = IM.filter((r) => r[0] === 'Kenaz' && !S._imgVypnuto(r));
  rekni(IM.every((r) => !r[12] || (VP[r[0]] && VP[r[0]][r[12]])) && Object.keys(VP.Kenaz).every((k) => zapnute.filter((r) => r[12] === k).length === 1) && zapnute.every((r) => r[12]),
    'stálá čtení ↔ obrazy: každý z ' + zapnute.length + ' zapnutých obrazů Kenazu má právě jedno čtení a naopak');
  const pocet = (p, t) => p.split(t).length - 1;
  // Klec slovníku (owner 2026-12-06): věta 2 ani ✦ nenese věc z obrazu (karta myslenka: význam bez obrazu). „warmth“ v ✦ konce večera je pocit, ne věc.
  const REKV = /\b(fire|flame|wood|driftwood|beach|boot|sand|grain|stone|palm|kettle|whistle|stove|pencil|paper|candle|church|cup|tea|torch|path|spoon|knife|knot|log)\b/i;
  const BEZNE = /READING ANGLE|THE ESSENCE LINE|THE IMAGE|^IMAGE — |short sentences|Length, once more|by name once|Kuky|land on |NO COLD READING/m;
  // 2026-12-23: pravidla pro každý text Rúnara (kostra/pravidla-textu.json, applies_to „all“) — hesla run hlídá verify_pravidla_textu.js, texty v kódu
  // nehlídal nikdo: otázka hrnku nesla „tomorrow“ (T09) a zastavil ji až opis v hesle.
  const PRAV = JSON.parse(fs.readFileSync(path.join(D, '../kostra/pravidla-textu.json'), 'utf8')).rules.filter((r) => (r.applies_to || []).includes('all'))
    .flatMap((r) => (r.patterns || []).map((x) => [r.id, new RegExp(x, 'i')]));
  const poruseno = (row, z) => [row[3], ...z.v2, z.jmeno, z.v3, z.v4, z.mysl].filter(Boolean).flatMap((t) => PRAV.filter(([, x]) => x.test(t)).map(([i]) => i + ' „' + t + '“'));
  rekni(PRAV.length > 0 && poruseno([0, 0, 0, 'How will it look tomorrow?'], { v2: [] }).length === 1, 'pravidla pro texty: ' + PRAV.length + ' vzorů, zkušební věta s „tomorrow“ padá');
  let dataVada = 0, stVada = 0, stN = 0, jmN = 0, otVada = 0, isVada = 0;
  const vse = { name: 'Kuky', area: 'Inner Growth', seeking: vm.runInContext('SEEKS', S).en[0], intention: vm.runInContext('INTENTIONS', S).en[0], question: '' };
  const zadani = (kdo, r, L) => S.buildReadingPrompt(kdo, r, L, []) + S._promptKonec('SINGLE', [r], L, true);
  for (const row of zapnute) {
    const z = VP.Kenaz[row[12]] || { v2: [] }, por = poruseno(row, z);
    if (por.length) { dataVada++; console.log('  pravidlo pro texty: ' + row[12] + ' ' + por.join(' · ')); }
    if (!z.v2.length || z.v2.length > 2 || z.v2.some((t) => /Kenaz/.test(t) || REKV.test(t)) || (z.jmeno && !/^Kenaz /.test(z.jmeno)) || !/\?$/.test(z.v4) || !/\.$/.test(z.v3)
      || !z.mysl || REKV.test(z.mysl) || z.mysl.split(' ').length > 12) { dataVada++; console.log('  data čtení: ' + row[12]); }
    vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(row), vyz: '' } }) + ';', S);
    Object.keys(st).filter((k) => k.indexOf('seasonbag_veta2_') === 0).forEach((k) => delete st[k]);
    const v2 = z.v2.concat(z.jmeno || []), padlo = [];
    for (let i = 0; i < 8; i++) {
      stN++;
      const p = zadani(i % 2 ? vse : u(''), K, 'en'), d = S._promptDraws(p, 'en') || {};
      const kt = v2.findIndex((v) => pocet(p, VT + '\nTEXT — ' + [row[3], v, z.v3, z.v4].join(' ') + '\n') === 1);
      const jm = kt !== -1 && v2[kt] === z.jmeno; padlo.push(v2[kt]); if (jm) jmN++;
      if (kt === -1 || BEZNE.test(p) || pocet(p, 'this line word for word: ' + z.mysl) !== 1 || pocet(p, z.mysl) !== 1 || !/JSON array/.test(p)
        || d.vety !== row[12] || d.vety_runa !== 'Kenaz' || d.vety_jmeno !== (jm ? 1 : 0) || d.vety_mysl !== 1 || d.image !== row[3].replace(/\.$/, '') || d.thought !== 1 || d.kws !== row[5]) stVada++;
      if (jm && vm.runInContext('_imgHotove', S) === null) stVada++;
      const po = zadani(Object.assign({}, vse, { question: 'What now?' }), K, 'en');
      if (po.indexOf(VT) !== -1 || po.indexOf('word for word') !== -1 || !/READING ANGLE/.test(po) || !/Length, once more/.test(po) || po.indexOf('What now?') === -1 || (S._promptDraws(po, 'en') || {}).vety) otVada++;
      const pi = zadani(u(''), K, 'is');
      if (pi.indexOf(VT) !== -1 || pi.indexOf(z.v3) !== -1 || (S._promptDraws(pi, 'is') || {}).vety || typeof (S._promptDraws(pi, 'is') || {}).angle !== 'number') isVada++;
    }
    for (let j = 0; j < 8; j += 4) { const c = padlo.slice(j, j + 4); if (c.filter((x) => x === z.jmeno).length !== (z.jmeno ? 1 : 0) || z.v2.some((v) => c.indexOf(v) === -1)) stVada++; }
  }
  const pFe = zadani(u(''), runa('Fehu'), 'en');
  rekni(!dataVada, 'stálá čtení: věta 2 a ✦ bez věcí z obrazu, jméno jen ve verzi jmeno, věta 4 je otázka (vadných ' + dataVada + ')');
  rekni(zapnute.length >= 8 && stN === zapnute.length * 8 && jmN > 0 && !stVada, 'stálé čtení: ' + stN + ' EN zadání — text i ✦ doslova jednou, nic, co by ho měnilo, jméno runy jednou ze čtyř (celkem ' + jmN + '×), draws (vadných ' + stVada + ')');   // 2026-12-30 (H302): počet se čte z obrazů, ne napevno 88
  rekni(!otVada && !isVada && pFe.indexOf(VT) === -1 && /READING ANGLE/.test(pFe) && /Length, once more/.test(pFe), 's otázkou tazatele (vadných ' + otVada + '), islandsky (vadných ' + isVada + ') a u Fehu běžná cesta');
  vm.runInContext('IMG_PIN = null;', S);
  // 8) 2026-12-07 sváteční obraz (IMG_SVATKY): mimo okno nikdy · v okně padne hned a do konce roku už ne, ani u dalšího čtení · další rok znovu · ne dřív
  //    a ne později než okno · sáček runy nečerpá. Datum se podstrkuje jako výš (Date).
  const den = (r, m, d) => vm.runInContext('Date = function () { return new __RD(' + r + ', ' + (m - 1) + ', ' + d + '); }; Date.now = __RD.now;', S);
  const jeSvatek = () => { const x = (S._promptDraws(S.buildReadingPrompt(u(''), K, 'en', []), 'en') || {}).image; const r = IM.find((q) => q[3].replace(/\.$/, '') === x); return !!r && r[1] === 'jol'; };
  const kolik = (n) => Array.from({ length: n }, jeSvatek).filter(Boolean).length;
  const nic = []; for (const [m, d] of [[12, 1], [12, 16], [1, 5], [2, 10], [10, 20], [7, 1]]) { den(2026, m, d); nic.push(kolik(20)); }
  den(2026, 12, 17); const prvni = jeSvatek(), pak = kolik(20);
  den(2026, 12, 31); const tyzRok = kolik(10);
  den(2027, 12, 31); const dalsi = jeSvatek(), dalsiPak = kolik(10);
  // 2026-12-08: obraz „nejdelší noc je pryč“ až po slunovratu · Vánoce jednou za rok napříč runami · štítek S<sféra>.<pořadí> jedinečný a sféra má jméno
  const padlSv = (r, L) => { const x = (S._promptDraws(S.buildReadingPrompt(u(''), runa(r), L, []), L) || {}).image; const q = IM.find((y) => y[0] === r && y[L === 'is' ? 2 : 3].replace(/\.$/, '') === x); return q ? q[1] : ''; };
  den(2028, 12, 21); const jPred = Array.from({ length: 20 }, () => padlSv('Jera', 'en')).filter((x) => x === 'solstice').length;
  den(2028, 12, 22); const jPo = padlSv('Jera', 'is');
  den(2028, 12, 24); const ge = padlSv('Gebo', 'is'), ot = Array.from({ length: 12 }, () => padlSv('Othila', 'en')).filter((x) => x === 'jol').length;
  den(2029, 12, 24); const ot2 = padlSv('Othila', 'en');
  rekni(jPred === 0 && jPo === 'solstice' && ge === 'jol' && ot === 0 && ot2 === 'jol', 'sváteční obraz dalších run: Jera až po slunovratu, Vánoce jednou za rok napříč runami (' + [jPred, jPo, ge, ot, ot2].join('/') + ')');
  const st2 = IM.filter((r) => r[11] && !S._imgVypnuto(r)).map((r) => r[0] + ' ' + S._imgStitek(r));
  rekni(st2.length >= 8 && new Set(st2).size === st2.length && st2.every((x) => /S\d\.\d+$/.test(x)) && IM.every((r) => !r[11] || S._sferaJmeno(r[0], r[11], 'en') && S._sferaJmeno(r[0], r[11], 'is')),
    'štítek pro ownera: každý obraz sféry má své S<sféra>.<pořadí> a každá sféra jméno (' + st2.length + ' obrazů)');
  rekni(nic.every((x) => x === 0) && prvni && pak === 0 && tyzRok === 0 && dalsi && dalsiPak === 0,
    'sváteční obraz: jen v okně kolem svátku, hned napoprvé, pak až příští rok (mimo okno ' + nic.join('/') + ', po prvním ' + pak + '/' + tyzRok + '/' + dalsiPak + ')');
}

if (fail) { console.log('\n' + fail + ' selhalo'); process.exit(1); }
console.log('\nOK    výběr obrazu pro admina: obraz i význam drží (mimo sezónu i oblast, single i spread), sáček netknutý, ne-admin bez volby, pin v prompt_draws; sféra obrazu řídí úhel, konec a ✦ (single)');
