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
  const sfRady = IM.filter((r) => r[0] === 'Kenaz' && r[11] && SF.Kenaz[r[11]] && !S._imgVypnuto(r));   // řízené sféry (SFERY_RUN); obraz s plánem vět (13. sloupec) tu jen IS, jeho EN hlídá oddíl 7
  let uhel = 0, konec = 0, mysl = 0, draws = 0, n = 0, otRuny = 0;
  const uhlyVidene = {};
  for (const row of sfRady) {
    vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(row), vyz: '' } }) + ';', S);
    const sf = SF.Kenaz[row[11]];
    for (const L of row[12] ? ['is'] : ['en', 'is']) for (let i = 0; i < 12; i++) {
      n++;
      const p = S.buildReadingPrompt(u(''), K, L, []) + S._promptKonec('SINGLE', [K], L, true);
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
  rekni(sfRady.length >= 3 && !uhel && vsechny, 'sféra → úhel jen z její sady (' + sfRady.length + ' obrazů, s plánem vět jen IS, ' + n + ' zadání; každá sféra prošla všechny své úhly)');
  rekni(!konec, 'sféra → za tvarem konce věta sféry (' + n + '/' + n + ')');
  rekni(!otRuny, 'sféra → v konci není otázka runy z Kolekce (' + otRuny + ' z ' + n + ')');
  rekni(!mysl, 'sféra → ✦ ze zdroje sféry (S2, S3), S1 z Kolekce[0]');
  rekni(!draws, 'prompt_draws nese sfera, sfera_runa a sfera_mysl');
  // bez sféry beze změny: jiná runa, a Kenaz ve spreadu (sféra řídí jen single)
  vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(sfRady.find((r) => r[11] === 'S2' && !r[12])), vyz: '' } }) + ';', S);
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
  const vzor = IM.find((r) => r[0] === 'Kenaz' && r[11] === 'S2' && !r[12] && !S._imgVypnuto(r));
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
  // 7) 2026-12-04 (owner 20:56 „1. zkusime to. 2. ano“, DECISIONS 2026-12-04 (3)): obraz s řádkem v SFERY_VETY dostane v EN věty 1–4 ze zdrojů
  //    sféry — každý pokyn plánu doslova jednou, žádný úhel, žádný rámec esence, žádný tvar konce z losu ani otázka runy, bez věty o druhém
  //    obrazu, ✦ z Kolekce, prompt_draws nese vety a obraz. IS téhož obrazu a obrazy bez řádku plánu beze změny (úhel ano, plán ne).
  //    Mutace 2026-12-04: _vetyPlan vždy null → FAIL · _vetyPlan i pro IS → FAIL · úhel u plánu ponechán → FAIL.
  const VP = vm.runInContext('SFERY_VETY', S), VT = vm.runInContext('SFERY_VETY_POKYN', S).en;
  const KONCE = [].concat(vm.runInContext('ENDING_OPEN', S), vm.runInContext('ENDING_HEAVY', S));
  const planRady = IM.filter((r) => r[0] === 'Kenaz' && r[12] && VP.Kenaz && VP.Kenaz[r[12]] && !S._imgVypnuto(r));
  rekni(IM.every((r) => !r[12] || (VP[r[0]] && VP[r[0]][r[12]])) && Object.keys(VP.Kenaz).every((k) => IM.filter((r) => r[12] === k).length === 1),
    'klíč plánu vět (13. sloupec) ↔ SFERY_VETY: každý obraz má svůj plán a každý plán právě jeden obraz');
  const pocet = (p, t) => p.split(t).length - 1;
  let pVada = 0, plN = 0, isVada = 0, pokrVada = 0, pokrN = 0, otazN = 0;
  // Klec slovníku (owner 2026-12-06): u řádku s pokračováním nesmí napětí ani zdroj ✦ nést podstatné jméno obrazu nebo pokračování.
  // 2026-12-22 (H127, H224): z2 naopak stojí v obraze a jmenuje runu — do té doby tu byla v zákazu a věta 2 utíkala k lidem.
  const REKV = /\b(fire|flame|wood|driftwood|beach|boot|sand|grain|stone|palm|warmth|feed\w*|alive|kettle|whistle|stove|pencil|paper|candle|flame|church)\b/i;
  for (const row of planRady) {
    const z = VP.Kenaz[row[12]];
    const plan = (k) => [VT.v1, VT.v2.replace('{Z}', z.z2).replace('{R}', 'Kenaz'), (z.pokr ? VT.v3p : VT.v3).replace('{Z}', k.z3), VT.v4.replace('{N}', k.n)];
    const varianty = (z.pokr || [z]).map(plan), padlo = [];
    Object.keys(st).filter((k) => k.indexOf('seasonbag_pokr_') === 0).forEach((k) => delete st[k]);   // sáček načatý oddílem 6 by posunul kola (3 pokračování)
    if (!z.mysl || REKV.test(z.mysl)) { pokrVada++; console.log('  ✦ bez zdroje sféry nebo s rekvizitou: ' + row[12]); }   // 2026-12-07 (hlášení 6fdc986d: ✦ z Kolekce pořád o kroku před sebou)
    if (z.pokr && [z.mysl || '', z.otaz || ''].concat(z.pokr.map((k) => k.n)).some((t) => REKV.test(t))) { pokrVada++; console.log('  rekvizita obrazu mimo obraz: ' + row[12]); }
    if (!/\bKenaz\b/.test(z.z2)) { pokrVada++; console.log('  věta 2 nejmenuje runu v obraze: ' + row[12]); }
    vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(row), vyz: '' } }) + ';', S);
    for (let i = 0; i < 6; i++) {
      plN++;
      const p = S.buildReadingPrompt(u(''), K, 'en', []) + S._promptKonec('SINGLE', [K], 'en', true);
      const d = S._promptDraws(p, 'en') || {};
      const sedi = varianty.map((v) => v.every((x) => pocet(p, x) === 1));
      // 2026-12-20 (H205, H206): písek má dvě znění TÉHOŽ napětí (podskupina obrazu, v nabídce vždy jen jedno) — stejné n tu není cizí pokračování.
      const vybrane = (z.pokr || [])[sedi.indexOf(true)] || {};
      const jina = (z.pokr || []).some((k, j) => !sedi[j] && (p.indexOf(k.z3) !== -1 || (k.n !== vybrane.n && p.indexOf(k.n) !== -1)));   // druhé pokračování v zadání být nesmí
      if (z.pokr) { pokrN++; padlo.push(d.vety_pokr); if (jina || d.vety_pokr !== sedi.indexOf(true) || (z.mysl && (d.vety_mysl !== 1 || pocet(p, z.mysl) !== (vybrane.konec ? 0 : 1)))) pokrVada++;
        // 2026-12-22 (H226): pokračování, které děj uzavře (konec), dává ✦ otázku; otevřené výrok — nikdy obojí, a tvar stojí i v pokynu
        const o = !!vybrane.konec; if (o) otazN++;
        if ((o && !z.otaz) || (z.otaz && pocet(p, z.otaz) !== (o ? 1 : 0)) || !!d.vety_otaz !== o || /as one open question, and end there/.test(p) !== o || /as something noticed about how things go, and end there/.test(p) === o) pokrVada++; }
      if (d.vety_mysl !== 1 || /turn it toward the seeker|grown from what/.test(p) || !/and end there\./.test(p)) pokrVada++;   // 2026-12-07 (fa8567cd „including you“)
      // 2026-12-22: nevyplněné {R}/{Z}/{N} v hotovém zadání (pokyn měl {R} dvakrát, replace vymění jen první) — srovnání s plánem to nevidělo
      const spatne = /\{[A-Z]\}/.test(p) || sedi.filter(Boolean).length !== 1 || /READING ANGLE/.test(p) || /THE ESSENCE LINE/.test(p)
        || KONCE.some((k) => p.indexOf(k) !== -1) || /grow out of the rune's question/.test(p) || /A second picture earns its place/.test(p)
        || (p.indexOf(UI.en.coll_rune.Kenaz[0]) === -1) !== !!z.mysl || d.vety !== row[12] || d.vety_runa !== 'Kenaz' || typeof d.angle === 'number'
        || d.image !== row[3].replace(/\.$/, '');
      if (spatne) pVada++;
      const pi = S.buildReadingPrompt(u(''), K, 'is', []) + S._promptKonec('SINGLE', [K], 'is', true);
      const di = S._promptDraws(pi, 'is') || {};
      if (varianty.some((w) => w.some((v) => pi.indexOf(v) !== -1)) || (z.mysl && pi.indexOf(z.mysl) !== -1) || di.vety || typeof di.angle !== 'number') isVada++;
    }
    if (z.pokr) for (let j = 0, k = z.pokr.length; j + k <= padlo.length; j += k) if (new Set(padlo.slice(j, j + k)).size !== k) pokrVada++;   // sáček: v každém kole všechna pokračování
  }
  rekni(pokrN >= 12 && otazN * 4 >= pokrN && !pokrVada, 'obraz na části (pokr): ' + pokrN + ' zadání (✦ otázka ' + otazN + ') — vždy právě jedno pokračování se svým napětím, střídá se, ✦ ze zdroje sféry, rekvizity obrazu jen v obraze a pokračování (vadných ' + pokrVada + ')');
  // obraz bez řádku plánu (S3) a jiná runa: žádná věta plánu, úhel z losu
  vm.runInContext('IMG_PIN = ' + JSON.stringify({ Kenaz: { img: id(sfRady.find((r) => r[11] === 'S3')), vyz: '' } }) + ';', S);
  const pS3 = S.buildReadingPrompt(u(''), K, 'en', []) + S._promptKonec('SINGLE', [K], 'en', true);
  const pFe = S.buildReadingPrompt(u(''), runa('Fehu'), 'en', []) + S._promptKonec('SINGLE', [runa('Fehu')], 'en', true);
  const bezPlanu = [pS3, pFe].every((p) => /READING ANGLE/.test(p) && p.indexOf(VT.v1) === -1 && !/Your source: "/.test(p) && !(S._promptDraws(p, 'en') || {}).vety);
  rekni(planRady.length >= 6 && !pVada && !isVada && bezPlanu,
    'plán vět podle sféry: ' + planRady.length + ' obrazů × ' + plN / planRady.length + ' EN zadání — každý pokyn plánu 1×, bez úhlu, esence, losovaného konce, otázky runy a věty o druhém obrazu, ✦ ze sféry, draws vety (vadných ' + pVada + '); IS téhož obrazu beze změny (vadných ' + isVada + '); S3 a Fehu bez plánu');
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
  rekni(st2.length > 10 && new Set(st2).size === st2.length && st2.every((x) => /S\d\.\d+$/.test(x)) && IM.every((r) => !r[11] || S._sferaJmeno(r[0], r[11], 'en') && S._sferaJmeno(r[0], r[11], 'is')),
    'štítek pro ownera: každý obraz sféry má své S<sféra>.<pořadí> a každá sféra jméno (' + st2.length + ' obrazů)');
  rekni(nic.every((x) => x === 0) && prvni && pak === 0 && tyzRok === 0 && dalsi && dalsiPak === 0,
    'sváteční obraz: jen v okně kolem svátku, hned napoprvé, pak až příští rok (mimo okno ' + nic.join('/') + ', po prvním ' + pak + '/' + tyzRok + '/' + dalsiPak + ')');
}

if (fail) { console.log('\n' + fail + ' selhalo'); process.exit(1); }
console.log('\nOK    výběr obrazu pro admina: obraz i význam drží (mimo sezónu i oblast, single i spread), sáček netknutý, ne-admin bez volby, pin v prompt_draws; sféra obrazu řídí úhel, konec a ✦ (single)');
