// ㉹ JAZYK KOMUNIKACE: všechno, co vidí kdokoli kromě ownera a Claude, je v ISLANDŠTINĚ a ANGLIČTINĚ (2026-10-10).
//
// PROČ: KUKY 2026-10-10: „komunikace všude veřejně a pro adminy bude IS a EN. Jen já a ty komunikujeme česky. Štítky musí být EN,
// jelikož to je náš společný jazyk se Sigrún. Zapiš, vytvoř kontrolu, cokoliv, ale tohle už nechci řešit.“ (CLAUDE.md §31.)
// Pravidlo, které musí hlídat člověk, dřív nebo později spadne na ownera (§30) → kontrola. Při zavedení našla češtinu, kterou
// dostával i model (kořen jména Óðinn „zuřivost, básnické vytržení“ v promptu rozboru jména, runar-names.js pole root),
// a admin záložky shrine (prohlížeč čtení, VOICE) psané celé česky.
//
// CO SE TU TVRDÍ: v textech, které uvidí uživatel, admin nebo model, není čeština. Pozná se třemi síty:
//   1. písmena, která islandština ani angličtina nemají: ě š č ř ž ů ť ď ň (Á É Í Ó Ú Ý mají obě řeči — nepočítají se);
//   2. česká slova bez těch písmen (CZ_SLOVA níž — „Obnovit“, „Obraz“, „podle“…);
//   3. aspoň dvě různá česká krátká slova (je, se, na, pro…) v jednom řetězci;
//   4. osamocená česká předložka jako spojka řetězců (n + ' z ' + m = „2 z 4“).
// V řetězci s HTML se dívá jen na to, co je vidět (text a atributy title/placeholder/alt/aria-label/value) — jméno třídy
// „rd-obraz“ je kód, ne řeč.
// KDE (jen soubory v gitu — co v gitu není, není v produkci): hodnoty UI_TEXT · stránky v2/*.html (text, atributy, inline
//   skripty) · stránky web/**/*.html (od 2026-10-12) · JS, které ty stránky načítají, a v2/*.js · edge funkce supabase/functions/**/*.ts · šablony e-mailů
//   supabase/templates/*.html.
//   + OBSAH (od 2026-12-15): složky obsahu (OBSAH níž, dnes hesla run docs/runy/) — dvojice EN + IS, stejné nadpisy, bez češtiny.
// VÝJIMKY: v runar-names.js hodnoty klíčů `name:` (jméno člověka, třeba Zdeněk — data, ne řeč) a `note:` (interní poznámka,
//   nezobrazuje se, do promptu nejde) · přesné hodnoty ve VYJIMKY_HODNOTY, každá s důvodem a datem; výjimka, jejíž hodnota už
//   v kódu není, shodí kontrolu, ať se smaže. Komentáře v kódu, docs, commity, paměť, skripty v scripts/ a laby (tree-lab-*)
//   jsou komunikace owner ↔ Claude → česky smí (§31).
// NETVRDÍ: že text dává smysl nebo je gramaticky správně (na to check-is, korpus) · že najde KAŽDOU češtinu — věta bez háčků,
//   bez slova ze seznamu a s jediným krátkým slovem projde (při zavedení to byly „HLAS“ a „S poznámkou“, našel je až lidský
//   průchod). Když se to stane, slovo patří do CZ_SLOVA — tak se síto zahušťuje. Nic o Gmailu (štítky jsou mimo repo —
//   memory schranka-runar-gmail) ani o datech v databázi (staré štítky verzí u uložených čtení zůstávají).
//
//   node scripts/verify_jazyk_ui.js           · node scripts/verify_jazyk_ui.js --test (kontrola sama sebe)
const fs = require('fs'), vm = require('vm'), cp = require('child_process');
const ROOT = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/';
const CZ = /[ěščřžůťďňĚŠČŘŽŮŤĎŇ]/;
// Česká slova bez písmen z CZ. NEPATŘÍ sem slova, která má i angličtina nebo islandština („model“, „limit“, „evidence“), ani
// „ve“ (anglické „you've“ se rozpadne na „you“ + „ve“). Seznam vznikl z češtiny, kterou kontrola při zavedení minula.
const CZ_SLOVA = ['obraz', 'obrazy', 'obrazu', 'význam', 'významy', 'naposled', 'chyba', 'chyby', 'stav', 'stavu', 'zvolen', 'zvolil',
  'nebyl', 'nebyla', 'nebylo', 'poznámka', 'poznámky', 'poznámkou', 'poznámek', 'hledat', 'hledání', 'oblast', 'oblasti', 'modely',
  'úhel', 'úhly', 'esence', 'podoba', 'kolikrát', 'runy', 'hlas', 'hlasu', 'obnovit', 'obnoví', 'obnovení', 'smazat', 'odeslat',
  'upravit', 'zobrazit', 'skrýt', 'další', 'zatím', 'není', 'jsou', 'podle', 'nebo', 'které', 'který', 'která', 'jako', 'také',
  'tady', 'mezi', 'zde', 'kdy', 'kdo', 'dnes', 'tarif', 'hotovo', 'vybrat', 'vyber', 'zadej', 'zadejte', 'klikni', 'nový', 'nová',
  'nové', 'starý', 'stará', 'staré', 'prázdná', 'prázdné', 'vlastní', 'rámec', 'bez', 'ze', 'nalezeno', 'nenalezeno', 'snímek',
  'snímky', 'skupina', 'skupiny', 'období',
  // 2026-10-16: štítek verze promptu „v5.09-krize-112“ prošel (CODE-tune, opraveno před pushem).
  'krize',
  // čeština bez diakritiky (2026-10-10: „ulozit se nepodarilo“ v konzoli stromu prošlo všemi síty). Ne „vyznam“ ani „cteni“ —
  // ty slouží i jako klíče v kódu (sáček _seasonBagPick('vyznam', …)).
  'ulozit', 'ulozeno', 'nepodarilo', 'podarilo', 'vratil', 'vratila', 'nacitam', 'vsechny', 'zadne', 'zadny', 'kdyz', 'jeste',
  'nelze', 'selhalo', 'chybi'];
const SLOVO = new RegExp('(?<!\\p{L})(' + CZ_SLOVA.join('|') + ')(?!\\p{L})', 'iu');
const KRATKA = ['je', 'se', 'na', 'pro', 'od', 'po', 'za', 'aby', 'jak', 'jsem', 'jsi', 'ani', 'tak'];
const PRED_REGEXEM = /[(,=:[!&|?{};+\-*%<>~^]$/;
const KLICOVA = /\b(return|typeof|case|in|of|delete|void|throw|new|else)$/;
// Přesné hodnoty, které kontrola pouští — každá s datem a důvodem (§28).
// 2026-10-16: výjimka 'v5.08-bez-elementu' smazána — štítek v5.09 je anglicky, jak slibovala (CODE-tune).
const VYJIMKY_HODNOTY = {
};
const VYJIMKY = { 'v2/runar-names.js': ['name', 'note'] };
// Soubory, jejichž řetězce se nekontrolují vůbec — každý s datem a důvodem (§28); soubor, který v gitu už není, kontrolu shodí.
const VYJIMKY_SOUBORY = {
  'v2/runar-tree-prod.js': '2026-10-11 (CODE-tree, port stromu do aplikace): generovaný z labu (build_tree_production.py) — skript '
    + 'labu doslova; jeho české popisky ovládání labu jdou v aplikaci jen do falešného DOM pískoviště, uživatel ani admin je nevidí '
    + '(lab smí česky, §31). Text pro lidi strom v aplikaci nekreslí; kdyby začal (na plátno), patří do UI_TEXT.',
};
const mrtveSoubory = (vGitu) => Object.keys(VYJIMKY_SOUBORY).filter((p) => vGitu.indexOf(p) < 0);

// OBSAH — co Rúnar říká a z čeho kostra a encyklopedie čerpají (od 2026-12-15). Owner: „encyklopedie je výhradně v EN a IS … vše musí
// být v EN a IS po tom, co je schválena EN. oba soubory jsou založené ve stejnou dobu, jen do IS se doplňuje potom, co je schváleno EN“
// (DECISIONS 2026-12-15 (3), CLAUDE.md §31) a k pravidlu v CLAUDE.md: „za chvilku to bude každé session u prdele. nebude to číst. jak to
// vynutíš?“ → hlídá stroj při commitu (pre-commit přes rychle_kontroly.py, smoke ㉹), ne věta v pravidlech.
// Ve složkách OBSAH: každý soubor EN má dvojici IS (stejné jméno s příponou .is.md) a naopak · stejný počet nadpisů „## “ · v žádném  // doc-links:ok 2026-12-15 záměrně: popis vzoru jmen, ne soubor
// není čeština (táž síta jako u UI, po řádcích). Noční přestavba (plán docs/eval/2026-12-15-kostra-runara, K5a) sem přidá složky obsahu,
// které převede z češtiny.
// NETVRDÍ: že česky psaný obsah nevznikne v labu (docs/eval je pracovní řeč, §31 — stroj nepozná, co z labu je obsah); že IS text je
// islandsky dobře (na to §2); že EN a IS říkají totéž; češtinu bez háčků a bez slova ze seznamu (jako u UI).
// 2026-12-16: + kostra/ — karty, rozcestník a pravidla pro texty jsou EN + IS (D 2026-12-15 (5); owner „en a IS budou všechny texty, ze kterých se čerpá!“)
// 2026-12-16: + karty a rozcestník kostry V4, mytologie a postupy psaní textů (owner H169: „všechno, z čeho se čerpá“, hned, ne až
// při příštím přepisu; karty V4 do té doby zůstávaly česky). Prefix s tečkou bere <x>.md i <x>.is.md, ne kostra-v4-historie.md  // doc-links:ok 2026-12-16 záměrně: popis vzoru jmen, ne soubor
// (rejstřík ownerových slov je doklad a zůstává česky).
const OBSAH = ['docs/runy/', 'kostra/', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/', 'docs/eval/2026-11-26-v4-sfery/kostra-v4.',
  'RUNAR_MYTOLOGIE.', 'RUNAR_SPREADY.', 'docs/postup-obraz.', 'docs/postup-zivotni-runa.'];
// Výjimky — klíč je EN soubor dvojice, s datem a důvodem (§28); výjimka, jejíž dvojice už vadu nemá, shodí kontrolu, ať se smaže.
const VYJIMKY_OBSAH = {
};
// Záznam pokusů runy (docs/runy/<runa>.zkouseno.md, od 2026-12-17, owner H182): historie toho, co se zkoušelo, ne zdroj textu — pisatel ho  // doc-links:ok 2026-12-17 vzor cesty (<runa> = jméno runy), ne soubor
// nedostává (scripts/utils/zdroje.js). IS dvojče proto nemá; čeština se v něm hlídá jako v obsahu (session ho čte a cituje do EN).
const ZAZNAM = /\.zkouseno\.md$/;
function obsahVady(soubory, cti, vyjimky) {
  const VYJ = vyjimky || VYJIMKY_OBSAH;  // parametr jen pro samotest — výjimka pro Tiwaz padla s převodem (2026-12-16)
  const vady = [], potkane = new Set();
  const md = soubory.filter((p) => OBSAH.some((d) => p.startsWith(d)) && p.endsWith('.md'));
  const nadpisy = (s) => s.split('\n').filter((r) => /^## /.test(r)).length;
  for (const p of md) {
    const jeIs = p.endsWith('.is.md');
    const par = jeIs ? p.replace(/\.is\.md$/, '.md') : p.replace(/\.md$/, '.is.md');
    const en = jeIs ? par : p;
    if (ZAZNAM.test(p)) {
      const rz = cti(p).split('\n');
      for (let i = 0; i < rz.length; i++) { const u = cesky(rz[i].replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, ']')); if (u) { vady.push(p + ':' + (i + 1) + '  čeština „' + u + '“'); break; } }
      continue;
    }
    if (md.indexOf(par) < 0) { vady.push(p + '  chybí dvojice ' + par + ' (soubor EN a IS vznikají naráz)'); continue; }
    const s = cti(p), spatne = [];
    const radky = s.split('\n');
    for (let i = 0; i < radky.length; i++) {
      // kód a cesty v `…` a cíle odkazů ](…) nejsou řeč — „docs/runy/isa.md“ by jinak padlo na slově „runy“ (při zavedení 2026-12-15)
      const u = cesky(radky[i].replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, ']'));
      if (u) { spatne.push(p + ':' + (i + 1) + '  čeština „' + u + '“'); break; }
    }
    if (!jeIs) {
      const a = nadpisy(s), b = nadpisy(cti(par));
      if (a !== b) spatne.push(p + '  nadpisů „## “ EN ' + a + ' ≠ IS ' + b + ' (' + par + ' je kostra EN se stejnými nadpisy)');
    }
    if (Object.prototype.hasOwnProperty.call(VYJ, en)) { if (spatne.length) potkane.add(en); continue; }
    vady.push(...spatne);
  }
  return { vady: vady, mrtve: Object.keys(VYJ).filter((p) => !potkane.has(p)) };
}
// Samotest obsahu (životní cyklus dvojice): chybí IS · chybí EN · čeština v IS · nadpisy nesedí · čistá dvojice projde · výjimka s vadou
// žije · výjimka bez vady je mrtvá.
function testObsahu() {
  const F = {
    'docs/runy/a.md': '# A\n## 1. Meaning\nIt stops.\n## 2. Images\nIce.', 'docs/runy/a.is.md': '# A\n## 1. Merking\nÞað stöðvast.\n## 2. Myndir\n',  // doc-links:ok 2026-12-15 záměrně: vymyšlené soubory samotestu obsahu
    'docs/runy/b.md': '# B\n## 1. Meaning\n', 'docs/runy/c.is.md': '# C\n## 1. Merking\n',  // doc-links:ok 2026-12-15 záměrně: vymyšlené soubory samotestu obsahu
    'docs/runy/d.md': '# D\n## 1. Meaning\n', 'docs/runy/d.is.md': '# D\n## 1. Merking\nRuna se zastaví a čeká, `docs/runy/x.md`.\n',  // doc-links:ok 2026-12-15 záměrně: vymyšlené soubory samotestu obsahu
    'docs/runy/f.md': '# F\nSee `docs/runy/f.is.md` and [isa](../runy/isa.md).\n', 'docs/runy/f.is.md': '# F\n',  // doc-links:ok 2026-12-15 záměrně: vymyšlené soubory samotestu obsahu
    'docs/runy/e.md': '# E\n## 1. Meaning\n## 2. Images\n', 'docs/runy/e.is.md': '# E\n## 1. Merking\n',  // doc-links:ok 2026-12-15 záměrně: vymyšlené soubory samotestu obsahu
    'docs/runy/g.zkouseno.md': '# G\n## Already thought and tried\n| 1 | it stops | ❌ |\n', 'docs/runy/h.zkouseno.md': '# H\n## Already thought and tried\n| 1 | runa se zastaví a čeká | ❌ |\n',  // doc-links:ok 2026-12-17 záměrně: vymyšlené soubory samotestu záznamu pokusů
  };
  const r = obsahVady(Object.keys(F), (p) => F[p]);
  const ma = (s) => r.vady.some((v) => v.indexOf(s) === 0);
  const zivaVyj = obsahVady(['docs/runy/v.md', 'docs/runy/v.is.md'], (p) => (p.endsWith('.is.md') ? '## a\n## b\n' : 'Runa je řez.\n## a\n'), { 'docs/runy/v.md': 'samotest' });  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
  const mrtvaVyj = obsahVady(['docs/runy/v.md', 'docs/runy/v.is.md'], () => '## a\n', { 'docs/runy/v.md': 'samotest' });  // doc-links:ok 2026-12-16 záměrně: vymyšlený soubor samotestu
  return [
    !ma('docs/runy/a.'), ma('docs/runy/b.md  chybí dvojice'), ma('docs/runy/c.is.md  chybí dvojice'),
    ma('docs/runy/d.is.md:3  čeština'), ma('docs/runy/e.md  nadpisů'), !ma('docs/runy/f.'),
    !ma('docs/runy/g.'), ma('docs/runy/h.zkouseno.md:3  čeština'),
    zivaVyj.vady.length === 0 && zivaVyj.mrtve.indexOf('docs/runy/v.md') < 0,
    mrtvaVyj.mrtve.indexOf('docs/runy/v.md') >= 0,
  ];
}

// Vrátí kousek textu kolem první češtiny, nebo '' když žádnou nenajde.
function cesky(t) {
  let i = t.search(CZ);
  if (i < 0) { const m = SLOVO.exec(t); if (m) i = m.index; }
  if (i < 0) {
    const slova = new Set(t.toLowerCase().split(/[^\p{L}]+/u));
    const k = KRATKA.filter((w) => slova.has(w));
    if (k.length >= 2) i = t.toLowerCase().search(new RegExp('(?<!\\p{L})' + k[0] + '(?!\\p{L})', 'u'));
  }
  // 4. síto: osamocená česká předložka jako spojka (n + ' z ' + m → „2 z 4“) — minula ji první tři síta, chytil smoke ㉵.
  if (i < 0 && /^\s+(z|s|k|u|ze)\s+$/i.test(t)) i = t.search(/\S/);
  return i < 0 ? '' : t.slice(Math.max(0, i - 30), i + 40).replace(/\s+/g, ' ').trim();
}
// Z řetězce s HTML jen to, co je vidět: text mezi značkami + atributy, které uživatel uvidí nebo uslyší. Řetězec v JS bývá kus
// HTML (začne nebo skončí uprostřed značky) — i ty kusy se ořežou. Bez toho hlásil „rd-obraz“ (jméno CSS třídy) jako češtinu.
function viditelne(s) {
  if (!/[<>]/.test(s)) return s;
  const out = [];
  const re = /\b(placeholder|title|aria-label|alt|value)\s*=\s*("([^"]*)"|'([^']*)')/gi;
  let m;
  while ((m = re.exec(s))) out.push(m[3] !== undefined ? m[3] : m[4]);
  out.push(s.replace(/<[^<>]*>/g, ' ').replace(/<[a-zA-Z/!][^<>]*$/, ' ').replace(/^[^<>]*>/, ' '));
  return out.join(' | ');
}
const najdi = (s) => cesky(viditelne(s));

// Řetězcové literály z JS/TS bez komentářů. Malý tokenizér: řetězce ' " `, komentáře // a /* */, regulární výrazy (heuristika:
// „/“ po operátoru, závorce, čárce nebo klíčovém slově = regex). Bez rozpoznání regexů otevřela uvozovka uvnitř (/[\u201d"]/)
// falešný řetězec, který spolkl české komentáře — při zavedení 40 falešných nálezů z 60.
// `vynech` = klíče, jejichž hodnota se nekontroluje (jen pro soubory ve VYJIMKY).
function retezce(src, vynech) {
  const out = [];
  const reVynech = (vynech && vynech.length) ? new RegExp('\\b(' + vynech.join('|') + ')\\s*:\\s*$') : null;
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i], nx = src[i + 1];
    if (ch === '/' && nx === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (ch === '/' && nx === '*') { const k = src.indexOf('*/', i + 2); if (k < 0) break; i = k + 2; continue; }
    if (ch === '/') {
      const pred = src.slice(Math.max(0, i - 12), i).replace(/\s+$/, '');
      if (!pred || PRED_REGEXEM.test(pred) || KLICOVA.test(pred)) {
        let j = i + 1, trida = false;
        while (j < n && src[j] !== '\n') {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === '[') trida = true;
          else if (src[j] === ']') trida = false;
          else if (src[j] === '/' && !trida) break;
          j++;
        }
        i = j + 1;
        while (i < n && /[a-z]/i.test(src[i])) i++;
        continue;
      }
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const q = ch;
      let j = i + 1, s = '';
      while (j < n && src[j] !== q) {
        if (src[j] === '\\') { s += src[j] + (src[j + 1] || ''); j += 2; continue; }
        s += src[j]; j++;
      }
      const radek = src.slice(0, i).split('\n').length;
      if (!(reVynech && reVynech.test(src.slice(Math.max(0, i - 16), i)))) out.push({ s: s, radek: radek });
      i = j + 1;
      continue;
    }
    i++;
  }
  return out;
}
// Viditelný text HTML po textových uzlech (bez <!-- -->, <script>, <style>) plus hodnoty atributů, které uživatel uvidí nebo uslyší.
function htmlText(src) {
  const bez = src.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ');
  const out = [];
  const atr = /\b(placeholder|title|aria-label|alt|value)\s*=\s*("([^"]*)"|'([^']*)')/gi;
  let m;
  while ((m = atr.exec(bez))) out.push(m[3] !== undefined ? m[3] : m[4]);
  bez.split(/<[^>]+>/).forEach((t) => { if (t.trim()) out.push(t); });
  return out;
}
function skriptyVHtml(src) {   // inline <script> v HTML stránkách — řetězce v nich jsou text pro uživatele (help, privacy, shrine)
  const out = [];
  const re = /<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(src))) out.push(m[1]);
  return out.join('\n');
}
// Výjimky, jejichž hodnota se při průchodu nepotkala — ty jsou mrtvé a musí pryč (jinak by tiše pustily češtinu, až se vrátí).
const mrtveVyjimky = (potkane) => Object.keys(VYJIMKY_HODNOTY).filter((v) => !potkane.has(v));

if (process.argv.includes('--test')) {
  // Životní cyklus (memory guard-test-the-lifecycle): čeština s háčky i bez nich chycena · v komentáři ne · v regexu s uvozovkou
  // ne · islandština a angličtina ne (ani „you've“ a „pro“) · HTML komentář ne · atribut a text tlačítka ano · jméno CSS třídy
  // ne, title ano · výjimky name:/note: ne · výjimka hodnoty: potkaná žije, nepotkaná je mrtvá.
  const pocet = (src, v) => retezce(src, v).filter((x) => najdi(x.s)).length;
  const t = [
    pocet("var a = 'Uloženo'; // čeština v komentáři\n/* také ř */ var b = 'Þú ert Gestur';") === 1,
    pocet("if (/[\\u201d\"]$/.test(t)) return t;\n// komentář s „uvozovkou\" a češtinou ř\nvar x = 'ok';") === 0,
    pocet("x = `Hver rúna — síðasta`;") === 0,
    pocet("{ name: 'Zdeněk', note: 'ověřit', root: 'slov. (ze Zdislav)' }", ['name', 'note']) === 1,
    pocet("var r = a / b; var s = 'čeština';") === 1,
    pocet("c = n + ' z ' + m; d = x + ' a ' + y;") === 1,
    pocet("x = '<div class=\"rd-obraz\" title=\"' + t + '\">';") === 0,
    pocet("x = '<span class=\"rd-tag\" title=\"obraz zvolen\">📌</span>';") === 1,
    htmlText('<p>Rúnar les í rúnirnar</p><!-- Uloženo --><input placeholder="Načíst"><button>Obnovit</button>').filter(cesky).length === 2,
    ['Hledat v textu', 'Podle skupiny', 'Obraz (Fehu)', '🔊 HLAS — ELEVENLABS', '💬 S poznámkou', 'text vratil, ale ulozit se nepodarilo'].every((x) => cesky(x)),
    ["You've got a pro plan on the way", 'Þú ert á réttri leið og hún er þín', 'Refresh', 'All runes (last 100)'].every((x) => !cesky(x)),
    mrtveVyjimky(new Set(Object.keys(VYJIMKY_HODNOTY))).length === 0 && mrtveVyjimky(new Set()).length === Object.keys(VYJIMKY_HODNOTY).length,
    mrtveSoubory(Object.keys(VYJIMKY_SOUBORY)).length === 0 && mrtveSoubory([]).length === Object.keys(VYJIMKY_SOUBORY).length,
    ...testObsahu(),
  ];
  const ok = t.every(Boolean);
  console.log(ok ? 'OK    samotest: čeština s háčky i bez chycena; komentář, regex, CSS třída, islandština, angličtina a výjimky ne'
                 : 'FAIL  samotest (' + t.map((x) => (x ? '✓' : '✗')).join('') + ')');
  process.exit(ok ? 0 : 1);
}

const git = cp.execSync('git -C "' + ROOT + '" ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean);
const nalezy = [];
const potkane = new Set();
const zkus = (s, kde) => {
  if (Object.prototype.hasOwnProperty.call(VYJIMKY_HODNOTY, s)) { potkane.add(s); return; }
  const u = najdi(s);
  if (u) nalezy.push(kde + ' „' + u + '“');
};
// 1) UI_TEXT
{
  const S = { console: { log() {}, warn() {}, error() {} } }; S.window = S; S.globalThis = S;
  S.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
  S.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  vm.createContext(S);
  for (const f of ['runar-config.js', 'runar-translations.js']) vm.runInContext(fs.readFileSync(ROOT + 'v2/' + f, 'utf8') + '\n;\n', S);
  const projdi = (o, cesta) => {
    if (typeof o === 'string') { zkus(o, 'UI_TEXT' + cesta); return; }
    if (o && typeof o === 'object') for (const k of Object.keys(o)) projdi(o[k], cesta + '.' + k);
  };
  projdi(vm.runInContext('UI_TEXT', S), '');
}
// 2) stránky v2/ (text + atributy + inline skripty); zároveň sběr JS, které načítají
const js = new Set(git.filter((p) => /^v2\/[^/]+\.js$/.test(p)));
// web/ (od 2026-10-12, CODE-web): veřejný web therunekeeper.com a návrhy k výběru — owner: „všechny návrhy a popisky v EN“
for (const p of git.filter((x) => /^(v2\/[^/]+|web\/.+)\.html$/.test(x))) {
  const src = fs.readFileSync(ROOT + p, 'utf8');
  htmlText(src).forEach((t) => zkus(t, p + ' (text)'));
  retezce(skriptyVHtml(src)).forEach((x) => zkus(x.s, p + ' (skript)'));
  const re = /<script\b[^>]*\bsrc="([^"]+)"/gi;
  let m;
  while ((m = re.exec(src))) { const q = 'v2/' + m[1].split('?')[0]; if (!/^https?:/.test(m[1]) && git.includes(q)) js.add(q); }
}
// 3) JS a edge funkce
for (const p of [...js, ...git.filter((x) => /^supabase\/functions\/.+\.ts$/.test(x))]) {
  if (Object.prototype.hasOwnProperty.call(VYJIMKY_SOUBORY, p)) continue;   // důvod u výjimky
  retezce(fs.readFileSync(ROOT + p, 'utf8'), VYJIMKY[p]).forEach((x) => zkus(x.s, p + ':' + x.radek));
}
// 4) šablony e-mailů
for (const p of git.filter((x) => /^supabase\/templates\/[^/]+\.html$/.test(x))) {
  htmlText(fs.readFileSync(ROOT + p, 'utf8')).forEach((t) => zkus(t, p));
}

// 5) obsah (definice a důvod u OBSAH výš)
const obsah = obsahVady(git, (p) => fs.readFileSync(ROOT + p, 'utf8'));
const mrtve = mrtveVyjimky(potkane).concat(mrtveSoubory(git).map((p) => 'soubor ' + p));
if (nalezy.length || mrtve.length || obsah.vady.length || obsah.mrtve.length) {
  if (nalezy.length) {
    console.log('FAIL  čeština v textu pro uživatele, admina nebo model (' + nalezy.length + '×) — veřejně i pro adminy jen IS a EN (CLAUDE.md §31):');
    nalezy.slice(0, 80).forEach((x) => console.log('        ' + x));
  }
  if (mrtve.length) console.log('FAIL  mrtvá výjimka (hodnota už v kódu není) — smaž ji z VYJIMKY_HODNOTY: ' + mrtve.join(', '));
  if (obsah.vady.length) {
    console.log('FAIL  obsah jen v EN a IS (' + obsah.vady.length + '×) — dvojice <x>.md + <x>.is.md se stejnými nadpisy, bez češtiny (CLAUDE.md §31):');
    obsah.vady.slice(0, 40).forEach((x) => console.log('        ' + x));
  }
  if (obsah.mrtve.length) console.log('FAIL  mrtvá výjimka obsahu (dvojice už vadu nemá) — smaž ji z VYJIMKY_OBSAH: ' + obsah.mrtve.join(', '));
  process.exit(1);
}
console.log('OK    jazyk komunikace: v UI_TEXT, stránkách v2/ a web/, jejich JS, edge funkcích ani e-mailech není čeština (jen IS a EN); obsah (' + OBSAH.join(', ') + ') má každý soubor v EN i IS se stejnými nadpisy a bez češtiny');
