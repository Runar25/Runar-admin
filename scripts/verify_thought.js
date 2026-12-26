// ㉱ MYŠLENKA ✦ NA KONEC ČTENÍ — kdo ji dostane, z jaké runy, a že se oddělí od textu čtení (a tím od hlasu).
//
// PROC (2026-09-30, KUKY „nasaď to“, „myšlenka je bez hlasu“): řádek ✦ je jen pro tarif s TIERS.*.reading_thought (Standard,
// Premium, admin) a jen pro single / Kříž / Norny. Model ho píše za JSON pole i dovnitř posledního textu — parser (zrcadlo serveru)
// ho přilepí k čtení, takže bez _splitThought by skončil v textu i v hlasu. Tady se protlačí produkční funkce (§19):
// _thoughtAllowed vyříznutá z runar-reading.js; zdroj myšlenky _thoughtRuny, _parseSegments + _splitThought z runar-character.js.
// (2026-11-02, F3a: zdrojová mapa _THOUGHT_SOURCE a skládání konce promptu _promptKonec se přestěhovaly do runar-character.js —
// týž kód skládá i server. TF níž = tatáž podmínka jako dřívější _thoughtFor.)
const fs = require('fs'), vm = require('vm'), path = require('path');
const D = path.join(__dirname, '..', 'v2') + path.sep;
const S = { console: { log() {}, warn() {}, error() {} } }; S.window = S; S.globalThis = S;
S.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
S.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-utils.js', 'runar-character.js'])
  vm.runInContext(fs.readFileSync(D + f, 'utf8') + '\n;\n', S);
const src = fs.readFileSync(D + 'runar-reading.js', 'utf8');
const vyrizni = (jm) => { const i = src.indexOf('\nfunction ' + jm + '('); if (i === -1) throw new Error(jm + ' v runar-reading.js není');
  const j = src.indexOf('\nfunction ', i + 1); return src.slice(i, j === -1 ? undefined : j); };
vm.runInContext('var currentUser = null, userTier = "", lang = "en";\n' + vyrizni('_thoughtAllowed'), S);
const TF = (kind, runes, L) => (S._thoughtAllowed() ? S._thoughtRuny(kind, runes, L) : '');
const R = vm.runInContext('RUNES', S), UI = vm.runInContext('UI_TEXT', S), MARK = vm.runInContext('THOUGHT_MARK', S);
// 2026-10-03: index odstavce bere kontrola z TÉŽE mapy jako produkce (THOUGHT_ODSTAVEC, runar-character.js) — §20.
const ODST = vm.runInContext('THOUGHT_ODSTAVEC', S);
const ADMIN = (vm.runInContext('typeof ADMIN_EMAILS !== "undefined" ? ADMIN_EMAILS : []', S) || [])[0];
const runa = (n) => R.find((r) => r.n === n);
const vady = [];
const ocek = (jm, podm, detail) => { if (!podm) vady.push(jm + (detail ? ' — ' + detail : '')); };
// 1) oddělení řádku ✦ (obě podoby, jak je model píše) + bez ✦ beze změny
const pripady = [
  ['za polem', '[{"rune":"Uruz","text":"The bull walks on. Uruz is strength."}]\n✦ What would you attempt?'],
  ['v posledním textu', '[{"rune":"Uruz","text":"The bull walks on. Uruz is strength.\\n✦ What would you attempt?"}]'],
  ['spread', '[{"rune":"Nauthiz","text":"A."},{"rune":"Tiwaz","text":"B."},{"rune":"Perth","text":"C."}]\n✦ What might remain unknown to you?'],
];
for (const [jm, raw] of pripady) {
  const seg = S._parseSegments(raw), sp = S._splitThought(seg.reading, seg.segs);
  ocek('split ' + jm + ': myšlenka', sp.thought && sp.thought.indexOf('✦') === -1 && /\?$/.test(sp.thought), JSON.stringify(sp.thought));
  ocek('split ' + jm + ': text bez ✦', sp.reading.indexOf('✦') === -1 && sp.segs.every((x) => x.text.indexOf('✦') === -1), sp.reading.slice(-40));
  ocek('split ' + jm + ': segmenty zůstaly', sp.segs.length === seg.segs.length);
}
const bez = S._splitThought('Plain reading.', [{ rune: 'Isa', text: 'Plain reading.' }]);
ocek('bez ✦ beze změny', bez.reading === 'Plain reading.' && bez.thought === '');
// 2) kdo ji dostane
const stav = (tier, email) => vm.runInContext('currentUser = ' + (email ? '{ email: ' + JSON.stringify(email) + ', id: "x" }' : 'null') + '; userTier = ' + JSON.stringify(tier) + ';', S);
for (const [tier, email, ma] of [['', null, false], ['free_trial', 'a@example.com', false], ['rune_seeker', 'a@example.com', true],   // 2026-10-29: i Rune Seeker (17245e7e)
                                   ['standard', 'a@example.com', true], ['premium', 'a@example.com', true], ['rune_seeker', ADMIN, true]]) {
  stav(tier, email);
  const t = TF('SINGLE', [runa('Uruz')], 'en');
  ocek('tarif ' + (tier || 'nepřihlášený') + (email === ADMIN ? ' (admin)' : ''), !!t === ma, t ? 'má' : 'nemá');
}
// 3) z jaké runy a u kterých druhů (tarif Premium)
stav('premium', 'a@example.com');
const pet = ['Blank', 'Tiwaz', 'Perth', 'Ingwaz', 'Sowilo'].map(runa), tri = ['Nauthiz', 'Tiwaz', 'Perth'].map(runa);
for (const L of ['en', 'is']) {
  vm.runInContext('lang = "' + L + '"', S);
  const zdroj = (n) => UI[L].coll_rune[n][ODST[n] || 0];
  const s1 = TF('SINGLE', [runa('Uruz')], L), k = TF('KRIZ', pet, L), n = TF('NORNS', tri, L);
  ocek(L + ' single: zdroj = tažená runa', s1.indexOf(MARK[L]) === 0 && s1.indexOf(zdroj('Uruz')) !== -1);
  // 2026-10-03: Uruz bere 3. odstavec — metafora z 1. („aurochs… asks no one whether it may pass“) v promptu být NESMÍ;
  // Ansuz dál 1. odstavec (owner „keep“). Hlídá, že mapa opravdu platí, ne jen že existuje.
  ocek(L + ' single: Uruz bez 1. odstavce', ODST.Uruz === 2 && s1.indexOf(UI[L].coll_rune.Uruz[0]) === -1);
  ocek(L + ' single: Ansuz 1. odstavec', TF('SINGLE', [runa('Ansuz')], L).indexOf(UI[L].coll_rune.Ansuz[0]) !== -1);
  // 2026-12-06 (owner „myšlenka … musí hodně vystupovat“, „v myšlence nemá být obraz“; DECISIONS 2026-12-06 (6)): výklady ✦ MAJÍ —
  // vlastní znění THOUGHT_LINE_VYKLAD (pointa celého čtení, bez obrazu a bez odstavce z Kolekce), zdrojová runa Kříž střed, Norny Skuld,
  // Podkova runa 7, Yggdrasil runa 4. Od 2026-12-03 do 2026-12-06 výklady ✦ neměly (DECISIONS 2026-12-03 (2)).
  const sedm = ['Fehu', 'Uruz', 'Thurisaz', 'Ansuz', 'Raidho', 'Kenaz', 'Gebo'].map(runa);
  const devet = ['Wunjo', 'Hagalaz', 'Nauthiz', 'Isa', 'Jera', 'Eihwaz', 'Perth', 'Algiz', 'Sowilo'].map(runa);
  const hs = TF('HORSESHOE', sedm, L), yg = TF('YGGDRASIL', devet, L);
  const VYKLAD = { en: 'the point of this whole reading', is: 'Hún er kjarninn í lestrinum' };
  const BEZ_OBRAZU = { en: 'no picture, no scene and no object from the reading', is: 'Engin mynd, ekkert atvik og enginn hlutur úr lestrinum' };   // owner „v myšlence nemá být obraz“
  const jmR = (r) => L === 'is' ? S.rnPrompt(r, L) : r.n;
  for (const [jm, t, runy, i] of [['Kříž', k, pet, 0], ['Norny', n, tri, 2], ['Podkova', hs, sedm, 6], ['Yggdrasil', yg, devet, 3]]) {
    const ostatni = runy.filter((r, j) => j !== i && jmR(r) !== jmR(runy[i]));
    ocek(L + ' ' + jm + ': myšlenka ✦ výkladu, zdroj pozice ' + (i + 1), t.indexOf(MARK[L]) === 0 && t.indexOf(jm === 'Kříž' && L === 'en' ? 'one step past what this reading said about' : VYKLAD[L]) !== -1   // 2026-12-07: Kompas EN končí sdělením, ✦ = otázka o krok dál
         && t.indexOf(BEZ_OBRAZU[L]) !== -1
         && t.indexOf(' ' + jmR(runy[i]) + ' ') !== -1 && !ostatni.some((r) => t.indexOf(' ' + jmR(r) + ' ') !== -1), t.slice(0, 80));
    ocek(L + ' ' + jm + ': bez odstavce z Kolekce', !runy.some((r) => t.indexOf(zdroj(r.n)) !== -1));
  }
  // _promptDraws pozná, že prompt myšlenku nesl
  ocek(L + ' _promptDraws.thought', (S._promptDraws('X\n' + s1, L) || {}).thought === 1);
}
// 4) zapojení v toku čtení (funkce výš jsou vyříznuté, tyhle řádky ne): prompt, oddělení, vykreslení MIMO výstup (hlas ho nečte)
// 2026-10-22: řádek obalený _kus (označený kus promptu pro rozbor, runar-character.js) — text promptu stejný
for (const [jm, kus] of [['single prompt', "prompt += _promptKonec('SINGLE', [drawn], lang, _thoughtAllowed());"],
                          ['spread prompt', "prompt += _promptKonec(o.kind, o.runes, lang, _thoughtAllowed());"],
                          ['single split + kresba', "_paintThought('out-short', _th.thought);"],
                          ['spread split + kresba', "_paintThought(o.outId, _thX.thought);"],
                          ['soused výstupu, ne uvnitř', "kotva.after(el);"]])
  ocek('runar-reading.js: ' + jm, src.indexOf(kus) !== -1);
// 5) DENÍK (2026-10-03, KUKY „11 udělej zlatý řádek ✦ i v deníku“): server ukládá celý výstup i s ✦, takže deník ho musí odtrhnout
//    sám. Produkční renderJournal se stubem DOM — text karty bez ✦, myšlenka ve vlastním .jcard-thought (single ze short_text,
//    spread z deep_text), staré čtení bez ✦ bez řádku.
{
  const el = {};
  S.document.getElementById = (id) => (el[id] || (el[id] = { id: id, style: {}, innerHTML: '', textContent: '' }));
  vm.runInContext(fs.readFileSync(D + 'runar-journal.js', 'utf8') + '\n;\n', S);
  vm.runInContext('currentUser = { id: "t", email: "a@example.com" }; userTier = "premium"; lang = "en";', S);
  S.renderJournal([
    { rune_name: 'Fehu', rune_glyph: '', lang: 'en', area: 'Love & Relationships', drawn_at: '2026-10-01T07:38:00Z', deep_text: '',
      short_text: 'Fehu shows how value changes hands. In what you give and receive, there may be enough.\n✦ Where does it begin to feel like enough?' },
    { rune_name: 'NORNS', rune_glyph: '', lang: 'is', area: 'spread', drawn_at: '2026-10-01T11:28:00Z', short_text: 'PERTH · EIHWAZ · EHWAZ',
      deep_text: 'Þokan lá á hlíðinni. Nú léttir þokunni. ✦ Hverju ert þú að svara í dag?' },
    { rune_name: 'Isa', rune_glyph: '', lang: 'en', area: '', drawn_at: '2026-09-19T11:04:00Z', deep_text: '', short_text: 'Isa is the stillness that holds.' },
  ]);
  // 2026-12-26: v seznamu je věta ✦ (bez ní první věta čtení), v otevřeném záznamu text bez ✦ a pod ním zlatý řádek
  const vety = [...((el['journal-list'] || {}).innerHTML || '').matchAll(/class="j-line[^"]*">([^<]*)</g)].map((m) => m[1]);
  const otev = [0, 1, 2].map((i) => { vm.runInContext('_jStav.ote = "c' + i + '"; renderJournal();', S); return el['journal-open'].innerHTML; });
  const ex = otev.map((h) => [...h.matchAll(/<p class="jcard-text">([^<]*)</g)].map((m) => m[1]).join(' '));
  // 2026-10-30: před myšlenkou pírko Huginna (myslenkaSvg), ne ✦ — řádek = kresba pírka + text
  const th = otev.map((h) => { const m = /class="jcard-thought">(<svg class="myslenka-pero"[\s\S]*?<\/svg>)?([^<]*)</.exec(h); return m ? (m[1] ? 'PÍRKO ' : '') + m[2] : ''; });
  ocek('deník: v seznamu věta ✦, u starého čtení první věta', vety.length === 3 && vety.some((x) => x.indexOf('feel like enough') !== -1) && vety.some((x) => x.indexOf('Hverju') === 0)
    && vety.indexOf('Isa is the stillness that holds.') !== -1 && vety.every((x) => x.indexOf('✦') === -1), JSON.stringify(vety));
  ocek('deník: tři záznamy, text bez ✦', ex.every((x) => x.length > 10 && x.indexOf('✦') === -1), JSON.stringify(ex));
  ocek('deník: zlatý řádek u single i spreadu, u starého čtení ne', th[0].indexOf('feel like enough') !== -1
    && th[1].indexOf('Hverju') !== -1 && !th[2] && th.slice(0, 2).every((x) => x.indexOf('PÍRKO ') === 0 && x.indexOf('✦') === -1), JSON.stringify(th));
}
if (vady.length) { vady.forEach((v) => console.log('FAIL  ' + v)); console.log('CELKEM ' + vady.length + ' vad v myšlence ✦'); process.exit(1); }
console.log('OK    myšlenka ✦: Rune Seeker/Standard/Premium/admin (návštěvník ne), single se zdrojovou runou a Kolekcí, výklady s vlastní ✦ bez obrazu a správnou zdrojovou runou (EN+IS), oddělená od textu a hlasu — i v deníku (zlatý řádek)');
