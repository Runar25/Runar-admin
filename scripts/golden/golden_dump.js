// Golden-output harness for the prompt-unification refactor.
// Loads the reading builders in a Node vm sandbox with randomness pinned
// (Math.random = 0.5, in-memory localStorage) so builder output is deterministic.
// Dumps all 10 builder outputs (single + 4 spreads x IS/EN) to a JSON file.
// Run BEFORE the refactor (baseline) and AFTER (compare) — outputs must match.
//   node golden_dump.js <outfile>
const fs = require('fs');
const vm = require('vm');
const DIR = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';
const path = require('path');
// 2026-09-21: default mireny na committed baseline (v rootu vznikal druhy, zastaraly soubor).
const OUT = process.argv[2] || 'scripts/golden/golden_baseline.json';

// Only the files the builders need. 2026-09-24: + runar-translations.js — single čtení bere otázku runy
// z UI_TEXT.coll_rune (_runeQuestion); bez něj by golden tu část promptu vůbec neviděl (§19.3).
const files = ['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-utils.js', 'runar-character.js'];

const M = {};
Object.getOwnPropertyNames(Math).forEach((k) => { M[k] = Math[k]; });
M.random = () => 0.5;

// 2026-12-08: sváteční obrazy (IMG_SVATKY) letos už „padly“ — jinak by vzorky od 17. do 31. 12. vyšly jinak než po zbytek roku a smoke by zastavil
// push všem (ověřeno podstrčeným datem 18. a 24. 12.). Svátky samy hlídá verify_image_pin.js oddíl 8.
// 2026-12-31: datum je pevné. Obrazy se vybírají podle ročního období (_seasonBucket), takže vzorky uložené v prosinci by se 1. 3. rozešly
// v 19 ze 40 a smoke by zastavil push všem (ověřeno podstrčeným datem). GOLDEN_DATUM = jiné období, používá ho verify_prompt_skladani.js.
const TED = Date.parse(process.env.GOLDEN_DATUM || '2026-12-30T12:00:00Z');
class PevneDatum extends Date { constructor(...a) { if (a.length) super(...a); else super(TED); } static now() { return TED; } }
const ROK = String(new PevneDatum().getFullYear());
const bag = { seasonlast_svatek_jol: ROK, seasonlast_svatek_solstice: ROK };
const sandbox = {
  Math: M, JSON: JSON, Date: PevneDatum, console: console,
  setTimeout: () => 0, clearTimeout: () => {},
  localStorage: {
    getItem: (k) => (k in bag ? bag[k] : null),
    setItem: (k, v) => { bag[k] = String(v); },
    removeItem: (k) => { delete bag[k]; },
  },
  window: {}, self: {},
  document: {
    getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
    createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} }),
  },
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
// Uložit/vrátit stav sáčku obrazů (in-memory localStorage) — pro otisk varianty, která nesmí posunout ostatní.
sandbox._bagSave = () => JSON.stringify(bag);
sandbox._bagLoad = (x) => { Object.keys(bag).forEach((k) => { delete bag[k]; }); Object.assign(bag, JSON.parse(x)); };

let code = 'var lang="en"; var userGender="hk"; var corrections=[]; var currentUser=null; var userName="";\n';
// 2026-10-12 (CODE-tune): GOLDEN_CIZI_LANG=1 postaví všechno s globálním `lang` schválně OPAČNÝM, než jaký dostane builder parametrem.
// Otisky musí vyjít stejně — jinak prompt čte globál místo parametru (smoke ㊀ verify_jazyk_parametr.js; past rk/rn z 2026-08-15).
code += 'var CIZI_LANG = ' + JSON.stringify(!!process.env.GOLDEN_CIZI_LANG) + ';\n';
for (const f of files) code += '\n/* ===== ' + f + ' ===== */\n' + fs.readFileSync(DIR + f, 'utf8') + '\n;\n';

code += `
var _OUT = {};
function _R(n){ return RUNES.find(function(r){ return r.n===n; }); }
var u = { name:'Anna', area:'work and direction', seeking:'clarity', question:'What should I focus on?', d:15, m:6, y:1990 };
u.intention = (typeof INTENTIONS!=='undefined' && INTENTIONS.en) ? INTENTIONS.en[0] : '';
u.lifeRune = _R('Fehu');
// u2 = no question (noqBranch), no life rune, no intention — covers the other conditional paths
var u2 = { name:'Bjorn', area:'health', seeking:'strength', question:'' };
u2.intention = ''; u2.lifeRune = null;
var drawn = _R('Raidho');
// u3 = uživatel, jehož životní runa NENÍ mezi taženými -> čočka je ZAPNUTÁ.
// Bez něj žádný spread fixture čočku necvičí (u má Fehu, které je v poolu).
var u3 = { name:'Anna', area:'work and direction', seeking:'clarity', question:'What should I focus on?', d:15, m:6, y:1990 };
u3.intention = u.intention; u3.lifeRune = _R('Isa');
var pool = ['Fehu','Uruz','Thurisaz','Ansuz','Raidho','Kenaz','Gebo','Wunjo','Hagalaz'].map(_R);
function grab(key, fn){ try { _OUT[key] = fn(); } catch(e){ _OUT[key] = 'ERROR: ' + (e && e.message) + '\\n' + (e && e.stack); } }
var samplecorr = [{ from:'Arctic', to:'Norðurljós', lang:'both', context:'test' }];
// 2026-09-19: sezona v bloku obrazu se meni s mesicem — pin na 15. 9. 2026, jinak by
// golden otisk pukal na kazde hranici islandskeho mesice.
// 2026-09-20: pin _seasonLine odstranen spolu s radkem sezony (uz neni co pinovat).
['is','en'].forEach(function(L){
  lang = CIZI_LANG ? (L === 'is' ? 'en' : 'is') : L;
  grab('system_'+L,      function(){ return buildSysPrompt(null, L); });
  // CELY pool uhlu, ne jen ten, ktery vybere pripnuta Math.random (=index 3).
  // Bez tohoto klice projde zmena uhlu [0]/[1] jako "0 zmen" (§19.2 tiche zelene).
  grab('angles_'+L,      function(){ return (L==='is'?READING_ANGLES_IS:READING_ANGLES).join('\\n'); });
  grab('single_'+L,      function(){ return buildReadingPrompt(u, drawn, L, []); });
  var _bagPred = _bagSave();
  grab('single_noq_'+L,  function(){ return buildReadingPrompt(u2, drawn, L, []); });
  // 2026-09-24: varianta druhého enginu — věta za obrazem se liší (IMAGE_SEEING), v EN i esenční rámec (_essenceFrame).
  // Bez tohoto klíče by změna té varianty prošla jako „0 změn“. Staví se ze STEJNÉHO stavu sáčku obrazů jako
  // single_noq (liší se tedy jen enginem) a sáček se pak vrátí, aby se ostatní otisky nepohnuly.
  // 2026-10-09 obráceno (DECISIONS 2026-10-09 (13)): výchozí READ_ENGINE je 'sol' (všichni), druhá varianta = 'opus' (admin).
  // Engine se vrací na PŮVODNÍ hodnotu, ne natvrdo: do 2026-10-08 tu stálo „finally { READ_ENGINE = 'opus' }“ (bez zpětných apostrofů — kód tu žije v šablonovém řetězci), což by po
  // změně výchozí hodnoty tiše přepnulo všechny otisky za tímhle řádkem na Opus.
  var _bagPo = _bagSave(); _bagLoad(_bagPred);
  grab('single_opus_'+L, function(){ var _e = READ_ENGINE; READ_ENGINE = 'opus'; try { return buildReadingPrompt(u2, drawn, L, []); } finally { READ_ENGINE = _e; } });
  _bagLoad(_bagPo);
  grab('single_corr_'+L, function(){ return buildReadingPrompt(u, drawn, L, samplecorr); });
  grab('single_selflife_'+L, function(){ return buildReadingPrompt(u, u.lifeRune, L, []); });
  grab('norns_'+L,       function(){ return buildNornsPrompt(u, pool.slice(0,3), L, []); });
  // Varianta se ZAPNUTOU čočkou — životní runa mimo taženou sadu.
  grab('norns_lens_'+L,     function(){ return buildNornsPrompt(u3, pool.slice(0,3), L, []); });
  grab('kriz_lens_'+L,      function(){ return buildKrizPrompt(u3, pool.slice(0,5), L, []); });
  grab('horseshoe_lens_'+L, function(){ return buildHorseshoePrompt(u3, pool.slice(0,7), L, []); });
  grab('yggdrasil_lens_'+L, function(){ return buildYggdrasilPrompt(u3, pool, L, []); });
  grab('kriz_'+L,        function(){ return buildKrizPrompt(u, pool.slice(0,5), L, []); });
  grab('horseshoe_'+L,   function(){ return buildHorseshoePrompt(u, pool.slice(0,7), L, []); });
  grab('yggdrasil_'+L,   function(){ return buildYggdrasilPrompt(u, pool, L, []); });
  grab('liferune_'+L,      function(){ return buildLifeRunePrompt('Anna', u.lifeRune, 15, 6, 1990, L, []); });
  // 2026-10-11: liferune_prem_* pryč — byl bajt po bajtu shodný s liferune_* (builder parametr isPremium nepoužíval, zrušen).
  // 2026-09-18: Ask v otisku CHYBEL — zmena buildAskPrompt (odebrani _describeRule) prosla
  // golden diffem jako "0 zmen" a musela se overit rucni sondou (§19.2 tiche zelene).
  grab('ask_'+L,          function(){ return buildAskPrompt('SAMPLE READING', 'what does it mean for me', 'Raidho', L, [], null, null, null); });
  grab('ask_life_'+L,     function(){ return buildAskPrompt('SAMPLE READING', 'what does it mean for me', 'Raidho', L, [], u.lifeRune, null, null); });
  // 2026-10-04 krok 2 Asku: druhý Ask s předchozí výměnou (bez ní je ask_* beze změny — ověřeno 40/40 klíčů).
  grab('ask_earlier_'+L,  function(){ return buildAskPrompt('SAMPLE READING', 'and what does that ask of me', 'Raidho', L, [], null, null, null, '',
                                                             [{ q: 'what does it mean for me', a: 'SAMPLE ANSWER' }]); });
  grab('namelore_'+L,     function(){ return buildNameLorePrompt('Sigrún', _nameLookupGolden(), L, []); });
});
// Zaznam ze seznamu jmen bez nacitani runar-names.js (jen tvar, ktery _nameFacts cte).
function _nameLookupGolden(){ return { root: "ON sigr + rún", en: "victory + rune", is: "sigur + rún", myth_en: "", myth_is: "" }; }
`;

vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'golden.js' });
// 2026-09-21: absolutni OUT drive dostal prefix repa -> ENOENT; relativni zustava vuci repu.
fs.writeFileSync(path.isAbsolute(OUT) ? OUT : (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/' + OUT, JSON.stringify(sandbox._OUT, null, 2), 'utf8');

const keys = Object.keys(sandbox._OUT || {});
const errs = keys.filter((k) => String(sandbox._OUT[k]).startsWith('ERROR:'));
console.log('dumped ' + keys.length + ' builders -> ' + OUT + (errs.length ? ('  | ERRORS: ' + errs.join(', ')) : '  | all OK'));
if (errs.length) console.log(sandbox._OUT[errs[0]]);
