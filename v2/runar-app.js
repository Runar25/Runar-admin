// ═══════════════════════════════════════════════════════
// RÚNAR — Reader App Logic
// Extracted from runar-reader.html
// Depends on: runar-config.js, runar-runes.js,
//             runar-translations.js, runar-character.js, runar-svgs.js
// ═══════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════
// RÚNAR · READER — user-facing
// ═══════════════════════════════════════════════════════

// Přihlášení se nesmí ztratit kvůli serveru (2026-12-25, owner „kdy se znova otevru runara v apce tak si me nepamatuje“). Po víc než hodině
// si appka při otevření musí relaci obnovit po síti; supabase-js při odpovědi 429 (moc pokusů) nebo 402 (vyčerpaný tarif) uloženou relaci
// SMAŽE, ač je platná. Tyhle dvě odpovědi proto dostane jako výpadek sítě: relaci nechá a zkouší dál. 400 (opravdu neplatná) maže dál.
// Dotaz do databáze, na který do 15 s nepřijde odpověď, skončí jako výpadek (2026-12-30): na zaseknuté síti zůstal deník prázdný a SAVE
// u poznámky bez jediného slova. Přerušení je AbortError schválně — ten knihovna neopakuje, jinou chybu čtení zkouší ještě třikrát.
var SB_STROP_MS = 15000;
function _sbFetch(u, o) {
  if (/\/rest\/v1\//.test(String((u && u.url) || u)) && !(o && o.signal) && typeof AbortController !== 'undefined') {
    var stop = new AbortController();
    setTimeout(function () { stop.abort(); }, SB_STROP_MS);
    o = Object.assign({}, o, { signal: stop.signal });
  }
  return fetch(u, o).then(function (r) {
    if ((r.status === 429 || r.status === 402) && /\/auth\/v1\/token\?grant_type=refresh_token/.test(String((u && u.url) || u))) throw new TypeError('refresh ' + r.status);
    return r.ok && /\/auth\/v1\/(token|verify)\b/.test(String((u && u.url) || u)) ? _podleTelefonu(r) : r;
  });
}
// Hodiny v telefonu (2027-01-01): konec platnosti přihlášení posílá server podle svých hodin, knihovna ho měří hodinami telefonu. Telefon
// o víc než hodinu napřed (ručně nastavený čas) viděl každé čerstvé přihlášení jako prošlé a obnovoval ho pořád dokola, změřeno 712× za
// sedm vteřin, a účet se načetl pozdě nebo vůbec. Telefon pozadu ho naopak měl za platné, i když ho server už odmítal. Konec se proto přepočítá na
// hodiny telefonu a zbylý rozdíl zná denServeru() (runa dne, měsíc).
var HODINY_MS = 300000;
function _podleTelefonu(r) {
  return r.clone().json().then(function (j) {
    if (!j || !j.expires_in || !j.expires_at) return r;
    var d = (j.expires_at - j.expires_in) * 1000 - Date.now();
    _posunHodin = Math.abs(d) > HODINY_MS ? d : 0;
    if (!_posunHodin) return r;
    j.expires_at = Math.floor(Date.now() / 1000) + j.expires_in;
    return new Response(JSON.stringify(j), { status: r.status, headers: { 'Content-Type': 'application/json' } });
  }).catch(function () { return r; });
}
// Uložené přihlášení z doby, kdy telefon ukazoval jiný čas: platnost delší, než server vůbec dává, není pravda → obnoví se hned.
(function () {
  try {
    var k = 'sb-' + new URL(SB_URL).hostname.split('.')[0] + '-auth-token', s = JSON.parse(localStorage.getItem(k) || 'null');
    if (!s || !s.expires_at || !s.expires_in || !s.access_token) return;
    if (s.expires_at - Date.now() / 1000 > s.expires_in + HODINY_MS / 1000) { s.expires_at = Math.floor(Date.now() / 1000) - 1; localStorage.setItem(k, JSON.stringify(s)); return; }
    var d = (JSON.parse(atob(s.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp - s.expires_at) * 1000;
    if (Math.abs(d) > HODINY_MS) _posunHodin = d;
  } catch (e) {}
})();
const sb = supabase.createClient(SB_URL, SB_KEY, { global: { fetch: _sbFetch } });
// Účet z relace uložené v prohlížeči, i když ji server ještě neobnovil. Do 2026-12-25 appka po dobu obnovy (pomalá síť i desítky vteřin)
// a po jejím nezdaru ukazovala SIGN IN, i když přihlášení v telefonu bylo — člověk se přihlašoval znovu.
function _ulozenyUcet() {
  try { var r = JSON.parse(localStorage.getItem(sb.auth.storageKey) || 'null'); return r && r.refresh_token && r.user && r.user.id ? r.user : null; }
  catch (e) { return null; }
}

// ─── STATE ──────────────────────────────────────────────
let lang           = APP.default_lang;
let activeChar     = null;
let currentUser    = null;
let relaceCeka     = false;     // účet známe z prohlížeče, server relaci ještě neobnovil → profil, deník a runa dne se načtou až po obnově (2026-12-25)
let startHotov     = false;     // INIT doběhl; úvodní obrazovka (runar-reader.html, html.uvod) čeká na _appkaHotova()
let ucetZnam       = false;     // jméno, tarif a počet čtení známe (z telefonu, nebo už ze serveru) → horní lišta se při načítání nemění
let ucetNacitan    = '';        // id účtu, který INIT už načítá — INITIAL_SESSION ho nenačte podruhé (2026-12-25)
let priznakyNacteny = false;    // příznaky testera dorazily (záleží na nich runa dne pod nápisem RÚNAR)
let userTier       = 'free';    // DB: free_trial | rune_seeker | standard | premium ('free' = výchozí před načtením profilu; 2026-10-09 opraven výčet)
let userCredits    = 0;         // credits_balance from user_profiles
let userFreeBalance = 0;        // free_balance: 1 at registration, no replenish (model B)
let userMonthUnits  = 0;        // month_units — jednotky předplatného spotřebované v měsíci month_key (píše jen server; počítadlo v menu)
let userMonthKey    = '';       // month_key — 'YYYY-MM' v UTC jako server (claude-proxy monthKey), ke kterému month_units patří
let userVoiceCount  = 0;        // voice_month_count — hlasy v měsíci voice_month_key (píše jen elevenlabs-proxy; počítadlo hlasů v menu)
let userVoiceKey    = '';       // voice_month_key — 'YYYY-MM' v UTC jako elevenlabs-proxy monthKey
let readerUser     = {};
let userGender     = 'hk';   // kk | kvk | hk (han, default) — how Runar addresses the seeker (IS)
let greetingShown  = false;     // show topbar greeting only once per session
// 2026-10-19 (vada 1 z průchodu appkou, CODE-read): okno se jménem se samo nabídne nejvýš jednou za načtení stránky — fetchUserProfile
// běží i po obnovení tokenu a po chybě, a „Continue without a name“ okno jen skrylo, takže se vracelo. Kdo ho přeskočil, tomu se
// samo už nenabídne (značka v prohlížeči na účet); jméno jde dál zadat v menu (openNamesEdit).
let namePromptOffered = false;
function _jmenoPreskoceno() { try { return !!currentUser && localStorage.getItem('runar_name_skip_' + currentUser.id) === '1'; } catch (e) { return false; } }
// Účet mladší 10 minut = právě založený (jedno místo pro jazyk účtu i pozdrav, §18).
function _novyUcet() { return !!(currentUser && currentUser.created_at && (Date.now() - Date.parse(currentUser.created_at) < 10 * 60 * 1000)); }
let userName       = '';        // JAK RUNAR OSLOVUJE — vypocteno v _resolveUserName(), nikdy nepsat primo
// Dve jmena (2026-09-12). `userName` zustava jedinym zdrojem osloveni (§12) a cte ho cela appka;
// tyhle tri drzi, z ceho se sklada. Rozbor jmena bere VZDY `norseName`, ne `userName`.
let profileName    = '';        // user_profiles.name — jmeno nebo prezdivka, cokoli
let norseName      = '';        // user_profiles.norse_name — severske jmeno, skutecne i vymyslene
let addressPref    = 'name';    // user_profiles.address_pref — 'name' | 'norse'
let isTester        = false;    // user_profiles.is_tester — tester account (explicit consent)
let analyticsOptOut = false;    // user_profiles.analytics_opt_out — user excluded readings from quality analysis
                                // Default true = dnesni chovani. Vypnuto: cteni skonci u tazene runy.
                                // Duvod + mereni (10/12 zaveru si brala cocka) -> RUNAR_EVAL_LOG.md 2026-09-10.
let testerConsentAt = null;     // user_profiles.tester_consent_at — when the tester accepted consent
let questionConsentAt = null;   // user_profiles.question_consent_at — souhlas s odesláním otázky (DECISIONS 2026-10-12 (7))
let profileLoaded   = false;    // fetchUserProfile dobehl (data aplikovana) — Tree tab drzi loading dokud false
let profileLoadFailed = false;  // načtení profilu selhalo i napodruhé — Životní runa a strom ukážou hlášku a „zkusit znovu“ (2026-10-12)
let readerRune     = null;
let readerTexts    = {};  // { en: {short,deep}, is: {short,deep} }
let pendingLang    = null;
let corrections    = [];

// 2026-10-10: zkušební počítadlo návštěvníka pryč (FREE_TRIAL_LIMIT, DELAY_TRIAL_END, getTrialCount/incTrialCount, ?reset_trial=1).
// Návštěvník čtení nedostane — proxy ho odmítá od 2026-08-02 a výzva k registraci přichází hned po tahu runy (DECISIONS 2026-10-10 (1));
// počítadlo se jen zapisovalo, nikdo ho nečetl. Vrátí-li se čtení pro návštěvníka (RUNAR_BACKLOG.md „Kontrola návštěvníka: co zbylo“
// bod 8), limit patří na server, ne do localStorage, které si každý smaže.
const FREE_REGISTERED_LIMIT = TIER_LIMITS.rune_seeker.onboarding;  // 1

// ─── TIMING CONSTANTS ───────────────────────────────────
const DELAY_NAME_PROMPT  = 1200; // ms after login before name prompt appears
const DELAY_PROFILE_RETRY = 1500; // ms před druhým pokusem o načtení profilu, když první selže (2026-10-12)
const DELAY_RELOAD       = 1200; // ms after sign-out before page reloads
const DELAY_TOAST_IN     =  200; // ms before toast slides in
const DURATION_TOAST     = 4700; // ms toast stays visible
const DELAY_FOCUS        =  100; // ms before input receives focus
const DELAY_SCROLL       =   80; // ms before scroll-into-view fires
const DELAY_ERROR_RESET  = 2000; // ms before error button text resets
const DURATION_SAVED     = 2500; // ms "saved" indicator stays visible


// Selhání (2026-10-12, nález CODE-read, owner „udělej i tu položku s načtením profilu“): Supabase chybu sítě nevyhodí, vrátí { error },
// a appka ji do té doby přešla jako prázdný profil — tvářila se, že je člověk nový: Životní runa se znovu ptala „When were you born?“
// i toho, kdo datum i hotové čtení má, pruh nad formulářem hlásil vyčerpané volné čtení i předplatiteli a vyskočila výzva ke jménu.
// Teď jeden druhý pokus; když selže i ten, hláška a „zkusit znovu“ (znovuNactiProfil) místo formulářů, bez výzvy ke jménu a bez
// upozornění na obnovu; po návratu sítě se zkusí samo. Žádný řádek (nový účet) není chyba — tam onboarding zůstává. Hlídá smoke ㊽ (F).
// Měkké smazání (2026-11-23): přihlásil se po žádosti o smazání → žádost zrušit a říct mu to. Bez tabulky / bez řádku nic.
async function _zrusZadostOSmazani() {
  try {
    if (!currentUser) return;
    const { data } = await sb.from('deletion_requests').select('requested_at').eq('user_id', currentUser.id).maybeSingle();
    if (!data) return;
    const prihlasen = Date.parse(currentUser.last_sign_in_at || '');
    if (!(prihlasen > Date.parse(data.requested_at))) return;   // relace z doby před žádostí — rozhodne noční úloha
    const { error } = await sb.from('deletion_requests').delete().eq('user_id', currentUser.id);
    if (!error) showToast(t('dam_cancelled'));
  } catch (e) { /* žádost zůstane, noční úloha ji podle přihlášení zruší */ }
}
async function fetchUserProfile(userId, _pokus) {
  if (!_pokus) _zrusZadostOSmazani();
  profileLoaded = false;
  profileLoadFailed = false;
  let chyba = null;
  try {
    const { data, error } = await sb.from('user_profiles')
      .select('tier, credits_balance, free_balance, month_units, month_key, voice_month_count, voice_month_key, name, norse_name, address_pref, lang, life_rune_number, life_rune_text, life_rune_lang, name_lore_text, name_lore_for, name_lore_count, dob_day, dob_month, dob_year, tree_name, tree_founded_at, founding_reading_id')
      .eq('id', userId)
      .maybeSingle();
    if (error) throw error;   // 2026-10-12: dřív se chyba přešla jako prázdný profil (viz výš)
    // Účet bez profilu (2026-12-31): zakládal se jen při přihlášení, a když to tehdy kvůli síti nevyšlo, nové spuštění appky ho bralo jako
    // načtený a prázdný: nula čtení a jméno ani datum se neuložily. Založit a načíst znovu; nejde-li to ani podruhé, appka to řekne.
    if (!data) { await upsertProfile(); throw new Error('profile row missing'); }
    if (data) {
      userTier    = data.tier            || 'rune_seeker';
      // Normalize legacy DB values → rune_seeker
      userTier = normalizeTier(userTier);
      // Admins always get full premium access for testing
      if (isAdmin(currentUser?.email)) userTier = 'premium';
      userCredits = data.credits_balance || 0;
      // Marker zalozeni stromu. Zapisuje VYHRADNE server (neni v klientskem
      // grantu) — klient ho jen cte, aby vedel, jestli nabidnout zalozeni.
      userTreeFounded = !!data.tree_founded_at;
      if (data.founding_reading_id && typeof _loadFoundingReading === 'function') {
        _loadFoundingReading(data.founding_reading_id);
      }
      // Zivotni runa dorazi az sem, takze brana Norn se musi prepocitat
      // POTOM — jinak zustanou skryte i tomu, kdo ji ma.
      if (typeof _syncNornsGate === 'function') _syncNornsGate();
      userFreeBalance = data.free_balance != null ? data.free_balance : 0;
      userMonthUnits  = data.month_units || 0;
      userMonthKey    = data.month_key   || '';
      userVoiceCount  = data.voice_month_count || 0;
      userVoiceKey    = data.voice_month_key   || '';
      if (typeof _askPoZmeneUctu === 'function') _askPoZmeneUctu();   // závoj Asku po přechodu na vyšší účet → pole s uloženou otázkou (2026-11-01)
      // Load life rune reading if stored
      if (data.life_rune_text) {
        _lifeRuneText = data.life_rune_text;
        _lifeRuneLang = data.life_rune_lang;
        _lifeRuneNum  = data.life_rune_number;
      }
      // Hotový rozbor jména (2026-12-30): do té doby se četl jen po chybě, takže po každém otevření zmizel a appka ho nabízela znovu.
      _nameLoreText  = data.name_lore_text || null;
      _nameLoreFor   = data.name_lore_for || null;
      _nameLoreCount = Number(data.name_lore_count || 0);
      // Load DOB from DB → Tree tab can find life rune without Reading form
      // 2026-10-09: stačí den a měsíc — rok se už nezadává (report 58a0c728). Uložený rok starých účtů se čte jen pro semínko stromu.
      if (data.dob_day && data.dob_month) {
        readerUser.d = data.dob_day;
        readerUser.m = data.dob_month;
        readerUser.y = data.dob_year || null;
        _datumUlozeno = true;
      } else {
        _datumUlozeno = false;
        if (!data.life_rune_text && readerUser.d && readerUser.m) _ulozDatum();   // zadané ještě před přihlášením (2026-12-30, runar-tree.js)
      }
      // Load tree name (single source: currentUser.tree_name) -> render edit/display state
      if (currentUser) currentUser.tree_name = data.tree_name || '';
      if (typeof _renderTreeNameState === 'function') _renderTreeNameState();
      // The Tree tab may already be on screen: this profile load is fire-and-forget, so a
      // slow connection lets updateTreeTab() run while readerUser.d is still empty — it draws
      // the "when were you born?" onboarding and, without this, never redraws. To the user
      // that reads as the app forgetting a life rune it actually has (Sigrún, iPhone, 3×).
      if ((activeAppTab === 'tree' || activeAppTab === 'liferune') && typeof updateTreeTab === 'function') updateTreeTab();   // + Lífsrúnin (2026-10-10)
      profileName = data.name            || '';
      norseName   = data.norse_name      || '';
      addressPref = data.address_pref === 'norse' ? 'norse' : 'name';
      _resolveUserName();
      userGender = localStorage.getItem('runar_gender') || 'hk';
      _updateGenderPills();
      // Cross-device gender — best-effort own query (address_gender column may not exist yet; never blocks profile load)
      sb.from('user_profiles').select('address_gender').eq('id', userId).maybeSingle()
        .then(function (r) { 
          var vDb = r && r.data && r.data.address_gender, tady = localStorage.getItem('runar_gender');
          if (!vDb) return;
          // právě založený účet nese výchozí hodnotu databáze, ne volbu: platí, co si člověk zvolil před přihlášením (2026-12-30, vzor jazyk níž)
          if (_novyUcet() && tady && tady !== vDb) { setGender(tady); return; }
          userGender = vDb; localStorage.setItem('runar_gender', userGender); _updateGenderPills(); })
        .catch(function () {});
      // 2026-10-12 (DECISIONS 2026-10-12 (7)): souhlas s odesláním otázky — vlastní dotaz, ať chybějící sloupec (než owner pustí SQL)
      // nerozbije příznaky testera níž. Bez odpovědi zůstane null → otázka se bez souhlasu nepošle (raději se zeptat než poslat).
      questionConsentAt = null;
      sb.from('user_profiles').select('question_consent_at').eq('id', userId).maybeSingle()
        .then(function (r) { if (r && r.data) questionConsentAt = r.data.question_consent_at || null; _syncPrivacyUI(); })
        .catch(function () {});
      // Privacy/tester flags — guarded (never blocks profile load). Drives opt-out toggle + tester consent.
      sb.from('user_profiles').select('is_tester, analytics_opt_out, tester_consent_at').eq('id', userId).maybeSingle()
        .then(function (r) {
          if (!r || !r.data) return;
          isTester        = !!r.data.is_tester;
          analyticsOptOut = !!r.data.analytics_opt_out;
          testerConsentAt = r.data.tester_consent_at || null;
          if (typeof _syncPrivacyUI === 'function') _syncPrivacyUI();
          if (typeof _maybeShowTesterConsent === 'function') _maybeShowTesterConsent();
          if (typeof updateDropdown === 'function') updateDropdown();   // 2026-10-11: strop hlasu v menu závisí na příznaku tester
          if (typeof _paintReportBtn === 'function') _paintReportBtn();   // 2026-10-15: vlajka jen testerům — příznak přijde až teď
          if (typeof _rodPaint === 'function') _rodPaint();   // 2026-11-15: runa dne je na zkoušku jen testerům — příznak přijde až teď
        })
        .catch(function () {})
        .then(function () { priznakyNacteny = true; ucetZnam = true; _pamatujUcet(); });
      // Restore language preference
      // Priority: localStorage (active user choice) > DB default
      // If localStorage has a lang that matches current lang → user chose it while logged out;
      // save it to DB instead of overriding with the DB default ('en').
      // 2026-10-10: appka startuje v IS, sloupec lang má v DB výchozí 'en' → účet mladší 10 minut (právě založený, žádnou vlastní
      // volbu v DB ještě nemá) přebírá jazyk, ve kterém se člověk přihlásil. Jinak by nového islandského testera přepnul do angličtiny.
      const novyUcet = _novyUcet();
      if (_jazykZnam(data.lang) && data.lang !== lang) {
        const localLang = localStorage.getItem('runar_lang');
        if ((localLang && localLang === lang) || novyUcet) {
          // User chose a language while logged out (or the account was just created) — persist to their profile, keep it
          _ulozJazykUctu(lang);
        } else {
          // DB has a meaningful preference (set on another device) — apply it
          lang = data.lang;
          applyLangToggle(lang);
          updateSidePanelLang();
          updateUIText();
        }
      }
      _ulozJazykUctu(lang, true);   // jazyk, ve kterém appka po přihlášení běží → user_metadata (šablona e-mailu s kódem)
    }
  } catch(e) { chyba = e; console.warn('fetchUserProfile:', e && e.message); }
  if (chyba) {
    if (!_pokus) {
      await new Promise(function (ok) { setTimeout(ok, DELAY_PROFILE_RETRY); });
      if (currentUser && currentUser.id === userId) return fetchUserProfile(userId, 1);
      return;
    }
    profileLoadFailed = true;
    if ((activeAppTab === 'tree' || activeAppTab === 'liferune') && typeof updateTreeTab === 'function') updateTreeTab();
    updateAuthUI();
    showToast(t('profile_load_err'));
    return;
  }
  profileLoaded = true;
  // Profil dobehl -> na Tree tabu prekresli (loading -> spravny stav: founding CTA / no-dob formular).
  if ((activeAppTab === 'tree' || activeAppTab === 'liferune') && typeof updateTreeTab === 'function') updateTreeTab();   // + Lífsrúnin (vlastní záložka od 2026-09-11; doplněno 2026-10-10)
  updateAuthUI();
  if (typeof rodPoProfilu === 'function') rodPoProfilu();   // jazyk účtu je známý až teď
  showTopbarGreeting();
  if (typeof _updateReadingForm === 'function') _updateReadingForm();
  _renewalNotice();   // až tady: tarif i jazyk účtu jsou načtené (jazyk se z DB obnovuje výš)
  // Ask for name if not set yet (delay so UI settles first) — jednou za načtení stránky a ne po „Continue without a name“ (2026-10-19)
  if (!userName && !namePromptOffered && !_jmenoPreskoceno()) { namePromptOffered = true; setTimeout(function () { _azBudeVolno(function () { if (!userName && currentUser) showNamePrompt(); }); }, DELAY_NAME_PROMPT); }
}

// „Zkusit znovu“ po selhaném načtení profilu (tlačítko v záložce Životní runa / strom) a samo po návratu sítě. 2026-10-12, viz fetchUserProfile.
function znovuNactiProfil() {
  if (!currentUser) return;
  profileLoadFailed = false;
  if ((activeAppTab === 'tree' || activeAppTab === 'liferune') && typeof updateTreeTab === 'function') updateTreeTab();   // zpět načítání
  fetchUserProfile(currentUser.id);
}
window.addEventListener('online', function () { if (profileLoadFailed && currentUser) znovuNactiProfil(); });

// Upozornění na obnovu měsíčních čtení (owner 2026-10-11: „apka by mohla dát vědět jednou po otevření, že se čtení obnovila“ →
// „2. ok“ = varianta a). Jednou na zařízení a účet, pamatuje si to prohlížeč — bez SQL; na druhém zařízení se ukáže znovu jednou.
// Jen předplatitel: Rune Seeker měsíční čtení nemá (TIERS.*.monthly_readings). Měsíc = UTC jako server (claude-proxy monthKey).
// První otevření na zařízení (žádný záznam) jen zapíše měsíc — nový předplatitel ani nové zařízení nic neobnovilo.
function _renewalNotice() {
  var T = TIERS[userTier];
  if (!currentUser || !T || !(T.monthly_readings > 0)) return;
  var k = 'runar_renew_' + currentUser.id, m = denServeru().slice(0, 7);
  try {
    var pred = localStorage.getItem(k);
    if (pred === m) return;
    localStorage.setItem(k, m);
    if (pred) showToast(t('renew_toast'), 5000);
  } catch (e) {}
}

async function upsertProfile() {
  if (!currentUser) return;
  try {
    // Insert row if it doesn't exist yet — all columns have DB defaults.
    // ignoreDuplicates: true → ON CONFLICT DO NOTHING (no overwrite of existing data)
    // If this fails the user is signed in with NO profile row and every later read returns
    // nothing — the loudest possible failure to hide. supabase-js does not throw, so check it.
    const _upRes = await sb.from('user_profiles')
      .upsert({ id: currentUser.id }, { onConflict: 'id', ignoreDuplicates: true });
    if (_upRes && _upRes.error) console.error('upsertProfile failed:', _upRes.error.message);
  } catch(e) { console.warn('upsertProfile:', e.message); }
}

// ─── DB: READINGS ────────────────────────────────────────
// Klíče úložiště prohlížeče, které appka už nečte — smažou se při startu, ať v prohlížeči nezůstávají data bez účelu
// (2026-10-12, CODE-tune; nalezeno při inventuře úložiště pro zásady soukromí):
//   treeLog           — recordTreeReading (23fc4d8, 2026-07-10, „free-solo“ strom) sem po každém vlastním čtení přidal runy,
//                       oblast a záměr. Strom od té doby čte čtení z databáze (runar-tree.js) a tenhle záznam nečetlo nic — jen rostl.
//   runar_trial_count — počítadlo zkušebního čtení návštěvníka, zrušené 2026-10-10 (523797a) bez úklidu.
// Účet, jak ho telefon viděl naposled (2026-12-25, owner: „apka se nacte a pak to vypada jako refresh a neco dalsiho se nacte a jeste
// jednou“). Do té doby stálo v liště „you“, za vteřiny naskočilo jméno s počtem a nakonec tlačítko runy dne, které posunulo text. Teď
// se ukáže hned a server ho jen potvrdí nebo opraví; o čtení a zůstatku rozhoduje dál jen server. Odhlášení ho smaže.
var UCET_KLIC = 'runar_ucet';
function _pamatujUcet() {
  if (!currentUser || !profileLoaded || !priznakyNacteny) return;
  try {
    localStorage.setItem(UCET_KLIC, JSON.stringify({ id: currentUser.id, tier: userTier, kredity: userCredits, volne: userFreeBalance,
      jednotky: userMonthUnits, mesic: userMonthKey, jmeno: profileName, norse: norseName, oslov: addressPref, tester: isTester }));
  } catch (e) {}
}
// Volá se všude, kde appka zjistí, že nikdo přihlášený není. Ne jen při SIGNED_OUT: neplatnou relaci (400) smaže supabase-js už uvnitř
// getSession, dřív než appka poslouchá, a jméno by v telefonu zůstalo (našla verify_prihlaseni_drzi F).
function _zapomenUcet() {
  ucetZnam = false;
  try { localStorage.removeItem(UCET_KLIC); } catch (e) {}
  userTier = 'free'; userCredits = 0; userFreeBalance = 0; userMonthUnits = 0; userMonthKey = '';
  profileName = ''; norseName = ''; isTester = false;
  _resolveUserName();
}
function _ucetZTelefonu() {
  var u = null;
  try { u = JSON.parse(localStorage.getItem(UCET_KLIC) || 'null'); } catch (e) {}
  if (!currentUser || !u || u.id !== currentUser.id) { _zapomenUcet(); return; }
  userTier = normalizeTier(u.tier || 'rune_seeker');
  userCredits = u.kredity || 0; userFreeBalance = u.volne || 0; userMonthUnits = u.jednotky || 0; userMonthKey = u.mesic || '';
  profileName = u.jmeno || ''; norseName = u.norse || ''; addressPref = u.oslov === 'norse' ? 'norse' : 'name';
  isTester = !!u.tester;
  _resolveUserName();
  ucetZnam = true;
}

var STARE_KLICE = ['treeLog', 'runar_trial_count'];
function _uklidStareKlice() {
  STARE_KLICE.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
}

// saveReading / saveSpreadReading REMOVED — the reading journal is now written
// SERVER-SIDE by claude-proxy (same request, right after the deduction — not one transaction), so a charged reading
// is always journaled even if the app is killed before the response arrives. The client
// sends the reading meta via callProxy(..., journal); the proxy composes + inserts it.

// Zůstatek a měsíční počítadla z DB do proměnných appky — do úložiště prohlížeče se nic neukládá (do 2026-10-12 tu stálo
// „Sync monthly count from DB → localStorage“).
// Refresh userFreeBalance z DB (free_balance: 1 při registraci, žádné doplnění — model B).
// Název zachován kvůli stabilitě call-sites; už není měsíční.
// 2026-10-11: čte i month_units/month_key — po čtení předplatitele tak počítadlo v menu (updateDropdown) ukáže nový zůstatek.
async function syncFreeBalance(userId) {
  _zustatekKdy = Date.now();
  try {
    const { data } = await sb.from('user_profiles')
      .select('tier, credits_balance, free_balance, month_units, month_key, voice_month_count, voice_month_key')
      .eq('id', userId)
      .maybeSingle();
    if (data && currentUser && currentUser.id === userId) {
      if (profileLoaded && !isAdmin(currentUser.email) && normalizeTier(data.tier || 'rune_seeker') !== userTier) { fetchUserProfile(userId); return; }   // jiný účet = celý profil
      userCredits     = data.credits_balance || 0;
      userFreeBalance = data.free_balance != null ? data.free_balance : 0;
      userMonthUnits  = data.month_units || 0;
      userMonthKey    = data.month_key   || '';
      userVoiceCount  = data.voice_month_count || 0;   // 2026-10-11: po hlasu se obnoví i počítadlo hlasů v menu
      userVoiceKey    = data.voice_month_key   || '';
      updateAuthUI();
    }
  } catch(e) { console.warn('syncFreeBalance:', e.message); }
}
// Appka v telefonu zůstává otevřená celé dny. Kredity nebo účet, které mezitím přibyly jinde (kód zadaný na počítači), po návratu neznala
// a dál tvrdila, že čtení nejsou (2026-12-31). Nejvýš jednou za minutu; nejde-li to, zůstane poslední známý stav.
var _zustatekKdy = 0;
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible' && currentUser && profileLoaded && Date.now() - _zustatekKdy > 60000) syncFreeBalance(currentUser.id);
});

// ─── LANGUAGE ────────────────────────────────────────────
function _jazykZnam(l) { return l === 'is' || l === 'en'; }   // z telefonu i z databáze může přijít cokoli
function setLang(l) {
  if (typeof _cteniBezi !== 'undefined' && _cteniBezi) {   // čtení se právě tvoří: přepne se, až doběhne (_drzJazyk, runar-reading.js)
    _jazykPoCteni = l === lang ? null : l;
    if (_jazykPoCteni) showToast(t('lang_po_cteni'), 5000);
    return;
  }
  if (l === lang) return;
  const outputVisible = document.getElementById('reader-output')?.style.display !== 'none';
  // Only the reading tab treats a language switch as "re-speak the reading". On
  // collection/journal/tree the user is browsing -> fall through so the visible
  // content re-renders in the new language (bug: collection rune popis stayed stale).
  // Návštěvník (2026-10-10): po tahu runy čtení nemá — okno „SPEAK AGAIN IN ICELANDIC? … uses one credit“ pro něj nedává smysl
  // (do té doby se mu ukázalo). Jazyk se přepne rovnou; kartu po tahu i hlavičku runy přepíše updateUIText.
  // Kdo na další čtení nemá (2026-12-30): okno by nabídlo něco, co server odmítne. Jazyk se přepne a čtení zůstane v tom, ve kterém vzniklo.
  if (activeAppTab === 'reading' && outputVisible && readerRune && currentUser && _rtNyni().short && (readerTexts[l] || !lacksCredits(SPREAD_COSTS.single.credits))) {
    if (readerTexts[l]) {
      _nastavJazyk(l); showCachedReading(l); updateUIText(); updateSidePanel(); buildPills();
      if (typeof _rodPushKresli === 'function') _rodPushKresli(); if (typeof _rodJazyk === 'function') _rodJazyk();   // runa dne v novém jazyce (2026-12-05)
    } else {
      pendingLang = l; openLangSwitchModal(l); applyLangToggle(lang);
    }
    return;
  }
  _nastavJazyk(l); updateUIText(); updateSidePanel(); buildPills();
  // Silently keep any existing reading's cached text on the current language so a
  // later return to the reading tab is consistent (no credit spent, no modal).
  if (readerRune && readerTexts[l]) showCachedReading(l);
  // 2026-12-26: čtení zůstává i po odchodu na jinou obrazovku. Přepne-li tam člověk jazyk a čtení v něm není, vrátí se formulář (jako do té
  // doby při každém odchodu) — hlas a Ask by jinak pracovaly s textem v jiném jazyce, než ve kterém appka mluví. Uložené čtení je v deníku.
  // Čtení pro někoho jiného v deníku není (nemá id): zůstane, jak je, i s hlasem a Askem ve svém jazyce (_rtNyni, 2027-01-02).
  else if (activeAppTab !== 'reading' && Object.keys(readerTexts).length && _rtNyni().id) {
    _resetReadingTab();
    document.getElementById('reader-rune-card').style.display = 'none';
    document.getElementById('reader-setup').style.display = 'block';
  }
  if (document.getElementById('reader-rune-card').style.display !== 'none') buildGrid();
  if (typeof rodJazykMrizky === 'function') rodJazykMrizky();   // rozdělaný tah runy dne: jména run v novém jazyce
  _mrizkyVejdi();   // islandsky je mřížka vyšší (význam pod jménem)
  // Refresh collection if open
  if (activeAppTab === 'collection') {
    loadCollection();
    if (activeCollRune) loadCollAudio(l);
  }
  // Životní runa (od 2026-09-11 vlastní záložka): texty kreslí updateTreeTab, updateUIText je nepřepíše — po přepnutí jazyka tu
  // zůstávala předchozí řeč (2026-10-10, kontrola návštěvníka: v EN „Skráðu þig til að lesa hvað þessi rún ber.“ a tlačítko IS).
  if (activeAppTab === 'liferune' && typeof updateTreeTab === 'function') updateTreeTab();
  // Deník (2026-10-11, procházka CODE-read): po přepnutí jazyka zůstával v předchozí řeči — prekresliDenik v runar-journal.js.
  if (activeAppTab === 'journal' && typeof prekresliDenik === 'function') prekresliDenik();
  // Upozornění na runu dne (2026-11-18): tlačítko i uložený text upozornění v novém jazyce (runar-runa-dne.js).
  if (typeof _rodPushKresli === 'function') _rodPushKresli(); if (typeof _rodJazyk === 'function') _rodJazyk();   // runa dne v novém jazyce (2026-12-05)
}

// Jazyk appky se mění a ukládá tady najednou (2026-12-30). Do té doby se volba uložila do telefonu i k účtu dřív, než se člověk rozhodl v okně
// „mluvit znovu“: odmítl, appka zůstala v původním jazyce a po dalším otevření byla v tom, který odmítl.
function _nastavJazyk(l) {
  lang = l; applyLangToggle(l);
  try { localStorage.setItem('runar_lang', l); } catch (e) {}   // plné úložiště: jazyk platí i tak, k účtu se uloží níž (2026-12-30)
  _ulozJazykUctu(l);
}
function applyLangToggle(l) {
  const enBtn = document.getElementById('sp-btn-en');
  const isBtn = document.getElementById('sp-btn-is');
  if (enBtn) _vyber(enBtn, l === 'en');
  if (isBtn) _vyber(isBtn, l === 'is');
}

// Jazyk účtu — JEDINÉ místo zápisu. Zdroj pravdy je user_profiles.lang; user_metadata.lang je jeho kopie JEN pro šablonu e-mailu
// s přihlašovacím kódem (supabase/templates/prihlaseni-kod.html): šablona Supabase vidí user_metadata, naše tabulky ne.
// 2026-10-10, KUKY: „e-mail přijde uživateli podle jeho mutace v apce“. Bez kopie chodí kód dvojjazyčně. jenMeta = profil nechat.
function _ulozJazykUctu(l, jenMeta) {
  if (!currentUser) return;
  if (!jenMeta) sb.from('user_profiles').update({ lang: l }).eq('id', currentUser.id)
    .then(r => { if (r && r.error) console.error('persist lang failed:', r.error.message); });
  const meta = currentUser.user_metadata || {};
  if (meta.lang !== l) sb.auth.updateUser({ data: { lang: l } })
    .then(r => { if (r && r.error) console.warn('lang → user_metadata failed:', r.error.message); });
}

// ─── ADDRESS GENDER (modern Icelandic: kk / kvk / hk=han) ────────────────
function setGender(g) {
  if (g !== 'kk' && g !== 'kvk' && g !== 'hk') g = 'hk';
  userGender = g;
  try { localStorage.setItem('runar_gender', g); } catch (e) {}
  if (currentUser) sb.from('user_profiles').update({ address_gender: g }).eq('id', currentUser.id).then(r => {
    if (!r || !r.error) return;
    console.error('persist gender failed:', r.error.message);
    showToast(t('err_save_failed'));
  });
  _updateGenderPills();
}
function _updateGenderPills() {
  var sets = { kk: ['fg-kk'], kvk: ['fg-kvk'], hk: ['fg-hk'] };
  Object.keys(sets).forEach(function (k) {
    sets[k].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) _vyber(el, userGender === k);
    });
  });
}
function _updateGenderVisibility() {
  var show = (lang === 'is');
  var row = document.getElementById('setup-gender-row');
  if (row) row.style.display = show ? 'block' : 'none';
  var flbl = document.getElementById('setup-gender-lbl');
  if (flbl) flbl.textContent = t('sp_gender_lbl');
}

// Okno „mluvit znovu v jiném jazyce“ — jen u single čtení (u výkladu je readerRune prázdný a setLang okno neotevře). 2026-10-11: texty
// z UI_TEXT v jazyce, ve kterém člověk právě čte (do té doby natvrdo anglicky i v islandské appce), cena z SPREAD_COSTS jednotkou z VOCAB
// (do té doby „uses one credit“ i pro předplatitele a testera, kteří platí jednotkou čtení) — procházka CODE-read. Hlídá smoke ㊽ a ㊾.
function openLangSwitchModal(tl) {
  const jmeno = (l) => t('lang_in_' + l);
  const cena = vn('cast', SPREAD_COSTS.single.credits, lang);
  document.getElementById('lsm-title').textContent   = tp('lsm_title', { language: jmeno(tl).toUpperCase() });
  document.getElementById('lsm-body').textContent    = tp('lsm_body', { language: jmeno(tl), casts: cena });
  document.getElementById('lsm-confirm').textContent = tp('lsm_confirm', { language: jmeno(tl).toUpperCase() });
  document.getElementById('lsm-cancel').textContent  = tp('lsm_cancel', { language: jmeno(lang).toUpperCase() });
  document.getElementById('lsm-cost').textContent    = cena.toUpperCase();
  document.getElementById('lang-switch-modal').classList.add('open');
}
function cancelLangSwitch() {
  pendingLang = null;
  document.getElementById('lang-switch-modal').classList.remove('open');
  applyLangToggle(lang);
}
async function confirmLangSwitch() {
  document.getElementById('lang-switch-modal').classList.remove('open');
  if (!pendingLang) return;
  const puvodni = lang, novy = pendingLang, texty = readerTexts; pendingLang = null;
  _nastavJazyk(novy); updateUIText(); updateSidePanel(); buildPills();
  if (typeof _rodPushKresli === 'function') _rodPushKresli(); if (typeof _rodJazyk === 'function') _rodJazyk();   // runa dne v novém jazyce (2026-12-05)
  const chyba = await _drzJazyk(_generateReading);
  // Nové čtení nevzniklo (2026-12-30): zpátky to, které člověk měl před sebou, i s jazykem. Do té doby zůstala obrazovka prázdná.
  if (chyba && readerTexts === texty && !texty[novy] && texty[puvodni]) {
    if (lang === novy) setLang(puvodni);
    setSt('st-reader', _readingErrMsg(chyba), 'err');
  }
}
// Vrátí na obrazovku celé čtení v jazyce l: text, hlavičku, myšlenku i výměny v Asku (2026-12-30). Do té doby se vrátil jen text a pod ním
// zůstala myšlenka a Ask čtení v druhém jazyce; otázka pak šla k jinému čtení, než které člověk viděl.
function showCachedReading(l) {
  const cached = readerTexts[l];
  if (!cached) return;
  _lastReadingId = cached.id || null; _voiceTicket = cached.voice || null;
  if (cached.gen) _lastGen = cached.gen;
  if (cached.hdr) { _hdr = cached.hdr; _paintReadingHeader(); }
  // Výklad má vlastní okno (o.outId); #out-short je u výkladu skrytý — do 2026-09-23 sem šel i text výkladu
  // a okno výkladu zůstalo po přepnutí jazyka ve starém jazyce.
  var _outId = (typeof _hdr !== 'undefined' && _hdr && !_hdr.single && _hdr.outId) ? _hdr.outId : 'out-short';
  document.getElementById(_outId).textContent = cached.short;
  document.getElementById('out-deep').textContent  = cached.deep || '';
  if (cached.segs) { _lastSegs = cached.segs; _renderSegments(_outId, cached.segs); }
  _paintThought(_outId, cached.thought);
  _showAsk(); _askObnov(cached.log);
  svickaStop('cap');
  setSt('st-voice', '');
  // Hlas jde po návratu pustit znovu: který už dorazil, drží čtení samo (generateVoice). Do 2026-12-31 tu
  // zůstalo vypnuté „RÚNAR HAS SPOKEN“, i když hlas dorazil až po přepnutí jazyka a člověk ho neslyšel.
  _hlasMisto(_hlasSmi);
}

// ─── UI TEXT ─────────────────────────────────────────────
// t() bydlí v runar-utils.js. 2026-10-10 odsud pryč druhá, stejná kopie (app.js se načítá později, takže přebíjela tu z utils — dvě
// místa téhož, §20) a prázdné _initPrivacyBanner / _updatePrivacyBannerText / dismissPrivacyBanner: prázdné byly od rozdělení
// HTML (89c8e18), banner soukromí appka nemá.

function displayName() {
  if (userName) return userName;
  if (currentUser) return t('name_you');          // §12; 2026-10-10 z UI_TEXT (dřív natvrdo)
  return tierLabel('free_trial', lang);             // jméno tieru z TIERS (§15) — Visitor / Gestur
}

function _pozdrav() { return t(!currentUser || _novyUcet() ? 'greet_hello' : 'greet_again'); }   // 2026-12-30: jedno místo i pro přepnutí jazyka (updateUIText)
function showTopbarGreeting() {
  if (greetingShown) return;
  greetingShown = true;
  const el = document.getElementById('topbar-greeting');
  if (!el) return;
  // 2026-10-10 (KUKY, hlášení 26cac032: „Hláška good to see you again může být asi beze jména… v horní liště, kde se objevuje,
  // je i jméno uživatele stále viditelné“): pozdrav bez jména — jméno stojí hned vedle (auth-user-label). Do té doby {name}
  // (u návštěvníka jméno tieru „Visitor“).
  // 2026-10-19 (vada 4 z průchodu appkou): „again“ dostával i úplně nový účet — každý přihlášený má tier, takže byl „returning“.
  el.textContent = _pozdrav();
  // 2026-10-28 (owner: „jméno může být jakékoli délky“): na telefonu dlouhé jméno pozdrav smrskne na „G…“ nalepené na RÚNAR —
  // nevejde-li se celý, neukáže se (jméno vedle stojí tak jako tak).
  // 2026-12-26 (DECISIONS 2026-12-26 (2)): po dobu pozdravu mu nápis RÚNAR uvolní místo, měří se až bez něj — jinak se islandský pozdrav
  // na 360 a 390 px neukázal nikdy.
  const lista = el.closest('.topbar');
  setTimeout(() => {
    lista.classList.add('zdravi');
    if (el.scrollWidth <= el.clientWidth + 1) el.classList.add('show'); else lista.classList.remove('zdravi');
  }, DELAY_TOAST_IN);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => lista.classList.remove('zdravi'), 700); }, DURATION_TOAST);
}

// 2026-10-09 (KUKY): showHeroGreeting pryč — pozdrav pod Rúnarem opakoval ten z horní lišty (showTopbarGreeting) a odsouval
// proužek dolů ke čtení (#hero-down) z první obrazovky.

// ── NAME PROMPT ──────────────────────────────────────────
// ── DVE JMENA (2026-09-12) ─────────────────────────────────────────────────
// Jedno misto, ktere rozhoduje osloveni. Kdo ma vyplnene jen jedno jmeno, je osloven tim jednim
// bez ohledu na volbu — volba dava smysl az mezi dvema.
function _resolveUserName() {
  userName = (addressPref === 'norse' && norseName) ? norseName : (profileName || norseName || '');
}

var _nameEditMode = false;
var _namePrefDraft = 'name';

// `edit` = otevreno z nastaveni / ze zalozky zivotni runy (predvyplnene, tlacitka ULOZIT a ZRUSIT).
// Bez `edit` = prvni prihlaseni (prazdne, „pokracovat bez jmena").
// Texty okna — JEDINE misto. Vola ho showNamePrompt i jazykovy updater; zna rezim uprav,
// takze prepnuti jazyka uz neprepise „zrusit" na „pokracovat bez jmena". Hodnoty poli nesaha.
function _nameModalTexts() {
  setText('name-card-title', t('name_modal_title'));
  setText('name-card-sub', t('name_modal_sub'));
  setText('name-norse-lbl', t('name_modal_norse_lbl'));
  setText('name-norse-hint', t('name_modal_norse_hint'));
  setText('name-name-lbl', t('name_modal_name_lbl'));
  setText('name-call-lbl', t('name_modal_call_lbl'));
  setText('name-call-norse', t('name_modal_call_norse'));
  setText('name-call-name', t('name_modal_call_name'));
  setText('name-card-btn', _nameEditMode ? t('save_btn') : t('name_modal_btn'));
  setText('name-prompt-skip', _nameEditMode ? t('cancel_btn') : t('name_modal_skip'));
  const nIn = document.getElementById('name-norse-input');
  const pIn = document.getElementById('name-prompt-input');
  if (nIn) nIn.placeholder = t('name_modal_norse_ph');
  if (pIn) pIn.placeholder = t('name_modal_ph');
}

// Okno, které appka otevírá SAMA (jméno po přihlášení, souhlas testera), počká, až žádné jiné okno nebude otevřené.
// Vada 3 z průchodu appkou (docs/zdroje/2026-10-19-pruchod-appkou.md): „Where to start“ na okno se jménem čekalo, ale obráceně ne —
// profil, který doběhl až po „Where to start“, otevřel okno se jménem přes něj. Okno otevřené ťuknutím (úprava jména) nečeká.
function _azBudeVolno(fn, _pokus) {
  if (document.querySelector('.modal-overlay.open')) { if ((_pokus || 0) < 40) setTimeout(function () { _azBudeVolno(fn, (_pokus || 0) + 1); }, 1500); return; }
  fn();
}
function showNamePrompt(edit) {
  const ov = document.getElementById('name-overlay');
  if (!ov) return;
  _nameEditMode = !!edit;
  const nIn = document.getElementById('name-norse-input');
  const pIn = document.getElementById('name-prompt-input');
  _nameModalTexts();
  if (nIn) nIn.value = _nameEditMode ? norseName : '';
  if (pIn) pIn.value = _nameEditMode ? profileName : '';
  setNamePref(_nameEditMode ? addressPref : 'name');
  _nameModalSync();
  ov.classList.add('open');   // 2026-10-20: .modal-overlay jako ostatní okna (dřív vlastní .name-overlay se style.display)
  setTimeout(() => nIn && nIn.focus(), DELAY_FOCUS);
}

function setNamePref(p) {
  _namePrefDraft = (p === 'norse') ? 'norse' : 'name';
  const a = document.getElementById('name-call-norse');
  const b = document.getElementById('name-call-name');
  if (a) _vyber(a, _namePrefDraft === 'norse');
  if (b) _vyber(b, _namePrefDraft === 'name');
}

// Volba osloveni se ukaze, az kdyz jsou vyplnena OBE jmena — s jednim neni z ceho vybirat.
function _nameModalSync() {
  const n = (document.getElementById('name-norse-input') || {}).value || '';
  const p = (document.getElementById('name-prompt-input') || {}).value || '';
  const row = document.getElementById('name-call-row');
  if (row) row.hidden = !(n.trim() && p.trim());
}

async function saveName() {
  const nIn = document.getElementById('name-norse-input');
  const pIn = document.getElementById('name-prompt-input');
  const nVal = nIn ? nIn.value.trim() : '';
  const pVal = pIn ? pIn.value.trim() : '';
  if (!nVal && !pVal) { (nIn || pIn) && (nIn || pIn).focus(); return; }
  const pref = (nVal && pVal) ? _namePrefDraft : (nVal ? 'norse' : 'name');
  // Napřed uložit, pak ukázat (2026-12-30). Do té doby se okno zavřelo i po nezdaru, appka jméno chvíli ukazovala a po dalším otevření bylo pryč.
  const tl = document.getElementById('name-card-btn'), uid = currentUser && currentUser.id;
  if (!uid || (tl && tl.disabled)) return;
  if (tl) tl.disabled = true;
  let chyba = null;
  try {
    const r = await sb.from('user_profiles')
      .update({ name: pVal || null, norse_name: nVal || null, address_pref: pref })
      .eq('id', uid).select('id');
    chyba = r.error || (r.data && r.data.length ? null : { message: 'no row' });
  } catch (e) { chyba = e; }
  finally { if (tl) tl.disabled = false; }
  if (!currentUser || currentUser.id !== uid) return;   // mezitím odhlášení nebo jiný účet
  if (chyba) {   // okno i zadání zůstanou
    console.error('persist name failed:', chyba.message);
    showToast(t('err_save_failed')); return;
  }
  profileName = pVal;
  norseName   = nVal;
  addressPref = pref;
  _resolveUserName();
  document.getElementById('name-overlay').classList.remove('open');
  // Update label + greetings
  const lbl = document.getElementById('auth-user-label');
  if (lbl) lbl.textContent = userName;
  updateDropdown();
  greetingShown = false;
  showTopbarGreeting();
  if (typeof _updateReadingForm === 'function') _updateReadingForm();
  if (typeof _renderNameLore === 'function') _renderNameLore();
}

function skipName() {
  document.getElementById('name-overlay').classList.remove('open');
  // 2026-10-19: volba platí — okno se samo už nenabídne (jen v režimu prvního zadání, ne při úpravě z menu)
  if (!_nameEditMode && currentUser) { try { localStorage.setItem('runar_name_skip_' + currentUser.id, '1'); } catch (e) {} }
}

// Z nastaveni i ze zalozky zivotni runy — obe cesty otviraji TOTEZ okno (§18, zadna druha kopie).
function openNamesEdit() {
  if (!currentUser) return;
  if (!profileLoaded && !ucetZnam) {   // jména ještě nedorazila: prázdné okno by uložením smazalo severské jméno (2026-12-30)
    if (profileLoadFailed) { showToast(t('profile_load_err')); znovuNactiProfil(); return; }
    setTimeout(openNamesEdit, 300);
    return;
  }
  const sp = document.getElementById('side-panel');
  if (sp && sp.classList.contains('open') && typeof closeSidePanel === 'function') closeSidePanel();
  showNamePrompt(true);
}

// ── SIDE PANEL ACCOUNT ───────────────────────────────────
// Tier display name (UPPER) from TIERS config — §8, nikdy nehardcodovat
function _tierName(id) {
  var ti = TIERS[id] || {};
  return { en: (ti.label || id).toUpperCase(),
           is: (ti.label_is || ti.label || id).toUpperCase() };
}
// ── Privacy / analytics opt-out + tester consent ────────────────────────────
// Legitimate-interest model: readings help improve quality by default; the user can
// opt out here (no popup for normal users). See RUNAR_PRIVACY.md.
function _syncPrivacyUI() {
  var sec = document.getElementById('sp-privacy-settings');
  if (sec) sec.style.display = currentUser ? 'block' : 'none';
  var cb = document.getElementById('sp-optout-toggle');
  if (cb) cb.checked = !analyticsOptOut;   // checked = "use my readings" (opted IN)
  // souhlas s odesláním otázek: řádek jen se souhlasem — odškrtnutí ho odvolá (udělit jde u pole otázky, DECISIONS 2026-10-12 (7))
  var qr = document.getElementById('sp-qconsent-row');
  if (qr) qr.style.display = (currentUser && questionConsentAt) ? '' : 'none';
  var qc = document.getElementById('sp-qconsent-toggle'); if (qc) qc.checked = !!questionConsentAt;
}

// Checkbox checked = keep helping (opted in); unchecked = opt out.
// Přepínač, který se ukládá, je do odpovědi vypnutý (2027-01-02, tady i u souhlasů s otázkou a upozornění): na pomalé síti druhé ťuknutí poslalo
// opačnou volbu, a když zápisy dorazily v jiném pořadí, databáze držela něco jiného, než appka ukazovala.
async function onOptOutToggle(cb) { cb.disabled = true; try { await setAnalyticsOptOut(!cb.checked); } finally { cb.disabled = false; } }
// 2026-09-25: přepínač čočky životní runy odešel (onLifeLensToggle · setLifeRuneInReadings · _syncLifeLensUI) — čočka vypnutá,
// životní runa jen na dotaz v Asku (KUKY). Důvod u _lensContext v runar-character.js (RUNAR_DECISIONS 2026-09-25 (7)).

async function setAnalyticsOptOut(optOut) {
  if (!currentUser) return;
  var prev = analyticsOptOut;
  analyticsOptOut = !!optOut;
  try {
    var r = await sb.from('user_profiles').update({ analytics_opt_out: analyticsOptOut }).eq('id', currentUser.id).select('id');
    if (r.error) throw r.error;
    if (!r.data || !r.data.length) throw new Error('0 rows');   // volba o soukromí se nesmí hlásit jako uložená, když se nezapsala (2026-12-29)
    if (typeof showToast === 'function') showToast(analyticsOptOut ? t('optout_saved_off') : t('optout_saved_on'), 'ok');
  } catch (e) {
    analyticsOptOut = prev;                 // revert on failure
    _syncPrivacyUI();
    if (typeof showToast === 'function') showToast(t('optout_err'), 'err');
  }
}

// Tester consent modal — shows once for a tester account that has not consented yet.
// Consent is freely given: the modal can be dismissed (re-shows next login until accepted).
// Jednou za načtení stránky (vada 2 z průchodu 2026-10-19): profil se načítá znovu po obnovení tokenu i po čtení a ✕ tak okno
// vracelo uprostřed práce. A nevyskočí přes jiné okno (_azBudeVolno).
var _tcmNabidnuto = false;
function _maybeShowTesterConsent() {
  if (!currentUser || !isTester || testerConsentAt || _tcmNabidnuto) return;
  var m = document.getElementById('tester-consent-modal');
  if (!m) return;
  _tcmNabidnuto = true;
  _azBudeVolno(function () { if (currentUser && isTester && !testerConsentAt) _tcmOtevri(m); });
}
function _tcmOtevri(m) {
  setText('tcm-title', t('tcm_title'));
  setText('tcm-body',  t('tcm_body'));
  setText('tcm-agree', t('tcm_agree'));
  m.classList.add('open');
}
function closeTesterConsent() {
  var m = document.getElementById('tester-consent-modal');
  if (m) m.classList.remove('open');
}
async function acceptTesterConsent() {
  if (!currentUser) { closeTesterConsent(); return; }
  var stamp = new Date().toISOString();
  try {
    var r = await sb.from('user_profiles').update({ tester_consent_at: stamp }).eq('id', currentUser.id).select('id');
    if (r.error) throw r.error;
    if (!r.data || !r.data.length) throw new Error('0 rows');
    testerConsentAt = stamp;
    closeTesterConsent();
  } catch (e) {
    if (typeof showToast === 'function') showToast(t('optout_err'), 'err');
  }
}

// ── Souhlas s odesláním otázky (DECISIONS 2026-10-12 (7), krok 2) ─────────────────────────────────────────────────────────────────
// Volná otázka (formulář čtení i Ask) může nést zdraví a jiné citlivé údaje (čl. 9 GDPR): k OpenAI jde a ukládá se jen s výslovným
// souhlasem, který zároveň potvrdí věk 13+. Testeři ho dali v souhlasu testerů. Udělit jde jen zaškrtnutím u pole (celý text
// souhlasu), odvolat v menu (Privacy). Brány jsou dvě: startReading a askRunar (runar-reading.js).
function _needsQuestionConsent() {
  return !!currentUser && !questionConsentAt && !(isTester && testerConsentAt);
}
function _showQuestionConsent(pole) {
  var box = document.getElementById('q-consent'); if (!box || !pole) return;
  var kotva = (pole.id === 'ask-input') ? (document.getElementById('ask-input-wrap') || pole) : pole;
  if (kotva.nextElementSibling !== box) kotva.after(box);
  setText('q-consent-lbl', t('qconsent_lbl'));
  var cb = document.getElementById('q-consent-cb'); if (cb) cb.checked = false;
  box.style.display = '';
}
function _hideQuestionConsent() { var box = document.getElementById('q-consent'); if (box) box.style.display = 'none'; }
function _qConsentOnInput(pole) { if (pole && pole.value.trim() && _needsQuestionConsent()) _showQuestionConsent(pole); }
// .select('id') — RLS by jinak tiše zapsala nula řádků a appka by souhlas hlásila jako uložený
async function onQuestionConsent(cb) {
  if (!cb.checked) return;
  if (!currentUser) { cb.checked = false; return; }
  cb.disabled = true;
  var stamp = new Date().toISOString();
  try {
    var r = await sb.from('user_profiles').update({ question_consent_at: stamp }).eq('id', currentUser.id).select('id');
    if (r.error) throw r.error;
    if (!r.data || !r.data.length) throw new Error('0 rows');
    questionConsentAt = stamp;
    _hideQuestionConsent(); setSt('st-setup', ''); setSt('ask-status', '');
    _syncPrivacyUI();
    showToast(t('qconsent_saved'), 'ok');
  } catch (e) { cb.checked = false; showToast(t('optout_err'), 'err'); }
  finally { cb.disabled = false; }
}
async function onQuestionConsentToggle(cb) {
  if (cb.checked || !currentUser) return;
  cb.disabled = true;
  try {
    var r = await sb.from('user_profiles').update({ question_consent_at: null }).eq('id', currentUser.id).select('id');
    if (r.error) throw r.error;
    if (!r.data || !r.data.length) throw new Error('0 rows');
    questionConsentAt = null;
    // otázka už zachycená k rozdělanému čtení (druhý tah, kontext Asku) se po odvolání taky nepošle
    if (readerUser) readerUser.question = '';
    _syncPrivacyUI();
    showToast(t('qconsent_withdrawn'), 'ok');
  } catch (e) { cb.checked = true; showToast(t('optout_err'), 'err'); }
  finally { cb.disabled = false; }
}

function updateSidePanel() {
  if (!document.getElementById('side-panel')) return;
  _updateInstallBtn();
  // 2026-10-19 (DECISIONS 2026-10-19 (9)): návštěvník účet nemá → bez nadpisu „YOUR ACCOUNT“ (visibility, ať ✕ zůstane vpravo) a s přihlášením.
  setText('sp-tier-header', t('sp_menu_title'));   // 2026-10-27: nadpis MENU / VALMYND (účet je v nabídce pod jménem)
  setText('sp-signin-btn', t('sign_in_btn'));
  const _spIn = document.getElementById('sp-signin');
  if (_spIn) _spIn.style.display = currentUser ? 'none' : 'block';
  // Side panel navigation links — switch with language
  _spText('sp-guide-link',   t('sp_guide_link'));
  setText('sp-higher-lbl',   t('sp_higher_path'));
  _spText('sp-install-btn', t('sp_install_btn'));
  setText('sp-privacy-txt', t('sp_privacy_link'));   // § je v HTML: klíč sdílí patička webu
  // 2026-10-15 „Send Rúnar a line“ (owner „8. ano“): přihlášený otevře okno (openLine), návštěvník má odkaz na e-mail (bod 5).
  _spText('sp-line-btn', t('line_menu'));
  _spText('sp-line-mail', t('line_menu_visitor'));
  // 2026-10-28: Instagram a web — adresy z configu; v Google Play skryté (vedou k nákupu, ㊐)
  var _play = _journeyProstredi() === 'play', _ig = document.getElementById('sp-instagram'), _web = document.getElementById('sp-web');
  if (_ig) { _ig.style.display = (!_play && typeof RUNAR_INSTAGRAM_URL === 'string' && RUNAR_INSTAGRAM_URL) ? 'block' : 'none'; if (typeof RUNAR_INSTAGRAM_URL === 'string') _ig.href = RUNAR_INSTAGRAM_URL; }
  setText('sp-instagram-txt', t('sp_instagram'));
  if (_web) { _web.style.display = (!_play && typeof RUNAR_HOME_URL === 'string' && RUNAR_HOME_URL) ? 'block' : 'none';
    if (typeof RUNAR_HOME_URL === 'string' && RUNAR_HOME_URL) { _web.href = RUNAR_HOME_URL; setText('sp-web-txt', t('sp_web_lbl'));   /* 2026-11-19: krátce, ať se vejde vedle Instagramu (FOLLOW) */ } }
  // 2026-11-19: štítky skupin menu; FOLLOW zmizí celá, když jsou Instagram i web skryté (Google Play)
  setText('sp-help-lbl', t('sp_help_lbl'));
  setText('sp-follow-lbl', t('sp_follow_lbl'));
  var _fol = document.getElementById('sp-follow');
  if (_fol) _fol.style.display = ((_ig && _ig.style.display !== 'none') || (_web && _web.style.display !== 'none')) ? '' : 'none';
  const lineBtn = document.getElementById('sp-line-btn'), lineMail = document.getElementById('sp-line-mail');
  if (lineBtn) lineBtn.style.display = currentUser ? 'block' : 'none';
  if (lineMail) lineMail.style.display = currentUser ? 'none' : 'block';
  // Render current tier + higher path (PANEL_TIERS — single source of truth)
  _renderYourPath();
  // 2026-10-27 (owner: „chci upgrade your journey zpět do menu. Také bude na dvou místech“): přihlášený má UPGRADE YOUR JOURNEY v menu
  // i pod jménem — v menu vždy, jako pod jménem (otevře okno cesty). Název účtu s šipkou jen pod jménem.
  // 2026-11-19 (owner „upgrade your journey je u účtu, tak to asi necháme jen tam. a v menu nebude“; dřív 2026-10-27 „bude na dvou
  // místech“): přihlášený má cestu dál jen pod jménem → sekce cesty v menu pryč. Návštěvník (účet nemá) ji v menu má dál.
  var _ps = document.getElementById('sp-path-section');
  if (_ps) _ps.style.display = currentUser ? 'none' : '';
  if (!currentUser) { var _ct = document.getElementById('sp-curr-toggle'); if (_ct) _ct.style.display = ''; }

  // Show/hide session + danger + personal actions sections
  const dangerEl  = document.getElementById('sp-danger');
  var privEl = document.getElementById('sp-privacy-settings');
  if (!currentUser) {
    if (dangerEl)  dangerEl.style.display  = 'none';
    if (privEl)    privEl.style.display    = 'none';
    setText('sp-privacy-lbl', t('sp_privacy_settings_lbl'));   // štítek a zásady vidí i návštěvník (2026-10-28)
    var _admN = document.getElementById('sp-admin'); if (_admN) _admN.style.display = 'none';
    return;
  }
  if (privEl) {
    privEl.style.display = 'block';
    setText('sp-privacy-lbl', t('sp_privacy_settings_lbl'));
    setText('sp-optout-label', t('optout_label'));
    setText('sp-qconsent-label', t('sp_qconsent_lbl'));
    _syncPrivacyUI();
  }
  if (dangerEl)  dangerEl.style.display  = 'block';

  // Admin link
  const adminSec = document.getElementById('sp-admin');   // 2026-10-27: admin sekce se štítkem ADMIN
  if (adminSec) adminSec.style.display = isAdmin(currentUser.email) ? 'block' : 'none';
  const adminLink = document.getElementById('sp-admin-link');
  if (adminLink) adminLink.style.display = isAdmin(currentUser.email) ? 'block' : 'none';
  // 2026-10-11: rychlý odkaz na záložku TESTERS ve shrine (owner chtěl rychlejší přístup) — jen admin, jako odkaz na shrine výš.
  const testersLink = document.getElementById('sp-testers-link');
  if (testersLink) testersLink.style.display = isAdmin(currentUser.email) ? 'block' : 'none';

  _spText('sp-delete-account', t('sp_delete_account'));

  // Topbar dropdown (logged-in only)
  updateDropdown();
}

// ─── SEND RÚNAR A LINE (2026-10-15) ─────────────────────
// Owner 2026-10-15 („8. ano 9. ano 10. ano“, DECISIONS 2026-10-15): přihlášený napíše Rúnarovi z menu. Edge funkce send-line zprávu
// uloží (bug_reports, typ message; smaže se 6 měsíců po poslední odpovědi) a pošle do runar@therunekeeper.com s odpovědí rovnou
// uživateli. Adresu bere server z přihlášení. Texty z UI_TEXT (§10) se plní při otevření — okno je krátké a jazyk se v něm nemění.
function openLine() {
  if (!currentUser) return;
  const sp = document.getElementById('side-panel');
  if (sp && sp.classList.contains('open') && typeof closeSidePanel === 'function') closeSidePanel();
  setText('line-title', t('line_title'));
  setText('line-sub', t('line_sub'));
  setText('line-note', t('line_note'));
  setText('line-send', t('line_send'));
  const ta = document.getElementById('line-text');
  if (ta) ta.placeholder = t('line_ph');
  setSt('st-line', '');
  // 2026-10-16 (owner zprávou fd51c6f7: „budeme tu náhodně vkládat všech 25 glyfů run“): runa v hlavičce okna je při každém otevření
  // náhodná ze všech 25 (i Blank), kámen jako v ostatních oknech (CLAUDE.md §5). Do té doby pevně Ansuz z data-rune-glyph — owner ji
  // četl jako Fehu (kresba ověřena: totožná s naší Ansuz).
  const runaOkna = document.querySelector('#line-modal .modal-rune');
  if (runaOkna && typeof RUNES !== 'undefined' && RUNES.length && typeof runeSvg === 'function')
    runaOkna.innerHTML = runeSvg(RUNES[Math.floor(Math.random() * RUNES.length)], { frame: true, cls: 'modal-rune-svg' });
  const m = document.getElementById('line-modal');
  if (m) m.classList.add('open');
  if (ta) setTimeout(function () { ta.focus(); }, 50);
}
function closeLine() {
  const m = document.getElementById('line-modal');
  if (m) m.classList.remove('open');
}
async function sendLine() {
  const ta = document.getElementById('line-text'), btn = document.getElementById('line-send');
  const text = ta ? ta.value.trim() : '';
  if (!text) { setSt('st-line', t('line_empty')); return; }
  if (btn) btn.disabled = true;
  try {
    const { data: { session } } = await sb.auth.getSession();
    const token = session && session.access_token;
    if (!token) throw new Error('not_authenticated');
    const res = await fetch(LINE_FN, {
      method: 'POST', signal: casovyStrop(45000),
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      // verze běžícího kódu stejně jako v hlášení testerů (runar-reporter.js, _reportVersion)
      body: JSON.stringify({ message: text, app_version: (typeof window._reportVersion === 'function' ? window._reportVersion() : ''), locale: lang }),
    });
    if (res.status === 429) { setSt('st-line', t('line_limit')); return; }
    // 401 = přihlášení vypršelo (2026-12-31): do té doby „zkus to za chvíli“ a další pokusy marně. Okno se zavře (leželo by přes přihlášení),
    // napsaný text v něm zůstane a po přihlášení čeká.
    if (res.status === 401 && _prihlaseniVyprselo(401)) { closeLine(); return; }
    const d = await res.json().catch(function () { return {}; });
    if (!res.ok || !d.ok) throw new Error(d.error || ('http ' + res.status));
    if (ta && ta.value.trim() === text) { ta.value = ''; closeLine(); }   // co člověk mezitím připsal, zůstane i s oknem (2027-01-02)
    showToast(t('line_sent'), 'ok');
  } catch (e) {
    setSt('st-line', t('line_err'));
    if (!document.getElementById('line-modal').classList.contains('open')) showToast(t('line_err'));   // okno mezitím zavřené: hlášku by neviděl (2027-01-02)
  } finally {
    if (btn) btn.disabled = false;
  }
}

// ── SIDE PANEL ───────────────────────────────────────────
function openSidePanel() {
  updateSidePanel();
  document.getElementById('side-panel').classList.add('open');
  document.getElementById('side-overlay').classList.add('open');
}


// ─── ROTATING HERO PHRASES ───────────────────────────────
// 2026-10-06 (KUKY „opravíme ty losované… věty jsou natvrdo v kódu místo v překladech; taky vyřeš“): věty bydlí v UI_TEXT
// (`hero_phrases`, EN a IS na stejných indexech — přepnutí jazyka ukáže překlad téže věty). Pět vět tvrdilo osud nebo že runy
// znají člověka („It was not accident“, „The right rune never misses its mark“, „They know you better than you think“, „They
// simply tell the truth“, „The stones have been keeping something for you“) — proti citátu o řádek níž i proti RUNAR_DESIGN
// „zrcadlo, ne orákulum“; přepsány. IS „tilbúinn“ (jen mužský rod) nahrazeno „þegar þér hentar“.
let _heroPhrase = null;
// Posune stránku tak, aby horní (nebo spodní) hrana prvku stála hned pod lepkavou lištou. 2026-10-13 (hlášení ownera c68119ac,
// 1e562586): popis runy v Kolekci přistával dolů a po Begin ležela obrazovka na konci mřížky run — první runy mimo dohled.
// Jeden pomocník pro všechna taková místa; bez animace, když si to systém nepřeje (jako scrollToReading).
function _posunPodListu(el, spodniHrana, mezera) {
  if (!el || !el.getClientRects().length) return;   // 2026-12-26: prvek na jiné obrazovce (člověk odešel, čtení doběhlo) stránkou nehýbe
  var r = el.getBoundingClientRect();
  _posunNa((spodniHrana ? r.bottom : r.top) + window.pageYOffset - _podListou() - (mezera || 0));
}
// Úplně nahoru (Start over). Jeden posun pro oba pomocníky, ať ohled na
// prefers-reduced-motion nestojí dvakrát.
function _posunNa(y) {
  var klid = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, y), behavior: klid ? 'auto' : 'smooth' });
}
function getHeroPhrase() {
  const pool = t('hero_phrases');
  if (_heroPhrase === null) {
    _heroPhrase = Math.floor(Math.random() * pool.length);
  }
  return pool[_heroPhrase] || pool[0];
}

// ─── UI TEXT HELPERS ─────────────────────────────────────
// Sub-functions of updateUIText() — each handles one concern.
// Called only from updateUIText().

// DOB field label with visitor/unveil hint
function _updateDobLabel() {
  const nlbl = document.getElementById('name-lbl');
  if (nlbl) nlbl.innerHTML = t('name_lbl') + ' ';
  setPH('r-name', t('name_ph'));
  setPH('tree-dob-d', t('day_ph'));
  setPH('tree-dob-m', t('month_ph'));
  // 2026-10-09: pryč pole roku (tree-dob-y — rok se nezadává, report 58a0c728) a mrtvý blok starého data ve formuláři čtení
  // (dob-lbl, r-day/r-month/r-year): ty prvky v runar-reader.html od přestavby formuláře nejsou, kód sahal do prázdna.
}

// Zúžené volby (oblast, hledání) patří jen k VOLNÉMU čtení. 2026-10-13 (owner po vyčerpání kreditů: „je asi zbytečné tímhle omezovat
// vizuálně čtení, když stejně nemůžu nic udělat, pokud nekoupím kredity, a hlavně už jsem koupené měl“): zamyká se, jen když další
// čtení bude to volné — volné čtení zbývá a kredit ne. Do té doby i bez volného čtení a bez kreditu, kdy se číst nedá tak jako tak
// (pruh nad formulářem nabízí kartu). Jediné místo podmínky pro popisky i pilulky (§18).
function _volneCteniDalsi() {
  return !!currentUser && userTier === 'rune_seeker' && userCredits <= 0 && userFreeBalance > 0;
}
// Texty pro návštěvníka s jmény úrovní a tím, co dá registrace — jedno místo pro proměnné (§10, §18).
function _textNavstevnika(klic) {
  return tp(klic, { visitor: tierLabel('free_trial', lang), tier: tierLabel('rune_seeker', lang), tier_dat: tierLabel('rune_seeker', lang, 'dat'),
    onboarding: TIER_LIMITS.rune_seeker['onboarding_label_' + (lang === 'is' ? 'is' : 'en')] });
}
// Area of Life + Seeking + Question labels with tier lock hints
function _updateAreaSeekLabels() {
  const albl = document.getElementById('area-lbl');
  const _isVisitor = !currentUser;
  // Štítky zámku u popisků („· Become a … to unveil“, „· {card} unveils all“) pryč 2026-11-01 (owner, náhled teaserů body 3–4,
  // docs/nahledy/2026-11-01-teasery.html): zamčenou volbu vysvětlí závoj u voleb po klepnutí (_zamekKlep).
  const _optSpan = _isVisitor ? '' : ' <span class="opt">'+t('opt')+'</span>';
  // „?“ za popiskem se ťuknutím promění v pár slov, co volba ve čtení dělá; věta stojí na místě „?“ i „(optional)“ (owner 2026-12-27:
  // „text by se objevil v místě otazníku … ten text může překrýt optional“, DECISIONS 2026-12-27 (4)). Do té doby „+“ a papír přes formulář.
  // Tlačítkem je CELÝ popisek (owner 2026-10-20), jako u nadpisu návodu.
  const _tgl = function (k, popisek, opt) { const o = _hintOtevrena === k;
    return '<button class="hint-tgl" type="button" data-hint="' + k + '" aria-expanded="' + o + '" onclick="toggleFormHint(\'' + k + '\')">' + popisek
      + (o ? ' <span class="hint-veta">' + t(k + '_hint') + '</span>' : opt) + '</button>'; };
  if (albl) albl.innerHTML = _tgl('area', t('area_lbl'), _optSpan);
  const slbl = document.getElementById('seek-lbl');
  if (slbl) slbl.innerHTML = _tgl('seek', t('seek_lbl'), _optSpan);
  const ilbl = document.getElementById('intention-lbl');
  if (ilbl) ilbl.innerHTML = _tgl('intention', t('intention_lbl'), _optSpan);
  setText('q-consent-lbl', t('qconsent_lbl'));   // políčko souhlasu u otázky (krok 2, DECISIONS 2026-10-12 (7))
  const qlbl = document.getElementById('q-lbl');
  if (qlbl) qlbl.innerHTML = _tgl('qpriv', t('q_lbl'), ' <span class="opt">'+t('opt')+'</span>');   // nic o zdraví (DECISIONS 2026-10-12 (7))
  // Napoveda k otazce. Patri SEM (a ne do updateUIText primo), protoze je soucasti
  // sekce otazky — a `_updateAreaSeekLabels` updateUIText vola (:746), takze se to
  // pri prepnuti jazyka prekresli.
  setText('q-hint', t('q_hint'));
  setPH('r-question', t('q_ph'));
}

// Trial banner, auth gate, trial-end modal texts
function _updateTrialTexts() {
  // 2026-10-10 (DECISIONS 2026-10-10 (1) bod 1): karta po tahu návštěvníka (_showVisitorJoin) — texty z UI_TEXT (§10), počet z configu
  // (§8). Do té doby „YOUR JOURNEY AS VISITOR IS COMPLETE“ po čtení, které návštěvník od 2026-08-02 nedostával, a natvrdo psané
  // texty počítadla zkušebních čtení a auth-gate (ten se nikde nezobrazoval — z HTML pryč).
  const ten = document.getElementById('trial-end-note');
  // 2026-10-22 (owner „5. ano“): po výkladu množné číslo — podle hlavičky čtení (_hdr, runar-reading.js); volá se i z _visitorJoin,
  // takže po přepnutí jazyka zůstane správná varianta (§14: text odpovídá stavu, nepřepisuje ho).
  const _vykl = (typeof _hdr !== 'undefined' && _hdr && !_hdr.single);
  if (ten) ten.innerHTML = _textNavstevnika(_vykl ? 'visitor_join_note_pl' : 'visitor_join_note');   // 2026-11-01: jména účtů z TIERS
  // 2026-10-10 (KUKY: „mělo by tam být přesměrování na rune collection“) — týž popisek jako záložka; nadpis karty pryč (styl pruhu)
  setText('trial-end-coll', t('atab_collection'));
  setText('trial-end-btn', tlacitkoNavstevnika());
}

// Ikony záložek (owner 2026-10-19, DECISIONS 2026-10-19 (8): „ikony záložek dobrý … runy se dávají do váčku“). Kresby CODE-read
// (docs/nahledy/2026-10-19-symboly-uctu-a-zalozek.html), barva = barva textu záložky (currentColor), takže aktivní záložka je zlatá
// i s ikonou. Do té doby znaky ✧ ✦ ◌ ◈ v UI_TEXT atab_* — teď je text bez znaku a ikonu přidá _zalozka (jedno místo pro všech pět).
var TAB_IKONY = {
  liferune:   '<path d="M12 21v-7"/><path d="M12 14c-4 0-6-3-6-6 3 0 6 2 6 6z"/><path d="M12 12c0-4 2.5-6.5 6-6.5 0 3.5-2.5 6.5-6 6.5z"/><path d="M8 21h8"/>',
  reading:    '<path d="M5 15.5c0-2 .3-4 2.3-4.2 2-.1 3.4.3 3.5 2.4.1 2.2-.6 4-2.7 4.1-2 .1-3.1-.3-3.1-2.3z"/><path d="M13.6 18.6c-.2-1.7.4-3.2 2.1-3.4 1.8-.2 3 .3 3.2 2 .2 1.8-.6 2.9-2.3 3-1.8.2-2.8 0-3-1.6z"/><path d="M10 6.6c.2-1.8 1.2-2.8 3-2.6 1.8.2 2.7 1 2.5 2.8-.2 1.8-1.3 2.7-3 2.5-1.8-.2-2.7-.9-2.5-2.7z"/>',
  journal:    '<path d="M19 3C11 5 6 11 5 21"/><path d="M17 5l-5 1.6M15 8l-5 1.6M13 11l-4.5 1.5M11 14.5l-3.5 1.2"/>',
  collection: '<path d="M8 8c-2 2-3.5 5-3.5 8 0 3 3 5 7.5 5s7.5-2 7.5-5c0-3-1.5-6-3.5-8"/><path d="M8 8h8"/><path d="M9 8 7.5 5.5M15 8l1.5-2.5"/><path d="M9.5 3.5c1.5 1 3.5 1 5 0"/>',
  runeday:    '<circle cx="12" cy="12" r="4"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6"/>',   // slunce = den (2026-11-18)
  tree:       '<path d="M12 21V9"/><path d="M12 13 7.5 9.5M12 11l4.5-3.5M12 16l-3 -2M12 15l3-2"/><path d="M5 10c0-4 3-7 7-7s7 3 7 7c0 2-2 3.5-4 3.5M5 10c0 2 1.5 3.5 3.5 3.5"/><path d="M8 21c1.5-1 2.5-1 4 0 1.5-1 2.5-1 4 0"/>'
};
// (2026-10-20: ikona Rune Reading byla pár hodin ze dvou našich kamenů s losovanou runou — owner ji vrátil: „tohle nejde přečíst
// a skoro to vypadá jako karty“. Ve velikosti záložky (~17 px) obrys kamene i runa splynou. Návrat jen s jiným řešením té čitelnosti.)
function _zalozka(tab) {
  var el = document.getElementById('atab-' + tab);
  if (!el || !TAB_IKONY[tab]) return;
  var txt = escapeHtml(t('atab_' + tab));
  el.innerHTML = '<svg class="atab-ikona" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"'
    + ' stroke-linejoin="round" aria-hidden="true">' + TAB_IKONY[tab] + '</svg>' + txt;
}

// Journal gate, auth modal consent, journal re-render, buildPills
function _updateGateTexts() {
  // Journal tab label
  // 2026-10-10 (ráčna ㉸, DECISIONS 2026-10-10 (1) bod 5): texty z UI_TEXT, znění beze změny.
  _zalozka('journal');
  // Journal gate — Visitor teaser
  const jgTxt = document.getElementById('journal-gate-txt');
  if (jgTxt) jgTxt.innerHTML = _textNavstevnika('journal_gate_txt');
  setText('journal-gate-btn', tlacitkoNavstevnika());
  // Deník se tu do 2026-10-11 překresloval celý (updateUIText → stav, proti §14): zahodil aktivní filtr a zaklapl otevřené karty. Přepnutí
  // jazyka na záložce Deník ho teď překreslí prekresliDenik v setLang (runar-journal.js) — filtr i otevřené karty zůstanou. Smoke ㊽ (D).
  // Single-source text updates for elements not covered elsewhere
  setText('redeem-btn', t('redeem_btn'));
  // Podnadpis slibuje e-mail jen tehdy, kdyz e-mailove prihlaseni opravdu je (AUTH_EMAIL_ENABLED). 2026-10-09: kód místo odkazu.
  setText('auth-modal-sub', (typeof AUTH_EMAIL_ENABLED !== 'undefined' && !AUTH_EMAIL_ENABLED)
    ? t('auth_modal_sub_google') : t('auth_modal_sub_code'));
  const _consentEl = document.getElementById('auth-consent-txt');
  if (_consentEl) _consentEl.innerHTML = t('auth_consent_txt');   // IS: „lestrana þín“ → „lestrana þína“ (2026-10-10)
  // Auth-modal static strings (co-located with sub/consent; §6 keeps RÚNAR + Google)
  setText('auth-modal-title', t('auth_modal_title'));
  setText('auth-google-lbl',  t('auth_google_lbl'));
  // 2026-10-09: e-mailový blok z UI_TEXT (kód místo odkazu — runar-auth.js sendLoginCode); zelená plocha „MAGIC LINK SENT“ pryč.
  setText('auth-email-lbl',   t('auth_email_lbl'));
  setPH('auth-email', t('auth_email_ph'));   // 2026-10-12: do té doby „your@email.com“ natvrdo v HTML i v IS (nález CODE-read)
  setText('auth-magic-btn',   t('auth_code_send'));
  setText('auth-code-lbl',    t('auth_code_lbl'));
  setText('auth-code-btn',    t('auth_code_enter'));
  setText('auth-code-back',   t('auth_code_back'));
  buildPills();
}

// updateUIText() — STATIC translations only (t('key') with no user-state dependency).
// Dynamic elements belong in dedicated functions:
//   _updateReadingForm() — reader heading, note, name row (depends on userName, _readingMode, knownUser)
//   _updateDobLabel()    — DOB field (depends on userTier, currentUser)
// NEVER add user-state-dependent text here — it will overwrite dynamic content on lang switch.
function updateUIText() {
  document.documentElement.lang = lang;
  _syncPillLang();   // MUSI predchazet _askPlaceholder() nize — duvod u te funkce
  _cekaniJazyk();
  ['sp-guide-link', 'sp-privacy-link'].forEach(function (i) { var a = document.getElementById(i); if (a) a.hash = 'lang=' + lang; });   // stránka se otevře v jazyce appky (2026-12-31)
  var _poz = document.getElementById('topbar-greeting'); if (_poz && _poz.textContent) _poz.textContent = _pozdrav();
  // 2026-10-21 (owner): značka RÚNAR → domovská stránka webu (RUNAR_HOME_URL); do té doby AGNDOFA → agndofa.is. V Play bez odkazu.
  var _hb = document.getElementById('hamburger-btn'); if (_hb) _hb.setAttribute('aria-label', t('nav_menu'));
  setText('ui-brand', 'RÚNAR');   // 2026-10-28 (228c8f1c): vede domů v appce (_domuAppky), web je v menu
  // runa dne (2026-11-15): jen statické popisky tlačítka a okna (§14) — dnešní text kreslí _rodPaint/_rodUkaz (runar-runa-dne.js)
  setText('rod-btn', t('rod_btn')); setText('rod-sub', t('rod_sub')); setText('rod-random', t('random_btn')); setText('coll-uvod', t('coll_sub'));
  // ⚠️ Staticke upozorneni patri SEM, ne do _updateReadingForm: (a) §14 rika, ze
  // updateUIText vlastni staticke preklady, (b) `setLang` vola updateUIText, ale
  // _updateReadingForm NE — text by pri prepnuti jazyka zustal anglicky.
  // `data-i18n` v HTML preklad nedela; cte ho jen runar-reporter.js.
  // 2026-10-19 (owner „13. pod BEGIN THE READING“): uživatel ví, že mluví s AI, dřív než čte (EU AI Act čl. 50 od 2. 8. 2026;
  // text CODE-read). Do té doby to appka říkala jen v souhlasu u otázky, v nápovědě a v zásadách.
  setText('ai-note', t('ai_note'));
  _zalozka('reading');      // 2026-10-10: záložky a nadpis z UI_TEXT (ráčna ㉸); 2026-10-19 s kreslenou ikonou (_zalozka)
  _zalozka('collection');
  _zalozka('liferune');
  _zalozka('runeday');
  if (typeof navKresli === 'function') navKresli();   // řádek se šipkou: název obrazovky a popisky (runar-pohyb.js)
  setText('rod-about', t('rod_about')); setText('rod-pane-btn', t('rod_btn'));   // záložka runy dne — statické texty (§14)
  _wtsPaint();   // okno „Where to start“ — statické texty (§14), přepnutí jazyka je přepíše i v otevřeném okně
  setText('hero-eyebrow',    t('hero_eyebrow'));
  setText('hero-eyebrow-m',  t('hero_eyebrow'));
  setText('ui-title',   'Rúnar');
  setText('ui-title-m', 'Rúnar');
  updateSidePanelLang();
  setText('ui-sub', getHeroPhrase());
  // 2026-10-06: z UI_TEXT (IS dřív „spá ekki um“ — správně „spá fyrir um“). 2026-10-09: dvě místa (sloupec textu na desktopu,
  // pole u Rúnarovy hlavy na mobilu — runar-reader.css .hero-quote-m), jeden klíč. V úzkém poli místo <br> mezera: zalomení
  // nese i mezeru mezi slovy, skryté přes CSS by slepilo „fate.They“ (náhled 412×915, 2026-10-09).
  var heroQ = document.getElementById('hero-quote'), heroQm = document.getElementById('hero-quote-m');
  if (heroQ) heroQ.innerHTML = t('hero_quote');
  if (heroQm) heroQm.innerHTML = t('hero_quote').replace(/<br\s*\/?>/gi, ' ');
  // reader-note is set by _updateReadingForm() — not here
  _updateDobLabel();
  _updateAreaSeekLabels();
  // begin-btn nastavuje _updateReadingForm (návštěvník má jiný text, 2026-10-10)
  setText('draw-lbl', t('draw_lbl'));   // 2026-12-27: runa v popiscích a tlačítkách pryč (4 až 6 px široká, nešla poznat)
  setText('btn-random', t('random_btn'));
  setText('mode-btn-single',    t('spread3_mode_single'));
  setText('mode-btn-norns',     t('spread_mode_norns'));
  setText('mode-btn-kriz',      t('spread_mode_kriz'));
  setText('mode-btn-horseshoe', t('spread_mode_horseshoe'));
  setText('mode-btn-yggdrasil', t('spread_mode_yggdrasil'));
  // Hlavičky čtení (single i výklady) kreslí _paintReadingHeader() — nese stav (tažené runy + volby),
  // takže do updateUIText nepatří (§14). Do 2026-09-23 se tu přepisovaly a glyf po přepnutí jazyka mizel.
  setPH('redeem-input', t('redeem_ph'));
  // btn-speak nese stav výkladu (§14): text určuje _speakBtnKey (runar-reading.js), nastaví ho _updateReadingForm níž. Do 2026-10-10
  // tu stálo natvrdo speak_btn — ve výkladu s chybějícími runami pak tlačítko po přepnutí jazyka slibovalo „HEAR RÚNAR SPEAK“.
  if (typeof _paintReadingHeader === 'function') _paintReadingHeader();
  setText('layer2-lbl', t('layer2_lbl'));
  setText('start-over-btn', t('start_over'));
  setText('opus-toggle-lbl', t('opus_toggle'));   // staticky popisek prepinace Opus 5 (jen admin ho vidi; do 2026-10-08 prepinac solu)
  setText('img-pin-lbl', t('img_pin_lbl'));     // staticky popisek volby obrazu (jen admin ji vidi, 2026-10-06)
  var _ipBox = document.getElementById('img-pin'); if (_ipBox) _ipBox.title = t('img_pin_title');
  _paintGuide();   // návod a rituál v panelu z boku — statický text (§14)
  svickaPopisky();   // slova u noty a aria popisky přehrávačů v jazyce appky — statický překlad
  _hlasyTextu();     // nahrávky rituálu a návodu v jazyce appky (staví se jen při změně jazyka)
  setText('ask-lbl', t('ask_lbl'));
  var _askInp = document.getElementById('ask-input'); if (_askInp && typeof _askPlaceholder === 'function') _askInp.placeholder = _askPlaceholder();
  var _askBtn = document.getElementById('ask-btn'); if (_askBtn && !_askBtn.disabled) _askBtn.textContent = t('ask_btn');
  if (typeof _paintAskHints === 'function') _paintAskHints();   // rozbalena napoveda do nove reci
  if (typeof _refreshAskTeaser === 'function') _refreshAskTeaser();
  // Re-render auth UI + side panel vždy — zajistí správné texty i pro odhlášeného uživatele při změně jazyka
  // IS „ᚠ SLÁÐU INN KÓÐANN Á {card}“ — určitý 3. pád (2026-10-11; dřív kalk „SLÁÐU INN RÚNAKORT KÓÐA“ z „ENTER {card} CODE“, CODE-read)
  setText('redeem-lbl', tp('redeem_card_code', { card: vl('card', lang, 'dat_def').toUpperCase() }));
  const shopLink = document.getElementById('redeem-shop-link');
  if (shopLink) shopLink.textContent = tp('shop_buy_more', { card: vlp('card', lang) });
  updateAuthUI();
  updateSidePanel();
  updateQuestionGate();
  _updateTrialTexts();
  _updateGateTexts();
  _updateGenderVisibility();
  // Dynamic reader/tree/panel strings must refresh on language switch too
  if (typeof _updateReadingForm === 'function') _updateReadingForm();
  setText('tree-dob-btn', t('tree_reveal_btn') + ' →');
  var _tgq = document.getElementById('tree-growth-quote');
  if (_tgq) _tgq.innerHTML = t('tree_growth_quote');
  // Okno se jmeny: texty nastavuje JEDNO misto, ktere zna rezim uprav (2026-09-12). Driv tu stalo
  // natvrdo text pokracovat-bez-jmena a v rezimu uprav to prepisovalo zrusit (§14).
  if (typeof _nameModalTexts === 'function') _nameModalTexts();
  setText('auth-or', t('auth_or'));
  // q_teaser (#q-teaser, vždy skrytý) pryč 2026-11-01 (náhled teaserů bod 7). Věta deníku Rune Seekera sem nepatří (§14, nese počet
  // čtení a závoj) — při přepnutí jazyka ji překreslí prekresliDenik (runar-journal.js).
}

// ─── APP TABS ────────────────────────────────────────────
// Rúnar je od 2026-12-26 vlastní obrazovka 'runar' (DECISIONS 2026-12-26 (2)), appka na ní začíná. Cestu mezi obrazovkami (posun, šipka,
// nabídka) vlastní runar-pohyb.js; tady je samotné přepnutí. 'tree' zůstává jen v kódu, nevede k němu nic (treeVisibleFor).
let activeAppTab = 'runar';
function showAppTab(tab) {
  if (_tah) _navUklid();   // rozjetý posun do stran končí: jinak by po chvíli dojel a přepsal obrazovku, kterou právě otevřelo něco jiného
  if (activeAppTab !== tab && navodOtevreny()) navodZavri();   // otevřelo ji něco jiného než člověk (upozornění)
  if (tab === 'runeday') _rodNovyDen();   // včerejší runa dne po půlnoci pryč i při ťuknutí na záložku (2026-12-30; dřív jen při návratu do appky)
  if (activeAppTab !== tab) svickaZtisVse();   // hlas se při přepnutí záložky zastaví (owner 2026-10-29, runar-svicka.js)
  activeAppTab = tab;
  document.body.classList.toggle('jen-runar', tab === 'runar');
  ['reading', 'collection', 'journal', 'tree', 'liferune', 'runeday'].forEach(function (k) {
    var p = document.getElementById('apane-' + k), z = document.getElementById('atab-' + k);
    if (p) p.style.display = tab === k ? 'block' : 'none';
    if (z) { z.classList.toggle('active', tab === k); if (tab === k) z.setAttribute('aria-current', 'page'); else z.removeAttribute('aria-current'); }
  });
  _pruhSrovnej();   // hlas zůstal na opuštěné obrazovce: pruh se zasune dřív, než se nová srovná
  nabidka(false); navKresli(); _aaStav();
  // Rozdělané i hotové čtení na obrazovce zůstává (owner 2026-12-26 „to je super!“): do té doby ho návrat do záložky smazal. Nové = START OVER.
  if (tab === 'reading') { if (typeof _updateReadingForm === 'function') _updateReadingForm(); _pokynyVeCteni(); }
  else if (tab === 'collection') loadCollection();
  // Stavy životní runy řídí updateTreeTab() — prvky se přesunuly v DOM, funkce je hledá přes getElementById (2026-09-11).
  else if (tab === 'liferune' || tab === 'tree') updateTreeTab();
  else if (tab === 'journal') loadJournal();
  window.scrollTo(0, 0);   // okamžitě, ne plynule — hlášení 51efe091 (2026-10-27)
}

// ─── COLLECTION ──────────────────────────────────────────
let collAudioMap  = {};   // { runeName: { en: [rows], is: [rows] } }
let activeCollRune = null;   // runa, jejíž popis je vykreslený (na počítači stojí vpravo vždy některá)
let _collOte = false;        // člověk runu otevřel: na telefonu je přes celou obrazovku a ‹ BACK vede do mřížky (_hloubka v runar-pohyb.js)
let _collY = 0;              // kde mřížka stála, ať se do ní vrátí na totéž místo
let _collNacteno = false;    // seznam nahrávek dorazil; do té doby se netvrdí, že runa nahrávku nemá

async function loadCollection() {
  const grid = document.getElementById('coll-grid');
  if (!grid) return;
  // 2026-12-26: runy hned, nahrávky až z databáze — jinak by obrazovka při posunu do stran přijela prázdná a runy doskočily.
  if (!Object.keys(collAudioMap).length) RUNES.forEach(r => { collAudioMap[r.n] = { en: [], is: [] }; });
  _kresliKolekci();

  // Fetch audio availability — wrapped in try/catch so rune grid always renders
  let data = null;
  try {
    const result = await sb.from('runar_static_audio')
      .select('rune_name, lang, version, text, audio_url, ready')
      .eq('ready', true)
      .order('version');
    if (result.error) throw result.error;   // klient chybu nevyhazuje
    data = result.data;
  } catch(e) {
    console.warn('Collection: audio fetch failed, rendering without audio markers', e);
    return;   // nahrávky z minula zůstanou
  }

  const bylaNahravka = !!(activeCollRune && collAudioMap[activeCollRune.n]?.[lang]?.length);
  _collNacteno = true;
  collAudioMap = {};
  RUNES.forEach(r => { collAudioMap[r.n] = { en: [], is: [] }; });
  (data || []).forEach(row => {
    if (collAudioMap[row.rune_name]?.[row.lang]) collAudioMap[row.rune_name][row.lang].push(row);
  });
  if (activeCollRune && !bylaNahravka) loadCollAudio(lang);   // otevřený popis runy: nahrávka dorazila až teď
}
// ── Visitor gate: five runes unlocked ──
// Banner i help.html slibovaly pět už dřív; brána pouštěla jednu. Owner 2026-08-15:
// správně je PĚT. Jediné místo, kde brána žije (ověřeno grepem, §13 full-path): mřížka i předchozí / další pod runou.
const VISITOR_RUNES = ['Fehu', 'Isa', 'Tiwaz', 'Sowilo', 'Ansuz'];
function _collNavstevnik() { return !currentUser || userTier === 'free_trial'; }
function _collZamcena(r) { return _collNavstevnik() && VISITOR_RUNES.indexOf(r.n) === -1; }
function _kresliKolekci() {
  const grid = document.getElementById('coll-grid');
  const isVisitor = _collNavstevnik();
  const notice = document.getElementById('visitor-coll-notice');
  if (notice) {
    notice.style.display = isVisitor ? 'block' : 'none';
    if (isVisitor) {
      // 2026-09-23: text do UI_TEXT (§10). 2026-10-31: jména úrovní z TIERS — islandský dativ „gerðu þig að Leitanda“ dává
      // tierLabel(…, 'dat') (pády v configu od 2026-09-30; do té doby proto stála natvrdo); „Free to join“ → onboarding z configu.
      document.getElementById('vcn-text').innerHTML = _textNavstevnika('vcn_text');
      document.getElementById('vcn-btn').textContent = tlacitkoNavstevnika();
    }
  }

  grid.innerHTML = '';
  RUNES.forEach(r => {
    const locked  = _collZamcena(r);

    const cell = document.createElement('button');
    // 2026-09-23: bez trid has-audio/partial-audio — barvily jen tecky EN/IS, ktere odesly.
    cell.className = 'coll-cell' + (locked ? ' locked' : '');
    cell.innerHTML = runaDlazdiceHtml(r, 'coll');

    cell.dataset.rune = r.n;
    if (locked) { cell.setAttribute('aria-disabled', 'true'); cell.setAttribute('aria-describedby', 'vcn-text'); }   // 2026-12-31: čtečka obrazovky zamčenou runu nerozeznala od volné
    // 2026-10-12 (owner „ano“, BACKLOG „Procházka appky“): klepnutí na zamčenou runu nedělalo nic — návštěvník měl dojem, že appka
    // nefunguje. Teď krátká hláška, co runu odemkne (CSS .locked už nemá pointer-events:none).
    // 2026-10-22 (DECISIONS 2026-10-22 (4) bod 9): zamčená runa rozsvítí pozvánku nad mřížkou (jako zamčené pilulky) — dřív hláška.
    cell.onclick = locked ? () => _kolekceZamek() : () => openCollDetail(r);
    grid.appendChild(cell);
  });

  // Popis runy znovu (jiný jazyk, návrat na obrazovku). Na počítači stojí vedle mřížky (runar-reader.css .coll-dve): napoprvé první runa,
  // ať vpravo není prázdno (2026-12-26 (3)); na telefonu se bez ťuknutí neotvírá nic.
  if (activeCollRune && _collZamcena(activeCollRune)) activeCollRune = RUNES[0];   // po odhlášení: otevřená runa může být pro návštěvníka zamčená
  const r = activeCollRune || (_navSiroky() ? RUNES[0] : null);
  if (r) openCollDetail(r, true);
}

// Otevřená runa (2026-12-27, DECISIONS 2026-12-26 (7)): na telefonu celá obrazovka místo okna pod mřížkou, od 1000 px vpravo vedle ní.
// Hlavička runaTemaHtml (kámen, jméno, významy), pod ní tvar runy, text a hlas. Do té doby rámeček s křížkem, jméno nad kamenem a tři
// nadpisy. jenKresli = popis se jen vykreslí, nic se neotevírá ani neposouvá.
function openCollDetail(r, jenKresli) {
  var odkud = null;
  if (!jenKresli) {
    _letKonec();
    if (!_collOte && !_navSiroky()) _collY = window.scrollY;
    if (!_collOte && _letSmi()) odkud = _letPriprav(document.querySelector('#coll-grid [data-rune="' + r.n + '"] .coll-svg'), ['coll-uvod', 'visitor-coll-notice', 'coll-grid']);
    _collOte = true;
  }
  _collPopis(r);
  const det = document.getElementById('coll-detail');
  det.style.display = 'block';
  document.getElementById('apane-collection').classList.toggle('coll-ote', _collOte);
  _stojanPostav();   // až je popis vidět: měří výšku hlavičky
  if (jenKresli) return;
  // Od 1000 px stojí popis vedle mřížky: stránka se hne, jen když je jeho začátek schovaný pod lištou.
  if (_navSiroky()) { if (det.getBoundingClientRect().top < _podListou()) _posunPodListu(det, false, 14); }
  else { window.scrollTo(0, 0); hloubkaSrovnej(); document.getElementById('nav-back').focus({ preventScroll: true }); if (odkud) _letOtevri(odkud); }
}
// Vše, co patří k vybrané runě: označení v mřížce, jméno, významy, tvar, text a hlas. Volá openCollDetail a stojan po ustálení.
function _collPopis(r) {
  activeCollRune = r;
  document.querySelectorAll('#coll-grid .coll-cell').forEach(c => c.classList.toggle('active', c.dataset.rune === r.n));
  _collJmeno(r);
  // 2026-09-30 (KUKY bod 5): popis tvaru v jazyce appky; přepnutí jazyka sem vede přes loadCollection.
  var _tv = t('coll_shape');
  document.getElementById('cd-shape').textContent = (_tv && typeof _tv === 'object' && _tv[r.n]) || '';
  _paintCollRuneText(r);   // text TEHLE runy v jazyce appky (KUKY 2026-09-23); pri zmene jazyka sem vede loadCollection
  loadCollAudio(lang);
}
function _collJmeno(r) { document.getElementById('cd-tema').innerHTML = runaTemaHtml(r, { vyznamy: true, bezKamene: true }); }

// ── STOJAN RUN nad otevřenou runou (2026-12-27, owner W-16 „ano, schvaluju stojan s runami nahoře.“, DECISIONS 2026-12-27 (5), model
// docs/nahledy/2026-12-27-stojan.html): vybraná runa velká uprostřed, sousedé vedle ní, dokola. Do té doby jeden kámen a řádek ‹ JERA PERTH ›
// až pod textem. Tah po kamenech otáčí, švih přeskočí i několik run, ťuknutí na souseda ho vybere, šipky taky. Jméno a významy se mění
// během otáčení, text a hlas až po ustálení (do 0,7 s). role="slider" → posun mezi obrazovkami i jeho šipky ho vynechají (NAV_NE).
// Návštěvníkovi jen odemčené runy. Otáčení nepřidává kroky do historie: ‹ BACK vede z jakékoli runy rovnou do mřížky.
var _stojan = null;   // { runy, kusy, p = poloha (desetinné číslo runy), cil, an, tah, jm = vykreslené jméno }
var _STOJAN_X = [0, 122, 190, 236], _STOJAN_VEL = [1, .5, .34, .26], _STOJAN_KRYTI = [1, .62, .26, 0];   // podle vzdálenosti od středu
function _stojanPostav() {
  var el = document.getElementById('cd-rack');
  if (!el || !activeCollRune) return;
  if (_stojan) cancelAnimationFrame(_stojan.an);
  var runy = RUNES.filter(function (r) { return !_collZamcena(r); });
  el.innerHTML = runy.map(function (r) { return '<div>' + runeSvg(r, { frame: true }) + '<span>' + escapeHtml(rnSplit(r).name) + '</span></div>'; }).join('');
  _stojan = { runy: runy, p: Math.max(0, runy.indexOf(activeCollRune)), cil: null, an: 0, tah: null, jm: -1,
    kusy: Array.from(el.children).map(function (d) { var v = d.firstChild.viewBox && d.firstChild.viewBox.baseVal; return { d: d, s: d.firstChild, j: d.lastChild, v: v && v.width ? 104 * v.height / v.width : 127 }; }) };
  el.setAttribute('aria-label', t('atab_collection')); el.setAttribute('aria-valuemin', 1); el.setAttribute('aria-valuemax', runy.length);
  // výklad má u některých run dva řádky: hlavička drží výšku nejdelšího, ať text pod ní při otáčení neskáče
  var h = document.getElementById('cd-tema'); h.style.minHeight = '';
  if (h.getClientRects().length) { var nej = 0; runy.forEach(function (r) { _collJmeno(r); nej = Math.max(nej, h.offsetHeight); }); h.style.minHeight = nej + 'px'; }
  _stojanKresli();
}
function _stojanMezi(a, d) { d = Math.min(d, a.length - 1); var i = Math.floor(d); return a[i] + (i + 1 < a.length ? (a[i + 1] - a[i]) * (d - i) : 0); }
function _stojanKresli() {
  var k = _stojan, n = k.runy.length, i = ((Math.round(k.p) % n) + n) % n;
  if (i !== k.jm) {
    k.jm = i; _collJmeno(k.runy[i]);
    var el = document.getElementById('cd-rack'); el.setAttribute('aria-valuenow', i + 1); el.setAttribute('aria-valuetext', rnSplit(k.runy[i]).name);
  }
  k.kusy.forEach(function (q, x) {
    var o = (((x - k.p + n / 2) % n) + n) % n - n / 2, d = Math.abs(o);
    q.d.style.display = d < 3 ? '' : 'none'; if (d >= 3) return;
    q.d.style.transform = 'translateX(' + (Math.sign(o) * _stojanMezi(_STOJAN_X, d)).toFixed(1) + 'px)';
    q.s.style.transform = 'translate(-50%,-50%) scale(' + _stojanMezi(_STOJAN_VEL, d).toFixed(3) + ')';
    q.s.style.opacity = (_stojanMezi(_STOJAN_KRYTI, d) * Math.min(1, (n / 2 - d) * 2)).toFixed(3);   // u pěti run přechází kámen z kraje na kraj neviditelný
    q.j.style.top = (q.v * _stojanMezi(_STOJAN_VEL, d) / 2 + 9).toFixed(1) + 'px'; q.j.style.opacity = Math.max(0, 1 - Math.abs(d - 1) * 2.2).toFixed(2);
  });
}
function _stojanJed(cil) {
  var k = _stojan, z = k.p, t0 = performance.now(), ms = Math.min(520, 240 + 80 * Math.abs(cil - z));
  cancelAnimationFrame(k.an); k.cil = cil;
  if (_navKlid() || z === cil) { _stojanUsad(); return; }
  (function krok(ted) {
    var x = Math.min(1, Math.max(0, (ted - t0) / ms)); k.p = z + (cil - z) * (1 - Math.pow(1 - x, 3)); _stojanKresli();
    if (x < 1) k.an = requestAnimationFrame(krok); else _stojanUsad();
  })(t0);
}
// Runa se ustálila: teprve teď nový text a hlas, krátkým prolnutím. Hlas předchozí runy ztichne hned.
function _stojanUsad(hned) {
  var k = _stojan; if (!k) return;
  cancelAnimationFrame(k.an);
  var n = k.runy.length; k.p = ((Math.round(k.cil === null ? k.p : k.cil) % n) + n) % n; k.cil = null; k.tah = null; _stojanKresli();
  var r = k.runy[k.p], telo = document.getElementById('cd-body');
  if (r === activeCollRune) return;
  if (hned || _navKlid()) { _collPopis(r); return; }
  activeCollRune = r; loadCollAudio(lang); telo.classList.add('swap');
  setTimeout(function () { if (activeCollRune === r) _collPopis(r); telo.classList.remove('swap'); }, 150);
}
(function () {
  var el = document.getElementById('cd-rack'); if (!el) return;
  el.addEventListener('pointerdown', function (e) {
    var k = _stojan; if (!k || e.button || k.tah) return;
    cancelAnimationFrame(k.an);
    k.tah = { id: e.pointerId, x: e.clientX, y: e.clientY, p: k.p, l: k.p, t: performance.now(), v: 0, hnul: false };
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', function (e) {
    var k = _stojan, s = k && k.tah; if (!s || s.id !== e.pointerId) return;
    if (!s.hnul) { if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6) return; s.hnul = true; k.cil = null; el.classList.add('drag'); }
    k.p = s.p - (e.clientX - s.x) / 112;
    var ted = performance.now(), dt = ted - s.t; if (dt > 8) { s.v = .6 * s.v + .4 * (k.p - s.l) / dt; s.l = k.p; s.t = ted; }
    _stojanKresli();
  });
  function konec(e) {
    var k = _stojan, s = k && k.tah; el.classList.remove('drag'); if (!s || s.id !== e.pointerId) return;
    k.tah = null;
    if (s.hnul) { var v = performance.now() - s.t > 90 ? 0 : s.v; _stojanJed(Math.round(k.p + Math.max(-6, Math.min(6, v * 170)))); return; }
    var x = e.clientX - el.getBoundingClientRect().left - el.clientWidth / 2, a = Math.abs(x);
    _stojanJed(Math.round(k.p) + (e.type !== 'pointerup' || a < 62 ? 0 : a < 158 ? Math.sign(x) : 2 * Math.sign(x)));   // pointercancel = stránka se posouvá svisle
  }
  el.addEventListener('pointerup', konec); el.addEventListener('pointercancel', konec);
  el.addEventListener('keydown', function (e) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, k = _stojan;
    if (!d || !k || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); _stojanJed((k.cil === null ? Math.round(k.p) : k.cil) + d);
  });
})();
// ── RUNA VYSTOUPÍ Z MŘÍŽKY (2026-12-28, owner „kolekce 3. nejlepsi!“, DECISIONS 2026-12-28 (7), model docs/nahledy/2026-12-28-kolekce-otevreni.html)
// Jen telefon (na počítači stojí mřížka i popis vedle sebe) a jen bez omezeného pohybu. Obrazovka se přepne HNED jako dřív; let je kresba nad ní,
// která nic nedrží: ťuknutí ho utne, ‹ BACK i krok zpět fungují od první chvíle. Staré prvky dožijí jako nehybné otisky na svém místě.
var _collLet = null;   // { pryc: prvky ke smazání, skryte: kameny schované za letícím, an: běžící animace, cas }
function _letSmi() { return !_navSiroky() && !_navKlid() && document.visibilityState === 'visible' && typeof document.body.animate === 'function'; }
// Kde a jak široký je kámen doopravdy nakreslený: v mřížce má kolem kresby volné místo, na stojanu ne.
function _kamenMisto(svg) {
  var b = svg.getBoundingClientRect(), v = svg.viewBox.baseVal;
  return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: v.width * Math.min(b.width / v.width, b.height / v.height) };
}
// Před přepnutím: místo kamene a otisky toho, co z obrazovky zmizí.
function _letPriprav(svg, ids) {
  if (!svg || !svg.getClientRects().length) return null;
  svg.setAttribute('data-let', '');
  var otisky = ids.map(function (id) {
    var e = document.getElementById(id); if (!e || !e.getClientRects().length) return null;
    var b = e.getBoundingClientRect(), s = getComputedStyle(e), o = e.cloneNode(true);
    o.removeAttribute('id'); o.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
    o.classList.add('coll-otisk'); o.setAttribute('aria-hidden', 'true'); o.inert = true;
    o.style.cssText += ';left:' + b.left + 'px;top:' + b.top + 'px;width:' + b.width + 'px;margin:0;padding:' + s.padding;
    return o;
  }).filter(Boolean);
  svg.removeAttribute('data-let');
  return { misto: _kamenMisto(svg), svg: svg, otisky: otisky };
}
// Letící kámen má velikost cíle nebo zdroje, podle toho, který je větší, ať je kresba ostrá.
function _letKamen(z, kam, svg, kroky, ms) {
  var w = Math.max(z.w, kam.w), v = svg.viewBox.baseVal, h = w * v.height / v.width, f = document.createElement('div'), k = svg.cloneNode(true);
  var kde = function (m) { return 'translate(' + (m.x - w / 2).toFixed(1) + 'px,' + (m.y - h / 2).toFixed(1) + 'px) scale(' + (m.w / w).toFixed(4) + ')'; };
  k.removeAttribute('class'); k.style.cssText = 'display:block;width:100%;height:auto';
  f.className = 'coll-let'; f.setAttribute('aria-hidden', 'true'); f.style.width = w + 'px'; f.appendChild(k);
  return { el: f, start: function () { return f.animate(kroky(kde(z), kde(kam)), { duration: ms, fill: 'both' }); } };
}
function _letSpust(pryc, skryte, animace, ms, potom) {
  pryc.forEach(function (e) { document.body.appendChild(e); });
  skryte.forEach(function (e) { e.style.visibility = 'hidden'; });
  _collLet = { pryc: pryc, skryte: skryte, an: animace(), cas: setTimeout(function () { _letKonec(); if (potom) potom(); }, ms) };
  document.addEventListener('pointerdown', _letKonec, true);
}
function _letKonec() {
  var l = _collLet; if (!l) return;
  _collLet = null; clearTimeout(l.cas); document.removeEventListener('pointerdown', _letKonec, true);
  l.an.forEach(function (a) { a.cancel(); }); l.pryc.forEach(function (e) { e.remove(); }); l.skryte.forEach(function (e) { e.style.visibility = ''; });
}
function _stojanKamen() { return _stojan && _stojan.kusy[_stojan.jm] && _stojan.kusy[_stojan.jm].s; }
// 0–200 ms kámen v mřížce zazáří a ostatní ztmavnou · do 660 ms doletí na místo velké runy, mřížka zmizí a rozsvítí se text.
function _letOtevri(o) {
  var cil = _stojanKamen(); if (!cil) return;
  var f = _letKamen(o.misto, _kamenMisto(cil), cil, function (a, b) { return [
    { transform: a, filter: 'drop-shadow(0 0 0 rgba(255,191,0,0))', easing: 'ease-out' },
    { transform: a, filter: 'drop-shadow(0 0 14px rgba(255,191,0,.9))', offset: .3, easing: 'cubic-bezier(.3,0,.15,1)' },
    { transform: b, filter: 'drop-shadow(0 0 0 rgba(255,191,0,0))' }]; }, 660);
  o.otisky.forEach(function (e) { var c = e.querySelector('[data-let]'); if (c) c.style.visibility = 'hidden'; });
  _letSpust(o.otisky.concat(f.el), [cil], function () {
    return [f.start(), document.getElementById('coll-detail').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 360, fill: 'both' })]
      .concat(o.otisky.map(function (e) { return e.animate([{ opacity: 1 }, { opacity: .4, offset: .45 }, { opacity: 0 }], { duration: 440, fill: 'both' }); }));
  }, 660);
}
// ‹ BACK: kámen letí 380 ms do mřížky k runě, u které člověk skončil, a tam krátce zasvítí.
function _letZavri(o, svg) {
  var f = _letKamen(o.misto, _kamenMisto(svg), o.svg, function (a, b) { return [{ transform: a, easing: 'cubic-bezier(.3,0,.15,1)' }, { transform: b }]; }, 380);
  o.otisky.forEach(function (e) { var c = e.querySelector('[data-let]'); if (c) c.style.visibility = 'hidden'; });
  _letSpust(o.otisky.concat(f.el), [svg], function () {
    return [f.start()].concat(['coll-uvod', 'visitor-coll-notice', 'coll-grid'].map(function (id) { return document.getElementById(id).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, fill: 'both' }); }))
      .concat(o.otisky.map(function (e) { return e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'both' }); }));
  }, 380, function () { svg.classList.add('doma'); setTimeout(function () { svg.classList.remove('doma'); }, 700); });
}
// ‹ BACK: zpět do mřížky na totéž místo; hlas runy se zastaví.
function closeCollDetail() {
  if (!_collOte) return;
  _letKonec();
  _stojanUsad(true);   // otáčí-li se ještě, platí runa, ke které míří
  var odkud = _letSmi() ? _letPriprav(_stojanKamen(), ['cd-rack', 'cd-tema', 'cd-body']) : null;
  _collOte = false;
  loadCollAudio(lang);
  document.getElementById('apane-collection').classList.remove('coll-ote');
  if (_navSiroky()) return;
  window.scrollTo(0, _collY);
  const c = activeCollRune && document.querySelector('#coll-grid [data-rune="' + activeCollRune.n + '"]');
  if (!c) return;
  // na stojanu se dá dojít k runě, která je v mřížce mimo obrazovku: mřížka se k ní posune, jinak zůstane, kde byla
  const b = c.getBoundingClientRect();
  if (c.getClientRects().length && (b.top < _podListou() || b.bottom > window.innerHeight)) c.scrollIntoView({ block: 'center' });
  c.focus({ preventScroll: true });
  if (odkud) _letZavri(odkud, c.querySelector('.coll-svg'));
}

// Navod pod statickou runou (KUKY 2026-09-23). Obsah se maluje z UI_TEXT pri otevreni a pri
// otevreni detailu jine runy — ne v updateUIText (§14: stavovy obsah tam nepatri). Nadpis je
// staticky preklad, ten nastavuje updateUIText. Sbaleny: sedm radku by pod kazdou runou zakrylo to,
// kvuli cemu tam clovek prisel (Runarovo uceni).
// Text runy v Kolekci — 4 odstavce z UI_TEXT.coll_rune (KUKY 2026-09-23: „v Kolekci má pod runou být text přesně
// pro tu runu z mých popisů, i se závěrečnou otázkou“). Nahradil obecný návod, který se přesunul do záložky čtení.
function _paintCollRuneText(r) {
  var box = document.getElementById('cd-rune-text');
  if (!box) return;
  box.innerHTML = '';
  var vse = t('coll_rune'), odst = (vse && r && vse[r.n]) || [];
  odst.forEach(function (x, i) {   // poslední odstavec je otázka: zlatou kurzívou uprostřed, jako ✦ u čtení (2026-12-27)
    var p = document.createElement('p'); p.textContent = x; if (i && i === odst.length - 1) p.className = 'coll-otazka'; box.appendChild(p);
  });
  box.style.display = odst.length ? '' : 'none';
}
// Návod HOW IT WORKS a BEFORE WE BEGIN: slovo u názvu obrazovky čtení a panel (navodOtevri níž). Do 2027-01-01 dva řádky ve formuláři,
// zabíraly 116 px nad kameny (owner: „aby to nezabiralo moc mista pro neco co muze byt dulezitejsi“, W-68).
function _paintGuide() {
  setText('jak-txt', t('guide_title')); document.getElementById('jak-btn').setAttribute('aria-label', t('guide_title')); setText('navod-tab-guide', t('guide_title')); setText('navod-tab-ritual', t('reader_card1_lbl'));
  _navodText('ritual-box', [t('ritual_text')]);
  // křížek každého okna má jméno pro čtečku (2027-01-01: do té doby jen v návodu, jinde četla „multiplication x“ nebo nic)
  document.querySelectorAll('.modal-close,.redeem-close,.side-panel-close').forEach(function (z) { z.setAttribute('aria-label', t('navod_zavrit')); });
  _navodKresli();
}
function _navodText(id, radky) {
  var box = document.getElementById(id); if (!box) return;
  box.innerHTML = '';
  radky.forEach(function (r) { var p = document.createElement('p'); p.textContent = r; box.appendChild(p); });
}
// „?“ u popisků formuláře: otevřená nejvýš jedna věta; ťuknutím na týž popisek se vrátí „?“ (vykreslí ji _updateAreaSeekLabels).
var _hintOtevrena = '';
function toggleFormHint(k) {
  _hintOtevrena = _hintOtevrena === k ? '' : k;
  _updateAreaSeekLabels();
  var b = document.querySelector('.hint-tgl[data-hint="' + k + '"]'); if (b) b.focus({ preventScroll: true });   // překreslení by klávesnici vzalo místo
}
// ─── „WHERE TO START“ — jednou pro každého, i návštěvníka (KUKY 2026-10-11, DECISIONS 2026-10-11 (65)) ───────────────────────────
// Proč: číst runy, a hlavně to, co Rúnar říká, není napoprvé samozřejmé; vysvětlení stojí v Kolekci pod každou runou („How Rúnar sees the
// rune“) a v HOW IT WORKS. Okno se ukáže jednou (pamatuje si prohlížeč, ne účet — owner schválil) a nikdy přes jiné okno; zavření ho zasune
// tam, kde ho člověk příště najde (owner: „viditelně se tam musí nějakým hezkým efektem zasunout, zajet“): na čtení do slova HOW IT WORKS,
// u Rúnara do šipky. Není to pozdrav při přihlášení — RUNAR_DESIGN.md „žádné uvítací okno při přihlášení“ platí dál.
var WTS_KLIC = 'runar_wts_seen', _wtsPokusu = 0;
function _wtsVidel() { try { return localStorage.getItem(WTS_KLIC) === '1'; } catch (e) { return true; } }   // bez úložiště radši nikdy než pokaždé
function _wtsPaint() {
  if (!document.getElementById('wts-title')) return;
  setText('wts-title', t('wts_title')); setText('wts-l1', t('wts_l1')); setText('wts-l2', t('wts_l2'));
  setText('wts-note', tp('wts_note', { guide: t('guide_title') }));
  setText('wts-open', t('wts_open')); setText('wts-later', t('wts_later'));
}
// Kadidlo v záložce BEFORE WE BEGIN (owner 2026-10-30: „insent kouř výborně“, „K1 … dej to do appky“): po otevření záložky z něj ~4 s stoupá
// kouř, pak klidná ikona. Do 2027-01-01 stálo u nadpisu ve formuláři a kouřilo jednou za načtení appky.
var _kadCas = null;
function _kadidlo() {
  var s = document.querySelector('#kadidlo svg'); if (!s) return;
  clearTimeout(_kadCas); s.classList.remove('kad-hori'); void s.getBoundingClientRect();
  s.classList.add('kad-hori');
  _kadCas = setTimeout(function () { s.classList.remove('kad-hori'); }, 4200);
}
function maybeShowWhereToStart() {
  var m = document.getElementById('wts-modal');
  if (!m || _wtsVidel() || m.classList.contains('open')) return;
  if (document.documentElement.classList.contains('uvod')) { setTimeout(maybeShowWhereToStart, 400); return; }   // až po úvodní obrazovce (2026-12-25)
  // jen na první (Rúnarově) obrazovce nebo ve čtení a nikdy přes jiné okno (přihlášení, souhlas testera) — jinak to zkusí za chvíli
  if ((activeAppTab !== 'runar' && activeAppTab !== 'reading') || document.querySelector('.modal-overlay.open')) {
    if (++_wtsPokusu < 40) setTimeout(maybeShowWhereToStart, 1500);
    return;
  }
  _wtsPaint();
  m.classList.add('open');
  var b = document.getElementById('wts-open'); if (b) b.focus();
}
var _navodCeka = false, _wtsOdchod = false;
// Návod po prvním přihlášení čeká, než člověk na čtení poprvé přijde. (Do 2026-12-27 se tu i rozsvěcel nadpis návodu;
// owner: „text asi už nemusí zlatě blikat“.)
function _pokynyVeCteni() {
  if (_navodCeka) { _navodCeka = false; setTimeout(function () { navodOtevri('guide'); }, 350); }
}
function closeWhereToStart(doKolekce) {
  var m = document.getElementById('wts-modal'), card = document.getElementById('wts-card');
  // 2026-12-26: na Rúnarově obrazovce letí okno do šipky pod lištou (hned nato se z ní poprvé rozbalí nabídka), ve čtení do HOW IT WORKS. Obojí stojí
  // v liště, takže je vidět vždy a stránka se neposouvá (do 2027-01-01 byl cíl ve formuláři pod okrajem)
  var uRunara = activeAppTab === 'runar', cil = uRunara ? document.querySelector('#nav-sipka svg') : document.getElementById('jak-txt');
  try { localStorage.setItem(WTS_KLIC, '1'); } catch (e) {}
  if (!m || !m.classList.contains('open')) return;
  var hotovo = false;
  var dokonci = function () {
    if (hotovo) return; hotovo = true;
    m.classList.remove('open', 'wts-out');
    if (card) { card.style.transform = ''; card.style.opacity = ''; }
    // ukázka nabídky (_navPoprve) počká: na Rúnarově obrazovce by se otevřela a hned zase zavřela
    if (doKolekce) { _wtsOdchod = true; setTimeout(function () { _wtsOdchod = false; showAppTab('collection'); }, 600); }
  };
  var klid = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!card || !cil || !cil.getBoundingClientRect().width) { dokonci(); return; }
  if (klid) { dokonci(); return; }   // bez animací žádný let
  var zasun = function () {
    var c = card.getBoundingClientRect(), r = cil.getBoundingClientRect();
    var dx = (r.left + r.width / 2) - (c.left + c.width / 2), dy = (r.top + r.height / 2) - (c.top + c.height / 2);
    var sk = Math.max(0.06, Math.min(1, r.width / c.width));
    m.classList.add('wts-out');
    card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sk + ')';
    card.style.opacity = '0';
    card.addEventListener('transitionend', dokonci, { once: true });
    setTimeout(dokonci, 900);   // pojistka, kdyby transitionend nepřišel
  };
  zasun();
}

// HOW IT WORKS po PRVNÍM přihlášení otevřené — owner 2026-10-21 přes CODE-web: „možná by to mělo být automaticky rozbalené
// po prvním přihlášení s emailem a pak, jak to máme, zůstat zabalené“; na otázku s kolizemi „8. ano“ (DECISIONS 2026-10-21 (6)).
// První přihlášení = účet založený před méně než dnem (přihlášení kódem účet zakládá) — na novém zařízení se starým účtem nic.
// Jednou na účet a prohlížeč (klíč s id účtu). Ne, když „Where to start“ ještě nikdo neviděl: to se teď ukáže a na návod ukáže samo.
function _navodPoPrvnimPrihlaseni() {
  if (!currentUser || !currentUser.id) return;
  var klic = 'runar_navod_' + currentUser.id;
  try { if (localStorage.getItem(klic) === '1') return; localStorage.setItem(klic, '1'); } catch (e) { return; }
  var zalozen = Date.parse(currentUser.created_at || '');
  if (!zalozen || Date.now() - zalozen > 24 * 3600 * 1000) return;
  var w = document.getElementById('wts-modal');
  if (!_wtsVidel() || (w && w.classList.contains('open'))) return;
  _navodCeka = true;
  if (activeAppTab === 'reading') _pokynyVeCteni();   // jinak až člověk na čtení přijde (2026-12-26)
}
// Hlas rituálu (owner 2026-10-28: ♪ za „+“, přehrát může každý i návštěvník; nahrávka = varianta F, RUNAR_RITUAL_HLAS v configu).
// Týž přehrávač jako čtení (runar-svicka.js), nad textem.
// Nahrávka = jazyk, ve kterém appka OPRAVDU běží (`lang`), a staví se jen při jeho změně — volá ji updateUIText, kterým projde každá změna
// jazyka (uložená volba při startu, profil po přihlášení, přepínač, potvrzené okno „Speak again in …?“). Do 2026-10-29 večer ji stavěl
// setLang z NOVÉHO jazyka hned na začátku a start appky z výchozího IS před načtením uložené volby → appka v EN, rituál islandsky
// (owner: „mám nastavenou appku na EN, ale dostanu IS rituál?“): po zrušeném okně přepnutí u čtení i po každém otevření appky.
// 2026-10-30 (owner „How a reading works … chci taky s hlasem“): týmž způsobem i návod — nahrávky textů jsou data, cesta jedna.
var _HLASY_TEXTU = [
  { prefix: 'rit', host: 'ritual-voice', nadpis: 'navod-tab-ritual', hlas: function () { return typeof RUNAR_RITUAL_HLAS === 'undefined' ? null : RUNAR_RITUAL_HLAS; } },
  { prefix: 'nav', host: 'guide-voice', nadpis: 'navod-tab-guide', hlas: function () { return typeof RUNAR_NAVOD_HLAS === 'undefined' ? null : RUNAR_NAVOD_HLAS; } },
];
function _hlasyTextu() {
  _HLASY_TEXTU.forEach(function (x) {
    var host = document.getElementById(x.host), H = x.hlas();
    if (!host || !H || host.getAttribute('data-lang') === lang) return;
    if (_SVICKY[x.prefix]) svickaStop(x.prefix);
    var h = H[lang] || H.en;
    host.setAttribute('data-lang', lang);
    host.innerHTML = svickaHtml(x.prefix, h.src, { slova: 'voice_btn' }); svickaNapoj(x.prefix);
    svickaNazev(x.prefix, function () { var e = document.getElementById(x.nadpis); return e ? e.textContent.trim() : ''; });
  });
}
// ─── NÁVOD ───────────────────────────────────────────
// HOW IT WORKS a BEFORE WE BEGIN v jednom panelu. Od 2026-12-29 vyjížděl zprava, od 2027-01-01 shora zpod lišty (W-68, owner k náhledu
// docs/nahledy/2027-01-01-navody-kolik-mista.html: „ano, dej do dnešní appky jen HOW IT WORKS“). Vyjede za 0,34 s, zavře se za 0,26 s: křížkem,
// týmž slovem v liště, ťuknutím vedle, Esc, tlačítkem zpět telefonu (runar-pohyb.js) nebo odsunutím prstem nahoru; krátké odsunutí se vrátí.
// Zavřením i přepnutím záložky hlas utichne. Návod se listuje po dvou větách; když ho Rúnar čte, otočí stránku sám
// (RUNAR_NAVOD_HLAS.*.strany = vteřiny, kdy stránka začíná). Kdo mezitím listuje sám, tomu se stránka vrátí až na dalším předělu.
// Panel je tak vysoký jako nejdelší stránka, jinak by šipky při listování uskakovaly pod prstem.
var NAVOD_VET = 2;   // vět na stránku
var _navod = { zal: 'guide', str: 0, hlasStr: -1, bezi: false, odkud: null, mira: '' };
var _NAVOD_HLAS = { guide: 'nav', ritual: 'rit' };
function navodOtevreny() { var n = document.getElementById('navod'); return !!n && !n.hidden; }
function _navodStran() { return Math.ceil((t('guide_lines') || []).length / NAVOD_VET); }
function _navodKresli() {
  if (!document.getElementById('navod')) return;
  var g = _navod.zal === 'guide', n = _navodStran();
  _navod.str = Math.max(0, Math.min(n - 1, _navod.str));
  ['guide', 'ritual'].forEach(function (k) {
    document.getElementById('navod-' + k).hidden = k !== _navod.zal;
    document.getElementById('navod-tab-' + k).setAttribute('aria-selected', String(k === _navod.zal));
  });
  var box = document.getElementById('read-guide'), str = function (i) { _navodText('read-guide', (t('guide_lines') || []).slice(i * NAVOD_VET, (i + 1) * NAVOD_VET)); };
  var mira = lang + box.offsetWidth;   // změří se jednou pro jazyk a šířku
  if (box.offsetWidth && mira !== _navod.mira) {
    _navod.mira = mira; box.style.minHeight = '';
    for (var i = 0, v = 0; i < n; i++) { str(i); v = Math.max(v, box.offsetHeight); }
    box.style.minHeight = v + 'px';
  }
  str(_navod.str);
  document.getElementById('navod').setAttribute('aria-labelledby', 'navod-tab-' + _navod.zal);
  document.getElementById('navod-strany').hidden = !g || n < 2;
  document.getElementById('navod-kde').textContent = (_navod.str + 1) + ' / ' + n;
  var a = document.getElementById('navod-pred'), b = document.getElementById('navod-dal');
  a.disabled = _navod.str === 0; b.disabled = _navod.str === n - 1;
  a.setAttribute('aria-label', t('navod_pred')); b.setAttribute('aria-label', t('navod_dal'));
}
function navodStrana(o) { _navod.str += o; _navodKresli(); document.getElementById('navod-guide').scrollTop = 0; }
function navodZalozka(k) {
  if (k !== _navod.zal) svickaZtis(_NAVOD_HLAS[_navod.zal]);
  if (k === 'ritual' && k !== _navod.zal) _kadidlo();
  _navod.zal = k; _navodKresli(); _navodRoluje();
}
// Text, který se do panelu nevejde, roluje prst; jinak prst panel odsouvá.
function _navodRoluje() {
  ['guide', 'ritual'].forEach(function (k) { var e = document.getElementById('navod-' + k); e.classList.toggle('roluje', e.scrollHeight > e.clientHeight + 1); });
}
function navodSlovo() { if (navodOtevreny()) navodZavri(); else navodOtevri('guide'); }
function _navodPohyb(el, kf, ms, krivka) {
  if (document.hidden || !el.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) ms = 1;
  var a = el.animate(kf, { duration: ms, easing: krivka || 'cubic-bezier(.2,0,.1,1)' });
  return new Promise(function (ok) { a.onfinish = a.oncancel = ok; setTimeout(ok, ms + 200); });
}
function navodOtevri(k) {
  var n = document.getElementById('navod'); if (!n) return;
  if (_navod.bezi) return;
  if (!n.hidden) { navodZalozka(k); return; }
  _navod.zal = k; _navod.str = 0; _navod.hlasStr = -1; _navod.odkud = document.activeElement;
  // posuvník na počítači zmizí; bez náhrady by lišta i se slovem, na které člověk právě klepl, poskočila doprava
  document.body.style.paddingRight = Math.max(0, window.innerWidth - document.documentElement.clientWidth) + 'px';
  n.hidden = false; _navod.bezi = true; _navod.mira = '';
  document.body.classList.add('navod-ote'); document.getElementById('jak-btn').setAttribute('aria-expanded', 'true');
  _navodKresli(); _navodRoluje(); if (k === 'ritual') _kadidlo();
  hloubkaSrovnej();   // zpět v telefonu panel zavře (krok v historii)
  document.getElementById('navod-zavrit').focus({ preventScroll: true });
  _navodPohyb(document.getElementById('navod-clona'), [{ opacity: 0 }, { opacity: 1 }], 340);
  _navodPohyb(document.getElementById('navod-list'), [{ transform: 'translateY(-104%)' }, { transform: 'none' }], 340).then(function () { _navod.bezi = false; });
}
function navodZavri() {
  var n = document.getElementById('navod'), l = document.getElementById('navod-list'), c = document.getElementById('navod-clona');
  if (!n || n.hidden || _navod.bezi) return;
  _navod.bezi = true;
  svickaZtis('nav'); svickaZtis('rit');
  var od = l.style.transform || 'none', op = c.style.opacity || 1;   // odsouvá-li ho prst, pokračuje odtud
  _navodPohyb(c, [{ opacity: op }, { opacity: 0 }], 260);
  _navodPohyb(l, [{ transform: od }, { transform: 'translateY(-104%)' }], 260, 'cubic-bezier(.4,0,.9,.6)').then(function () {
    _navod.bezi = false; n.hidden = true; l.style.transform = ''; c.style.opacity = '';
    document.body.classList.remove('navod-ote'); document.body.style.paddingRight = ''; document.getElementById('jak-btn').setAttribute('aria-expanded', 'false'); hloubkaSrovnej();
    if (_navod.odkud && _navod.odkud.focus && _navod.odkud !== document.body) _navod.odkud.focus({ preventScroll: true });
  });
}
function _navodNapoj() {
  var n = document.getElementById('navod'), l = document.getElementById('navod-list'), c = document.getElementById('navod-clona'), p = null, tah = 0;
  if (!n) return;
  n.addEventListener('timeupdate', function (e) {   // hlas čte dál → stránka se otočí s ním
    if (e.target.id !== 'nav-a' || e.target.paused) return;
    var st = (RUNAR_NAVOD_HLAS[lang] || RUNAR_NAVOD_HLAS.en).strany, i = 0;
    while (i + 1 < st.length && e.target.currentTime >= st[i + 1]) i++;
    if (i === _navod.hlasStr) return;
    _navod.hlasStr = i; if (i !== _navod.str) navodStrana(i - _navod.str);
  }, true);
  n.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); navodZavri(); return; }
    if (e.key === 'Tab') {   // klávesnice zůstává v panelu
      var f = [].filter.call(n.querySelectorAll('button,[tabindex="0"]'), function (x) { return !x.disabled && x.getClientRects().length; });
      var i = f.indexOf(document.activeElement), j = e.shiftKey ? i - 1 : i + 1;
      if (i < 0 || j < 0 || j >= f.length) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      return;
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.getAttribute('role') !== 'slider' && _navod.zal === 'guide') {
      e.preventDefault(); navodStrana(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  l.addEventListener('pointerdown', function (e) {
    p = _navod.bezi || e.target.closest('.svp,.roluje') ? null : { x: e.clientX, y: e.clientY, t: performance.now(), d: 0, id: e.pointerId, jede: false };
  });
  l.addEventListener('pointermove', function (e) {
    if (!p || e.pointerId !== p.id) return;
    var d = p.y - e.clientY;   // nahoru
    if (!p.jede) { if (Math.abs(d) < 8 || Math.abs(e.clientX - p.x) > Math.abs(d)) return; p.jede = true; l.setPointerCapture(e.pointerId); }
    p.d = Math.max(0, d); l.style.transform = 'translateY(' + -p.d + 'px)'; c.style.opacity = 1 - p.d / l.offsetHeight;
  });
  var pust = function () {
    var q = p; p = null; if (!q || !q.jede) return;
    tah = performance.now();
    if (q.d > l.offsetHeight * .32 || q.d / (performance.now() - q.t) > .5) { navodZavri(); return; }
    _navodPohyb(l, [{ transform: 'translateY(' + -q.d + 'px)' }, { transform: 'none' }], 200); l.style.transform = ''; c.style.opacity = '';
  };
  l.addEventListener('pointerup', pust); l.addEventListener('pointercancel', pust);
  l.addEventListener('click', function (e) { if (performance.now() - tah < 120) { e.preventDefault(); e.stopPropagation(); } }, true);   // konec tahu není ťuknutí
  // Lišta zůstává nad panelem na očích. Ťuknutí kamkoli do ní (mimo slovo) je ťuknutí vedle: panel zavře a nic jiného neudělá.
  document.addEventListener('click', function (e) {
    if (!navodOtevreny() || !e.target.closest || !e.target.closest('.topbar') || e.target.closest('#jak-btn')) return;
    e.preventDefault(); e.stopPropagation(); navodZavri();
  }, true);
  window.addEventListener('resize', function () { if (navodOtevreny()) { _navodKresli(); _navodRoluje(); } });
}

// Hlas runy: nota pod jménem runy jako u čtení. Rúnar tu říká jiný text, než je napsaný, proto se jeho slova po ťuknutí rozvinou pod notou
// a popis runy zůstane pod nimi (owner 2026-12-31, T-56; od 2026-12-27 stálo tlačítko až pod popisem). Mluví vždy jazykem appky (KUKY 2026-09-23).
function _collNahravky(l) { return (activeCollRune && collAudioMap[activeCollRune.n]?.[l]) || []; }
function loadCollAudio(l) {
  if (!activeCollRune) return;
  const je = _collNahravky(l).length > 0;
  svickaStop('coll');   // rozehrávající se hlas by po přepsání mluvil bez ovládání (2026-12-30)
  document.getElementById('cd-nota').innerHTML = je ? svickaMisto('coll') : _collNacteno ? `<div class="coll-no-audio">${t('coll_no_audio')}</div>` : '';   // §10, 2026-09-23
  document.getElementById('cd-listen').classList.remove('on');
  document.getElementById('cd-audio-text').textContent = '';
}
function poslechKolekce() {
  const rows = _collNahravky(lang), a = document.getElementById('coll-a');
  if (!rows.length) return;
  const pick = rows[Math.floor(Math.random() * rows.length)];   // víc nahrávek jedné runy: pokaždé jiná
  document.getElementById('cd-audio-text').textContent = pick.text || '';
  document.getElementById('cd-listen').classList.toggle('on', !!pick.text);
  if (!pick.audio_url) { document.getElementById('cd-nota').innerHTML = `<div class="coll-no-audio">${t('coll_audio_missing')}</div>`; return; }   // §10, 2026-09-23
  a.src = pick.audio_url;
  svickaNazev('coll', rnSplit(activeCollRune).name, activeCollRune);
  svickaPrepni('coll');
}


// ─── MŘÍŽKA 25 RUN PODLE VÝŠKY OBRAZOVKY ─────────────────
// 2026-12-27 (owner: „na starší Apple se nevejde Let the runes decide … přizpůsobit obrazovku“): kameny a mezery se zmenší právě o tolik, aby
// se mřížka i s tlačítkem pod ní vešla. Výška = 100svh, tedy s vysunutými lištami prohlížeče: v Safari a Chromu je obrazovka nižší než
// v appce z plochy a s lištami by se měnila pod rukou. Pod 34 px výšky kámen neklesne; islandský výklad pod jménem se schová dřív, než by
// kámen klesl pod 40. Když ani to nestačí, tlačítko runy dne drží u spodního okraje (#rod-random v runar-reader.css).
var _svhMerka = null;
function _vyskaObrazovky() {
  if (!_svhMerka) { _svhMerka = document.createElement('div'); _svhMerka.style.cssText = 'position:fixed;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(_svhMerka); }
  return _svhMerka.offsetHeight || window.innerHeight || 0;   // starší prohlížeč svh nezná
}
var _MRIZKY = { 'rod-grid': 'rod-random', 'reader-grid': 'btn-random' };
function mrizkaVejdi(id) {
  var g = document.getElementById(id), konec = document.getElementById(_MRIZKY[id]), app = document.querySelector('.app');
  var p = g && g.closest('[id^="apane-"]'), k0 = g && g.querySelector('.rb:not(.on) .rb-svg');   // vybraný kámen je zvětšený, míra je z ostatních
  if (!k0 || !konec || !p || !app || !g.getClientRects().length) return;
  g.style.removeProperty('--kamen'); g.style.removeProperty('--mezera'); g.classList.remove('names-only');
  var h0 = k0.getBoundingClientRect().height, m0 = parseFloat(getComputedStyle(g).rowGap) || 0, pomer = m0 / h0;
  var info = document.getElementById('reader-rune-info'), pol = konec.style.position;
  var cil = function () {   // výška kamene, se kterou konec tlačítka vyjde nad spodní okraj
    konec.style.position = 'static';
    var dolni = app.getBoundingClientRect().top + window.scrollY + parseFloat(getComputedStyle(app).paddingTop) + konec.getBoundingClientRect().bottom - p.getBoundingClientRect().top;
    konec.style.position = pol;
    if (id === 'reader-grid' && info) dolni -= Math.max(0, info.offsetHeight - (parseFloat(getComputedStyle(info).minHeight) || 0));   // popis vybrané runy mřížku nezmenší pod rukou
    return (5 * h0 + 4 * m0 - (dolni + 12 - _vyskaObrazovky())) / (5 + 4 * pomer);
  };
  var h = cil();
  if (h >= h0) return;
  if (h < 40 && g.querySelector('.rb-t')) { g.classList.add('names-only'); h = cil(); if (h >= h0) return; }
  h = Math.max(34, h);
  g.style.setProperty('--kamen', (h * 72 / 88).toFixed(1) + 'px'); g.style.setProperty('--mezera', (h * pomer).toFixed(1) + 'px');
}
function _mrizkyVejdi() { Object.keys(_MRIZKY).forEach(mrizkaVejdi); }
window.addEventListener('resize', _mrizkyVejdi);

// ─── RANDOM RUNE DRAW ────────────────────────────────────
// _losTah = pořadí běžícího tahu. Klepnutí na kámen nebo nová mřížka (jazyk, ‹ BACK) ho zruší, HEAR RÚNAR SPEAK je po dobu tahu vypnuté
// (2026-12-30): do té doby šlo spustit čtení s dřív vybranou runou a světlo pak runu vyměnilo pod hotovým čtením.
var _losTah = 0;
function drawRandomRune() {
  if (_spreadPlny()) return;
  var buttons = Array.from(document.querySelectorAll('#reader-grid .rb')).filter(function(b){ return !b.disabled; });
  if (!buttons.length) return;
  var randomBtn = document.getElementById('btn-random');
  if (randomBtn) randomBtn.disabled = true;
  document.querySelectorAll('#reader-grid .rb.on').forEach(function (b) { b.classList.remove('on'); });   // světlo běží po celých kamenech, ne po ztmavených
  readerRune = null; document.getElementById('reader-rune-info').textContent = '';
  var mluv = document.getElementById('btn-speak'); if (mluv) mluv.disabled = true;
  _tahStav();
  var muj = ++_losTah;
  var plati = function () { return muj === _losTah && buttons[0].isConnected; };

  losBeh(buttons, plati, buttons, function (b) { if (b) b.click(); if (randomBtn) randomBtn.disabled = false; });
}
function bezPohybu() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
// Světlo běží po kamenech, zpomaluje a na jednom zůstane (tah čtení i runa dne). padne = kameny, ze kterých smí padnout poslední (pole, nebo slib
// pole). hotovo(kámen) se volá vždy; kámen chybí, když tah mezitím přestal platit. Při omezeném pohybu nic neběží, runa padne hned.
function losBeh(kameny, plati, padne, hotovo) {
  var cekej = [], i, krok = 0, sviti = null, z = function (p) { return p[Math.floor(Math.random() * p.length)]; };
  for (i = 0; i < 15; i++) cekej.push(60);
  for (i = 0; i < 8; i++) cekej.push(80 + i * 25);
  cekej.push(300, 450, 600);
  if (bezPohybu()) cekej = [0];
  function rozsvit(b) { if (sviti) sviti.classList.remove('flashing'); sviti = b; if (b) b.classList.add('flashing'); }
  function tick() {
    if (!plati()) { rozsvit(null); hotovo(null); return; }
    if (++krok < cekej.length) { rozsvit(z(kameny)); setTimeout(tick, cekej[krok]); return; }
    Promise.resolve(padne).then(function (p) {
      rozsvit(plati() ? z(p) : null);
      var b = sviti;
      setTimeout(function () { rozsvit(null); hotovo(b && plati() ? b : null); }, 250);
    });
  }
  tick();
}
// Světlo jednou oběhne vybraný kámen v mřížce (1,1 s)
function obehniKamen(b, r) {
  document.querySelectorAll('.rb .obeh').forEach(function (e) { e.remove(); });
  b.insertAdjacentHTML('beforeend', obehHtml(r, 'obeh-once'));
  var o = b.querySelector('.obeh'); if (o) o.addEventListener('animationend', function () { o.remove(); });
}

// ─── RUNE GRID ───────────────────────────────────────────
// Stav tahu na mřížce (2026-12-27, W-17): .vybrano = runa je vybraná (ostatní kameny ztmavnou), .lze-cist = hlavní tlačítko jde použít
// (drží u spodního okraje ono, ne náhodný tah). Třídy, ne :has(): starší iPhony ho neznají. Volá se všude, kde se mění výběr nebo tlačítko.
function _tahStav() {
  var g = document.getElementById('reader-grid'), b = document.getElementById('btn-speak');
  if (!g || !g.classList) return;
  g.classList.toggle('vybrano', !!g.querySelector('.rb.on'));
  g.classList.toggle('lze-cist', !!b && !b.disabled);
}
function buildGrid() {
  const grid = document.getElementById('reader-grid');
  grid.innerHTML = '';
  RUNES.forEach(r => {
    const btn = document.createElement('button');
    btn.className = 'rb';
    btn.dataset.rune = r.n;
    btn.innerHTML = runaDlazdiceHtml(r, 'rb');
    btn.onclick = () => {
      _losTah++;
      if (_spreadPlny()) return;   // výklad má všechny runy: další kámen by jen zablokoval HEAR (první klepnutí na něj nic neudělalo, 2026-12-30)
      grid.querySelectorAll('.rb').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); obehniKamen(btn, r);
      readerRune = r;
      if (typeof _paintImgPin === 'function') _paintImgPin();   // 2026-10-06: volba obrazu pro admina patří k vybrané runě
      document.getElementById('reader-rune-info').innerHTML = runeSvg(r, { frame: false, cls: 'rune-svg-fl' }) + ' ' + escapeHtml(rn(r)) + ' — ' + escapeHtml(rk(r));
      var _bsp = document.getElementById('btn-speak');
      if (_bsp) {
        _bsp.disabled = false;
        if (_spreadMode !== 'single') _bsp.textContent = t('speak_btn_add');
      }
      _tahStav();
    };
    grid.appendChild(btn);
  });
  // Mřížka se kreslí znovu i uprostřed tahu (přepnutí jazyka): vybraná runa zůstane vybraná a položená ve výkladu nejde vzít podruhé (2027-01-02).
  if (readerRune) { const b = grid.querySelector('.rb[data-rune="' + readerRune.n + '"]'); if (b) { b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); } }
  if (typeof _syncGridUsed === 'function') _syncGridUsed();
  _tahStav();
}

// ─── PILLS ───────────────────────────────────────────────
// ⚠️ Pilulky si ukladaji LOKALIZOVANY POPISEK, ne index (radky nize: readerUser.area = label).
// Po prepnuti jazyka tak v readerUser zustal popisek ve STARE reci a rozesly se dve veci:
// pilulka se vykreslila jako NEVYBRANA (label === current uz nesedi), ale hodnota zit neprestala
// a dosla az do promptu — islandske cteni dostalo radku „Svið: Career & Creativity“ (§2).
// Remap pres INDEX je idempotentni: co uz je v aktualnim jazyce, projde beze zmeny; co v
// seznamech vubec neni (volny text z gen_batch, 'spread' z DB), se nechava byt — na to ma
// _domainContext vlastni zachytnou sit. Nalezeno ctenim pri stavbe Ask napovedy, ne testem.
function _syncPillLang(u) {   // bez argumentu volby formuláře, jinak kopie voleb hotového čtení (_volbyCteni)
  u = u || (typeof readerUser === 'undefined' ? null : readerUser);
  if (!u) return u;
  [['area', typeof AREAS === 'undefined' ? null : AREAS],
   ['seeking', typeof SEEKS === 'undefined' ? null : SEEKS],
   ['intention', typeof INTENTIONS === 'undefined' ? null : INTENTIONS]].forEach(function (p) {
    var klic = p[0], D = p[1], v = u[klic];
    if (!v || !D) return;
    var i = (D.en || []).indexOf(v);
    if (i === -1) i = (D.is || []).indexOf(v);
    var cil = D[lang] || D.en || [];
    if (i >= 0 && cil[i]) u[klic] = cil[i];
  });
  return u;
}
// Zámky voleb závisí na přihlášení a na tom, jestli je další čtení to volné. Změní-li se to bez načtení stránky (přihlášení kódem z e-mailu, kód
// z karty), zůstávaly pilulky zamčené jako pro návštěvníka (2027-01-02). Volá updateAuthUI při každé změně účtu.
var _volbyStav = '';
function _volbyKlic() { return (currentUser ? 1 : 0) + '|' + _volneCteniDalsi(); }
function volbyPodleUctu() { if (_volbyStav && _volbyStav !== _volbyKlic()) { buildPills(); _updateAreaSeekLabels(); } }
function buildPills() {
  _volbyStav = _volbyKlic();
  _syncPillLang();
  zavojPryc('zavoj-volby');   // stav voleb se mění (přihlášení, karta, jazyk) — starý závoj nepatří k novému
  const _isVisitor = !currentUser;
  const _volne = _volneCteniDalsi(), _lim = TIER_LIMITS.rune_seeker;
  const _areaUnlocked = _volne ? _lim.free_reading_areas : undefined;
  const _seekUnlocked = _volne ? _lim.free_reading_seeks : undefined;
  buildPillGroup('area-pills', AREAS[lang], 'area', _areaUnlocked, _isVisitor);
  buildPillGroup('seek-pills', SEEKS[lang], 'seek', _seekUnlocked, _isVisitor);
  buildPillGroup('intention-pills', INTENTIONS[lang] || INTENTIONS.en, 'intention', undefined, _isVisitor);
  ['area-pills', 'seek-pills', 'intention-pills'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('pills-locked', _isVisitor);
  });
}
// Zamčená runa v Kolekci (2026-10-22, DECISIONS 2026-10-22 (4) bod 9): rozsvítí tlačítko pozvánky nad mřížkou; je-li pozvánka mimo
// obrazovku (dole v mřížce), dojede k ní — jinak by klepnutí zase nedělalo nic viditelného (důvod hlášky z 2026-10-12).
function _kolekceZamek() {
  const n = document.getElementById('visitor-coll-notice'), b = document.getElementById('vcn-btn');
  if (n) { const r = n.getBoundingClientRect(); if (r.top < _podListou() || r.bottom > (window.innerHeight || 0)) _posunPodListu(n, false, 8); }
  if (b && typeof window.rozsvit === 'function') window.rozsvit(b);
}
// Klepnutí na zamčenou volbu ve formuláři (owner 2026-11-01, náhled teaserů body 3–4, docs/nahledy/2026-11-01-teasery.html): u voleb, kde
// člověk klepl, se rozzáří závoj (zavoj, runar-utils.js); pilulka se nevybere. Návštěvník: „{co} opens with {tier}“ + BECOME A {TIER} →
// (přihlášení). Rune Seeker, jehož další čtení je volné (_volneCteniDalsi): „všechno otevírá karta“ + YOUR {CARD} → (okno cesty rovnou
// na kartě, _kartaVOkne). Do té doby návštěvník dostal štítek u popisku a svíčku na tlačítku v horním pruhu (2026-10-19, DECISIONS
// 2026-10-19 (9)) a Rune Seekerovi zamčená volba na klepnutí mlčela (pointer-events:none).
function _zamekKlep(type) {
  const kotva = document.getElementById(type + '-pills');
  if (!currentUser) zavoj('zavoj-volby', kotva, tp('zavoj_' + type, { tier: tierLabel('rune_seeker', lang) }), tlacitkoNavstevnika(), openAuthModal, true);
  else zavoj('zavoj-volby', kotva, tp('zavoj_' + type + '_card', { card: vl('card', lang, 'dat_def') }),
    tp('zavoj_card_btn', { card: vl('card', lang, 'def').toUpperCase() }), _kartaVOkne, true);
}
function buildPillGroup(containerId, items, type, unlockedCount, visitorLock) {
  const c = document.getElementById(containerId); if (!c) return;
  const current = type === 'area' ? readerUser.area
    : type === 'seek' ? readerUser.seeking
    : readerUser.intention;
  c.innerHTML = '';
  items.forEach((label, idx) => {
    const locked = unlockedCount !== undefined && idx >= unlockedCount;
    const p = document.createElement('button');   // 2026-12-30: dřív <div>, volba nešla vybrat klávesnicí ani čtečkou obrazovky
    p.type = 'button';
    p.setAttribute('aria-pressed', String(label === current && !locked));
    p.className = 'pill' + (label === current && !locked ? ' on' : '') + (locked ? ' pill-locked' : '');
    p.textContent = label;
    if (visitorLock || locked) {   // zamčená (návštěvník celá skupina, Rune Seeker před volným čtením část) — klepnutí rozzáří závoj, nevybere
      p.setAttribute('aria-disabled', 'true');
      p.setAttribute('aria-describedby', 'zavoj-volby');
      p.onclick = function () { _zamekKlep(type); };
    } else if (!locked) {
      p.onclick = () => {
        const isOn = p.classList.contains('on');
        c.querySelectorAll('.pill:not(.pill-locked)').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
        p.setAttribute('aria-pressed', String(!isOn));
        if (!isOn) {
          p.classList.add('on');
          if (type === 'area') readerUser.area = label;
          else if (type === 'seek') readerUser.seeking = label;
          else readerUser.intention = label;
        } else {
          if (type === 'area') readerUser.area = '';
          else if (type === 'seek') readerUser.seeking = '';
          else readerUser.intention = '';
        }
      };
    }
    c.appendChild(p);
  });
}

// ─── CORRECTIONS ─────────────────────────────────────────
async function loadCorrections() {
  var raw = [];
  try {
    const { data } = await sb.from('runar_corrections').select('*').order('created_at');
    raw = data || [];
  } catch { raw = []; }
  // 2026-10-12 (CODE-tune): pryč místní doplněk z localStorage `runar_corrections` (od bcfc1cd, 2026-05-16). Ten klíč v celé historii
  // nic nezapsalo (shrine si při výpadku DB ukládá `runar_corr`, jiný klíč) — a cokoli by tam stálo, šlo by rovnou do promptu.
  // Gated by CORRECTIONS_IN_PROMPT (config): loaded for in-context prompt guidance (getCorrPrompt).
  corrections = (typeof CORRECTIONS_IN_PROMPT !== 'undefined' && !CORRECTIONS_IN_PROMPT)
    ? [] : normalizeCorrections(raw);
}
// ─── STÍN SKLÁDÁNÍ PROMPTU (2026-10-21, krok 1 plánu infrastruktury „prompt na server“, F2; owner „ok začni“) ───
// Appka dál skládá prompt sama a čtení jede na něm. Navíc si u každého builderu zapíše, s čím skládal: argumenty (runy jménem), náhodu,
// kterou spotřeboval, sáček obrazů z localStorage, místní čas (sezóna obrazů je podle místního měsíce), jazyk, oslovení, engine, adminův
// výběr obrazu a poslední obraz z DB. callProxy to pošle jako `stin`; claude-proxy prompt složí z balíčku
// supabase/functions/_shared/prompt_skladani.mjs (týž kód) a shodu zapíše do ops_events „prompt_stin“ (bez textu). Až bude shoda trvalá,
// přepne se server na vlastní prompt (F3). Chyba záznamu čtení nikdy nezastaví — obal vždy vrátí výstup builderu.
var _STIN_BUILDERY = ['buildSysPrompt', 'buildReadingPrompt', 'buildNornsPrompt', 'buildKrizPrompt', 'buildHorseshoePrompt',
  'buildYggdrasilPrompt', 'buildLifeRunePrompt', 'buildAskPrompt', 'buildNameLorePrompt', 'buildDayRunePrompt'];
var _stinZaznam = { sys: null, prompt: null }, _stinHloubka = 0;
function _stinArg(x, d) {
  if (d > 6 || x === null || x === undefined || typeof x === 'function') return null;
  if (typeof x !== 'object') return x;
  if (typeof RUNES !== 'undefined' && RUNES.indexOf(x) !== -1) return { __runa: x.n };
  if (Array.isArray(x)) return x.map(function (y) { return _stinArg(y, d + 1); });
  var o = {}; Object.keys(x).forEach(function (k) { var v = _stinArg(x[k], d + 1); if (v !== null) o[k] = v; }); return o;
}
function _stinUloziste() {
  var o = {};
  try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i);
    if (/^season(bag|motif|last)_/.test(k)) o[k] = localStorage.getItem(k); } } catch (e) {}
  return o;
}
_STIN_BUILDERY.forEach(function (jm) {
  var f = window[jm]; if (typeof f !== 'function') return;
  window[jm] = function () {
    if (_stinHloubka > 0) return f.apply(this, arguments);   // builder volaný z builderu — zapisuje jen vnější
    var los = [], puv = Math.random, z = null;
    try {
      var c = new Date();
      z = { builder: jm, args: [].slice.call(arguments).map(function (a) { return _stinArg(a, 0); }), uloziste: _stinUloziste(),
            cas: [c.getFullYear(), c.getMonth(), c.getDate(), c.getHours(), c.getMinutes()],
            stav: { lang: lang, userGender: typeof userGender !== 'undefined' ? userGender : 'hk',
                    engine: typeof READ_ENGINE !== 'undefined' ? READ_ENGINE : '', pin: typeof IMG_PIN !== 'undefined' ? IMG_PIN : null,
                    posledni: typeof _imgServerLast !== 'undefined' ? _imgServerLast : {} } };
      Math.random = function () { var x = puv(); los.push(x); return x; };
    } catch (e) { z = null; }
    _stinHloubka++;
    try { var out = f.apply(this, arguments); }
    finally { _stinHloubka--; Math.random = puv; }
    if (z) { z.los = los; if (jm === 'buildSysPrompt') _stinZaznam.sys = z; else _stinZaznam.prompt = z; }
    return out;
  };
});
function _stinVezmi() { var z = _stinZaznam; _stinZaznam = { sys: null, prompt: null }; return (z.sys || z.prompt) ? z : undefined; }

// ─── PROXY ───────────────────────────────────────────────
// use_credit: true = odečíst kredit na backendu (monthly slot vyčerpán)
// Odpověď se cestou ztratila (2026-12-29): telefon přepnul jinam nebo na chvíli ztratil signál. Server čtení dokončí, strhne a uloží, ale do té
// doby člověk viděl „zkus to znovu“ a druhý pokus zaplatil podruhé. Teď se hotový text dohledá v databázi podle čísla, které čtení dostalo
// tady (journal.id, u Asku ask_entry_id), a jde na obrazovku jako obvyklá odpověď. Čtení pro někoho jiného se neukládá — tam dohledat není co.
// Jak dlouho: model odpovídá 3–6 s, se zálohou déle; bez spojení se čeká, až se vrátí. Spadne-li volání hned a databáze taky
// neodpoví, telefon je bez signálu a nic neodešlo → chyba rovnou. Hlídá scripts/verify_fronta_ucet.js.
var ZTRACENO_MS = { hned: 1500, hnedKonec: 10000, konec: 30000, bezSpojeni: 60000, pauza: 3000 };
async function _najdiHotove(journal, mode, od) {
  var uid = currentUser && currentUser.id, ask = !!(journal && journal.kind === 'ask'), zivotni = mode === 'life_rune';
  var id = journal && (ask ? journal.reading_id : journal.id);
  if (!uid || (!id && !zivotni)) return null;
  var hned = Date.now() - od < ZTRACENO_MS.hned;
  od = Date.now();   // čeká se od chvíle, kdy se odpověď ztratila: po návratu k telefonu za půl minuty se jinak zeptal jednou a vzdal to, ačkoli server ještě psal (2027-01-02)
  for (;;) {
    var r;
    try {
      r = zivotni ? await sb.from('user_profiles').select('life_rune_text').eq('id', uid).maybeSingle()
        : await sb.from('readings').select('id, rune_glyph, short_text, deep_text, follow_up, prompt_draws').eq('id', id).eq('user_id', uid).maybeSingle();
    } catch (e) { r = { error: e }; }
    if (!currentUser || currentUser.id !== uid) return null;   // mezitím odhlášený nebo jiný účet
    var d = r && !r.error && r.data, text = '';
    if (d && zivotni) text = d.life_rune_text || '';
    else if (d && ask) text = ((d.follow_up || []).filter(function (x) { return x && x.id === journal.ask_entry_id; })[0] || {}).a || '';
    else if (d) text = (d.rune_glyph === '✦' ? d.deep_text : d.short_text) || '';
    if (text) {
      if (userTier === 'rune_seeker' && typeof fetchUserProfile === 'function') fetchUserProfile(uid);   // zůstatek po odečtu
      return { text: text, reading_id: ask || zivotni ? undefined : d.id, ask_saved: ask || undefined, voice: null, ulozeni: null,
        model: null, draws: (!ask && d.prompt_draws) || null };
    }
    var trva = Date.now() - od;
    if (r.error ? (hned || trva > ZTRACENO_MS.bezSpojeni) : trva > (hned ? ZTRACENO_MS.hnedKonec : ZTRACENO_MS.konec)) return null;
    await new Promise(function (ok) { setTimeout(ok, ZTRACENO_MS.pauza); });
  }
}
async function callProxy(sys, prompt, maxTokens, use_credit = false, credit_cost = 1, journal = null, mode = '', askListek = null, extra = null) {
  var _odeslano = 0;
  try {
    const headers = { 'Content-Type': 'application/json' };
    const { data: { session } } = await sb.auth.getSession();
    if (session?.access_token) headers['Authorization'] = `Bearer ${session.access_token}`;

    _odeslano = Date.now();
    const res  = await fetch(PROXY, {
      method: 'POST', headers,
      signal: casovyStrop(150000),   // spojení, které nikdy neskončí (server má strop kratší)
      body: JSON.stringify({ system: sys, prompt, max_tokens: maxTokens, use_credit, spread_cost: credit_cost, journal, mode,
        ...(extra || {}),   // 2026-11-15: pole navíc pro jeden mode (runa dne: rod_znovu — adminovo „táhnout znovu“, uzná ho jen server)
        ask_listek: askListek || undefined,   // 2026-10-31: Ask k neuloženému čtení — podpis čtení (claude-proxy, askSloty)
        stin: prompt ? _stinVezmi() : undefined,   // 2026-10-21 F2: s čím appka skládala prompt (server porovná; čtení beze změny)
        // Engine (od 2026-10-09 sol pro všechny, DECISIONS 2026-10-09 (13)): posílá se jen adminova volba 'opus' — u každého
        // volání modelu, i životní runy a rozboru jména. Co jde na sol, rozhoduje server; ne-admina s 'opus' ignoruje.
        // (Do 2026-10-08 se posílalo 'sol', jen u čtení, založení a Asku.)
        engine: (typeof READ_ENGINE !== 'undefined' && READ_ENGINE === 'opus') ? 'opus' : undefined })
    });
    const data = await res.json();

    // 402 = no credits or monthly limit hit
    if (res.status === 402) return { error: data.error || 'no_credits', message: data.message || 'No credits remaining.' };
    // 429 = rate limited
    if (res.status === 429) return { error: 'rate_limited', message: data.message || 'Too many requests. Please wait a moment.' };
    // 401 přihlášenému = přihlášení vypršelo → výzva přihlásit se znovu (_prihlaseniVyprselo, runar-auth.js; 2026-10-22)
    if (res.status === 401 && _prihlaseniVyprselo(401)) return { error: 'session_expired', status: 401 };
    if (!res.ok || data.error) return { error: data.error || 'server_error', status: res.status };

    // Sync credits balance if backend returned updated value
    if (data.credits_remaining !== undefined) {
      userCredits = data.credits_remaining;
      updateAuthUI();
    }

    // voice: podpis neuloženého čtení pro hlas (a od 2026-10-31 i pro Ask). Do 2026-10-31 se tu nepředával — server ho posílal od
    // 2026-10-11 (DECISIONS (61)), ale appka ho zahodila, takže čtení pro někoho jiného (ne tester) by hlas nedostalo (voice_unbound).
    return { text: data.content?.[0]?.text || data.text || '', reading_id: data.reading_id, saved: data.saved, ask_saved: data.ask_saved,
             voice: data.voice || null, ulozeni: data.ulozeni || null,   // ulozeni: podpis pro pozdější zápis do deníku (2026-12-26)
             rune: data.rune || null,   // 2026-11-15 runa dne: runa uloženého textu dne (claude-proxy, mode rune_day)
             model: (data.usage && data.usage.model) || null,   // 2026-09-25: skutečný model (fallback) — složení čtení v reportu
             name_lore_for: data.name_lore_for, name_lore_count: data.name_lore_count, name_lore_saved: data.name_lore_saved,
             // 2026-11-02 F3b: los serveru (co si prompt vylosoval) a adminovi serverový prompt — od F3b losuje server, text v appce je jiný los
             draws: data.draws || null, prompt_admin: data.prompt_admin || null,
             reset: data.reset };
  } catch (e) {
    console.error('callProxy:', e && e.message);
    if (_odeslano && mode !== 'resave') {
      var hotove = await _najdiHotove(journal, mode, _odeslano);
      if (hotove) return hotove;
    }
    return { error: 'network_error' };
  }
}

// Vrátí true, pokud čtení za `cena` jednotek (SPREAD_COSTS, výchozí 1 = single) platí Rune Seeker kreditem.
// 2026-10-09: volné čtení je jen na single — spread (cena > 1) jde vždy z kreditů, stejně jako na serveru (claude-proxy, BACKLOG
// „Kontrola architektury“ bod 1). Do té doby funkce cenu neznala a spread šel jako volné čtení, kdykoli měl free_balance > 0.
function shouldUseCredit(cena) {
  if (userTier !== 'rune_seeker') return false;
  if ((cena || 1) > 1) return true;
  return userFreeBalance <= 0;
}
// Má Rune Seeker na čtení za `cena` jednotek? (2026-10-09 — aby se nedostatek kreditů ukázal PŘED tahem run, ne jako 402 po něm.)
// Předplatiteli stačí zbytek měsíce (2027-01-02); do té doby se to dozvěděl až po vytažení všech run.
function lacksCredits(cena) {
  if (!currentUser) return false;
  var c = cena || 1;
  if (userTier !== 'rune_seeker') { var zbyva = _zbyvaCteni(); return zbyva !== null && zbyva < c; }
  return shouldUseCredit(c) ? userCredits < c : false;
}

// Vrátí true pokud může aktuální uživatel slyšet dynamický hlas Rúnara.
// Logika čte TIERS config — stačí flipnout flag v runar-config.js.
// Připraveno pro budoucí gating (např. Visitor jen 1 hlasité čtení ze 3).
function canUseVoice(cena) {   // cena čtení jako u shouldUseCredit — placený spread se řídí voice_credits (2026-10-09)
  const tier = TIERS[userTier] || TIERS.free_trial;
  if (shouldUseCredit(cena)) return !!tier.voice_credits;
  return !!tier.voice_monthly;
}

// (checkStaticAudio() odstraněna 2026-10-09, kontrola architektury: od rozdělení monolitu dc17cc9 ji nikdo nevolal —
//  statické audio přehrává Kolekce sama, runar-journal.js a loadCollection().)

// ─── OKNO „YOUR JOURNEY WITH RÚNAR“ ─────────────────────────────────────────────────────────────────────────────────────────────
// 2026-10-19 (owner, DECISIONS 2026-10-19 (7), (8); přes CODE-web „ano, ať to CODE-tune postaví. čistě a jednoduše.“): všechny účty od
// Visitora po Rune Wanderera na jedné cestě — kámen se značkou (kamenUctuSvg, runar-utils.js), „you are here“ se pohybuje, měsíčně / ročně
// (roční = cena za měsíc + „dva měsíce jsou dar“, bez přeškrtnutých cen), cesta dál i zpět. Ceny z TIERS.*.price_isk_*, výpis z
// tierFeatures(), texty z UI_TEXT journey_* (čte je i web). Nakupuje se jen na webu (JOURNEY_URL); dokud platby neběží, u placených účtů
// „Coming soon.“. Appka z Google Play (?src=play v adrese startu, zapamatováno na relaci) neukáže ceny ani tlačítka nákupu — Play
// consumption-only (DECISIONS 2026-10-19 (4)). Vstup: UPGRADE YOUR JOURNEY v menu (místo rozbalovacího výpisu) a rozbalovací okno se jménem.
var JOURNEY_PORADI = ['free_trial', 'rune_seeker', 'standard', 'premium'];
var _journeyP = 'm';
(function () {   // Google Play: značka ze startu appky přežije přechody v rámci relace
  try { if (new URLSearchParams(window.location.search).get('src') === 'play') sessionStorage.setItem('runar_src', 'play'); } catch (e) {}
  // 2026-10-21 (nález CODE-web): v Play ani mimo okno cesty žádná cesta k nákupu — odkaz „Buy more … at Agndofa.is“ pod polem na kód
  // pryč a značka AGNDOFA v liště bez odkazu na e-shop. Pole na kód zůstává (nevede k platbě). Do té doby skrývalo ceny jen okno cesty.
  document.addEventListener('DOMContentLoaded', function () {
    if (_journeyProstredi() !== 'play') return;
    var w = document.getElementById('redeem-shop-link-wrap'); if (w) w.style.display = 'none';
    var b = document.getElementById('ui-brand'); if (b) { b.removeAttribute('href'); b.removeAttribute('target'); b.style.cursor = 'default'; }
  });
})();
function _journeyProstredi() {
  var src = ''; try { src = sessionStorage.getItem('runar_src') || ''; } catch (e) {}
  if (src === 'play') return 'play';
  return (typeof JOURNEY_URL === 'string' && JOURNEY_URL) ? 'web' : 'soon';
}
// Tečka na tisíce: 3.490 (islandský zápis, i v EN jako na webu). Ručně, ne toLocaleString — prohlížeč bez dat jazyka by dal jiný zápis (smoke ㊻).
function _jkr(n) { return String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function _jesc(x) { return escapeHtml(x); }   // 2026-11-23: dřív vlastní kopie escapu (§18)
// 2026-10-20: třetí karta „c“ = Rúnakort (owner, hlášení bd915d60: „vedle month, year jako zvlášť okno a u Rune Seekera odkaz“).
var _jPk = 1, _jDes = 'o';   // karta Rúnakort v okně cesty: zvolený balíček (index CARD_PACKS) a vzhled (RK_DESIGNS) — 2026-10-21
function _journeyObdobi(p) { _journeyP = (p === 'y' || p === 'c') ? p : 'm'; _journeyPaint(); }
function _journeyPaint() {
  var env = _journeyProstredi(), lk = lang === 'is' ? 'is' : 'en';
  var ja = !currentUser ? 0 : Math.max(1, JOURNEY_PORADI.indexOf(normalizeTier(userTier || 'rune_seeker')));
  setText('journey-title', t('journey_title'));
  // 2026-10-20: podtitul nese {casts} (owner „Each step gives you more rune readings“) — jméno jednotky z VOCAB (§10), web stejně.
  setText('journey-sub', env === 'play' ? t('journey_play_sub') : tp('journey_sub', { casts: vlp('cast', lang) }));
  var per = document.getElementById('journey-per');
  if (per) {
    per.style.display = env === 'play' ? 'none' : '';
    per.querySelectorAll('button').forEach(function (b) {
      var p = b.getAttribute('data-p');
      b.textContent = p === 'c' ? vl('card', lang).toUpperCase() : t(p === 'y' ? 'journey_yearly' : 'journey_monthly');
      b.classList.toggle('on', _journeyP === p); b.setAttribute('aria-pressed', String(_journeyP === p));
    });
  }
  var h = '';
  if (_journeyP === 'c' && env !== 'play') {   // karta Rúnakort: balíčky z CARD_PACKS, cena, počet čtení; kód zadat hned
    // 2026-10-21 (owner „chci i kartu do apky“): balíček se volí klepnutím, pod seznamem vzhled a náhled líce (runar-runakort.js) —
    // jako stránka cesty na webu. Výchozí balíček druhý, vzhled černý (tytéž výchozí jako web).
    CARD_PACKS.forEach(function (pk, i) {
      h += '<div class="journey-pack' + (i === _jPk ? ' on' : '') + '" role="button" tabindex="0" aria-pressed="' + (i === _jPk) + '" onclick="_jPk=' + i + ';_journeyPaint()">'
        + '<div class="journey-nm"><span>' + _jesc(cardPackName(pk, lang).toUpperCase()) + '</span><span class="journey-pr">'
        + _jkr(pk.isk) + ' kr</span></div><div class="journey-note">' + _jesc(vn('cast', pk.credits, lang)) + '</div></div>';
    });
    if (typeof rkFront === 'function' && CARD_PACKS[_jPk]) {
      h += '<div class="journey-per" style="margin:16px 0 12px">' + Object.keys(RK_DESIGNS).map(function (k) {
        return '<button type="button" class="' + (k === _jDes ? 'on' : '') + '" onclick="_jDes=\'' + k + '\';_journeyPaint()">'
          + _jesc(RK_DESIGNS[k][lang === 'is' ? 'is' : 'en'].toUpperCase()) + '</button>';
      }).join('') + '</div><div class="rk-wrap" style="margin:4px auto 16px">'
        + rkFront({ design: _jDes, lang: lang === 'is' ? 'is' : 'en', credits: CARD_PACKS[_jPk].credits }) + '</div>'
        // 2026-10-22 (hlášení 05ea40ab): „nikdy nevyprší“ — táž věta jako na webu (RK_TXT.note)
        + '<div class="journey-note">' + _jesc(RK_TXT.note[lang === 'is' ? 'is' : 'en']) + '</div>';
    }
    if (env === 'web') h += '<a class="tn-btn btn-upgrade" href="' + _jesc(JOURNEY_URL) + '" target="_blank" rel="noopener">' + _jesc(tp('gift_card_btn', { card: vl('card', lang).toUpperCase() })) + ' →</a>';   // → = vede jinam (web), CODE-read §4
    // bez JOURNEY_URL nic (owner 2026-10-20: „v appce taky pryč“ — „Coming soon“ ani u Rúnakortu; klíč journey_soon zrušen)
    h += '<div class="journey-note klik" role="button" tabindex="0" onclick="closeJourney();showAppTab(\'reading\');toggleRedeem()">'
      + _jesc(t('journey_card_note')) + '</div>';   // 2026-10-27 (owner): bez ceny, jen cesta k zadání kódu
    var pathC = document.getElementById('journey-path');
    if (pathC) pathC.innerHTML = h;
    setText('journey-foot', t('journey_foot'));
    return;
  }
  JOURNEY_PORADI.forEach(function (id, i) {
    var T = TIERS[id] || {}, jm = (lk === 'is' ? (T.label_is || T.label) : T.label) || id, tady = i === ja;
    h += '<div class="journey-st' + (tady ? ' here' : '') + '"><div class="journey-kamen">' + kamenUctuSvg(id) + '</div><div>'
      + '<div class="journey-nm"><span>' + _jesc(jm.toUpperCase()) + '</span>' + (tady ? '<span class="journey-here">' + _jesc(t('journey_here')) + '</span>' : '') + '</div>';
    if (T.price_isk_month) {
      if (env !== 'play') {
        h += _journeyP === 'y'
          // 2026-10-21 (owner): roční cena napřed, měsíční „jen dodatečná informace“ — v závorce a menším písmem
          ? '<div class="journey-pr">' + _jesc(tp('journey_price_y', { year: _jkr(T.price_isk_year) }))
            + ' <small>' + _jesc(tp('journey_price_y_mesic', { price: _jkr(Math.round(T.price_isk_year / 12)) })) + '</small></div>'
            + '<div class="journey-gift">' + _jesc(t('journey_gift')) + '</div>'
          : '<div class="journey-pr">' + _jesc(tp('journey_price_m', { price: _jkr(T.price_isk_month) })) + '</div>';
      }
    } else {
      h += '<div class="journey-pr"><small>' + _jesc(t(id === 'free_trial' ? 'journey_free' : 'journey_free_join')) + '</small></div>';
      // 2026-10-21 (owner „ano, informační řádek s cenou“, ne tlačítko): Rune Seeker — čtení s Rúnakortem od nejlevnějšího balíčku; jako web
      // (IS karta ve 3. pádě po „með“, první písmeno velké). V Play bez ceny.
      if (id === 'rune_seeker' && env !== 'play' && CARD_PACKS.length) {
        var _p0 = CARD_PACKS.reduce(function (a, b) { return b.isk < a.isk ? b : a; });
        var _rs = tp('journey_seeker_card', { casts: vlp('cast', lang), card: lang === 'is' ? VOCAB.card.is_dat : vl('card', lang), price: _jkr(_p0.isk) });
        h += '<div class="journey-pr"><small>' + _jesc(_rs.charAt(0).toUpperCase() + _rs.slice(1)) + '</small></div>';
      }
    }
    var ft = id === 'free_trial' ? [t('journey_visitor_ft')] : tierFeatures(id, lk);
    // Jméno karty ve výpisu NENÍ odkaz — owner 2026-10-21 (po d6bac03): „takhle jsem to nechtěl. rune seeker to vidí a tím je to vyřešené“
    // (tlačítko na kartu Rúnakort u Rune Seekera níž).
    h += '<ul class="journey-ft">' + ft.map(function (x) { return '<li>' + String(x).split('{card}').join(vl('card', lang)) + '</li>'; }).join('') + '</ul>';
    if (env !== 'play') {
      // 2026-10-21 (revize textů, CODE-tune): tlačítka účtů jen s adresou nákupu. Bez JOURNEY_URL (prostředí 'soon') se dřív vykreslila
      // s href="null" → stránka v2/null, a věta „Opens therunekeeper.com“ lhala. Owner 2026-10-20: žádné „Coming soon“ — tedy nic.
      if (T.price_isk_month && env === 'web') {
        var tierUp = jm.toUpperCase();
        if (tady) { if (env === 'web') h += '<a class="tn-btn btn-upgrade" href="' + _jesc(JOURNEY_URL) + '" target="_blank" rel="noopener">' + _jesc(t('journey_manage')) + ' →</a>'; }
        // 2026-10-20 owner: u účtů žádné „Coming soon“ — až půjde appka do produkce, budou v nabídce všechny účty (do té doby tu stálo)
        else if (i > ja) h += '<a class="tn-btn btn-upgrade" href="' + _jesc(JOURNEY_URL) + '" target="_blank" rel="noopener">' + _jesc(tp('journey_walk_on', { tier: tierUp })) + ' →</a>'
          + '<div class="journey-note">' + _jesc(t('journey_web_note')) + '</div>';
        else h += '<a class="tn-btn btn-upgrade" href="' + _jesc(JOURNEY_URL) + '" target="_blank" rel="noopener">' + _jesc(tp('journey_step_back', { tier: tierUp })) + ' →</a>'
          + '<div class="journey-note">' + _jesc(t('journey_step_note')) + '</div>';
      } else if (id === 'rune_seeker' && ja === 0) {
        h += '<button type="button" class="tn-btn btn-upgrade" onclick="closeJourney();openAuthModal()">' + _jesc(tlacitkoNavstevnika()) + '</button>';
      } else if (id === 'rune_seeker' && ja === 1) {   // 2026-10-20: odkaz na kartu Rúnakort (šipka = vede jinam, CODE-read §4)
        h += '<button type="button" class="tn-btn btn-upgrade" onclick="_journeyObdobi(\'c\')">' + _jesc(vl('card', lang).toUpperCase()) + ' →</button>';   // owner 2026-10-20: „stačit napsat jen rune reading card. bez buy.“ (klíč journey_buy_card zrušen)
      }
    }
    h += '</div></div>';   // mezi kameny nic: stopy bot pryč (owner 2026-12-24, DECISIONS 2026-12-24 (2))
  });
  var path = document.getElementById('journey-path');
  if (path) { path.innerHTML = h; kamenUctuVystred(path, JOURNEY_PORADI[ja]); }
  setText('journey-foot', t(env === 'play' ? 'journey_play_foot' : 'journey_foot'));
}
function openJourney() {
  var dd = document.getElementById('auth-dropdown'); if (dd) dd.classList.remove('open');
  var m = document.getElementById('journey-modal'); if (!m) return;
  m.classList.add('open');   // napřed otevřít: kamenUctuVystred měří getBBox, ve skrytém okně je nula
  _journeyPaint();
}
// Odkaz pod polem na kód (redeem-shop-link): okno cesty rovnou na kartě Rúnakort — balíčky, ceny a (s JOURNEY_URL) nákup na webu.
// 2026-10-21: do té doby vedl na agndofa.is, kde se Rúnakort neprodává; nákup je jen na therunekeeper.com (DECISIONS 2026-10-19 (7)).
function _kartaVOkne() { _journeyP = 'c'; openJourney(); return false; }
// Klepnutí na kámen účtu v okně cesty ho na 5 s oživí (kamenUctuOziv, runar-utils.js; owner 2026-10-21).
document.addEventListener('click', function (e) {
  var k = e.target && e.target.closest ? e.target.closest('#journey-path svg.kamen-uctu') : null;
  if (k) kamenUctuOziv(k, 5000);
});
function closeJourney() {
  var m = document.getElementById('journey-modal'); if (m) m.classList.remove('open');
}
// ── OKNA: Esc a klik mimo zavřou vždy (2026-10-20, CODE-read jednotný vzhled §1 „Okno“) ──
// Do té doby každé okno jinak: Esc jen Where to start a Walk with Rúnar, klik mimo jen tři okna, přihlášení ani jedno.
// Souhlas testera tu schválně není — souhlas je podmínka, zavře se jen svým ✕. Okno se jménem: zavřít = „Continue without a name“.
var OKNA_ZAVRI = {
  'auth-modal': function () { closeAuthModal(); },
  'wts-modal': function () { closeWhereToStart(false); },
  'journey-modal': function () { closeJourney(); },
  'delete-account-modal': function () { closeDeleteModal(); },
  'line-modal': function () { closeLine(); },
  'lang-switch-modal': function () { cancelLangSwitch(); },
  'install-modal': function () { closeInstallModal(); },
  'name-overlay': function () { skipName(); }
};
function _oknoNavrchu() { var o = document.querySelectorAll('.modal-overlay.open'); return o.length ? o[o.length - 1] : null; }
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var m = _oknoNavrchu(), dd = document.getElementById('auth-dropdown');
  if (m) { if (OKNA_ZAVRI[m.id]) OKNA_ZAVRI[m.id](); }
  else if (document.getElementById('side-panel').classList.contains('open')) closeSidePanel();
  else if (dd && dd.classList.contains('open')) { toggleDropdown(); document.getElementById('auth-user-label').focus(); }
});
// ── OKNA A KLÁVESNICE (2027-01-01) ── Kdo appku ovládá klávesnicí nebo čtečkou, šel Tabem i zavřenou nabídkou za okrajem (až k „Delete
// account“) a z otevřeného okna utekl na stránku pod ním. Teď je ovladatelné jen to, co je navrchu: zbytek stránky má inert, zaostření jde
// do okna a po zavření zpátky na tlačítko, které ho otevřelo. Jedno místo pro všechna okna: hlídá se jejich třída open, ne deset volání.
// Mimo: návod (drží si klávesnici sám), hlášení (#br-…, musí jít poslat i nad oknem), toast a závoj nabídky (ťuknutím zavírá).
var _oknoTed = null, _oknoOdkud = null;
function _oknaSrovnej() {
  var nab = document.getElementById('side-panel'), m = _oknoNavrchu() || (nab.classList.contains('open') ? nab : null), byl = _oknoTed;
  if (m && !byl) _oknoOdkud = document.activeElement;   // dřív než inert: ten zaostření sebere
  [].forEach.call(document.body.children, function (e) {
    if (/^(br-|toast$|navod$|side-overlay$)/.test(e.id) || /^(SCRIPT|STYLE)$/.test(e.tagName) || e.classList.contains('coll-otisk')) return;
    var mimo = e === nab ? m !== nab : !!m && e !== m;
    if (!!e.inert !== mimo) e.inert = mimo;
  });
  if (m === byl) return;
  _oknoTed = m;
  var a = document.activeElement;
  if (m) {
    if (m.contains(a)) return;   // okno si už zaostřilo vlastní pole
    var k = m.querySelector('.modal') || m; k.tabIndex = -1; k.focus({ preventScroll: true });
  } else {
    // zpátky jen na tlačítko: pole by na telefonu vysunulo klávesnici
    var o = _oknoOdkud; _oknoOdkud = null;
    if (o && o.isConnected && o.getClientRects().length && !/^(INPUT|TEXTAREA|BODY)$/.test(o.tagName) && (!a || a === document.body || byl.contains(a))) o.focus({ preventScroll: true });
  }
}
function _oknaNapoj() {
  if (typeof MutationObserver !== 'function') return;
  var mo = new MutationObserver(_oknaSrovnej);
  document.querySelectorAll('.modal-overlay,#side-panel').forEach(function (o) { mo.observe(o, { attributes: true, attributeFilter: ['class'] }); });
  _oknaSrovnej();
}
document.addEventListener('click', function (e) {   // klik na závoj (ne do okna)
  var m = e.target;
  if (m && m.classList && m.classList.contains('modal-overlay') && m.classList.contains('open') && OKNA_ZAVRI[m.id]) OKNA_ZAVRI[m.id]();
});

// ─── HIGHER PATH TOGGLE ─────────────────────────────────
// 2026-10-19 (pozdější téhož dne): UPGRADE YOUR JOURNEY v menu otevírá okno „Your journey with Rúnar“ (openJourney, runar-reader.html) — vstup
// podle DECISIONS 2026-10-19 (7), (8). Rozbalovací výpis účtů v menu (sp-path-body) zůstává skrytý; návštěvníkovi ho ráno téhož dne
// rozbalilo „10. ano“, odpoledne ho nahradilo okno se všemi účty. Šipka „→“ = otevře okno, ne rozbalí.
function _applyHigherPath() {
  const body  = document.getElementById('sp-path-body');
  const arrow = document.getElementById('sp-path-arrow');
  if (!body) return;
  body.style.display = 'none';
  if (arrow) arrow.textContent = '→';
}
// ─── VÝPIS FUNKCÍ ÚČTU (sbalený) ──────────────────────────
// 2026-10-15 (owner přes CODE-read: „zabalit popis, co účet třeba Rune Seeker obsahuje za features. Schovat stejně jako upgrade your
// journey.“): výpis funkcí účtu se rozbalí klepnutím na jméno účtu, stejně jako UPGRADE YOUR JOURNEY. Návštěvník vidí pozvánku celou
// a šipku nemá — není to výpis funkcí účtu, ale co dostane po registraci. Stav drží proměnná, ať přepnutí jazyka (_renderYourPath)
// rozbalený výpis nezavře.
var _tierDescOpen = false;
function _applyTierDesc() {
  const desc = document.getElementById('sp-tier-desc');
  const arrow = document.getElementById('sp-curr-arrow');
  const btn = document.getElementById('sp-curr-toggle');
  const ucet = !!currentUser;
  const open = !ucet || _tierDescOpen;
  if (desc) desc.style.display = open ? 'block' : 'none';
  if (arrow) arrow.style.display = ucet ? '' : 'none';   // šipka se otočí podle aria-expanded (2026-10-20, rozbalovač)
  if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); btn.style.cursor = ucet ? '' : 'default'; }
}
function toggleTierDesc() {
  if (!currentUser) return;
  _tierDescOpen = !_tierDescOpen;
  _applyTierDesc();
}

// ─── TOPBAR DROPDOWN ─────────────────────────────────────
// ─── ÚČET V LIŠTĚ (2026-10-28, schválený návrh docs/nahledy/2026-10-28-ucet-a-menu-navrh.html) ───
// Položka menu: úvodní značka textu („? GUIDE & FAQ“) do vlastního <span class="sp-ik"> (1,35 × text) — značka zůstává v překladu (jedno místo).
// Značka = první slovo bez písmene a číslice (\p{L}\p{N}); rozsah À–ɏ bral i × (U+00D7) za písmeno a „× DELETE ACCOUNT“ zůstal bez ikony.
// ✉ a ⬇ kreslí iPhone jako barevné obrázky (2027-01-02, nález z WebKitu), proto naše čára jako u INSTAGRAM a WEB
var _SP_KRESBA = { '✉': '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/></svg>',
  '⬇': '<svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/></svg>' };
function _spText(id, v) {
  var el = document.getElementById(id); if (!el || v === undefined) return;
  var m = /^(\S+)\s+([\s\S]*)$/.exec(String(v));
  if (m && !/[\p{L}\p{N}]/u.test(m[1])) el.innerHTML = '<span class="sp-ik" aria-hidden="true">' + (_SP_KRESBA[m[1]] || escapeHtml(m[1])) + '</span>' + escapeHtml(m[2]);
  else el.textContent = v;
}
// RÚNAR v liště = domů v appce: Rúnarova obrazovka (hlášení 228c8f1c; vlastní obrazovka od 2026-12-26). Rozdělané čtení zůstává, kde bylo.
function _domuAppky() {
  if (typeof closeSidePanel === 'function') closeSidePanel();
  navJdi('runar');
}
// Kolik čtení zbývá — JEDNO místo pro kolečko v liště i nabídku pod jménem: Rune Seeker volné + kredity, předplatitel zbytek měsíce.
// null = nevíme (profil se načítá) nebo účet čtení nepočítá.
function _zbyvaCteni() {
  if (!currentUser || !(profileLoaded || ucetZnam)) return null;
  if (normalizeTier(userTier) === 'rune_seeker') return Math.max(0, userFreeBalance) + Math.max(0, userCredits);
  if (TIERS[userTier] && TIERS[userTier].monthly_readings > 0) {
    var mesic = denServeru().slice(0, 7), pouzito = userMonthKey === mesic ? Math.max(0, userMonthUnits) : 0;
    return Math.max(0, TIERS[userTier].monthly_readings - pouzito);
  }
  return null;
}
// Kolečko za jménem; když číslo stoupne (dobití kartou, nový měsíc), rozzáří se a doběhne z dosavadního na nové (owner, hlášení 85d5ea31).
var _pocetMinule = null;
function _pocetCteni() {
  var el = document.getElementById('pocet-cteni'); if (!el) return;
  var n = _zbyvaCteni();
  _pamatujUcet();   // každá změna počtu prochází tudy
  if (n === null) { el.style.display = 'none'; _pocetMinule = null; return; }
  el.style.display = '';
  el.setAttribute('aria-label', tp('rs_credits_counter', { units: vn('unit', n, lang) }));
  var od = _pocetMinule; _pocetMinule = n;
  var klid = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (od === null || n <= od || klid) { el.textContent = String(n); return; }
  el.classList.remove('rozzar'); void el.offsetWidth; el.classList.add('rozzar');
  var t0 = null, delka = 1200;
  (function krok(ts) { if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / delka);
    el.textContent = String(Math.round(od + (n - od) * p)); if (p < 1) requestAnimationFrame(krok); })(performance.now());
}
function toggleDropdown() {
  const dd = document.getElementById('auth-dropdown');
  if (!dd || !currentUser) return;
  dd.classList.toggle('open');
  document.getElementById('auth-user-label').setAttribute('aria-expanded', String(dd.classList.contains('open')));
  // Tužka stojí na místě pozdravu: otevřená nabídka ho schová HNED — doznívání (0,7 s) by běželo pod tužkou (㊎, 2026-10-28).
  var g = document.getElementById('topbar-greeting');
  if (g && dd.classList.contains('open') && g.classList.contains('show')) { g.style.transition = 'none'; g.classList.remove('show'); void g.offsetWidth; g.style.transition = ''; }
}
function updateDropdown() {
  const dd      = document.getElementById('auth-dropdown');
  const tierEl  = document.getElementById('dd-tier');
  const emailEl = document.getElementById('dd-email');
  const balEl   = document.getElementById('dd-balance');
  // Kolečko i po odhlášení (owner 2026-10-31: „po odhlášení přeskočilo kolečko s počtem čtení zprava vedle jména nalevo“): návrat níž
  // ho bez přihlášeného nechal stát se starým číslem, jméno zmizelo a kolečko se přisunulo k SIGN IN. Bez účtu ho _pocetCteni schová.
  _pocetCteni();
  if (!dd || !currentUser) return;
  const isIs = lang === 'is';
  // Tier names from TIERS config — Rule §8: never hardcode
  var _lkDD = isIs ? 'label_is' : 'label';
  var tierNames = {};
  Object.keys(TIERS).forEach(function(k) {
    tierNames[k] = (TIERS[k][_lkDD] || TIERS[k].label || k).toUpperCase();
  });
  if (tierEl)  tierEl.textContent  = tierNames[userTier] || userTier.toUpperCase();
  setText('dd-journey', t('sp_higher_path') + ' →');
  var _tz = document.getElementById('topbar-tuzka'); if (_tz) _tz.setAttribute('aria-label', t('sp_names_btn').replace(/^\S+\s+/, ''));   // tužka = úprava jména (2026-10-28)
  setText('dd-signout', t('sign_out'));   // 2026-10-19: cesta dál z rozbalovacího okna (openJourney)
  // Kód karty (2026-12-06 z menu sem — owner: osobní věci pod jménem, menu obecné). Jen kdo kartu může uplatnit: standard a premium ne
  // (jako dřív v menu). Popisek „ENTER … CODE“ z redeem_card_code bez runy (2026-10-28) — týž jako nad polem pro kód.
  var _gift = document.getElementById('dd-gift');
  if (_gift) {
    _gift.style.display = (userTier === 'standard' || userTier === 'premium') ? 'none' : 'block';
    setText('dd-gift', tp('redeem_card_code', { card: vl('card', lang, 'dat_def').toUpperCase() }));
  }
  if (emailEl) emailEl.textContent = currentUser.email;
  if (balEl) {
    if (!profileLoaded) {
      // 2026-10-11: před načtením profilu je userTier 'free' (→ rune_seeker) a zůstatky nulové — menu by ukázalo „0 remaining“
      // i předplatiteli. Nalezeno při zavádění počítadla pro předplatitele; fetchUserProfile po doběhnutí menu překreslí.
      balEl.style.display = 'none';
    } else if (normalizeTier(userTier) === 'rune_seeker') {
      // 2026-10-10 (KUKY, hlášení e9b05776: „Pokud je free reading pryč, tak je pryč a není potřeba ho uvádět… 9 rune readings
      // remain“): jedno číslo — kolik čtení zbývá celkem (volné + kredity), stejně jako počítadlo nad formulářem (updateBanners).
      // Texty z UI_TEXT + VOCAB (§10, §15); do té doby natvrdo „0 free readings remaining · 9 credits“ / „frjáls lestur“.
      const celkem = Math.max(0, userFreeBalance) + Math.max(0, userCredits);
      balEl.textContent = tp('rs_credits_counter', { units: vn('unit', celkem, lang) });
      balEl.style.display = '';
    } else if (TIERS[userTier] && TIERS[userTier].monthly_readings > 0) {
      // 2026-10-11 (KUKY: „měl bych to vidět stejně jako rune seeker nahoře u svého jména. platí i pro ostatní účty.“): předplatitel
      // (a admin, který se počítá jako premium) vidí, kolik jednotek mu v tomto měsíci zbývá — do té doby nic a o stropu se dozvěděl až
      // hláškou err_monthly_limit. Strop z TIERS (§10), spotřebu píše server; jiný měsíc než month_key = nic nespotřebováno (server
      // počítadlo v novém měsíci začne znovu, claude-proxy). Text je týž jako u Rune Seekera — rs_credits_counter, žádná druhá kopie.
      const mesic  = denServeru().slice(0, 7);
      const pouzito = userMonthKey === mesic ? Math.max(0, userMonthUnits) : 0;
      const zbyva  = Math.max(0, TIERS[userTier].monthly_readings - pouzito);
      // 2026-10-11 (owner: „říkáme testerům, že mají jenom 15 možností Rúnarova hlasu? měli bychom!“): druhý řádek = kolik čtení Rúnar
      // ještě přečte nahlas — JEN tester: strop hlasu má od 2026-10-11 jen on (VOICE_MONTHLY_LIMIT_TESTER, zrcadlo serveru, smoke ⑨);
      // ostatním Rúnar přečte každé čtení (DECISIONS 2026-10-11 (61)), počítadlo nemají.
      const jednotky = escapeHtml(tp('rs_credits_counter', { units: vn('unit', zbyva, lang) }));
      if (isTester) {
        const vLimit = VOICE_MONTHLY_LIMIT_TESTER;
        const vZbyva = Math.max(0, vLimit - (userVoiceKey === mesic ? Math.max(0, userVoiceCount) : 0));
        // Při nule ověřená hláška o vyčerpaném hlasu (err_voice_month) — „can still read 0 rune readings“ by zněla divně.
        const vText = vZbyva > 0 ? tp('voice_left', { casts: vn('cast', vZbyva, lang) }) : tp('err_voice_month', { n: vLimit });
        balEl.innerHTML = jednotky + '<br>' + escapeHtml(vText);
      } else {
        balEl.innerHTML = jednotky;
      }
      balEl.style.display = '';
    } else {
      balEl.style.display = 'none';
    }
  }
}

// ─── YOUR PATH DYNAMIC RENDER ────────────────────────────
function _renderYourPath() {
  const body = document.getElementById('sp-path-body');
  if (!body) return;
  const isIs = lang === 'is';
  const tier = !currentUser ? 'free_trial' : (userTier || 'free_trial');
  const normTier = normalizeTier(tier);
  const lk = isIs ? 'is' : 'en';

  // ══ PANEL_TIERS — single source of truth for all side-panel tier data ══
  // Visitor = pozvánka (TIER_LIMITS.free_trial.panel_props); ostatní tiery = výpis featur SLOŽENÝ z configu (tierFeatures,
  // 2026-09-26 — KUKY „abychom to pořád nemuseli dělat manuálně“). Poznámka „coming soon“ do translations (§10).
  const _feat = function (id) { return { en: tierFeatures(id, 'en'), is: tierFeatures(id, 'is') }; };
  const _soon = { en: t('tier_soon'), is: t('tier_soon') };
  const PANEL_TIERS = [
    { id: 'free_trial',  name: _tierName('free_trial'),  props: TIER_LIMITS.free_trial.panel_props  },
    { id: 'rune_seeker', name: _tierName('rune_seeker'), props: _feat('rune_seeker') },
    { id: 'standard',    name: _tierName('standard'), note: _soon, props: _feat('standard') },
    { id: 'premium',     name: _tierName('premium'),  note: _soon, props: _feat('premium') },
  ];

  const currData = PANEL_TIERS.find(function(t) { return t.id === normTier; }) || PANEL_TIERS[0];
  const currIdx  = PANEL_TIERS.indexOf(currData);
  const higher   = PANEL_TIERS.slice(currIdx + 1);

  // Static current tier name (+ tester priznak, je-li ucet tester)
  const nameEl = document.getElementById('sp-curr-tier-name');
  if (nameEl) {
    var _tierNm = currData.name[lk];
    if (typeof isTester !== 'undefined' && isTester) _tierNm += ' ' + t('tester_suffix');
    nameEl.textContent = _tierNm;
  }

  // Current tier properties (multi-line, always visible)
  const descEl = document.getElementById('sp-tier-desc');
  if (descEl) descEl.innerHTML = currData.props[lk].map(function(s){return s.split('{card}').join(vl('card', lang));}).join('<br>');
  _applyTierDesc();   // účet: sbalený výpis (2026-10-15), návštěvník: pozvánka celá

  // Show / hide HIGHER PATH toggle
  const hToggle = document.getElementById('sp-higher-toggle');
  if (hToggle) hToggle.style.display = higher.length > 0 ? '' : 'none';

  // Fill HIGHER PATH body
  let html = '';
  higher.forEach(function(t) {
    var note = t.note ? '<span class="sp-tier-note">' + t.note[lk] + '</span>' : '';
    html += '<div class="sp-tier-block">'
         +  '<div class="sp-tier-name">' + t.name[lk] + note + '</div>'
         +  '<div class="sp-tier-detail">' + t.props[lk].map(function(s){return s.split('{card}').join(vl('card', lang));}).join('<br>') + '</div>'
         +  '</div>';
  });
  body.innerHTML = html;
  _applyHigherPath();
}
// Wire audio element events once DOM ready
window.addEventListener('DOMContentLoaded', () => {
  svickaPruhPostav();   // přehrávač v pruhu pod lištou: čtení, runa dne, Kolekce, deník (runar-svicka.js)
  document.getElementById('cap-host').insertAdjacentHTML('afterbegin', svickaMisto('cap'));
  // 2026-10-13 (hlášení ownera 0681916e): runa v hlavičce okna je KÁMEN jako v Kolekci (runeSvg frame:true), ne holá linka
  // (setRuneText) — ta v okně „Where to start“ působila jako runa písmem. Holá linka zůstává jen u runy uvnitř textu (CLAUDE.md §5).
  document.querySelectorAll('[data-rune-glyph]').forEach(function (el) {
    var r = RUNES.find(function (x) { return x.n === el.getAttribute('data-rune-glyph'); });
    if (r) el.innerHTML = runeSvg(r, { frame: true, cls: 'modal-rune-svg' });
  });
  setTimeout(maybeShowWhereToStart, 1800);   // „Where to start“ — jednou, až se appka usadí (DECISIONS 2026-10-11 (65))
  _oknaNapoj();           // klávesnice a čtečka jen v tom, co je navrchu (2027-01-01)
  _navodNapoj();          // panel návodu: odsunutí prstem, klávesy, hlas otáčí stránky (2026-12-29)
  // ── Close topbar dropdown on outside click ──
  document.addEventListener('click', function(e) {
    const wrap = document.getElementById('auth-dropdown-wrap');
    const dd   = document.getElementById('auth-dropdown');
    if (wrap && dd && !wrap.contains(e.target) && dd.classList.contains('open')) toggleDropdown();
  });

});

// ─── INIT ────────────────────────────────────────────────
// Je appka načtená tak, že se po odkrytí už nic nepřekreslí? Ptá se úvodní obrazovka (skript v hlavičce runar-reader.html).
function _appkaHotova() {
  if (currentUser && ucetZnam) return true;   // 2026-12-25: známe z telefonu, na server se nečeká
  if (!startHotov) return false;
  return !currentUser || profileLoadFailed || (profileLoaded && priznakyNacteny);
}
function _naPlose() { return typeof _isStandalone === 'function' && _isStandalone(); }

window.addEventListener('DOMContentLoaded', async () => {
  // Nainstalovaná appka požádá prohlížeč, ať její úložiště (přihlášení, jazyk) nemaže, když v telefonu dochází místo. Chrome i Safari
  // rozhodnou bez dotazu; v obyčejné kartě nic, Firefox by se člověka ptal (2026-12-25).
  if (_naPlose() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  const _prazdneUloziste = !localStorage.getItem('runar_lang') && !localStorage.getItem(WTS_KLIC);   // viz záznam u SIGNED_IN níž
  _uklidStareKlice();   // klíče, které appka už nečte (STARE_KLICE výš)
  // Restore language from localStorage (before auth, so UI is correct immediately)
  const savedLang = localStorage.getItem('runar_lang');
  if (_jazykZnam(savedLang) && savedLang !== lang) {   // neznámý jazyk (poškozený údaj v telefonu) appku nespustil vůbec (2026-12-31)
    lang = savedLang;
    applyLangToggle(lang);
    updateSidePanelLang();
  }
  applyLangToggle(lang);   // 2026-10-10: výchozí jazyk je IS — i bez uložené volby, jinak by svítilo EN z HTML
  _hlasyTextu();   // hned po uložené volbě jazyka: první updateUIText čeká na přihlášení (pomalá síť = rituál a návod by chyběly)
  // 2026-11-19 (hlášení 872bef97): statické texty hned, ne až po síti (getSession + loadCorrections) — tlačítka v HTML jsou prázdná
  // a do té doby se plnila postupně. updateUIText je jen statické překlady (§14); níž po přihlášení běží znovu.
  updateUIText();

  // Restore address gender from localStorage
  userGender = localStorage.getItem('runar_gender') || 'hk';
  _updateGenderPills();

  // 2026-10-19: QR Rúnakortu (#kort=…) → kód předvyplnit, nepřihlášenému napřed přihlášení (runar-auth.js _kortZAdresy)
  if (typeof _kortZAdresy === 'function') _kortZAdresy();
  // 2026-10-09: návrat z Google s chybou (hook uzavřeného testu) → vysvětlit v modalu, ne mlčet (runar-auth.js)
  if (typeof _authRedirectError === 'function') _authRedirectError();

  // Návrat z přihlášení přes Google (?code=, PKCE). Do 2026-10-10 tu stálo „Magic link callback“ a natvrdo anglické „SIGNING IN…“.
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('code')) {
    const btn = document.getElementById('auth-action-btn');
    if (btn) { btn.textContent = t('auth_signing_in'); btn.disabled = true; }
  }

  // Auth state — getSession() restores session from localStorage on refresh
  // 2026-12-25: účet z uložené relace hned, getSession čeká na server (po hodině nečinnosti vždycky).
  currentUser = _ulozenyUcet();
  relaceCeka = !!currentUser;
  _ucetZTelefonu();
  updateAuthUI();
  if (ucetZnam) showTopbarGreeting();
  let session = null;
  try {
    const { data } = await sb.auth.getSession();
    session = data?.session || null;
  } catch(e) { console.warn('getSession failed:', e.message); }
  currentUser = session?.user || _ulozenyUcet();   // bez relace, ale uložená = server se neozval; obnovu zkouší supabase-js dál (TOKEN_REFRESHED)
  relaceCeka = !!currentUser && !session;
  if (!currentUser) _zapomenUcet();
  updateAuthUI(); // always sync UI with initial session state
  if (session) {
    ucetNacitan = currentUser.id;
    fetchUserProfile(currentUser.id); // tier + credits (also calls updateAuthUI)
    syncFreeBalance(currentUser.id);
    loadJournal();
    _flushPending(); // re-send any reading/ask the last DB outage dropped
  }

  sb.auth.onAuthStateChange(async (event, session) => {
    const prevUser = currentUser;
    // INITIAL_SESSION bez relace při výpadku serveru: účet z prohlížeče platí dál (2026-12-25). SIGNED_OUT = opravdu odhlášený.
    currentUser = session?.user || (event === 'INITIAL_SESSION' ? _ulozenyUcet() : null);
    relaceCeka = !!currentUser && !session;
    if (!currentUser) _zapomenUcet();
    // Jiný účet v téže stránce (přihlášení v druhém okně, 2026-12-29): životní runa, datum i strom předchozího by zůstaly novému a životní
    // runa se zapisuje navždy. Stránka začne znovu, jako po odhlášení.
    if (prevUser && currentUser && prevUser.id !== currentUser.id) { _zapomenUcet(); nactiZnovu(); return; }
    // Návštěvník se přihlásil u karty po tahu: karta zmizí a vrátí se formulář, teď s odemčenými volbami (2027-01-02).
    if (!prevUser && currentUser && document.getElementById('apane-reading').classList.contains('host-drawn')) { _visitorJoin(false); zpetNaFormular(); }

    updateAuthUI();
    if (typeof _authKodPoStartu === 'function') _authKodPoStartu(currentUser, event);   // čekající kód z e-mailu (2026-12-17)
    if (session) {
      closeAuthModal();
      if (typeof _kortPredvypln === 'function') _kortPredvypln();   // kód z QR Rúnakortu čekal na přihlášení (2026-10-19)
      if (window.location.search.includes('code=')) {
        history.replaceState({}, document.title, window.location.pathname);
      }
      // INITIAL_SESSION fires on refresh when session is restored from storage
      // TOKEN_REFRESHED fires when Supabase silently refreshes an expired token
      // Both need fetchUserProfile to restore tier/credits
      // 2026-12-25: INITIAL_SESSION přijde vždy i po getSession výš — účet se načítal dvakrát a lišta podruhé přeblikla
      if ((event === 'INITIAL_SESSION' && ucetNacitan !== currentUser.id) || event === 'TOKEN_REFRESHED') {
        fetchUserProfile(currentUser.id);
        syncFreeBalance(currentUser.id);
        loadJournal();
      }
      if (event === 'SIGNED_IN') {
        // Proč se člověk přihlašoval znovu (2026-12-25): prázdné úložiště = smazal ho telefon nebo jiný prohlížeč; plné = zmizela jen relace.
        // Bez id a e-mailu, do ops_events přes client-error. Nový účet a vědomé odhlášení se nehlásí.
        if (!prevUser && !_novyUcet() && !sessionStorage.getItem('runar_odhlasen') && typeof runarZaznam === 'function') {
          runarZaznam('repeat sign-in: ' + (_prazdneUloziste ? 'storage empty' : 'storage kept, session gone') + (_naPlose() ? ', installed app' : ', browser tab'));
        }
        try { sessionStorage.removeItem('runar_odhlasen'); } catch (e) {}
        _navodPoPrvnimPrihlaseni();   // 2026-10-21: návod rozbalený po prvním přihlášení (jednou)
        // Vada 7 z průchodu 2026-10-19: u nového účtu se profil četl dřív, než upsertProfile založil řádek → prázdný profil a „0 spár
        // eftir“. Napřed řádek, pak čtení. Bez await: čekat na Supabase uvnitř onAuthStateChange umí zamrznout (zámek relace).
        var _uid = currentUser.id;
        upsertProfile().then(function () { if (currentUser && currentUser.id === _uid) fetchUserProfile(_uid); }); // tier + credits
        syncFreeBalance(currentUser.id);
        loadJournal();
      }
    }
    if (event === 'SIGNED_OUT') {
      hideJournal();
      // Toast „You have left the circle“ ZRUŠEN 2026-10-16 (owner: „tohle tam nechci“); prodleva před načtením zůstává.
      // Reset local state and reload so the page starts fresh for the next visitor
      setTimeout(nactiZnovu, DELAY_RELOAD);
    }
  });

  // Korekce. Postava se z DB nenačítá (2026-10-12, CODE-tune): editor ve shrine odešel 2026-07-10 (c6eb89c), tabulka
  // runar_character je prázdná a aktivní řádek by potichu přebil celý charakter z kódu (DEF_CHAR_EN/IS) — v jazyce, ve kterém byl
  // uložen (RUNAR_DECISIONS 2026-08-17). activeChar tak zůstává null = postava z kódu. Shrine si svou postavu čte dál sám.
  // Greetings for anonymous visitors (logged-in users get them via fetchUserProfile)
  if (!currentUser) { showTopbarGreeting(); }
  startHotov = true;   // před korekcemi: jdou jen do promptu, na obrazovce nic nemění, a při pomalé síti by úvodní obrazovku držely 3 s
  await loadCorrections();

  updateAuthUI();
  updateUIText();
});
