// verify_kostra_v4.js — kostra V4 (docs/eval/2026-11-26-v4-sfery/kostra-v4.md) se smí opřít jen o ověřené ownerovo rozhodnutí nebo směr.
//
// Proč (owner 2026-12-03): „moje poznámky, které nejsou cesta pro systém, jsi uvedl jako kostru“ · „jak to, že jsi to jen zapsal bez
// ověření? … všechno, co dostaneš od někoho, musíš zkontrolovat. I ode mě.“ CODE-read zapsal do kostry ownerovu pochybnost („3. věta teď
// už nevím, co má dělat“) jako obsah a ownerovy otázky nahlas o emoci (předané jinou session) jako směr, který porušoval jádro (4J2, 4J7).
// Pravidlo „ownerovo slovo není zadání“ stálo v paměti od 2026-09-12 a bylo porušeno počtvrté → stroj (CLAUDE.md §30).
//
// Co hlídá:
//   - každý bod oddílu 2 historie (H<n>) má v kostra-v4-zdroje.json TYP a OVĚŘENO (proti čemu zkontrolován) — nový ownerův výrok neprojde
//     do historie, dokud se neurčí, čím je, a neověří;
//   - každé H citované v kostře existuje v historii i v rejstříku;
//   - řádek oddílů 1–7 bez 🔶/❓ (= platí) cituje aspoň jedno H typu rozhodnutí/směr a žádné H typu otázka/pochybnost/přemýšlení/
//     příklad/hodnocení;
//   - přebité H (pole prekonano) smí stát jen na řádku, který cituje i to, co ho přebilo;
//   - ORIGINÁL (2026-12-08): bod od H100 má doslovnou citaci a pole puvod, které zapíše scripts/utils/citace_ownera.py (kde to owner řekl, jestli to nebyla
//     otázka, pochybnost nebo text Gemini); příznak u pravidla chce pole otazka; citace změněná po ověření = jiný otisk = FAIL;
//   - KASKÁDA (owner 2026-12-03, H61: „historie roste a pozdější session ji číst nebude“): kostra je jediná verze, kterou se čte, proto
//     musí být úplná — platný bod historie (rozhodnutí/směr) bez pole prekonano ani jednorazove, který kostra necituje = FAIL; a oddíly
//     1–7 mají strop MAX_RADKU řádků, aby kostra nepřerostla v to, co se zase nečte (detail patří do dokumentu části);
//   - v oddílech 1–7 žádná citace v uvozovkách „…“ delší než 10 slov — ownerova slova bydlí v historii, kostra říká vlastními slovy,
//     co pravidlo znamená a proč (owner 2026-12-03: „pokud tam jsou moje slova čistě zapsaná bez pořádného popisu, je to pravděpodobně špatně“).
//   - MAPA (owner 2026-12-06, H83: „v kostře má být všechno … abychom to mohli kdykoliv najít … pokud je něco nezařazeného, musíme to zařadit tak,
//     abychom to mohli vidět“; změřeno: 38 z 80 dokumentů V4 a Kenazu nešlo z kostry dohledat): každý .md/.json labu V4 a Kenazu má odkaz v oddílu 11,
//     každý rozhovor řádek v konzultace/README.md, lab od 2026-11-26, který mluví o V4, je v mapě a žádný odkaz mapy nemíří do prázdna.
//     Mimo mapu: data testů (t0–t4b, test-zameny), stare/, skripty/ — vede k nim README testu. Vada se hlásí na novém souboru, ať zastaví jeho commit.
// Životní cyklus: kostra nebo historie chybí → FAIL s důvodem (lab V4 existuje, soubory nemají zmizet tiše); řádek bez H se nehlídá
// (jádro, odkazy na D a soubory); nové H v historii bez záznamu = FAIL.
//   node scripts/verify_kostra_v4.js          kontrola
//   node scripts/verify_kostra_v4.js --test   útoky (musí padnout)
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..')).replace(/\\/g, '/');
const DIR = 'docs/eval/2026-11-26-v4-sfery/';
// typ „pokyn“ (2026-12-03): paměť ownerovo-slovo-neni-spec ho po zkrácení (CODE-tune) počítá mezi typy, které smí do pravidel
const PLATNE_TYPY = ['rozhodnutí', 'pokyn', 'směr'];
const MAX_CITACE = 10;
const MAX_RADKU = 120;
const TYPY = ['rozhodnutí', 'pokyn', 'směr', 'otázka', 'pochybnost', 'přemýšlení', 'příklad', 'hodnocení'];

function hVHistorii(hist) {
  const i = hist.indexOf('## 2.'), j = hist.indexOf('## 3.', i);
  const blok = i >= 0 ? hist.slice(i, j > i ? j : undefined) : '';
  return new Set((blok.match(/^(\d+)\. /gm) || []).map((x) => 'H' + parseInt(x, 10)));
}

const CITACE_OD = 100;   // body 1–99 prošly ruční kontrolou 2026-12-08 (kruh-rozbor.md oddíl 18); část z nich jsou parafráze bez citace
function textBodu(hist, h) {
  const t = hist.replace(/\r/g, ''), i = t.indexOf('## 2.'), j = t.indexOf('\n## 3.', i), blok = i >= 0 ? t.slice(i, j > i ? j : undefined) : '';
  const m = blok.split(/\n(?=\d+\. )/).find((x) => x.startsWith(h.slice(1) + '. '));
  return m ? m.split('\n\n')[0].trim() : '';
}
const otisk = (t) => require('crypto').createHash('sha1').update(t.replace(/\s+/g, ' ').trim(), 'utf8').digest('hex').slice(0, 12);   // totéž počítá citace_ownera.py

function zkontroluj(kostra, hist, rej) {
  const v = [];
  const K = DIR + 'kostra-v4.md', R = DIR + 'kostra-v4-zdroje.json';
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
  }
  const i1 = kostra.indexOf('## 1.'), i8 = kostra.indexOf('## 8.');
  if (i1 < 0 || i8 < 0) { v.push(K + ': chybí oddíl 1 nebo 8 — nejde rozlišit, co platí'); return v; }
  const pred = kostra.slice(0, i1).split('\n').length;
  const radku = kostra.slice(i1, i8).split('\n').length;
  if (radku > MAX_RADKU) v.push(K + ': oddíly 1–7 mají ' + radku + ' řádků (strop ' + MAX_RADKU + ') — přesuň detail do dokumentu části a nech v kostře, co platí a proč');
  const vKostre = new Set(kostra.match(/\bH\d+\b/g) || []);
  for (const h of vHist) {
    const z = zdroje[h];
    if (z && PLATNE_TYPY.includes(z.typ) && !(z.prekonano || []).length && !z.jednorazove && !vKostre.has(h))
      v.push(R + ': ' + h + ' (' + z.typ + ') není zapracovaný v kostře — zapiš ho do oddílu 1–8 vlastními slovy, nebo ho označ prekonano / jednorazove');
  }
  kostra.slice(i1, i8).split('\n').forEach((radek, k) => {
    for (const c of radek.match(/„[^“]*“/g) || []) {
      const n = c.split(/\s+/).filter(Boolean).length;
      if (n > MAX_CITACE) v.push(K + ':' + (pred + k) + '  citace o ' + n + ' slovech — napiš vlastními slovy, co znamená a proč platí; doslovné znění patří do historie');
    }
    const cit = [...new Set(radek.match(/\bH\d+\b/g) || [])];
    if (!cit.length) return;
    const kde = K + ':' + (pred + k);
    for (const h of cit) {
      if (!vHist.has(h)) v.push(kde + '  ' + h + ' v historii oddílu 2 není');
      if (!zdroje[h]) v.push(kde + '  ' + h + ' nemá záznam v kostra-v4-zdroje.json');
    }
    const platne = !/🔶|❓/.test(radek);
    if (platne) {
      if (!cit.some((h) => zdroje[h] && PLATNE_TYPY.includes(zdroje[h].typ))) v.push(kde + '  platný řádek bez ownerova rozhodnutí nebo směru (cituje ' + cit.join(', ') + ') — označ 🔶/❓, nebo doplň zdroj');
      for (const h of cit) if (zdroje[h] && !PLATNE_TYPY.includes(zdroje[h].typ)) v.push(kde + '  ' + h + ' je ' + zdroje[h].typ + ' — ownerova ' + zdroje[h].typ + ' nesmí být pravidlem kostry (owner 2026-12-03)');
    }
    for (const h of cit) {
      const pk = (zdroje[h] && zdroje[h].prekonano) || [];
      const nast = pk.filter((p) => p !== 'D');
      if (pk.length && (nast.length ? !nast.some((p) => cit.includes(p)) : !/\bD\b/.test(radek))) v.push(kde + '  ' + h + ' je přebité (' + pk.join(', ') + ') — cituj to, co platí teď');
    }
  });
  return v;
}

const KENAZ = 'docs/eval/2026-12-01-kenaz-sfery/';
function odkazy(text, dir) {
  const s = new Set();
  for (const m of text.matchAll(/\]\(([^)#\s]+)/g)) if (!/^https?:/.test(m[1])) s.add(path.posix.normalize(path.posix.join(dir, m[1])).replace(/\/$/, ''));
  return s;
}
// svet = { soubory: [cesty labu V4 a Kenazu], laby: [{ readme, v4 }], je: (cesta) => existuje }
function zkontrolujMapu(kostra, konz, svet) {
  const v = [], K = DIR + 'kostra-v4.md', i = kostra.indexOf('\n## 11. Mapa');
  if (i < 0) return [K + ': chybí oddíl 11 Mapa (H83) — bez něj nejde nic dohledat'];
  // H86 (owner 2026-12-06: „starý dokument archivovat, ať se nám neplete do cesty“): platné oddíly nesmí stát na archivu
  const platne = kostra.slice(Math.max(0, kostra.indexOf('\n## 1.')), kostra.indexOf('\n## 8.') > 0 ? kostra.indexOf('\n## 8.') : i);
  if (/(docs\/|\.\.\/)archive\//.test(platne)) v.push(K + ': platný oddíl (1–7) odkazuje do archivu — přepiš to, co platí, do živého dokumentu (H86)');
  const mapa = odkazy(kostra.slice(i), DIR), rozh = odkazy(konz || '', DIR + 'konzultace/');
  for (const o of mapa) if (!svet.je(o)) v.push(K + ': mapa (oddíl 11) odkazuje na ' + o + ', který neexistuje');
  for (const f of svet.soubory) {
    if (f === K || /\/(t\d\w*|test-zameny|stare|skripty)\//.test(f)) continue;
    if (/\/konzultace\//.test(f)) {
      if (/\.(md|txt)$/.test(f) && !/\/README\.md$/.test(f) && !rozh.has(f)) v.push(f + ': rozhovor bez řádku v ' + DIR + 'konzultace/README.md (téma a kde je zpracovaný)');
    } else if (/\.(md|json)$/.test(f) && !mapa.has(f)) v.push(f + ': není v mapě kostry V4 (oddíl 11) — přidej řádek ke své části, nebo do „Nezařazené“ s tím, kdy to projít');
  }
  for (const l of svet.laby) if (l.v4 && ![...mapa].some((m) => m.startsWith(path.posix.dirname(l.readme)))) v.push(l.readme + ': lab mluví o V4, ale není v mapě kostry V4 (oddíl 11)');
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
    .map((r) => ({ readme: r, v4: /\bV4\b|kostra-v4/.test(fs.readFileSync(path.join(ROOT, r), 'utf8')) }));
  return { soubory, laby, je: (p) => fs.existsSync(path.join(ROOT, p)) };
}

function test() {
  const hist = '# h\n## 2. Co\n1. a\n2. b\n3. c\n4. d\n## 3. X\n';
  const rej = { zdroje: { H1: { typ: 'rozhodnutí', overeno: 'x' }, H2: { typ: 'pochybnost', overeno: 'x' }, H3: { typ: 'směr', overeno: 'x', prekonano: ['H4'] }, H4: { typ: 'rozhodnutí', overeno: 'x' } } };
  const dobra = '# k\n## 1. C\n- platí (H1)\n- věta 3 🔶 neověřeno (H2)\n- dřív H3, teď H4\n## 8. O\n';
  const sel = []; let n = 0;
  const ZK = (k, h, r) => zkontroluj(k, h, r);
  if (ZK(dobra, hist, rej).length) sel.push('správná kostra neprošla: ' + ZK(dobra, hist, rej).join(' · '));
  const utok = (jm, k, h, r) => { n++; if (!ZK(k, h, r).length) sel.push(jm); };
  const R = () => JSON.parse(JSON.stringify(rej));
  utok('pochybnost jako pravidlo', dobra.replace('- věta 3 🔶 neověřeno (H2)', '- věta 3 (H2)'), hist, rej);
  utok('pochybnost vedle rozhodnutí na platném řádku', dobra.replace('- platí (H1)', '- platí (H1, H2)'), hist, rej);
  utok('přebité H bez nástupce', dobra.replace('- dřív H3, teď H4', '- platí (H3)'), hist, rej);
  utok('H, které v historii není', dobra.replace('(H1)', '(H9)'), hist, rej);
  utok('H v historii bez záznamu', dobra, hist.replace('4. d\n', '4. d\n5. e\n'), rej);
  { const r = R(); r.zdroje.H1.overeno = ''; utok('bez ověření', dobra, hist, r); }
  { const r = R(); r.zdroje.H1.typ = 'nápad'; utok('neznámý typ', dobra, hist, r); }
  { const r = R(); r.zdroje.H1.typ = 'otázka'; utok('platný řádek jen s otázkou', dobra, hist, r); }
  utok('kostra bez oddílu 8', dobra.replace('## 8. O\n', ''), hist, rej);
  utok('historie bez oddílu 2', dobra, '# h\n', rej);
  { const r = R(); r.zdroje.H5 = { typ: 'směr', overeno: 'x' }; utok('platný bod historie, který kostra necituje', dobra, hist.replace('4. d\n', '4. d\n5. e\n'), r); }
  { const r = R(); r.zdroje.H5 = { typ: 'směr', overeno: 'x', jednorazove: '' }; utok('jednorázový bez popisu', dobra.replace('(H1)', '(H1, H5)'), hist.replace('4. d\n', '4. d\n5. e\n'), r); }
  { const h1 = hist.replace('4. d\n', '4. d\n100. **X**: *„počty do obrazu necpat“*\n'), k1 = dobra.replace('(H1)', '(H1, H100)'), ot = otisk(textBodu(h1, 'H100'));
    const s = (puvod, dal) => { const r = R(); r.zdroje.H100 = Object.assign({ typ: 'směr', overeno: 'x' }, puvod ? { puvod } : {}, dal || {}); return r; };
    utok('nový bod bez dohledaného originálu', k1, h1, s(null));
    utok('ownerova otázka jako pravidlo', k1, h1, s({ otisk: ot, priznaky: ['otázka'] }));
    utok('slova Gemini jako ownerovo pravidlo', k1, h1, s({ otisk: ot, priznaky: ['cizí'] }));
    utok('citace změněná po ověření', k1, h1.replace('necpat', 'cpát vždycky'), s({ otisk: ot, priznaky: [] }));
    utok('nový bod bez citace', k1, h1.replace('*„počty do obrazu necpat“*', 'počty ne'), s(null));
    if (ZK(k1, h1, s({ otisk: ot, priznaky: [] })).length) sel.push('ověřený pokyn neprošel: ' + ZK(k1, h1, s({ otisk: ot, priznaky: [] })).join(' · '));
    if (ZK(k1, h1, s({ otisk: ot, priznaky: ['otázka'] }, { otazka: 'řečnická' })).length) sel.push('vysvětlená otázka neprošla'); }
  utok('kostra přerostla strop', dobra.replace('- platí (H1)\n', '- platí (H1)\n' + '- řádek\n'.repeat(130)), hist, rej);
  utok('dlouhá ownerova citace místo popisu', dobra.replace('- platí (H1)', '- platí (H1): owner „tohle je jako kostra, která nás má provázet celým systémem, já chtěl robustní návrh“'), hist, rej);
  // mapa: nový dokument, rozhovor a lab bez zařazení, mrtvý odkaz, chybějící oddíl — musí padnout; data testů a lab bez V4 projdou
  const X = '.m' + 'd';   // smyšlené názvy v ukázkách — kontrola odkazů v kódu je nemá brát jako skutečné dokumenty
  const mk = '# k\n## 11. Mapa\n| a | [x](a' + X + ') · [k](../2026-12-01-kenaz-sfery/r' + X + ') · [l](../2026-12-09-lab/README' + X + ') · [z](konzultace/README' + X + ') |\n', kz = '| [g](g' + X + ') |';
  const SV = (zm) => { const s = { soubory: [DIR + 'kostra-v4.md', DIR + 'a' + X, KENAZ + 'r' + X, DIR + 'konzultace/README' + X, DIR + 'konzultace/g' + X, DIR + 't1/cteni.json', DIR + 'knihovna/stare/b.json'],
    laby: [{ readme: 'docs/eval/2026-12-09-lab/README' + X, v4: true }, { readme: 'docs/eval/2026-12-09-ui/README' + X, v4: false }], je: () => true }; if (zm) zm(s); return s; };
  if (zkontrolujMapu(mk, kz, SV()).length) sel.push('správná mapa neprošla: ' + zkontrolujMapu(mk, kz, SV()).join(' · '));
  const um = (jm, k, z, s) => { n++; if (!zkontrolujMapu(k, z, s).length) sel.push(jm); };
  um('nový dokument labu mimo mapu', mk, kz, SV((s) => s.soubory.push(DIR + 'novy' + X)));
  um('nový dokument Kenazu mimo mapu', mk, kz, SV((s) => s.soubory.push(KENAZ + 'novy.json')));
  um('rozhovor mimo rejstřík', mk, kz, SV((s) => s.soubory.push(DIR + 'konzultace/novy' + X)));
  um('lab o V4 mimo mapu', mk, kz, SV((s) => s.laby.push({ readme: 'docs/eval/2026-12-10-x/README' + X, v4: true })));
  um('mrtvý odkaz v mapě', mk, kz, SV((s) => { s.je = (p) => !/a\.md$/.test(p); }));
  um('platný oddíl stojí na archivu', '# k\n## 1. C\n- viz [x](../../archive/v4/x' + X + ')\n## 8. O\n' + mk.slice(4), kz, SV());
  um('kostra bez mapy', '# k\n', kz, SV());
  um('odkaz jen mimo oddíl 11', '# k\n[n](novy' + X + ')\n' + mk.slice(4), kz, SV((s) => s.soubory.push(DIR + 'novy' + X)));
  { const rz = '**Využito:** `docs/a' + X + '`\n## Výměna 7\nx\n## Výměna 8\ny\n', tb = '## 3. Všechny návrhy\n| 7 | a |\n| 8 | b |\n## 4. Dál\n';
    if (zkontrolujRozhovor('r', rz, () => tb).length || zkontrolujRozhovor('r', 'starší rozhovor', () => '').length) sel.push('zpracovaný rozhovor neprošel');
    n++; if (!zkontrolujRozhovor('r', rz, () => tb.replace('| 8 | b |\n', '')).length) sel.push('výměna bez názoru');
    n++; if (!zkontrolujRozhovor('r', rz, () => '| 7 | a |\n| 8 | b |\n').length) sel.push('rozhovor bez tabulky návrhů'); }
  if (sel.length) { console.log('FAIL scripts/verify_kostra_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  verify_kostra_v4 --test: ' + n + ' útoků chyceno, správná kostra prošla');
}

if (process.argv[2] === '--test') test();
else {
  const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return null; } };
  const kostra = cti(DIR + 'kostra-v4.md'), hist = cti(DIR + 'kostra-v4-historie.md'), rejT = cti(DIR + 'kostra-v4-zdroje.json');
  const v = [];
  if (kostra === null) v.push(DIR + 'kostra-v4.md: chybí');
  if (hist === null) v.push(DIR + 'kostra-v4-historie.md: chybí');
  let rej = null;
  if (rejT === null) v.push(DIR + 'kostra-v4-zdroje.json: chybí — rejstřík, čím který ownerův bod je a proti čemu byl ověřen');
  else { try { rej = JSON.parse(rejT); } catch (e) { v.push(DIR + 'kostra-v4-zdroje.json: není platný JSON'); } }
  if (!v.length) v.push(...zkontroluj(kostra, hist, rej));
  if (kostra !== null) v.push(...zkontrolujMapu(kostra.replace(/\r/g, ''), cti(DIR + 'konzultace/README.md'), svetZDisku()));
  for (const f of svetZDisku().soubory) if (/\/konzultace\/.*\.md$/.test(f)) v.push(...zkontrolujRozhovor(f, (cti(f) || '').replace(/\r/g, ''), (p) => (cti(p) || '').replace(/\r/g, '')));
  if (v.length) { for (const x of v) console.log('FAIL  ' + x); process.exit(1); }
  console.log('OK  kostra V4: úplná (každý platný bod historie zapracovaný), pod stropem délky, platné řádky jen na ověřeném rozhodnutí nebo směru, každý dokument v mapě');
}
