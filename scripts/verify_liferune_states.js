// §19 seed-and-assert: záložka ŽIVOTNÍ RUNA musí dávat smysl i nepřihlášenému.
//
// 2026-09-11. KUKY: „ta life rune ma byt pro vsechny v novem okne!" Životní runa je čistý
// výpočet z data narození (`calcLifeRune`) — žádný server, žádný účet — takže návštěvník
// smí zjistit, KTEROU nese; za přihlášením zůstává jen ČTENÍ.
//
// ⚠️ Co tu žilo nepovšimnuté a proč ta kontrola vznikla: návštěvníkovi se zobrazil formulář
// na datum narození s tlačítkem „REVEAL MY LIFE RUNE →", ale větev `!currentUser`
// v `updateTreeTab()` končila dřív, než se stihlo cokoli odhalit — po odeslání se vrátila
// tatáž brána. Slepá ulička na první obrazovce, kterou cizí člověk uvidí.
//
// Druhá křehká věc: nabídka „za 3 kredity" se návštěvníkovi SKRÝVÁ nastavením stylu na prvku.
// Styl na prvku zůstává, takže přihlášenému se musí VRÁTIT — jinak by po přihlášení zmizela
// natrvalo. Kontrola proto testuje obojí v jednom běhu.
//
//   node scripts/verify_liferune_states.js
const fs = require('fs');
const vm = require('vm');
const DIR = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';

// Minimální DOM: prvky se vyrábějí na požádání, takže se tu nemusí udržovat jejich seznam
// (ten by se rozešel s HTML při první úpravě).
const prvky = {};
const mk = (id) => ({
  id, style: {}, textContent: '', innerHTML: '', value: '',
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  setAttribute() {}, getAttribute: () => null,
  // DOM metody, na ktere sahá updateUIText() (skládá pilulky apod.). Doplneno 2026-09-12 kvuli testu
  // „okno se jmeny × prepnuti jazyka" — bez nich by test spadl v sandboxu, ne na chybe v appce.
  appendChild(c) { return c; }, removeChild(c) { return c; }, insertBefore(c) { return c; },
  replaceChildren() {}, append() {}, remove() {}, querySelector: () => null, querySelectorAll: () => [],
  children: [], childNodes: [], dataset: {}, addEventListener() {}, removeEventListener() {},
  closest: () => null, focus() {}, blur() {}, scrollIntoView() {},
  getBoundingClientRect: () => ({ top: 0, left: 0, width: 0, height: 0 }), getClientRects: () => [],
});
const doc = {
  // Hostitel přehrávače rituálu chybí schválně: updateUIText() do něj staví svíčku (SVG, měření písma, ResizeObserver — 2026-10-29)
  // a tahle kontrola testuje záložku životní runy, ne přehrávač; ten hlídá smoke ㊎ ve skutečném prohlížeči.
  getElementById: (id) => (id === 'ritual-voice' || id === 'guide-voice' ? null : (prvky[id] || (prvky[id] = mk(id)))),
  querySelector: () => null, querySelectorAll: () => [],
  addEventListener() {}, createElement: () => mk('x'), body: mk('body'),
  // updateUIText() nastavuje <html lang> — bez tohohle by test okna x jazyka spadl v sandboxu, ne v appce.
  documentElement: mk('html'),
};
// `.update(x)` se zaznamenava do `zapisy`: od 2026-09-12 klient rozbor jmena do DB NEPISE (uklada
// ho proxy), a jediny zpusob, jak to overit na vysledku, je videt, co klient poslal.
const zapisy = [];
const retez = new Proxy(function () {}, {
  get: (_c, p) => (p === 'then' || p === 'error' ? undefined
    : p === 'update' ? (x) => { zapisy.push(x); return retez; } : retez),
  apply: () => retez });
const S = {
  console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, document: doc,
  setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  navigator: {}, location: { href: '' }, supabase: { createClient: () => retez },
  addEventListener() {}, scrollTo() {}, fetch: () => Promise.resolve({ ok: false }),
};
S.window = S; S.self = S; S.globalThis = S;

// ⚠️ ŽÁDNÝ vlastní prolog s `var currentUser` a spol.: `runar-app.js` i `runar-tree.js`
// si tytéž názvy deklarují samy (`let` / `var`), a druhá deklarace téhož jména je
// SyntaxError — celý sandbox by spadl. Načítá se tedy jen to, co produkce načítá,
// ve stejném pořadí.
let code = '';
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-translations.js',
                 'runar-names.js', 'runar-names-registry.js', 'runar-character.js', 'runar-utils.js', 'runar-svgs.js', 'runar-znacka.js', 'runar-svicka.js', 'runar-tree.js',
                 'runar-app.js', 'runar-rune-popup.js']) {
  code += '\n/* ' + f + ' */\n' + fs.readFileSync(DIR + f, 'utf8') + '\n;\n';
}
// Živý strom a jméno stromu sem netáhneme — testuje se stav ZÁLOŽKY, ne kresba.
code += '\nfunction renderLivingTree(){}; function _renderTreeNameState(){}; function isAdmin(){return false;}\n';
// Funkce z runar-auth.js (kontrola ho nenacita), na ktere sahá updateUIText(). Zjisteno vypisem
// chybejicich jmen 2026-09-12, ne odhadem.
code += 'function updateAuthUI(){} function _updateInstallBtn(){} function updateQuestionGate(){}\n';
// Model se v kontrole nevola; misto nej pocitadlo. Deklarace az ZA produkcnim kodem,
// takze prebije puvodni `async function callProxy` (vsechno je jeden skript).
code += '\nvar _volaniModelu = 0; var _otevrenoJmena = 0;\n'
      + 'async function callProxy(){ _volaniModelu++; return { text: "TEXT OD MODELU", name_lore_for: norseName, name_lore_count: _nameLoreCount + 1, name_lore_saved: true }; }\n'
      + 'function openNamesEdit(){ _otevrenoJmena++; }\n';
vm.createContext(S);
try { vm.runInContext(code, S); }
catch (e) { console.log('FAIL  nepodařilo se načíst strom: ' + e.message); process.exit(1); }

let fail = 0;
const rekni = (ok, popis) => { if (ok) console.log('  ✓ ' + popis); else { fail++; console.log('  ✗ ' + popis); } };

function stav(prihlasen, maDob, tier, L) {
  Object.keys(prvky).forEach((k) => { prvky[k].style = {}; prvky[k].textContent = ''; prvky[k].innerHTML = ''; });
  vm.runInContext('currentUser=' + (prihlasen ? '{id:"u1",email:"a@b.cz"}' : 'null')
    + '; userTier=' + JSON.stringify(tier || 'rune_seeker')
    + '; readerUser=' + JSON.stringify(maDob ? { d: 14, m: 6, y: 1979 } : {})
    + '; lang=' + JSON.stringify(L) + ';', S);
  vm.runInContext('updateTreeTab()', S);
  const g = (id) => (prvky[id] || mk(id));
  return {
    noDob: g('tree-no-dob').style.display, noDobText: String(g('tree-no-dob-text').textContent),
    teaser: g('tree-rs-teaser').style.display, runa: (/tema-jmeno">([^<]*)</.exec(String(g('tree-tema-teaser').innerHTML)) || [])[1] || '',
    glyf: String(g('tree-tema-teaser').innerHTML), cta: g('tree-rs-cta-block').style.display,
    vyzva: String(g('tree-teaser-text').textContent), ttDisp: g('tree-teaser-text').style.display,
    vyzvaV: String(g('tree-visitor-txt').textContent),   // pozvánka návštěvníka v panelu .tier-notice (2026-11-01)
  };
}

for (const L of ['en', 'is']) {
  const T = vm.runInContext('UI_TEXT', S)[L];
  const TI = vm.runInContext('TIERS', S);

  // 1) návštěvník BEZ data narození — pozvánka zadat datum, ne „přihlas se"
  const a = stav(false, false, null, L);
  rekni(a.noDob === 'block', L + '  návštěvník bez data → vidí formulář na datum');
  rekni(a.noDobText === T.tree_visitor_dob, L + '  …a je v něm POZVÁNKA, ne výzva k přihlášení');
  rekni(a.teaser !== 'block', L + '  …a žádnou runu mu to neukazuje (nemá z čeho)');

  // 2) návštěvník S datem — dostane svou runu. Tohle je ten dřívější slepý konec.
  const b = stav(false, true, null, L);
  rekni(b.teaser === 'block', L + '  návštěvník s datem → DOSTANE svou runu (dřív slepá ulička)');
  rekni(b.runa.length > 2, L + '  …se jménem runy („' + b.runa + '")');
  rekni(b.glyf.indexOf('<svg') !== -1, L + '  …i s glyfem');
  // 2026-11-01 (náhled teaserů bod 5): pozvánka šablonou závoje v panelu #tree-visitor-cta, text Rune Seekera skrytý
  const rsJm = L === 'is' ? TI.rune_seeker.label_is_dat : TI.rune_seeker.label;
  rekni(b.vyzvaV === T.tree_visitor_read.split('{tier}').join(rsJm), L + '  …a pozvánkou, že ČTENÍ otevírá ' + rsJm + ' („' + b.vyzvaV + '“)');
  rekni(b.ttDisp === 'none', L + '  …a text pro Rune Seekera se mu neukazuje');
  rekni(b.cta === 'none', L + '  …bez nabídky za kredity (nemá účet ani zůstatek)');
  rekni(b.noDob === 'none', L + '  …a formulář na datum už nesvítí');

  // 3) přihlášený — nabídka za kredity se musí VRÁTIT (styl zůstává na prvku)
  const c = stav(true, true, 'rune_seeker', L);
  rekni(c.teaser === 'block', L + '  přihlášený Rune Seeker → teaser');
  rekni(c.cta === '', L + '  …a nabídka za kredity je zpátky viditelná');
  rekni(c.vyzva === T.tree_rs_teaser, L + '  …s vlastním textem, ne s tím pro návštěvníka');
  rekni(c.ttDisp === '', L + '  …a ten text je zase vidět (návštěvníkovi se skrývá stylem na prvku)');
}

// ── JMÉNO: musí dojít do čtení životní runy, a rozbor jména tam být NESMÍ ───
// 2026-09-11, dvě vady v řadě, obě našel owner na hotovém čtení:
//  1. `readerUser.name` plní jen `startReading()`. Kdo přišel rovnou na záložku životní runy,
//     měl ho prázdné → do promptu šel fallback „you" a čtení ho oslovovalo „ty" místo jménem.
//     §12 přitom říká, že jediný zdroj jména je `displayName()`.
//  2. Prémiový odstavec žádal „meaning in Old Norse or Norse mythology" pro KAŽDÉ jméno.
//     Spolu s (1) dostal model instrukci „napiš o jménu YOU" — sáhl po jediném severském
//     jménu v kontextu, po RÚNAROVI z hlavičky, a vyrobil odstavec o jméně, které uživatel
//     nemá. V DB žádný Rúnar není. U nesevrského jména (Kuky, Zdeněk) by si musel vymyslet
//     severský význam tak jako tak — prompt vynucoval to, co §23 zakazuje.
// Rozbor jména se má vrátit jako SAMOSTATNÁ volba, ne jako součást čtení (rozhodnutí ownera).
{
  const stavJm = (jmeno, L) => {
    vm.runInContext('userName=' + JSON.stringify(jmeno || '')
      + '; currentUser={id:"u1"}; readerUser={}; lang=' + JSON.stringify(L) + ';', S);
    return vm.runInContext('_lifeRuneName()', S);
  };
  rekni(stavJm('Kuky', 'en') === 'Kuky', 'jméno z profilu se pro životní runu použije');
  rekni(stavJm('', 'en') === 'you', 'bez jména padá na „you" (a ne na prázdno)');
  rekni(stavJm('', 'is') === 'þú', 'bez jména padá islandsky na „þú"');

  // DVE JMENA (2026-09-12): osloveni = volba mezi severskym jmenem a jmenem/prezdivkou.
  // KUKY: „jestli tam napise TRPASLIK a bude se chtit nechat runarem oslovovat jako trpaslik,
  // tak mu bude runar rikat trpaslik". Kontroluje se na `_lifeRuneName()` — tudy jde jmeno do cteni.
  const oslov = (profil, severske, volba) => {
    vm.runInContext('profileName=' + JSON.stringify(profil) + '; norseName=' + JSON.stringify(severske)
      + '; addressPref=' + JSON.stringify(volba) + '; _resolveUserName(); currentUser={id:"u1"};'
      + ' readerUser={}; lang="en";', S);
    return vm.runInContext('_lifeRuneName()', S);
  };
  rekni(oslov('Trpaslík', 'Sigrún', 'name') === 'Trpaslík', 'volba „jméno" → Rúnar říká Trpaslík');
  rekni(oslov('Trpaslík', 'Sigrún', 'norse') === 'Sigrún', 'volba „severské" → Rúnar říká Sigrún');
  rekni(oslov('', 'Sigrún', 'name') === 'Sigrún', 'jen severské jméno → osloví jím, i když volba říká „jméno"');
  rekni(oslov('Kuky', '', 'norse') === 'Kuky', 'jen přezdívka → osloví jí, i když volba říká „severské"');

  // OKNO SE JMENY × PREPNUTI JAZYKA (2026-09-12, nalezeno v prohlizeci): v rezimu uprav stalo dole
  // „Halda áfram án nafns" (pokracovat bez jmena) misto „Hætta við" (zrusit). updateUIText() mel
  // natvrdo text pro prvni prihlaseni a pri prepnuti jazyka prepsal to, co okno prave nastavilo (§14).
  // Protlaci se pravou cestou: otevrit upravu → prepnout jazyk → co stoji na tlacitkach a v polich.
  {
    vm.runInContext('profileName="Trpaslík"; norseName="Sigrún"; addressPref="norse"; currentUser={id:"u1"}; lang="en";', S);
    vm.runInContext('showNamePrompt(true)', S);
    const g = (id) => (prvky[id] || mk(id));
    g('name-norse-input').value = 'Sigrún (rozepsáno)';            // clovek neco pise…
    vm.runInContext('lang="is"; updateUIText();', S);               // …a prepne jazyk
    const TIS = vm.runInContext('UI_TEXT', S).is;
    rekni(String(g('name-prompt-skip').textContent) === TIS.cancel_btn,
          'úprava jmen + přepnutí jazyka → dole zůstane „' + TIS.cancel_btn + '", ne „' + TIS.name_modal_skip + '"');
    rekni(String(g('name-card-btn').textContent) === TIS.save_btn, '…a hlavní tlačítko zůstane „' + TIS.save_btn + '"');
    rekni(String(g('name-norse-lbl').textContent) === TIS.name_modal_norse_lbl, '…štítky se přeloží');
    rekni(g('name-norse-input').value === 'Sigrún (rozepsáno)', '…a rozepsaný text v poli NEZMIZÍ');
    vm.runInContext('showNamePrompt(false)', S);
    rekni(String(g('name-prompt-skip').textContent) === TIS.name_modal_skip, 'první přihlášení → dole „' + TIS.name_modal_skip + '"');
  }

  const R25 = vm.runInContext('RUNES', S);
  const gebo = R25.find((r) => r.n === 'Gebo');
  for (const L of ['en', 'is']) {
    for (const prem of [true, false]) {
      const p = vm.runInContext('buildLifeRunePrompt', S)('Zdenek', gebo, 24, 12, 1979, L, prem, null);
      rekni(p.indexOf('Zdenek') !== -1,
            L + (prem ? '  prémiové' : '  základní') + ' čtení životní runy nese JMÉNO');
      // Nesmí se vrátit v žádném jazyce ani tieru — jinak by vada ožila jen v jedné větvi.
      rekni(!/about the name|meaning in Old Norse|um nafnið|á norrænu/i.test(p),
            L + (prem ? '  prémiové' : '  základní') + ' čtení NEŽÁDÁ severský rozbor jména');
    }
  }
}

// ── ROZBOR JMÉNA: samostatná volba, a smí poctivě skončit „nemá severské kořeny" ──
// KUKY 2026-09-11: „rozbor jména můžeme udělat zvlášť… pokud zadám jméno, může se mi to
// nabídnout jako další možnost." + „‚tohle jméno v severské tradici kořeny nemá‘ tohle tam
// má být taky. jméno není severské, nejde udělat rozbor."
// ⚠️ Ta druhá věta je jádro: dokud instrukce žádala severský význam KAŽDÉHO jména, model
// neměl na výběr a musel si ho vymyslet (§23). Test proto hlídá, že ta úniková cesta v promptu
// JE — v obou jazycích. Bez ní se vada vrátí i v samostatné podobě.
{
  // Stav sekce rozboru pro danou kombinaci. Rozbor bere SEVERSKE jmeno (norseName), ne osloveni.
  const stavNL = (o) => {
    Object.keys(prvky).forEach((k) => { prvky[k].style = {}; prvky[k].textContent = ''; prvky[k].innerHTML = ''; });
    vm.runInContext('norseName=' + JSON.stringify(o.severske || '')
      + '; userName=' + JSON.stringify(o.osloveni || '')
      + '; currentUser=' + (o.prihlasen === false ? 'null' : '{id:"u1",email:"a@b.cz"}')
      + '; _nameLoreText=' + (o.text ? JSON.stringify(o.text) : 'null')
      + '; _nameLoreFor=' + (o.pro ? JSON.stringify(o.pro) : 'null')
      + '; _nameLoreCount=' + (o.pocet || 0)
      + '; readerUser={}; lang=' + JSON.stringify(o.L) + ';', S);
    vm.runInContext('_renderNameLore()', S);
    const g = (id) => (prvky[id] || mk(id));
    return { box: g('tree-name-lore').style.display, cta: g('name-lore-cta').style.display,
             txt: g('name-lore-text').style.display, obsah: String(g('name-lore-text').innerHTML),
             lbl: String(g('name-lore-lbl').textContent), edit: g('name-lore-edit').style.display,
             btn: String(g('name-lore-btn').textContent), intro: String(g('name-lore-intro').textContent) };
  };
  for (const L of ['en', 'is']) {
    const T = vm.runInContext('UI_TEXT', S)[L];
    rekni(stavNL({ severske: 'Sigrún', prihlasen: false, L }).box === 'none', L + '  nepřihlášený → sekce rozboru se nenabízí');

    // Bez severskeho jmena se sekce UKAZE a pozve k jeho zadani. Do 2026-09-12 byla skryta,
    // a owner na screenshotu: „nemuzu zapsat moje jmeno".
    const bez = stavNL({ severske: '', L });
    rekni(bez.box === 'block' && bez.cta === '' && bez.txt === 'none', L + '  BEZ severského jména → sekce je vidět a nabídne zadání');
    rekni(bez.btn === T.name_lore_add_btn && bez.intro === T.name_lore_intro_add,
          L + '  …tlačítko zve k zadání jména, ne k rozboru');
    rekni(bez.edit === 'none', L + '  …a odkaz „upravit" není (není co upravit)');
    rekni(bez.lbl === T.name_lore_lbl, L + '  bez jakéhokoli jména → obecný nadpis');

    // KUKY 2026-09-12 (prezdivka, severske jmeno zadne, na screenshotu „YOUR NORSE NAME"): „nevidim svoje jmeno!!!"
    const prezdivka = stavNL({ severske: '', osloveni: 'Kuky', L });
    rekni(prezdivka.lbl === 'KUKY', L + '  jen přezdívka → nadpis ukáže PŘEZDÍVKU („KUKY"), ne „' + T.name_lore_lbl + '"');
    rekni(prezdivka.btn === T.name_lore_add_btn && prezdivka.cta === '' && prezdivka.edit === 'none',
          L + '  …a dál zve k zadání severského jména; odkaz na úpravu tu není (jméno jen tužkou v liště, 912b92ad)');
    const obe = stavNL({ severske: 'Sigrún', osloveni: 'Trpaslík', L });
    rekni(obe.lbl === 'SIGRÚN', L + '  obě jména → nadpis nese SEVERSKÉ (sekce je o něm), ne oslovení');

    // ADMIN u hotového rozboru: text zůstává A tlačítko taky (čte znovu; KUKY 2026-09-14).
    vm.runInContext('isAdmin = function(){ return true; };', S);
    const adm = stavNL({ severske: 'Sigrún', text: 'HOTOVÝ ROZBOR', pro: 'Sigrún', L });
    rekni(adm.txt === 'block' && adm.cta === '' && adm.btn === T.name_lore_btn,
          L + '  admin: u hotového rozboru zůstává text I tlačítko');
    vm.runInContext('isAdmin = function(){ return false; };', S);
    const bezny = stavNL({ severske: 'Sigrún', text: 'HOTOVÝ ROZBOR', pro: 'Sigrún', L });
    rekni(bezny.cta === 'none', L + '  …běžný účet tlačítko u hotového rozboru nemá');

    // Nadpis nese SAMO jmeno. KUKY 2026-09-12: „melo by tam byt uz napsane me uvedene jmeno Kuky a ne YOUR NAME!"
    const kuky = stavNL({ severske: 'Kuky', L });
    rekni(kuky.lbl === 'KUKY', L + '  nadpis ukáže JMÉNO („KUKY"), ne „' + T.name_lore_lbl + '"');
    rekni(kuky.edit === 'none', L + '  …a odkaz na úpravu vedle NENÍ — jméno se mění jen tužkou v liště (owner 2026-10-28, 912b92ad)');
    rekni(kuky.txt === 'block' && kuky.cta === 'none' && kuky.obsah === T.name_no_norse,
          L + '  neznámé jméno → hotová věta HNED, bez tlačítka');

    const hotovo = stavNL({ severske: 'Sigrún', text: 'ROZBOR SIGRÚN', pro: 'Sigrún', pocet: 1, L });
    rekni(hotovo.txt === 'block' && hotovo.cta === 'none' && hotovo.obsah === 'ROZBOR SIGRÚN',
          L + '  rozbor PRO TOHLE jméno → ukáže se text');
    const jine = stavNL({ severske: 'Sigrún', text: 'ROZBOR GUÐRÚN', pro: 'Guðrún', pocet: 1, L });
    rekni(jine.obsah.indexOf('GUÐRÚN') === -1 && jine.cta === '' && jine.btn === T.name_lore_btn,
          L + '  rozbor pro JINÉ jméno se neukáže → nabídne se rozbor nového (1 z ' + vm.runInContext('NAME_LORE_LIMIT', S) + ')');
    const strop = stavNL({ severske: 'Sigrún', text: 'ROZBOR GUÐRÚN', pro: 'Guðrún', pocet: vm.runInContext('NAME_LORE_LIMIT', S), L });
    rekni(strop.cta === 'none' && strop.obsah === T.name_lore_limit, L + '  strop rozborů vyčerpaný → poctivá věta, žádné tlačítko');
    const magnus = stavNL({ severske: 'Magnús', L });
    rekni(magnus.cta === 'none' && magnus.obsah === T.name_no_norse_from.replace('{origin}', L === 'is' ? 'latínu' : 'Latin'),
          L + '  neseverské jméno → věta s původem hned');
    // KUKY 2026-09-12 (screenshot „THÓR · Rúnar knows this name, but has not traced its roots"): „není tam Thor!"
    const thor = stavNL({ severske: 'Thor', L });
    rekni(thor.cta === '' && thor.btn === T.name_lore_btn && thor.obsah === '',
          L + '  „Thor" → nabídne ROZBOR (Þór je v seznamu), ne „znám, kořeny nedohledal"');
    const einar = stavNL({ severske: 'Einar', L });
    rekni(einar.cta === 'none' && einar.obsah === T.name_known_untraced, L + '  jméno z rejstříku → „znám, kořeny nedohledal"');

    // Prompt: úniková cesta MUSÍ být i u jména, které náš seznam za severské POVAŽUJE —
    // seznam je silnější obrana, ne neomylná. Kdyby byl u konkrétního jména vedle,
    // Rúnar pořád smí říct, že kořeny nevidí.
    const p = vm.runInContext('buildNameLorePrompt', S)(
      'Sigrún', vm.runInContext('_nameLookup("Sigrún")', S), L, null);
    rekni(p.indexOf('Sigrún') !== -1, L + '  prompt rozboru nese jméno');
    rekni(L === 'en' ? /say so plainly and stop there/.test(p) : /seg\u00f0u \u00fea\u00f0 hreint \u00fat/.test(p),
          L + '  prompt DOVOLUJE odpovědět, že jméno severské kořeny nemá');
    rekni(L === 'en' ? /never build a meaning the name does not have/.test(p)
                     : /b\u00fa\u00f0u aldrei til/.test(p),
          L + '  prompt ZAKAZUJE vymyslet význam, který jméno nemá');
  }
}

// ── SEZNAM JMEN ROZHODUJE, ne model ─────────────────────────────────────────
// KUKY 2026-09-11. Dokud o „má to severské kořeny?" rozhodoval model, neměl u nesevrského
// jména na výběr a původ si vymyslel (§23). Seznam mu to rozhodnutí bere: jméno v něm je,
// nebo není. U `norse:false` i u nenalezeného se model NEVOLÁ VŮBEC.
// Znění: „Rúnar sees no Norse root" — mluví o jeho VIDĚNÍ, ne o faktu. U jména, které prostě
// nemáme, by „kořeny nemá" byla lež; „nevidím je" je pravda.
{
  const L = vm.runInContext('NORSE_NAMES', S);
  rekni(Array.isArray(L) && L.length > 50, 'seznam jmen je načtený (' + (L ? L.length : 0) + ' jmen)');
  const najdi = (j) => vm.runInContext('_nameLookup(' + JSON.stringify(j) + ')', S);

  rekni(najdi('Sigrún') && najdi('Sigrún').norse === true, 'kanonické severské jméno se najde');
  rekni(najdi('sigrún') && najdi('sigrún').norse === true, '…bez ohledu na velikost písmen');
  const p = najdi('Gunna');
  rekni(!!p && p.name === 'Guðrún', 'přezdívka „Gunna" vede na Guðrún');
  rekni(najdi('Magnús') && najdi('Magnús').norse === false,
        '„Magnús" je NEseverský — časté na Islandu ≠ severské kořeny');
  rekni(najdi('Kuky') === null, 'neznámé jméno se nenajde (a nic se nedomýšlí)');

  // 2026-09-12: Thor → Þór. Owner zadal „Thor" a dostal „znám, kořeny nedohledal": „není tam Thor! jak to?"
  // Kanonické jméno se skládá (diakritika, þ/ð); kořen dál dodává seznam. Do té doby tu test hlídal opak.
  const jm = (j) => { const z = najdi(j); return z ? z.name : null; };
  rekni(jm('Thor') === 'Þór' && jm('THÓR') === 'Þór' && jm('thór') === 'Þór', '„Thor" / „THÓR" / „thór" vede na Þór');
  rekni(jm('Thora') === 'Þóra', '„Thora" vede na Þóra');
  rekni(jm('Sigrun') === 'Sigrún' && jm('Gudrun') === 'Guðrún' && jm('Bjorn') === 'Björn', 'jméno bez háčků vede na islandskou podobu');
  // Přezdívky se NESKLÁDAJÍ: „Dora" je řecké jméno, ne „Dóra" od Halldóry.
  rekni(jm('Dóra') === 'Halldóra' && jm('Dora') === null, 'přezdívka jen PŘESNĚ („Dóra" ano, „Dora" ne)');
  // Přezdívka dvou jmen nesmí vybrat podle pořadí v poli.
  rekni(jm('Keli') === null && jm('Ragga') === null && jm('Gugga') === null, 'přezdívka dvou jmen (Keli, Ragga, Gugga) nevrací nic');
  rekni(jm('Steini') === 'Þorsteinn', '…jednoznačná přezdívka dál funguje (Steini → Þorsteinn)');
  // Skládání odmítá, když by vedlo na dva záznamy — a v datech takový pár být nemá, jinak by jméno tiše zmizelo.
  {
    const fold = (s) => vm.runInContext('_nameFold(' + JSON.stringify(s) + ')', S);
    const kl = {};
    L.forEach((z) => { (kl[fold(z.name)] = kl[fold(z.name)] || []).push(z.name); });
    const dvoji = Object.keys(kl).filter((k) => kl[k].length > 1);
    rekni(!dvoji.length, 'žádná dvě kanonická jména se po složení nekryjí' + (dvoji.length ? ' — KOLIZE: ' + dvoji.map((k) => kl[k].join('/')).join(', ') : ''));
    // S dnešními daty kolize není, takže pojistka v kódu by bez tohohle nikdy neběžela (mutace
    // „vezmi první" 2026-09-12 prošla zeleně). Podstrčený druhý záznam se složeným „thor" ji procvičí.
    vm.runInContext('NORSE_NAMES.push({ name: "Þor", g: "m", norse: true, nick: [] })', S);
    rekni(jm('Thor') === null && jm('Þór') === 'Þór', 'složený tvar dvou jmen nevrací nic; přesné jméno dál vyhrává');
    vm.runInContext('NORSE_NAMES.pop()', S);
  }

  // Rejstřík = odpověď na „je to vůbec islandské jméno?". Nenese etymologii, takže se z něj
  // NIKDY nesmí stát zdroj pro `norse` — tady se hlídá jen to, že je načtený a že dělí správně.
  {
    const R = vm.runInContext('typeof IS_NAME_REGISTRY !== "undefined" ? IS_NAME_REGISTRY : null', S);
    rekni(typeof R === 'string' && R.length > 20000, 'rejstřík schválených jmen je načtený');
    const set = new Set(String(R || '').split(' '));
    rekni(set.size > 4000, '…a má tisíce jmen (' + set.size + ')');
    ['einar', 'dagur', 'bjarni', 'þórður'].forEach((n) => rekni(set.has(n), '…zná „' + n + '"'));
    rekni(!set.has('kuky') && !set.has('zdeněk'), '…a neislandská jména v něm nejsou');
    // Rejstřík se ptá i složeně: „Gudny" bez háčků je Guðný. Předpoklad testu hlídá, že „gudny"
    // v rejstříku přímo NENÍ — jinak by test prošel i bez skládání.
    const reg = (j) => vm.runInContext('_inRegistry(' + JSON.stringify(j) + ')', S);
    rekni(set.has('guðný') && !set.has('gudny') && reg('Gudny'), 'rejstřík pozná jméno i bez háčků („Gudny" → Guðný)');
    rekni(!reg('Kuky'), '…a neznámé jméno dál nezná');
  }

  // Kdo přidá neseverské jméno bez `origin_is`, propašuje do islandské věty angličtinu.
  // Proto se to hlídá na DATECH — jedna věta výš testuje jen to jméno, které tu je dnes.
  const bezIS = L.filter((z) => !z.norse && z.origin && !z.origin_is).map((z) => z.name);
  rekni(!bezIS.length, 'každý neseverský původ má i islandský tvar'
        + (bezIS.length ? ' — CHYBÍ U: ' + bezIS.join(', ') : ''));

  // Žádná kolize přezdívky nesmí přecházet přes hranici severské/neseverské — tam by
  // lookup vracel jednou ano a jednou ne podle pořadí v poli.
  const mapa = {};
  L.forEach((z) => (z.nick || []).forEach((n) => { (mapa[n.toLowerCase()] = mapa[n.toLowerCase()] || []).push(z); }));
  const sporne = Object.keys(mapa).filter((n) => new Set(mapa[n].map((z) => z.norse)).size > 1);
  rekni(!sporne.length, 'žádná přezdívka nevede zároveň na severské i neseverské jméno'
        + (sporne.length ? ' — SPORNÉ: ' + sporne.join(', ') : ''));

  // Prompt se staví jen pro severské — a dostane PODKLAD, ne domysl.
  const bp = vm.runInContext('buildNameLorePrompt', S)('Sigrún', najdi('Sigrún'), 'is', null);
  rekni(/HEIMILD .R SKR.NNI/.test(bp), 'prompt pro severské jméno nese doklad ze seznamu');
  rekni(bp.indexOf('sigur + rún') !== -1, '…včetně významu z našich dat');
}

// ── STRUKTURA: každý stav životní runy musí LEŽET v panelu životní runy ─────
// ⚠️ Tohle je díra, kterou měl test do 2026-09-11 a kvůli které jsem se spolehl na to,
// že je přesun sekce úplný. Testoval LOGIKU nad vymyšleným DOM, kde panely vůbec
// neexistují — kdyby některý stav zůstal v panelu STROMU, uživatel by na záložce
// životní runy viděl PRÁZDNO a kontrola by byla zelená. Owner to našel dřív než ona.
//
// Čte se skutečné HTML, ne DOM: jde o to, kam prvek patří ve zdroji.
const HTML = fs.readFileSync(DIR + 'runar-reader.html', 'utf8').split('\n');
function rozsah(idPanelu, konecZnacka) {
  const od = HTML.findIndex(l => l.indexOf('id="' + idPanelu + '"') !== -1);
  const doo = HTML.findIndex((l, i) => i > od && l.indexOf(konecZnacka) !== -1);
  return (od === -1 || doo === -1) ? null : [od, doo];
}
const rLife = rozsah('apane-liferune', '/apane-liferune');
const rTree = rozsah('apane-tree', '/apane-tree');
rekni(!!rLife, 'panel `apane-liferune` v HTML existuje');
rekni(!!rTree, 'panel `apane-tree` v HTML existuje');

if (rLife && rTree) {
  // Stavy, kterými `updateTreeTab()` přepíná životní runu. Kdyby některý skončil jinde,
  // záložka zůstane prázdná právě v tom stavu — a jen v něm, takže si toho nikdo nevšimne.
  const STAVY = ['tree-no-dob', 'tree-rs-teaser', 'tree-reveal-cta', 'tree-loading',
                 'tree-reading-exists', 'tree-reading-text', 'tree-tema', 'tree-tema-teaser', 'tree-tema-cta',
                 'tree-dob-btn', 'tree-reveal-btn', 'tree-rs-reveal-btn',
                 // rozbor jména (2026-09-11) — při psaní jsem ho omylem vložil ZA uzavírací
                 // značku panelu, tedy mimo něj. Proto je tady.
                 'tree-name-lore', 'name-lore-btn', 'name-lore-text',
                 // přepínač čočky (2026-09-15) — přestěhován ze sideboardu; kdyby se vrátil tam,
                 // tahle řádka zčervená.
                 ];   // 2026-09-25: sp-lifelens-settings odešel (čočka životní runy vypnutá)
  for (const id of STAVY) {
    const r = HTML.findIndex(l => l.indexOf('id="' + id + '"') !== -1);
    const vLife = r > rLife[0] && r < rLife[1];
    const vTree = r > rTree[0] && r < rTree[1];
    rekni(r !== -1 && vLife && !vTree,
          '`' + id + '` leží v panelu životní runy'
          + (r === -1 ? ' — V HTML VŮBEC NENÍ' : (vTree ? ' — ZŮSTAL V PANELU STROMU' : '')));
  }
  // A obráceně: co patří stromu, nesmí se do životní runy zatoulat.
  for (const id of ['tree-living', 'tree-name-section', 'tree-founding-cta', 'tree-tester-bar']) {
    const r = HTML.findIndex(l => l.indexOf('id="' + id + '"') !== -1);
    rekni(r !== -1 && r > rTree[0] && r < rTree[1], '`' + id + '` zůstal v panelu stromu');
  }
}

// ── DRÁT, NE BUILDER: u nesevrského jména se model NESMÍ zavolat ─────────────
// §19.3 — kontrola musí běžet na TÉ ploše, kde bug žije. Že prompt UMÍ říct „kořeny nevidím",
// neříká nic o tom, jestli se k té větvi vůbec dojde; přesně tímhle rozdílem mi minule prošla
// mutace. Tady jede produkční `generateNameLore()` a počítá se VOLÁNÍ MODELU.
// Proč na tom záleží i v penězích: `name_lore` je u proxy zdarma a jištěné jen tím, že se
// volá jednou. Volání, které nemělo vzniknout, je zaplacené vymýšlení.
async function drat() {
  // o = { severske, jmeno, text, pro, pocet, L }. Vraci volani modelu, stav po, obsah sekce a zapisy do DB.
  const zkus = async (o) => {
    zapisy.length = 0;
    Object.keys(prvky).forEach((k) => { prvky[k].style = {}; prvky[k].textContent = ''; prvky[k].innerHTML = ''; });
    vm.runInContext('_volaniModelu = 0; _otevrenoJmena = 0; lang = ' + JSON.stringify(o.L || 'en') + ';'
      + ' currentUser = { id: "u1", email: "a@b.cz" }; readerUser = {};'
      + ' norseName = ' + JSON.stringify(o.severske || '') + '; profileName = ' + JSON.stringify(o.jmeno || '') + ';'
      + ' _nameLoreText = ' + (o.text ? JSON.stringify(o.text) : 'null') + ';'
      + ' _nameLoreFor = ' + (o.pro ? JSON.stringify(o.pro) : 'null') + ';'
      + ' _nameLoreCount = ' + (o.pocet || 0) + ';', S);
    await vm.runInContext('generateNameLore()', S);
    return { volani: vm.runInContext('_volaniModelu', S), otevreno: vm.runInContext('_otevrenoJmena', S),
             text: vm.runInContext('_nameLoreText', S), pro: vm.runInContext('_nameLoreFor', S),
             pocet: vm.runInContext('_nameLoreCount', S),
             obsah: String((prvky['name-lore-text'] || {}).innerHTML || ''), zapisy: zapisy.slice() };
  };
  const T = vm.runInContext('UI_TEXT', S).en;
  const LIMIT = vm.runInContext('NAME_LORE_LIMIT', S);
  const zapsalRozbor = (r) => r.zapisy.some((z) => z && ('name_lore_text' in z || 'name_lore_for' in z || 'name_lore_count' in z));

  const cizi = await zkus({ severske: 'Magnús', jmeno: 'Maggi' });
  rekni(cizi.volani === 0, '„Magnús" (v seznamu, NEseverské) → model se nevolá vůbec');
  rekni(cizi.obsah === T.name_no_norse_from.replace('{origin}', 'Latin'), '…a ukáže se hotová věta i s původem ze seznamu');
  rekni(!zapsalRozbor(cizi), '…a NIC se neukládá (věta je vypočtená, uložená kopie by jen zastarala)');

  const nezname = await zkus({ severske: 'Kuky' });
  rekni(nezname.volani === 0, '„Kuky" (není v seznamu) → model se nevolá vůbec');
  rekni(nezname.obsah === T.name_no_norse, '…a jde věta bez původu (netvrdíme, co nevíme)');

  // ⭐ TŘETÍ STAV: jméno, které Island zná, ale my u něj kořeny nedohledali (289 ze 402 běžných).
  const zRejstriku = await zkus({ severske: 'Einar' });
  rekni(zRejstriku.volani === 0, '„Einar" (v rejstříku, ne v kurátorovaném seznamu) → model se nevolá');
  rekni(zRejstriku.obsah === T.name_known_untraced, '…a Rúnar řekne, že jméno ZNÁ a kořeny nedohledal');
  const isRejstrik = await zkus({ severske: 'Dagur', L: 'is' });
  rekni(isRejstrik.obsah === vm.runInContext('UI_TEXT', S).is.name_known_untraced, 'is  „Dagur" → táž pravdivá věta islandsky');

  // Víc jmen (2026-11-17, hlášení 7ba9af13): rozhoduje to jedno severské, ne celý řetězec.
  const dve = await zkus({ severske: 'Sigrún Björg' });
  rekni(dve.volani === 1, '„Sigrún Björg" (dvě jména, první severské) → model text NAPÍŠE');
  const dveNe = await zkus({ severske: 'Magnús Einar' });
  rekni(dveNe.volani === 0 && dveNe.obsah === T.name_no_norse_from.replace('{origin}', 'Latin'),
        '„Magnús Einar" (žádné severské) → model se nevolá, věta s původem prvního známého jména');
  const pr = vm.runInContext('_nameProRozbor', S);
  rekni(pr('Sigrún Björg') === 'Sigrún' && pr('Sigrún') === 'Sigrún', '…rozbor mluví o „Sigrún", ne o celém řetězci');

  // Rozbor bere SEVERSKE jmeno, i kdyz se clovek nechava oslovovat jinak.
  const severske = await zkus({ severske: 'Sigrún', jmeno: 'Trpaslík' });
  rekni(severske.volani === 1, '„Sigrún" (severské; oslovení Trpaslík) → model text NAPÍŠE');
  rekni(severske.text === 'TEXT OD MODELU' && severske.pro === 'Sigrún' && severske.pocet === 1,
        '…a klient převezme text, jméno i počet z odpovědi serveru');
  // ⭐ Jadro diry: do 2026-09-12 si klient rozbor ukladal sam a proxy poustela dalsi, kdyz byl
  // `name_lore_text` prazdny — sloupec, ktery si klient smel vynulovat. Ted pise jen server.
  rekni(!zapsalRozbor(severske), '…a KLIENT DO DB ROZBOR NEZAPISUJE (ukládá ho server)');

  const uzMa = await zkus({ severske: 'Sigrún', text: 'STARÝ ROZBOR', pro: 'Sigrún', pocet: 1 });
  rekni(uzMa.volani === 0, 'rozbor pro TOHLE jméno už je → model se znovu NEvolá');
  const strop = await zkus({ severske: 'Sigrún', text: 'ROZBOR GUÐRÚN', pro: 'Guðrún', pocet: LIMIT });
  rekni(strop.volani === 0 && strop.obsah === T.name_lore_limit, 'strop ' + LIMIT + ' vyčerpaný → model se nevolá, poctivá věta');
  const zmena = await zkus({ severske: 'Sigrún', text: 'ROZBOR GUÐRÚN', pro: 'Guðrún', pocet: LIMIT - 1 });
  rekni(zmena.volani === 1, 'po změně jména (strop ještě ne) → nový rozbor JDE');

  const nic = await zkus({ severske: '', jmeno: 'Kuky' });
  rekni(nic.volani === 0 && nic.otevreno === 1, 'bez severského jména → model se nevolá, otevře se okno se jmény');

  // ADMIN: hotový rozbor ani strop ho nezastaví — testuje nekonečně (KUKY 2026-09-14).
  vm.runInContext('isAdmin = function(){ return true; };', S);
  const admHotovo = await zkus({ severske: 'Sigrún', text: 'HOTOVO', pro: 'Sigrún' });
  rekni(admHotovo.volani === 1, 'admin: rozbor JDE znovu i pro jméno, které už text má');
  const admStrop = await zkus({ severske: 'Sigrún', pocet: 99 });
  rekni(admStrop.volani === 1, 'admin: strop rozborů ho nezastaví');
  const admCizi = await zkus({ severske: 'Kuky' });
  rekni(admCizi.volani === 0, 'admin: neseverské jméno se k modelu NEdostane ani jemu (pevná věta)');
  vm.runInContext('isAdmin = function(){ return false; };', S);
  const beznyStrop = await zkus({ severske: 'Sigrún', pocet: 99 });
  rekni(beznyStrop.volani === 0, 'běžný účet: strop drží dál');

  // §2: islandská věta musí být islandská CELÁ.
  const isl = await zkus({ severske: 'Magnús', L: 'is' });
  rekni(isl.volani === 0, 'is  „Magnús" → model se nevolá ani islandsky');
  rekni(isl.obsah.indexOf('latínu') !== -1, 'is  …a původ je islandsky („latínu")');
  rekni(!/\b(Latin|Greek|Hebrew|Aramaic|Germanic|Slavic)\b/.test(isl.obsah), 'is  …a v islandské větě nezůstalo ANGLICKÉ slovo');
}

// ── MEANING-TAP: klik na vyznam → najde se ve cteni (ciste funkce, bez DOM) ──
// KUKY 2026-09-13/14. Popup zivotni runy dela z klicovych slov klikaci stitky; hledani musi
// unest islandske ohybani (kyrrstaða→kyrrstöðu) a u frazi najit plnovyznamove slovo.
{
  const K = vm.runInContext('window._runePopKw', S);
  rekni(!!K && typeof K.findIn === 'function', 'popup vystavuje hledání významů');
  const najdi = (text, fraze) => K.findIn(text, fraze);
  rekni((najdi('Giving and receiving are one movement in it.', 'giving and receiving') || {}).stem === 'giving and receiving',
        'EN fráze se najde celá');
  rekni(!!najdi('Í kyrrstöðu býr styrkur.', 'kyrrstaða'), 'islandské ohýbání: kyrrstaða najde kyrrstöðu');
  rekni(!!najdi('allt innra með þér segir: bíddu.', 'að bíða'), 'fráze „að bíða" najde „bíddu" (plnovýznamové slovo)');
  rekni(!!najdi('kaldur, hreinn skýrleiki', 'skýrleiki í kulda'), 'ze „skýrleiki í kulda" se hledá skýrleiki, ne předložka');
  rekni(najdi('Two lines crossed, nothing more.', 'companionship') === null,
        'význam, který v textu nestojí (stará čtení) → null, žádné zvýraznění');
  // Stopslova: bez nich by se „významem" stala spojka — „and" chytí „sand", „through" cokoli.
  rekni(najdi('sand and stone stand still', 'giving and receiving') === null,
        '„and" z fráze se nehledá (chytilo by „sand")');
  rekni(najdi('the light passes through the door', 'clarity through cold') === null,
        '„through" z fráze se nehledá (není to význam)');
  // Zvýraznění pokrývá CELÉ slovo, ne jen kmen — na produkci svítilo „bíd" z „bíddu".
  const ex = K.expand('segir: bíddu.', 7, 10);
  rekni(ex[0] === 7 && ex[1] === 12 && 'segir: bíddu.'.slice(ex[0], ex[1]) === 'bíddu',
        'kmen „bíd" se roztáhne na celé slovo „bíddu"');
  // KUKY 2026-09-14: zvýrazňuje se VĚTA, která význam nese, ne jen slovo.
  const vt = 'First. The gift lives here. Last.';
  const sv = K.sentence(vt, 11, 15);
  rekni(vt.slice(sv[0], sv[1]) === 'The gift lives here.', 'kolem slova se označí celá VĚTA');
  // …a SLOŽENÍ (kmen → slova → věty) také, ne jen samotná funkce věty — mutace
  // „věta = jen slovo" 2026-09-14 prošla, dokud tohle nebylo (§19.3).
  const mk1 = K.markup(vt, 'gift');
  rekni(mk1.length === 1 && vt.slice(mk1[0].s, mk1[0].e) === 'The gift lives here.'
        && mk1[0].slova.length === 1 && vt.slice(mk1[0].slova[0][0], mk1[0].slova[0][1]) === 'gift',
        'markup: věta nese slovo a hranice sedí');
  const vt2 = 'Gift one. Gift two. Nothing.';
  rekni(K.markup(vt2, 'gift').length === 2, 'markup: dvě věty se slovem = dvě zvýraznění');
  const sv2 = K.sentence('No dots at all', 3, 7);
  rekni(sv2[0] === 0 && sv2[1] === 14, 'věta bez interpunkce = celý úsek');

  // Glyf životní runy nese popup data + cíl zvýraznění — v jazyce ULOŽENÉHO textu, ne UI.
  vm.runInContext('_lifeRuneText = "Gebo is the gift."; _lifeRuneLang = "en"; lang = "is";', S);
  Object.keys(prvky).forEach((k) => { prvky[k].style = {}; prvky[k].textContent = ''; prvky[k].innerHTML = ''; });
  vm.runInContext('_showTreeReading(RUNES.find(r => r.n === "Gebo"), true)', S);
  const gh = String((prvky['tree-tema'] || mk('x')).innerHTML);
  rekni(gh.indexOf('rlbl-glyph') !== -1 && gh.indexOf('data-lore="tree-reading-text"') !== -1,
        'glyf životní runy je klikací a míří na text čtení');
  rekni(gh.indexOf('tema-kamen') !== -1 && gh.indexOf('rune-svg-fl') === -1 && gh.indexOf('tema-kamen') < gh.indexOf('tema-jmeno'),
        'runa je velký KÁMEN a jméno stojí pod ním (KUKY 2026-09-14, od 2026-12-27 jako v Kolekci)');
  rekni(gh.indexOf('data-kw="gift, companionship') !== -1, 'klíče jdou v jazyce uloženého textu (EN text × IS UI)');

  // ADMIN reset tlačítko: adminovi se ukáže, ostatním ne (server má vlastní bránu z JWT).
  // 2026-09-25: přepínač čočky odešel — životní runa do čtení nezasahuje (KUKY); nic k ověření.

  vm.runInContext('isAdmin = function(){ return true; };', S);
  vm.runInContext('_showTreeReading(RUNES.find(r => r.n === "Gebo"), false)', S);
  const rbA = prvky['tree-admin-reset'] || mk('x');
  rekni(rbA.style.display === '' && rbA.textContent.length > 3, 'admin vidí RESET tlačítko životní runy');
  vm.runInContext('isAdmin = function(){ return false; };', S);
  vm.runInContext('_showTreeReading(RUNES.find(r => r.n === "Gebo"), false)', S);
  rekni((prvky['tree-admin-reset'] || mk('x')).style.display === 'none', 'ne-admin RESET tlačítko nevidí');
  vm.runInContext('_lifeRuneText = null; _lifeRuneLang = null; lang = "en";', S);
}

// ── VÝPOČET: runové půlměsíce (2026-09-27, HANDOFF62; DECISIONS 2026-09-27 (5)) ──
// Do 2026-09-27 ciferný součet — Fehu nevyšla z žádného data (nalezl CODE-tree). Teď půlměsíc narození s pevnými daty.
// Protlačeno skutečnou calcLifeRune přes KAŽDÝ den běžného i přestupného roku (pasti z HANDOFF62: přestupný rok, 29. 2., Eihwaz
// přes Nový rok, tabulka bez mezery i bez záložního výsledku).
{
  const calc = vm.runInContext('calcLifeRune', S), RR = vm.runInContext('RUNES', S), ST = vm.runInContext('LIFE_RUNE_STARTS', S);
  for (const Y of [2025, 2024]) {
    const vidno = {}; let dni = 0, spatne = 0;
    for (let x = new Date(Date.UTC(Y, 0, 1)); x.getUTCFullYear() === Y; x.setUTCDate(x.getUTCDate() + 1)) {
      const r = calc(x.getUTCDate(), x.getUTCMonth() + 1, Y); dni++;
      if (!r || r.n === 'Blank') { spatne++; continue; }
      vidno[r.n] = (vidno[r.n] || 0) + 1;
    }
    const delky = Object.values(vidno);
    rekni(Object.keys(vidno).length === 24 && spatne === 0 && delky.every(v => v >= 14 && v <= 16),
          'calcLifeRune ' + Y + ': ' + dni + ' dní → všech 24 run, každá 14–16 dní, nikdy Blank ani nic');
  }
  // každý začátek období patří SVÉ runě a den před ním runě předchozí (hraniční den = nová runa)
  let hranice = 0;
  ST.forEach(function (st, i) {
    const pred = new Date(Date.UTC(2025, st[0] - 1, st[1] - 1));
    if (calc(st[1], st[0], 2025).n === RR[i].n && calc(pred.getUTCDate(), pred.getUTCMonth() + 1, 2025).n === RR[(i + 23) % 24].n) hranice++;
  });
  rekni(hranice === 24, 'calcLifeRune: všech 24 hranic — začátek patří nové runě, den před ním předchozí (' + hranice + '/24)');
  rekni(calc(12, 12, 1981).n === 'Isa' && calc(13, 12, 1981).n === 'Jera' && calc(29, 2, 2024).n === 'Tiwaz'
        && calc(1, 1, 2000).n === 'Eihwaz' && calc(12, 1, 2000).n === 'Eihwaz' && calc(13, 1, 2000).n === 'Perth',
        'calcLifeRune: 12. 12. Isa · 13. 12. Jera · 29. 2. Tiwaz · 1. 1. a 12. 1. Eihwaz · 13. 1. Perth');
  rekni(calc(1, 13, 2000) === null && calc(0, 5, 2000) === null, 'calcLifeRune: neplatné datum → žádná runa (null), ne náhodná runa');
}

drat().then(() => {
  if (fail) { console.log('\nFAIL — ' + fail + ' tvrzení o záložce životní runy neplatí.'); process.exit(1); }
  console.log('\nOK — životní runa funguje i bez účtu (návštěvník dostane runu, čtení zůstává za přihlášením).');
}).catch((e) => { console.log('FAIL  drát rozboru jména spadl: ' + e.message); process.exit(1); });
