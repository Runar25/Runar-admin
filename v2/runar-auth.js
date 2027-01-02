// ═══════════════════════════════════════════════════════
// RÚNAR · AUTH
// Authentication UI: banners, gates, modals, PWA install,
// sign-in, redeem, delete account.
// Depends on globals: lang, currentUser, userTier, userCredits,
//   activeAppTab, sb, FREE_REGISTERED_LIMIT, DELAY_FOCUS, DELAY_SCROLL
// Depends on functions: t(),
//   updateQuestionGate(), showAppTab(), fetchUserProfile(),
//   setSt(), showToast(), displayName()
// (2026-10-10: FREE_TRIAL_LIMIT a getTrialCount ze seznamu pryč — už neexistují; DELAY_NAME_PROMPT, DELAY_RELOAD,
//  DELAY_ERROR_RESET a showNamePrompt() taky — tenhle soubor je nečte.)
// ═══════════════════════════════════════════════════════

// ─── ADMIN CHECK ─────────────────────────────────────────
// isAdmin() je v runar-utils.js (+ ADMIN_EMAILS v runar-config.js), ne tady

// ── Delete Account ──────────────────────────────────────
function openDeleteModal() {
  const el = document.getElementById('delete-account-modal');
  if (!el) return;
  document.getElementById('dam-title').textContent   = t('dam_title');
  document.getElementById('dam-body').textContent    = t('dam_text');
  document.getElementById('dam-confirm').textContent = t('delete_btn');
  document.getElementById('dam-cancel').textContent  = t('cancel_btn');
  document.getElementById('dam-error').style.display = 'none';
  el.classList.add('open');
}
function closeDeleteModal() {
  if (document.getElementById('dam-confirm').disabled) return;   // žádost odešla: zavřené okno by tvrdilo, že se nic nesmaže (2027-01-02)
  const el = document.getElementById('delete-account-modal');
  if (el) el.classList.remove('open');
}
async function confirmDeleteAccount() {
  const confirmBtn = document.getElementById('dam-confirm');
  const errEl      = document.getElementById('dam-error');

  const zrusBtn    = document.getElementById('dam-cancel');
  confirmBtn.disabled    = zrusBtn.disabled = true;
  confirmBtn.textContent = t('deleting_btn');
  errEl.style.display    = 'none';

  try {
    const session = await sb.auth.getSession();
    const token   = session.data.session?.access_token;
    if (!token) throw new Error('Not authenticated');

    const res  = await fetch(SB_URL + '/functions/v1/delete-account', {
      method:  'POST', signal: casovyStrop(60000),
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
    });
    // vypršelé přihlášení (2026-12-31): výzva přihlásit se znovu, ne obecná chyba; žádost o smazání se podá až po přihlášení
    if (res.status === 401 && _prihlaseniVyprselo(401)) { confirmBtn.disabled = zrusBtn.disabled = false; confirmBtn.textContent = t('delete_btn'); closeDeleteModal(); return; }
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Unknown error');

    // Smazáno: odhlášení účtu, který server už odhlásil, smí selhat nebo viset, člověku se smazání nesmí ohlásit jako nezdar (2026-12-30)
    try { await Promise.race([sb.auth.signOut(), new Promise(function (r) { setTimeout(r, 4000); })]); } catch (e) {}
    try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
    nactiZnovu();

  } catch (e) {
    confirmBtn.disabled    = zrusBtn.disabled = false;
    confirmBtn.textContent = t('delete_btn');
    if (typeof runarZaznam === 'function') runarZaznam('delete account failed: ' + ((e && e.message) || ''));   // žádost o smazání se nesmí ztratit potichu (2026-12-29)
    console.error('delete account failed:', e && e.message);   // technický text patří do konzole, ne člověku (§10)
    errEl.textContent      = t('err_generic');
    errEl.style.display    = 'block';
  }
}


// ─── AUTH ────────────────────────────────────────────────
// ── updateTabVisibility — tab show/hide logic ────────────────────────────────
function updateTabVisibility() {
  // Journal tab — always visible (Visitor sees gate inside)
  const journalTabBtn = document.getElementById('atab-journal');
  if (journalTabBtn) journalTabBtn.style.display = '';
  // Life rune tab — VSEM, i nepřihlášeným (KUKY 2026-09-11: „ma byt pro vsechny").
  // Zivotni runa je ciste vypocet z data narozeni, zadny server ani ucet — navstevnik
  // tedy muze zjistit, KTEROU nese; za prihlasenim zustava jen CTENI. Vzor je journal:
  // zalozka je videt vzdy a brana je uvnitr.
  const lifeTabBtn = document.getElementById('atab-liferune');
  if (lifeTabBtn) lifeTabBtn.style.display = '';
  // Strom nikdo nevidí (treeVisibleFor, runar-tree.js) — nikdo na něm nesmí zůstat stát. Deník má bránu uvnitř (hideJournal), nepřihlášený na
  // něm zůstává: do 2026-12-26 ho každé překreslení účtu (při startu několikrát) vrátilo na čtení.
  if (activeAppTab === 'tree' && !(typeof treeVisibleFor === 'function' && treeVisibleFor())) showAppTab('runar');
}

// ── updateAuthLabel — auth label + sign-in button ──────────────────────────────
function updateAuthLabel() {
  const label = document.getElementById('auth-user-label');
  const btn   = document.getElementById('auth-action-btn');
  if (currentUser) {
    label.style.display = 'block';
    label.textContent   = displayName();
    btn.style.display   = 'none';   // SIGN OUT lives in dropdown now
  } else {
    label.style.display = 'none';
    btn.style.display   = '';
    btn.textContent     = t('sign_in_btn');
    btn.classList.add('signin');
  }
}

// „+“ u počítadla Rune Seekera (2026-10-10, hlášení bc1ab90e) — vysvětlení se rozbalí a sbalí. Stav přežije překreslení banneru
// (updateBanners mění jen text, ne viditelnost). Znak a otočení = rozbalovač .xp-plus podle aria-expanded (2026-10-20, runar-reader.css).
function toggleFreeNote() {
  var tx = document.getElementById('free-user-text'), row = document.getElementById('free-user-row');
  if (!tx) return;
  var otevrit = tx.style.display === 'none';
  tx.style.display = otevrit ? '' : 'none';
  if (row) row.setAttribute('aria-expanded', otevrit ? 'true' : 'false');
}

// ── updateBanners — trial / free / credits banners + gates ───────────────────
function updateBanners() {
  const banner      = document.getElementById('trial-banner');
  const freeBanner  = document.getElementById('free-user-banner');
  // (auth-gate pryč 2026-10-10 — nikde se nezobrazoval, jen skrýval; texty natvrdo v _updateTrialTexts byly mrtvé)
  // (2026-10-20: #upgrade-gate a #credits-banner pryč z týchž důvodů — jen se tu skrývaly; CODE-read, jednotný vzhled)
  const content     = document.getElementById('reader-content');

  if (currentUser) {
    // ── Logged in ──
    banner.style.display = 'none';

    // Profil ještě není (načítá se, nebo selhal): tarif ani zůstatky nevíme — pruh by hlásil vyčerpané volné čtení i předplatiteli
    // (userTier 'free', nuly). 2026-10-12 (nález CODE-read u selhaného profilu); zmizí tím i probliknutí pruhu při každém přihlášení.
    if (typeof profileLoaded !== 'undefined' && !profileLoaded) {
      freeBanner.style.display    = 'none';
      content.style.display       = 'block';
      return;
    }

    // ── Předplatitelé (standard / premium) — měsíční jednotky hlídá server (TIERS.*.monthly_readings), nad formulářem nic.
    //    Kolik zbývá, ukazuje menu pod jménem (updateDropdown, 2026-10-11). Do 2026-10-11 tu stálo „unlimited“ — od stropu neplatí.
    if (userTier === 'standard' || userTier === 'premium') {
      freeBanner.style.display    = 'none';
      content.style.display       = 'block';
      updateQuestionGate();
      return;
    }

    // ── Rune Seeker — FREE_REGISTERED_LIMIT free reading(s) + paid credits ──
    const remaining = Math.max(0, userFreeBalance);
    // 2026-10-10 (KUKY, hlášení bc1ab90e + e9b05776: „Rámeček být nemusí. Nechal bych jen počet rune reading a text vložíme do plus“):
    // počítadlo ukazuje, kolik čtení zbývá CELKEM (volné + kredity), jako menu pod jménem; vysvětlení je za „+“ (toggleFreeNote).
    const celkemTxt = tp('rs_credits_counter', { units: vn('unit', remaining + Math.max(0, userCredits), lang) });

    // 2026-10-28 (hlášení 85d5ea31: „číslo by mohlo stačit … vedle jména uživatele nahoru do lišty“): počet je v kolečku za jménem — pruh
    // nad formulářem jen při nule (vede ke kartě).
    if (remaining > 0) {
      // Má volné měsíční sloty
      freeBanner.style.display = 'none';
      const cntEl = document.getElementById('free-user-count');
      if (cntEl) {
        cntEl.textContent = celkemTxt;
        cntEl.className = 'tn-counter';
      }
      const txtEl = document.getElementById('free-user-text');
      if (txtEl) txtEl.innerHTML = tp('rs_banner_desc', {
          tier:        tierLabel('rune_seeker', lang),   // 2026-11-01: dřív natvrdo v textu
          casts_month: vn('cast', FREE_REGISTERED_LIMIT, lang),
          card:        vl('card', lang)
        });
      const btnEl = document.getElementById('tn-curious-btn');
      if (btnEl) { btnEl.textContent = tp('gift_card_btn', { card: vl('card', lang).toUpperCase() }); btnEl.style.display = ''; }
      content.style.display     = 'block';

    } else if (userCredits > 0) {
      // Měsíční vyčerpány, ale má kredity → čtení pokračuje pomocí kreditů
      freeBanner.style.display = 'none';   // počet je v liště (2026-10-28)
      const cntEl = document.getElementById('free-user-count');
      if (cntEl) {
        cntEl.textContent = celkemTxt;
        cntEl.className = 'tn-counter';
      }
      const txtEl = document.getElementById('free-user-text');
      if (txtEl) txtEl.innerHTML = tp('rs_credits_desc', { units: vlp('unit', lang) });
      const btnEl2 = document.getElementById('tn-curious-btn');
      if (btnEl2) btnEl2.style.display = 'none'; // má kredity — nepotřebuje gift card button
      content.style.display     = 'block';

    } else {
      // Monthly readings AND credits exhausted — show 0 in banner, form stays visible
      freeBanner.style.display  = 'block';
      content.style.display     = 'block';
      const cntEl = document.getElementById('free-user-count');
      if (cntEl) {
        cntEl.textContent = celkemTxt;
        cntEl.className = 'tn-counter exhausted';   // 2026-11-23: dřív „warn“, které CSS nezná — nula nezčervenala (.tn-counter.exhausted)
      }
      const txtEl = document.getElementById('free-user-text');
      if (txtEl) txtEl.innerHTML = tp(FREE_REGISTERED_LIMIT === 1 ? 'rs_exhausted_one' : 'rs_exhausted_many', {
          n:    FREE_REGISTERED_LIMIT,
          card: vl('card', lang, 'dat')   // IS „Opnaðu dyrnar með <b>{card}</b>“ — po „með“ 3. pád (2026-10-11, dřív „með Rúnakort“)
        });
      const btnEl = document.getElementById('tn-curious-btn');
      if (btnEl) { btnEl.textContent = tp('gift_card_btn', { card: vl('card', lang).toUpperCase() }); btnEl.style.display = ''; }
    }
  } else {
    // ── Anonymous ── 2026-10-10 (DECISIONS 2026-10-10 (1) bod 1): návštěvník čtení nedostane (proxy ho odmítá od 2026-08-02),
    // banner mu ho proto už neslibuje — žádné „1 rune reading remaining“, jen co může (vytáhnout runu) a výzva stát se Rune
    // Seekerem. Do té doby počítadlo zkušebních čtení (FREE_TRIAL_LIMIT − getTrialCount) a texty visitor_counter / visitor_exhausted.
    freeBanner.style.display  = 'none';
    banner.style.display      = 'block';
    content.style.display     = 'block';
    const cntEl = document.getElementById('trial-count');
    if (cntEl) cntEl.style.display = 'none';
    const txtEl = document.getElementById('trial-text');
    if (txtEl) txtEl.innerHTML = _textNavstevnika('visitor_desc');   // 2026-11-01: jména účtů z TIERS (dřív natvrdo v textu)
    const btnEl = document.getElementById('tn-visitor-btn');
    if (btnEl) btnEl.textContent = tlacitkoNavstevnika();
  }
  updateQuestionGate();
}

// ── updateAuthUI — coordinator ────────────────────────────────────────────────
function updateAuthUI() {
  updateTabVisibility();
  updateAuthLabel();
  updateBanners();
  if (typeof _paintOpusToggle === 'function') _paintOpusToggle(); // Opus 5 jen pro admina (od 2026-10-09; do té doby přepínač solu)
  if (typeof _paintImgPin === 'function') _paintImgPin();         // volba obrazu jen pro admina (2026-10-06)
  // 2026-10-10 (KUKY, hlášení eae3bf84: „Rune Seeker neměl pod svým jménem e-mail. Menu nejsou napříč uživateli stejná“): menu pod
  // jménem (úroveň, e-mail, počet čtení) se plní tady, při KAŽDÉ změně přihlášení. Do té doby jen při uložení jména a překreslení
  // bočního panelu — kdo se přihlásil a nic dalšího neudělal, měl v menu prázdný e-mail.
  if (typeof updateDropdown === 'function') updateDropdown();
  if (typeof volbyPodleUctu === 'function') volbyPodleUctu();     // zámky voleb ve formuláři čtení (2027-01-02)
  if (typeof _paintReportBtn === 'function') _paintReportBtn();   // ⚑ jen pro přihlášené (2026-10-10, DECISIONS 2026-10-10 (1) bod 2)
  if (typeof _rodPaint === 'function') _rodPaint();               // runa dne jen přihlášeným (2026-11-15, runar-runa-dne.js)
}

// ── SPECIFIC QUESTION GATE ────────────────────────────────
// Jen ADMIN (2026-10-16, owner: „pole s otázkou jen pro adminy. nikdo jiný. není to vyladěné. je to featura do budoucna“, DECISIONS
// 2026-10-16 (5)). Do té doby Standard a Premium (i testeři) — ve spreadech s otázkou prompt nepracoval. Ask (doptávání) je jiné pole.
function updateQuestionGate() {
  const qSection = document.getElementById('q-section');
  const qInput   = document.getElementById('r-question');
  if (!qSection) return;   // #q-teaser (vždy skrytý, „Deeper questions open with …“) pryč 2026-11-01
  const canAsk = !!currentUser && typeof isAdmin === 'function' && isAdmin(currentUser.email);
  qSection.style.display = canAsk ? 'block' : 'none';
  if (!canAsk && qInput) qInput.value = '';
  // 2026-09-08: ukazky formulace rotuji jen tam, kde je pole doopravdy videt.
  // Brana je jedine misto, kde se to pole odemyka — proto se rotace zapina tady,
  // ne pri startu appky (jinak by bezel casovac nad skrytym polem).
  if (typeof _phRotate === 'function') {
    if (canAsk) _phRotate('r-question', function () {
      return (typeof UI_TEXT !== 'undefined' && UI_TEXT[lang] && UI_TEXT[lang].q_placeholders)
        || (typeof UI_TEXT !== 'undefined' && UI_TEXT.en && UI_TEXT.en.q_placeholders) || [];
    });
    else if (typeof _phStop === 'function') _phStop('r-question');
  }
}

function handleAuthBtn() {
  if (currentUser) {
    try { sessionStorage.setItem('runar_odhlasen', '1'); } catch (e) {}   // vědomé odhlášení — další přihlášení není ztráta (runar-app.js, SIGNED_IN)
    _odhlas();
  }
  else openAuthModal();
}
// Odhlášení platí na tomhle zařízení vždy (2026-12-29). Knihovna po hodině bez obnovené relace a bez signálu vrátí jen chybu, relaci nechá
// uloženou a událost SIGNED_OUT nepošle: tlačítko neudělalo nic a člověk zůstal přihlášený. Upozornění na runu dne se napřed odpojí od účtu.
async function _odhlas() {
  try { localStorage.removeItem('runar_gender'); localStorage.removeItem('runar_rod_den'); sessionStorage.removeItem('runar_rozepsane'); } catch (e) {}   // oslovení, vytažená runa dne a rozepsané poznámky patří účtu
  userGender = 'hk';
  if (typeof _rodPushOdhlas === 'function') await _rodPushOdhlas();
  // knihovna zkouší obnovit relaci až 30 s; déle než 4 s se nečeká. Jen tohle zařízení (owner 2027-01-02, T-44): výchozí rozsah knihovny
  // je všude a SIGN OUT na počítači odhlásil i telefon.
  try { await Promise.race([sb.auth.signOut({ scope: 'local' }), new Promise(function (r) { setTimeout(r, 4000); })]); } catch (e) { console.warn('sign out:', e && e.message); }
  if (!_ulozenyUcet()) return;   // odhlášeno, dál SIGNED_OUT (runar-app.js)
  try { localStorage.removeItem(sb.auth.storageKey); } catch (e) {}
  _zapomenUcet();
  nactiZnovu();
}

// ── PWA INSTALL ──────────────────────────────────────────
let _installPrompt = null;

// iPad se od iPadOS 13 hlásí jako Mac, pozná se podle dotyku (2027-01-02: do té doby na něm tlačítko INSTALL chybělo, a bez plochy nejsou ani upozornění)
function _isIOS()        { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function _isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  _installPrompt = e;
  _updateInstallBtn();
});
window.addEventListener('appinstalled', () => {
  _installPrompt = null;
  _updateInstallBtn();
});

function _updateInstallBtn() {
  const btn = document.getElementById('sp-install-btn');
  if (!btn) return;
  if (_isStandalone()) { btn.style.display = 'none'; return; }
  // Android/Chrome/Brave: show when prompt is ready
  // iOS Safari: always show (can't detect if installed)
  btn.style.display = (_installPrompt || _isIOS()) ? '' : 'none';
}

async function installPWA() {
  if (_installPrompt) {
    _installPrompt.prompt();
    const { outcome } = await _installPrompt.userChoice;
    if (outcome === 'accepted') { _installPrompt = null; _updateInstallBtn(); }
  } else {
    // iOS or no prompt available — show instructions
    const title = document.getElementById('install-modal-title');
    const body  = document.getElementById('install-modal-body');
    const btn   = document.getElementById('install-modal-btn');
    if (title) title.textContent = t('install_title');
    if (btn)   btn.textContent   = t('got_it_btn');
    if (body) {
      // 2026-10-10 z UI_TEXT (dřív `isIs ? … : …` natvrdo; ㉸ to vidí od rozšíření o zkratky), znění beze změny
      body.innerHTML = t(_isIOS() ? 'install_body_ios' : 'install_body_other');
    }
    document.getElementById('install-modal').classList.add('open');
  }
}
function closeInstallModal() {
  document.getElementById('install-modal').classList.remove('open');
}

// Service worker + nová verze appky.
// 2026-10-22 (CODE-read, owner „6. ano, předej 7. s výzvou.“, DECISIONS 2026-10-22 (8)): do té doby (1) nová verze se hledala jen při
// načtení stránky — nainstalovaná appka uspaná v pozadí ji neviděla dny; (2) controllerchange hned volal location.reload(), i uprostřed
// psaní otázky nebo běžícího čtení. Teď: hledat i po návratu z pozadí (nejvýš jednou za 5 min) a nabídnout obnovení klepnutím.
// sw.js dál dělá skipWaiting: příští otevření jede na nové verzi celé (HTML i JS z jedné cache, 2026-12-29). Běžící stránka má kód v paměti, nový worker jen podává soubory pro příští načtení.
if ('serviceWorker' in navigator) {
  // controllerchange přijde i při PRVNÍ instalaci (clients.claim) — to není nová verze, jen první převzetí stránky.
  let _swMelKontrolu = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!_swMelKontrolu) { _swMelKontrolu = true; return; }
    _swNabidniObnovu();
  });
  // Nový worker se ptá, jestli je okno načtené (sw.js oknaNactena). Prohlížeč zprávu doručí až po načtení všech skriptů stránky.
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (!e.ports[0]) return;
    if (e.data === 'runar-nacteno') e.ports[0].postMessage(1);
    if (e.data === 'runar-runa-dne' && typeof rodZBezici === 'function' && rodZBezici()) e.ports[0].postMessage(1);   // ťuknuté upozornění na runu dne
  });

  let _swReg = null, _swPosledniKontrola = Date.now();
  window.addEventListener('load', () => {
    // Relativně (2026-12-22): appka běží na GitHub Pages pod /Runar-admin/v2/ i v kořeni app.therunekeeper.com.
    navigator.serviceWorker.register('sw.js', { scope: './' })
      .then((reg) => { _swReg = reg; _updateInstallBtn(); })
      .catch(e => console.warn('SW:', e));
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !_swReg) return;
    if (Date.now() - _swPosledniKontrola < 5 * 60 * 1000) return;
    _swPosledniKontrola = Date.now();
    _swReg.update().catch(e => console.warn('SW update:', e));
  });
}
// Výzva „nová verze — klepni pro obnovení“ (komponenta toast, trvalá a klikatelná: .toast-klik). Obnoví se až po klepnutí.
function _swNabidniObnovu() {
  let el = document.getElementById('sw-update');
  if (!el) {
    el = document.createElement('button');
    el.id = 'sw-update';
    el.type = 'button';
    el.className = 'toast toast-klik';
    el.setAttribute('role', 'status');
    el.addEventListener('click', nactiZnovu);
    document.body.appendChild(el);
  }
  el.textContent = t('sw_update');
  requestAnimationFrame(() => el.classList.add('show'));
}


// (openUpgradeModal pryč 2026-10-10 — nikdo ho nevolal a text měl natvrdo podle jazyka; nález ráčny ㉸, CODE-read)

// Prohlížeč uvnitř jiné appky (odkaz ťuknutý v Instagramu, Facebooku, Messengeru, TikToku…): Google v něm přihlášení od roku 2021 odmítá
// stránkou „Error 403: disallowed_useragent“ a člověk se do appky nevrátí (2027-01-01). Kód na e-mail tam funguje a vede do téhož účtu.
// Poznat jdou jen podle jména appky a androidího „wv“; appka z plochy a z Google Play ho nemá.
function _vCiziAppce() { return /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest\/|Twitter for|Line\/|MicroMessenger|; wv\)/.test(navigator.userAgent || ''); }

function openAuthModal() {
  document.getElementById('auth-modal').classList.add('open');
  document.getElementById('auth-modal-body').style.display = 'block';
  setSt('st-auth', '');
  _authCodeStep(_kodObnov());   // 2026-10-09: rozdělaný kód zůstává (člověk si šel pro e-mail a vrátil se); od 2026-12-17 i po novém načtení
  // Viditelnost e-mailove casti se nastavuje PRI KAZDEM otevreni (jedno misto), ne jednou pri startu.
  const emailOn = typeof AUTH_EMAIL_ENABLED === 'undefined' || !!AUTH_EMAIL_ENABLED;
  const emailBlock = document.getElementById('auth-email-block');
  if (emailBlock) emailBlock.hidden = !emailOn;
  const bezGooglu = emailOn && _vCiziAppce();
  document.getElementById('auth-google-btn').hidden = document.getElementById('auth-divider').hidden = bezGooglu;
  // V kroku s kódem fokus na kód (dává _authCodeStep); do 2026-12-17 sem šel i tehdy a klávesnice mířila do skrytého pole e-mailu.
  if (emailOn && !_authCodeEmail) setTimeout(() => document.getElementById('auth-email')?.focus(), DELAY_FOCUS);
}
function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
}
document.addEventListener('click', e => {
  if (e.target.id === 'auth-modal')         closeAuthModal();
  if (e.target.id === 'lang-switch-modal')  cancelLangSwitch();
  if (e.target.id === 'delete-account-modal') closeDeleteModal();
});

function toggleRedeem() {
  const sec = document.getElementById('redeem-section');
  const visible = sec.style.display !== 'none';
  sec.style.display = visible ? 'none' : 'block';
  if (!visible) {
    setSt('st-redeem', '');
    setTimeout(() => document.getElementById('redeem-input')?.focus(), DELAY_SCROLL);
  }
}

// Kód opsaný z karty bez pomlček, s mezerami nebo s jinou pomlčkou je pořád tentýž kód (2026-12-31): do té doby „kód neexistuje“ a po pěti
// pokusech čtvrt hodiny čekání. Co tvar karty nemá, jde na server beze změny.
function _kodZPole(v) {
  var s = String(v || '').toUpperCase(), m = /^([A-Z]{3,12})([A-Z0-9]{4})([A-Z0-9]{4})$/.exec(s.replace(/[^A-Z0-9]/g, ''));
  return m ? m[1] + '-' + m[2] + '-' + m[3] : s.trim();
}
async function redeemCode() {
  const input = document.getElementById('redeem-input');
  const code  = _kodZPole(input?.value);
  if (!code) { setSt('st-redeem', t('redeem_err_empty'), 'err'); return; }   // 2026-10-19: dřív natvrdo „Enter a code.“ i v IS (§10)
  if (!currentUser) { openAuthModal(); return; }

  const btn = document.getElementById('redeem-btn');
  if (btn.disabled) return;   // Enter podruhé, dokud první pokus běží
  input.value = code;
  btn.disabled = true;
  setSt('st-redeem', t('redeem_checking'));

  try {
    const { data: { session } } = await sb.auth.getSession();
    const res  = await fetch(
      SB_URL + '/functions/v1/redeem-code',
      {
        method: 'POST', signal: casovyStrop(45000),   // druhý pokus po ztracené odpovědi kredity nezdvojí (redeem-code)
        headers: {
          'Content-Type':  'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({ code }),
      }
    );
    const data = await res.json();

    if (!res.ok || data.error) {
      const msgs = {
        'Code not found':        t('redeem_err_not_found'),
        'Code already used':     t('redeem_err_used'),
        'Code already redeemed': t('redeem_err_used'),
        'Not authenticated':     t('redeem_err_signin'),
        'Invalid session':       t('redeem_err_session'),
        'rate_limited':          t('redeem_err_rate'),
      };
      setSt('st-redeem', msgs[data.error] || t('err_generic'), 'err');
      _prihlaseniVyprselo(res.status);   // 2026-12-31: přihlášení se rovnou otevře, zadaný kód zůstane
      btn.disabled = false;
      return;
    }

    // Success
    userCredits = data.new_balance;
    // 2026-11-01: jen legacy aliasy → rune_seeker. Do té doby i předplatitel (standard/premium) po uplatnění kódu do obnovení stránky
    // vypadal jako Rune Seeker (méně Asků, zamčené volby); server bral tier z DB, takže šlo jen o zobrazení.
    if (userTier === 'credits' || userTier === 'free') userTier = 'rune_seeker';
    if (input.value === code) input.value = '';   // na pomalé síti se mezitím píše další kód: ten nemazat (2027-01-02)
    const runeMsg = data.rune_name ? ` · ${data.rune_name}` : '';
    setSt('st-redeem',
      tp('redeem_ok_msg', { units: vn('unit', data.credits_added, lang), rune: runeMsg, bal: data.new_balance }),
      'ok'
    );
    updateAuthUI();
    // Po dobiti kreditu prekreslit pilulky (area/seeking): redeem menil jen banner,
    // tier-lock pilulek se refreshoval jen v updateUIText/fetchUserProfile (§13 full-path).
    if (typeof buildPills === 'function') buildPills();
    if (typeof _updateAreaSeekLabels === 'function') _updateAreaSeekLabels();
    showToast(tp('redeem_toast_msg', { UNITS: vn('unit', data.credits_added, lang).toUpperCase() }));
    setTimeout(() => {
      if (input.value) return;   // píše se další kód (víc karet): sekce se mu nesmí zavřít pod rukama (2026-12-31)
      document.getElementById('redeem-section').style.display = 'none';
      setSt('st-redeem', '');
    }, 4000);

  } catch(e) {
    console.error('redeem failed:', e && e.message);
    setSt('st-redeem', t('err_generic'), 'err');
  }
  btn.disabled = false;
}

async function signInWithGoogle() {
  const cleanUrl = window.location.origin + window.location.pathname;
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: cleanUrl }
  });
  if (error) setSt('st-auth', _authMsg(error), 'err');   // 2026-12-29: dřív anglický technický text knihovny i v islandštině (§10)
}

// ─── PŘIHLÁŠENÍ E-MAILEM: ŠESTIMÍSTNÝ KÓD (2026-10-09) ─────────────────────────────────────
// KUKY „11. ok udělej“ / „16. ano“ (přihlášení testerů bez Gmailu: Brevo + seznam povolených e-mailů + kód). Do té doby tu byl magic
// link. Proč kód: aplikace přidaná na plochu iPhonu nesdílí úložiště se Safari (WebKit bug 181849) a odkaz z e-mailu se otevře v Safari
// — přihlášení odkazem by skončilo mimo aplikaci. Kód opsaný v aplikaci funguje všude. Supabase: signInWithOtp pošle e-mail, verifyOtp
// (type 'email') ho ověří; šablona e-mailu musí obsahovat {{ .Token }} (dashboard → Authentication → Emails, „Magic Link“ i „Confirm
// signup“). Blok je vidět až s AUTH_EMAIL_ENABLED (runar-config.js) — vestavěný mailer Supabase cizím adresám nedoručí.
// „closed_test“ = hook uzavřeného testu (sql/2026-10-09_uzavreny_test.sql) odmítl e-mail, který není na seznamu.
var _authCodeEmail = '';
// Čekající kód přežije nové načtení (2026-12-17, hlášení 8a780beb; owner „1. ano, oprav to a nasaď“). Tester kód e-mailem dostala, ale
// po návratu do appky se okno otevřelo na e-mailu: _authCodeEmail žil jen v paměti stránky a telefon ji po přepnutí z pošty načetl znovu
// (stejně klepnutí na novou verzi). Adresa a čas žádosti teď leží v prohlížeči nejvýš AUTH_CODE_VALID_MIN (runar-config.js), pak zmizí;
// smaže je přihlášení i „Use a different email“. Zásady: „your sign-in“ v local storage (runar-privacy.html, odd. 6).
var KOD_KLIC = 'runar_auth_code';
var _authCodeT = 0;   // kdy kód odešel (ms) — z toho „kód vypršel“
function _kodPlati(t) { return t > 0 && Date.now() - t < AUTH_CODE_VALID_MIN * 60000; }
function _kodUloz() { try { localStorage.setItem(KOD_KLIC, JSON.stringify({ e: _authCodeEmail, t: _authCodeT })); } catch (e) {} }
function _kodSmaz() { _authCodeT = 0; try { localStorage.removeItem(KOD_KLIC); } catch (e) {} }
function _kodObnov() {   // z prohlížeče do paměti stránky; true = čeká platný kód
  if (_authCodeEmail) return true;
  var o = null;
  try { o = JSON.parse(localStorage.getItem(KOD_KLIC) || 'null'); } catch (e) {}
  if (o && o.e && _kodPlati(o.t)) { _authCodeEmail = o.e; _authCodeT = o.t; return true; }
  _kodSmaz();
  return false;
}
// Volá onAuthStateChange (runar-app.js) při každé události: přihlášený (i přes Google) čekající kód zahodí; nepřihlášený s čekajícím
// kódem dostane po startu stránky rovnou okno s políčkem na kód.
function _authKodPoStartu(user, event) {
  if (user) { _authCodeEmail = ''; _kodSmaz(); return; }
  var emailOn = typeof AUTH_EMAIL_ENABLED === 'undefined' || !!AUTH_EMAIL_ENABLED;
  if (event === 'INITIAL_SESSION' && emailOn && _kodObnov()) openAuthModal();
}
// Výpadek sítě nebo serveru: supabase-js ho nevyhodí, vrátí ho v res.error (2026-12-30; do té doby „kód nefunguje“, i když byl správný).
function _authVypadek(err) { return !!err && err.name === 'AuthRetryableFetchError'; }
function _authMsg(err) {
  if (_authVypadek(err)) return t('auth_offline');
  var m = String((err && err.message) || err || '');
  if (/closed_test/i.test(m)) return t('auth_closed_test');
  // 2026-10-10: druhý kód do minuty (Supabase „…only request this after N seconds“, 429) není „moc pokusů“ — kód je na cestě.
  // Owner na tom narazil a myslel, že nefunguje islandština (DECISIONS 2026-10-10 (13)).
  if (/request this after/i.test(m)) return t('auth_code_wait');
  if ((err && err.status === 429) || /rate|too many/i.test(m)) return t('auth_rate');
  // 2026-10-22 (CODE-read, DECISIONS 2026-10-22 (9)): neznámá chyba = vlastní věta, technický text jen do konzole. Do té doby
  // „Sign-in did not work: Error sending magic link email“ (nedoručený e-mail, Brevo/SMTP) — i v IS a se slovem, které nepoužíváme.
  console.warn('_authMsg', m);
  return t('auth_send_failed');
}
// Přihlášení vypršelo: server odmítl volání 401, ačkoli appka člověka vede jako přihlášeného. Otevře přihlášení s výzvou; vrací true,
// když to tak bylo (návštěvník bez přihlášení dostává 401 taky — ten má vlastní pozvánku, tady se nic neděje). Volá callProxy
// (runar-app.js) a hláška hlasu (_voiceErrMsg, runar-reading.js). Do 2026-10-22 skončilo vypršelé přihlášení jako „Rúnar is resting —
// try again“ a člověk zkoušel dokola.
function _prihlaseniVyprselo(status) {
  if (status !== 401 || !currentUser) return false;
  openAuthModal();
  setSt('st-auth', t('auth_expired'), 'err');
  return true;
}
function _authCodeStep(on) {
  var a = document.getElementById('auth-step-email'), b = document.getElementById('auth-step-code');
  if (a) a.hidden = !!on;
  if (b) b.hidden = !on;
  var note = document.getElementById('auth-code-note');
  if (note) note.textContent = on ? tp('auth_code_sent', { email: _authCodeEmail }) : '';
  if (on) setTimeout(function () { var k = document.getElementById('auth-code'); if (k) k.focus(); }, DELAY_FOCUS);
}
// Totéž podruhé, dokud první běží (Enter a tlačítko, netrpělivé ťuknutí), se neposílá: druhá odpověď smazala rozepsaný kód nebo ohlásila
// špatný kód po úspěchu (2027-01-02). Nejdéle 10 s, mrtvé spojení nesmí tlačítko zablokovat.
var _authBezi = {};
async function _authJednou(co, prace) {
  if (Date.now() - (_authBezi[co] || 0) < 10000) return;
  _authBezi[co] = Date.now();
  try { await prace(); } finally { delete _authBezi[co]; }
}
function sendLoginCode() { return _authJednou('kod ' + document.getElementById('auth-email').value.trim().toLowerCase(), _posliKod); }
function verifyLoginCode() { return _authJednou('overeni ' + document.getElementById('auth-code').value, _overKod); }
async function _posliKod() {
  var email = (document.getElementById('auth-email').value || '').trim().toLowerCase();
  if (!email) { setSt('st-auth', t('auth_email_need'), 'err'); return; }
  setSt('st-auth', t('auth_sending'));
  // data.lang: nový účet si ho nese od založení → první e-mail s kódem přijde v jazyce appky (KUKY 2026-10-10). Existující
  // účet data ignoruje (Supabase) — tomu jazyk zrcadlí _ulozJazykUctu (runar-app.js) po každém přihlášení a přepnutí jazyka.
  var res;
  // 2026-10-22: výjimka (síť) dřív nechala „Sending…“ navždy a nikde se neukázala
  try { res = await sb.auth.signInWithOtp({ email: email, options: { shouldCreateUser: true, data: { lang: lang } } }); }
  catch (e) { console.warn('sendLoginCode', e && e.message); setSt('st-auth', t('auth_offline'), 'err'); return; }
  // „request this after“ = kód na tuhle adresu odešel před chvílí: do 2026-12-17 tu zůstala jen hláška a políčko na kód se neukázalo.
  var cekani = res.error && /request this after/i.test(String(res.error.message || ''));
  if (res.error && !cekani) { setSt('st-auth', _authMsg(res.error), 'err'); return; }
  var drive = _authCodeT;
  _authCodeEmail = email;
  _authCodeT = (cekani && drive) ? drive : Date.now();
  _kodUloz();
  var k = document.getElementById('auth-code'); if (k) k.value = '';
  if (cekani) { _authCodeStep(true); setSt('st-auth', t('auth_code_wait')); return; }
  setSt('st-auth', '');
  _authCodeStep(true);
}
async function _overKod() {
  var code = (document.getElementById('auth-code').value || '').replace(/\D/g, '');
  // 2026-10-10: Supabase posílá 8 číslic (Email OTP Length, nastavitelné 6–10); do té doby tu stálo natvrdo 6 a osmimístný kód
  // appka odmítla (owner 13:31: kód dorazil, přihlášení žádné). Délka se hlídá jen rozsahem, ne jedním číslem.
  if (!_authCodeEmail || code.length < 6 || code.length > 10) { setSt('st-auth', t('auth_code_bad'), 'err'); return; }
  setSt('st-auth', t('auth_checking'));
  var res;
  try { res = await sb.auth.verifyOtp({ email: _authCodeEmail, token: code, type: 'email' }); }   // 2026-10-22: výpadek sítě jako u sendLoginCode
  catch (e) { console.warn('verifyLoginCode', e && e.message); setSt('st-auth', t('auth_offline'), 'err'); return; }
  if (res.error) {
    // Supabase vrací pro špatný i prošlý kód stejnou chybu → „vypršel“ poznáme z času žádosti (2026-12-17).
    var hl = /closed_test/i.test(res.error.message || '') ? t('auth_closed_test')
           : _authVypadek(res.error) ? t('auth_offline') : res.error.status === 429 ? t('auth_rate')
           : (_authCodeT && !_kodPlati(_authCodeT)) ? t('auth_code_expired') : t('auth_code_bad');
    setSt('st-auth', hl, 'err');
    return;
  }
  _authCodeEmail = '';
  _kodSmaz();
  setSt('st-auth', '');
  _authCodeStep(false);
  closeAuthModal();   // přihlášení převezme onAuthStateChange (runar-app.js) — SIGNED_IN
}
function authCodeBack() {
  _authCodeEmail = '';
  _kodSmaz();
  setSt('st-auth', '');
  _authCodeStep(false);
}
// Enter v poli odešle krok (bez inline JS v HTML).
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' || !e.target) return;
  if (e.target.id === 'auth-email') { e.preventDefault(); sendLoginCode(); }
  else if (e.target.id === 'auth-code') { e.preventDefault(); verifyLoginCode(); }
  else if (e.target.id === 'redeem-input') { e.preventDefault(); redeemCode(); }
});
// QR na Rúnakortu (2026-10-19, CODE-web; DECISIONS 2026-10-19 (4) — karta s QR a kódem): QR vede na runar-reader.html#kort=<KÓD>.
// Hash, ne ?code= — to je návrat z přihlášení Googlem (PKCE). Kód se jen PŘEDVYPLNÍ, uplatní ho člověk tlačítkem (žádné automatické
// uplatnění z odkazu). Nepřihlášenému se napřed otevře přihlášení a kód počká v sessionStorage (přežije návrat z Googlu v témž panelu);
// předvyplní se po přihlášení (_kortPredvypln z onAuthStateChange). Adresa se hned vyčistí — kód nemá zůstat v historii prohlížeče.
var KORT_TVAR = /^[A-Z]{3,12}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
function _kortZAdresy() {
  var h = new URLSearchParams(String(window.location.hash || '').replace(/^#/, ''));
  if (!h.has('kort')) return;
  var kod = String(h.get('kort') || '').trim().toUpperCase();
  history.replaceState({}, document.title, window.location.pathname + window.location.search);   // ?code= (Google) zůstává
  if (!KORT_TVAR.test(kod)) return;
  try { sessionStorage.setItem('runar_kort', kod); } catch (e) { window._runarKort = kod; }
  _kortPredvypln();
}
// Karta naskenovaná do už otevřené appky (2026-12-29): adresa se liší jen za #, stránka se nenačte znovu a kód se do té doby ztratil.
window.addEventListener('hashchange', _kortZAdresy);
function _kortPredvypln() {
  var kod = null;
  try { kod = sessionStorage.getItem('runar_kort'); } catch (e) {}
  kod = kod || window._runarKort;   // plné úložiště čte bez chyby, jen v něm kód není (2026-12-30)
  if (!kod) return;
  if (!currentUser) { openAuthModal(); setSt('st-auth', t('redeem_err_signin')); return; }
  window._runarKort = null;
  try { sessionStorage.removeItem('runar_kort'); } catch (e) {}
  if (typeof showAppTab === 'function') showAppTab('reading');
  var sec = document.getElementById('redeem-section'), inp = document.getElementById('redeem-input');
  if (inp) inp.value = kod;
  if (sec && sec.style.display === 'none') toggleRedeem();
}

// Návrat z Google s chybou (např. hook uzavřeného testu odmítl nový účet): Supabase vrací ?error=…&error_description=… (u implicit toku
// v hash). Bez tohohle by člověk skončil na hlavní stránce bez vysvětlení. Volá se při startu (runar-app.js), adresa se vyčistí.
function _authRedirectError() {
  var q = new URLSearchParams(window.location.search);
  var h = new URLSearchParams(String(window.location.hash || '').replace(/^#/, ''));
  var err = q.get('error') || h.get('error');
  if (!err) return;
  var desc = q.get('error_description') || h.get('error_description') || err;
  history.replaceState({}, document.title, window.location.pathname);
  openAuthModal();
  if (!/closed_test/i.test(desc)) console.warn('_authRedirectError', desc);   // technický text jen do konzole (2026-10-22)
  setSt('st-auth', /closed_test/i.test(desc) ? t('auth_closed_test') : t('auth_failed'), 'err');
}

