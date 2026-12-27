// prompt_server.mjs — server skládá prompt sám (2026-11-02, krok 1 plánu infrastruktury „prompt na server“, F3a; owner „ok, pokračuj s F3a“).
//
// Proč: do F3a model dostával text promptu z prohlížeče. Přihlášený člověk s upraveným prohlížečem tak mohl proxy poslat libovolný prompt
// a cenu čtení si určit sám (spread_cost, audit 2026-08-03 #4). Od F2 (2026-10-21) appka ke každému čtení posílá `stin` — s čím prompt
// skládala (builder, argumenty s runami jménem, náhodu, sáček obrazů, místní čas, jazyk). Z toho server teď složí prompt SÁM balíčkem
// prompt_skladani.mjs (týž kód jako appka, §18) a text od prohlížeče nepoužije. Shoda obou byla 48/48 (ops_events „prompt_stin“, 10/21–11/01).
//
// Co server od prohlížeče NEBERE: systémovou postavu (appka má vždy null — activeChar), korekce slov (načte je claude-proxy z DB a předá
// v `korekce`), engine a adminův výběr obrazu (ne-adminovi se ignorují), myšlenku ✦ (tarif z JWT), cenu a strop odpovědi (z configu podle
// builderu). Od F3b (2026-11-02, owner „1. ano“) v režimu `vlastni` ani náhodu, sáček obrazů a poslední obraz: losuje server, sáček
// a poslední motiv drží tabulka prompt_state (jeden řádek na uživatele — sql/2026-11-02_prompt_state.sql), poslední obraz čte z deníku.
// Od prohlížeče zůstává místní čas (sezóna obrazů je podle místního měsíce; mimo ±36 h od serveru se nepoužije).
// Ask (2026-11-02, owner „3. ano“): text čtení ověří server proti deníku (uložené čtení) nebo podpisu hlasu (neuložené) — týmiž funkcemi,
// kterými se podepisuje hlas (voice_ticket.ts); nesedí-li, dosadí svůj. Shoda změřena na 60/60 uložených čteních (46 s ✦). Neověřitelný
// Ask (bez čtení i podpisu, účtuje se jako čtení) má jen strop délky. Vstupy čtení (otázka, jméno, oblast…) mají serverový strop — viz STROP.
// Kódy chyb jsou anglicky — jdou do logů a ops_events (CLAUDE.md §31).
//
// Použití: claude-proxy (skutečné čtení) a scripts/verify_prompt_stin.js (appka v prohlížeči × server, bajt po bajtu). Jeden kód pro obojí.
import { vytvorSkladani } from "./prompt_skladani.mjs";
import { textKHlasu, normalizuj } from "./voice_ticket.ts";

// Který builder smí který `mode` (proxy). Jiný builder = chyba, ne tiché čtení za cizí cenu.
const POVOLENE = {
  "": ["buildReadingPrompt", "buildKrizPrompt", "buildNornsPrompt", "buildHorseshoePrompt", "buildYggdrasilPrompt"],
  founding: ["buildNornsPrompt"],
  ask: ["buildAskPrompt"],
  life_rune: ["buildLifeRunePrompt"],
  name_lore: ["buildNameLorePrompt"],
  rune_day: ["buildDayRunePrompt"],   // 2026-11-15 runa dne (claude-proxy: zdarma, jednou denně, tabulka rune_day)
};
// Čtení run: druh pro _promptKonec (myšlenka ✦, připomínka délky) a klíč ceny v SPREAD_COSTS / SPREAD_CONFIG.
const CTENI = {
  buildReadingPrompt: ["SINGLE", "single"], buildKrizPrompt: ["KRIZ", "cross"], buildNornsPrompt: ["NORNS", "norns"],
  buildHorseshoePrompt: ["HORSESHOE", "horseshoe"], buildYggdrasilPrompt: ["YGGDRASIL", "yggdrasil"],
};
// Kde builder bere korekce slov (index argumentu). Appka posílá všude globální `corrections`; server je nahradí svými.
const KOREKCE_ARG = { buildReadingPrompt: 3, buildKrizPrompt: 3, buildNornsPrompt: 3, buildHorseshoePrompt: 3, buildYggdrasilPrompt: 3,
  buildAskPrompt: 4, buildLifeRunePrompt: 6, buildNameLorePrompt: 3, buildDayRunePrompt: 2 };

// Strop délky vstupů od prohlížeče. POJISTKA serveru, ne nárok (memory strop-serveru-neni-narok): appka sama pustí otázku a Ask jen
// do 160 znaků (maxlength v runar-reader.html), jméno stromu do 60. Strop je výš, aby ho legitimní vstup nikdy netrefil; nad ním
// se čtení odmítne (ne ořízne — oříznutá otázka by dala čtení, za které člověk zaplatí a které nechtěl).
const STROP = { volny: 300, jmeno: 120, retezec: 3000, askCteni: 6000, askVymen: 4 };
function delka(x) { return typeof x === "string" ? x.length : 0; }
function nejdelsi(x, d) {   // nejdelší řetězec kdekoli v argumentu (runy jsou objekty z RUNES — ty se nepočítají)
  d = d || 0; if (d > 6 || x === null || x === undefined) return 0;
  if (typeof x === "string") return x.length;
  if (typeof x !== "object") return 0;
  let m = 0; for (const v of Array.isArray(x) ? x : Object.values(x)) m = Math.max(m, nejdelsi(v, d + 1)); return m;
}
// args jsou už po runyZpet a po nahrazení korekcí a textu čtení serverem. Vrací kód chyby, nebo "".
function prekrocenyStrop(jm, a, askOvereno) {
  if (jm in CTENI) {
    const u = a[0] || {};
    if (delka(u.question) > STROP.volny || delka(u.name) > STROP.jmeno) return "input_too_long";
    for (const k of ["area", "seeking", "intention"]) if (delka(u[k]) > STROP.volny) return "input_too_long";
    return nejdelsi(u) > STROP.retezec ? "input_too_long" : "";
  }
  if (jm === "buildAskPrompt") {
    if (!askOvereno && delka(a[0]) > STROP.askCteni) return "input_too_long";
    if (delka(a[1]) > STROP.volny || delka(a[8]) > STROP.volny) return "input_too_long";
    const pred = Array.isArray(a[9]) ? a[9] : [];
    if (pred.length > STROP.askVymen) return "input_too_long";
    for (const x of pred) if (delka(x && x.q) > STROP.volny || delka(x && x.a) > STROP.retezec) return "input_too_long";
    return nejdelsi([a[2], a[6], a[7]]) > STROP.retezec ? "input_too_long" : "";
  }
  if (jm === "buildLifeRunePrompt") return delka(a[0]) > STROP.jmeno ? "input_too_long" : "";
  if (jm === "buildNameLorePrompt") return delka(a[0]) > STROP.jmeno || nejdelsi(a[1]) > STROP.retezec ? "input_too_long" : "";
  return "";
}

function runyZpet(x, runy, d) {
  d = d || 0;
  if (d > 8 || x === null || x === undefined) return x;
  if (Array.isArray(x)) return x.map((y) => runyZpet(y, runy, d + 1));
  if (typeof x === "object") {
    if (typeof x.__runa === "string") return runy.find((r) => r.n === x.__runa) || null;
    const v = {};
    for (const k of Object.keys(x)) v[k] = runyZpet(x[k], runy, d + 1);
    return v;
  }
  return x;
}

// Prostředí balíčku, ve kterém jde zápis z appky přehrát: náhoda, úložiště a čas se nastaví pro každý zápis zvlášť.
// SEZONA = klíče úložiště, které skládání čte a píše (sáček obrazů, poslední motiv a obraz — runar-character.js _seasonalImagery).
const SEZONA = /^season(bag|motif|last)_/;
export function prehravac() {
  const st = { los: [], i: 0, dosel: false, cas: null, uloz: {}, zdroj: null };
  const D = globalThis.Date;
  class StinDate extends D {
    constructor(...a) { if (a.length) super(...a); else if (st.cas) super(D.UTC(st.cas[0], st.cas[1], st.cas[2], st.cas[3] || 0, st.cas[4] || 0)); else super(); }
  }
  const S = vytvorSkladani({
    random: () => { if (st.zdroj) { st.i++; return st.zdroj(); } if (st.i < st.los.length) return st.los[st.i++]; st.dosel = true; return 0.5; },
    uloziste: { getItem: (k) => (k in st.uloz ? st.uloz[k] : null), setItem: (k, v) => { st.uloz[k] = String(v); }, removeItem: (k) => { delete st.uloz[k]; } },
    Date: StinDate,
  });
  // Přehraje jeden zápis (sys nebo prompt). `uprav(jm, args)` smí argumenty přepsat dřív, než builder poběží. Vrací text + spotřebu náhody.
  // `vlastni` (F3b): { random, uloz, posledni } — náhoda, stav sáčku a poslední obraz od SERVERU místo těch ze zápisu appky.
  function prehraj(z, { admin = true, uprav = null, vlastni = null } = {}) {
    st.los = vlastni ? [] : (Array.isArray(z.los) ? z.los.filter((n) => typeof n === "number") : []); st.i = 0; st.dosel = false;
    st.zdroj = vlastni ? (vlastni.random || Math.random) : null;
    for (const k of Object.keys(st.uloz)) delete st.uloz[k];
    const zdrojUloz = vlastni ? vlastni.uloz : z.uloziste;
    if (zdrojUloz && typeof zdrojUloz === "object") for (const [k, v] of Object.entries(zdrojUloz)) if (!vlastni || SEZONA.test(k)) st.uloz[k] = String(v);
    st.cas = Array.isArray(z.cas) ? z.cas.map(Number) : null;
    if (vlastni && st.cas && !(Math.abs(D.UTC(st.cas[0], st.cas[1], st.cas[2], st.cas[3] || 0, st.cas[4] || 0) - D.now()) < 36 * 3600e3)) st.cas = null;
    const s = z.stav || {};
    S.nastav("lang", s.lang === "is" ? "is" : "en"); S.nastav("userGender", s.userGender || "hk");
    // engine a výběr obrazu jsou adminovy nástroje — ne-adminovi platí výchozí stav (= appka bez nich)
    S.nastav("engine", admin ? (s.engine || "sol") : "sol"); S.nastav("pin", admin ? (s.pin || null) : null);
    S.nastav("posledni", vlastni ? (vlastni.posledni || {}) : (s.posledni || {}));
    const jm = String(z.builder || "");
    const fn = /^build[A-Za-z]+Prompt$/.test(jm) ? S[jm] : null;
    if (typeof fn !== "function") return { builder: jm.slice(0, 40), chyba: "unknown_builder" };
    let args = Array.isArray(z.args) ? runyZpet(z.args, S.RUNES) : [];
    if (uprav) args = uprav(jm, args);
    const text = String(fn(...args));
    return { builder: jm, text, args, lang: s.lang === "is" ? "is" : "en", los: st.los.length, los_zbyl: st.los.length - st.i, los_dosel: st.dosel,
             nahod: st.i };
  }
  // stav sáčku po skládání (jen klíče sezóny) — claude-proxy ho po úspěšném čtení uloží do prompt_state
  const stav = () => { const o = {}; for (const [k, v] of Object.entries(st.uloz)) if (SEZONA.test(k)) o[k] = v; return o; };
  return { S, prehraj, stav };
}

// Prompt pro model ze zápisu appky. opts: mode (proxy), tier, admin, korekce (řádky runar_corrections z DB, normalizují se tady),
// askCteni (Ask): text čtení ze serveru — uložený text z deníku nebo text z podpisu hlasu; null = Ask bez ověřitelného čtení,
// vlastni (F3b, claude-proxy): { random?, uloz: stav sáčku z prompt_state, posledniObraz: {runa, img} z deníku } — bez něj se přehraje
// náhoda a sáček ze zápisu (stín a smoke ㊍: server = appka bajt po bajtu).
// Vrací { system, prompt, builder, cena, maxTokens, denik: {kind, rune_name, rune_glyph, rune_display?} | null,
// zivotni: {cislo, lang} | null (jen životní runa), dne: {runa, lang, otevreno, losy, verze, rod} | null (jen runa dne), draws (prompt_draws do deníku, jen čtení run), stav (sáček po skládání), los } nebo { chyba }.
export function slozPromptServer(stin, { mode = "", tier = "", admin = false, korekce = null, vlastni = null, askCteni = null } = {}) {
  // Zápis je cizí vstup: builder smí být jen text a mode jen klíč z POVOLENE, ne zděděná vlastnost objektu („constructor“). Do 2026-12-27
  // na obojím funkce spadla a proxy pustila text prohlížeče (verify_server_podvrh.js).
  if (!stin || typeof stin !== "object" || !stin.sys || !stin.prompt) return { chyba: "no_record" };
  if (typeof stin.sys.builder !== "string" || typeof stin.prompt.builder !== "string") return { chyba: "builder_not_text" };
  if (JSON.stringify(stin).length > 120000) return { chyba: "record_too_large" };
  const povolene = Object.hasOwn(POVOLENE, String(mode)) ? POVOLENE[mode] : null;
  if (!povolene) return { chyba: "mode_without_builder" };
  if (String(stin.sys.builder) !== "buildSysPrompt") return { chyba: "system_not_buildSysPrompt" };
  if (!povolene.includes(String(stin.prompt.builder))) return { chyba: "builder_not_allowed_for_mode" };
  try {
    const { S, prehraj, stav } = prehravac();
    // jako appka (loadCorrections, runar-app.js): vypnuté CORRECTIONS_IN_PROMPT = žádné korekce
    const kor = korekce ? (S.CORRECTIONS_IN_PROMPT ? S.normalizeCorrections(korekce) : []) : null;
    // poslední obraz téže runy z deníku (appka: _loadServerLastImage) — normalizovaný stejně jako v appce
    const vl = vlastni ? { random: vlastni.random, uloz: vlastni.uloz || {},
      posledni: (vlastni.posledniObraz && vlastni.posledniObraz.runa && vlastni.posledniObraz.img)
        ? { [vlastni.posledniObraz.runa]: S._imgNorm(vlastni.posledniObraz.img) } : {} } : null;
    const sys = prehraj(stin.sys, { admin, vlastni: vl, uprav: (_jm, a) => [null, a[1] === "is" ? "is" : "en"] });   // postava = null jako v appce
    if (sys.chyba) return { chyba: "system_" + sys.chyba };
    const druh = CTENI[String(stin.prompt.builder)];
    let runy = [];
    // builder + konec promptu v jedné skladbě (_skladba): kusy = recept čtení do deníku, jako appka (runar-reading.js, _drawsSPinem)
    let pr = null, strop = "", askNahrazeno = false;
    // Ask: text čtení tak, jak ho appka ukazuje (bez řádku ✦, mezery sjednocené) — porovná se a při neshodě dosadí serverový
    const askText = askCteni === null || askCteni === undefined ? null : normalizuj(textKHlasu(String(askCteni)));
    const uprav = (jm, a) => {
      if (kor && jm in KOREKCE_ARG) a[KOREKCE_ARG[jm]] = kor;
      if (jm === "buildAskPrompt" && askText !== null && normalizuj(String(a[0] ?? "")) !== askText) { a[0] = askText; askNahrazeno = true; }
      strop = prekrocenyStrop(jm, a, askText !== null);
      return a;
    };
    const sk = S._skladba(() => {
      pr = prehraj(stin.prompt, { admin, vlastni: vl, uprav });
      if (pr.chyba || !druh) return pr.text || "";
      runy = (pr.builder === "buildReadingPrompt" ? [pr.args[1]] : (Array.isArray(pr.args[1]) ? pr.args[1] : [])).filter(Boolean);
      if (!runy.length) return pr.text;
      return pr.text + S._promptKonec(druh[0], runy, pr.lang, S._myslenkaPro(tier, admin));   // hned po builderu: připomínka délky čte jeho rozpočet
    });
    if (pr.chyba) return { chyba: pr.chyba };
    if (strop) return { chyba: strop };
    let prompt = sk.text, cena = 1, maxTokens = 0, denik = null, zivotni = null, draws = null, dne = null;
    if (druh) {
      if (!runy.length) return { chyba: "no_runes" };
      draws = S._promptDraws(prompt, pr.lang);
      if (draws && S.cti("pinPouzit")) draws.pin = 1;
      if (draws && sk.kusy.length) draws.kusy = sk.kusy.map((k) => k.kus);
      cena = S.SPREAD_COSTS[druh[1]].credits;
      maxTokens = druh[1] === "single" ? S.RUNAR_MODES.quick_reading.max_tokens : S.SPREAD_CONFIG[druh[1]].tokens;
      denik = druh[0] === "SINGLE"
        ? { kind: "single", rune_name: runy[0].n, rune_glyph: runy[0].g }
        : { kind: "spread", rune_name: druh[0], rune_glyph: "✦",
            rune_display: runy.map((r) => ((r.g || "") + " " + (S.rn(r, pr.lang) || "").toUpperCase()).trim()).join(" · ") };
    } else if (pr.builder === "buildAskPrompt") maxTokens = S.RUNAR_MODES.ask.max_tokens;
    else if (pr.builder === "buildLifeRunePrompt") {
      maxTokens = S.RUNAR_MODES.life_rune_standard.max_tokens;
      // claude-proxy ji po úspěšném čtení zapíše do profilu sám (brána „jen jednou“) — číslo jako appka (runar-tree.js: index v RUNES + 1)
      const r = pr.args[1], i = r ? S.RUNES.findIndex((x) => x.n === r.n) : -1;
      if (i < 0) return { chyba: "life_rune_unknown" };
      zivotni = { cislo: i + 1, lang: pr.lang };
    }
    else if (pr.builder === "buildNameLorePrompt") maxTokens = S.RUNAR_MODES.name_lore.max_tokens;
    else if (pr.builder === "buildDayRunePrompt") {
      // claude-proxy uloží text dne s runou ze SKLÁDÁNÍ (ne od prohlížeče) a pustí jen ty, komu je runa dne otevřená (config)
      const r = pr.args[0];
      if (!r || !S.RUNES.some((x) => x.n === r.n)) return { chyba: "day_rune_unknown" };
      maxTokens = S.RUNAR_MODES.rune_day.max_tokens;
      dne = { runa: r.n, lang: pr.lang, otevreno: (S.RUNE_OF_DAY && S.RUNE_OF_DAY.open_to) || "testers",
        losy: S._dayLosy ? S._dayLosy() : null, verze: S.RUNAR_PROMPT_VERSION || null,   // 2026-11-16: do rune_day.draws / prompt_version
        // 2026-11-17: rod oslovení — islandský text z knihovny se vybírá podle něj (runa_dne_knihovna.mjs)
        rod: pr.lang === "is" ? (["kk", "kvk", "hk"].includes(String((stin.prompt.stav || {}).userGender)) ? String(stin.prompt.stav.userGender) : "hk") : null };
    }
    return { system: sys.text, prompt, builder: pr.builder, cena, maxTokens, denik, zivotni, dne, draws, stav: stav(), askNahrazeno,
             los: { sys: [sys.los, sys.los_zbyl, sys.los_dosel], prompt: [pr.los, pr.los_zbyl, pr.los_dosel], nahod: sys.nahod + pr.nahod } };
  } catch (e) { return { chyba: String((e && e.message) || e).slice(0, 200) }; }
}
