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
//   - PLATNÝ ŘÁDEK (rozcestník před „## Na stole“, karta mimo „## Hluchá místa a otevřené“) bez 🔶/❓ cituje aspoň jedno H typu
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
//   - KARTY: každá má řádek **Stav:** STABILNÍ | V POHYBU | ODLOŽENO; V POHYBU míří odkazem na existující soubor (lab, kde se pracuje);
//     každá je v tabulce „## Karty“ rozcestníku se stejným stavem; karta, na kterou rozcestník odkazuje, existuje;
//   - BLOK Z KÓDU: <!-- kod:ID --> … <!-- /kod --> v kartě musí sedět s tím, co z kódu vyčte KOD[ID]; zastaralý blok se hlásí na KARTĚ
//     i na ZDROJOVÉM SOUBORU kódu, takže zastaví commit, který hodnotu v kódu mění (obnova: --kod). Pre-commit nic sám nepřepisuje:
//     ve sdíleném stromě by do cizího commitu přibalil necommitnutou práci jiné session na kartě;
//   - MAPA (owner 2026-12-06, H83: „v kostře má být všechno … pokud je něco nezařazeného, musíme to zařadit tak, abychom to mohli vidět“):
//     každý .md/.json labu V4 a Kenazu má odkaz v „## Mapa“ (karty v kostra-v4/ ne — ty vede tabulka Karty), každý rozhovor řádek
//     v konzultace/README.md, lab od 2026-11-26, který mluví o V4, je v mapě a žádný odkaz mapy nemíří do prázdna. Mimo mapu: data testů
//     (t0–t4b, test-zameny), stare/, skripty/. Rozcestník ani karty neodkazují do archivu (H86).
//   - CELÝ RÚNAR (2026-12-14, owner „v kostře nám chybí životní runa! projdi celého Rúnara a zjisti, co ještě chybí“): kostra vznikala
//     z pojmů labu, ne z appky — životní runa z ní vypadla při přestavbě 2026-12-03 a nikdo si toho nevšiml. Oddíl „## Celý Rúnar“ musí
//     jmenovat každou záložku appky (`atab_*` v anglickém UI_TEXT, `v2/runar-translations.js` — nová záložka bez řádku = FAIL) a každý
//     jeho řádek míří na kartu, nebo nese „❓ <čísla>“ otázek, které v kartě nebo v „Otevřené napříč“ opravdu jsou.
//   - ČIDLO (--cidlo, karta session; nezastaví): lab V4, do kterého se za 14 dní commitovalo, a přitom není v řádku Stav žádné karty ani
//     Na stole → POZOR; karta V POHYBU, jejíž cíl 14 dní stojí → POZOR „visí“. Hranice: lab s „**Stav labu:** uzavřeno“ v README se
//     neohlásí; stroj nepozná, jestli práce skončila — stav nastavuje session.
// Životní cyklus: rozcestník, karty nebo historie chybí → FAIL s důvodem; řádek bez H se nehlídá (jádro, odkazy na D a soubory);
// nové H v historii bez záznamu = FAIL.
//   node scripts/verify_kostra_v4.js          kontrola
//   node scripts/verify_kostra_v4.js --kod    přepíše bloky z kódu v kartách
//   node scripts/verify_kostra_v4.js --cidlo  stav karet a POZOR (pro kartu session)
//   node scripts/verify_kostra_v4.js --test   útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const DIR = 'docs/eval/2026-11-26-v4-sfery/';
const K = DIR + 'kostra-v4.md', KARTY = DIR + 'kostra-v4/';
// typ „pokyn“ (2026-12-03): paměť ownerovo-slovo-neni-spec ho po zkrácení (CODE-tune) počítá mezi typy, které smí do pravidel
const PLATNE_TYPY = ['rozhodnutí', 'pokyn', 'směr'];
const MAX_CITACE = 10;
const MAX_ROZCESTNIK = 90, MAX_KARTA = 70, MAX_ZNAKU = 700;
const STAVY = ['STABILNÍ', 'V POHYBU', 'ODLOŽENO'];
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
// platná část: rozcestník od prvního „## “ po „## Na stole“; karta celá kromě „## Hluchá místa a otevřené“ a bloku z kódu
function platnaCast(cesta, text) {
  if (cesta === K) {
    const a = text.search(/^## /m), b = text.search(/^## Na stole/m);
    return a < 0 || b < 0 ? '' : text.slice(a, b);
  }
  const hl = oddil(text, 'Hluchá místa a otevřené');
  return bezKodu(hl ? text.replace(hl, '') : text);
}
const stavKarty = (text) => { const m = text.match(/^\*\*Stav:\*\* (STABILNÍ|V POHYBU|ODLOŽENO)(?=\s|$)(.*)$/m); return m ? { stav: m[1], zbytek: m[2] } : null; };

// soubory = { cesta: text } — rozcestník (K) a karty (KARTY*.md); je(cesta) = existuje
function zkontrolujKostru(soubory, hist, rej, je) {
  const v = [];
  const zdroje = (rej && rej.zdroje) || {};
  const vHist = hVHistorii(hist);
  const roz = soubory[K];
  if (roz == null) return [K + ': chybí rozcestník kostry V4'];
  for (const n of ['Na stole', 'Karty', 'Mapa']) if (oddil(roz, n) == null) v.push(K + ': chybí oddíl „## ' + n + '“');
  const karty = Object.keys(soubory).filter((c) => c !== K);
  if (!karty.length) v.push(KARTY + ': žádná karta — kostra je rozcestník a karty pojmů (2026-12-13)');
  // tabulka Karty v rozcestníku ↔ karty na disku
  const tab = oddil(roz, 'Karty') || '', vTabulce = {};
  for (const r of tab.split('\n')) {
    const m = r.match(/^\|\s*\[[^\]]+\]\((kostra-v4\/[^)]+)\)[^|]*\|[^|]*\|\s*([^|]+?)\s*\|/);
    if (m) vTabulce[DIR + m[1]] = m[2];
  }
  for (const c of Object.keys(vTabulce)) if (!soubory[c] && !je(c)) v.push(K + ': tabulka Karty odkazuje na ' + c + ', která neexistuje');
  for (const c of karty) {
    const st = stavKarty(soubory[c]);
    if (!st) { v.push(c + ': karta bez řádku „**Stav:** STABILNÍ | V POHYBU | ODLOŽENO“'); continue; }
    if (st.stav === 'V POHYBU') {
      const cile = odkazy(st.zbytek, path.posix.dirname(c) + '/');
      if (!cile.size) v.push(c + ': V POHYBU bez odkazu na lab, kde se pracuje');
      for (const o of cile) if (!je(o)) v.push(c + ': V POHYBU míří na ' + o + ', který neexistuje');
    }
    if (!(c in vTabulce)) v.push(c + ': karta není v tabulce „## Karty“ rozcestníku');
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
  const v = [], roz = soubory[K] || '', o = oddil(roz, 'Celý Rúnar');
  if (o == null) return [K + ': chybí oddíl „## Celý Rúnar“ — každá část appky a kde o ní V4 rozhoduje (owner 2026-12-14: v kostře chyběla životní runa)'];
  if (zalozky == null) return [PREKLADY + ': nejde přečíst — nelze ověřit, že kostra zná každou záložku appky'];
  if (!Object.keys(zalozky).length) return [PREKLADY + ': žádný klíč atab_* — nelze ověřit, že kostra zná každou záložku appky (změnil se tvar UI_TEXT?)'];
  const radky = o.split('\n').filter((r) => /^\|/.test(r) && !/^\|\s*-/.test(r) && !/^\|\s*část appky\s*\|/.test(r));
  for (const [k, lbl] of Object.entries(zalozky))
    if (!radky.some((r) => r.startsWith('| ' + lbl))) {
      v.push(K + ': záložka appky „' + lbl + '“ (atab_' + k + ') nemá v „## Celý Rúnar“ řádek — napiš, kde o ní V4 rozhoduje (karta, nebo ❓ s číslem otázky)');
      // i na zdroji: pre-commit zastaví commit souboru, jehož cesta stojí na začátku řádku FAIL — nová záložka neprojde bez řádku v kostře
      v.push(PREKLADY + ': záložka atab_' + k + ' („' + lbl + '“) chybí v kostře V4 (' + K + ', oddíl „Celý Rúnar“)');
    }
  // otevřené otázky: řádky tabulek v „Hluchá místa a otevřené“ karet a v „Otevřené napříč“ rozcestníku
  const otevrene = [oddil(roz, 'Otevřené napříč') || ''];
  for (const c of Object.keys(soubory)) if (c !== K) otevrene.push(oddil(soubory[c], 'Hluchá místa a otevřené') || '');
  const cisla = new Set();
  for (const t of otevrene) for (const r of t.split('\n')) { const m = r.match(/^\|([^|]+)\|/); if (m) for (const c of m[1].match(/\d+/g) || []) cisla.add(c); }
  for (const r of radky) {
    const kde = K + '  „' + r.slice(0, 50) + '…“';
    const q = r.match(/❓\s*([\d,\s]+)/);
    if (!/\]\(kostra-v4\/[^)]+\.md\)/.test(r) && !q) v.push(kde + '  řádek Celého Rúnara bez karty i bez ❓ otázky — kde o té části V4 rozhoduje?');
    if (q) for (const c of q[1].match(/\d+/g) || []) if (!cisla.has(c)) v.push(kde + '  ❓ ' + c + ' není v žádné kartě („Hluchá místa a otevřené“) ani v „Otevřené napříč“');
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
  const v = [], m = oddil(roz, 'Mapa');
  if (m == null) return [K + ': chybí oddíl „## Mapa“ (H83) — bez něj nejde nic dohledat'];
  const mapa = odkazy(m, DIR), rozh = odkazy(konz || '', DIR + 'konzultace/');
  for (const o of mapa) if (!svet.je(o)) v.push(K + ': Mapa odkazuje na ' + o + ', který neexistuje');
  for (const f of svet.soubory) {
    if (f === K || f.startsWith(KARTY) || /\/(t\d\w*|test-zameny|stare|skripty)\//.test(f)) continue;
    if (/\/konzultace\//.test(f)) {
      if (/\.(md|txt)$/.test(f) && !/\/README\.md$/.test(f) && !rozh.has(f)) v.push(f + ': rozhovor bez řádku v ' + DIR + 'konzultace/README.md (téma a kde je zpracovaný)');
    } else if (/\.(md|json)$/.test(f) && !mapa.has(f)) v.push(f + ': není v Mapě kostry V4 — přidej řádek ke své části, nebo do „Nezařazené“ s tím, kdy to projít');
  }
  for (const l of svet.laby) if (l.v4 && ![...mapa].some((x) => x.startsWith(path.posix.dirname(l.readme)))) v.push(l.readme + ': lab mluví o V4, ale není v Mapě kostry V4');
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
      const r = ['| tarif | ✦ pod čtením (`TIERS.*.reading_thought`) | Asků po čtení (`asks_per_reading`) |', '|---|---|---|'];
      for (const k of ['free_trial', 'rune_seeker', 'standard', 'premium']) if (T[k]) r.push('| ' + T[k].label + ' (`' + k + '`) | ' + (T[k].reading_thought ? 'ano' : 'ne') + ' | ' + T[k].asks_per_reading + ' |');
      const m = ch.match(/var _THOUGHT_SOURCE = \{([^}]*)\}/);
      const zdroj = m ? m[1].split(',').map((x) => x.trim().replace(/:\s*/, ' ')).filter(Boolean).join(' · ') : '(nenalezeno — _THOUGHT_SOURCE v runar-character.js chybí)';
      const ma = (j) => (new RegExp('(var|function) ' + j + '\\b').test(ch) ? '`' + j + '`' : '(chybí ' + j + ')');
      return r.join('\n') + '\n\nZdrojová runa ✦ ve výkladech (`_THOUGHT_SOURCE`, pořadí runy ve výkladu od 0): ' + zdroj + '. Zadání ✦ výkladu: ' + ma('THOUGHT_LINE_VYKLAD') + ' · Kříž anglicky: ' + ma('THOUGHT_LINE_KRIZ_EN') + '.';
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
function cidlo(soubory, svet, posledni, ted) {
  const v = [], DEN = 86400, OKNO = 14 * DEN;
  const roz = soubory[K] || '', stul = oddil(roz, 'Na stole') || '';
  const cileStavu = new Set();
  for (const c of Object.keys(soubory)) {
    if (c === K) continue;
    const st = stavKarty(soubory[c]);
    if (!st) continue;
    const cile = [...odkazy(st.zbytek, path.posix.dirname(c) + '/')];
    cile.forEach((x) => cileStavu.add(x));
    if (st.stav === 'V POHYBU' && cile.length) {
      const t = Math.max(...cile.map((x) => posledni(x) || 0));
      if (ted - t > OKNO) v.push('POZOR ' + c + ': V POHYBU, ale ' + cile.join(', ') + ' se ' + Math.floor((ted - t) / DEN) + ' dní nehýbe — práce skončila (STABILNÍ / ODLOŽENO), nebo visí?');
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
    if (!vidim) v.push('POZOR ' + d + ': za 14 dní se tu pracovalo (naposledy před ' + Math.floor((ted - t) / DEN) + ' dny), ale žádná karta ho nemá jako V POHYBU a není Na stole — přidej ho, nebo do README napiš „**Stav labu:** uzavřeno“');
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
  const roz0 = '# k\n## Cíl\n- platí (H1)\n## Karty\n| [a](kostra-v4/a' + X + ') | x | STABILNÍ |\n| [b](kostra-v4/b' + X + ') | y | V POHYBU |\n## Na stole\n| — |\n## Mapa\n| x |\n';
  const ka0 = '# a\n**Stav:** STABILNÍ — x\n## Platí ve V4\n- věta 3 🔶 neověřeno (H2)\n- dřív H3, teď H4\n## Hluchá místa a otevřené\n| 1 | otázka (H2) |\n';
  const kb0 = '# b\n**Stav:** V POHYBU → [lab](../../lab/README' + X + ')\n## Platí ve V4\n- nic\n';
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
  utok('karta bez stavu', S((s) => { s[KA] = s[KA].replace('**Stav:** STABILNÍ — x\n', ''); }));
  utok('neznámý stav', S((s) => { s[KA] = s[KA].replace('STABILNÍ — x', 'HOTOVO — x'); }));
  utok('V POHYBU bez odkazu na lab', S((s) => { s[KB] = s[KB].replace(/→ \[lab\]\([^)]*\)/, '→ v labu'); }));
  utok('V POHYBU míří do prázdna', S(), null, null, (p) => !/lab\/README/.test(p));
  utok('karta mimo tabulku rozcestníku', S((s) => { s[KARTY + 'c' + X] = '# c\n**Stav:** STABILNÍ\n'; }));
  utok('stav v tabulce se rozešel s kartou', S((s) => { s[K] = s[K].replace('| y | V POHYBU |', '| y | STABILNÍ |'); }));
  utok('tabulka odkazuje na kartu, která není', S((s) => { s[K] = s[K].replace('## Na stole', '| [z](kostra-v4/z' + X + ') | z | STABILNÍ |\n## Na stole'); }), null, null, (p) => !/\/z\.md$/.test(p));
  utok('rozcestník bez Na stole', S((s) => { s[K] = s[K].replace('## Na stole\n', ''); }));
  utok('žádná karta', { [K]: roz0 });
  utok('platná část karty stojí na archivu', S((s) => { s[KA] = s[KA].replace('- nic', '- nic').replace('## Platí ve V4\n', '## Platí ve V4\n- viz [x](../../../archive/v4/x' + X + ')\n'); }));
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
  const mk = '# k\n## Mapa\n| a | [x](a' + X + ') · [k](../2026-12-01-kenaz-sfery/r' + X + ') · [l](../2026-12-09-lab/README' + X + ') · [z](konzultace/README' + X + ') |\n', kz = '| [g](g' + X + ') |';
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
  // čidlo: lab v pohybu bez karty, karta V POHYBU nad mrtvým labem — musí ohlásit; lab na kartě, uzavřený a starý ne
  { const ted = 100 * 86400, sv = { laby: [{ readme: 'docs/eval/2026-12-20-x/README' + X, v4: true }] };
    const roz = roz0, kb = KARTY + 'b' + X, sx = { [K]: roz, [kb]: '# b\n**Stav:** V POHYBU → [lab](../../2026-12-20-x/README' + X + ')\n' };
    const pos = (t) => () => t;
    if (cidlo(sx, sv, pos(ted - 86400), ted).length) sel.push('čidlo: lab na kartě V POHYBU ohlášený');
    n++; if (!cidlo({ [K]: roz }, sv, pos(ted - 86400), ted).length) sel.push('čidlo: lab v pohybu bez karty');
    n++; if (!cidlo(sx, sv, pos(ted - 30 * 86400), ted).some((x) => /nehýbe/.test(x))) sel.push('čidlo: karta V POHYBU nad mrtvým labem');
    if (cidlo({ [K]: roz }, { laby: [{ readme: sv.laby[0].readme, v4: true, uzavreno: true }] }, pos(ted - 86400), ted).length) sel.push('čidlo: uzavřený lab ohlášený'); }
  { // celý Rúnar
    const zal = { reading: 'RUNE READING', liferune: 'LIFE RUNE' };
    const cr0 = '## Celý Rúnar\n| část appky | kde ve V4 |\n|---|---|\n| RUNE READING — single | [a](kostra-v4/a' + X + ') |\n| LIFE RUNE — runa | ❓ 1 |\n';
    const C = (zm) => { const s = S((x) => { x[K] = x[K].replace('## Na stole', cr0 + '## Na stole'); }); if (zm) zm(s); return s; };
    if (zkontrolujCelyRunar(C(), zal).length) sel.push('správný Celý Rúnar neprošel: ' + zkontrolujCelyRunar(C(), zal).join(' · '));
    const u = (jm, s, z) => { n++; if (!zkontrolujCelyRunar(s, z === undefined ? zal : z).length) sel.push(jm); };
    u('záložka appky bez řádku v Celém Rúnaru (tak chyběla životní runa)', C((s) => { s[K] = s[K].replace('| LIFE RUNE — runa | ❓ 1 |\n', ''); }));
    u('nová záložka v kódu, kostra ji nezná', C(), Object.assign({ tree: 'TREE OF LIFE' }, zal));
    u('řádek bez karty i bez otázky', C((s) => { s[K] = s[K].replace('| ❓ 1 |', '| zatím nic |'); }));
    u('❓ s číslem, které nikde není', C((s) => { s[K] = s[K].replace('| ❓ 1 |', '| ❓ 99 |'); }));
    u('chybí oddíl Celý Rúnar', S());
    u('překlady nejdou přečíst', C(), null);
    u('v překladech žádná záložka', C(), {});
    n++; const zk = zalozkyZKodu("  atab_tree: 'TREE OF LIFE',\n  atab_tree: 'TRÉ LÍFSINS',\n");
    if (!zk || zk.tree !== 'TREE OF LIFE') sel.push('záložky z kódu: první výskyt (EN) nevyhrál');
  }
  if (sel.length) { console.log('FAIL scripts/verify_kostra_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_kostra_v4 --test: ' + n + ' útoků chyceno, správná kostra prošla');
}

const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
function nactiKostru() {
  const s = {};
  const roz = cti(K);
  if (roz !== null) s[K] = roz;
  try { for (const f of fs.readdirSync(path.join(ROOT, KARTY))) if (/\.md$/.test(f)) s[KARTY + f] = cti(KARTY + f); } catch (e) {}
  return s;
}
function posledniCommit(p) {
  try { return parseInt(require('child_process').execSync('git log -1 --format=%ct -- "' + p + '"', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), 10) || 0; } catch (e) { return 0; }
}

const arg = process.argv[2];
if (arg === '--test') test();
else if (arg === '--kod') {
  const { v, nove } = zkontrolujKod(nactiKostru(), ROOT, true);
  for (const c of Object.keys(nove)) { fs.writeFileSync(path.join(ROOT, c), nove[c], 'utf8'); console.log('přepsáno: ' + c); }
  for (const x of v) console.log('FAIL  ' + x);
  if (!Object.keys(nove).length && !v.length) console.log('OK  bloky z kódu v kartách sedí');
  process.exit(v.length ? 1 : 0);
} else if (arg === '--cidlo') {
  const s = nactiKostru(), radky = [];
  for (const c of Object.keys(s)) if (c !== K) { const st = stavKarty(s[c]); if (st && st.stav === 'V POHYBU') radky.push('V POHYBU  ' + path.posix.basename(c) + st.zbytek); }
  const stul = (oddil(s[K] || '', 'Na stole') || '').split('\n').filter((r) => /^\| [^-—|]/.test(r) && !/^\| co \|/.test(r));
  for (const r of stul) radky.push('NA STOLE  ' + r);
  radky.push(...cidlo(s, svetZDisku(), posledniCommit, Math.floor(Date.now() / 1000)));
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
  v.push(...zkontrolujKod(s, ROOT, false).v);
  if (s[K]) v.push(...zkontrolujMapu(s[K], cti(DIR + 'konzultace/README.md'), svetZDisku()));
  if (s[K]) v.push(...zkontrolujCelyRunar(s, zalozkyZKodu(cti(PREKLADY))));
  for (const f of svetZDisku().soubory) if (/\/konzultace\/.*\.md$/.test(f)) v.push(...zkontrolujRozhovor(f, cti(f) || '', (p) => cti(p) || ''));
  if (v.length) { for (const x of v) console.log('FAIL  ' + x); process.exit(1); }
  console.log('OK  kostra V4: rozcestník a ' + (Object.keys(s).length - 1) + ' karet — každý platný bod historie zapracovaný, pod stropy délky, platné řádky jen na ověřeném rozhodnutí nebo směru, stavy karet, bloky z kódu sedí, každý dokument v Mapě, každá záložka appky v Celém Rúnaru');
}
