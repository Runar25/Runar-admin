// verify_kostra_v4.js — kostra V4 (rozcestník docs/eval/2026-11-26-v4-sfery/kostra-v4.md + karty pojmů v kostra-v4/) se smí opřít jen o ověřené
// ownerovo rozhodnutí nebo směr.
//
// Proč (owner 2026-12-03): „moje poznámky, které nejsou cesta pro systém, jsi uvedl jako kostru“ · „jak to, že jsi to jen zapsal bez
// ověření? … všechno, co dostaneš od někoho, musíš zkontrolovat. I ode mě.“ CODE-read zapsal do kostry ownerovu pochybnost („3. věta teď
// už nevím, co má dělat“) jako obsah a ownerovy otázky nahlas o emoci (předané jinou session) jako směr, který porušoval jádro (4J2, 4J7).
// Pravidlo „ownerovo slovo není zadání“ stálo v paměti od 2026-09-12 a bylo porušeno počtvrté → stroj (CLAUDE.md §30).
// 2026-12-13 (CODE-tune, owner „sessions teď na ničem nepracují. aktualizuj kostru.“, návrh kostra-stavba-navrh.md verze 3): kostra je
// rozcestník (cíl, kruh, jádro, karty, Na stole, Mapa) a jedna KARTA na pojem se stavem. Důvod: výklady žily dva dny jen v labu a ostatní
// session o nich nevěděly; jeden soubor o 37 tisících znaků s řádky přes 1 300 znaků se nečetl a session psaly vlastní souhrny.
//
// Co hlídá:
//   - každý bod oddílu 2 historie (H<n>) má v kostra-v4-zdroje.json TYP a OVĚŘENO (proti čemu zkontrolován) — nový ownerův výrok neprojde
//     do historie, dokud se neurčí, čím je, a neověří;
//   - každé H citované v rozcestníku nebo kartě existuje v historii i v rejstříku;
//   - PLATNÝ ŘÁDEK (rozcestník před „## On the table“, karta mimo „## Gaps and open“) bez 🔶/❓ cituje aspoň jedno H typu
//     rozhodnutí/směr a žádné H typu otázka/pochybnost/přemýšlení/příklad/hodnocení;
//   - přebité H (pole prekonano) smí stát jen na řádku, který cituje i to, co ho přebilo;
//   - ORIGINÁL (2026-12-08): bod od H100 má doslovnou citaci a pole puvod, které zapíše scripts/utils/citace_ownera.py (kde to owner řekl, jestli to nebyla
//     otázka, pochybnost nebo text Gemini); příznak u pravidla chce pole otazka; citace změněná po ověření = jiný otisk = FAIL;
//   - KASKÁDA (owner 2026-12-03, H61: „historie roste a pozdější session ji číst nebude“): platný bod historie (rozhodnutí/směr) bez pole
//     prekonano ani jednorazove, který rozcestník ani žádná karta necituje = FAIL;
//   - DÉLKA: platná část rozcestníku nejvýš MAX_ROZCESTNIK řádků, karta nejvýš MAX_KARTA řádků a platný řádek nejvýš MAX_ZNAKU znaků
//     (do 2026-12-13 se strop měřil jen v řádcích a obcházel se řádky o 1 300 znacích);
//   - v platných řádcích žádná citace v uvozovkách „…“ delší než 10 slov — ownerova slova bydlí v historii (owner 2026-12-03: „pokud tam jsou
//     moje slova čistě zapsaná bez pořádného popisu, je to pravděpodobně špatně“);
//   - KARTY: každá má řádek **State:** STABLE | MOVING | POSTPONED; MOVING míří odkazem na existující soubor (lab, kde se pracuje);
//     každá je v tabulce „## Cards“ rozcestníku se stejným stavem; karta, na kterou rozcestník odkazuje, existuje;
//   - BLOK Z KÓDU: <!-- kod:ID --> … <!-- /kod --> v kartě musí sedět s tím, co z kódu vyčte KOD[ID]; zastaralý blok se hlásí na KARTĚ
//     i na ZDROJOVÉM SOUBORU kódu, takže zastaví commit, který hodnotu v kódu mění (obnova: --kod). Pre-commit nic sám nepřepisuje:
//     ve sdíleném stromě by do cizího commitu přibalil necommitnutou práci jiné session na kartě;
//   - MAPA (owner 2026-12-06, H83: „v kostře má být všechno … pokud je něco nezařazeného, musíme to zařadit tak, abychom to mohli vidět“):
//     každý .md/.json labu V4 a Kenazu má odkaz v „## Map“ (karty v kostra-v4/ ne — ty vede tabulka Karty), každý rozhovor řádek
//     v konzultace/README.md, lab od 2026-11-26, který mluví o V4, je v mapě a žádný odkaz mapy nemíří do prázdna. Mimo mapu: data testů
//     (t0–t4b, test-zameny), stare/, skripty/. Rozcestník ani karty neodkazují do archivu (H86).
//   - CELÝ RÚNAR (2026-12-14, owner „v kostře nám chybí životní runa! projdi celého Rúnara a zjisti, co ještě chybí“): kostra vznikala
//     z pojmů labu, ne z appky — životní runa z ní vypadla při přestavbě 2026-12-03 a nikdo si toho nevšiml. Oddíl „## All of Rúnar“ musí
//     jmenovat každou záložku appky (`atab_*` v anglickém UI_TEXT, `v2/runar-translations.js` — nová záložka bez řádku = FAIL) a každý
//     jeho řádek míří na kartu, nebo nese „❓ <čísla>“ otázek, které v kartě nebo v „Open across cards“ opravdu jsou.
//   - ČIDLO (--cidlo, karta session; nezastaví): lab V4, do kterého se za 14 dní commitovalo, a přitom není v řádku Stav žádné karty ani
//     Na stole → POZOR; karta MOVING, jejíž cíl 14 dní stojí → POZOR „visí“. Hranice: lab s „**Stav labu:** uzavřeno“ v README se
//     neohlásí; stroj nepozná, jestli práce skončila — stav nastavuje session.
// Životní cyklus: rozcestník, karty nebo historie chybí → FAIL s důvodem; řádek bez H se nehlídá (jádro, odkazy na D a soubory);
// nové H v historii bez záznamu = FAIL.
//   - ROZHRANÍ (2026-12-30, owner: „jak je mozne ze tyhle podstatne veci mines“): rozhodnutí padají i při práci na vzhledu v kartě
//     kostra/rozhrani-v4.md, kterou vede jiná session. Změnila-li se od posledního srovnání s kartami V4, --cidlo to ukáže prvním
//     řádkem; po srovnání --srovnano zapíše otisk. Nezastaví commit (kartu mění jiná lane).
//   - PLATNÉ ZVLÁŠŤ, NÁVRHY ZVLÁŠŤ (2027-01-01, owner H364: „rad bych videl cistou V4“): v oddílu „## Valid in V4“ stojí jen platné řádky,
//     návrhy v „## Proposals — not valid“. Do té doby byly namíchané (v kartách 97 řádků 🔶 mezi platnými) a dva řádky o téže věci si v kartě
//     runy dne odporovaly. Platná část karty má vlastní strop MAX_PLATNE. Uzavřený řádek (✔, ~~) v „Gaps and open“ nezůstává a číslo nápadu N
//     je v celé kostře jen jednou (N8 a N30 byly dvakrát).
//   - MAPA VRSTEV kostra/vrstvy-v4.json: každá citace stojí v řádku, který ji vlastní (scripts/utils/vrstvy_v4.js).
//   node scripts/verify_kostra_v4.js --srovnano  karta rozhraní srovnána s kartami V4 (zapíše otisk)
//   node scripts/verify_kostra_v4.js          kontrola
//   node scripts/verify_kostra_v4.js --kod    přepíše bloky z kódu v kartách
//   node scripts/verify_kostra_v4.js --cidlo  stav karet a POZOR (pro kartu session)
//   node scripts/verify_kostra_v4.js --test   útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const DIR = 'docs/eval/2026-11-26-v4-sfery/';
const K = DIR + 'kostra-v4.md', KARTY = DIR + 'kostra-v4/';
// typ „pokyn“ (2026-12-03): paměť ownerovo-slovo-neni-spec (dnes docs/pravidla.md „Věta 4“) ho po zkrácení (CODE-tune) počítá mezi typy, které smí do pravidel
const PLATNE_TYPY = ['rozhodnutí', 'pokyn', 'směr'];
const MAX_CITACE = 10;
// 2027-01-01: celek 70 → 75 (hlavička oddílu návrhů jsou čtyři řádky navíc); co se čte napřed, hlídá nový strop platné části
const MAX_ROZCESTNIK = 90, MAX_KARTA = 75, MAX_PLATNE = 45, MAX_ZNAKU = 700;
// 2026-12-16 (CODE-tune, owner H169 „všechno, z čeho se čerpá“ do EN a IS): karty a rozcestník jsou anglicky, nadpisy a stavy taky
const STAVY = ['STABLE', 'MOVING', 'POSTPONED'];
const TYPY = ['rozhodnutí', 'pokyn', 'směr', 'otázka', 'pochybnost', 'přemýšlení', 'příklad', 'hodnocení'];

function hVHistorii(hist) {
  const i = hist.indexOf('## 2.'), j = hist.indexOf('## 3.', i);
  const blok = i >= 0 ? hist.slice(i, j > i ? j : undefined) : '';
  return new Set((blok.match(/^(\d+)\. /gm) || []).map((x) => 'H' + parseInt(x, 10)));
}

const VYKLAD_OD = 167;   // 2026-12-16: první bod po zavedení pole vyklad (H166 bylo poslední zapsané bez něj)
const VAHY = ['fixed', 'decision', 'direction', 'example'];
const CITACE_OD = 100;   // body 1–99 prošly ruční kontrolou 2026-12-08 (kruh-rozbor.md oddíl 18); část z nich jsou parafráze bez citace
function textBodu(hist, h) {
  const t = hist.replace(/\r/g, ''), i = t.indexOf('## 2.'), j = t.indexOf('\n## 3.', i), blok = i >= 0 ? t.slice(i, j > i ? j : undefined) : '';
  const m = blok.split(/\n(?=\d+\. )/).find((x) => x.startsWith(h.slice(1) + '. '));
  return m ? m.split('\n\n')[0].trim() : '';
}
const otisk = (t) => require('crypto').createHash('sha1').update(t.replace(/\s+/g, ' ').trim(), 'utf8').digest('hex').slice(0, 12);   // totéž počítá citace_ownera.py

// ---------- historie a rejstřík (beze změny od 2026-12-08) ----------
function zkontrolujHistorii(hist, rej) {
  const v = [], R = DIR + 'kostra-v4-zdroje.json';
  const zdroje = (rej && rej.zdroje) || {};
  const vHist = hVHistorii(hist);
  if (!vHist.size) v.push(DIR + 'kostra-v4-historie.md: oddíl 2 bez bodů — nejde ověřit zdroje kostry');
  for (const h of vHist) {
    const z = zdroje[h];
    if (!z) { v.push(R + ': ' + h + ' z historie nemá záznam — urči, čím je (rozhodnutí, směr, otázka, pochybnost …) a proti čemu jsi ho ověřil'); continue; }
    if (!TYPY.includes(z.typ)) v.push(R + ': ' + h + ' typ „' + z.typ + '“ — má být ' + TYPY.join(' | '));
    if (!String(z.overeno || '').trim()) v.push(R + ': ' + h + ' bez pole overeno — proti čemu byl zkontrolován?');
    for (const p of z.prekonano || []) if (p !== 'D' && !zdroje[p]) v.push(R + ': ' + h + ' přebito ' + p + ', ale ' + p + ' v rejstříku není');
    // 2026-12-08 (owner: „jsi věci špatně přečetl a zapsal … udělat takový systém, že se to dít nebude“): bod s citací má dohledaný originál (puvod)
    const tb = textBodu(hist, h), maCitaci = /\*„[^“]+“\*/.test(tb.replace(/\s+/g, ' ')), cislo = parseInt(h.slice(1), 10);
    if (cislo >= CITACE_OD && !maCitaci) v.push(R + ': ' + h + ' nemá doslovnou citaci ownera — bez ní nejde ověřit, že to řekl');
    if (z.puvod && z.puvod.otisk !== otisk(tb)) v.push(R + ': ' + h + ' se od ověření změnil — pusť python -X utf8 scripts/utils/citace_ownera.py --zapis');
    if (cislo >= CITACE_OD && maCitaci && !z.puvod) v.push(R + ': ' + h + ' nemá dohledaný originál — pusť python -X utf8 scripts/utils/citace_ownera.py --zapis');
    if (z.puvod && (z.puvod.priznaky || []).length && PLATNE_TYPY.includes(z.typ) && !String(z.otazka || '').trim())
      v.push(R + ': ' + h + ' je „' + z.typ + '“, ale v originále je ' + z.puvod.priznaky.join(', ') + ' — přečti celou zprávu (citace_ownera.py --ukaz ' + h + '), oprav typ, nebo do pole otazka napiš, proč to přesto platí');
    if ('jednorazove' in z && !String(z.jednorazove || '').trim()) v.push(R + ': ' + h + ' jednorazove bez popisu — co se tím udělalo?');
    // 2026-12-16 (CODE-tune, přestavba K4; owner 2026-12-15: „moje slova se sice můžou zapsat doslova, ale vzápětí musí přijít, jak tomu rozumíš!
    // bez toho to tam nebude … ne všechno musí mít stejnou důležitost“): od VYKLAD_OD má bod pole vyklad (EN — naše jednoznačná definice, co to
    // znamená a co ne; z něj se píše řádek karty, D 2026-12-15 (5)) a vaha (fixed · decision · direction · example). Starší body se nevymáhají.
    if (cislo >= VYKLAD_OD) {
      if (String(z.vyklad || '').trim().length < 20) v.push(R + ': ' + h + ' bez pole vyklad — napiš anglicky, jak ownerovým slovům rozumíme (co to znamená, co ne, kde platí); citace sama nic neznamená');
      if (!VAHY.includes(z.vaha)) v.push(R + ': ' + h + ' bez pole vaha (' + VAHY.join(' | ') + ') — ne všechno má stejnou důležitost');
    }
  }
  return v;
}

// ---------- rozcestník a karty ----------
const oddil = (text, nadpis) => {   // text oddílu „## <nadpis>…“ až po další „## “ (s nadpisem); null, když chybí
  const i = text.search(new RegExp('^## ' + nadpis.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'm'));
  if (i < 0) return null;
  const j = text.indexOf('\n## ', i + 3);
  return text.slice(i, j < 0 ? undefined : j);
};
const bezKodu = (t) => t.replace(/<!-- kod:[\w-]+ -->[\s\S]*?<!-- \/kod -->/g, '');
// platná část: rozcestník od prvního „## “ po „## On the table“; karta celá kromě „## Gaps and open“ a bloku z kódu
function platnaCast(cesta, text) {
  if (cesta === K) {
    const a = text.search(/^## /m), b = text.search(/^## On the table/m);
    return a < 0 || b < 0 ? '' : text.slice(a, b);
  }
  const hl = oddil(text, 'Gaps and open');
  return bezKodu(hl ? text.replace(hl, '') : text);
}
const stavKarty = (text) => { const m = text.match(/^\*\*State:\*\* (STABLE|MOVING|POSTPONED)(?=\s|$)(.*)$/m); return m ? { stav: m[1], zbytek: m[2] } : null; };

// soubory = { cesta: text } — rozcestník (K) a karty (KARTY*.md); je(cesta) = existuje
function zkontrolujKostru(soubory, hist, rej, je) {
  const v = [];
  const zdroje = (rej && rej.zdroje) || {};
  const vHist = hVHistorii(hist);
  const roz = soubory[K];
  if (roz == null) return [K + ': chybí rozcestník kostry V4'];
  for (const n of ['On the table', 'Cards', 'Map']) if (oddil(roz, n) == null) v.push(K + ': chybí oddíl „## ' + n + '“');
  const karty = Object.keys(soubory).filter((c) => c !== K);
  if (!karty.length) v.push(KARTY + ': žádná karta — kostra je rozcestník a karty pojmů (2026-12-13)');
  // tabulka Karty v rozcestníku ↔ karty na disku
  const tab = oddil(roz, 'Cards') || '', vTabulce = {};
  for (const r of tab.split('\n')) {
    const m = r.match(/^\|\s*\[[^\]]+\]\((kostra-v4\/[^)]+)\)[^|]*\|[^|]*\|\s*([^|]+?)\s*\|/);
    if (m) vTabulce[DIR + m[1]] = m[2];
  }
  for (const c of Object.keys(vTabulce)) if (!soubory[c] && !je(c)) v.push(K + ': tabulka Karty odkazuje na ' + c + ', která neexistuje');
  for (const c of karty) {
    const st = stavKarty(soubory[c]);
    if (!st) { v.push(c + ': karta bez řádku „**State:** STABLE | MOVING | POSTPONED“'); continue; }
    if (st.stav === 'MOVING') {
      const cile = odkazy(st.zbytek, path.posix.dirname(c) + '/');
      if (!cile.size) v.push(c + ': MOVING bez odkazu na lab, kde se pracuje');
      for (const o of cile) if (!je(o)) v.push(c + ': MOVING míří na ' + o + ', který neexistuje');
    }
    if (!(c in vTabulce)) v.push(c + ': karta není v tabulce „## Cards“ rozcestníku');
    else if (vTabulce[c] !== st.stav) v.push(K + ': tabulka Karty má u ' + path.posix.basename(c) + ' stav „' + vTabulce[c] + '“, karta „' + st.stav + '“');
    const n = soubory[c].split('\n').length;
    if (n > MAX_KARTA) v.push(c + ': karta má ' + n + ' řádků (strop ' + MAX_KARTA + ') — detail patří do podkladu, karta nese, co platí a proč');
  }
  // kaskáda: platný bod historie musí být citovaný v rozcestníku nebo kartě
  const vse = Object.values(soubory).join('\n');
  const vKostre = new Set(vse.match(/\bH\d+\b/g) || []);
  for (const h of vHist) {
    const z = zdroje[h];
    if (z && PLATNE_TYPY.includes(z.typ) && !(z.prekonano || []).length && !z.jednorazove && !vKostre.has(h))
      v.push(DIR + 'kostra-v4-zdroje.json: ' + h + ' (' + z.typ + ') není zapracovaný v rozcestníku ani v kartě — zapiš ho vlastními slovy, nebo ho označ prekonano / jednorazove');
  }
  // platné řádky
  for (const c of Object.keys(soubory)) {
    const text = soubory[c], platne = platnaCast(c, text);
    const radky = platne.split('\n');
    if (c === K && radky.length > MAX_ROZCESTNIK) v.push(K + ': platná část rozcestníku má ' + radky.length + ' řádků (strop ' + MAX_ROZCESTNIK + ') — detail patří do karty');
    if (/(docs\/|\.\.\/)archive\//.test(platne)) v.push(c + ': platná část odkazuje do archivu — přepiš to, co platí, do karty (H86)');
    radky.forEach((radek, k) => {
      const kde = c + '  „' + radek.slice(0, 40) + '…“';
      if (radek.length > MAX_ZNAKU && /\bH\d+\b/.test(radek)) v.push(kde + '  řádek o ' + radek.length + ' znacích (strop ' + MAX_ZNAKU + ') — rozděl ho na víc řádků');
      for (const q of radek.match(/„[^“]*“/g) || []) {
        const n = q.split(/\s+/).filter(Boolean).length;
        if (n > MAX_CITACE) v.push(kde + '  citace o ' + n + ' slovech — napiš vlastními slovy, co znamená a proč platí; doslovné znění patří do historie');
      }
      const cit = [...new Set(radek.match(/\bH\d+\b/g) || [])];
      if (!cit.length) return;
      for (const h of cit) {
        if (!vHist.has(h)) v.push(kde + '  ' + h + ' v historii oddílu 2 není');
        if (!zdroje[h]) v.push(kde + '  ' + h + ' nemá záznam v kostra-v4-zdroje.json');
      }
      if (!/🔶|❓/.test(radek)) {
        if (!cit.some((h) => zdroje[h] && PLATNE_TYPY.includes(zdroje[h].typ))) v.push(kde + '  platný řádek bez ownerova rozhodnutí nebo směru (cituje ' + cit.join(', ') + ') — označ 🔶/❓, nebo doplň zdroj');
        for (const h of cit) if (zdroje[h] && !PLATNE_TYPY.includes(zdroje[h].typ)) v.push(kde + '  ' + h + ' je ' + zdroje[h].typ + ' — ownerova ' + zdroje[h].typ + ' nesmí být pravidlem kostry (owner 2026-12-03)');
      }
      for (const h of cit) {
        const pk = (zdroje[h] && zdroje[h].prekonano) || [];
        const nast = pk.filter((p) => p !== 'D');
        if (pk.length && (nast.length ? !nast.some((p) => cit.includes(p)) : !/\bD\b/.test(radek))) v.push(kde + '  ' + h + ' je přebité (' + pk.join(', ') + ') — cituj to, co platí teď');
      }
    });
  }
  return v;
}

// ---------- platné zvlášť, návrhy zvlášť ----------
const jeNavrh = (r) => /🔶/.test(r) || (/❓/.test(r) && !/✅|🔒|➜/.test(r));
function zkontrolujOddeleni(soubory) {
  const v = [], napady = {};
  for (const c of Object.keys(soubory)) {
    if (c === K) continue;
    let odd = '', platnych = 0;
    const ls = soubory[c].split('\n'), prvni = ls.findIndex((r) => /^## Proposals/.test(r)), posledni = ls.findIndex((r) => /^## Gaps and open/.test(r));
    platnych = prvni >= 0 ? prvni : posledni >= 0 ? posledni : ls.length;
    if (platnych > MAX_PLATNE) v.push(c + ': platná část má ' + platnych + ' řádků (strop ' + MAX_PLATNE + ') — co se dá říct jedním řádkem, nemá stát ve dvou');
    for (let i = 0; i < ls.length; i++) {
      const r = ls[i];
      if (/^#{2,3} /.test(r)) odd = r;
      if (!/^\|/.test(r) || /^\|\s*:?-/.test(r) || /^\|\s*:?-/.test(ls[i + 1] || '')) continue;
      const kde = c + '  „' + r.slice(0, 40) + '…“';
      if (/^## Valid in V4/.test(odd) && jeNavrh(r)) v.push(kde + '  návrh stojí mezi platnými řádky — patří do „## Proposals — not valid“');
      if (/^## Proposals/.test(odd) && !jeNavrh(r)) v.push(kde + '  řádek v „## Proposals“ bez 🔶 — platný patří do „## Valid in V4“ (jen s ownerovým „ano“)');
      if (/^## Gaps and open/.test(odd) && /✔|^\|[^|]*\|\s*~~/.test(r)) v.push(kde + '  uzavřený řádek mezi otevřenými — výsledek do karty, řádek smazat');
      const n = /^### Waiting ideas/.test(odd) && r.match(/^\|\s*(N\d+)\s*\|/);
      if (n) { if (napady[n[1]]) v.push(kde + '  číslo nápadu ' + n[1] + ' už má ' + napady[n[1]] + ' — vezmi další volné'); else napady[n[1]] = c; }
    }
  }
  return v;
}

// ---------- platný řádek jen s ownerovým „ano“ (2026-12-25, H245 náprava krok 2, H246; nástroj scripts/utils/ano.py) ----------
// Do té doby si značku „platí“ dávala sama session: stačilo citovat výrok, který sama vedla jako rozhodnutí. Teď řádek platí jen tehdy, když
// (a) platil už před 2026-12-25 (základ, zamčený otiskem — owner H245: dřívější ✅ zůstávají do svého tématu), nebo (b) má záznam ownerova „ano“
// k větě, kterou viděl pod číslem. Hlídá se řádek karty V4, řádek jádra 4J v rozcestníku a pravidlo v kostra/pravidla-textu.json.
const ANO = DIR + 'kostra-v4-ano.json';
const PRAVIDLA = 'kostra/pravidla-textu.json';
const ZAKLAD_PIN = '574a03c83c1b';
const NE_ODDIL = /^#{2,3} (Gaps and open|Open and waiting|Waiting ideas|Sources|Not on this card|In the app today|Runes)/;
const holy = (r) => r.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const pinZakladu = (z) => otisk([...(z || [])].sort().join(' '));
function platneRadky(soubory, pravidlaText) {
  const out = [];
  for (const c of Object.keys(soubory)) {
    const radky = bezKodu(soubory[c]).split('\n');
    let vynech = false;
    radky.forEach((r, i) => {
      if (/^#{2,3} /.test(r)) vynech = NE_ODDIL.test(r);
      // každý obsahový řádek karty, ne jen tabulka — pravidlo napsané odrážkou nebo odstavcem by jinak kontrolu obešlo
      if (vynech || !r.trim() || /^(#|<!--|\*\*State:\*\*)/.test(r) || /^\|\s*:?-/.test(r) || (/^\|/.test(r) && /^\|\s*:?-/.test(radky[i + 1] || ''))) return;   // nadpis, stav, oddělovač a záhlaví tabulky
      if (c === K && !/^\|\s*4J\d/.test(r)) return;
      if (/🔶/.test(r) || (/❓/.test(r) && !/✅|🔒|➜/.test(r))) return;
      out.push({ otisk: otisk(holy(r)), kde: c, radek: (/^\|/.test(r) ? r.split('|')[1] : r.slice(0, 60)).trim().replace(/\*\*/g, ''), text: holy(r) });
    });
  }
  let j = null; try { j = JSON.parse(pravidlaText); } catch (e) {}
  for (const x of (j && j.rules) || []) {
    const text = holy([x.id, x.rule, x.understanding, x.allowed || ''].join(' | '));
    out.push({ otisk: otisk(text), kde: PRAVIDLA, radek: x.id, text });
  }
  return out;
}
function zkontrolujAno(radky, reg, pin) {
  if (!reg) return [ANO + ': chybí nebo není platný JSON — bez něj se nepozná, který platný řádek má ownerovo „ano“'];
  const v = [], zaklad = new Set(reg.zaklad || []);
  if (pinZakladu(reg.zaklad) !== pin) v.push(ANO + ': základ (řádky platné před 2026-12-25) se změnil — do základu se nepřidává, nový platný řádek potřebuje „ano“');
  for (const r of radky) {
    if (zaklad.has(r.otisk)) continue;
    const a = (reg.ano || {})[r.otisk];
    if (a && a.veta && a.cislo && a.odpoved && a.kde) continue;
    v.push(r.kde + '  „' + r.radek.slice(0, 40) + '“ je veden jako platný, ale nemá ownerovo „ano“ k přesnému textu — označ 🔶, nebo mu anglický text řádku ukaž pod číslem a po jeho „platí“ zapiš: ' +
      'python -X utf8 scripts/utils/ano.py zapis --otisk ' + r.otisk + ' --cislo N');
  }
  return v;
}

// ---------- celý Rúnar: každá záložka appky má v kostře místo ----------
const PREKLADY = 'v2/runar-translations.js';
// záložky appky z kódu: první výskyt klíče atab_* = anglický blok UI_TEXT; null = soubor nejde přečíst (§19.2 — žádné tiché zelené)
function zalozkyZKodu(text) {
  if (text == null) return null;
  const z = {};
  for (const m of text.matchAll(/^\s*atab_(\w+):\s*'([^']+)'/gm)) if (!(m[1] in z)) z[m[1]] = m[2];
  return z;
}
function zkontrolujCelyRunar(soubory, zalozky) {
  const v = [], roz = soubory[K] || '', o = oddil(roz, 'All of Rúnar');
  if (o == null) return [K + ': chybí oddíl „## All of Rúnar“ — každá část appky a kde o ní V4 rozhoduje (owner 2026-12-14: v kostře chyběla životní runa)'];
  if (zalozky == null) return [PREKLADY + ': nejde přečíst — nelze ověřit, že kostra zná každou záložku appky'];
  if (!Object.keys(zalozky).length) return [PREKLADY + ': žádný klíč atab_* — nelze ověřit, že kostra zná každou záložku appky (změnil se tvar UI_TEXT?)'];
  const radky = o.split('\n').filter((r) => /^\|/.test(r) && !/^\|\s*-/.test(r) && !/^\|\s*part of the app\s*\|/.test(r));
  for (const [k, lbl] of Object.entries(zalozky))
    if (!radky.some((r) => r.startsWith('| ' + lbl))) {
      v.push(K + ': záložka appky „' + lbl + '“ (atab_' + k + ') nemá v „## All of Rúnar“ řádek — napiš, kde o ní V4 rozhoduje (karta, nebo ❓ s číslem otázky)');
      // i na zdroji: pre-commit zastaví commit souboru, jehož cesta stojí na začátku řádku FAIL — nová záložka neprojde bez řádku v kostře
      v.push(PREKLADY + ': záložka atab_' + k + ' („' + lbl + '“) chybí v kostře V4 (' + K + ', oddíl „All of Rúnar“)');
    }
  // otevřené otázky: řádky tabulek v „Gaps and open“ karet a v „Open across cards“ rozcestníku
  const otevrene = [oddil(roz, 'Open across cards') || ''];
  for (const c of Object.keys(soubory)) if (c !== K) otevrene.push(oddil(soubory[c], 'Gaps and open') || '');
  const cisla = new Set();
  for (const t of otevrene) for (const r of t.split('\n')) { const m = r.match(/^\|([^|]+)\|/); if (m) for (const c of m[1].match(/\d+/g) || []) cisla.add(c); }
  for (const r of radky) {
    const kde = K + '  „' + r.slice(0, 50) + '…“';
    const q = r.match(/❓\s*([\d,\s]+)/);
    if (!/\]\(kostra-v4\/[^)]+\.md\)/.test(r) && !q) v.push(kde + '  řádek Celého Rúnara bez karty i bez ❓ otázky — kde o té části V4 rozhoduje?');
    if (q) for (const c of q[1].match(/\d+/g) || []) if (!cisla.has(c)) v.push(kde + '  ❓ ' + c + ' není v žádné kartě („Gaps and open“) ani v „Open across cards“');
  }
  return v;
}

const KENAZ = 'docs/eval/2026-12-01-kenaz-sfery/';
function odkazy(text, dir) {
  const s = new Set();
  for (const m of text.matchAll(/\]\(([^)#\s]+)/g)) if (!/^https?:/.test(m[1])) s.add(path.posix.normalize(path.posix.join(dir, m[1])).replace(/\/$/, ''));
  return s;
}
// svet = { soubory: [cesty labu V4 a Kenazu], laby: [{ readme, v4, uzavreno }], je: (cesta) => existuje }
function zkontrolujMapu(roz, konz, svet) {
  const v = [], m = oddil(roz, 'Map');
  if (m == null) return [K + ': chybí oddíl „## Map“ (H83) — bez něj nejde nic dohledat'];
  const mapa = odkazy(m, DIR), rozh = odkazy(konz || '', DIR + 'konzultace/');
  for (const o of mapa) if (!svet.je(o)) v.push(K + ': Mapa odkazuje na ' + o + ', který neexistuje');
  for (const f of svet.soubory) {
    if (f === K || f.startsWith(KARTY) || /\.is\.md$/.test(f) || /\/(t\d\w*|test-zameny|stare|skripty)\//.test(f)) continue;
    if (/\/konzultace\//.test(f)) {
      if (/\.(md|txt)$/.test(f) && !/\/README\.md$/.test(f) && !rozh.has(f)) v.push(f + ': rozhovor bez řádku v ' + DIR + 'konzultace/README.md (téma a kde je zpracovaný)');
    } else if (/\.(md|json)$/.test(f) && !mapa.has(f)) v.push(f + ': není v Map kostry V4 — přidej řádek ke své části, nebo do „Nezařazené“ s tím, kdy to projít');
  }
  for (const l of svet.laby) if (l.v4 && ![...mapa].some((x) => x.startsWith(path.posix.dirname(l.readme)))) v.push(l.readme + ': lab mluví o V4, ale není v Map kostry V4');
  return v;
}
// Každá výměna uloženého rozhovoru má řádek, co s ní (2026-12-08, owner: „co ještě jsi nepřevzal, mě o tom neinformoval?“): lab z 28 výměn ohlásil jen tři
// odložené návrhy. Soubor s nadpisy „## Výměna N“ jmenuje v **Využito** dokument, který ho zpracovává, a ten má tabulku s řádkem „| N | …“ pro každou výměnu.
function zkontrolujRozhovor(kde, text, cti) {
  const cisla = [...text.matchAll(/^## Výměna (\d+)/gm)].map((m) => m[1]);
  if (!cisla.length) return [];
  const dok = ((text.match(/\*\*Využito:\*\*([^\n]*)/) || [])[1] || '').match(/docs\/[^`,\s]+\.md/g) || [];
  const obsah = dok.map((p) => cti(p) || '').join('\n'), i = obsah.indexOf('Všechny návrhy'), tab = i < 0 ? '' : obsah.slice(i).split(/\n## /)[0];
  const chybi = cisla.filter((n) => !new RegExp('^\\| ' + n + ' \\|', 'm').test(tab));
  return chybi.length ? [kde + ': výměny bez řádku, co s nimi (tabulka „Všechny návrhy“ v ' + (dok.join(', ') || 'dokumentu z pole Využito') + '): ' + chybi.join(', ')] : [];
}
function svetZDisku() {
  const chod = (d, out) => { for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) e.isDirectory() ? chod(d + e.name + '/', out) : out.push(d + e.name); return out; };
  const soubory = [DIR, KENAZ].filter((d) => fs.existsSync(path.join(ROOT, d))).flatMap((d) => chod(d, []));
  const laby = fs.readdirSync(path.join(ROOT, 'docs/eval'), { withFileTypes: true }).filter((e) => e.isDirectory() && e.name.slice(0, 10) >= '2026-11-26')
    .map((e) => 'docs/eval/' + e.name + '/README.md').filter((r) => fs.existsSync(path.join(ROOT, r)))
    .map((r) => { const t = fs.readFileSync(path.join(ROOT, r), 'utf8'); return { readme: r, v4: /\bV4\b|kostra-v4/.test(t), uzavreno: /\*\*Stav labu:\*\*\s*uzavřen/.test(t) }; });
  return { soubory, laby, je: (p) => fs.existsSync(path.join(ROOT, p)) };
}

// ---------- bloky z kódu v kartách ----------
// KOD[id] = { zdroje: [soubory kódu], text: (root) => obsah bloku }. Hodnoty se čtou z kódu, nic se neopisuje (CLAUDE.md §20.1).
function nactiKonfig(root) {
  const vm = require('vm'), c = { console: { log() {}, warn() {}, error() {} } };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(root, 'v2/runar-config.js'), 'utf8') + '\n;this.__T = TIERS;', c);
  return c.__T;
}
const KOD = {
  myslenka: {
    zdroje: ['v2/runar-config.js', 'v2/runar-character.js'],
    text(root) {
      const T = nactiKonfig(root), ch = fs.readFileSync(path.join(root, 'v2/runar-character.js'), 'utf8');
      const r = ['| tier | ✦ under the reading (`TIERS.*.reading_thought`) | Asks after a reading (`asks_per_reading`) |', '|---|---|---|'];
      for (const k of ['free_trial', 'rune_seeker', 'standard', 'premium']) if (T[k]) r.push('| ' + T[k].label + ' (`' + k + '`) | ' + (T[k].reading_thought ? 'yes' : 'no') + ' | ' + T[k].asks_per_reading + ' |');
      const m = ch.match(/var _THOUGHT_SOURCE = \{([^}]*)\}/);
      const zdroj = m ? m[1].split(',').map((x) => x.trim().replace(/:\s*/, ' ')).filter(Boolean).join(' · ') : '(not found — _THOUGHT_SOURCE missing in runar-character.js)';
      const ma = (j) => (new RegExp('(var|function) ' + j + '\\b').test(ch) ? '`' + j + '`' : '(missing ' + j + ')');
      return r.join('\n') + '\n\nSource rune of ✦ in spreads (`_THOUGHT_SOURCE`, position of the rune in the spread from 0): ' + zdroj + '. Prompt for ✦ in spreads: ' + ma('THOUGHT_LINE_VYKLAD') + ' · Cross in English: ' + ma('THOUGHT_LINE_KRIZ_EN') + '.';
    },
  },
};
const BLOK = /<!-- kod:([\w-]+) -->\n([\s\S]*?)\n<!-- \/kod -->/g;
function zkontrolujKod(soubory, root, opravit) {
  const v = [], nove = {};
  for (const c of Object.keys(soubory)) {
    let zmena = false;
    const text = soubory[c].replace(BLOK, (cele, id, obsah) => {
      const g = KOD[id];
      if (!g) { v.push(c + ': blok kod:' + id + ' — stroj ho nezná (KOD v scripts/verify_kostra_v4.js)'); return cele; }
      let ma;
      try { ma = g.text(root); } catch (e) { v.push(c + ': blok kod:' + id + ' nejde z kódu vyčíst (' + e.message + ') — oprav KOD v scripts/verify_kostra_v4.js'); return cele; }
      if (ma === obsah) return cele;
      if (opravit) { zmena = true; return '<!-- kod:' + id + ' -->\n' + ma + '\n<!-- /kod -->'; }
      v.push(c + ': blok kod:' + id + ' neodpovídá kódu — pusť node scripts/verify_kostra_v4.js --kod');
      for (const z of g.zdroje) v.push(z + ': změna kódu, kterou ukazuje karta ' + c + ' (blok kod:' + id + ') — pusť node scripts/verify_kostra_v4.js --kod a commitni kartu s tím');
      return cele;
    });
    if (zmena) nove[c] = text;
  }
  return { v, nove };
}

// ---------- čidlo: kde se pracuje (nezastaví) ----------
const ROZHRANI = 'kostra/rozhrani-v4.md', SROVNANO = 'scripts/utils/rozhrani_srovnano.json';
function rozhraniZmeneno(text, zaznamText) {
  if (text === null) return null;
  let z = null; try { z = JSON.parse(zaznamText); } catch (e) {}
  if (z && z.otisk === otisk(text)) return null;
  return 'POZOR ' + ROZHRANI + ' se změnila od srovnání s kartami V4' + (z && z.datum ? ' (' + z.datum + ')' : '') + ' — přečti změny, srovnej karty a pak --srovnano';
}

function cidlo(soubory, svet, posledni, ted) {
  const v = [], DEN = 86400, OKNO = 14 * DEN;
  const roz = soubory[K] || '', stul = oddil(roz, 'On the table') || '';
  const cileStavu = new Set();
  for (const c of Object.keys(soubory)) {
    if (c === K) continue;
    const st = stavKarty(soubory[c]);
    if (!st) continue;
    const cile = [...odkazy(st.zbytek, path.posix.dirname(c) + '/')];
    cile.forEach((x) => cileStavu.add(x));
    if (st.stav === 'MOVING' && cile.length) {
      const t = Math.max(...cile.map((x) => posledni(x) || 0));
      if (ted - t > OKNO) v.push('POZOR ' + c + ': MOVING, ale ' + cile.join(', ') + ' se ' + Math.floor((ted - t) / DEN) + ' dní nehýbe — práce skončila (STABLE / POSTPONED), nebo visí?');
    }
  }
  const naStole = odkazy(stul, DIR);
  for (const l of svet.laby) {
    if (!l.v4 || l.uzavreno) continue;
    const d = path.posix.dirname(l.readme);
    if (d + '/' === DIR) continue;
    const t = posledni(d) || 0;
    if (ted - t > OKNO) continue;
    const vidim = [...cileStavu, ...naStole].some((x) => x === d || x.startsWith(d + '/'));
    if (!vidim) v.push('POZOR ' + d + ': za 14 dní se tu pracovalo (naposledy před ' + Math.floor((ted - t) / DEN) + ' dny), ale žádná karta ho nemá jako MOVING a není On the table — přidej ho, nebo do README napiš „**Stav labu:** uzavřeno“');
  }
  return v;
}

function test() {
  const sel = []; let n = 0;
  // historie a rejstřík
  const hist = '# h\n## 2. Co\n1. a\n2. b\n3. c\n4. d\n## 3. X\n';
  const rej = { zdroje: { H1: { typ: 'rozhodnutí', overeno: 'x' }, H2: { typ: 'pochybnost', overeno: 'x' }, H3: { typ: 'směr', overeno: 'x', prekonano: ['H4'] }, H4: { typ: 'rozhodnutí', overeno: 'x' } } };
  const R = () => JSON.parse(JSON.stringify(rej));
  const X = '.m' + 'd';   // smyšlené názvy v ukázkách — kontrola odkazů v kódu je nemá brát jako skutečné dokumenty
  const KA = KARTY + 'a' + X, KB = KARTY + 'b' + X;
  const roz0 = '# k\n## Cíl\n- platí (H1)\n## Cards\n| [a](kostra-v4/a' + X + ') | x | STABLE |\n| [b](kostra-v4/b' + X + ') | y | MOVING |\n## On the table\n| — |\n## Map\n| x |\n';
  const ka0 = '# a\n**State:** STABLE — x\n## Platí ve V4\n- věta 3 🔶 neověřeno (H2)\n- dřív H3, teď H4\n## Gaps and open\n| 1 | otázka (H2) |\n';
  const kb0 = '# b\n**State:** MOVING → [lab](../../lab/README' + X + ')\n## Platí ve V4\n- nic\n';
  const S = (zm) => { const s = { [K]: roz0, [KA]: ka0, [KB]: kb0 }; if (zm) zm(s); return s; };
  const ZK = (s, h, r, je) => zkontrolujHistorii(h || hist, r || rej).concat(zkontrolujKostru(s, h || hist, r || rej, je || (() => true)));
  if (ZK(S()).length) sel.push('správná kostra neprošla: ' + ZK(S()).join(' · '));
  const utok = (jm, s, h, r, je) => { n++; if (!ZK(s, h, r, je).length) sel.push(jm); };
  utok('pochybnost jako pravidlo v kartě', S((s) => { s[KA] = s[KA].replace('- věta 3 🔶 neověřeno (H2)', '- věta 3 (H2)'); }));
  utok('pochybnost vedle rozhodnutí na platném řádku', S((s) => { s[K] = s[K].replace('- platí (H1)', '- platí (H1, H2)'); }));
  utok('přebité H bez nástupce', S((s) => { s[KA] = s[KA].replace('- dřív H3, teď H4', '- platí (H3)'); }));
  utok('H, které v historii není', S((s) => { s[K] = s[K].replace('(H1)', '(H9)'); }));
  utok('H v historii bez záznamu', S(), hist.replace('4. d\n', '4. d\n5. e\n'));
  { const r = R(); r.zdroje.H1.overeno = ''; utok('bez ověření', S(), null, r); }
  { const r = R(); r.zdroje.H1.typ = 'nápad'; utok('neznámý typ', S(), null, r); }
  { const r = R(); r.zdroje.H1.typ = 'otázka'; utok('platný řádek jen s otázkou', S(), null, r); }
  utok('historie bez oddílu 2', S(), '# h\n');
  // 2026-12-16 (K4): bod od VYKLAD_OD bez výkladu a váhy neprojde; s nimi tahle vada zmizí (jiné vady bodu — citace, původ — se tu nepočítají)
  { const h167 = '# h\n## 2. Co\n1. a\n' + Array.from({ length: 165 }, (_, i) => (i + 2) + '. x').join('\n') + '\n167. **y** *„udělej to tak“*\n## 3. X\n';
    const r = { zdroje: {} }; for (let i = 1; i <= 167; i++) r.zdroje['H' + i] = { typ: 'směr', overeno: 'x' };
    const vyk = (rr) => zkontrolujHistorii(h167, rr).filter((x) => /H167 bez pole (vyklad|vaha)/.test(x)).length;
    n++; if (vyk(r) !== 2) sel.push('bod 167 bez výkladu a váhy prošel');
    r.zdroje.H167.vyklad = 'We understand it as: do it this way, in every text.'; r.zdroje.H167.vaha = 'direction';
    if (vyk(r) !== 0) sel.push('bod 167 s výkladem a váhou neprošel'); }
  { const r = R(); r.zdroje.H5 = { typ: 'směr', overeno: 'x' }; utok('platný bod historie, který rozcestník ani karta necituje', S(), hist.replace('4. d\n', '4. d\n5. e\n'), r); }
  { const r = R(); r.zdroje.H5 = { typ: 'směr', overeno: 'x' }; utok('platný bod jen v otevřených karty… projde (kaskáda bere celou kartu) — kontrola: bod nikde', S((s) => { s[KA] = s[KA].replace('otázka (H2)', 'otázka'); }), hist.replace('4. d\n', '4. d\n5. e\n'), r); }
  { const r = R(); r.zdroje.H5 = { typ: 'směr', overeno: 'x', jednorazove: '' }; utok('jednorázový bez popisu', S((s) => { s[K] = s[K].replace('(H1)', '(H1, H5)'); }), hist.replace('4. d\n', '4. d\n5. e\n'), r); }
  { const h1 = hist.replace('4. d\n', '4. d\n100. **X**: *„počty do obrazu necpat“*\n'), ot = otisk(textBodu(h1, 'H100'));
    const s1 = S((s) => { s[K] = s[K].replace('(H1)', '(H1, H100)'); });
    const sr = (puvod, dal) => { const r = R(); r.zdroje.H100 = Object.assign({ typ: 'směr', overeno: 'x' }, puvod ? { puvod } : {}, dal || {}); return r; };
    utok('nový bod bez dohledaného originálu', s1, h1, sr(null));
    utok('ownerova otázka jako pravidlo', s1, h1, sr({ otisk: ot, priznaky: ['otázka'] }));
    utok('slova Gemini jako ownerovo pravidlo', s1, h1, sr({ otisk: ot, priznaky: ['cizí'] }));
    utok('citace změněná po ověření', s1, h1.replace('necpat', 'cpát vždycky'), sr({ otisk: ot, priznaky: [] }));
    utok('nový bod bez citace', s1, h1.replace('*„počty do obrazu necpat“*', 'počty ne'), sr(null));
    if (ZK(s1, h1, sr({ otisk: ot, priznaky: [] })).length) sel.push('ověřený pokyn neprošel: ' + ZK(s1, h1, sr({ otisk: ot, priznaky: [] })).join(' · '));
    if (ZK(s1, h1, sr({ otisk: ot, priznaky: ['otázka'] }, { otazka: 'řečnická' })).length) sel.push('vysvětlená otázka neprošla'); }
  // stavba: rozcestník, karty, stav, délka
  utok('rozcestník přerostl strop', S((s) => { s[K] = s[K].replace('- platí (H1)\n', '- platí (H1)\n' + '- řádek\n'.repeat(MAX_ROZCESTNIK + 5)); }));
  utok('karta přerostla strop', S((s) => { s[KA] = s[KA] + '- řádek\n'.repeat(MAX_KARTA + 5); }));
  utok('řádek přes 1 300 znaků (dřívější obcházení stropu)', S((s) => { s[K] = s[K].replace('- platí (H1)', '- platí ' + 'slovo '.repeat(220) + '(H1)'); }));
  utok('dlouhá ownerova citace místo popisu', S((s) => { s[K] = s[K].replace('- platí (H1)', '- platí (H1): owner „tohle je jako kostra, která nás má provázet celým systémem, já chtěl robustní návrh“'); }));
  utok('karta bez stavu', S((s) => { s[KA] = s[KA].replace('**State:** STABLE — x\n', ''); }));
  utok('neznámý stav', S((s) => { s[KA] = s[KA].replace('STABLE — x', 'HOTOVO — x'); }));
  utok('MOVING bez odkazu na lab', S((s) => { s[KB] = s[KB].replace(/→ \[lab\]\([^)]*\)/, '→ v labu'); }));
  utok('MOVING míří do prázdna', S(), null, null, (p) => !/lab\/README/.test(p));
  utok('karta mimo tabulku rozcestníku', S((s) => { s[KARTY + 'c' + X] = '# c\n**State:** STABLE\n'; }));
  utok('stav v tabulce se rozešel s kartou', S((s) => { s[K] = s[K].replace('| y | MOVING |', '| y | STABLE |'); }));
  utok('tabulka odkazuje na kartu, která není', S((s) => { s[K] = s[K].replace('## On the table', '| [z](kostra-v4/z' + X + ') | z | STABLE |\n## On the table'); }), null, null, (p) => !/\/z\.md$/.test(p));
  utok('rozcestník bez Na stole', S((s) => { s[K] = s[K].replace('## On the table\n', ''); }));
  utok('žádná karta', { [K]: roz0 });
  utok('platná část karty stojí na archivu', S((s) => { s[KA] = s[KA].replace('- nic', '- nic').replace('## Platí ve V4\n', '## Platí ve V4\n- viz [x](../../../archive/v4/x' + X + ')\n'); }));
  { // platné zvlášť, návrhy zvlášť
    const H = '| what | rule | state |\n|---|---|---|\n';
    const ok = { [KA]: '# a\n## Valid in V4\n' + H + '| x | y | ✅ |\n## Proposals — not valid\n' + H + '| z | y | 🔶 |\n## Gaps and open\n| # | o |\n|---|---|\n| 1 | otázka |\n### Waiting ideas\n| no. | i |\n|---|---|\n| N1 | i |\n' };
    if (zkontrolujOddeleni(ok).length) sel.push('oddělená karta neprošla: ' + zkontrolujOddeleni(ok).join(' · '));
    const u = (jm, a, b, dalsi) => { n++; if (!zkontrolujOddeleni(Object.assign({ [KA]: ok[KA].replace(a, b) }, dalsi || {})).length) sel.push(jm); };
    u('návrh mezi platnými', '| x | y | ✅ |', '| x | y | ✅ |\n| w | y | 🔶 |');
    u('platný řádek mezi návrhy', '| z | y | 🔶 |', '| z | y | ✅ |');
    u('uzavřený řádek v otevřených', '| 1 | otázka |', '| 1 | ✔ hotovo |');
    u('dvakrát stejné číslo nápadu', 'x', 'x', { [KB]: ok[KA] });
    u('platná část přes strop', '| x | y | ✅ |', '| x | y | ✅ |\n'.repeat(MAX_PLATNE)); }
  for (const nastroj of ['vrstvy_v4.js', 'zkousky_v4.js']) { const t = require('child_process').spawnSync('node', [path.join(__dirname, 'utils', nastroj), '--test'], { encoding: 'utf8' });
    n++; if (t.status !== 0) sel.push(nastroj + ' --test: ' + (t.stdout || t.stderr || '').trim().slice(0, 300)); }
  // bloky z kódu
  { const g = { zdroje: ['v2/x.js'], text: () => 'A' }; KOD.__test = g;
    const ok = { [KA]: 'x\n<!-- kod:__test -->\nA\n<!-- /kod -->\n' };
    if (zkontrolujKod(ok, ROOT, false).v.length) sel.push('aktuální blok z kódu neprošel');
    n++; const st = zkontrolujKod({ [KA]: ok[KA].replace('\nA\n', '\nB\n') }, ROOT, false).v;
    if (!st.some((x) => x.startsWith('v2/x.js')) || !st.some((x) => x.startsWith(KA))) sel.push('zastaralý blok se nehlásí na kódu i kartě');
    n++; if (!zkontrolujKod({ [KA]: 'x\n<!-- kod:neznamy -->\nA\n<!-- /kod -->\n' }, ROOT, false).v.length) sel.push('neznámý blok z kódu');
    n++; if (zkontrolujKod({ [KA]: ok[KA].replace('\nA\n', '\nB\n') }, ROOT, true).nove[KA] !== ok[KA]) sel.push('--kod blok neobnoví');
    delete KOD.__test; }
  // mapa: nový dokument, rozhovor a lab bez zařazení, mrtvý odkaz — musí padnout; data testů, karty a lab bez V4 projdou
  const mk = '# k\n## Map\n| a | [x](a' + X + ') · [k](../2026-12-01-kenaz-sfery/r' + X + ') · [l](../2026-12-09-lab/README' + X + ') · [z](konzultace/README' + X + ') |\n', kz = '| [g](g' + X + ') |';
  const SV = (zm) => { const s = { soubory: [K, DIR + 'a' + X, KA, KENAZ + 'r' + X, DIR + 'konzultace/README' + X, DIR + 'konzultace/g' + X, DIR + 't1/cteni.json', DIR + 'knihovna/stare/b.json'],
    laby: [{ readme: 'docs/eval/2026-12-09-lab/README' + X, v4: true }, { readme: 'docs/eval/2026-12-09-ui/README' + X, v4: false }], je: () => true }; if (zm) zm(s); return s; };
  if (zkontrolujMapu(mk, kz, SV()).length) sel.push('správná mapa neprošla: ' + zkontrolujMapu(mk, kz, SV()).join(' · '));
  const um = (jm, k, z, s) => { n++; if (!zkontrolujMapu(k, z, s).length) sel.push(jm); };
  um('nový dokument labu mimo mapu', mk, kz, SV((s) => s.soubory.push(DIR + 'novy' + X)));
  um('nový dokument Kenazu mimo mapu', mk, kz, SV((s) => s.soubory.push(KENAZ + 'novy.json')));
  um('rozhovor mimo rejstřík', mk, kz, SV((s) => s.soubory.push(DIR + 'konzultace/novy' + X)));
  um('lab o V4 mimo mapu', mk, kz, SV((s) => s.laby.push({ readme: 'docs/eval/2026-12-10-x/README' + X, v4: true })));
  um('mrtvý odkaz v mapě', mk, kz, SV((s) => { s.je = (p) => !/a\.md$/.test(p); }));
  um('kostra bez mapy', '# k\n', kz, SV());
  um('odkaz jen mimo Mapu', '# k\n[n](novy' + X + ')\n' + mk.slice(4), kz, SV((s) => s.soubory.push(DIR + 'novy' + X)));
  { const rz = '**Využito:** `docs/a' + X + '`\n## Výměna 7\nx\n## Výměna 8\ny\n', tb = '## 3. Všechny návrhy\n| 7 | a |\n| 8 | b |\n## 4. Dál\n';
    if (zkontrolujRozhovor('r', rz, () => tb).length || zkontrolujRozhovor('r', 'starší rozhovor', () => '').length) sel.push('zpracovaný rozhovor neprošel');
    n++; if (!zkontrolujRozhovor('r', rz, () => tb.replace('| 8 | b |\n', '')).length) sel.push('výměna bez názoru');
    n++; if (!zkontrolujRozhovor('r', rz, () => '| 7 | a |\n| 8 | b |\n').length) sel.push('rozhovor bez tabulky návrhů'); }
  // čidlo: lab v pohybu bez karty, karta MOVING nad mrtvým labem — musí ohlásit; lab na kartě, uzavřený a starý ne
  { const ted = 100 * 86400, sv = { laby: [{ readme: 'docs/eval/2026-12-20-x/README' + X, v4: true }] };
    const roz = roz0, kb = KARTY + 'b' + X, sx = { [K]: roz, [kb]: '# b\n**State:** MOVING → [lab](../../2026-12-20-x/README' + X + ')\n' };
    const pos = (t) => () => t;
    if (cidlo(sx, sv, pos(ted - 86400), ted).length) sel.push('čidlo: lab na kartě MOVING ohlášený');
    n++; if (!cidlo({ [K]: roz }, sv, pos(ted - 86400), ted).length) sel.push('čidlo: lab v pohybu bez karty');
    n++; if (!cidlo(sx, sv, pos(ted - 30 * 86400), ted).some((x) => /nehýbe/.test(x))) sel.push('čidlo: karta MOVING nad mrtvým labem');
    if (cidlo({ [K]: roz }, { laby: [{ readme: sv.laby[0].readme, v4: true, uzavreno: true }] }, pos(ted - 86400), ted).length) sel.push('čidlo: uzavřený lab ohlášený'); }
  { // celý Rúnar
    const zal = { reading: 'RUNE READING', liferune: 'LIFE RUNE' };
    const cr0 = '## All of Rúnar\n| part of the app | where in V4 |\n|---|---|\n| RUNE READING — single | [a](kostra-v4/a' + X + ') |\n| LIFE RUNE — runa | ❓ 1 |\n';
    const C = (zm) => { const s = S((x) => { x[K] = x[K].replace('## On the table', cr0 + '## On the table'); }); if (zm) zm(s); return s; };
    if (zkontrolujCelyRunar(C(), zal).length) sel.push('správný Celý Rúnar neprošel: ' + zkontrolujCelyRunar(C(), zal).join(' · '));
    const u = (jm, s, z) => { n++; if (!zkontrolujCelyRunar(s, z === undefined ? zal : z).length) sel.push(jm); };
    u('záložka appky bez řádku v All of Rúnar (tak chyběla životní runa)', C((s) => { s[K] = s[K].replace('| LIFE RUNE — runa | ❓ 1 |\n', ''); }));
    u('nová záložka v kódu, kostra ji nezná', C(), Object.assign({ tree: 'TREE OF LIFE' }, zal));
    u('řádek bez karty i bez otázky', C((s) => { s[K] = s[K].replace('| ❓ 1 |', '| zatím nic |'); }));
    u('❓ s číslem, které nikde není', C((s) => { s[K] = s[K].replace('| ❓ 1 |', '| ❓ 99 |'); }));
    u('chybí oddíl All of Rúnar', S());
    u('překlady nejdou přečíst', C(), null);
    u('v překladech žádná záložka', C(), {});
    n++; const zk = zalozkyZKodu("  atab_tree: 'TREE OF LIFE',\n  atab_tree: 'TRÉ LÍFSINS',\n");
    if (!zk || zk.tree !== 'TREE OF LIFE') sel.push('záložky z kódu: první výskyt (EN) nevyhrál');
  }
  { // platný řádek jen s „ano“
    const s = S((x) => { x[KA] = x[KA].replace('## Platí ve V4\n', '## Platí ve V4\n| what | rule | state |\n|---|---|---|\n| starý | [odkaz](a' + X + ') platí | ✅ |\n'); });
    const zaklad = platneRadky(s, null).map((r) => r.otisk), pin = pinZakladu(zaklad);
    const A = (soub, reg, pravidla) => zkontrolujAno(platneRadky(soub, pravidla || null), reg, pin);
    const novy = S((x) => { x[KA] = s[KA].replace('| starý |', '| nový | něco jiného | ✅ |\n| starý |'); });
    const otN = platneRadky(novy, null).find((r) => r.radek === 'nový').otisk;
    const u = (jm, v) => { n++; if (!v) sel.push(jm); };
    u('řádek ze základu projde', !A(s, { zaklad }).length);
    u('přejmenovaný odkaz v řádku ze základu projde', !A(S((x) => { x[KA] = s[KA].replace('a' + X + ')', 'jinam' + X + ')'); }), { zaklad }).length);
    u('nový platný řádek bez „ano“ → FAIL', A(novy, { zaklad }).length === 1);
    u('změněný řádek ze základu bez „ano“ → FAIL', A(S((x) => { x[KA] = s[KA].replace('platí | ✅', 'platí jinak | ✅'); }), { zaklad }).length === 1);
    u('pravidlo napsané odrážkou bez „ano“ → FAIL', A(S((x) => { x[KA] = s[KA].replace('## Gaps and open', '- nové pravidlo (H1)\n## Gaps and open'); }), { zaklad }).length === 1);
    u('řádek v otevřených otázkách projde', !A(S((x) => { x[KA] = s[KA].replace('otázka (H2)', 'jiná otázka (H2)'); }), { zaklad }).length);
    u('nový řádek jako 🔶 projde', !A(S((x) => { x[KA] = novy[KA].replace('něco jiného | ✅', 'něco jiného | 🔶 proposal'); }), { zaklad }).length);
    u('nový řádek se záznamem „ano“ projde', !A(novy, { zaklad, ano: { [otN]: { veta: 'v', cislo: 1, odpoved: '1 platí', kde: 'x' } } }).length);
    u('záznam bez ownerovy odpovědi nestačí', A(novy, { zaklad, ano: { [otN]: { veta: 'v', cislo: 1, kde: 'x' } } }).length === 1);
    u('otisk dopsaný do základu → FAIL', A(novy, { zaklad: zaklad.concat(otN) }).length >= 1);
    u('nové pravidlo textu bez „ano“ → FAIL', A(s, { zaklad }, JSON.stringify({ rules: [{ id: 'T99', rule: 'r', understanding: 'u' }] })).length === 1);
    u('chybí soubor „ano“ → FAIL', A(s, null).length === 1);
    const t = require('child_process').spawnSync('python', ['-X', 'utf8', path.join(__dirname, 'utils', 'ano.py'), '--test'], { encoding: 'utf8' });
    u('ano.py --test (' + (t.stdout || t.stderr || '').trim().slice(0, 200) + ')', t.status === 0);
  }
  { const z = JSON.stringify({ otisk: otisk('a b'), datum: 'd' });
    n++; if (rozhraniZmeneno('a  b', z) !== null) sel.push('rozhraní: nezměněná karta ohlášená');
    n++; if (!rozhraniZmeneno('a c', z) || !rozhraniZmeneno('a b', null)) sel.push('rozhraní: změna nebo chybějící záznam bez upozornění'); }
  if (sel.length) { console.log('FAIL scripts/verify_kostra_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_kostra_v4 --test: ' + n + ' útoků chyceno, správná kostra prošla');
}

const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
function nactiKostru() {
  const s = {};
  const roz = cti(K);
  if (roz !== null) s[K] = roz;
  try { for (const f of fs.readdirSync(path.join(ROOT, KARTY))) if (/\.md$/.test(f) && !/\.is\.md$/.test(f)) s[KARTY + f] = cti(KARTY + f); } catch (e) {}
  return s;
}
function posledniCommit(p) {
  try { return parseInt(require('child_process').execSync('git log -1 --format=%ct -- "' + p + '"', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), 10) || 0; } catch (e) { return 0; }
}

const arg = process.argv[2];
if (arg === '--test') test();
else if (arg === '--radky') process.stdout.write(JSON.stringify(platneRadky(nactiKostru(), cti(PRAVIDLA))));
else if (arg === '--kod') {
  const { v, nove } = zkontrolujKod(nactiKostru(), ROOT, true);
  for (const c of Object.keys(nove)) { fs.writeFileSync(path.join(ROOT, c), nove[c], 'utf8'); console.log('přepsáno: ' + c); }
  for (const x of v) console.log('FAIL  ' + x);
  if (!Object.keys(nove).length && !v.length) console.log('OK  bloky z kódu v kartách sedí');
  process.exit(v.length ? 1 : 0);
} else if (arg === '--srovnano') {
  const t = cti(ROZHRANI);
  if (t === null) { console.log('FAIL  ' + ROZHRANI + ': chybí'); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, SROVNANO), JSON.stringify({ otisk: otisk(t), datum: new Date().toISOString().slice(0, 10) }) + '\n', 'utf8');
  console.log('zapsáno: ' + SROVNANO);
} else if (arg === '--cidlo') {
  const s = nactiKostru(), radky = [];
  for (const c of Object.keys(s)) if (c !== K) { const st = stavKarty(s[c]); if (st && st.stav === 'MOVING') radky.push('MOVING  ' + path.posix.basename(c) + st.zbytek); }
  const stul = (oddil(s[K] || '', 'On the table') || '').split('\n').filter((r) => /^\| [^-—|]/.test(r) && !/^\| what \|/.test(r));
  for (const r of stul) radky.push('ON THE TABLE  ' + r);
  radky.push(...cidlo(s, svetZDisku(), posledniCommit, Math.floor(Date.now() / 1000)));
  const rz = rozhraniZmeneno(cti(ROZHRANI), cti(SROVNANO));
  if (rz) radky.unshift(rz);
  console.log(radky.join('\n'));
} else {
  const s = nactiKostru(), hist = cti(DIR + 'kostra-v4-historie.md'), rejT = cti(DIR + 'kostra-v4-zdroje.json');
  const v = [];
  if (!s[K]) v.push(K + ': chybí');
  if (hist === null) v.push(DIR + 'kostra-v4-historie.md: chybí');
  let rej = null;
  if (rejT === null) v.push(DIR + 'kostra-v4-zdroje.json: chybí — rejstřík, čím který ownerův bod je a proti čemu byl ověřen');
  else { try { rej = JSON.parse(rejT); } catch (e) { v.push(DIR + 'kostra-v4-zdroje.json: není platný JSON'); } }
  if (!v.length) v.push(...zkontrolujHistorii(hist, rej), ...zkontrolujKostru(s, hist, rej, (p) => fs.existsSync(path.join(ROOT, p))));
  v.push(...zkontrolujKod(s, ROOT, false).v, ...zkontrolujOddeleni(s), ...require('./utils/vrstvy_v4.js').zkontroluj());
  { let reg = null; try { reg = JSON.parse(cti(ANO)); } catch (e) {}
    v.push(...zkontrolujAno(platneRadky(s, cti(PRAVIDLA)), reg, ZAKLAD_PIN));
    // uložené záznamy se ověří proti přepisům; kde přepis není (jiný stroj), ověřil je nástroj při zápisu
    if (reg && Object.keys(reg.ano || {}).length) {
      const p = require('child_process').spawnSync('python', ['-X', 'utf8', path.join(ROOT, 'scripts/utils/ano.py'), '--over'], { encoding: 'utf8', env: Object.assign({}, process.env, { RUNAR_ROOT: ROOT }) });
      if (p.status !== 0) v.push(ANO + ': záznam „ano“ nesedí s přepisy — ' + (p.stdout || p.stderr || '').trim().slice(0, 400));
    } }
  if (s[K]) v.push(...zkontrolujMapu(s[K], cti(DIR + 'konzultace/README.md'), svetZDisku()));
  if (s[K]) v.push(...zkontrolujCelyRunar(s, zalozkyZKodu(cti(PREKLADY))));
  for (const f of svetZDisku().soubory) if (/\/konzultace\/.*\.md$/.test(f)) v.push(...zkontrolujRozhovor(f, cti(f) || '', (p) => cti(p) || ''));
  if (v.length) { for (const x of v) console.log('FAIL  ' + x); process.exit(1); }
  console.log('OK  kostra V4: rozcestník a ' + (Object.keys(s).length - 1) + ' karet — každý platný bod historie zapracovaný, pod stropy délky, platné řádky jen na ověřeném rozhodnutí nebo směru, stavy karet, bloky z kódu sedí, každý dokument v Map, každá záložka appky v All of Rúnar');
}
