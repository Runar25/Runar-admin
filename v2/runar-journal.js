// ═══════════════════════════════════════════════════════
// RÚNAR · JOURNAL
// Deník: čtení (tabulka readings) i runa dne (rune_day) v jednom seznamu podle data, výběr runy kamenem, otevřený záznam a jeho hlas.
// Zadání: DECISIONS 2026-12-26 (4), docs/nahledy/2026-12-26-denik/README.md; vzhled = blok „JOURNAL“ v runar-reader.css.
// Depends on globals: lang, currentUser, userTier, sb
// Depends on functions: t(), svicka* (runar-svicka.js); runa dne: _rodJ, rodDenikNacti() (runar-runa-dne.js)
// ═══════════════════════════════════════════════════════

let _journalCache = [];                 // čtení z databáze, nejnovější první
var _jUcet = '', _jNacteno = false, _jChyba = false;   // čí deník to je · už jednou dorazil · čtení se nenačetla
var _jCelkem = null;                    // kolik čtení má Rune Seeker v databázi doopravdy (deník mu ukáže posledních TIERS.*.journal)
// Co je vybrané: co = all / readings / day · runa (RUNES[].n) · oblast ('spread', index v AREAS nebo starý text) · otevřený záznam · kam se vrátit
var _jStav = { co: 'all', runa: '', oblast: '', vyber: false, ote: '', y: 0 };
var _jVidet = [];                       // záznamy, které jsou teď v seznamu (předchozí a další u otevřeného)
var _jRozepsane = {};                   // poznámky, které člověk píše a ještě neuložil: klíč záznamu → { note, note_later }
var _jHtml = {};                        // co je v seznamu a v záznamu nakreslené: stejné se nekreslí znovu (nezastaví hlas ani nesmaže rozepsané)

// ─── NAČTENÍ ─────────────────────────────────────────────
// Limit podle tieru: TIERS.*.journal (číslo = posledních N, null = celý deník) — jediné místo (§10; 2026-10-22 bez TIER_LIMITS).
function journalLimit() {
  var j = (TIERS[normalizeTier(userTier)] || TIERS.rune_seeker).journal;
  return (typeof j === 'number' && j > 0) ? j : null;
}
// 'someone' readings (tester test data) never appear in the user's own journal
var _J_MOJE = 'reading_mode.is.null,reading_mode.eq.mine';

var _J_SLOUPCE = 'id, rune_name, rune_glyph, lang, short_text, deep_text, area, aol, seeking, intention, question, life_rune, credits_used, drawn_at, follow_up, usage';
var _J_STRANKA = 1000;
var _jNacitani = 0;   // číslo načtení: při přihlášení běží dvě (ještě s limitem Rune Seekera a s pravým účtem) a starší nesmí přepsat novější
var _jBezi = 0;      // číslo načtení, které ještě neskončilo (denikUloz)
async function loadJournal() {
  if (!currentUser) { hideJournal(); return; }
  const uid = currentUser.id, moje = ++_jNacitani;
  if (_jUcet !== uid) { _jZapomen(); _jUcet = uid; _jRozNacti(uid); }
  _jUkazObsah();
  // Relaci server teprve obnovuje: dotaz bez ní vrátí prázdno a deník by tvrdil „zatím žádná čtení“. Po obnově se načte znovu (initAuth).
  if (typeof relaceCeka !== 'undefined' && relaceCeka) return;
  _jBezi = moje;
  const lim = journalLimit();
  const dny = _jDenSmi() ? rodDenikNacti() : null;
  const pocet = lim ? sb.from('readings').select('id', { count: 'exact', head: true }).eq('user_id', uid).or(_J_MOJE)
    .then(function (r) { if (typeof r.count === 'number') _jCelkem = r.count; }, function () {}) : null;
  const vedle = Promise.all([dny, pocet]);
  try {
    // Databáze vydá na jeden dotaz nejvýš _J_STRANKA řádků a zbytek potichu zahodí: celý deník se proto čte po stránkách (2026-12-29; do té
    // doby by člověku po tisícím čtení začala mizet nejstarší).
    const nacti = async function (sloupce) {
      const q = function () { return sb.from('readings').select(sloupce).eq('user_id', uid).or(_J_MOJE).order('drawn_at', { ascending: false }); };
      if (lim) return q().limit(lim);
      let vse = [];
      for (;;) {
        const s = await (vse.length ? q().range(vse.length, vse.length + _J_STRANKA - 1) : q());
        if (s.error) return s;
        vse = vse.concat(s.data || []);
        if ((s.data || []).length < _J_STRANKA) return { data: vse, error: null };
      }
    };
    let { data, error } = await nacti(_J_SLOUPCE + ', note, note_later');
    // Sloupce poznámek (sql/2026-12-28_poznamka_ke_cteni.sql) v databázi ještě nejsou: deník se načte bez nich a pole u čtení se neukážou.
    if (error && error.code === '42703') ({ data, error } = await nacti(_J_SLOUPCE));
    if (error) throw error;   // klient chybu nevyhazuje — bez tohohle by chyba vypadala jako prázdný deník (2026-10-10)
    await Promise.race([vedle, new Promise(function (r) { setTimeout(r, 4000); })]);   // seznam naráz; zdržení runy dne ho ale nepodrží
    if (_jUcet !== uid || moje !== _jNacitani) return;
    renderJournal(data || []);
  } catch (e) {
    if (_jUcet === uid && moje === _jNacitani) _journalLoadFailed();
  }
  vedle.then(function () { if (_jBezi === moje) _jBezi = 0; if (_jUcet === uid && _jNacteno) renderJournal(); });
}

// Chyba načtení u přihlášeného (2026-10-10): čtení, která už na obrazovce jsou, zůstanou; prázdný deník dostane hlášku místo „zatím žádná
// čtení“ i místo brány návštěvníka.
function _journalLoadFailed() { _jChyba = !_journalCache.length; renderJournal(); }

function _jUkazObsah() {
  const gate = document.getElementById('journal-gate'), content = document.getElementById('journal-content');
  if (gate)    gate.style.display    = 'none';
  if (content) content.style.display = 'block';
}
function hideJournal() {
  const gate = document.getElementById('journal-gate'), content = document.getElementById('journal-content');
  if (gate)    gate.style.display    = 'block';
  if (content) content.style.display = 'none';
  _jZapomen();
}
// Odhlášení nebo jiný účet: nic z cizího deníku (ani rozepsaná poznámka) nesmí zůstat na obrazovce ani v paměti.
function _jZapomen() {
  _jUcet = ''; _journalCache = []; _jNacteno = false; _jChyba = false; _jCelkem = null; _jVidet = [];
  _jStav = { co: 'all', runa: '', oblast: '', vyber: false, ote: '', y: 0 };
  _jRozepsane = {}; if (typeof _rodJ !== 'undefined') { _rodJ.rows = []; _rodJ.chyba = false; }
  _jHlasStop(); _jHtml = {};
  ['journal-bar', 'journal-pick', 'journal-list', 'journal-open'].forEach(function (id) { var e = document.getElementById(id); if (e) e.innerHTML = ''; });
}

// ─── ZÁZNAMY ─────────────────────────────────────────────
function _jDenSmi() { return typeof _rodVidet === 'function' && _rodVidet(); }   // komu je runa dne otevřená (RUNE_OF_DAY.open_to)
function _jCely() { return journalLimit() === null; }                            // celý deník a výběr v něm
function _jRuna(n) { return typeof RUNES === 'undefined' ? null : RUNES.find(function (x) { return x.n === n; }) || null; }
// Runy výkladu z uloženého řádku „ᛃ JERA · ᛖ EHWAZ · ○ BLANK“ (rune_display). Hledá se podle GLYFU (jednoznačný v obou jazycích, jméno je
// v jazyce čtení). Co se nepozná (Gathering, starý formát), zůstane textem — nic se neztratí.
function _jRunyVykladu(txt) {
  return String(txt || '').split(' · ').map(function (kus) {
    var g = kus.trim().split(' ')[0];
    return typeof RUNES === 'undefined' ? null : RUNES.find(function (x) { return x.g === g; });
  }).filter(Boolean);
}
// 2026-10-03: myšlenka ✦ je v uloženém textu čtení uvnitř (server ukládá celý výstup, DECISIONS 2026-09-30 (12)); odtrhne ji TÁŽ funkce
// jako ve čtení (_splitThought, runar-character.js — §18).
function _jThought(txt) {
  const s = String(txt || '');
  if (typeof _splitThought !== 'function' || s.indexOf('\u2726') === -1) return { text: s, thought: '' };
  const sp = _splitThought(s, []);
  return { text: sp.reading, thought: sp.thought };
}
function _jOblast(v) {   // oblast v kterémkoli jazyce → index v AREAS; starý text mimo seznam zůstane
  if (!v) return '';
  var i = typeof AREAS === 'undefined' ? -1 : (AREAS.en || []).indexOf(v);
  if (i < 0 && typeof AREAS !== 'undefined') i = (AREAS.is || []).indexOf(v);
  return i < 0 ? String(v) : String(i);
}
function _jZaznamy() {
  var z = _journalCache.map(function (e, i) {
    var vyklad = e.area === 'spread', th = _jThought(vyklad ? e.deep_text : e.short_text), r = vyklad ? null : _jRuna(e.rune_name);
    return { k: 'c' + (e.id || i), den: false, e: e, vyklad: vyklad ? String(e.rune_name || '') : '', runy: vyklad ? _jRunyVykladu(e.short_text) : (r ? [r] : []),
      text: th.text, myslenka: th.thought, datum: e.drawn_at, kdy: new Date(e.drawn_at || 0).getTime() || 0, oblast: _jOblast(vyklad ? e.aol : e.area) };
  });
  if (_jDenSmi() && typeof _rodJ !== 'undefined') _rodJ.rows.forEach(function (d) {
    var r = _jRuna(d.rune), th = _jThought(d.text), den = String(d.den);
    z.push({ k: 'd' + den, den: den, e: d, vyklad: '', runy: r ? [r] : [], text: th.text, myslenka: th.thought,
      datum: den + 'T12:00:00', kdy: new Date(d.created_at || den + 'T12:00:00').getTime() || 0, oblast: '' });
  });
  return z.sort(function (a, b) { return b.kdy - a.kdy; });
}
function _jTyp(z) { return _jStav.co === 'all' || (_jStav.co === 'day') === !!z.den; }
// Seznam po výběru. Rune Seeker má posledních pár čtení: pod nimi v ALL končí i runy dne (dál je závoj), ať to nevypadá, že starší
// čtení nejsou; všechny své runy dne má pod RUNE OF THE DAY.
function _jVyber() {
  var vse = _jZaznamy(), mez = _jSchovane() && _jStav.co === 'all' && _journalCache.length ? vse.map(function (z) { return !z.den; }).lastIndexOf(true) : -1;
  return vse.filter(function (z, i) {
    return _jTyp(z) && (mez < 0 || i <= mez)
      && (!_jStav.runa || z.runy.some(function (r) { return r.n === _jStav.runa; }))
      && (!_jStav.oblast || (_jStav.oblast === 'spread' ? !!z.vyklad : z.oblast === _jStav.oblast));
  });
}
function _jSchovane() { return !_jCely() && _jCelkem !== null && _jCelkem > _journalCache.length; }

// ─── KRESLENÍ ────────────────────────────────────────────
// renderJournal(čtení) po načtení, renderJournal() po každé změně výběru, jazyka nebo účtu.
function renderJournal(entries) {
  const list = document.getElementById('journal-list');
  if (!list) return;
  if (!currentUser) { hideJournal(); return; }
  if (entries) { _journalCache = entries; _jNacteno = true; _jChyba = false; }
  _jUkazObsah();
  if (!_jNacteno && !_jChyba) return;   // ještě nic nedorazilo: prázdno, ne „zatím žádná čtení“
  if (!_jDenSmi() && _jStav.co === 'day') _jStav.co = 'all';
  if (!_jCely() && _jStav.co !== 'day') { _jStav.runa = _jStav.oblast = ''; _jStav.vyber = false; }   // výběr v celém deníku má vyšší účet
  _jVidet = _jVyber();
  var vse = _jZaznamy(), prazdno = !vse.length && !_jChyba;
  if (!_jVidet.some(function (z) { return z.k === _jStav.ote; })) _jStav.ote = '';
  _jKresliVyber(vse, prazdno || _jChyba);
  _jKresliSeznam(list, prazdno);
  _jKresliZavoj(prazdno);
  _jKresliOtevreny(prazdno);
}
// innerHTML jen při změně; vrací, jestli se kreslilo
function _jPis(id, html) {
  var el = document.getElementById(id);
  if (!el || (_jHtml[id] === html && el.innerHTML)) return false;
  _jHtml[id] = html; el.innerHTML = html;
  return true;
}
function _jIkona(co) {   // sluníčko runy dne = ikona její obrazovky (TAB_IKONY, runar-app.js)
  return typeof TAB_IKONY === 'undefined' ? '' : '<svg class="atab-ikona" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TAB_IKONY[co] + '</svg>';
}
// Řádek výběru: ALL · READINGS · RUNE OF THE DAY (jen komu je runa dne otevřená), pod ním ALL RUNES ⌄, které rozbalí 25 run, výklady a oblasti.
// Vybrané stojí na místě ALL RUNES i s křížkem, který výběr zruší. Do 2026-12-28 tu byl prázdný kámen (owner: „nejde poznat co má dělat“).
function _jKresliVyber(vse, prazdno) {
  var zamek = !_jCely() && _jStav.co !== 'day', r = _jRuna(_jStav.runa), vybrano = _jStav.runa || _jStav.oblast;
  var h = prazdno ? '' : (_jDenSmi() ? [['all', 'jf_all'], ['readings', 'jtab_readings'], ['day', 'rod_btn']].map(function (f) {
    return '<button type="button" class="j-tab' + (_jStav.co === f[0] ? ' active' : '') + '" aria-pressed="' + (_jStav.co === f[0]) + '" onclick="denikCo(\'' + f[0] + '\')">' + escapeHtml(t(f[1])) + '</button>';
  }).join('') : '')
    + '<span class="j-volba"><button type="button" class="j-rozbal' + (vybrano ? ' active' : '') + (zamek ? ' pills-locked' : '') + '" id="journal-volba"' + (zamek ? ' aria-disabled="true"' : '')
    + ' aria-expanded="' + _jStav.vyber + '" aria-controls="journal-pick" onclick="denikVolba()">' + (r && typeof runeSvg === 'function' ? runeSvg(r, { frame: true }) : '')
    + '<span>' + escapeHtml([r ? rnSplit(r).name : '', _jStav.oblast ? _jOblastJmeno(_jStav.oblast) : ''].filter(Boolean).join(' · ') || t('jf_all_runes')) + '</span><span class="xp-plus" aria-hidden="true"></span></button>'
    + (vybrano ? '<button type="button" class="j-zrus" id="journal-zrus" aria-label="' + escapeHtml(t('jf_all_runes')) + '" onclick="denikZrus()">✕</button>' : '') + '</span>';
  _jPis('journal-bar', h);
  var pick = document.getElementById('journal-pick');
  if (!pick) return;
  pick.hidden = !_jStav.vyber || prazdno;
  if (pick.hidden) return;
  var typ = vse.filter(_jTyp), mam = {}, obl = {};
  typ.forEach(function (z) { z.runy.forEach(function (x) { mam[x.n] = 1; }); if (z.vyklad) obl.spread = 1; if (z.oblast) obl[z.oblast] = 1; });
  h = '<div class="coll-grid">' + RUNES.map(function (x) {   // dlaždice Kolekce; svítí runy, které přišly
    return '<button type="button" class="coll-cell' + (mam[x.n] ? '' : ' locked') + '" data-r="' + x.n + '"' + (mam[x.n] ? '' : ' disabled')
      + ' onclick="denikRuna(\'' + x.n + '\')">' + runaDlazdiceHtml(x, 'coll', true) + '</button>';
  }).join('') + '</div>';
  if (_jStav.co !== 'day') {   // runa dne oblast nemá
    var jm = typeof AREAS === 'undefined' ? [] : (AREAS[lang] || AREAS.en), vol = [['spread', t('jf_spreads')]].concat(jm.map(function (n, i) { return [String(i), n]; }));
    Object.keys(obl).forEach(function (k) { if (!vol.some(function (v) { return v[0] === k; })) vol.push([k, k]); });   // oblast ze starých čtení, která už v seznamu není
    h += '<div class="pills">' + vol.map(function (v) {
      return '<button type="button" class="pill' + (obl[v[0]] ? '' : ' pill-locked') + '"' + (obl[v[0]] ? '' : ' disabled')
        + ' data-v="' + escapeHtml(v[0]) + '" onclick="denikOblast(this.getAttribute(\'data-v\'))">' + escapeHtml(v[1]) + '</button>';
    }).join('') + '</div>';
  }
  _jPis('journal-pick', h);
  // Vybrané jen přepíná třídy, mřížka se nekreslí znovu: kámen se zvětší plynule a zaměření klávesnice zůstane (jako v tahu, 2026-12-28).
  var oznac = function (sel, tr, je) { pick.querySelectorAll(sel).forEach(function (b) { var on = je(b); b.classList.toggle(tr, on); b.setAttribute('aria-pressed', on); }); };
  oznac('.coll-cell', 'active', function (b) { return b.getAttribute('data-r') === _jStav.runa; });
  oznac('.pill', 'on', function (b) { return b.getAttribute('data-v') === _jStav.oblast; });
  pick.querySelector('.coll-grid').classList.toggle('vybrano', !!_jStav.runa);
}
function _jOblastJmeno(v) { return v === 'spread' ? t('jf_spreads') : (typeof AREAS !== 'undefined' && (AREAS[lang] || AREAS.en)[+v]) || v; }
function denikCo(co) { _jStav.co = co; if (co === 'day') _jStav.oblast = ''; renderJournal(); }
function denikVolba() {
  if (!_jCely() && _jStav.co !== 'day') { _denikZavoj(true); return; }   // zamčený výběr vede do závoje (2026-11-01)
  _jStav.vyber = !_jStav.vyber; renderJournal();
}
function denikZrus() { _jStav.runa = _jStav.oblast = ''; renderJournal(); var b = document.getElementById('journal-volba'); if (b) b.focus({ preventScroll: true }); }
function denikRuna(n) { _jStav.runa = _jStav.runa === n ? '' : n; renderJournal(); }
function denikOblast(v) { _jStav.oblast = _jStav.oblast === v ? '' : v; renderJournal(); }

function _jJmeno(z) {
  if (z.vyklad) return spreadLabel(z.vyklad, lang);
  return z.runy[0] ? rnSplit(z.runy[0]).name : String(z.e.rune_name || z.e.rune || '');
}
// Jazyk jen u záznamu v jiném jazyce, než má appka.
function _jJazyk(z) { return z.e.lang && z.e.lang !== lang ? ' · ' + escapeHtml(String(z.e.lang).toUpperCase()) : ''; }
// Výklad = malé kameny v jeho tvaru (.vt, týž tvar jako nad čtením); jedna runa = kámen; nepoznaný starý formát = ✦.
function _jKresba(z) {
  if (!z.runy.length || typeof runeSvg !== 'function') return '<span class="j-pic">✦</span>';
  if (!z.vyklad) return '<span class="j-pic">' + runeSvg(z.runy[0], { frame: true }) + '</span>';
  return '<span class="j-pic"><span class="vt vt-' + escapeHtml(z.vyklad.toLowerCase()) + '">' + z.runy.map(function (r, i) { return '<span class="vt-p vt-p' + (i + 1) + '">' + runeSvg(r, { frame: true }) + '</span>'; }).join('') + '</span></span>';
}
// Věta, podle které záznam poznáš: poznámka člověka → myšlenka ✦ → první věta čtení.
function _jVeta(z) {
  if (z.e.note) return { t: (lang === 'is' ? '„' : '“') + z.e.note + (lang === 'is' ? '“' : '”'), moje: true };
  if (z.myslenka) return { t: z.myslenka };
  var s = z.text.trim(), m = /^[\s\S]*?[.!?…]["”“'’]?(?=\s|$)/.exec(s);
  return { t: m ? m[0] : s };
}
function _jKresliSeznam(list, prazdno) {
  var h = '', mesic = null;
  if (_jChyba) h = '<div class="journal-empty">' + t('journal_load_err') + '</div>';
  else if (prazdno) h = '<div class="j-none">' + (typeof runeSvg === 'function' ? runeSvg(_jRuna('Blank'), { frame: true, cls: 'cd-stone' }) : '') + '<p>' + t('journal_empty') + '</p>'
    + '<button type="button" class="btn-full" onclick="navJdi(\'reading\')">' + escapeHtml(t('atab_reading')) + '</button></div>';
  else {
    if (_jDenSmi() && _jDenChyba() && _jStav.co !== 'readings') h += '<p class="note">' + escapeHtml(t('err_generic')) + '</p>';
    _jVidet.forEach(function (z) {
      var m = datumUI(z.datum, lang, 'mesic'), v = _jVeta(z);
      if (m && m !== mesic) h += '<div class="j-month">' + escapeHtml(m) + '</div>';
      mesic = m || mesic;
      h += '<button type="button" class="j-row" data-k="' + escapeHtml(z.k) + '" onclick="otevriZaznam(this.getAttribute(\'data-k\'))">' + _jKresba(z)
        + '<span class="j-txt"><span class="j-head"><span class="jcard-name">' + escapeHtml(_jJmeno(z)) + '</span><span class="jcard-date">' + (z.den ? _jIkona('runeday') : '')
        + escapeHtml(datumUI(z.datum, lang, 'den')) + _jJazyk(z) + '</span></span><span class="j-line' + (v.moje ? ' j-mine' : '') + '">' + escapeHtml(v.t) + '</span></span></button>';
    });
    if (!_jVidet.length && !(_jDenChyba() && _jStav.co === 'day')) h += '<p class="j-empty">' + escapeHtml(t(_jStav.co === 'day' && !_jStav.runa ? 'rod_j_empty' : 'jf_none')) + '</p>';
  }
  _jPis('journal-list', h);
}
function _jDenChyba() { return typeof _rodJ !== 'undefined' && !!_rodJ.chyba; }

// ─── ZÁVOJ RUNE SEEKERA ──────────────────────────────────
// 2026-10-22 (DECISIONS 2026-10-22 (3) bod 5): věta, že vyšší účet má celý deník, VŽDY; s počtem, když je čtení víc, než deník ukáže.
// 2026-11-01: věta o vyšším účtu je závoj s tlačítkem do okna cesty. 2026-12-26: má-li starší čtení, tuší se pod závojem jako stíny.
function _jKresliZavoj(prazdno) {
  const teaser = document.getElementById('journal-standard-teaser'), txt = document.getElementById('journal-teaser-txt');
  if (!teaser || !txt) return;
  const ukaz = !_jCely() && _jStav.co !== 'day' && !_jChyba;
  teaser.style.display = ukaz ? 'block' : 'none';
  if (!ukaz) return;
  txt.innerHTML = _jSchovane() ? tp('journal_teaser_count', { count: _jCelkem }) : t('journal_teaser');
  if (teaser.classList) teaser.classList.toggle('j-veil', _jSchovane() && !prazdno);
  _jPis('journal-ghost', _jSchovane() && typeof runeSvg === 'function' ? new Array(4).join('<div class="j-row"><span class="j-pic">' + runeSvg(_jRuna('Blank'), { frame: true }) + '</span><span class="j-txt"></span></div>') : ' ');
  _denikZavoj(false);
}
// Závoj deníku: „celý deník otevírá {tier}“ + WALK ON AS {TIER} → (okno cesty). svit = klepnutí na ztlumený kámen (rozzáří a dojede k němu).
function _denikZavoj(svit) {
  var txt = document.getElementById('journal-teaser-txt');
  if (!txt || typeof zavoj !== 'function') return;
  zavoj('zavoj-denik', txt, tp('journal_zavoj', { tier: tierLabel('standard', lang, 'dat') }), zavojKrok('standard'), function () { openJourney(); }, svit);
}

// ─── OTEVŘENÝ ZÁZNAM ─────────────────────────────────────
// Na telefonu celá obrazovka jako čtení samo (seznam se schová, ‹ BACK v řádku se šipkou vrátí na totéž místo, runar-pohyb.js), od 1000 px vpravo vedle seznamu. Vpravo je vždy
// něco: dokud si člověk nevybere, nejnovější záznam (na telefonu zůstane schovaný, rozhoduje .j-one).
function _jOtevreny() { return _jVidet.find(function (z) { return z.k === _jStav.ote; }) || _jVidet[0] || null; }
function _jKresliOtevreny(prazdno) {
  var z = _jChyba ? null : _jOtevreny(), obal = document.getElementById('journal-two');
  if (obal && obal.classList) { obal.classList.toggle('j-one', !!_jStav.ote); obal.classList.toggle('j-alone', prazdno || _jChyba); }
  var h = z ? _jZaznamHtml(z) : ' ';
  var kam = document.getElementById('journal-open');
  if (kam && (_jHtml['journal-open'] !== h || !kam.innerHTML)) {
    _jHlasStop();
    _jPis('journal-open', h);
  }
  if (z) _jPoznamky(z);
  if (typeof document.querySelectorAll === 'function') document.querySelectorAll('#journal-list .j-row').forEach(function (r) {
    var on = !!z && r.getAttribute('data-k') === z.k;
    r.classList.toggle('active', on); if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
  });
}
function _jOdstavce(txt) {
  return String(txt || '').split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) { return '<p class="jcard-text">' + escapeHtml(p) + '</p>'; }).join('');
}
// Hlavička otevřeného záznamu: jedna runa jako ve čtení, výklad jako řada kamenů se jmény. Význam ukáže ťuknutí na kámen (runar-rune-popup.js).
function _jHlava(z, jm) {
  if (!z.vyklad) return z.runy[0] ? '<div class="runa-tema runa-tema-m">' + runaTemaHtml(z.runy[0]) + '</div>' : '<div class="j-name">' + jm + '</div>';
  return '<div class="j-name">' + jm + '</div>' + (z.runy.length ? vyzHtml('<span class="j-runes">' + z.runy.map(function (r, i) {
    return '<span class="jcard-srune">' + runaKamenHtml(r, { seg: i, misto: typeof _vtMisto === 'function' ? _vtMisto(i, z.vyklad.toLowerCase()) : '' }) + escapeHtml(rnSplit(r).name) + '</span>';
  }).join('') + '</span>', true) : '<div class="j-runes">' + escapeHtml(z.e.short_text || '') + '</div>');
}
// Co člověk zadal, v jazyce appky (týž převod jako řádek nad čtením, _castIdx).
function _jVolby(e, vyklad) {
  var u = { area: vyklad ? e.aol : e.area, seeking: e.seeking, intention: e.intention };
  if (typeof _castIdx === 'function' && typeof _castLineHtml === 'function') return _castLineHtml(_castIdx(u)).replace(/<[^>]+>/g, '');
  return [u.area, u.seeking, u.intention].filter(Boolean).map(escapeHtml).join(' · ');
}
function _jZaznamHtml(z) {
  var e = z.e, volby = z.den ? '' : _jVolby(e, !!z.vyklad), jm = escapeHtml(_jJmeno(z));
  var h = '<div class="j-top"><span class="jcard-date">'
    + (z.den ? escapeHtml(t('rod_btn')) + ' · ' : '') + escapeHtml(datumUI(z.datum, lang)) + (volby ? ' · ' + volby : '') + _jJazyk(z) + '</span></div><div class="layer1">';
  h += _jHlava(z, jm);
  if (e.question) h += '<div class="ask-question">❝ ' + escapeHtml(e.question) + ' ❞</div>';
  if (!z.den) h += _jHlas(e);   // pod runou a nad textem jako ve čtení (owner 2026-12-31, T-56)
  h += _jOdstavce(z.text);
  if (!z.vyklad && e.deep_text) h += '<div class="flbl">' + escapeHtml(t('layer2_lbl')) + '</div>' + _jOdstavce(e.deep_text);
  if (z.myslenka) h += '<div class="jcard-thought">' + myslenkaSvg() + escapeHtml(z.myslenka) + '</div>';   // pírko Huginna (2026-10-30)
  h += '</div>' + (z.den ? '' : _jDetail(e)) + _jPoznamkyHtml(z);
  var i = _jVidet.indexOf(z), soused = function (s, smer) {
    return s ? '<button type="button" data-k="' + escapeHtml(s.k) + '" onclick="otevriZaznam(this.getAttribute(\'data-k\'))">' + (smer < 0 ? '‹ ' : '') + (s.runy[0] && typeof runeSvg === 'function' ? runeSvg(s.runy[0], { frame: true }) : '')
      + escapeHtml(datumUI(s.datum, lang, 'den')) + (smer > 0 ? ' ›' : '') + '</button>' : '<span></span>';
  };
  return h + '<div class="j-next">' + soused(_jVidet[i + 1], -1) + soused(_jVidet[i - 1], 1) + '</div>';   // vlevo starší, vpravo novější
}
// Výměny Asku, životní runa a pro adminy model, cena a čas čtení i každé výměny (2026-09-29, KUKY „ať přesně vidíme každé čtení“).
function _jDetail(e) {
  const adm = !!(currentUser && isAdmin(currentUser.email));
  const meta = function (us) { const l = costLabel(us); return `<div class="jcard-life-rune">Model: ${escapeHtml(_jModel(us.model))}${l ? ' · ' + escapeHtml(l) : ''}</div>`; };
  const asks = Array.isArray(e.follow_up) ? e.follow_up.filter(function (f) { return f && f.a; }) : [];
  let h = asks.length ? '<div class="flbl">' + escapeHtml(t('j_asked')) + '</div>' + asks.map(function (f) {
    return (f.q ? '<div class="ask-question">' + escapeHtml(f.q) + '</div>' : '') + _jOdstavce(f.a) + (adm && f.usage && f.usage.model ? meta(f.usage) : '');
  }).join('') : '';
  if (e.life_rune) { const r = _jRuna(e.life_rune); h += `<div class="jcard-life-rune">${t('life_rune_short')}: ${escapeHtml(r ? rnSplit(r).name : e.life_rune)}</div>`; }
  if (adm && e.usage && e.usage.model) h += meta(e.usage);
  return h;
}
// „claude-opus-4-8“ → „Opus 4.8“, „gpt-6-sol“ → „GPT-6 sol“ (jen popisek pro admina).
function _jModel(m) {
  m = String(m);
  if (m.indexOf('claude-') === 0) { const p = m.slice(7).split('-'); return p[0].charAt(0).toUpperCase() + p[0].slice(1) + ' ' + p.slice(1).join('.'); }
  if (m.indexOf('gpt-') === 0) return 'GPT-' + m.slice(4).replace('-', ' ');
  return m;
}
// Poznámky (runa dne od 2026-11-17, čtení od 2026-12-28, owner „10. chtel jsem ke cteni.“): co zůstalo, a ohlédnutí jen u dnů před dneškem.
// Dokud databáze sloupce u čtení nemá, záznam pole „note“ nenese a nic se neukáže.
function _jPoznamkyHtml(z) {
  if (!('note' in z.e)) return '';
  var k = escapeHtml(z.k), pole = function (id, co, ph) {
    return '<textarea class="txt" rows="1" maxlength="2000" id="' + id + k + '" data-k="' + k + '"' + (ph ? ' placeholder="' + escapeHtml(ph) + '"' : '') + ' oninput="_jVyska(this);denikPis(this.getAttribute(\'data-k\'), \'' + co + '\', this.value)"></textarea>';
  };
  return '<label class="flbl" for="jn-' + k + '">' + escapeHtml(t('rod_j_note_lbl')) + '</label>' + pole('jn-', 'note', t('rod_j_note_ph'))
    + ((z.den || String(z.e.drawn_at).slice(0, 10)) < _rodDnes() ? '<label class="flbl" for="jl-' + k + '">' + escapeHtml(t('rod_j_later_lbl')) + '</label>' + pole('jl-', 'note_later', '') : '')
    + '<button type="button" class="btn-voice" data-k="' + k + '" onclick="denikUloz(this.getAttribute(\'data-k\'))">' + escapeHtml(t('save_btn')) + '</button>';
}
// Do polí patří rozepsaný text, jinak uložený. Do pole, ve kterém člověk právě píše, se nesahá; stojí-li v něm jen kurzor, novější text se ukáže
// (2026-12-31: jinak by navázal na starý a uložením nový přepsal).
function _jPoznamky(z) {
  [['jn-', 'note'], ['jl-', 'note_later']].forEach(function (p) {
    var el = document.getElementById(p[0] + z.k), roz = (_jRozepsane[z.k] || {})[p[1]]; if (!el || (el === document.activeElement && roz !== undefined)) return;
    var v = roz !== undefined ? roz : (z.e[p[1]] || '');
    if (el.value !== v) el.value = v;
    _jVyska(el);
  });
}
// Rozepsaný text žije v _jRozepsane, dokud se neuloží — nikdy tiše neztratit (zpět do seznamu, jiný záznam, překreslení).
// Kopie v sessionStorage přežije nové načtení stránky (obnovení, nová verze appky; 2026-12-30): jen v téhle kartě, jen pro týž účet, smaže ji odhlášení.
// S prvním písmenem se zapamatuje i text, na který člověk navazuje (z_note, z_note_later): podle něj uložení pozná, že poznámku mezitím změnilo
// jiné zařízení (2026-12-31).
function denikPis(k, co, text) {
  var roz = _jRozepsane[k] = _jRozepsane[k] || {}, z = roz['z_' + co] === undefined && _jZaznamy().find(function (x) { return x.k === k; });
  if (z) roz['z_' + co] = z.e[co] || '';
  roz[co] = text; _jRozUloz();
}
function _jRozUloz() { try { sessionStorage.setItem('runar_rozepsane', JSON.stringify({ u: _jUcet, r: _jRozepsane })); } catch (e) {} }
function _jRozNacti(uid) { try { var x = JSON.parse(sessionStorage.getItem('runar_rozepsane') || 'null'); if (x && x.u === uid && x.r) _jRozepsane = x.r; } catch (e) {} }
// Klient smí v obou tabulkách psát JEN note a note_later a jen do svých řádků (sql/2026-11-17_rune_day_poznamky.sql,
// sql/2026-12-28_poznamka_ke_cteni.sql; stranu appky hlídá verify_write_surface). Databáze zápis do cizího nebo smazaného řádku nehlásí jako
// chybu, jen nezmění nic: proto se ptáme na zapsaný řádek.
async function denikUloz(k) {
  if (!currentUser) return;
  var z = _jZaznamy().find(function (x) { return x.k === k; }), n = document.getElementById('jn-' + k), l = document.getElementById('jl-' + k);
  if (!z || !n) return;
  var psano = { note: n.value, note_later: l ? l.value : '' }, uid = currentUser.id;
  // Jen pole, která člověk změnil (2026-12-30; nezměněné je undefined a do zápisu se nedostane): obě naráz by prázdným polem přepsala poznámku mezitím napsanou na jiném zařízení.
  var novy = { note: psano.note.trim().slice(0, 2000) || null }, zmena = {};
  if (l) novy.note_later = psano.note_later.trim().slice(0, 2000) || null;
  var roz = _jRozepsane[k] || {}, puvod = function (c) { return (roz['z_' + c] === undefined ? z.e[c] : roz['z_' + c]) || null; }, spojeno = {};
  Object.keys(novy).forEach(function (c) { if (novy[c] !== puvod(c)) zmena[c] = novy[c]; });
  if (Object.keys(zmena).length) {
    var tl = document.querySelector('#journal-open .btn-voice[data-k]'); if (tl) tl.disabled = true;
    let zapis;
    try {
      // Deník otevřený od rána neví, co člověk mezitím napsal v telefonu (2026-12-31): do té doby to uložení tiše přepsalo. Změnil-li se text
      // v databázi, zůstanou oba pod sebou; smazání starého textu nový nesmaže.
      const ted = await (z.den ? sb.from('rune_day').select('den, note, note_later').eq('user_id', uid).eq('den', z.den)
        : sb.from('readings').select('id, note, note_later').eq('user_id', uid).eq('id', z.e.id));
      const radek = (ted.data || []).find(function (r) { return z.den ? String(r.den) === z.den : r.id === z.e.id; });
      if (ted.error || !radek) throw ted.error || new Error('no row');
      Object.keys(zmena).forEach(function (c) {
        var jinde = radek[c] || null, muj = zmena[c];
        if (!jinde || jinde === puvod(c) || jinde === muj) return;
        zmena[c] = spojeno[c] = !muj || jinde.indexOf(muj) >= 0 ? jinde : muj.indexOf(jinde) >= 0 ? muj : jinde + '\n\n' + muj;
        if (zmena[c].length > 2000) throw new Error('note too long after merge');
      });
      if (z.den) zapis = await sb.from('rune_day').update({ note: zmena.note, note_later: zmena.note_later }).eq('user_id', uid).eq('den', z.den).select('den')
      else zapis = await sb.from('readings').update({ note: zmena.note, note_later: zmena.note_later }).eq('user_id', uid).eq('id', z.e.id).select('id');
    } catch (e) { zapis = { data: null, error: e }; }
    finally { if (tl) tl.disabled = false; }
    const { data, error } = zapis;
    if (error || !data || !data.length) {   // text zůstává v poli
      console.error('journal note save failed:', error ? error.message : 'no row');
      showToast(t('err_generic'));
      return;
    }
  }
  if (_jUcet !== uid) return;   // mezitím odhlášení nebo jiný účet
  // Deník se mezitím mohl načíst znovu (pomalá síť, návrat do appky): z je pak starý záznam a poznámka by z obrazovky zmizela, i když v databázi
  // je (2027-01-02). Zapíše se do záznamu, který platí teď, a načtení puštěné před uložením se nahradí novým.
  z = _jZaznamy().find(function (x) { return x.k === k; }) || z;
  Object.assign(z.e, zmena);
  // Uložené už rozepsané není; co člověk mezitím připsal, zůstane a navazuje na to, co právě poslal.
  ['note', 'note_later'].forEach(function (c) {
    if (roz[c] !== undefined && roz[c] !== psano[c]) { if (!spojeno[c]) roz['z_' + c] = z.e[c] || ''; return; }
    delete roz[c]; delete roz['z_' + c];
  });
  _jRozUloz();
  renderJournal();
  if (_jBezi) loadJournal();
  showToast(t('st_saved'));
}
// Pole poznámky má jeden řádek a roste s textem (owner 2026-12-28; do té doby dva řádky od začátku). Skryté pole výšku nemá, změří se při ukázání.
function _jVyska(el) {
  el.style.height = 'auto';
  if (el.scrollHeight) el.style.height = el.scrollHeight + 'px';
}
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('resize', function () { document.querySelectorAll('#journal-open textarea').forEach(_jVyska); });

function _jSiroky() { return typeof _navSiroky === 'function' && _navSiroky(); }
function _jRadek(k) { return [].slice.call(document.querySelectorAll('#journal-list .j-row')).find(function (r) { return r.getAttribute('data-k') === k; }); }
function otevriZaznam(k) {
  if (!_jStav.ote && !_jSiroky()) { var odkud = _jRadek(k); _jStav.y = window.scrollY; _jStav.radek = odkud ? { k: k, top: odkud.getBoundingClientRect().top } : null; }
  _jStav.ote = k; renderJournal();
  window.scrollTo(0, 0);
  if (_jSiroky()) {   // předchozí / další: vybraný řádek zůstane v seznamu vidět
    var r = _jRadek(k), box = document.getElementById('journal-left');
    if (r && box) { var a = r.getBoundingClientRect(), b = box.getBoundingClientRect(); if (a.top < b.top) box.scrollTop -= b.top - a.top; else if (a.bottom > b.bottom) box.scrollTop += a.bottom - b.bottom; }
  } else { hloubkaSrovnej(); document.getElementById('nav-back').focus({ preventScroll: true }); }
}
function zavriZaznam() {
  var k = _jStav.ote; if (!k) return;
  _jStav.ote = ''; _jHlasStop(); renderJournal();
  if (_jSiroky()) return;
  window.scrollTo(0, _jStav.y);
  // Seznam se po uložené poznámce nebo změně jazyka kreslí znovu a výšky řádků nad otevřeným se pohnou: srovná se podle řádku, ne podle čísla.
  // Podruhé po nakreslení: řádky mimo obrazovku mají do té chvíle jen odhad výšky (runar-reader.css).
  var o = _jStav.radek, puv = o && _jRadek(o.k), srovnej = function () { if (puv && !_jStav.ote) window.scrollBy(0, puv.getBoundingClientRect().top - o.top); };
  srovnej(); requestAnimationFrame(function () { srovnej(); requestAnimationFrame(srovnej); });
  var r = _jRadek(k); if (r) r.focus({ preventScroll: true });
}

// ─── HLAS ────────────────────────────────────────────────
// Hlas čtení v deníku (2026-10-11, owner: „vytvoří se čtení, uloží do databáze a může přehrát znova v deníku ne?“; DECISIONS (61)).
// Rúnar čtení přečte jednou a server hlas uloží — další přehrání (tady i ve čtení) je zdarma. Zakládací Norny hlas nemají (textový
// rituál, runar-reading.js; server je odmítne taky). Stavy a hláška chyby jako u čtení (_voiceErrMsg, runar-reading.js).
function _jHlas(e) {
  if (!e || !e.id || (typeof _foundingReadingId !== 'undefined' && e.id === _foundingReadingId)) return '';
  return svickaMisto('jv');
}
// Odchod ze záznamu: hlas skončí a nota je zase připravená. _jHlasKolik pozná hlas, který dorazí až po odchodu (nezačne hrát nad jiným záznamem).
var _jHlasKolik = 0;
function _jHlasStop() { _jHlasKolik++; if (typeof svickaStop === 'function') svickaStop('jv'); }
async function playReadingVoice() {
  const z = _jOtevreny(), e = z && !z.den ? z.e : null;
  if (!e || !currentUser) return;
  svickaStop('jv'); svickaTvor('jv');
  const kolik = _jHlasKolik, porad = function () { return _jHlasKolik === kolik; };   // člověk mezitím záznam nezavřel ani neotevřel jiný
  var hlasPrisel = false;
  try {
    const { data: { session } } = await sb.auth.getSession();
    const h = { 'Content-Type': 'application/json' };
    if (session && session.access_token) h['Authorization'] = 'Bearer ' + session.access_token;
    // `text` jen pro starou verzi serveru (do nasazení); nová si text vezme z deníku podle reading_id.
    const res = await fetch(EL_PROXY, { method: 'POST', signal: casovyStrop(150000), headers: h, body: JSON.stringify({ reading_id: e.id, lang: e.lang, text: z.text }) });
    let data = {};
    try { data = await res.json(); } catch (_e) {}
    if (!res.ok || !data.audio_url) {
      console.error('journal voice failed:', res.status, (data && data.error) || '');
      if (porad()) { if (data && data.error === 'voice_used') { svickaZaznelo('jv'); return; } svickaStop('jv'); }
      if (typeof showToast === 'function') showToast(_voiceErrMsg(data, res.status));
      return;
    }
    hlasPrisel = true;
    const blob = await hlasBlob(data.audio_url);
    if (porad()) {   // jinak nic: hlas je uložený a příště se pustí hned
      document.getElementById('jv-a').src = URL.createObjectURL(blob);
      svickaNazev('jv', _jJmeno(z), z.runy.length ? z.runy : null);   // název a runy na zamčené obrazovce
      svickaHotovo('jv');
    }
    if (!data.stored && typeof syncFreeBalance === 'function') syncFreeBalance(currentUser.id);   // menu testera: počet hlasů
  } catch (err) {
    console.error('journal voice error:', err && err.message);
    if (hlasPrisel) hlasNehraje(err);
    if (porad()) svickaStop('jv');
    if (typeof showToast === 'function') showToast(_voiceErrMsg(null, 0));   // 2026-12-27: do té doby se tlačítko jen vrátilo a člověk nevěděl proč
  }
}

// ─── ZMĚNY ZVENČÍ ────────────────────────────────────────
// Přepnutí jazyka na záložce Deník (setLang v runar-app.js): texty deníku kreslí jen renderJournal (§14 — do updateUIText nepatří). Znovu nic
// nenačítá; výběr i otevřený záznam zůstanou. Hlídá smoke ㊽ (D).
function prekresliDenik() { if (currentUser) renderJournal(); }
// Účet nebo přístup k runě dne dorazil až po deníku (_rodPaint, runar-runa-dne.js): na otevřeném deníku se načte znovu, jinak až při otevření.
var _jUcetKlic = '';
function denikUcet() {
  var k = currentUser ? userTier + '|' + _jDenSmi() : '';
  if (k === _jUcetKlic) return;
  _jUcetKlic = k;
  if (k && typeof activeAppTab !== 'undefined' && activeAppTab === 'journal') loadJournal();
}
