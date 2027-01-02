// zdroje.js — balíček zdrojů pro jeden druh práce: jediný vstup pro každého, kdo píše text (session, agent, Gemini, GPT).
//
// Proč (owner 2026-12-16, rejstřík H172, H175, H177–H179): „chci aby bylo jen jedno místo, které ukazuje na to, co je pravda … nechci, aby mi
// někdo psal … a čerpal z dokumentů, co pro to nejsou určené“ · „to, že to sám vezme, mi nevadí, ale to, že neví, odkud to brát, je problém“ ·
// „žádný agent neví, kam se má koukat, kde má hledat a kde má zapisovat“. Měření tří čerstvých agentů (lab docs/eval/2026-12-16-zdroje-podle-prace):
// všichni otevřeli laby, dva na nich postavili obsah (neschválené sféry Isy, popisy run místo hesel) — únik šel přes DÍRU (karta nebo heslo to
// nemá), ne přes hledání. Proto balíček: jen schválené řádky, návrhy jen jménem jako „není zdroj“, a u díry výslovná stopka.
//
// Odkud bere: tabulka „## Sources by kind of work“ v kostra/KOSTRA.md (jediné místo, kde je napsané, co je zdroj; tady se neopisuje).
// Co do balíčku jde:
//   karty (kostra/, kostra-v4/): oddíly bez „Gaps and open“, „Open and waiting“, „Waiting ideas“, „Sources“, „Not on this card“; řádek tabulky
//     s 🔶, nebo s ❓ bez ✅/🔒/➜ = návrh → jen jako „není zdroj“;
//   kostra/pravidla-textu.json: pravidla, která platí pro tenhle druh práce (applies_to);
//   heslo runy docs/runy/<runa>.md: oddíl s ✅ a odkazem na ownera (H…, D …, „owner 2026-…“) nebo „from the code“ = zdroj; ostatní
//     oddíly = návrh, jen jménem;
//   záznam pokusů docs/runy/<runa>.zkouseno.md (jediné místo; oddíl 13 hesla jen odkazuje): pisatel ho NEDOSTANE, jen  // doc-links:ok 2026-12-17 vzor cesty (<runa> = jméno runy), ne soubor
//     počet a kde leží. 2026-12-17 (owner H182 „udělej lepší řešení“): do té doby šel do balíčku celý (u Kenazu ~40 % balíčku) a model,
//     který čte odmítnutá znění, je opakuje. Hotový návrh hlídá --over (věta blízká odmítnutému řádku = FAIL) a session si přečte řádky
//     téže části dřív, než návrh uvidí owner (--over je vypíše). Díra (runa s heslem bez záznamu) se hlásí dál (H178);
//   runa bez hesla: text runy v Kolekci (UI_TEXT.en.coll_rune) jako DOČASNÝ zdroj (H179) — pisatel to v návrhu označí;
//   „collection“ (v2): text runy v Kolekci je zdroj.
// Hlavička návrhu nese otisk balíčku; --over ji porovná s balíčkem teď (změnil-li se zdroj, návrh se přepočítá).
//
//   node scripts/utils/zdroje.js --seznam                                    druhy práce z rozcestníku
//   node scripts/utils/zdroje.js <druh> <V4|v2> [--runa Isa,Jera] [--ucel "…"] [--cast "<část z karty>" --verze N --vztah "tunes v1"]
//                                                                            balíček (markdown) se štítkem na stdout; díra → exit 2
//   node scripts/utils/zdroje.js --nove "<věta>" --runa Isa                  je ta myšlenka nová? (heslo, „už zkoušeno“, Kolekce, banka obrazů)
//   node scripts/utils/zdroje.js --over <soubor návrhu>                       sedí hlavička návrhu s balíčkem teď?
//   node scripts/utils/zdroje.js --test                                       samotest
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/');
const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };

// ---------- tabulka zdrojů v rozcestníku ----------
function tabulka(kostra) {
  const i = kostra.indexOf('## Sources by kind of work');
  if (i < 0) return null;
  const j = kostra.indexOf('\n## ', i + 5);
  const blok = kostra.slice(i, j < 0 ? undefined : j);
  const radky = [];
  for (const r of blok.split('\n')) {
    if (!/^\|/.test(r)) continue;   // jen řádky tabulky — ukázka štítku v textu (`| # | label |…`) řádek tabulky není
    const b = r.split('|').map((x) => x.trim());
    if (b.length < 6 || /^-+$/.test(b[1]) || b[1] === 'kind') continue;
    radky.push({ druh: b[1], verze: b[2], zdroje: [...b[3].matchAll(/`([^`]+)`/g)].map((m) => m[1]), odlozeno: /postponed/i.test(b[3]), vyznam: b[4], text: b[3] });
  }
  return radky;
}

// 2027-01-01 (owner H378: „ja tam jaksi nevidim ze by to bylo vytvorene ze sfere“): hlášení „nemá schválené sféry“ mlčelo o tom, že návrh sfér leží
// v knihovně, a session pak napsala plán pěti run bez nich. Návrh není zdroj textu, ale kdo sféry hledá, má vědět, kde jsou.
const NAVRH_SFER = 'docs/eval/2026-11-26-v4-sfery/knihovna/sfery-vrstvy.json';
function navrhSfer(runa, cteni) {
  try { const s = JSON.parse(cteni(NAVRH_SFER)).runy[runa].sfery, k = Object.keys(s).length; return k ? ' (návrh, není zdroj: ' + k + '× v ' + NAVRH_SFER + ')' : ''; }
  catch (e) { return ''; }
}

// 2027-01-01: celý popis runy; do té doby dostal pisatel hesla jen odkaz „see the section of …“ a balíček přitom hlásil, že nic nechybí
const popis = (text, runa) => { const o = text.replace(/\r/g, '').split(/\n(?=## )/).find((x) => x.split('\n')[0].trim() === '## ' + runa); return o ? o.split('\n').slice(1).join('\n').replace(/\n-{3,}\s*$/, '').trim() : ''; };

// ---------- karta: jen platné ----------
const NEZDROJ_ODDIL = /^#{2,3} (Gaps and open|Open and waiting|Waiting ideas|Sources|Not on this card)/;
function karta(text) {
  const platne = [], navrhy = [];
  let vynech = false;
  for (const r of text.split('\n')) {
    if (/^#{2,3} /.test(r)) vynech = NEZDROJ_ODDIL.test(r);
    if (vynech) continue;
    if (/^\|/.test(r) && !/^\|\s*-/.test(r)) {
      const navrh = /🔶/.test(r) || (/❓/.test(r) && !/✅|🔒|➜/.test(r));
      if (navrh) { navrhy.push(r.split('|')[1].trim().replace(/\*\*/g, '')); continue; }
    }
    platne.push(r);
  }
  return { platne: platne.join('\n').replace(/\n{3,}/g, '\n\n').trim(), navrhy };
}

// tabulka, ze které nic nezbylo, i se svým nadpisem pisateli nic neříká
function bezPrazdnych(text) {
  return text.replace(/^\|[^\n]*\|\n\|(?:\s*-+\s*\|)+\s*(?=\n[^|]|\n*$)/gm, '').replace(/^#{2,3} [^\n]*\n\s*(?=#{2,3} |$(?![\s\S]))/gm, '').replace(/\n{3,}/g, '\n\n').trim();
}

// ---------- stavba, bez které se text nepíše ----------
// 2026-12-25 (Rúnar V4, owner V-42 „ano, platí, začni opravou té chyby“): balíček vyřadil neschválené řádky stavby čtení a přitom hlásil
// „nothing missing“ — pisatel by psal bez stavby. Které řádky jsou bez výjimky potřeba, říká karta sama (jedno místo, §18):
// „**Needed to write — <druh>:** řádek · řádek“. Karta V4 bez takové věty pro daný druh = díra také (fail-closed, žádná tichá zelená).
// 2027-01-01 (owner H382 „ano, prejdi na osekanou verzi“): řádek, který v kartě JE, ale owner ho neschválil, už nezastaví. Zarážka držela 5 ze 6 druhů
// textu i u hotového Kenazu a owner místo textů schvaloval znění pravidel (lab 2027-01-01-zkousky-definic §12). Kdyby jen zmizela, pisatel by psal bez
// stavby (vada z 2026-12-25) — proto řádek dostane označený jako pracovní a owner soudí text. Chybí-li řádek v kartě úplně, je to díra dál.
function stavba(druh, karty) {
  if (!karty.length) return { chybi: [], pracovni: [] };
  const uvod = '**Needed to write — ' + druh + ':**';
  const chybi = [], pracovni = [];
  let vet = 0;
  for (const k of karty) {
    const radek = k.text.split('\n').find((r) => r.startsWith(uvod));
    if (!radek) continue;
    vet++;
    const platne = new Set(karta(k.text).platne.split('\n').filter((r) => r.startsWith('|')).map((r) => r.split('|')[1].trim().replace(/\*\*/g, '')));
    for (const jm of radek.slice(uvod.length).split(' — ')[0].split('·').map((x) => x.trim()).filter(Boolean)) {
      if (platne.has(jm)) continue;
      const navrh = karta(k.text).navrhy.includes(jm) && k.text.split('\n').find((r) => r.startsWith('|') && bunka(r) === jm);
      if (navrh) pracovni.push({ jm, cesta: k.cesta, radek: navrh.trim() });
      else chybi.push('stavba textu: řádek „' + jm + '“ v ' + k.cesta + ' není');
    }
  }
  if (!vet) chybi.push('stavba textu: žádná karta neříká, bez kterých řádků se „' + druh + '“ nepíše (věta „' + uvod + ' …“ chybí v ' + karty.map((k) => k.cesta).join(', ') + ')');
  return { chybi, pracovni };
}

// ---------- heslo runy ----------
const ODKAZ_OWNERA = /\bH\d{1,3}\b|\bD 20\d\d-\d\d-\d\d|owner,? 20\d\d-\d\d-\d\d/;
function heslo(text) {
  const oddily = text.split(/\n(?=## )/);
  const zdroj = [], navrh = [], zkouseno = [], varovani = [];
  for (const o of oddily) {
    const nadpis = (o.match(/^## (.*)$/m) || [])[1];
    if (!nadpis) continue;
    if (/Already thought and tried/i.test(nadpis)) { zkouseno.push(o.trim()); continue; }
    const schvaleno = /✅/.test(nadpis) && ODKAZ_OWNERA.test(nadpis);
    if (/✅/.test(nadpis) && !schvaleno) varovani.push('„' + nadpis + '“ má ✅ bez odkazu na ownera (H…, D …, owner datum) — bere se jako návrh');
    if (schvaleno || /from the code/i.test(nadpis)) zdroj.push(o.split('\n').filter((r) => !(/^\|/.test(r) && /🔶/.test(r)) && !/🔶\s*$/.test(r)).join('\n').trim());   // 2026-12-29: 🔶 řádek tabulky není zdroj ani uvnitř schváleného oddílu; 2026-12-30 (lab §93): ani řádek textu končící 🔶 (stíny 3.2 a 3.3 pisatel dostával)
    else navrh.push(nadpis);
  }
  return { zdroj, navrh, zkouseno, varovani };
}

// ---------- schválené obrazy runy ----------
// 2026-12-29 (Rúnar V4): balíček jednoho čtení neměl žádný obraz (oddíl 7 nemá ✅ v nadpisu) a přitom hlásil „nothing missing“ — pisatel
// si obraz vymyslel. ✅ stojí u řádků, tak se berou řádky, jejichž stav ✅ začíná; ostatní nejsou zdroj.
function obrazy(hesloText) {
  const o = hesloText.split(/\n(?=## )/).find((x) => /^## 7\. Images/.test(x));
  if (!o) return [];
  return o.split('\n').filter((r) => /^\|\s*K\d+\s*\|/.test(r)).map((r) => r.split('|').map((x) => x.trim()))
    .filter((c) => (c[4] || '').startsWith('S') && (c[6] || '').startsWith('✅'))
    // 2026-12-30 (lab §93): obraz vypnutý v appce („v2: off“ — nahrazený jiným, druhý z téhož motivu, rozuzluje děj) pisatel nedostává;
    // předtím mu šly K28, K58, K63 a K67 vedle svých náhrad.
    .filter((c) => !(c[8] || '').startsWith('v2: off'))
    // 2026-12-29: sloupec „tension“ (poslední, c[10]) jde do balíčku jen schválený (✅) — návrh 🔶 není zdroj.
    .map((c) => '- ' + c[1] + ' · sphere ' + c[4] + ((c[10] || '').startsWith('✅') ? ' · tension ' + c[10].slice(1).trim() : '') + ' · ' + c[2]);
}

// ---------- rozklad pod obrazem ----------
// 2026-12-30 (Rúnar V4, owner: „z nejakeho duvodu preskakujes … vytvaris pravidla bez kontroly“): řádek „breakdown under the image“
// (✅ H288, „before any sentence is written“) platil od 29. 12., žádný rozklad neexistoval a balíček pisateli říkal „write without it“ —
// každá věta k obrazu tak vznikla bez zdroje. Teď se bez schváleného rozkladu nepíše.
// Tvar v hesle: oddíl „## 7.1 Breakdown under the image“, na obraz blok „### K61 · … ✅ (owner …)“; řádky **Says:**, **Shared by the
// stages:** a **Gives and costs:** dostane pisatel čtení (řádek „writer inputs“), celý blok ✦, Zrcadlo a Lucerna.
const PRO_CTENI = /^\*\*(Says|Shared by the stages|Gives and costs):\*\*/;
function rozklady(hesloText) {
  const o = hesloText.split(/\n(?=## )/).find((x) => /^## 7\.1 Breakdown under the image/.test(x));
  const out = {};
  for (const b of (o ? o.split(/\n(?=### )/).slice(1) : [])) {
    const nadpis = b.split('\n')[0];
    const id = (nadpis.match(/\bK\d+\b/) || [])[0];
    if (id && /✅/.test(nadpis) && ODKAZ_OWNERA.test(nadpis)) out[id] = b.trim();
  }
  return out;
}

// ---------- záznam pokusů runy ----------
// Jen samostatný soubor docs/runy/<runa>.zkouseno.md. Záloha „oddíl v hesle“ zrušena 2026-12-17, když Isa a Tiwaz přešly (V4 76dfbb6):  // doc-links:ok 2026-12-17 vzor cesty (<runa> = jméno runy), ne soubor
// druhé místo pro totéž by se rozešlo (§18).  // doc-links:ok 2026-12-17 vzor cesty (<runa> = jméno runy), ne soubor
function zaznam(runa, hesloText, io) {
  const kde = 'docs/runy/' + runa.toLowerCase() + '.zkouseno.md';
  const z = io.cti(kde);
  const radky = (z || '').split('\n').filter((r) => /^\|\s*\d+\s*\|/.test(r));
  return { kde, radky, nalezen: z != null };
}

// ---------- text runy v Kolekci (UI_TEXT.en.coll_rune) ----------
function kolekce(runa, prekladyText) {
  const vm = require('vm');
  const t = prekladyText != null ? prekladyText : cti('v2/runar-translations.js');
  if (t == null) return null;
  const c = { console: { log() {}, warn() {}, error() {} }, window: {}, document: undefined };
  try { vm.createContext(c); vm.runInContext(t + '\n;this.__U = UI_TEXT;', c); } catch (e) { return null; }
  const k = c.__U && c.__U.en && c.__U.en.coll_rune && c.__U.en.coll_rune[runa];
  return Array.isArray(k) ? k.join('\n\n') : (k || null);
}

// ---------- co pisatel k té práci nepotřebuje ----------
// 2026-12-30 (Rúnar V4, H325, H329): balíček jednoho čtení nesl 72 pravidel, 11 témat dvakrát a víckrát. Obsah pravidel se nemění —
// vynechává se jen opakování (totéž nese druhý řádek) a řádky jiné práce (psaní obrazu, tok appky, pravidla pro repo). Jména řádků musí
// v souboru existovat (verify_zdroje.js), jinak by výjimka po přejmenování potichu přestala platit.
const V4 = 'docs/eval/2026-11-26-v4-sfery/kostra-v4/';
const VYNECHAT = {
  'single V4': {
    soubory: {
      'kostra/runar.md': ['everyone has their own Rúnar', 'appearance', 'not a fortune teller', 'never all at once', 'no claim about the person',
        'never bends the meaning back', 'no instruction, no verdict', 'heavy runes', 'no time, no invented lives, no technology', 'self-harm',
        'content only in EN and IS'],
      [V4 + 'single.md']: ['inputs', 'choice of sphere', 'meaning of the rune, static', 'vocabulary cage',
        'input of each sentence', 'writer inputs'],
      [V4 + 'sfery-a-obrazy.md']: ['number of spheres', 'breakdown under the image', 'same beginning', 'subgroup of an image',
        'recognising oneself', 'length', 'models', 'one place for the rules of an image'],
    },
    // T06, T07 a T12 sem od 2027-01-02 jdou: karta runar.md už jejich znění neopisuje, jen na ně odkazuje (T-58)
    pravidla: ['T13'],
    zatim: [],
  },
};
const bunka = (r) => (r.split('|')[1] || '').trim().replace(/\*\*/g, '');
// pravidlo o těžkých runách jde jen k těžké runě; nejde-li seznam z configu přečíst, zůstane (radši navíc než chybět)
function tezke(runy, io) {
  const m = (io.cti('v2/runar-config.js') || '').match(/HEAVY_RUNES\s*=\s*\{\s*names:\s*\[([^\]]*)\]/);
  return !m || !runy.length || runy.some((r) => m[1].includes("'" + r + "'") || m[1].includes('"' + r + '"'));
}

// ---------- slova s významem runy ----------
// heslo „## 4.1 Meaning words ✅“: v každé sféře je smí mít jen jeden používaný obraz (H320, H322, H323, H328). Používaný = schválený obraz
// se schváleným napětím, které nečeká (první vlna, H208); obraz v záloze se nepočítá. Hlídá verify_zdroje.js. Hranice: jen celé tvary slov
// (i množné číslo), složeniny typu firelight nevidí.
function slovaVObrazech(hesloText) {
  const o = hesloText.split(/\n(?=## )/).find((x) => /^## 4\.1 Meaning words.*✅/.test(x));
  const m = o && o.match(/image words of [^()]*\(([^)]+)\)/);
  if (!m) return {};
  const re = new RegExp('\\b(' + m[1].split(',').map((x) => x.trim()).filter(Boolean).join('|') + ')(s|es)?\\b', 'i');
  const cekaji = new Set();
  let sfera = '';
  for (const r of hesloText.split('\n')) {
    const h = r.match(/^### (\d\.\d) /);
    if (h) sfera = h[1];
    const n = r.match(/^\| ([a-z]) \|/);
    if (n && sfera && /waits \(first wave\)/.test(r)) cekaji.add(sfera + n[1]);
  }
  const obr = hesloText.split(/\n(?=## )/).find((x) => /^## 7\. Images/.test(x)) || '';
  const podle = {};
  for (const r of obr.split('\n').filter((x) => /^\|\s*K\d+\s*\|/.test(x))) {
    const c = r.split('|').map((x) => x.trim());
    const nap = ((c[10] || '').match(/^✅\s*(\d\.\d[a-z])/) || [])[1];
    if (!(c[4] || '').startsWith('S') || !(c[6] || '').startsWith('✅') || !nap || cekaji.has(nap) || !re.test(c[2] || '')) continue;
    (podle[c[4].slice(0, 2)] = podle[c[4].slice(0, 2)] || []).push(c[1]);
  }
  return podle;
}

// ---------- pravidla pro texty ----------
// 2026-12-19 (Rúnar V4, owner: čtyři definice téže věci a nic, co by je spojilo): pravidla pro obraz jsou řádky T14+ v pravidla-textu.json
// (applies_to image) — pisatel obrazu je dostane z jednoho místa, ne ze čtyř souborů.
// 2026-12-24 (nález CODE-read): výčet znal jen single a image, takže T27 a T28 (lantern, mirror, thought) pisatel nedostal. Druh se teď
// jmenuje v applies_to stejně jako v rozcestníku; výjimka je jen „single reading“.
const DRUH_PRAVIDEL = { single: 'single reading' };
function pravidla(json, druh, vynech) {
  let j; try { j = JSON.parse(json); } catch (e) { return null; }
  const r = (j.rules || []).filter((x) => (x.applies_to || []).some((a) => a === 'all' || a === (DRUH_PRAVIDEL[druh] || druh)) && !(vynech || []).includes(x.id));
  return r.map((x) => '- **' + x.id + '** ' + x.rule + ' — ' + x.understanding + (x.allowed ? ' *Allowed:* ' + x.allowed : '')).join('\n');
}

// ---------- složení balíčku ----------
function balicek(druh, verze, runy, ucel, io, stitek) {
  stitek = stitek || {};
  io = io || { cti };
  const kostra = io.cti('kostra/KOSTRA.md');
  const tab = kostra && tabulka(kostra);
  if (!tab) return { kod: 2, text: 'STOP: v kostra/KOSTRA.md chybí tabulka „## Sources by kind of work“ — nelze určit zdroje.' };
  const radek = tab.find((x) => x.druh === druh && x.verze.toLowerCase() === String(verze).toLowerCase());
  if (!radek) return { kod: 2, text: 'STOP: druh „' + druh + ' ' + verze + '“ rozcestník nezná. Druhy: ' + tab.map((x) => x.druh + ' ' + x.verze).join(' · ') };
  if (radek.odlozeno) return { kod: 2, text: 'STOP: „' + druh + '“ je odložené (' + radek.text + ') — balíček není, text se nepíše.' };
  const casti = [], chybi = [], neZdroj = [], interim = [], jmenaCasti = [], zkousenoRadky = [], kartyV4 = [];
  const vyn = VYNECHAT[radek.druh + ' ' + radek.verze] || { soubory: {}, pravidla: [], zatim: [] };
  const vynPravidla = vyn.pravidla.concat(vyn.pravidla.length && !tezke(runy, io) ? ['T05'] : []);
  for (const z of radek.zdroje) {
    if (/^v2\/runar-character\.js$/.test(z)) {
      casti.push('## Production prompt (v2)\nBuild it with the production builders in `v2/runar-character.js` (the same functions the app calls); do not retell it in your own words.');
      continue;
    }
    if (z === 'RUNAR_POPISY_RUN.md') continue;   // původ jen pro psaní hesla — níž u runy
    const t = io.cti(z);
    if (t == null) { chybi.push(z + ' (soubor neexistuje)'); continue; }
    if (z.endsWith('.json')) { const p = pravidla(t, druh, vynPravidla); if (p == null) chybi.push(z + ' (nejde přečíst)'); else casti.push('## Rules for every text (' + z + ')\n' + p); continue; }
    if (/\/kostra-v4\/[^/]+\.md$/.test(z) && /^\*\*State:\*\* POSTPONED/m.test(t)) { chybi.push(z + ' (karta je POSTPONED)'); continue; }
    const k = (/^kostra\/|\/kostra-v4\//.test(z)) ? karta(t) : { platne: t.trim(), navrhy: [] };
    if (/\/kostra-v4\//.test(z)) { jmenaCasti.push(t); kartyV4.push({ cesta: z, text: t }); }
    const mimo = vyn.soubory[z] || [];
    const platne = k.platne.split('\n').filter((r) => !(r.startsWith('|') && mimo.includes(bunka(r)))).join('\n');
    casti.push('## ' + z + '\n' + bezPrazdnych(platne.replace(/^\*\*State:\*\*.*\r?\n?/m, '')));
    if (k.navrhy.length) neZdroj.push(z + ': ' + k.navrhy.join(' · '));
  }
  const st = stavba(druh, kartyV4);
  chybi.push(...st.chybi);
  if (st.pracovni.length) {
    casti.push('## Working definitions — not approved; write by them, the owner judges the text, not the definition (H382)\n' + st.pracovni.map((x) => x.radek).join('\n'));
    for (const x of st.pracovni) {   // týž řádek nesmí níž stát mezi „not a source“
      const i = neZdroj.findIndex((r) => r.startsWith(x.cesta + ': '));
      if (i < 0) continue;
      const zb = neZdroj[i].slice(x.cesta.length + 2).split(' · ').filter((j) => j !== x.jm);
      if (zb.length) neZdroj[i] = x.cesta + ': ' + zb.join(' · '); else neZdroj.splice(i, 1);
    }
  }
  for (const runa of runy) {
    const h = io.cti('docs/runy/' + runa.toLowerCase() + '.md');
    if (/^collection/.test(radek.vyznam) || !h) {
      const kol = (io.kolekce || kolekce)(runa);
      if (!kol) { chybi.push('význam runy ' + runa + ': heslo ani text v Kolekci'); continue; }
      if (/spheres/.test(radek.vyznam)) chybi.push('sféry runy ' + runa + ': runa nemá heslo, tedy ani schválené sféry' + navrhSfer(runa, io.cti));
      if (/^collection/.test(radek.vyznam)) casti.push('## ' + runa + ' — Collection text (source for today\'s app)\n' + kol);
      else { interim.push(runa); casti.push('## ' + runa + ' — INTERIM: Collection text (the rune has no entry yet, H179; say so in the draft)\n' + kol); }
      if (druh === 'rune entry') { const o = io.cti('RUNAR_POPISY_RUN.md'); if (o) casti.push('## ' + runa + ' — origin (RUNAR_POPISY_RUN.md, only for writing the entry; never quoted as approved)\n' + popis(o, runa)); if (!o || !popis(o, runa)) chybi.push('popis runy ' + runa + ' v RUNAR_POPISY_RUN.md'); }
      continue;
    }
    const e = heslo(h);
    jmenaCasti.push(h);
    if (!e.zdroj.length) chybi.push('heslo ' + runa + ': žádný schválený oddíl');
    // sféry (KOSTRA „entry + spheres“): Zrcadlo, obraz i čtení se píšou ke sféře — bez schválených sfér je to díra, ne volnost (měření 2026-12-16 B: neschválené sféry Isy z labu)
    if (/spheres/.test(radek.vyznam) && !e.zdroj.some((o) => /^## .*spheres?/im.test(o))) chybi.push('sféry runy ' + runa + ': heslo nemá schválený oddíl se sférami' + navrhSfer(runa, io.cti));
    casti.push('## ' + runa + ' — rune entry, approved sections\n' + e.zdroj.join('\n\n'));
    const roz = rozklady(h);
    const bezRozkladu = (co) => 'rozklad pod obrazem runy ' + runa + ' (heslo oddíl 7.1, ✅ H288 „before any sentence is written“): ' + co;
    if (druh === 'single' && verze === 'V4') {
      const vsechny = obrazy(h);
      const ob = vsechny.filter((x) => roz[(x.match(/^- (K\d+)/) || [])[1]]);
      if (ob.length) {
        casti.push('## ' + runa + ' — approved images (entry section 7)\n' + ob.join('\n'));
        casti.push('## ' + runa + ' — under the image (not part of the reading)\n' + ob.map((x) => { const id = x.match(/^- (K\d+)/)[1];
          return '### ' + id + '\n' + roz[id].split('\n').filter((r) => PRO_CTENI.test(r)).join('\n'); }).join('\n'));
      } else chybi.push(vsechny.length ? bezRozkladu('žádný zapnutý schválený obraz ho nemá schválený') : 'obraz runy ' + runa + ': heslo nemá v oddílu 7 žádný obraz se stavem ✅');
    }
    if (verze === 'V4' && ['thought', 'mirror', 'lantern'].includes(druh)) {
      const bloky = Object.values(roz);
      if (bloky.length) casti.push('## ' + runa + ' — under the image (not part of any text)\n' + bloky.join('\n\n'));
      else chybi.push(bezRozkladu('žádný schválený'));
    }
    const zz = zaznam(runa, h, io);
    zz.radky.forEach((r) => zkousenoRadky.push(r));
    if (zz.nalezen) casti.push('## ' + runa + ' — already thought and tried: not for the writer\n' + zz.radky.length + ' tries (' + zz.radky.filter((r) => /❌/.test(r)).length +
      ' rejected by the owner) are kept in `' + zz.kde + '`. Do not open it; write only from the sources above. The finished draft is checked against it\n' +
      '(`node scripts/utils/zdroje.js --check <draft>`): a sentence close to a rejected one stops the draft, and the session reads the tries of the same part\n' +
      'before the owner sees anything (H182).');
    else chybi.push('heslo ' + runa + ': záznam pokusů docs/runy/' + runa.toLowerCase() + '.zkouseno.md (H178)');
    if (druh === 'single' && verze === 'V4' && obrazy(h).length) e.navrh = e.navrh.filter((x) => !/^7\. Images/.test(x));
    if (Object.keys(roz).length) e.navrh = e.navrh.filter((x) => !/^7\.1 /.test(x));   // 2026-12-29: schválené obrazy výš jsou, „není zdroj“ by jim odporovalo
    if (e.navrh.length) neZdroj.push('docs/runy/' + runa.toLowerCase() + '.md: ' + e.navrh.join(' · '));
    e.varovani.forEach((v) => neZdroj.push(runa + ': ' + v));
  }
  if (vyn.zatim.length) casti.push('## Not given yet (write without it, do not invent it)\n' + vyn.zatim.map((x) => '- ' + x).join('\n'));
  const telo = casti.join('\n\n') + '\n\n## Not a source (proposals — never use them as truth)\n' + (neZdroj.map((x) => '- ' + x).join('\n') || '- none') +
    '\n\n## MISSING APPROVED SOURCE\n' + (chybi.map((x) => '- ' + x).join('\n') || '- nothing missing');
  const otisk = crypto.createHash('sha1').update(telo, 'utf8').digest('hex').slice(0, 10);
  // Štítek (owner 2026-12-16, H175: „nemá to štítek“; H180: jméno návrhu musí říct, k čemu patří — „Isa jako jedna myšlenka“ nikdo nezařadí).
  // Skládá se z pevných polí, nic se nevymýšlí: druh práce (z tabulky) · runa · část (slovo z karty nebo hesla) · verze (počítá se z oddílu
  // „Already thought and tried“: řádky s týmž druhem a částí + 1) a vztah k ní · v2/V4 · stav · otisk balíčku. Tvar popisuje kostra/KOSTRA.md.
  const cast = stitek.cast || '', castMale = cast.toLowerCase();
  const pojmenovana = !cast || jmenaCasti.some((x) => x.toLowerCase().includes(castMale));
  const drive = cast ? zkousenoRadky.filter((r) => r.toLowerCase().includes(druh.toLowerCase()) && r.toLowerCase().includes(castMale)).length : 0;
  const cislo = stitek.verze || (drive + 1);
  const label = 'Label: ' + druh + ' · ' + (runy.join(', ') || '—') + ' · ' + (cast || '<fill in: part, named as in the card or entry>') + ' · v' + cislo +
    ' (' + (stitek.vztah || (drive ? 'new after ' + drive + ' tried — say what it tunes or replaces' : 'new')) + ') · ' + verze + ' · ' + (chybi.length ? 'BLOCKED' : 'proposal') + ' · package ' + otisk;
  // 2026-12-19 (Rúnar V4, owner: „nástroj to dokonce hlásil … a já to přešel!!! jak je to možné?“): MISSING stál jen na konci výpisu, za ~290 řádky;
  // session četla výpis přes head a grep a konec neviděla, návrh obrazů Isy napsala bez schválených sfér. Teď stojí na prvním řádku a štítek
  // nese BLOCKED místo proposal, takže ho nese i každý zápis návrhu (kontrola verify_zdroje.js ho pak nepustí do commitu).
  const stop = chybi.length ? '⛔ MISSING APPROVED SOURCE — DO NOT WRITE THIS TEXT. Missing: ' + chybi.join(' · ') + '\n' : '';
  // 2027-01-01 (H370): schválená definice ještě není vyzkoušená. Nezastaví (i zkouška se píše z balíčku), ale pisatel i owner to vidí v hlavičce.
  const zk = verze === 'V4' ? (require('./zkousky_v4.js').prehled().stavy[druh] || null) : null;
  const zkouseno = zk && zk.kod !== 'works' ? '⚠ DEFINITION NOT PROVEN: ' + zk.text.replace(/^\S+ /, '') + ' — write only a trial of a few texts, never a library.\n' : '';
  const hlava = stop + '<!-- balicek: kind=' + druh + ' version=' + verze + ' runes=' + runy.join(',') + ' fingerprint=' + otisk + ' -->\n' + label + '\n' +
    'Purpose: ' + (ucel || '<fill in: what is tested — a change, a spread, a new text>') + ' · Runes: ' +
    (runy.map((r) => r + (interim.includes(r) ? ' (INTERIM: Collection text)' : ' (entry)')).join(', ') || '—') + '\n' + zkouseno +
    (pojmenovana ? '' : '⚠ The part „' + cast + '“ is not named in the card or the entry — use their word for it, or add the part to the card first (H180).\n') + '\n' +
    '**Use only what is below.** Labs, Czech origins, talks with Gemini and memory are not sources. If the package lists MISSING APPROVED SOURCE,\n' +
    'do not write the text: report what is missing. Copy the three lines above to the top of your draft; in the owner\'s message the Label line\n' +
    'stands above every sample. When the owner decides, the state becomes approved Hnnn or rejected Hnnn and the label goes into the rune\'s\n' +
    'record of tries (docs/runy/<rune>.zkouseno.md). This draft is the English one (the owner judges proposals in English); the Icelandic is written afterwards, in Icelandic from the start, never translated.\n\n';
  return { kod: chybi.length ? 2 : 0, text: hlava + telo, otisk, chybi, interim };
}

// ---------- je to nové? ----------
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const gramy = (s) => { s = norm(s).replace(/ /g, ''); const g = new Set(); for (let i = 0; i + 4 <= s.length; i++) g.add(s.slice(i, i + 4)); return g; };
function shoda(a, b) { const A = gramy(a), B = gramy(b); if (!A.size) return 0; let n = 0; for (const x of A) if (B.has(x)) n++; return n / A.size; }
function nove(veta, runa, io) {
  io = io || { cti };
  const kandidati = [];
  const h = io.cti('docs/runy/' + runa.toLowerCase() + '.md');
  if (h) h.split('\n').filter((r) => r.trim().length > 20).forEach((r) => kandidati.push({ kde: 'docs/runy/' + runa.toLowerCase() + '.md', text: r }));
  const zp = io.cti('docs/runy/' + runa.toLowerCase() + '.zkouseno.md');
  if (zp) zp.split('\n').filter((r) => r.trim().length > 20).forEach((r) => kandidati.push({ kde: 'docs/runy/' + runa.toLowerCase() + '.zkouseno.md', text: r }));
  const kol = (io.kolekce || kolekce)(runa); if (kol) kol.split('\n').filter(Boolean).forEach((r) => kandidati.push({ kde: 'Collection text ' + runa, text: r }));
  for (const [p, pole] of [['docs/eval/2026-11-26-v4-sfery/knihovna/obrazy.json', 'en'], ['docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json', 'obraz']]) {
    const t = io.cti(p); if (!t) continue;
    try { for (const o of JSON.parse(t).obrazy || []) if (o.runa && o.runa.toLowerCase() === runa.toLowerCase() && o[pole]) kandidati.push({ kde: p + ' (' + (o.id || o.datum || '') + ')', text: o[pole] }); } catch (e) {}
  }
  return kandidati.map((k) => Object.assign(k, { skore: Math.min(shoda(veta, k.text), shoda(k.text, veta) * 3) })).sort((a, b) => b.skore - a.skore).slice(0, 5);
}

// ---------- ověření návrhu ----------
function over(navrh, io) {
  io = io || { cti };   // z příkazové řádky bez io (2026-12-17: padalo na io.cti, samotest volal vždy s io)
  const m = navrh.match(/<!-- balicek: kind=(.+?) version=(\S+) runes=(\S*) fingerprint=(\w+) -->/);
  if (!m) return ['návrh nemá hlavičku balíčku (<!-- balicek: … -->) — vygeneruj ji: node scripts/utils/zdroje.js <druh> <verze> --runa …'];
  const v = [];
  const b = balicek(m[1], m[2], m[3] ? m[3].split(',') : [], null, io);
  // 2026-12-19 (Rúnar V4): návrh, jehož balíček hlásí chybějící schválený zdroj, nesmí vzniknout — dřív se kontroloval jen otisk a účel.
  if (b.chybi.length) v.push('balíček hlásí MISSING APPROVED SOURCE (' + b.chybi.join(' · ') + ') — návrh nesmí vzniknout; napřed ať owner schválí, co chybí');
  if (b.otisk && b.otisk !== m[4]) v.push('balíček se od napsání návrhu změnil (' + m[4] + ' → ' + b.otisk + ') — přegeneruj ho a návrh zkontroluj proti novému');
  if (/Purpose: <fill in:/.test(navrh)) v.push('v hlavičce chybí účel (Purpose: co se testuje)');
  if (/<fill in: part/.test(navrh)) v.push('ve štítku chybí část (--cast "<slovo z karty nebo hesla>")');
  if (!/^Label: /m.test(navrh)) v.push('návrh nemá řádek Label: (štítek z balíčku)');
  if (m[1] === 'single' && !/^Says: \S/m.test(navrh)) v.push('chybí řádek Says: — napřed co má čtení čtenáři říct a kde se v něm pozná, teprve potom věty (H277, H234)');
  for (const runa of (m[3] ? m[3].split(',') : [])) {
    const odm = zaznam(runa, io.cti('docs/runy/' + runa.toLowerCase() + '.md'), io).radky.filter((r) => /❌/.test(r));
    for (const veta of vetyNavrhu(navrh)) {
      const hit = odm.map((r) => ({ r, s: Math.min(shoda(veta, r), shoda(r, veta) * 3) })).sort((a, b) => b.s - a.s)[0];
      if (hit && hit.s >= 0.4) v.push('věta „' + veta.slice(0, 70) + '“ je blízko odmítnutého (' + hit.r.split('|')[1].trim() + ', shoda ' + hit.s.toFixed(2) + ') — přečti řádek, co owner řekl, a napiš jinak');
    }
  }
  return v;
}
// věty textu návrhu (bez hlavičky balíčku, štítku, nadpisů a poznámek)
function vetyNavrhu(navrh) {
  return navrh.split('\n').filter((r) => r.trim() && !/^(<!--|Label:|Purpose:|Says:|⚠|#|\*\*Use only)/.test(r.trim()))
    .join(' ').split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter((s) => s.length >= 25);
}
// řádky záznamu pokusů téže části (session je čte, než návrh uvidí owner)
function tataCast(navrh, io) {
  io = io || { cti };
  const m = navrh.match(/<!-- balicek: kind=(.+?) version=\S+ runes=(\S*) /), l = navrh.match(/^Label: ([^·]+)·[^·]+·([^·]+)·/m);
  if (!m || !l) return [];
  const cast = l[2].trim().toLowerCase();
  if (/<fill in/.test(cast)) return [];
  const out = [];
  // 2026-12-17 naostro na Kenazu: „obsahuje druh i část“ bralo „a single ember“ (druh single) a „S1–S3“ (část S3). Teď: část jako celé slovo
  // jen ve štítku řádku (před „ — “) a bez ohledu na druh — session má vidět všechno, co se u té části zkoušelo (obraz, čtení, ✦).
  const esc = cast.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('(^|[^\\p{L}\\p{N}])' + esc + '($|[^\\p{L}\\p{N}])', 'iu');
  for (const runa of (m[2] ? m[2].split(',') : [])) zaznam(runa, io.cti('docs/runy/' + runa.toLowerCase() + '.md'), io).radky
    .filter((r) => re.test(((r.split('|')[2] || '').split(' — ')[0]))).forEach((r) => out.push(r));
  return out;
}

// 2026-12-28 (V4, H275): balíček dává pisateli jen platné řádky; zákazy vedené jako 🔶 pisatel nevidí a návrh je porušil, aniž to kdo hlásil.
// Kontrola je proto vypíše tomu, kdo návrh ukazuje — z první karty V4 daného druhu (všechny; filtr na věty 1–4 jeden takový schoval).
function nepotvrzene(navrh, io) {
  io = io || { cti };
  const m = navrh.match(/<!-- balicek: kind=(.+?) version=(\S+) /);
  if (!m) return [];
  const radek = (tabulka(io.cti('kostra/KOSTRA.md') || '') || []).find((x) => x.druh === m[1] && x.verze === m[2]);
  const karta1 = radek && radek.zdroje.find((z) => z.includes('/kostra-v4/'));
  if (!karta1) return [];
  return (io.cti(karta1) || '').split(/\r?\n/).filter((r) => /^\|/.test(r) && /🔶/.test(r));
}

// ---------- samotest ----------
function test() {
  const ok = [];
  const chk = (jm, v) => ok.push([jm, !!v]);
  const KOSTRA = '# K\n## Sources by kind of work\n| kind | version | sources | rune meaning |\n|---|---|---|---|\n' +
    '| single | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` | entry |\n' +
    '| single | v2 | `kostra/runar.md` | collection |\n| rune of the day | V4 | postponed: no package | — |\n## On the table\n';
  const SOUB = {
    'kostra/KOSTRA.md': KOSTRA,
    'kostra/runar.md': '# Rúnar\n## How he speaks\n| what | def | w | s |\n|---|---|---|---|\n| third person | never I | 🔒 | D 2026-12-15 (1) |\n| idea | maybe | 🔶 | lab |\n## Open and waiting\n| ❓1 | secret open question | x |\n',
    'kostra/pravidla-textu.json': JSON.stringify({ rules: [{ id: 'T01', applies_to: ['all'], rule: 'No prediction.', understanding: 'u' }, { id: 'T99', applies_to: ['life rune'], rule: 'Only life rune.', understanding: 'u' }] }),
    'docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md': '# Card V4: single\n**State:** MOVING → [lab](x)\n**Needed to write — single:** s1\n## Valid in V4\n| s1 | scene | ✅ |\n| s3 | twist | 🔶 lab |\n### Waiting ideas\n| N1 | hidden idea | x | y |\n## Gaps and open\n| 9 | gap | x |\n',
    'docs/runy/isa.md': '# Isa\n## 1. Identity (from the code, not copied)\nrune 11\n## 2. Meaning without images ✅ (owner 2026-12-16, H174)\nM1 It stops, and stays as it was.\n| e | ROWPENDING | 🔶 lab |\n## 3. Words 🔶\nWORDPROPOSAL\n## 8. Defs ✅ (nobody)\nNOREF\n## 7. Images\n| K1 | Ice closes the well. | x | S1 | nature | ✅ H1 | o | u | l |\n| K2 | BADIMAGE melts. | x | S1 | nature | 🔶 | o | u | l |\n## 7.1 Breakdown under the image\n### K1 · ice ✅ (owner 2026-12-20, H200)\n**Says:** SAYSLINE\n**Gives and costs:** GCLINE\n| stage | STAGETABLE |\n## 13. Already thought and tried\nKept in the record.\n',
    'docs/runy/isa.zkouseno.md': '# Record\n## Already thought and tried\n| 1 | under the ice the water may still be there | known | x |\n',  // doc-links:ok 2026-12-17 záměrně: soubor samotestu (obsah vymyšlený)
  };
  const io = (zmena) => { const s = Object.assign({}, SOUB, zmena || {}); return { cti: (p) => (p in s ? s[p] : null), kolekce: (r) => (r === 'Jera' ? 'Jera is the turning of the year.' : null) }; };
  const b = balicek('single', 'V4', ['Isa'], 'test', io(), { cast: 'scene' });
  chk('1. schválené jde do balíčku (M1, identita z kódu, 🔒 řádek karty, pravidlo pro všechny)', /M1 It stops/.test(b.text) && /rune 11/.test(b.text) && /third person/.test(b.text) && /T01/.test(b.text));
  chk('2. návrh není zdroj: 🔶 oddíl hesla, 🔶 řádek karty, Waiting ideas, Gaps, Open and waiting — jen jménem nebo vůbec', !/WORDPROPOSAL/.test(b.text) && !/twist \|/.test(b.text) && !/hidden idea/.test(b.text) && !/secret open question/.test(b.text) && /Not a source[\s\S]*3\. Words/.test(b.text));
  chk('3. ✅ bez odkazu na ownera se nebere za schválené', !/NOREF/.test(b.text) && /bez odkazu na ownera/.test(b.text));
  chk('4. „už zkoušeno“ pisatel nedostane: jen počet a kde leží (H182)', !/under the ice/.test(b.text) && /1 tries \(0 rejected[\s\S]*not for the writer|not for the writer[\s\S]*1 tries/.test(b.text));
  chk('5. pravidlo jen pro jiný druh práce se nevezme', !/T99/.test(b.text));
  chk('6. kompletní balíček = exit 0', b.kod === 0);
  const j = balicek('single', 'V4', ['Jera'], null, io());
  chk('7. runa bez hesla → DOČASNĚ text z Kolekce, v hlavičce INTERIM; chybí „už zkoušeno“ se nehlásí jako díra hesla', /INTERIM: Collection text[\s\S]*turning of the year/.test(j.text) && j.interim.includes('Jera'));
  const g = balicek('single', 'V4', ['Gebo'], null, io());
  chk('8. runa bez hesla i bez textu v Kolekci → MISSING a exit 2', g.kod === 2 && /význam runy Gebo/.test(g.text));
  chk('9. odložený druh → STOP', /^STOP/.test(balicek('rune of the day', 'V4', [], null, io()).text));
  chk('10. neznámý druh → STOP se seznamem druhů', /STOP[\s\S]*single V4/.test(balicek('mirror', 'V4', [], null, io()).text));
  chk('11. v2 „collection“ bere text runy v Kolekci jako zdroj, ne interim', /Collection text \(source/.test(balicek('single', 'v2', ['Jera'], null, io()).text));
  const zmena = io({ 'docs/runy/isa.md': SOUB['docs/runy/isa.md'].replace('M1 It stops', 'M1 It halts') });
  chk('12. otisk: stejný vstup = stejný otisk, změna zdroje = jiný', balicek('single', 'V4', ['Isa'], 'x', io(), { cast: 'scene' }).otisk === b.otisk && balicek('single', 'V4', ['Isa'], 'x', zmena).otisk !== b.otisk);
  const navrh = b.text.split('\n').slice(0, 3).join('\n') + '\nSays: x\nText.';
  chk('13. --over: aktuální návrh projde, po změně zdroje spadne, bez hlavičky spadne, bez účelu spadne', over(navrh, io()).length === 0 && over(navrh, zmena).length === 1 &&
    over('Text.', io()).length === 1 && over(balicek('single', 'V4', ['Isa'], null, io(), { cast: 'scene' }).text.split('\n').slice(0, 3).join('\n'), io()).some((x) => /účel/.test(x)));
  const n = nove('Under the ice, water may still be flowing.', 'Isa', io());
  chk('14. --nove najde, že myšlenka už je (v záznamu pokusů)', n.length && n[0].skore > 0.4 && /isa\.zkouseno\.md/.test(n[0].kde));
  { const K2 = KOSTRA.replace('| entry |\n| single | v2', '| entry + spheres |\n| single | v2'); const s2 = balicek('single', 'V4', ['Isa'], null, io({ 'kostra/KOSTRA.md': K2 }));
    const s3 = balicek('single', 'V4', ['Isa'], null, io({ 'kostra/KOSTRA.md': K2, 'docs/runy/isa.md': SOUB['docs/runy/isa.md'] + '## 14. Spheres ✅ (owner 2026-12-20, H200)\nS1\n' }));
    chk('16. druh „entry + spheres“: heslo bez schválených sfér → MISSING, se sférami projde', s2.kod === 2 && /sféry runy Isa/.test(s2.text) && s3.kod === 0); }
  { const J = JSON.stringify({ rules: [['A1', 'all'], ['A2', 'single reading'], ['A3', 'lantern'], ['A4', 'image']].map(([id, a]) => ({ id, applies_to: [a], rule: 'r', understanding: 'u' })) });
    const ma = (d) => (pravidla(J, d).match(/A\d/g) || []).join(' ');
    chk('15b. pravidla podle druhu: společná + vlastní, cizí ne', ma('single') === 'A1 A2' && ma('lantern') === 'A1 A3' && ma('image') === 'A1 A4' && ma('mirror') === 'A1'); }
  { const O = '## 7. Images\n| K1 | Ice closes the well. | x | S1 | nature | ✅ H1 | o | u | l | ✅ 3.1a · both |\n| K3 | Snow. | x | S1 | nature | ✅ H1 | o | u | l | 🔶 3.2a · none |\n';
    const v = obrazy(O).join('\n'); chk('29. napětí u obrazu: schválené (✅) jde do balíčku, návrh (🔶) ne', /K1 · sphere S1 · tension 3\.1a · both · Ice/.test(v) && /K3 · sphere S1 · Snow/.test(v)); }
  { const O = '## 7. Images\n| K1 | Ice closes the well. | x | S1 | nature | ✅ H1 | o | v2: on | l | |\n| K2 | SWITCHEDOFF | x | S1 | nature | ✅ H1 | o | v2: off (H1) | l | |\n';
    const v = obrazy(O).join('\n'); chk('30. vypnutý obraz (v2: off) pisatel nedostane, zapnutý ano', /Ice closes the well/.test(v) && !/SWITCHEDOFF/.test(v)); }
  chk('31. řádek textu končící 🔶 ve schváleném oddílu hesla je návrh; zmínka 🔶 uvnitř řádku zůstává', (() => { const h = heslo('## 3. Spheres ✅ (owner, H1)\nKEPT about 3.2 🔶, more.\n**Shadow:** PENDINGSHADOW. 🔶\n').zdroj.join('\n'); return /KEPT/.test(h) && !/PENDINGSHADOW/.test(h); })());
  chk('15. --nove: cizí věta nemá vysokou shodu', (nove('A dog chases a red ball across the garden.', 'Isa', io())[0] || { skore: 0 }).skore < 0.4);
  { const s1 = balicek('single', 'V4', ['Isa'], 'x', io(), { cast: 'scene' });
    const s2 = balicek('single', 'V4', ['Isa'], 'x', io({ 'docs/runy/isa.zkouseno.md': SOUB['docs/runy/isa.zkouseno.md'] + '| 2 | single · Isa · scene · v1 | ❌ H9 | x |\n' }), { cast: 'scene' });
    const s3 = balicek('single', 'V4', ['Isa'], 'x', io(), { cast: 'stuha' });
    chk('17. štítek se skládá: druh · runa · část · verze z „už zkoušeno“ · V4; vymyšlená část dostane varování', /^Label: single · Isa · scene · v1 \(new\) · V4 · proposal · package \w{10}$/m.test(s1.text)
      && /Label: single · Isa · scene · v2 /.test(s2.text) && /not named in the card/.test(s3.text) && !/not named/.test(s1.text)); }
  { const Z = { 'docs/runy/isa.md': SOUB['docs/runy/isa.md'].replace(/## 13\. Already[\s\S]*$/, '## 13. Already thought and tried\nKept in the record.\n'),
      'docs/runy/isa.zkouseno.md': '# Record\n## Already thought and tried\n| 1 | single · Isa · scene · v1 — under the ice the water may still be there | ❌ H9 | x |\n| 2 | single · Isa · scene · v2 | 🔶 | x |\n' };
    const s = balicek('single', 'V4', ['Isa'], 'x', io(Z), { cast: 'scene' });
    chk('18. záznam v samostatném souboru: štítek počítá z něj (v3), text pokusů v balíčku není, díra se nehlásí', /Label: single · Isa · scene · v3 /.test(s.text) && !/under the ice/.test(s.text) && /isa\.zkouseno\.md/.test(s.text) && s.kod === 0);
    const bez = balicek('single', 'V4', ['Isa'], 'x', io({ 'docs/runy/isa.zkouseno.md': undefined }), { cast: 'scene' });
    const vHesle = balicek('single', 'V4', ['Isa'], 'x', io({ 'docs/runy/isa.zkouseno.md': undefined, 'docs/runy/isa.md': SOUB['docs/runy/isa.md'] + '| 5 | single · Isa · scene · v1 | ❌ H9 | x |\n' }), { cast: 'scene' });
    chk('19. bez souboru záznamu → MISSING (H178), i když má heslo řádky v oddílu 13 (záloha zrušena)', bez.kod === 2 && /záznam pokusů/.test(bez.text) && vHesle.kod === 2);
    const hl = s.text.split('\n').slice(0, 3).join('\n') + '\nSays: x';
    const spatny = over(hl + '\nUnder the ice the water may still be there, unseen.', io(Z)), dobry = over(hl + '\nA door that nobody opened stands where it always stood.', io(Z));
    chk('26. --over: jedno čtení bez řádku Says: (co má čtenáři říct) neprojde', over(s.text.split('\n').slice(0, 3).join('\n') + '\nA door that nobody opened stands where it always stood.', io(Z)).some((x) => /Says:/.test(x)));
    chk('21. over() bez io (cesta z příkazové řádky) nespadne', (() => { try { over('Text.'); return true; } catch (e) { return false; } })());
    chk('20. --over: věta blízká odmítnutému řádku → FAIL, nová věta projde; řádky téže části se vypíšou', spatny.some((x) => /odmítnutého/.test(x)) && dobry.length === 0 && tataCast(hl, io(Z)).length === 2); }
  { const KARTA = 'docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md';
    const s1 = balicek('single', 'V4', ['Isa'], 'x', io({ [KARTA]: SOUB[KARTA].replace(':** s1', ':** s1 · s3') }), { cast: 'scene' });
    const s2 = balicek('single', 'V4', ['Isa'], 'x', io({ [KARTA]: SOUB[KARTA].replace(':** s1', ':** s9') }), { cast: 'scene' });
    const s3 = balicek('single', 'V4', ['Isa'], 'x', io({ [KARTA]: SOUB[KARTA].replace('**Needed to write — single:** s1', '') }), { cast: 'scene' });
    chk('22. potřebný řádek je jen návrh → pisatel ho dostane jako pracovní, nezastaví a nestojí mezi „not a source“ (H382)', s1.kod === 0 && /## Working definitions[^\n]*\n\| s3 \| twist/.test(s1.text) &&
      !/## Not a source[\s\S]*single\.md: [^\n]*\bs3\b/.test(s1.text) && !/Working definitions/.test(b.text));
    chk('23. potřebný řádek v kartě vůbec není → MISSING a BLOCKED na prvním řádku', s2.kod === 2 && /^⛔ MISSING/.test(s2.text) && /„s9“/.test(s2.text) && /· BLOCKED ·/.test(s2.text));
    chk('34. popis runy jde do balíčku celý a jen té runy', popis('# X\n\n## Gebo\n\nGIFT one.\n\ntwo.\n\n---\n\n## Jera\nYEAR\n', 'Gebo') === 'GIFT one.\n\ntwo.' && popis('## Jera\nYEAR\n', 'Gebo') === '');
    chk('24. karta neříká, co je potřeba → MISSING, ne tichá zelená', s3.kod === 2 && /bez kterých řádků/.test(s3.text)); }
  { const bez = balicek('single', 'V4', ['Isa'], 'x', io({ 'docs/runy/isa.md': SOUB['docs/runy/isa.md'].replace('✅ H1', '🔶') }), { cast: 'scene' });
    chk('27. jedno čtení dostane jen obrazy se stavem ✅; bez nich MISSING', /Ice closes the well/.test(b.text) && !/BADIMAGE/.test(b.text) && bez.kod === 2 && /obraz runy Isa/.test(bez.text)); }
  { const H = SOUB['docs/runy/isa.md'];
    const navrhovany = balicek('single', 'V4', ['Isa'], 'x', io({ 'docs/runy/isa.md': H.replace('### K1 · ice ✅ (owner 2026-12-20, H200)', '### K1 · ice 🔶') }), { cast: 'scene' });
    const myslenka = balicek('thought', 'V4', ['Isa'], 'x', io({ 'kostra/KOSTRA.md': KOSTRA.replace('| rune of the day', '| thought | V4 | `kostra/runar.md` | entry |\n| rune of the day'),
      'docs/runy/isa.md': H.replace('## 7.1 Breakdown', '## 7.9 Other') }));
    chk('32. obraz bez schváleného rozkladu se nepíše: 🔶 rozklad = MISSING u čtení, žádný = MISSING u ✦', navrhovany.kod === 2 && /rozklad pod obrazem/.test(navrhovany.text) && /rozklad pod obrazem/.test(myslenka.text));
    chk('33. pisatel čtení dostane z rozkladu Says a Gives and costs, tabulku jevišť ne', /SAYSLINE/.test(b.text) && /GCLINE/.test(b.text) && !/STAGETABLE/.test(b.text)); }
  chk('28. 🔶 řádek tabulky uvnitř schváleného oddílu hesla pisatel nedostane', /M1 It stops/.test(b.text) && !/ROWPENDING/.test(b.text));
  for (const [jm, v] of ok) console.log((v ? 'OK    ' : 'FAIL  ') + jm);
  const spatne = ok.filter((x) => !x[1]).length;
  console.log(spatne ? 'FAIL  zdroje.js --test: ' + spatne + ' z ' + ok.length : 'OK    zdroje.js --test: ' + ok.length + ' stavů');
  process.exit(spatne ? 1 : 0);
}

// ---------- CLI ----------
if (require.main === module) {
  // 2026-12-16 (nález CODE-read, §19.2 tichá zelená): rozcestník psal --rune, nástroj četl jen --runa — „--rune Isa“ dal balíček bez runy
  // a „nothing missing“, exit 0. Přepínače mají anglické jméno (jako rozcestník) i české; neznámý přepínač = chyba, ne tiché pominutí.
  const PREP = { '--rune': '--runa', '--runes': '--runa', '--part': '--cast', '--purpose': '--ucel', '--relation': '--vztah', '--n': '--verze', '--new': '--nove', '--check': '--over', '--list': '--seznam' };
  const ZNAME = new Set(['--runa', '--cast', '--ucel', '--vztah', '--verze', '--nove', '--over', '--seznam', '--test']);
  const a = process.argv.slice(2).map((x) => PREP[x] || x);
  const nezname = a.filter((x) => /^--/.test(x) && !ZNAME.has(x));
  if (nezname.length) { console.log('CHYBA: neznámý přepínač ' + nezname.join(', ') + ' — známé: ' + [...ZNAME].join(' ') + ' (a anglicky ' + Object.keys(PREP).join(' ') + ')'); process.exit(1); }
  const opt = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  if (a[0] === '--test') test();
  else if (a[0] === '--seznam') { const t = tabulka(cti('kostra/KOSTRA.md') || '') || []; t.forEach((x) => console.log(x.druh + ' ' + x.verze + (x.odlozeno ? ' (odloženo)' : ''))); }
  else if (a[0] === '--nove') {
    const runa = opt('--runa'); if (!runa) { console.log('chybí --runa'); process.exit(1); }
    const r = nove(a[1], runa);
    console.log(r.filter((x) => x.skore >= 0.35).length ? 'NENÍ NOVÉ — podobné už je (přečti, co se s tím stalo):' : 'Nic podobného nenalezeno (hledáno: heslo, „už zkoušeno“, Kolekce, banka obrazů; ne laby).');
    r.forEach((x) => console.log('  ' + x.skore.toFixed(2) + '  ' + x.kde + '  ' + x.text.slice(0, 140)));
  } else if (a[0] === '--over') {
    const t = fs.readFileSync(a[1], 'utf8').replace(/\r/g, ''); const v = over(t);
    v.forEach((x) => console.log('FAIL  ' + a[1] + ': ' + x)); if (!v.length) console.log('OK    ' + a[1] + ': hlavička sedí s balíčkem, žádná věta neopakuje odmítnuté');
    const tc = tataCast(t);
    console.log(tc.length ? '\nZkoušeno u téže části (' + tc.length + ') — přečti, než návrh ukážeš ownerovi:\n' + tc.map((r) => '  ' + r.slice(0, 260)).join('\n') : '\nU téže části se dosud nic nezkoušelo (nebo štítek nemá část).');
    const np = nepotvrzene(t);
    if (np.length) console.log('\nNepotvrzené řádky karty (pisatel je nedostal) — porovnej s nimi návrh sám, než ho ownerovi ukážeš:\n' + np.map((r) => '  ' + r.slice(0, 260)).join('\n'));
    process.exit(v.length ? 1 : 0);
  } else if (a[0] && a[1]) {
    const druh = a[0], verze = a[1], runy = (opt('--runa') || '').split(',').filter(Boolean);
    const b = balicek(druh, verze, runy, opt('--ucel'), null, { cast: opt('--cast'), verze: opt('--verze'), vztah: opt('--vztah') });
    console.log(b.text); process.exit(b.kod);
  } else { console.log('použití: node scripts/utils/zdroje.js <druh> <V4|v2> [--runa X,Y] [--ucel "…"] · --seznam · --nove "<věta>" --runa X · --over <návrh.md> · --test'); process.exit(1); }
}
module.exports = { balicek, nove, over, tabulka, zaznam, tataCast, nepotvrzene, slovaVObrazech, VYNECHAT };
