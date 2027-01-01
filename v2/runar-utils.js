// ═══════════════════════════════════════════════════════
// RÚNAR · UTILS
// Shared utility functions used by both runar-reader and runar-shrine.
// Load order: after runar-character.js, before runar-svgs.js.
//
// Contents:
//   READING_ANGLES / READING_ANGLES_IS / _randomAngle(lang)
//   NAME_PLACEMENTS / NAME_PLACEMENTS_IS / _namePlacement(name, lang)
//   ENDING_HEAVY / ENDING_OPEN (+_IS) / _endingShape(drawn, lang)
//   rk(), rn(), rworld()  — rune data helpers (jazyk z 2. parametru, bez něj globální lang — 2026-10-12); relements() pryč 2026-10-10 (element do čtení nejde)
//   setText(), setPH(), setSt()        — DOM helpers
//   showToast()                        — toast notification
//   stream(id, text)                   — slova naskakují zlatá a přejdou do barvy textu
// ═══════════════════════════════════════════════════════

// 2026-10-20 (jednotný vzhled, rozbalovač): prvek s role="button" a tabindex (hlavička karty deníku, počet čtení, založení stromu,
// řádek s kódem v okně Walk with Rúnar) se ovládá i klávesou jako <button> — Enter nebo mezerník = klepnutí.
// Jen v prohlížeči: runar-utils.js načítá i smoke ⑥ v Node bez DOM (2026-10-20 tam spadl a zablokoval push).
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('keydown', function (e) {
  var el = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && el && el.getAttribute && el.getAttribute('role') === 'button' && el.tagName !== 'BUTTON') {
    e.preventDefault(); el.click();
  }
});

// Vybraná volba: barvou (.active) i pro čtečku (aria-pressed). 2027-01-01: do té doby čtečka u jazyka, rodu, druhu čtení a výkladu neřekla, co je vybrané.
function _vyber(el, on) { el.classList.toggle('active', !!on); el.setAttribute('aria-pressed', String(!!on)); }

// Den podle serveru (UTC = islandský den), i když má telefon špatně hodiny (2027-01-01). O kolik se mýlí, pozná runar-app.js při přihlášení.
var _posunHodin = 0;   // ms: server − telefon; 0 = hodiny sedí (rozdíl do pěti minut se nepočítá)
function denServeru() { return new Date(Date.now() + _posunHodin).toISOString().slice(0, 10); }

// Index štítku v jazykovém balíčku {en: [...], is: [...]} — štítek může přijít v kterémkoli jazyce (DB má IS čtení s EN štítkem).
// 2026-11-23: jediné místo (dřív 4 kopie: _seekIdx, _intentIdx, _areaIdx, _labelIndex v runar-tree.js). Chybí-li balíček → -1.
function _labelIndex(label, pack) {
  if (!label || !pack) return -1;
  var i = (pack.en || []).indexOf(label);
  if (i < 0) i = (pack.is || []).indexOf(label);
  return i;
}
// Přístupový token přihlášeného pro volání edge funkcí (shrine moduly; 2026-11-23 — dřív 4 kopie). Bez přihlášení null.
async function sessionToken() {
  var s = await sb.auth.getSession();
  return (s.data.session && s.data.session.access_token) || null;
}
// Stavový řádek s chybou (shrine): prázdná zpráva = smazat (2026-11-23 — dřív 2 kopie).
function setStatusErr(id, msg) {
  var st = document.getElementById(id);
  if (st) { st.textContent = msg || ''; st.className = 'status' + (msg ? ' err' : ''); }
}
function isAdmin(email) {
  return !!(email && ADMIN_EMAILS.includes(email.toLowerCase()));
}

// ── Rune glyph rendering — ONE source (RUNE_SVGS hand-drawn SVG), role-based framing (§3/§18).
// frame:true (default) = STONE (rune + carved stone frame) — runes AS OBJECTS: grids, detail.
// frame:false          = BARE LINE (rune only, no frame) — rune BESIDE TEXT: strip, inline.
// Split is by fill: the frame path is the only one filled #1e2535; rune strokes are #D6A85C.
// Blank has no rune strokes: framed = empty stone; frameless = bare gold outline (framed void).
// Returns <svg> markup (or a font-glyph span fallback if the rune has no SVG entry).
// RUNE_BARE_KEEP: which gold path indices are the actual rune (vs stone-carving flourishes).
// Default = [0] (main stroke, always first). Jera = two hooks. See RUNAR_DECISIONS 2026-07-14.
var RUNE_BARE_KEEP = { Jera: [0, 1] };
function runeSvg(rune, opts) {
  opts = opts || {};
  var frame = opts.frame !== false;
  var cls   = opts.cls || '';
  var key   = (rune && rune.svg) || opts.key || '';
  var sd    = (typeof RUNE_SVGS !== 'undefined') ? RUNE_SVGS[key] : null;
  if (!sd) {
    var g = (rune && rune.g) || opts.glyph || '';
    return '<span class="rune-svg-fb ' + cls + '">' + g + '</span>';
  }
  var paths = sd.paths;
  if (!frame) {
    // Bare line: keep only the main rune stroke(s); drop the stone frame AND its small #D6A85C
    // flourishes that would otherwise float as stray marks without the carved stone.
    var all = sd.paths.match(new RegExp('<path[^>]*>', 'g')) || [];
    var gold = all.filter(function(p) { return p.indexOf('#1e2535') < 0; });
    if (gold.length) {
      var keep = RUNE_BARE_KEEP[key] || [0];
      paths = keep.map(function(i) { return gold[i]; }).filter(Boolean).join('');
    } else {
      // Blank (frame-only): render the frame as a bare gold outline (framed void)
      paths = sd.paths.replace(new RegExp('fill="#1e2535"', 'g'), 'fill="none"');
    }
  }
  return '<svg aria-hidden="true" class="rune-svg ' + cls + '" viewBox="' + sd.vb + '" fill="none" xmlns="http://www.w3.org/2000/svg">' + paths + '</svg>';
}

// ─── SVĚTLO PO OBRYSU KAMENE (2027-01-01, DECISIONS 2027-01-01 (7)) ───
// Obíhá tažený kámen, dokud se čeká na text, a jednou oběhne kámen vybraný v mřížce. Rám kamene je v kresbě prstenec z více čar: bere se
// jen vnější, ta s největším rozsahem. Kresba rámu zná jen m, c, l, h, v (hlídá scripts/verify_cekani.js).
var _obrysy = {};
function obrysKamene(key) {
  if (_obrysy[key] !== undefined) return _obrysy[key];
  var sd = typeof RUNE_SVGS !== 'undefined' && RUNE_SVGS[key], d = sd && (/ d="([^"]*)"/.exec(sd.paths) || [])[1], x = 0, y = 0, nej = -1, out = '';
  ((d && d.match(/[mM][^mM]*/g)) || []).forEach(function (cast, i) {
    var z = cast.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g), abs = z[0] === 'M' || !i, pr = 'l', c = [];
    x = (abs ? 0 : x) + +z[1]; y = (abs ? 0 : y) + +z[2];
    var x0 = x, y0 = y, ax = x, bx = x, ay = y, by = y;
    z.slice(3).forEach(function (k) {
      if (/^[a-z]$/i.test(k)) { pr = k; return; }   // „10e-4“ je číslo, ne příkaz
      c.push(+k);
      if (c.length < ({ c: 6, h: 1, v: 1 }[pr] || 2)) return;
      if (pr !== 'v') x += c[pr === 'h' ? 0 : c.length - 2];
      if (pr !== 'h') y += c[c.length - 1];
      c = []; ax = Math.min(ax, x); bx = Math.max(bx, x); ay = Math.min(ay, y); by = Math.max(by, y);
    });
    if ((bx - ax) * (by - ay) <= nej) return;
    nej = (bx - ax) * (by - ay);
    var zbytek = cast.replace(/^[mM]\s*[-\d.e]+[\s,]+[-\d.e]+\s*/, '');
    out = 'M' + x0.toFixed(3) + ',' + y0.toFixed(3) + ' ' + (/^[clhv]/.test(zbytek) ? '' : 'l ') + zbytek + ' z';
  });
  return (_obrysy[key] = out);
}
// cls: nic = obíhá dokola (čekání) · 'obeh-step' = jednou, pak jde světlo na další kámen výkladu · 'obeh-once' = jednou po vybraném kameni v mřížce
function obehHtml(r, cls) {
  var d = r && obrysKamene(r.svg);
  return d ? '<svg class="obeh' + (cls ? ' ' + cls : '') + '" aria-hidden="true" viewBox="' + RUNE_SVGS[r.svg].vb + '" xmlns="http://www.w3.org/2000/svg"><path pathLength="100" d="' + d + '"/></svg>' : '';
}

// Pírko Huginna před myšlenkou na konci čtení (owner 2026-10-30 „12. huginn je moc dobrý nápad. udělej pírko“; náhled
// docs/nahledy/2026-10-29-symbol-myslenky.html, varianta 1). Huginn = Myšlenka v našem kánonu (RUNAR_DESIGN.md, „Huginn a Muninn“).
// Do té doby ✦ z písma. Model dál píše ✦ jako značku v textu (prompt beze změny) — kresbu dává jen appka: čtení i deník odsud.
// Pírko se při objevení jednou snese a usadí (.myslenka-pero v runar-reader.css).
function myslenkaSvg() {
  return '<svg class="myslenka-pero" viewBox="0 0 24 24" aria-hidden="true"><g><path d="M4.5 20.5 L18.5 4.5"/>'
    + '<path d="M18.5 4.5 C20.2 9.5 16.5 15.2 9.6 17.3"/><path d="M18.5 4.5 C13.6 5.4 9.3 9.5 7.6 15.6"/>'
    + '<path d="M15.2 11.6 L17.6 12.4 M12.6 14.4 L14.6 15.6 M12.4 8.7 L11.6 6.9"/></g></svg>';
}

// ─── DURABLE JOURNAL QUEUE — a reading survives a DB outage ───────────────────────
// If the server-side save does not confirm (no reading_id / ask_saved — e.g. the DB was down),
// stash the reading/ask (text + meta are both known here) in localStorage and re-send it,
// idempotent on a client-generated id, once things recover. See claude-proxy mode:'resave'.
// Loss window: the user clears storage / never returns before recovery.
// Časový strop požadavku na server (2026-12-29): spojení, které nikdy neskončí, by nechalo tlačítko navždy „pracovat“. Starý prohlížeč bez stropu.
function casovyStrop(ms) { return (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) ? AbortSignal.timeout(ms) : undefined; }
function _uuid() {
  try { if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}
// Jen seznam platných položek (2026-12-31): jediná poškozená by zastavila odeslání všech ostatních i uložení dalšího čtení. Čte ho i fronta hlášení.
function _pendGet(key) {
  try { var a = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x === 'object'; }) : []; } catch (e) { return []; }
}
function _pendSet(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr.slice(-50))); } catch (e) {} }
// 2026-10-12 (CODE-tune): položka nese účet, který ji vytvořil (`uid`), a _flushPending ji pošle jen pod týmž účtem. Do té doby
// šlo všechno pod právě přihlášeným — resave v claude-proxy ukládá podle JWT, takže na sdíleném zařízení by se neuložené čtení
// jednoho člověka (se jménem a otázkou) zapsalo do deníku toho, kdo se přihlásí po něm. Cizí položky zůstanou ve frontě pro svůj
// účet. Hlídá smoke ㊿ (verify_fronta_ucet.js).
function _pendAdd(key, item) {
  if (item && !item.uid && typeof currentUser !== 'undefined' && currentUser) item.uid = currentUser.id;
  var a = _pendGet(key); if (!a.some(function (x) { return x.id === item.id; })) { a.push(item); _pendSet(key, a); }
}
function _pendRemove(key, id) { _pendSet(key, _pendGet(key).filter(function (x) { return x.id !== id; })); }

// Server položku odmítl kvůli podpisu (2026-12-29). Bez podpisu (z doby před 2026-12-26) ji nevezme nikdy; s podpisem ji zahodí až páté
// odmítnutí, protože jedno může být chyba serveru. Do té doby se posílala při každém startu navždy a na staré adrese bránila přesměrování.
var PEND_ODMITNUTI = 5;
function _pendOdmitnuto(key, id) {
  var a = _pendGet(key), x = a.find(function (y) { return y.id === id; });
  if (!x) return;
  x.odmitnuto = (x.odmitnuto || 0) + 1;
  if (!x.podpis || x.odmitnuto >= PEND_ODMITNUTI) _pendRemove(key, id); else _pendSet(key, a);
}

// Re-send anything the server never confirmed. Readings first (so an Ask can attach to its parent
// row), then Asks. Idempotent server-side; a still-failing item just stays queued for next time.
var _flushing = false;
async function _flushPending() {
  if (_flushing || typeof currentUser === 'undefined' || !currentUser || typeof callProxy !== 'function') return;
  _flushing = true;
  // jen položky tohoto účtu; bez `uid` = z doby před 2026-10-12 (jdou jako dřív pod tím, kdo je přihlášen)
  var _mine = function (x) { return x && (!x.uid || x.uid === currentUser.id); };
  try {
    var reads = _pendGet('pendingReadings').filter(_mine);
    for (var i = 0; i < reads.length; i++) {
      var r = reads[i];
      var meta = Object.assign({}, r.journal, { model_text: r.model_text, podpis: r.podpis });   // podpis serveru: resave bere jen text, který sám napsal (2026-12-26)
      var res = await callProxy('', '', 0, false, 0, meta, 'resave');
      if (res && !res.error && res.saved) _pendRemove('pendingReadings', r.id);
      else if (res && res.error === 'unsigned') _pendOdmitnuto('pendingReadings', r.id);
    }
    var asks = _pendGet('pendingAsks').filter(_mine);
    for (var j = 0; j < asks.length; j++) {
      var a = asks[j];
      var meta2 = { kind: 'ask', reading_id: a.reading_id, ask_entry_id: a.id, question: a.question, answer: a.answer, model_text: a.model_text, podpis: a.podpis };
      var res2 = await callProxy('', '', 0, false, 0, meta2, 'resave');
      if (res2 && !res2.error && res2.saved) _pendRemove('pendingAsks', a.id);
      else if (res2 && res2.error === 'unsigned') _pendOdmitnuto('pendingAsks', a.id);
    }
  } catch (e) { console.warn('_flushPending:', e && e.message); }
  _flushing = false;
}

// HTML-escape a value before interpolating it into innerHTML. Reading/journal fields carry
// user free text (question, area) + model text, so escaping prevents stored/self-XSS and
// also renders any literal < & " in a reading correctly. ONE helper for reader + shrine (§3/§18).
function escapeHtml(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Datum pro UI (deník, strom): den, zkrácený měsíc, rok — „21. maí 2026“ / „21 May 2026“. Prohlížeč bez islandských dat (Chrome na
// Windows, měřeno 2026-10-11: Intl.DateTimeFormat.supportedLocalesOf(['is-IS']) → []) by islandskému uživateli napsal anglické
// „May 21, 2026“ — dostane proto islandské číselné datum 21.5.2026. JEDEN pomocník pro deník i strom (§18): do 2026-10-11 měl tuhle
// zálohu jen strom (`_treeDatum`), deník ji neměl (našel CODE-tree, opravil CODE-tune). Jinde v appce se 'is-IS' nepíše — hlídá smoke ㊻.
// tvar 'mesic' = nadpis v deníku („December“, u jiného roku s rokem), 'den' = krátké datum v seznamu („26 Dec“ / „26. des.“, 2026-12-26); jména
// měsíců z LIFE_RUNE_MONTHS (runar-runes.js), takže nezávisí na datech prohlížeče.
function datumUI(iso, lng, tvar) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  if (tvar) {
    var is = lng === 'is', m = LIFE_RUNE_MONTHS[is ? 'is' : 'en'][d.getMonth()], rok = d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear();
    return tvar === 'mesic' ? m + rok : is ? d.getDate() + '. ' + (m.length > 4 ? m.slice(0, 3) + '.' : m) : d.getDate() + ' ' + m.slice(0, 3);
  }
  if (lng === 'is' && !(typeof Intl !== 'undefined' && Intl.DateTimeFormat.supportedLocalesOf && Intl.DateTimeFormat.supportedLocalesOf(['is-IS']).length))
    return d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear();
  return d.toLocaleDateString(lng === 'is' ? 'is-IS' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}


// Translation helper — reads from UI_TEXT[lang] (runar-translations.js)
function t(key) {
  return (UI_TEXT[lang] && UI_TEXT[lang][key]) || UI_TEXT.en[key] || key;
}

function spreadLabel(kind, lang) {
  // Spread cteni ukladaji rune_name = interni kind (KRIZ/NORNS/HORSESHOE/YGGDRASIL).
  // User-facing jmeno zije v spread_mode_* (per lang) -> ukaz ho v jazyce CTENI.
  // Fallback = syrovy kind. Jeden zdroj mapovani pro journal + admin viewer (par20).
  var k = 'spread_mode_' + String(kind || '').toLowerCase();
  var v = (typeof UI_TEXT !== 'undefined')
    ? ((UI_TEXT[lang] && UI_TEXT[lang][k]) || (UI_TEXT.en && UI_TEXT.en[k]))
    : null;
  return v || String(kind || '').toUpperCase();
}

// Legacy DB tier aliases -> canonical (§18: one place for the free/credits mapping)
// (2026-10-10 přesunuto sem — stálo nad spreadLabel, který se mezi ně později vklínil.)
function normalizeTier(tier) {
  return (tier === 'free' || tier === 'credits') ? 'rune_seeker' : tier;
}

// Corrections DB rows -> shared {from_word,to_word,lang,context} shape.
// §18/§3: ONE normalizer so reader + shrine can never drift on field names
// (DB columns are original_phrase / replacement_phrase / lang_scope). Drops empty rows.
function normalizeCorrections(rows) {
  return (rows || []).map(function(c) {
    return {
      from_word: c.original_phrase || c.from_word || '',
      to_word:   c.replacement_phrase || c.to_word || '',
      lang:      c.lang_scope || c.lang || 'both',
      context:   c.context || null,
    };
  }).filter(function(c) {
    var ok = c.from_word && c.to_word && c.from_word !== 'undefined' && c.to_word !== 'undefined';
    // §19 CONTRACT: don't silently drop — a dropped row means the DB->code field shape
    // may have drifted (the bug that ran dead for weeks); announce it loudly at runtime.
    if (!ok && typeof console !== 'undefined') {
      try { console.warn('[CONTRACT] normalizeCorrections dropped a row (empty/undefined mapping — DB field drift?):', c); } catch (e) {}
    }
    return ok;
  });
}

// Vocabulary helpers — read from VOCAB (runar-config.js)
// vn('unit', 9, 'en')  =>  '9 rune readings'
// vn('cast', 1, 'is')  =>  '1 sp\u00e1'
// IS: jednotné číslo i po 21, 31, 101… (číslovka končící na „einn/ein/eitt“), ne po 11 — korpus „og einn dagur“ 278×,
// „og einn dagar“ 0× (2026-10-10; do té doby jen n === 1, takže „21 spár“ místo „21 spá“).
function vn(key, n, lang) {
  var v = VOCAB && VOCAB[key];
  if (!v) return n + ' ' + key;
  if (lang === 'is') return n + '\u00a0' + ((n % 10 === 1 && n % 100 !== 11) ? v.is : v.is_pl);
  return n + '\u00a0' + (n === 1 ? v.en : v.en_pl);
}
// vl('card', 'en')  =>  'Rune Reading Card'
// vl('card', 'is')  =>  'R\u00fanakort'
// vl('card', 'is', 'dat')  =>  'Rúnakorti' — islandský pád do věty (VOCAB.<klíč>.is_<pád>), bez pádu 1. pád; angličtina pád nemá. Volající
// ho vybírá podle islandské šablony (vzor tierLabel). 2026-10-11: šablona „með {card}“ dostávala 1. pád „með Rúnakort“ (nález CODE-read).
function vl(key, lang, pad) {
  var v = VOCAB && VOCAB[key];
  if (!v) return key;
  return lang === 'is' ? ((pad && v['is_' + pad]) || v.is || v.en) : v.en;
}
// vlp('card', 'en')  =>  'Rune Reading Cards' (plural label, bez cisla)
function vlp(key, lang) {
  var v = VOCAB && VOCAB[key];
  if (!v) return key;
  return lang === 'is' ? (v.is_pl || v.is || v.en_pl) : (v.en_pl || v.en);
}

// Template helper — substitutes {placeholder} in a translation string
// tp('rs_banner_desc', { casts_month: vn('cast', 1, 'en'), card: vl('card', 'en') })
// Rule: ALL user-visible strings live in UI_TEXT (translations.js).
// Adding a language = add new block to UI_TEXT + VOCAB. Zero other files change.
// Jméno tarifu do věty: EN label, IS v požadovaném pádu (TIERS.*.label_is_dat / _acc; bez pádu 1. pád). 2026-09-30:
// lákací věty „…opnast með {tier}“ dosazovaly 1. pád (Vegfarandi) místo 3. (Vegfaranda) — jedna funkce místo tří ternárů (§18).
function tierLabel(key, lng, pad) {
  var T = (typeof TIERS !== 'undefined' && TIERS[key]) || null;
  if (!T) return key;
  if (lng !== 'is') return T.label;
  return (pad && T['label_is_' + pad]) || T.label_is;
}
function tp(key, vars) {
  var s = t(key);
  if (!s || !vars) return s || key;
  Object.keys(vars).forEach(function(k) {
    s = s.split('{' + k + '}').join(String(vars[k]));
  });
  return s;
}

// ── ZÁVOJ (owner 2026-11-01, schválený náhled docs/nahledy/2026-11-01-teasery.html) ─────────────────────────────────────────────
// Co se dá ovládat, jde ovládat až do chvíle, kdy přijde hodnota; pak se u toho místa rozzáří závoj: jedna Rúnarova věta a jedno
// tlačítko (okno cesty, přihlášení, karta). JEDNA funkce a jedna třída (.zavoj) pro Ask, volby ve formuláři i deník — žádné kopie
// po místech (§18). Rozzáří se rámeček tlačítka: rozsvit (runar-helper.js), týž jako u pozvánek návštěvníka.
// id = jeden závoj na místo (znovu zavolaný se přesune za kotvu a přepíše) · kotva = prvek, ZA který se postaví · akce = klepnutí
// na tlačítko · svit = rozzářit a dojet k němu (klepnutí na zamčenou věc); bez svit jen stojí (deník ho ukazuje trvale).
function zavoj(id, kotva, text, tlacitko, akce, svit) {
  if (!kotva || !kotva.parentNode) return null;
  var z = document.getElementById(id);
  if (!z) {
    z = document.createElement('div');
    z.id = id; z.className = 'zavoj'; z.setAttribute('role', 'status');
    var p0 = document.createElement('p'); p0.className = 'tn-text';
    var b0 = document.createElement('button'); b0.type = 'button'; b0.className = 'tn-btn btn-upgrade';
    z.appendChild(p0); z.appendChild(b0);
  }
  if (kotva.nextSibling !== z) kotva.after(z);
  var p = z.querySelector('p'), b = z.querySelector('button');
  p.textContent = text; b.textContent = tlacitko;
  b.onclick = function () { if (typeof akce === 'function') akce(); };
  z.style.display = '';
  if (svit) {
    if (typeof window.rozsvit === 'function') window.rozsvit(b);
    var r = z.getBoundingClientRect();
    if ((r.top < (typeof _podListou === 'function' ? _podListou() : 56) || r.bottom > (window.innerHeight || 0)) && z.scrollIntoView) z.scrollIntoView({ block: 'center',
      behavior: (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth' });
  }
  return z;
}
function zavojPryc(id) { var z = document.getElementById(id); if (z) z.remove(); }
// Tlačítka závoje: texty z UI_TEXT, jména účtů z TIERS (§10). zavojKrok = WALK ON AS {TIER} → (okno cesty, jako tlačítka v okně samém);
// tlacitkoNavstevnika = BECOME A {TIER} → (přihlášení) — jediné místo, kde se tlačítko návštěvníka skládá (do 2026-11-01 jméno natvrdo).
function zavojKrok(tier) { return tp('journey_walk_on', { tier: tierLabel(tier, lang).toUpperCase() }) + ' →'; }
function tlacitkoNavstevnika() { return tp('become_rs_btn', { tier: tierLabel('rune_seeker', lang).toUpperCase() }); }


// ─── Reading angles EN ─────────────────────────────────────────
// ⭐ PREPSANO 2026-08-16: uhel uz nenese DOMENU, nese VSTUP DO OBRAZU.
// Stare uhly pojmenovavaly oblast ("the body", "what is stirring") a model si z nich
// bral SLOVNIK celeho cteni — u "the body" vyskocilo feel na 33 % proti 3 % jinde.
// Sedm domen = sedm slovnikovych kotcu, a dvojice cteni teze runy se stejnym uhlem
// mely prekryv 13,8 % proti 10,5 % s ruznym (p = 0,004).
// Ted je to sedm STRUKTURNICH cocek na TYZ obraz (celek->jedno · detail · pohyb ·
// pevny bod · pod povrchem · hrana · dovnitr). Cocka nema synonymicke pole, takze
// neni co opisovat. Vsech sedm miri na OBRAZ, ne na hledajiciho — tim padaji i uhly,
// ktere prikazovaly nárok na nitro (stare 3 a 5, 15 % proti 3 %).
// Uhel [2] ma vestaveny unik na kyrrd, aby sedl i runam zastaveni (Isa, Blank):
// kanon KUKY 2026-08-16 — uhel musi pasovat KAZDE rune, jinak se nesmi pouzit.
// Detail a cisla -> RUNAR_EVAL_LOG.md 2026-08-16.
// Pozn.: uhel "zivotni runa mluvi prvni" byl odsud VYRAZEN 2026-08-09 — odporoval si
// s pravidlem cocky (_lensContext: "never name or explain it") a u ctenaru bez zivotni
// runy odkazoval na neco, co v promptu neni. Kdo ho vraci, vraci i ten rozpor.
const READING_ANGLES = [
  // [0] 2026-09-23 (KUKY „ok. opravit“): „celý obraz najednou“ nutil celou scénu do 1. věty a model
  // k ní dokresloval okolí, které v obrazu není („the whole yard still grey“). Změřeno, stejné losy,
  // 12 čtení: 1. věta 25,0 -> 20,9 slov, nejdelší 33 -> 24, kratší v 9/12 párů, drží v obou půlkách;
  // starý pokyn model u Jery doslova opsal, nový ne. „Nech vše odpadnout kromě jedné věci“ zůstává —
  // z něj vzniklo ownerem chválené „jedno zlomené stéblo“ (Hagalaz, 2026-09-23).
  'Open with one quick glance at the whole image, then let everything fall away but one.',
  'Open on the smallest detail in the image, the part someone would walk past.',
  'Open with the motion already underway in the image. If nothing moves, open with the stillness itself.',
  // [3] MIMO LOS od 2026-11-19 (READING_ANGLES_MIMO_LOS níž) — text zůstává kvůli indexům v uložených čteních.
  'Open with the one thing in the image that stays fixed while the rest gives way.',
  // 2026-08-21: 7/8 studenych cteni proti prumeru poolu 5,1. „Hides beneath its surface"
  // model cetl jako pozvanku mluvit o skrytem V CLOVEKU. Skryte ted zustava v obraze.
  // Islandsky protejsek se nemeni — viz hlavicka patche.
  // 2026-09-24 (owner 2026-09-23, DECISIONS 2026-09-23 (17), handoff CODE-read): u zvukového obrazu (Isa „Under the ice
  // the stream can still be heard“) Opus 4.8 zvuk v prvních dvou větách ztratil 4/4; s výjimkou 3/3 (EVAL_LOG 2026-09-23 (8)).
  // Výjimka ve větě úhlu, ne výluka — stejný vzor jako [2] „If nothing moves…“. Mez: 1 obraz × 3 čtení, jen EN.
  'Open with the part of the image that is out of sight — under it, behind it, or not yet arrived. If the image lives in sound, open with what is heard but not seen.',
  'Open at the edge of the image, where one thing turns into another.',
  'Open by setting the seeker inside the image, at the spot where it is happening.',
];

// ─── Reading angles IS ─────────────────────────────────────────
const READING_ANGLES_IS = [
  'Líttu fyrst snöggt yfir alla myndina, láttu svo allt hverfa nema eitt.',
  'Byrjaðu á minnsta hlutnum í myndinni, þeim sem flestir gengju fram hjá.',
  'Byrjaðu á hreyfingunni sem er þegar hafin í myndinni. Ef ekkert hreyfist, byrjaðu þá á kyrrðinni sjálfri.',
  'Byrjaðu á því eina í myndinni sem stendur fast meðan allt annað lætur undan.',
  // [4] 2026-09-24: táž výjimka pro zvukový obraz jako EN. Korpus: berst að eyrum 12, byrjaðu þá á 75, því sem heyrist 53,
  // en sést ekki 111. NE „lifir í hljóði“ — „í hljóði“ = mlčky. is-grammar-qa čisté (W001 u „byrjaðu“ = šum rozkazovacího tvaru).
  'Byrjaðu á því sem myndin felur undir yfirborðinu, óséð enn. Ef myndin berst að eyrum, byrjaðu þá á því sem heyrist en sést ekki.',
  'Byrjaðu á jaðri myndarinnar, þar sem eitt verður að öðru.',
  'Byrjaðu á því að setja leitandann inn í myndina, á staðinn þar sem hún gerist.',
];

// ─── _randomAngle(lang) ─────────────────────────────────────────
// Úhly mimo los (index do READING_ANGLES/_IS). [3] „stays fixed“ od 2026-11-19: u obrazu bez pevné věci si ji model vyrobí — pant
// (čtení 49697887, hlášení 852ccc73), v pokusu i s výjimkou „If nothing … stays fixed“ dům a okno (docs/eval/2026-11-19-obraz-predmety/).
// Kánon RUNAR_DESIGN „Úhel musí sednout KAŽDÉ runě“. Návrat jen očištěný (§21): úhel, který sedne i na obraz bez pevné věci.
const READING_ANGLES_MIMO_LOS = [3];
function _randomAngle(lang) {
  var _pool = (lang === 'is' ? READING_ANGLES_IS : READING_ANGLES).filter(function (x, i) { return READING_ANGLES_MIMO_LOS.indexOf(i) === -1; });
  return _pool[Math.floor(Math.random() * _pool.length)];
}

// ─── NAME PLACEMENT (anti-slot) ──────────────────────────────────
// Where the seeker's name lands varies per reading: early / middle / late / not at all.
// Replaces a fixed clause that was copy-pasted 5x per language into the pack closings (§18).
// {name} is substituted; the 'not at all' variant still has the seeker in the PERSON: context.
const NAME_PLACEMENTS = [
  'Address {name} once in the middle, as a recognition rather than an introduction.',
  'Let the name {name} arrive late, near the close, as a quiet recognition.',
  'This time do not use the name {name} at all — let the reading stand without it.',
];
const NAME_PLACEMENTS_IS = [
  'Ávarpaðu {name} einu sinni í miðjunni, sem viðurkenningu fremur en kynningu.',
  'Láttu nafnið {name} koma seint, undir lokin, sem hljóðláta viðurkenningu.',   // 2026-09-27: „nafnið“ (apozice), dřív E001
  'Notaðu ekki nafnið {name} í þetta sinn. Lesturinn stendur án þess.',   // 2026-09-27: dřív „Í þetta sinn skaltu… —“ (E001)
];
// Skutečné jméno, ne §12 záložní oslovení („you“ / „þú“ dosazuje startReading při prázdném poli). Jedno místo pro _namePlacement
// i hlavičky builderů — 2026-10-16 (kontrola promptu A3.7): hlavička „PERSON: you“ / „Seeker: you“ podávala zájmeno jako jméno.
function _skutecneJmeno(name) { return !!name && name !== 'you' && name !== 'þú'; }
// Věty spojené mezerou bez prázdných kusů — 2026-10-16 (A3.6): „No labels. ' + '' + ' 11-12 sentences“ dávalo dvojitou mezeru.
function _spoj() { return Array.prototype.slice.call(arguments).filter(Boolean).join(' '); }
function _namePlacement(name, lang, jenKonec) {
  // No real name: reading.js:238 fills the §12 fallback ('you' / 'þú') when the name field is blank
  // (Visitor, for-someone, no saved name). Emit NO name instruction — there is nothing to place or
  // omit, and "do not use the name þú" would fight the mandated second-person voice.
  if (!_skutecneJmeno(name)) return '';
  var pool = lang === 'is' ? NAME_PLACEMENTS_IS : NAME_PLACEMENTS;
  // KUKY (via Cowork relay): a name in every reading grates -> omit it in at least half (~55%).
  // INVARIANT: the "do not use the name" variant must stay LAST in both pools — this picks it by
  // position. Reordering a pool without moving it silently breaks the ratio.
  if (Math.random() < 0.55) return pool[pool.length - 1].split('{name}').join(name);
  var placed = pool.slice(0, pool.length - 1); // middle / late (2026-10-16: komentář říkal i „early“, pool má dvě)
  var i = Math.floor(Math.random() * placed.length);
  // 2026-09-30: jenKonec = Norny s obrazem zvířete (B2 „k tazateli až poslední věta“, IMG_POSTAVA) — „uprostřed“ by B2
  // odporovalo, proto ho nahradí poslední varianta (pozdě). Los se nemění (týž počet volání Math.random), jen výsledek.
  if (jenKonec) i = placed.length - 1;
  return placed[i].split('{name}').join(name);
}

// ─── _promptDraws(prompt, lang) ──────────────────────────────────
// Co si prompt pro TOHLE čtení vylosoval — čte se ZPĚTNĚ z hotového promptu.
// Buildery se tím nemění, takže výstup modelu zůstává bit po bitu stejný.
//
// Proč existuje: `readings` do 2026-08-09 los nepersistovala, takže u reálného
// čtení nešlo říct, kterým úhlem přišlo ani který obraz dostalo. Měřit se má na
// reálných čteních (KUKY 2026-08-09) — a to bez tohohle záznamu nejde.
//
// ⚠️ NESMÍ vyhodit výjimku ani nic zdržet: visí na cestě generování čtení.
// Nezjištěná položka prostě chybí — nikdy se nedosazuje 0 ani '' (§19.2: mlčky
// vytištěná nula je horší než přiznané „nevím").
function _promptDraws(prompt, lang) {
  try {
    var p = String(prompt || '');
    if (!p) return null;
    var isIs = lang === 'is';
    var out = { v: 1 };

    var angles = isIs ? READING_ANGLES_IS : READING_ANGLES;
    for (var i = 0; i < angles.length; i++)
      if (p.indexOf(angles[i]) !== -1) { out.angle = i; break; }

    // Obraz je od 2026-08-13 POSLEDNÍ věc na své řádce, za poslední dvojtečkou.
    // (Dřív se kotvilo na závěrečnou větu o sezóně — ta zmizela; ověřeno, že žádný
    // z 81 obrazů „: " neobsahuje, takže poslední dvojtečka je jednoznačná.)
    // Obraz stojí MEZI dvojtečkou a ocasem věty. Kotvit jen na dvojtečku nestačí:
    // od 2026-08-14 je za obrazem ještě pokyn, a ten by se do obrazu započítal
    // (fráze pak vyšla 19 slov místo 10 a měření hlásilo falešnou nulu).
    var mark = isIs ? 'MYND — ' : 'IMAGE — ';
    var tail = isIs ? ' Láttu hana verða' : ' Let it become';
    var line = p.split('\n').filter(function (l) { return l.indexOf(mark) === 0; })[0];
    if (line) {
      var c = line.indexOf(': ');
      var e = line.indexOf(tail, c);
      if (c > 0) out.image = line.slice(c + 2, e > c ? e : undefined).replace(/\.\s*$/, '').trim();
      // Misto z jadra (2026-09-19): bez zaznamu by ho rekonstrukce hadala — tyz duvod jako
      // u cocky. Obraz se o segment mista ZKRATI, at mereni obrazu nezacne pocitat mista.
      var pmark = isIs ? '. Þetta á sér stað ' : '. Where: ';
      var pi = out.image ? out.image.indexOf(pmark) : -1;
      if (pi > 0) {
        out.place = out.image.slice(pi + pmark.length).trim();
        out.image = out.image.slice(0, pi).trim();
      }
    }

    // Cocka zivotni runy (2026-09-19, handoff CODE-read): `readings.life_rune` rika jen,
    // jakou runu clovek MA — ne jestli cocka v TOMHLE cteni bezela (prepinac, runa=tazena,
    // pro-nekoho). Rekonstrukce ji pak hada; CODE-read se tak spletl u Isa df160bfb.
    // Kotva = zacatek bloku _lensContext, jednoznacny v obou recich.
    out.lens = p.indexOf(isIs ? 'LOKALINSA — lífsrúnin' : 'CLOSING LENS — the life rune') !== -1 ? 1 : 0;
    // 2026-09-30: pokyn k obrazu se zvířetem v hlavní roli (IMG_POSTAVA) — 1 = jen „pojmenuj“ (single), 2 = + pohled (Norny).
    // Bez záznamu by rozbor čtení nevěděl, že v promptu byl (táž vada jako u čočky výš).
    var pT = (typeof IMG_POSTAVA !== 'undefined') ? (IMG_POSTAVA[isIs ? 'is' : 'en']) : null;
    if (pT && p.indexOf(pT.jmenuj) !== -1) out.postava = p.indexOf(pT.pohled) !== -1 ? 2 : 1;
    // 2026-09-30: myšlenka ✦ na konci (THOUGHT_MARK) — rozbor pozná, že ji prompt žádal.
    var tM = (typeof THOUGHT_MARK !== 'undefined') ? THOUGHT_MARK[isIs ? 'is' : 'en'] : '';
    if (tM && p.indexOf(tM) !== -1) out.thought = 1;
    // 2026-12-05 (hlášení 519f6d22): kam los poslal jméno — index do NAME_PLACEMENTS (0 uprostřed · 1 pozdě · 2 vůbec). Bez klíče = zadání
    // žádnou větu o jménu nemělo (jméno chybí nebo je to §12 „you“ / „þú“). Kotví začátek i konec věty, jméno mezi nimi je proměnné.
    var nP = isIs ? NAME_PLACEMENTS_IS : NAME_PLACEMENTS;
    for (var ni = 0; ni < nP.length; ni++) {
      var nC = nP[ni].split('{name}');
      var nA = p.indexOf(nC[0]);
      if (nA !== -1 && p.indexOf(nC[1], nA) !== -1) { out.jmeno = ni; break; }
    }
    // P22 2026-12-02: sféra obrazu řídila úhel a konec (věta sféry v promptu) a případně zdroj ✦ (SFERY_RUN, runar-character.js).
    if (typeof SFERY_RUN !== 'undefined')
      Object.keys(SFERY_RUN).forEach(function (rn) {
        Object.keys(SFERY_RUN[rn]).forEach(function (sf) {
          var x = SFERY_RUN[rn][sf], L = isIs ? 'is' : 'en';
          if (p.indexOf(x.konec[L]) !== -1) { out.sfera = sf; out.sfera_runa = rn; }
          if (x.mysl && p.indexOf(x.mysl[L]) !== -1) out.sfera_mysl = sf;
        });
      });
    // 2026-12-23: stálé čtení (SFERY_VETY, jen EN) — který obraz (vety_jmeno mají jen čtení do 2026-12-31, H351). Řádek IMAGE v zadání není, obraz je věta 1.
    if (!isIs && typeof SFERY_VETY !== 'undefined' && p.indexOf(SFERY_VETY_POKYN.en) !== -1)
      Object.keys(SFERY_VETY).forEach(function (rn) {
        Object.keys(SFERY_VETY[rn]).forEach(function (kl) {
          var sv = SFERY_VETY[rn][kl];
          if (p.indexOf(sv.v3) === -1) return;
          out.vety = kl; out.vety_runa = rn;
          if (p.indexOf(sv.mysl) !== -1) out.vety_mysl = 1;
          out.image = _vetyRadek(rn, kl)[3].replace(/\.\s*$/, '').trim();
        });
      });

    var heavyP = isIs ? ENDING_HEAVY_IS : ENDING_HEAVY;
    var openP  = isIs ? ENDING_OPEN_IS  : ENDING_OPEN;
    var najdi = function (pool, znacka) {
      for (var j = 0; j < pool.length; j++) {
        var casti = pool[j].split('{L}');
        var a = p.indexOf(casti[0]);
        if (a === -1) continue;
        if (casti.length < 2 || p.indexOf(casti[1], a + casti[0].length) !== -1) return znacka + j;
      }
      return null;
    };
    out.ending = najdi(heavyP, 'heavy') || najdi(openP, 'open') || undefined;
    // Podoba oblasti (2026-09-25): která padla — bez záznamu by vyhodnocení „po pár dnech“ nevědělo, co měří.
    // Kotva „land on X.“ / „lenda á X.“ z _domainContext; index podoby v AREA_FACES (oblast sama leží v DB).
    var lnd = isIs ? 'lenda á ' : 'land on ';
    for (var ai = 0; ai < AREA_FACES.length && out.area_face === undefined; ai++)
      for (var af = 0; af < AREA_FACES[ai].length; af++)
        if (p.indexOf(lnd + AREA_FACES[ai][af][isIs ? 'is' : 'en'][0] + '.') !== -1) { out.area_face = af; break; }
    // ZDROJ volby tvaru (rejstrik vs los) se sem NEZAPISUJE: `seeking` uz lezi v DB u ctení
    // (claude-proxy uklada journal.seeking), takze se dopocita spojenim s `ending` — druha
    // kopie by se rozesla (§20). Z promptu sameho ho precist nejde: hlavicka „Seeking:" byla
    // odebrana 2026-09-08 a rejstrik se projevuje jen vetou z `_registerContext`.

    // Delka (2026-09-20, KUKY: "delku taky dodelej"): losuje se 3 vs 4 vety, ale v draws
    // NEBYLA — nezaznamenany confounder mereni (kam dosedne konec/most zavisi na vete
    // navic; nalez CODE-tune). Index do LENGTH_BUDGETS(_IS); kotva = cely radek losu.
    var buds = isIs ? LENGTH_BUDGETS_IS : LENGTH_BUDGETS;
    for (var b = 0; b < buds.length; b++)
      if (p.indexOf(buds[b]) !== -1) { out.len = b; break; }

    // Esencni ram (2026-09-20): ktere ze dvou zneni padlo. Tyz vzor jako `ending` a `len`.
    var ramy = isIs ? [ESSENCE_FRAMES_IS] : [ESSENCE_FRAMES];
    for (var e1 = 0; e1 < ramy.length && out.essence === undefined; e1++)
      for (var e2 = 0; e2 < ramy[e1].length; e2++)
        if (p.indexOf(ramy[e1][e2]) !== -1) { out.essence = e2; break; }
    // v5.01: rámce pro sol jsou šablony „{R} {V}“ — pozná se rámec (essence, tentýž index [0]/[1]) i vylosované sloveso
    // (verb = index v ESSENCE_VERBS_SOL). Bez `verb` by monitor ozvěn nevěděl, jestli sol vzal sloveso, které dostal.
    if (!isIs && out.essence === undefined && typeof ESSENCE_FRAMES_SOL !== 'undefined')
      for (var e3 = 0; e3 < ESSENCE_FRAMES_SOL.length && out.essence === undefined; e3++) {
        var sp = ESSENCE_FRAMES_SOL[e3].split('{R} {V}');
        var a0 = p.indexOf(sp[0]); if (a0 === -1) continue;
        var b0 = p.indexOf(sp[1], a0 + sp[0].length); if (b0 === -1) continue;
        var zac = p.slice(a0 + sp[0].length, b0);
        for (var vv = 0; vv < ESSENCE_VERBS_SOL.length; vv++)
          if (zac.slice(-(ESSENCE_VERBS_SOL[vv].length + 1)) === ' ' + ESSENCE_VERBS_SOL[vv]) { out.essence = e3; out.verb = vv; break; }
      }
    // Prazdna runa ma ram odvozeny z runy, ne z losu (2026-09-22) — zapis ho, jinak by u Blank
    // chybel vstup a mereni by ho nevidelo (tataz trida vady jako `len` do 2026-09-20).
    if (out.essence === undefined && p.indexOf(isIs ? ESSENCE_BLANK_IS : ESSENCE_BLANK) !== -1) out.essence = 'blank';

    // Klíčová slova: z pěti až šesti se losují tři (pickedKws) — fasety runy položené
    // modelu před oči. Řádka vypadá takto:
    //   DRAWN RUNE: Fehu — focus on: wealth, material prosperity, cattle
    // Bere se, co stojí mezi značkou a koncem ŘÁDKY (nebo prvním „ · “, kdyby se za slova zase něco přidalo).
    // 2026-10-10: do té doby jen do „ · “ — řádka končila „ · Elements: …“; po jejich odebrání (v5.08) hledání přeskočilo na další
    // řádek a do kws šel kus pokynu úhlu (smoke ㉤: Hagalaz „nature force\nREADING ANGLE…“).
    var kwMark = isIs ? 'áhersla: ' : 'focus on: ';
    var ki = p.indexOf(kwMark);
    if (ki >= 0) {
      var rest = p.slice(ki + kwMark.length);
      var eol = rest.search(/\r?\n/);
      if (eol >= 0) rest = rest.slice(0, eol);
      var cut = rest.indexOf(' · ');
      var kws = (cut > 0 ? rest.slice(0, cut) : rest.slice(0, 120)).trim();
      if (kws) out.kws = kws;
    }

    // Jméno: {name} je už dosazené, takže se hledá část ZA ním — ta je u všech
    // čtyř variant jednoznačná. Poslední = „jméno nepoužívej" (viz _namePlacement).
    var npool = isIs ? NAME_PLACEMENTS_IS : NAME_PLACEMENTS;
    for (var n = 0; n < npool.length; n++) {
      var after = npool[n].split('{name}')[1];
      if (after && p.indexOf(after) !== -1) { out.name = n; break; }
    }
    return out;
  } catch (e) { return null; }
}

// ─── ENDING SHAPE (anti-slot) ────────────────────────────────────
// How a reading closes varies per reading AND follows the rune's valence (HEAVY_RUNES):
// a heavy rune must not be softened into comfort; the rest may rest instead of asking.
// MOST K CLOVEKU (2026-09-20, handoff CODE-read; owner schvalil). Do v4.32 drzel konec
// OBRAZ („End on a plain, steady line from the image“) — a ctenar, ktery vstupy nevidi,
// z nej nevedel nic: KUKY nad „care alone cannot settle what remains unspoken“: „je to hodne
// metaforicke, me z toho nic moc na povrch nevystupuje, nejsem schopny rict cemu to patri.“
// Most pojmenuje, co to MUZE byt v jeho zivote — jako STAV k zvazeni, nikdy jako rada.
// Merene CODE-read produkcnim modelem: veta 6/6 moznost a 0/6 rada · dve moznosti 3/3 ·
// tezka verze 3/3 · otazka 6/6, ale 2/6 navadi — to je ZNAMA VADA, hlidat pri prvnim mereni.
// ⚠ Znalost, ktera stala dva pokusy: verze bez „may be“ („…without comfort and without
// softening“) zabila tvar moznosti 2/2 — „may be so“ v kazdem tvaru MUSI zustat.
// Tezke runy (HEAVY_RUNES) sem losuji misto OPEN. Jedine zneni = zatim bez losu; druhy
// tvar smi pribyt, az bude zmereny (owner o tom vi).
// ── MOST K CLOVEKU (2026-09-20, KUKY) ─────────────────────────────────────────
// Konec pojmenuje, co to MUZE byt v zivote leitandy — jako stav k zvazeni, nikdy rada.
// TVAR urcuje rejstrik (SEEK_SHAPE), CIL urcuje oblast ({L} = podoba oblasti, AREA_FACES). Oba pooly maji
// tytez CTYRI tvary ve stejnem poradi, takze tvar = index a tezkost = jen volba poolu:
//   [0] veta · [1] dve moznosti · [2] otazka · [3] napeti · [4] navrat k otazce (JEN s vlastni otazkou tazatele)
// [4] NAVRAT K OTAZCE (2026-09-26, KUKY „doladit navrat k otazce“; typ 9 z tarotove typologie): konec ukaze tazatelovu VLASTNI
// otazku jinak, zevnitr obrazu. Bez otazky nema k cemu se vratit, proto ho _endingShape bez `hasQ` nelosuje. Tri kola
// (docs/eval/2026-09-26-konce/): „what else the question may be about“ → formule „Perhaps the question is less about X, and more
// about Y“ 4/6 (pokyn mluvil O otazce); „sets their question down inside the image“ → formule 0/6, ale sloveso se zrcadlilo do
// pokynu tazateli („Put the silence … down“) a navrat jen 3/6; TOTO zneni (trpny tvar, nikdo nic nepoklada): slepy soudce navrat
// 5/6, pokyn 0/6, pojistka 0/6, tvrzeni 1/6 (predpoklad „the stillness you wait for“). Pridano, nic nenahrazuje.
// [3] NAPETI (2026-09-26, KUKY „chci vice ruznych koncu, ne stejne… napeti nasad“; typ 7 z tarotove typologie):
// dve veci NARAZ, ktere se tahnou proti sobe a zustanou nevyresene — ne volba „X, nebo Y“ jako [1]. Pridano, NIC
// nenahrazuje (owner: „dve moznosti se mi libi, urcite to nechci rusit“); pada jen v losu (SEEK_SHAPE null).
// Pilot Opus 5 (docs/eval/2026-09-26-konce/): tvar 6/6 u slepeho soudce, rada 0/6, tvrzeni o nitru 0/6; slabina 3/6
// stejna stavba „may be A, and B“ s opakovanym podstatnym jmenem — hlidat. „at the same time“ stoji PRED {L}: za nim
// se cetl jako soucast oblasti („…does for others at the same time“).
// „may be" musi zustat v KAZDEM tvaru — zneni bez nej zabilo tvar moznosti 2/2 (DECISIONS
// 2026-09-20 (4)). Otazkovy tvar navadi 2/6 (CODE-read) — znama vada, hlidat pri mereni.
const ENDING_OPEN = [
  "End on one line that names what this may be {L} \u2014 a state that may be so, offered for them to weigh; it names how things may stand, never what to do about it.",
  "End on one line that holds out two things this may be {L}, each a state that may be so, left for them to weigh.",
  "End on one question that holds out what this may be {L} \u2014 asked as a possibility they can weigh, never as something you know about them.",
  "End on one line that holds, at the same time, two things this may be {L} \u2014 both may be so together, pulling against each other, left unresolved; never what to do about it.",
  "End on one line where their question is seen again from inside the image {L} and looks different there \u2014 something that may be so, never something you know about them.",
];
// Tezke zneni TYCHZ tri tvaru: drzi „may be", ubira jen utechu (RUNAR_DESIGN „Stavba Single
// cteni" bod 3). Bere je tezka runa (HEAVY_RUNES) i rejstrik „Insight into Challenge".
const ENDING_HEAVY = [
  "End on one line that names what this may be {L} \u2014 a state that may be so, said plainly, without comfort or softening.",
  "End on one line that holds out two things this may be {L}, each a state that may be so \u2014 said plainly, without comfort or softening.",
  "End on one question that holds out what this may be {L} \u2014 asked as a possibility they can weigh, said plainly; no comfort, nothing softened.",
  "End on one line that holds, at the same time, two things this may be {L} \u2014 both may be so together, pulling against each other, left unresolved; said plainly, without comfort or softening.",
  "End on one line where their question is seen again from inside the image {L} and looks different there \u2014 something that may be so, said plainly; no comfort, nothing softened.",
];
const ENDING_OPEN_IS = [
  'Endaðu á einni línu sem nefnir hvað þetta gæti verið {L} — ástand sem gæti átt við, honum til umhugsunar; hún nefnir hvernig hlutirnir gætu staðið, aldrei hvað skuli gera.',
  'Endaðu á einni línu sem nefnir tvennt sem þetta gæti verið {L}, hvort um sig ástand sem gæti átt við, honum til umhugsunar.',
  'Endaðu á einni spurningu sem spyr hvað þetta gæti verið {L} — sem möguleika sem hann getur vegið og metið, aldrei sem eitthvað sem þú veist um hann.',
  'Endaðu á einni línu sem nefnir tvennt sem þetta gæti verið {L}, bæði í senn — tvennt sem togast á og er skilið eftir óleyst; aldrei hvað skuli gera.',
  'Endaðu á einni línu þar sem spurning hans birtist aftur inni í myndinni {L} og lítur þar öðruvísi út — eitthvað sem gæti átt við, aldrei eitthvað sem þú veist um hann.',
];
const ENDING_HEAVY_IS = [
  'Endaðu á einni línu sem nefnir hvað þetta gæti verið {L} — ástand sem gæti átt við, sagt umbúðalaust; engin huggun, ekkert mildað.',
  'Endaðu á einni línu sem nefnir tvennt sem þetta gæti verið {L}, hvort um sig ástand sem gæti átt við — sagt umbúðalaust, engin huggun, ekkert mildað.',
  'Endaðu á einni spurningu sem spyr hvað þetta gæti verið {L} — sem möguleika sem hann getur vegið og metið, sagt umbúðalaust; engin huggun, ekkert mildað.',
  'Endaðu á einni línu sem nefnir tvennt sem þetta gæti verið {L}, bæði í senn — tvennt sem togast á og er skilið eftir óleyst; sagt umbúðalaust, engin huggun, ekkert mildað.',
  'Endaðu á einni línu þar sem spurning hans birtist aftur inni í myndinni {L} og lítur þar öðruvísi út — eitthvað sem gæti átt við, sagt umbúðalaust; engin huggun, ekkert mildað.',
];
// ─── Rozpocet delky (single) ──────────────────────────────────
// Dve delky, losuje se per cteni. Neni to jen o poctu slov: pri jinem rozpoctu musi model
// stavet vetu jinak, takze tataz runa zni podruhe jinak — pestrost skoro zadarmo.
// Mereno 2026-08-20: tri-vetny rozpocet dal 3 vety ve 4 ze 4 (45-52 slov), ctyr-vetny
// 4 vety v 7 z 8 (56-66 slov). Zadny prekryv — paka drzi ostre.
// Cas nahlas je duvod, proc jsou rozpocty prave dva a ne rozsah: 20-25 s proti 28-33 s.
// 2026-09-20 (KUKY: „4 vety"): pool ma JEDNU polozku — trivety rozpocet odesel, protoze
// los 3/4 delal polovinu cteni o vetu kratsi, nez rika stavba ctyr vet (scena · scena o krok
// dal · esence · most). Trivete zneni je v gitu (v4.34) a vraci se pridanim radky.
const LENGTH_BUDGETS = [
  'One flowing reading — 4 short sentences, 50 to 58 words total. It will be read aloud, so keep every sentence lean — about 28 to 33 seconds spoken. No sections, no labels, no line breaks between thoughts.',
];
const LENGTH_BUDGETS_IS = [
  'Gefðu einn samfelldan lestur — 4 stuttar setningar, 50 til 58 orð alls. Hann verður lesinn upphátt. Hafðu því hverja setningu létta. Upplesturinn tekur um 28 til 33 sekúndur. Engar fyrirsagnir, engar hlutaskiptingar.',   // 2026-09-27: věta „…, svo hafðu… —“ E001
];
// ── ESENCNI RAM (2026-09-20) — dve zneni teze instrukce, losuje se per cteni.
// [0] = dosavadni produkcni zneni (bylo v VOICE_PROFILES.focused.rules.describe, presunuto
//       sem k ostatnim losovanym pokynum promptu — §18: los patri k losum, ne k profilu hlasu)
// [1] = runa jmenovana v teze vete TIM, CO V OBRAZE ZNAMENA (od 2026-09-26). Do te doby „runa kona“: „is the one doing
//       something in that scene: it moves, holds, opens, carries“ — a runa brala cinnost, kterou v obraze dela nekdo jiny
//       (KUKY u Hagalaz „opens the field where the boards once stood“: „nevim, jestli se mi libi, ze Runar pouziva runu jako
//       nastroj pro neco, co nejde uplne poznat z obrazu“). Vycet sloves model opisoval (19/41, ramec [0] 0/43). Nove zneni
//       jen ODEBIRA roli aktera i vycet a bere princip, ktery owner schvalil u Blank (DECISIONS 2026-09-25 (5)): runa se jmenuje
//       vyznamem, ktery obraz obsahuje. Slepy soudce (CODE-read, EVAL_LOG 2026-09-26 (3)): runa prebira cizi cinnost 6/6 -> 0/6,
//       cizinec pochopi vyznam 3/6 -> 6/6. CENA: spona „<runa> is that …“ 5/6 — [1] puvodne vznikl PROTI spone (DECISIONS
//       2026-09-20 (3)); hlidat, jestli se z ni nestane formule.
//       → TÝŽ DEN znění N3 (owner u CODE-read: „zkus znění, které rozbije ‚is that‘“; EVAL_LOG 2026-09-26 (4)): „gives the meaning
//       the picture already holds … let the sentence find its own shape rather than a definition“ — přebírání 0/6 a význam 6/6
//       drží, „is that“ 5/6 → 2/6. Spona „<runa> is …“ zůstává 6/6: bez ní trpí význam (N4: 4/6, nový vzorec „…sits…“ 3/6).
//       N3 JEN EN: v IS (6 čtení, tytéž losy) „er þetta/þessi“ zůstal 4/6, přibyl vzorec „X er þetta: …“ 2/6 a věta o runě
//       nerozparsovaná 2/6 (N: 0/6) — IS [1] proto drží znění N.
// [0] od 2026-09-28: dřív „what the rune DOES through this image“ / „hvað rúnin GERIR“ — tatáž vada, kterou [1] zbavil
//       26. 9.: runa si brala děj, který v obraze koná někdo jiný (KUKY: „Berkana is that crossing“ — kajka převádí káčata).
//       Nově „which side of the rune this picture shows“ — runa není aktér, obraz ukazuje jednu její stránku. Měřeno
//       (docs/eval/2026-09-28-esence0, Opus 5, týž prompt, slepý soudce): EN cizí děj 4/6 → 2/6, cizinec pochopí 2/6 → 5/6;
//       IS 1/6 → 0/6, 5/6 → 5/6; „side/hlið“ se neopisuje (0/12), spona „is that / er þetta“ 4 → 1. HLÍDAT: IS „talar um“ 0 → 3/6.
// [0] od 2026-09-30 (KUKY k Hagalaz „tohle nechápu, was built too close?… nasadit“): věta „The familiar word may live inside
//       the scene (…)“ PRYČ — zvala model říct význam předměty obrazu, a obraz čtenář nevidí (jen slova čtení). Hagalaz pak
//       „the water taking back what was built too close“: nic postaveného v textu čtení nebylo, přišlo ze skrytého obrazu.
//       Nově řádek výslovně říká, že čtenář zná jen slova čtení → význam runy jejími slovy, ne děj scény. Měřeno (Opus 5,
//       týž prompt a losy, čteno jako uživatel): jen odebrat 2/3 (Hagalaz dál „what stood too close“), odebrat + věta 3/3
//       (EVAL_LOG 2026-09-30 (5)). IS stejně: „Kunnuglega orðið má lifa inni í myndinni.“ pryč + věta psaná islandsky.
const ESSENCE_FRAMES = [
  'THE ESSENCE LINE: after the picture, one short line that says which side of the rune this picture shows — its sense in plain words a stranger to runes can grasp. The seeker knows only the words of the reading, not the picture behind them: say what the rune means in its own terms, not what happens in the scene. Never a fixed formula. No invented mechanism, no fate. Never tell the seeker what it means for them.',
  'THE ESSENCE LINE: after the picture, one short line that names the rune once and gives the meaning the picture already holds, in plain words a stranger to runes can grasp — let the sentence find its own shape rather than a definition. No invented mechanism, no fate. Never tell the seeker what it means for them.',
];
// ESENČNÍ RÁMCE PRO GPT-6 SOL (EN; Opus beze změny). Historie: v4.99 (2026-10-06, KUKY „udělej malou změnu slovesa pro sol“) dala
// solu „in a verb of your own“, protože sol bere sloveso z rámce („names the rune once“ → „Hagalaz names…“ 10/12; DB sol names 14/33).
// VADA v4.99 (KUKY 2026-10-06: „fehu exposes wealth? … je to správná kombinace slov pro pojmenování runy? … pokud to nevíš, tak si
// to zjisti“): sol si vybral slovesa, kterými angličtina význam runy neříká. Korpus 49 anglických textů o runách (Wikipedie + 23 webů
// s výklady run; docs/eval/2026-10-06-sloveso-korpus): marks, exposes, interrupts, counts, gathers 0×, holds 3×; doložené jsou
// „is the … / is a …“ 60×, represents 21, embodies 12, means 11, symbolizes 8, signifies 6, stands for 4.
// Od v5.01 rámec nese začátek věty „<Runa> <sloveso>“ a sloveso je los z korpusu (ESSENCE_VERBS_SOL) — sol ho převzal 56/56
// (4 runy × 7 sloves × 2 rámce, API). „means“ z losu vyřazeno: 2/8 sklouzlo do „Hagalaz means disruption can stop…“ (= „znamená, že“).
const ESSENCE_VERBS_SOL = ['represents', 'embodies', 'symbolizes', 'signifies', 'stands for', 'is the rune of'];
const ESSENCE_FRAMES_SOL = [
  "THE ESSENCE LINE: after the picture, one short line that begins \"{R} {V}\" and says which side of the rune this picture holds — its sense in plain words a stranger to runes can grasp. The seeker knows only the words of the reading, not the picture behind them: keep the line on the rune's own sense, not on what happens in the scene. No invented mechanism, no fate. Never tell the seeker what it means for them.",
  'THE ESSENCE LINE: after the picture, one short line that begins "{R} {V}" and gives the meaning the picture already holds, in plain words a stranger to runes can grasp. No invented mechanism, no fate. Never tell the seeker what it means for them.',
];
const ESSENCE_FRAMES_IS = [
  // 2026-09-30 [0] viz EN; is-grammar-qa čisté, korpus: „myndin sjálf“ 415 · „orð textans“ 5 · „sjálft merkir“ 8 · „að baki þeim“ 2425.
  'KJARNALÍNAN: á eftir myndinni kemur ein stutt lína sem segir hvaða hlið rúnarinnar þessi mynd sýnir — merking hennar með hversdagslegum orðum sem ókunnugur skilur. Leitandinn þekkir aðeins orð lestursins, ekki myndina að baki þeim. Segðu því hvað rúnin sjálf merkir, ekki hvað gerist í myndinni. Aldrei föst formúla. Engin uppdiktuð skýring, engin örlög. Segðu leitandanum aldrei hvað þetta þýðir fyrir hann.',
  // IS [1] = znění N, ne N3: N3 v IS „er þetta/þessi“ nerozbil (4/6) a rozbil větu 2/6 (E001) — viz hlavička rámců.
  'KJARNALÍNAN: á eftir myndinni kemur ein stutt lína sem nefnir rúnina einu sinni og segir hvað hún er í þessari mynd — þá merkingu sem þegar býr í henni. Hversdagsleg orð sem ókunnugur skilur. Engin uppdiktuð skýring, engin örlög. Segðu leitandanum aldrei hvað þetta þýðir fyrir hann.',
];
// PRAZDNA RUNA (2026-09-22, KUKY „udelej" + popis runy v RUNAR_POPISY_RUN.md): oba ramy vyse
// rikaji, co runa DELA — [1] dokonce „runa je ta, ktera v te scene neco dela". U Blank to vyrabi
// presne to, co popis zakazuje: „Nehledej vyznam tam, kde zatim zadny neni." Doklad: cteni
// 2026-09-22 15:13 „Blank holds the line still there". Neni to los — ram plyne z runy, takze
// se nelosuje a v `_promptDraws` se zapise jako essence = 'blank'.
// Jen SINGLE: spready esencni radek nemaji od v4.9 a jmena run v textu nerikaji, takze tam
// ten rozpor nevznika (§13 — cesta zvazena, ne zapomenuta).
// 2026-09-25 (KUKY: runa má být jmenovaná svým významem obsaženým v obraze — „the unknown, not decided yet“, „nepřítomnost
// něčeho očekávaného“): pryč „the stone that bears no mark“ — sol ji opsal doslova a popsal jen vzhled kamene (report 09:56).
const ESSENCE_BLANK = 'THE ESSENCE LINE: after the picture, one short line that names the blank rune once and says what it is in this scene — what is not yet known, not yet decided, or missing where something was expected. It gives no meaning of its own; the line leaves that open place open instead of filling it. Plain words a stranger to runes can grasp. No invented mechanism, no fate. Never tell the seeker what it means for them.';
const ESSENCE_BLANK_IS = 'KJARNALÍNAN: á eftir myndinni kemur ein stutt lína sem nefnir auðu rúnina einu sinni og segir hvað hún er í þessari mynd — það sem enn er óþekkt, enn óráðið eða vantar þar sem búist var við einhverju. Hún gefur enga merkingu af sjálfri sér; línan lætur opna rýmið standa opið í stað þess að fylla það. Hversdagsleg orð sem ókunnugur skilur. Engin uppdiktuð skýring, engin örlög. Segðu leitandanum aldrei hvað þetta þýðir fyrir hann.';
// EN sol: esenční rámec začíná „{Runa} {sloveso}“ (v5.01) — dostává ho jen sol v EN.
function _esenceJmenujeRunu(lang) { return lang !== 'is' && typeof READ_ENGINE !== 'undefined' && READ_ENGINE === 'sol'; }
function _essenceFrame(lang, rune) {
  if (rune && rune.n === 'Blank') return lang === 'is' ? ESSENCE_BLANK_IS : ESSENCE_BLANK;
  // v5.01: sol (EN) dostane začátek věty se jménem runy a slovesem z korpusu — proč viz ESSENCE_VERBS_SOL. Dva losy: rámec, sloveso.
  if (_esenceJmenujeRunu(lang)) {
    var ram = ESSENCE_FRAMES_SOL[Math.floor(Math.random() * ESSENCE_FRAMES_SOL.length)];
    var sl = ESSENCE_VERBS_SOL[Math.floor(Math.random() * ESSENCE_VERBS_SOL.length)];
    return ram.replace('{R}', (rune && rune.n) || 'The rune').replace('{V}', sl);
  }
  var pool = lang === 'is' ? ESSENCE_FRAMES_IS : ESSENCE_FRAMES;
  return pool[Math.floor(Math.random() * pool.length)];
}

// 2026-10-04: poslední los rozpočtu si funkce pamatuje — čte ho _lengthReminder (jedna kopie čísel, §20).
var _lastLengthBudget = { en: LENGTH_BUDGETS[0], is: LENGTH_BUDGETS_IS[0] };
function _lengthBudget(lang) {
  var pool = lang === "is" ? LENGTH_BUDGETS_IS : LENGTH_BUDGETS;
  var b = pool[Math.floor(Math.random() * pool.length)];
  _lastLengthBudget[lang === 'is' ? 'is' : 'en'] = b;
  return b;
}
// ── PŘIPOMÍNKA DÉLKY NA KONCI (2026-10-04, KUKY „1 a 2, jeď“; audit promptu, BACKLOG „Prompt × návody výrobců“ bod 2) ──
// Anthropic (Prompting Claude Opus 5): Opus 5 píše delší než předchozí Opusy, effort délku nespolehlivě řídí — „prompt for it
// explicitly… pair the instruction with a short reminder near the end of the prompt“. U nás bylo číslo jen uprostřed
// (_lengthBudget) a na konci „Stay within the word count“ bez čísla, úplně poslední byla sekce ✦. Opus 5 čtení ~70 slov proti
// 50–58 (EVAL_LOG 2026-10-04 (3)). runar-reading.js ji přidá ÚPLNĚ na konec promptu single (za ✦). Čísla se berou z TÉHOŽ losu
// rozpočtu (regex nad řádkem _lengthBudget) — nesedí-li regex, připomínka se vynechá a hlídá to kontrola ㉜ registru.
// IS: is-grammar-qa čisté (po dvojtečce celá věta → velké písmeno, Z002 na první verzi); korpus „enn og aftur“ 30 384.
function _lengthReminder(lang) {
  var je = lang === 'is';
  var b = _lastLengthBudget[je ? 'is' : 'en'] || '';
  var m = je ? b.match(/(\d+) stuttar setningar, (\d+) til (\d+) orð/) : b.match(/(\d+) short sentences, (\d+) to (\d+) words/);
  if (!m) return '';
  return je ? 'Lengdin enn og aftur: Lesturinn sjálfur er ' + m[1] + ' stuttar setningar, ' + m[2] + ' til ' + m[3] + ' orð.'
            : 'Length, once more: the reading itself is ' + m[1] + ' short sentences, ' + m[2] + ' to ' + m[3] + ' words.';
}

// ── PODOBY OBLASTÍ (2026-09-25, KUKY „podoby jsou dobré, nasadíme a po pár dnech vyhodnotíme“) ──────────────
// Pořadí = AREAS.en (runar-config.js). Každá oblast má 3–5 podob; na čtení se losuje JEDNA (_drawAreaFace) a nese ji
// řádek oblasti (_domainContext: „land on …“ / „lenda á …“, þgf.) i cíl mostu (_bridgeTarget: „what this may be …“).
// [0] = znění do v4.55. Nahradilo BRIDGE_AREAS(_IS) — jedno místo pro obojí, jinak by se los rozjel.
// Proč: slova oblasti se opakovala (Career „work“ 8/8, Love „between“ 8/8, Healing „rest“ 8/10 — scripts/utils/oblasti_slova.js).
// Pilot Career na Opus 5 (docs/eval/2026-09-24-podoby-oblasti/): IS slovo oblasti 5/6 → 2/6, konec „in your work“ 4/6 → 2/6;
// EN „work“ jen 6/6 → 5/6 (model jím popisuje i dění runy). Pravidla psaní: vztah, ne místo ani scéna (2026-08-21 příklady
// obrazů otevřely druhý svět; 2026-09-23 místo stavělo cesty a dům do scény); žádná činnost, kterou člověk mít nemusí
// (DECISIONS 2026-09-24 (15)/(19)). IS ověřeno is-grammar-qa + korpusem (README v docs/eval).
// [land, bridge] na podobu; test všech podob × jazyků → scripts/verify_ending_angle.js (8).
// Rodina a rozcestí stály do 2026-09-23 jako MÍSTO a model je opisoval do scény → DECISIONS 2026-09-23 (12).
const AREA_FACES = [
  // Love & Relationships
  [
    { en: ['what passes between two people', 'between the seeker and someone'],
      is: ['því sem fer á milli tveggja manneskja', 'milli leitandans og einhvers annars'] },
    { en: ['what is given and received', 'in what the seeker gives and what they receive'],
      is: ['því sem er gefið og þegið', 'í því sem leitandinn gefur og því sem hann þiggur'] },
    { en: ['nearness and distance between people', 'in how near the seeker stands to someone'],
      is: ['nálægð og fjarlægð milli fólks', 'í því hve nærri leitandinn stendur einhverjum'] },
    { en: ['being seen through another person\'s eyes', 'in how someone else sees the seeker'],
      is: ['því að sjást með augum annarrar manneskju', 'í því hvernig einhver annar sér leitandann'] },
  ],
  // Purpose & Path
  [
    { en: ['going and direction', 'in where the seeker is going'],
      is: ['ferð og stefnu', 'í því hvert leitandinn stefnir'] },
    { en: ['the next step alone', 'in the seeker\'s next step'],
      is: ['næsta skrefi einu', 'í næsta skrefi leitandans'] },
    { en: ['what gives someone the will to continue', 'in what gives the seeker the will to continue'],
      is: ['því sem gefur manneskju vilja til að halda áfram', 'í því sem gefur leitandanum vilja til að halda áfram'] },
    // 2026-10-09 (hlášení KUKY 0aeb00a5: „model z toho bere časový horizont… ‚you have pursued for years‘. No chance we know
    // something like that.“): do v5.04 tu stálo „an aim pursued for a long time“ (IS „markmiði sem lengi hefur verið stefnt að“) —
    // tvrdilo délku o životě tazatele (produkce 2 ze 2 čtení: „The aim you have carried this long…“, „…pursued for years“), v5.05 pryč.
    // NÁVRAT OČIŠTĚNÝ (§26, KUKY „purpose vrátit… ale upravené“, v5.06): bez „long“. Sol, 6 čtení na znění (DECISIONS 2026-10-09 (9)):
    // „an aim being pursued“ 0/6 tvrzení o čase, doslovný opis ≥ 4 slova 1/6 („Perhaps an aim you are pursuing has room…“); zkoušené
    // „an aim in view“ taky 0/6 času, ale opis 3/6 a neohrabaně („For an aim in view, the jar…“) → nepoužito. Index [3] jako dřív.
    { en: ['an aim being pursued', 'in an aim the seeker is pursuing'],
      is: ['markmiði sem stefnt er að', 'í markmiði sem leitandinn stefnir að'] },
  ],
  // Career & Creativity
  // 2026-09-26 (KUKY: „v obraze malování, člověk se zeptá na Career & Creativity… Rúnar použije slovo work“; handoff CODE-read
  // RUNAR_EVAL_LOG 2026-09-26 (1)): „work“ nechodí z žádného bloku promptu — model jím sám pojmenuje dřinu v obraze; z promptu
  // ho nesly JEN podoby [0] „making and work“ a [1] „work done for others“ (+ IS „vinnu“). Ownerův Kenaz 2026-09-25 měl podobu [0]
  // a konec „What might your work look like…“. Slovo vyndáno; u run, jejichž význam JE úsilí (Nauthiz, Jera), zůstane — to je
  // jejich význam, ne prompt. IS: „sköpun og mótun“ (korpus 6), „búið til fyrir“ (470), „býr til fyrir“ (43).
  [
    { en: ['making and shaping', 'in what the seeker is making'],
      is: ['sköpun og mótun', 'í því sem leitandinn er að smíða'] },
    { en: ['what is made for others', 'in what the seeker makes for others'],
      is: ['því sem er búið til fyrir aðra', 'í því sem leitandinn býr til fyrir aðra'] },
    { en: ['something coming into being', 'in something the seeker is bringing into being'],
      is: ['því sem er að verða til', 'í því sem leitandinn er að skapa'] },
    { en: ['an idea not yet made real', 'in an idea the seeker has not yet made real'],
      is: ['hugmynd sem enn er ekki orðin að veruleika', 'í hugmynd sem leitandinn hefur ekki enn gert að veruleika'] },
    // 2026-10-09: do v5.04 „skill and the long practice behind it“ (IS „kunnáttu og langri æfingu…“) — tatáž vada jako Purpose [3]:
    // produkce 3 ze 3 tvrdila léta praxe („a skill shaped by years of practice“, „your long practice may be your own“), v5.05 pryč.
    // NÁVRAT OČIŠTĚNÝ (§26, v5.06): jen bez „long“ — owner: „your practical skill je úplně v pohodě, každý člověk je má“. Sol, 4 čtení:
    // 0/4 tvrzení o čase, opis 0/4 („how your skill grows through practice“). Zkoušené „a skill put to use“ zateklo i do věty o runě
    // („Fehu signifies the value of what can be put to use“) → nepoužito. Pozor: „years of practice“ je v angličtině běžná kolokace
    // (Ngram 0,2 / mil.) — sledovat v monitoru. Index [4] jako dřív.
    { en: ['skill and the practice behind it', 'in the seeker\'s skill and the practice behind it'],
      is: ['kunnáttu og æfingu sem liggur að baki henni', 'í kunnáttu leitandans og æfingunni sem liggur að baki'] },
  ],
  // Healing & Wellbeing
  [
    { en: ['mending and rest', 'in the seeker\'s mending and rest'],
      is: ['gróanda og hvíld', 'í gróanda leitandans og hvíld'] },
    { en: ['what gives strength back', 'in what gives the seeker strength back'],
      is: ['því sem veitir styrk á ný', 'í því sem veitir leitandanum styrk á ný'] },
    { en: ['the pace that can be kept', 'in the pace the seeker can keep'],
      is: ['þeim hraða sem hægt er að halda', 'í þeim hraða sem leitandinn getur haldið'] },
    { en: ['care given and received', 'in the care the seeker gives and the care they receive'],
      is: ['umhyggju sem er veitt og þegin', 'í umhyggjunni sem leitandinn veitir og þeirri sem hann þiggur'] },
  ],
  // The Unseen
  [
    { en: ['what is present but not shown', 'in what is present in the seeker\'s life but not shown'],
      is: ['því sem er til staðar en sést ekki', 'í því sem er til staðar í lífi leitandans en sést ekki'] },
    { en: ['what is felt before it is seen', 'in something the seeker senses before seeing it'],
      is: ['því sem finnst áður en það sést', 'í einhverju sem leitandinn skynjar áður en hann sér það'] },
    { en: ['what works quietly, out of view', 'in what works quietly in the seeker\'s life'],
      is: ['því sem vinnur í kyrrþey', 'í því sem vinnur í kyrrþey í lífi leitandans'] },
  ],
  // Family & Home
  [
    { en: ['family ties and belonging', 'in the seeker\'s family ties'],
      is: ['fjölskylduböndum og því að tilheyra', 'í fjölskylduböndum leitandans'] },
    { en: ['the people one belongs to', 'in the people the seeker belongs to'],
      is: ['fólkinu sem maður tilheyrir', 'í fólkinu sem leitandinn tilheyrir'] },
    { en: ['the generations before and after', 'in what links the seeker to those before and after'],
      is: ['kynslóðunum á undan og á eftir', 'í því sem tengir leitandann við þá sem komu á undan og þá sem koma á eftir'] },
  ],
  // Inner Growth
  [
    { en: ['slow change', 'in a slow change in the seeker'],
      is: ['hægri breytingu', 'í hægri breytingu hjá leitandanum'] },
    { en: ['what is being outgrown', 'in something the seeker is outgrowing'],
      is: ['því sem manneskja vex upp úr', 'í einhverju sem leitandinn er að vaxa upp úr'] },
    { en: ['what ripens with time', 'in what is ripening in the seeker'],
      is: ['því sem þroskast með tímanum', 'í því sem er að þroskast í leitandanum'] },
  ],
  // Crossroads & Decisions
  [
    { en: ['a choice still open', 'in a decision the seeker has not yet made'],
      is: ['vali sem enn er opið', 'í ákvörðun sem leitandinn hefur ekki enn tekið'] },
    { en: ['what each option would ask', 'in what each option would ask of the seeker'],
      is: ['því sem hvor kostur myndi krefjast', 'í því sem hvor kostur myndi krefjast af leitandanum'] },
    { en: ['the waiting before a choice', 'in the seeker\'s waiting before a choice'],
      is: ['biðinni áður en valið er', 'í bið leitandans áður en hann velur'] },
  ],
];
// Index oblasti v AREA_FACES — štítek oblasti může přijít v kterémkoli jazyce (DB má IS čtení s EN štítkem).
function _areaIdx(area) {
  var i = _labelIndex(area, typeof AREAS !== 'undefined' ? AREAS : null);
  return (i >= 0 && AREA_FACES[i]) ? i : -1;
}
// Jeden los podoby na čtení (builder ho předá řádku oblasti i mostu). Bez známé oblasti -1.
function _drawAreaFace(area) {
  var i = _areaIdx(area);
  return i < 0 ? -1 : Math.floor(Math.random() * AREA_FACES[i].length);
}
// [land, bridge] pro oblast a podobu; neurčená / neplatná podoba = vlastní los (spready mají jen řádek oblasti).
function _areaFace(idx, face, lang) {
  var fs = AREA_FACES[idx];
  var f = (typeof face === 'number' && fs[face]) ? face : Math.floor(Math.random() * fs.length);
  return fs[f][lang === 'is' ? 'is' : 'en'];
}
const BRIDGE_DEFAULT = { en: "in the seeker's life", is: 'í lífi leitandans' };

// Tvar podle rejstriku — poradi = SEEKS.en: General · Clarity · Confirmation ·
// Insight into Challenge · Reflection. `null` = los ze VSECH tvaru poolu (do 2026-09-20 jediny rezim; od 2026-09-26
// ctyri — napeti pada JEN tady, pevne tvary rejstriku zustaly, owner: „pridat vic moznosti, ne vymenit“).
// `h:true` u „Insight into Challenge" = tezke zneni i u LEHKE runy: kdo si rekne o vhled do
// tezkosti, nema dostat utechu. Tezka runa pak jen vynuti h, tvar nemeni.
const SEEK_SHAPE = [null, { i: 0, h: false }, { i: 1, h: false }, { i: 0, h: true }, { i: 2, h: false }];

// 2026-09-25: cíl mostu z AREA_FACES podle podoby. Do té doby se štítek hledal jen v seznamu JAZYKA čtení, takže IS
// čtení s anglickým štítkem oblasti (v DB je jich 7) dostalo obecný cíl, zatímco řádek oblasti štítek poznal — teď obojí stejně.
function _bridgeTarget(area, lang, face) {
  var i = _areaIdx(area);
  return i >= 0 ? _areaFace(i, face, lang)[1] : BRIDGE_DEFAULT[lang === 'is' ? 'is' : 'en'];
}

// hasQ = tazatel napsal vlastní otázku → v losu smí padnout i [4] návrat k otázce (poslední tvar poolu); bez ní jen [0]–[3].
function _endingShape(drawn, lang, seeking, area, face, hasQ) {
  var list = (Array.isArray(drawn) ? drawn : [drawn]).filter(Boolean);
  var heavy = false;
  if (typeof HEAVY_RUNES !== 'undefined' && HEAVY_RUNES && HEAVY_RUNES.names)
    for (var i = 0; i < list.length; i++)
      if (HEAVY_RUNES.names.indexOf(list[i].n) !== -1) { heavy = true; break; }

  // Tvar: rejstrik rozhoduje, jinak los. „Insight into Challenge" si bere tezke zneni i u
  // lehke runy; tezka runa naopak vynuti tezke zneni, ale TVAR rejstriku nemeni.
  var seeks = (typeof SEEKS !== 'undefined' && SEEKS && SEEKS[lang]) ? SEEKS[lang] : null;
  var si = seeks ? seeks.indexOf(seeking) : -1;
  var volba = (si >= 0 && SEEK_SHAPE[si]) ? SEEK_SHAPE[si] : null;
  var pocet = (lang === 'is' ? ENDING_OPEN_IS : ENDING_OPEN).length - (hasQ ? 0 : 1);   // [4] návrat jen s otázkou (2026-09-26)
  var idx = volba ? volba.i : Math.floor(Math.random() * pocet);
  if (volba && volba.h) heavy = true;

  var pool = heavy ? (lang === 'is' ? ENDING_HEAVY_IS : ENDING_HEAVY)
                   : (lang === 'is' ? ENDING_OPEN_IS : ENDING_OPEN);
  return pool[idx].split('{L}').join(_bridgeTarget(area, lang, face));   // face = los podoby z builderu (2026-09-25)
}


// ── OTÁZKA RUNY POD POSLEDNÍ VĚTOU (2026-09-24, KUKY „7. zkus to“) ─────────────────
// Každý ownerův popis runy končí otázkou jen té runy. Konec čtení ji dostane jako ZDROJ, ze kterého
// vyroste, ne jako text k vyslovení (RUNAR_DESIGN.md „Slova, která dáváme modelu“ bod 11: sloveso zdroje, ne „použij“).
// Důvod: konec občas vyzněl naprázdno (Algiz 2026-09-23 „cesta se váží“ — tautologie, ani jedna strana
// ownerovy otázky). Pilot na produkčním modelu, týž los s otázkou a bez ní, slepý soudce: konec nese
// otázku runy víc ve 12 z 12 dvojic (EN 6/6, IS 6/6), délka beze změny → RUNAR_DECISIONS 2026-09-24.
// „…vlastními slovy“: bez toho islandština opsala 4+ slov z otázky ve 3 ze 6 čtení, s tím v 1 ze 6
// (Laguz „áður en þú átt orð yfir það“); angličtina 0/6 v obou zněních.
// Zdroj = 4. odstavec textu runy v Kolekci (UI_TEXT[lang].coll_rune) — JEDNO místo (§20), ownerem
// schválené v obou jazycích. Uvozovací část před dvojtečkou („Perhaps it asks:“) se odřízne.
// Jen SINGLE a jen bez vlastní otázky tazatele: když se ptá sám, konec patří jeho otázce (§13 — spready
// a čtení životní runy mají jiný konec a sem nevedou).
// 2026-10-07 (KUKY: „jinak ano. Nemá tam co dělat, jelikož ji model opisuje a nebere jako vzorovou větu.“): konec ve tvaru OTÁZKY
// ([ENDING_OTAZKA] ve všech čtyřech poolech) otázku runy NEDOSTANE. Sol ji tam znovu položí skoro doslova — produkce 25. 9.–6. 10.:
// ≥ 4 slova z otázky runy u konce-otázky 4/14, u konce-výroku 1/38 (Fisher p = 0,015), např. Thurisaz *„If you do not strike back this
// time, what might come into view?“* (Kolekce *„what will appear if, this time, you do not strike back?“*). Owner k tomu: když chceš
// v promptu vzorovou větu, musí být ověřené, jak se píše — otázka z Kolekce vzorem pro konec čtení být nemá. Ostatní konce ji dál mají
// (z výroku ji sol převádí do vlastních vět). Evaluační pořadí losů se nemění: konec se losuje na stejném místě jako dřív.
var ENDING_OTAZKA = 2;
function _konecSOtazkouRuny(konec, drawn, lang, hasQ) {
  if (hasQ) return konec;
  var pools = lang === 'is' ? [ENDING_OPEN_IS, ENDING_HEAVY_IS] : [ENDING_OPEN, ENDING_HEAVY];
  for (var i = 0; i < pools.length; i++)
    if (String(konec).indexOf(pools[i][ENDING_OTAZKA].split('{L}')[0]) === 0) return konec;
  return konec + _runeQuestion(drawn, lang);
}
function _runeQuestion(rune, lang) {
  if (!rune || typeof UI_TEXT === 'undefined') return '';
  var blok = UI_TEXT[lang === 'is' ? 'is' : 'en'];
  var odst = blok && blok.coll_rune && blok.coll_rune[rune.n];
  var p = odst && odst[3];
  if (!p) return '';
  var i = p.indexOf(':');
  var q = (i !== -1 ? p.slice(i + 1) : p).trim();
  // Runa z RUNE_Q_JEN_PRVNI dostane jen otázku PŘED pomlčkou (text v Kolekci zůstává celý).
  if (RUNE_Q_JEN_PRVNI.indexOf(rune.n) !== -1 && q.indexOf(' — ') !== -1) q = q.slice(0, q.indexOf(' — ')).trim() + '?';
  if (!q) return '';
  var r = RUNE_Q_LINE[lang === 'is' ? 'is' : 'en'];
  return r[0] + q + r[1];
}
// 2026-12-01 (owner „otestujem bez útěchy“, DECISIONS 2026-12-01 (4)): Hagalaz utěšoval v ~17 z 19 produkčních čtení solu (v4.89–v5.20),
// ať byl tvar konce jakýkoli; 15 z 19 dostalo do zadání otázku runy „… — and what will remain when the storm has passed?“ a konec ji
// převyprávěl („…or it may still be holding“). Těžký konec „without comfort“ to nepřebil. Pro test jde do zadání jen první půlka.
// Po testu: neutěšuje-li to a čtení drží, zůstane; jinak ven a hledat jinde (význam „clearing/transformation“, obraz stromu s kořeny).
var RUNE_Q_JEN_PRVNI = ['Hagalaz'];
// Věta s otázkou runy — 2026-10-10 (ráčna ㉸) z větve `lang === 'is' ? …` do dat po jazycích; bajty promptu beze změny.
// [0] = text před otázkou, [1] = za ní.
var RUNE_Q_LINE = {
  is: [' Láttu hana eiga rót í spurningu rúnarinnar („', '“) en segðu hana með þínum eigin orðum.'],
  en: [" Let it grow out of the rune's question (\"", "\"), but say it in your own words."],
};

// ─── VARIABILITY POOLS (V2) ──────────────────────────────────────
// DEAD CODE (kept for history, NOT wired). WHY / WHO / WHEN:
//   Shrine-only variability pools (aspect / imagery / register / placement),
//   created in ef31d1c (2026-06-06, "reading variability pools -- shrine only").
//   Their ONLY caller was the "V2 LAB" reader-preview, removed in c6eb89c
//   (2026-07-10, "-971 lines, drift surface"). The defs below are NEVER called.
//   Do NOT wire into production without a decision -- reviving them brings back
//   the drift layer that was deliberately removed. Production imagery lives in
//   RUNE_IMAGES (rune-keyed), injected per-reading by _seasonalImagery
//   (user-prompt path, which the model obeys).
//   2026-10-10 (CODE-read): until then this said "SEASON_POOLS" — those never reach a
//   reading (CLAUDE.md "Obraznost", verified by pushing through 2026-09-08).
// Which dimension of the rune leads the reading.
const READING_ASPECTS = [
  'shadow — what this rune quietly demands, not what it offers; the cost beneath the gift',
  'gift — what this rune is already giving before the seeker has noticed',
  'timing — what specific moment or threshold in this person\'s life this rune marks',
  'challenge — what this rune asks the person to face, move through, or stop avoiding',
  'the body — where this rune lives right now as a physical sensation or held tension',
  'relationship — how this rune shapes how this person connects to or separates from others',
  'the land — this rune\'s elemental, earthly quality; let the landscape carry the meaning',
];

// Where the central image comes from.
const IMAGERY_SOURCES = [
  'the sea — Icelandic ocean; depth, tidal pull, what surfaces and what stays below',
  'volcanic ground — lava fields, geothermal heat rising through stone that was once fire',
  'the sky — aurora borealis, midnight sun, winter dark, storm light, the open emptiness above',
  'an animal — raven, arctic fox, puffin, whale, or horse; let one animal carry the whole reading',
  'the season — the specific quality of this Icelandic moment; what it asks of the land and the person',
  'a threshold — shoreline, cliff edge, doorway, the breath before a step is taken',
  'sound or silence — wind across bare rock, the creak of ice, the particular silence after snowfall',
  'ancient stone — glacier-carved, basalt columns, a standing stone; what endures when everything else changes',
];

// Emotional register and tone of delivery.
const READING_REGISTERS = [
  'fierce and direct — no softening; cut to the bone with care but without cushioning',
  'soft and still — speak as beside a fire in deep winter; close, unhurried, low',
  'quietly playful — dry Icelandic wit beneath the gravity; a flicker of warmth, never sentimental',
  'ancient and heavy — the weight of old stone; slow, measured, carrying long memory',
  'tender — speak as if only this one person will ever hear these words',
];

function _randomAspect()  { return READING_ASPECTS[Math.floor(Math.random() * READING_ASPECTS.length)]; }
function _randomImagery() { return IMAGERY_SOURCES[Math.floor(Math.random() * IMAGERY_SOURCES.length)]; }
function _randomRegister(){ return READING_REGISTERS[Math.floor(Math.random() * READING_REGISTERS.length)]; }

// Where the rune's proper name appears in the reading.
const RUNE_PLACEMENTS = [
  'early — name the rune in the first or second sentence; let it anchor everything that follows',
  'middle — build the image for 2 to 3 sentences first; name the rune as a recognition, not an introduction',
  'late — withhold the rune name until the final third of the reading; by the time it arrives, it lands as confirmation',
];

function _randomPlacement(){ return RUNE_PLACEMENTS[Math.floor(Math.random() * RUNE_PLACEMENTS.length)]; }

// ─── rk() ─────────────────────────────────────────
// 2026-10-12 (CODE-tune): rk/rn/rnPrompt/rnPromptAcc/rworld berou jazyk z druhého parametru; bez něj (rozhraní) dál globální `lang`.
// Buildery promptu dostávají jazyk parametrem, ale tyhle pomocníky četly globál: spread postavený s jiným globálem než parametrem měl
// smíchané jazyky („Fehu — wealth, cattle…“ v islandském promptu; golden 16 ze 40 otisků). V appce je dnes globál = parametr, skládání
// promptu na serveru ani skripty ho ale nemají. Buildery proto předávají svůj jazyk; hlídá smoke (verify_jazyk_parametr.js).
function rk(r, l)  { return (l || lang) === 'is' ? r.k_is : r.k; }

// ─── READ_ENGINE (2026-09-24, DECISIONS 2026-09-24 (17); obráceno 2026-10-09, DECISIONS 2026-10-09 (13)) ───────────
// Kdo píše čtení: 'sol' (všichni — KUKY „produkce se mění na SOL 6“) | 'opus' (jen admin, přepínač v readeru —
// _paintOpusToggle v runar-reading.js). Do 2026-10-08 obráceně: 'opus' všichni, 'sol' admin.
// Čtou ho buildery (věta za obrazem IMAGE_SEEING v runar-character.js, esenční rámec _essenceFrame) a callProxy (pole engine).
// Server 'opus' bez admina ignoruje — tohle není brána, jen volba.
var READ_ENGINE = 'sol';

// ─── rn() ─────────────────────────────────────────
function rn(r, l)  { return (l || lang) === 'is' ? r.is_n : r.n; }

// Glosa v závorce za islandským jménem („Þurs (Hlið)“) — JEDEN regex pro rnSplit i rnPrompt.
var _GLOSA_RE = /^(.*?)\s*\(([^)]*)\)\s*$/;
function _bezGlosy(jmeno) { var m = _GLOSA_RE.exec(jmeno || ''); return m ? m[1] : (jmeno || ''); }

// rnPrompt() — jméno runy DO PROMPTU (2026-09-24, handoff CODE-read, owner „GPT pojď na to“, krok 1).
// Glosa „(Hlið)“ je pro člověka v rozhraní; model ji opisoval do čtení — gpt-6-sol ve 3 z 5 islandských čtení,
// bez glosy 0 z 5 (Opus 5 0/5 v obou; EVAL_LOG 2026-09-24 (4)). Do promptu tedy holé jméno, rozhraní dál rn().
// 2026-09-26 (KUKY u CODE-read: „Blank je něco jiného — nemá jedinečné jméno, dá se zaměnit; mělo by to být blank rune nebo unknown
// rune“): holé „Blank“ v EN promptu → ownerova čtení 3/3 „Blank is… / Blank holds…“, jako by to bylo jméno. Test CODE-read (EVAL_LOG
// 2026-09-26 (4)): „the blank rune“ → 3/3 čtení ho tak jmenuje. IS už má „Auða rúnin“. Jen PROMPT — rozhraní dál rn(). Data, ne větev (§18).
// `is_acc` = tvar pro větve, kde jméno stojí v akuzativu („Nefndu … einu sinni“, „Láttu … svara“) — rnPromptAcc().
var RUNE_PROMPT_NAME = { Blank: { en: 'the blank rune', is_acc: 'auðu rúnina' } };
function rnPrompt(r, l) {
  var L = l || lang;
  var z = r && RUNE_PROMPT_NAME[r.n];
  if (z && z[L === 'is' ? 'is' : 'en']) return z[L === 'is' ? 'is' : 'en'];
  return _bezGlosy(rn(r, L));
}
function rnPromptAcc(r, l) {
  var L = l || lang;
  var z = r && RUNE_PROMPT_NAME[r.n];
  return (L === 'is' && z && z.is_acc) ? z.is_acc : rnPrompt(r, L);
}

// rnSplit() -- jmeno + (preklad) do dvou casti
// IS: 'Fehu (Eignir)' -> {name:'Fehu', tr:'Eignir'} · EN: 'Fehu' -> {name:'Fehu', tr:''}
function rnSplit(r) {
  var full = rn(r);
  var m = _GLOSA_RE.exec(full);
  if (m) return { name: m[1], tr: m[2] };
  return { name: full, tr: '' };
}

// ─── RUNA V MŘÍŽCE A RUNA JAKO TÉMA (2026-12-27, DECISIONS 2026-12-26 (7) a 2026-12-27 (1)) ───
// Dlaždice mřížky 25 run: Kolekce, tah, runa dne a výběr v deníku mají tutéž. p = 'rb' (táhne se) nebo 'coll' (prohlíží se); vzhled je
// v runar-reader.css jeden. Islandský význam pod jménem bez závorek; nejdelší má měkký rozdělovník, ať se láme mezi slovy, ne kdekoli.
var _DELENI = { 'Hermannsandinn': 'Hermanns\u00ADandinn' };
function runaDlazdiceHtml(r, p, bezVykladu) {
  var d = rnSplit(r), rb = p === 'rb';
  return runeSvg(r, { frame: true, cls: rb ? 'rb-svg' : 'coll-svg' }) + '<span class="' + (rb ? 'rb-n' : 'coll-name') + '">' + escapeHtml(d.name) + '</span>'
    + (d.tr && !bezVykladu ? '<span class="' + (rb ? 'rb-t' : 'coll-tr') + '">' + escapeHtml(_DELENI[d.tr] || d.tr) + '</span>' : '');
}
// ─── KÁMEN, NA KTERÝ JDE ŤUKNOUT (2026-12-30, DECISIONS 2026-12-30 (5)) ───
// Význam ukáže runar-rune-popup.js. Že jde ťuknout, říká světlo, které přejede po kameni (.lesk = světlejší otisk téže kresby), a řádek pod jménem;
// obojí jen do prvního ťuknutí kdekoli. Pak se otisk ani nekreslí.
function _umiRunu() { return typeof document === 'undefined' || !document.body || !document.body.classList || document.body.classList.contains('knows-rune'); }
// o: cls = třída kresby · jazyk = jazyk slov, když je jiný než jazyk appky · lore = id textu, ve kterém slovo rozsvítí místo · seg = pořadí části
// výkladu · misto = místo ve výkladu, stojí pod jménem vystouplé runy · ceka = text se teprve píše, kámen obíhá světlo
function runaKamenHtml(r, o) {
  o = o || {};
  var a = function (k, v) { return v === undefined || v === null || v === '' ? '' : ' data-' + k + '="' + escapeHtml(String(v)) + '"'; };
  return '<button type="button" class="rlbl-glyph" aria-expanded="false" aria-label="' + escapeHtml(tp('rune_meaning_aria', { rune: rnSplit(r).name })) + '"'
    + a('rune', rnSplit(r).name) + a('kw', rk(r, o.jazyk)) + a('lore', o.lore) + a('seg', o.seg) + a('misto', o.misto) + '>'
    + runeSvg(r, { frame: true, cls: o.cls || '' }) + (o.ceka ? obehHtml(r) : _umiRunu() ? '' : '<span class="lesk" style="--d:' + (o.seg || 0) * 0.28 + 's">' + runeSvg(r, { frame: true }) + '</span>') + '</button>';
}
function runaRadaHtml(vice) { return _umiRunu() ? '' : '<span class="note runa-rada">' + escapeHtml(t(vice ? 'helper_glyph' : 'helper_glyph_one')) + '</span>'; }
// Scéna: kameny v jakémkoli rozmístění a místo pro slova. Výklad má pod sebou ještě řádek, kde vystouplá runa řekne jméno a místo.
function vyzHtml(kameny, vice) {
  return '<span class="vyz">' + kameny + '<span class="vyz-slova" aria-live="polite"></span></span>'
    + (vice ? '<span class="vyz-pod" aria-live="polite">' + runaRadaHtml(true) + '</span>' : '');
}
// Hlavička obrazovky, jejímž tématem je runa sama (Kolekce, Life Rune, runa dne, čtení jedné runy a jeho záznam v deníku): kámen, pod ním jméno,
// islandsky i výklad jména. Menší kámen u čtení a v deníku dělá .runa-tema-m.
// o: nad = řádek nad kamenem · ceka = čeká se na text (světlo po obrysu) · vyznamy = významy pod jménem (jen Kolekce, jinde je ukáže ťuknutí na kámen) · lore a jazyk viz runaKamenHtml.
function runaTemaHtml(r, o) {
  o = o || {};
  var d = rnSplit(r), kamen = o.bezKamene ? '' : o.vyznamy ? runeSvg(r, { frame: true, cls: 'tema-kamen' })
    : vyzHtml(runaKamenHtml(r, { cls: 'tema-kamen', lore: o.lore, jazyk: o.jazyk, ceka: o.ceka }));
  if (o.vyznamy && d.tr && rk(r).split(',')[0].trim().toLowerCase() === d.tr.toLowerCase()) d = { name: d.name, tr: '' };   // „Kyndill“ a hned pod ním „kyndill, innra ljós…“: jednou stačí
  return (o.nad ? '<div class="tema-nad">' + escapeHtml(o.nad) + '</div>' : '') + kamen
    + '<div class="tema-jmeno">' + escapeHtml(d.name) + '</div>' + (d.tr ? '<div class="tema-vyklad">' + escapeHtml(d.tr) + '</div>' : '')
    + (o.vyznamy ? '<div class="tema-vyklad">' + escapeHtml(rk(r)) + '</div>' : runaRadaHtml());
}

// „Where this rune comes from“ pod textem životní runy: šipka rozbalí vysvětlení. Do 2026-12-30 to bylo „?“ za YOUR LIFE RUNE (owner: „ten
// otaznik za jmenem runy nevypada dobre“).
function temaPuvod(b) {
  var p = b.nextElementSibling, o = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(o)); p.hidden = !o;
}

// ─── rworld() ─────────────────────────────────────────
// Popis světa — obě řeči. Do 2026-08-13 tu byly JEN anglické, takže každý islandský
// prompt nesl anglickou frázi (nalezl `scripts/utils/lint_prompts.js --lang`, 25 řádek).
// Jsou to FRÁZE, ne věty „X er Y" — plná věta by vrátila přesně ten opis, kvůli kterému
// odešla rúnaþula. E001 u fragmentu je proto inherentní, ne vada (táž třída jako `k_is`).
// IS obsah Cowork; `liggja + undir` a `á móti` + þágufall doloženo v is-vazba.
function rworld(r, l) {
  const labels = {
    en: {
      Hel:      'the roots, what lies beneath',
      Midgard:  'the living moment, what is active now',
      Asgard:   'the higher pattern, what reaches toward wider sky',
      Vanaheim: 'the quiet work of nature, what grows slowly',
      Jotunheim:'the untamed, what resists form',
    },
    is: {
      Hel:      'ræturnar, það sem liggur undir',
      Midgard:  'líðandi stund, það sem er virkt núna',
      Asgard:   'æðra mynstur, það sem teygir sig til víðari himins',
      Vanaheim: 'hljóðlát vinna náttúrunnar, það sem vex hægt',
      Jotunheim:'hið ótamda, það sem streitist á móti forminu',
    },
  };
  const set = labels[(l || lang) === 'is' ? 'is' : 'en'];
  return r.world ? (set[r.world] || '') : '';
}

// (relements() — element runy do promptu single — odstraněna 2026-10-10: KUKY „element runy vůbec do čtení jít nemá“.
//  Islandské názvy elementů, které nesla (eldur, jörð, loft, vatn, skuggi), jsou v gitu, kdyby se element vracel očištěný, §26.)

// ─── setText() ─────────────────────────────────────────
function setText(id, v)   { const el = document.getElementById(id); if (el && v !== undefined) el.textContent = v; }

// ─── setRuneText() ───────────────────────────────────
// Popisek s runou na začátku → runa jako NAŠE SVG; od 2026-12-27 jen ve shrine (v appce byla runa v tlačítku 4 až 6 px široká, pryč) (holá
// linka), ne znak písma. KUKY 2026-10-10 (bod 11: „nahradit našimi glyfy“): Cormorant runy nemá, prohlížeč půjčil cizí písmo a runa
// vypadala divně (§5: glyf jen z RUNE_SVGS). Kterou runu popisek nese, říká dál znak v UI_TEXT (jedno místo); barvu bere z textu
// (.lbl-rune ve stylech shrine). ᚱ je značka Rúnara: od 2026-11-02 kresbou znackaSvg() (runar-znacka.js), ne holou linkou Raidho (§5).
// Bez runy na začátku = totéž co setText. Smoke ㉻ hlídá, že se klíče
// s runou jinudy nesázejí.
function setRuneText(idOrEl, v) {
  var el = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
  if (!el || v === undefined) return;
  var m = /^([\u16A0-\u16FF])\s*/.exec(v);
  if (m && m[1] === '\u16B1' && typeof znackaSvg === 'function') {
    el.innerHTML = '<span class="lbl-rune" aria-hidden="true">' + znackaSvg() + '</span>' + escapeHtml(v.slice(m[0].length));
    return;
  }
  var r = (m && m[1] !== '\u16B1' && typeof RUNES !== 'undefined') ? RUNES.find(function (x) { return x.g === m[1]; }) : null;
  if (!r) { el.textContent = v; return; }
  var svg = runeSvg(r, { frame: false }), ink = _runeInkBox(r);
  if (ink) svg = svg.replace(/viewBox="[^"]*"/, 'viewBox="' + ink + '"');
  // Text za runou escapovaný v innerHTML, ne createTextNode: vm-fixtury smoke (㉣) DOM API nemají a smoke kvůli tomu padal (2026-10-10).
  el.innerHTML = '<span class="lbl-rune" aria-hidden="true">' + svg + '</span>' + escapeHtml(v.slice(m[0].length));
}
// Inkoust holé linky runy (viewBox „x y š v“), aby byla runa v popisku stejně vysoká jako jiná runa — holá linka má viewBox celého kamene
// a každá runa v něm zabírá jinou plochu (2026-10-10, změřeno: Fehu 9 px, Kenaz 11,2 px při stejném písmu). Měří se jednou na runu, mimo
// obrazovku (getBBox skrytého prvku vrací nuly). Bez DOM (vm-fixtury smoke) null → zůstane viewBox kamene.
var _runeInk = {};
function _runeInkBox(r) {
  var k = r && r.svg;
  if (!k) return null;
  if (_runeInk.hasOwnProperty(k)) return _runeInk[k];
  var box = null;
  try {
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;';
    d.innerHTML = runeSvg(r, { frame: false });
    document.body.appendChild(d);
    var b = d.firstChild.getBBox();
    document.body.removeChild(d);
    if (b && b.width > 0 && b.height > 0) {
      var p = b.height * 0.02;   // okraj na vyhlazení hran
      box = [b.x - p, b.y - p, b.width + 2 * p, b.height + 2 * p].map(function (n) { return +n.toFixed(2); }).join(' ');
    }
  } catch (e) { box = null; }
  _runeInk[k] = box;
  return box;
}

// ─── setPH() ─────────────────────────────────────────
function setPH(id, v)     { const el = document.getElementById(id); if (el && v) el.placeholder = v; }

// ─── setSt() ─────────────────────────────────────────
function setSt(id, msg, type) {
  const el = document.getElementById(id); if (!el) return;
  el.textContent = msg || ''; el.className = 'status' + (type ? ' '+type : '');
}

// ─── showToast() ─────────────────────────────────────────
// Druhy argument je bud DELKA (cislo), nebo TYP ('ok' / 'err'). Do 2026-09-11 se bral
// vzdy jako delka — a pet volajicich posila typ, takze jim `setTimeout(fn, 'err')` delalo
// 0 ms a hlaska zmizela driv, nez ji sel precist.
// ⚠️ A hlavne: v readeru tenhle toast do 2026-09-11 NEEXISTOVAL vubec — prvek `#toast`
// v HTML nebyl, takze funkce na prvnim radku tise skoncila. 22 volajicich, nula hlasek:
// „ulozeno / neulozeno" u prepinacu soukromi, uplatneni karty, brany na spready.
function showToast(msg, opt) {
  const el = document.getElementById('toast'); if (!el) return;
  const dur = (typeof opt === 'number') ? opt : 3000;
  const typ = (typeof opt === 'string') ? opt : '';
  el.className = 'toast' + (typ ? ' ' + typ : '');
  el.textContent = msg;
  // Pretece-li druha hlaska pres prvni, prvni casovac by tu druhou schoval driv.
  if (el._t) clearTimeout(el._t);
  // Trida `show` az v dalsim ramci — jinak prohlizec prechod nespusti, kdyz se prvek
  // ve stejnem ramci zmenil.
  requestAnimationFrame(function () { el.classList.add('show'); });
  el._t = setTimeout(function () { el.classList.remove('show'); }, dur);
}

// ─── stream() ─────────────────────────────────────────
// Slovo po slovu, každé se objeví zlaté a přejde do barvy textu (owner 2027-01-01, W-59: „postupne se objevovanat to ze zacina ze zlate a prechazi
// na bilou se mi libi“; vzhled .word v runar-reader.css). Celý text leží na místě hned a slova se jen odkrývají: přidávaná slova by u textu na střed
// posouvala rozepsaný řádek do stran (2026-12-30). text chybí = odkryje se, co v prvku už je, i s částmi výkladu (.rseg), takže hlas puštěný při
// psaní má co zlatit. Řídí se časem, ne počtem tiků: na schované záložce prohlížeč tiky zpomalí a text by se po návratu teprve psal.
// Slib vrátí false, když text mezitím nahradil jiný. Při omezeném pohybu je text vidět hned.
// Překládá stránku prohlížeč? Chrome značí <html>, Edge přeložené prvky. Text po slovech by překládal po jednom slově (2027-01-01).
function _prekladaSe() { return /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className) || !!document.querySelector('[_msttexthash]'); }
function stream(id, text) {
  return new Promise(resolve => {
    const el = document.getElementById(id); if (!el) { resolve(false); return; }
    if (text != null) el.textContent = text;
    if (bezPohybu() || _prekladaSe()) { resolve(true); return; }
    const uzly = [], slova = [], kdy = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) uzly.push(w.currentNode);
    let cas = 0;
    uzly.forEach(u => {
      const kus = document.createDocumentFragment();
      (u.data.match(/\s*\S+|\s+$/g) || []).forEach(s => {
        const span = document.createElement('span'); span.className = 'word'; span.textContent = s; kus.appendChild(span);
        slova.push(span); kdy.push(cas); cas += APP.stream_delay_ms * (/[.,;:?!…]$/.test(s) ? 3 : 1);
      });
      u.replaceWith(kus);
    });
    const rychlost = Math.max(1, cas / APP.stream_max_ms), zacatek = performance.now();
    let i = 0, j = 0;   // j = slova, která už ze zlaté přecházejí do barvy textu
    const tik = setInterval(() => {
      const t = performance.now() - zacatek, ted = t * rychlost;
      while (i < slova.length && kdy[i] <= ted) slova[i++].classList.add('on');
      while (j < i && kdy[j] / rychlost + 300 <= t) slova[j++].classList.add('done');
      if (slova.length && !slova[0].isConnected) { clearInterval(tik); resolve(false); return; }
      if (i === slova.length) resolve(true);
      if (j < slova.length) return;
      clearInterval(tik);
      // až doběhne i poslední slovo, zůstane z textu zase prostý text
      setTimeout(() => { slova.forEach(s => s.replaceWith(s.textContent)); el.querySelectorAll('.rseg').forEach(s => s.normalize()); el.normalize(); }, 1400);
    }, 25);
  });
}

// ─── readingCostUsd — přesná cena čtení z usage, které vrátilo API (2026-09-29) ─────────────
// KUKY: „potřebuju přesně vědět, kolik nás stojí… měřit automaticky, ať přesně vidíme každé čtení“. Výpočet přestěhován ze
// scripts/utils/stats.js (CODE-read 2026-09-24; zápis do cache OpenAI opravil CODE-tune 2026-09-25) — sdílí ho deník (admin),
// report čtení a stats.js (§20). Anthropic: vstup + zápis cache (5 min / 1 h) + čtení cache + výstup. OpenAI: prompt_tokens
// obsahuje i cache → (vstup − z cache − zápis) + z cache × sazba + zápis × vstup × 1,25 + výstup. Neznámý model → null.
function readingCostUsd(u) {
  if (!u || typeof MODEL_PRICES === 'undefined') return null;
  if (u.prompt_tokens != null || u.input_tokens_details) {
    var o = MODEL_PRICES.openai[u.model]; if (!o) return null;
    var vstup = u.prompt_tokens != null ? u.prompt_tokens : (u.input_tokens || 0);
    var det = u.prompt_tokens_details || u.input_tokens_details || {};
    var ca = det.cached_tokens || 0, zap = det.cache_write_tokens || 0;
    var vystup = u.completion_tokens != null ? u.completion_tokens : (u.output_tokens || 0);
    return ((vstup - ca - zap) * o[0] + ca * o[1] + zap * o[0] * MODEL_PRICES.openaiCacheWrite + vystup * o[2]) / 1e6;
  }
  var c = MODEL_PRICES.anthropic[u.model]; if (!c) return null;
  var cc = u.cache_creation || {};
  var w5 = cc.ephemeral_5m_input_tokens != null ? cc.ephemeral_5m_input_tokens : (u.cache_creation_input_tokens || 0);
  return (u.inference_geo === 'us' ? MODEL_PRICES.usGeo : 1) * ((u.input_tokens || 0) * c[0] + w5 * c[1]
    + (cc.ephemeral_1h_input_tokens || 0) * c[2] + (u.cache_read_input_tokens || 0) * c[3] + (u.output_tokens || 0) * c[4]) / 1e6;
}
// Popisek pro admina: „$0.0142 · 4.1 s“ — čas jen tam, kde ho proxy zapsala (od 2026-09-28, usage.ms).
function costLabel(u) {
  var c = readingCostUsd(u), p = [];
  if (c != null) p.push('$' + c.toFixed(4));
  if (u && u.ms != null) p.push((u.ms / 1000).toFixed(1) + ' s');
  return p.join(' · ');
}


// ─── ZNAČKY ÚČTŮ (owner 2026-10-19, DECISIONS 2026-10-19 (8)) ───────────────────────────────────────────────────────────────────
// Kámen z RUNE_SVGS (bez runy — první path je kámen) + symbol na středu jeho skutečného obrysu: Visitor prázdný Blank · Rune Seeker plamen
// v Isa · Rune Walker stezka v Othila · Rune Wanderer hory s ptákem v Uruz. Symboly jsou zastávky na cestě, ne hodnosti (žádné hvězdy ani
// koruny). Kresby CODE-read (docs/nahledy/2026-10-19-symboly-uctu-a-zalozek.html). JEDINÉ místo: okno v appce i web therunekeeper.com čtou
// odtud (CODE-web 2026-10-19 — do té doby měl tvary opsané v náhledu). Pohyb (plamen, stezka, pták) jen u „you are here“ — třída .zivy,
// CSS v runar-reader.css; bez animací (prefers-reduced-motion) v klidu.
var _ZN_STEZKA = { x0: 8, x1: 28, A: 5.2, k: 2.1, w: 3.4, f: 2.4 };
// Stezka (varianta B, owner „B. jen ten jeden“): vyplněná zužující se čára z levého dolního rohu k obzoru; ph = fáze vlnění.
function _stezkaUctu(ph) {
  var T = _ZN_STEZKA, L = [], R = [];
  for (var i = 0; i <= 56; i++) {
    var u = i / 56, y = 6 + 32 * Math.pow(1 - u, T.k), A = T.A * Math.pow(1 - u, 1.2) + 0.4;
    var x = T.x0 + (T.x1 - T.x0) * Math.pow(u, 0.8) + A * Math.sin(u * T.f * Math.PI + (ph || 0));
    var w = T.w * Math.pow(1 - u, 1.3) + 0.45;
    L.push([x - w / 2, y]); R.push([x + w / 2, y]);
  }
  var p = L.concat(R.reverse());
  return 'M' + p.map(function (q) { return q[0].toFixed(2) + ' ' + q[1].toFixed(2); }).join(' L') + 'Z';
}
var ZNACKY_UCTU = {
  free_trial:  { kamen: 'Blank',  sym: '', vel: 0 },
  rune_seeker: { kamen: 'Isa',    vel: 7.2,
    sym: '<path class="zn-fl" d="M20 36C12 36 8.5 30 10.5 24c1.6-4.6 5.6-6.4 6.2-12 3.4 2.4 4.6 6 3.8 9.4 2.6-1.6 3.6-4.8 3-8 5.6 4.4 7.6 11 5.6 16.6C27.6 33.6 24.4 36 20 36z"/>'
       + '<path class="zn-fl2" d="M20 33c-3.2 0-4.8-2.6-4-5.2.7-2 2.6-2.8 2.9-5.2 2.4 1.6 3.8 3.8 3.4 6.4-.3 2.2-1 4-2.3 4z"/>' },
  // strom (2026-10-20, owner „vedle cesty stromy … možná se tam vejde jen jeden“): smrček vpravo dole u začátku stezky — blízko, proto větší
  standard:    { kamen: 'Othila', vel: 11, vypln: true, stezka: true,
    strom: '<path class="zn-strom" d="M31 21 27.4 26.4h2l-3.2 4.4h2.2l-3.4 5h4.3V38h1.4v-2.2h4.3l-3.4-5h2.2l-3.2-4.4h2z"/>' },
  premium:     { kamen: 'Uruz',   vel: 8.6,
    sym: '<path d="M2 30 12 16l5 6 6-9 15 17"/><g class="zn-ptak"><path class="zn-kridla" d="M21 7q1.6-1.8 3.2 0q1.6-1.8 3.2 0"/></g>' },
};
// SVG kamene účtu (řetězec). Po vložení do stránky zavolej kamenUctuVystred — symbol se centruje na obrys (getBBox jde až v DOM).
function kamenUctuSvg(id) {
  var u = ZNACKY_UCTU[id] || ZNACKY_UCTU.free_trial, sd = (typeof RUNE_SVGS !== 'undefined') && RUNE_SVGS[u.kamen];
  if (!sd) return '';
  var kamen = sd.paths.match(/<path[^>]*>/)[0];
  var sym = u.stezka ? '<path class="zn-stezka" d="' + _stezkaUctu(0) + '"/>' + (u.strom || '') : u.sym;
  var g = sym ? '<g class="zn-sym" ' + (u.vypln ? 'fill="#D6A85C" stroke="none"' : 'fill="none" stroke="#D6A85C" stroke-linecap="round" stroke-linejoin="round"')
    + '>' + sym + '</g>' : '';
  return '<svg class="kamen-uctu" viewBox="' + sd.vb + '" data-ucet="' + id + '" aria-hidden="true">' + kamen + g + '</svg>';
}
// Vystředí symboly všech kamenů v root; zivyId = účet „you are here“ (pohyb), jinak všechny v klidu. Čára 0,38 jednotky kamene.
function kamenUctuVystred(root, zivyId) {
  var klid = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  (root || document).querySelectorAll('svg.kamen-uctu').forEach(function (svg) {
    var id = svg.getAttribute('data-ucet'), u = ZNACKY_UCTU[id], sg = svg.querySelector('.zn-sym');
    svg.classList.toggle('zivy', id === zivyId && !klid);
    svg.classList.toggle('here', id === zivyId);   // 2026-10-20: záře kamene „you are here“ i bez animací a u prázdného kamene (CODE-read)
    if (!sg || !u) return;
    var kb = svg.firstElementChild.getBBox(), cx = kb.x + kb.width / 2, cy = kb.y + kb.height / 2, b = sg.getBBox();
    var m = Math.max(b.width, b.height); if (!m) return;
    var sc = u.vel / m;
    sg.setAttribute('transform', 'translate(' + (cx - sc * (b.x + b.width / 2)).toFixed(3) + ' ' + (cy - sc * (b.y + b.height / 2)).toFixed(3) + ') scale(' + sc.toFixed(4) + ')');
    if (!u.vypln) sg.setAttribute('stroke-width', (0.38 / sc).toFixed(2));
    if (u.stezka && svg.classList.contains('zivy')) _stezkaSpust(svg);
  });
}
// Stezka se vlní přepočtem tvaru (vlnění nejde udělat jen CSS); smyčka skončí, když kámen zmizí ze stránky nebo přestane být živý.
function _stezkaSpust(svg) {
  var p = svg.querySelector('.zn-stezka'), t0 = null;
  if (!p || svg._stezkaBezi) return;
  svg._stezkaBezi = true;
  (function krok(ts) {
    if (!svg.isConnected || !svg.classList.contains('zivy')) { svg._stezkaBezi = false; return; }
    if (ts) { if (!t0) t0 = ts; p.setAttribute('d', _stezkaUctu(Math.sin((ts - t0) / 1400) * 0.5)); }
    requestAnimationFrame(krok);
  })();
}
// Klepnutí na kámen účtu ho na chvíli oživí — owner 2026-10-21: „při kliknutí na runu účtu … na pár vteřin, třeba 5 s, rozanimoval,
// jak umí, aby šlo vidět, že to něco dělá“. Kámen „you are here“ žije pořád (nic se nemění); prázdný kámen Visitora pohyb nemá;
// bez animací (prefers-reduced-motion) v klidu. Jedno místo — okno v appce i web mohou volat totéž.
function kamenUctuOziv(svg, ms) {
  if (!svg || svg.classList.contains('zivy')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var u = ZNACKY_UCTU[svg.getAttribute('data-ucet')];
  if (!u || !(u.sym || u.stezka)) return;
  svg.classList.add('zivy');
  if (u.stezka) _stezkaSpust(svg);
  clearTimeout(svg._ozivT);
  svg._ozivT = setTimeout(function () { svg.classList.remove('zivy'); }, ms || 5000);
}

// ── PROUŽEK POD HERO (#hero-down) — od 2026-12-26 jen web therunekeeper.com; appka má pohyb do stran (runar-pohyb.js) ─────────────
// Od 2026-10-26 tady, ne v runar-app.js: web načítá jen runar-utils.js (owner 2026-10-26 přes CODE-web: „chci pro therunekeeper.com
// mobil stejnou lištu s posuvníkem jako je v runar app“). Na stránce bez #hero-down (shrine) posluchač nic nedělá.
// Prvek: <button class="hero-down" id="hero-down" onclick="scrollToReading()">; cíl dolů = hned pod lepkavou .topbar.
// 2026-10-09 (KUKY: „proužek, na který při kliknutí se celá obrazovka posune na runy pod ní… tak aby nebyla potřeba prstem
// posouvat, abych se dostal dolů na čtení“ · druhé kolo: „když ho použiji a skočí dolů, tak na druhé straně by měla být šipka
// nahoru a při kliknutí najet zase zpět k Rúnarovi“). Proužek (#hero-down) je JEDEN a otáčí se: dokud stojí pod lištou níž na
// obrazovce, ukazuje dolů a sjede tak, že zůstane hned pod lepící horní lištou (.topbar) nad záložkami čtení; jakmile je u lišty
// nebo nad ní, ukazuje nahoru a vrátí stránku k Rúnarovi (začátek). Bez animace, když si ji člověk vypnul.
function _heroDownNahoru() {
  var p = document.getElementById('hero-down');
  if (!p) return false;
  var lista = document.querySelector('.topbar');
  return p.getBoundingClientRect().top <= (lista ? lista.offsetHeight : 0) + 4;
}
function _heroDownStav() {
  var p = document.getElementById('hero-down');
  if (!p) return;
  var nahoru = _heroDownNahoru();
  if (p.classList.contains('nahoru') === nahoru) return;
  p.classList.toggle('nahoru', nahoru);
  p.setAttribute('aria-label', t(nahoru ? 'hero_up_aria' : 'hero_down_aria'));
}
function scrollToReading() {
  var p = document.getElementById('hero-down');
  if (!p) return;
  var lista = document.querySelector('.topbar');
  var cil = _heroDownNahoru() ? 0 : p.getBoundingClientRect().top + window.pageYOffset - (lista ? lista.offsetHeight : 0);
  var bezPohybu = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, cil), behavior: bezPohybu ? 'auto' : 'smooth' });
}
var _heroDownRaf = 0;
// Jen ve skutečném prohlížeči: utils načítají i kontroly v sandboxu Node, kde window nemá addEventListener (smoke 2026-10-26).
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') window.addEventListener('scroll', function () {
  if (_heroDownRaf) return;
  _heroDownRaf = requestAnimationFrame(function () { _heroDownRaf = 0; _heroDownStav(); });
}, { passive: true });

// ─── Nahrávka hlasu pro přehrávač (2026-12-27) ─────────────────
// elevenlabs-proxy vrací nový hlas přímo v odpovědi (data:audio/mpeg;base64,…), uložený jako podepsanou adresu v úložišti. JEDINÉ místo pro
// čtení, deník i runu dne. Nový hlas se rozloží tady a NEJDE přes fetch(): ten na data: zakazuje Content-Security-Policy ostré adresy
// (hosting/_headers, connect-src), takže od přechodu na Cloudflare 23. 12. hlas nehrál, i když ho server vyrobil (hlášení 5e52b27a).
async function hlasBlob(adresa) {
  var m = /^data:([^;,]+);base64,/.exec(adresa);
  if (m) {
    var bin = atob(adresa.slice(m[0].length)), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return new Blob([b], { type: m[1] });
  }
  var r = await fetch(adresa, { signal: casovyStrop(60000) });
  if (!r.ok) throw new Error('voice file ' + r.status);   // vypršelá adresa vrací text chyby, ten do přehrávače nepatří
  return r.blob();
}

// ─── Čekání na model (2026-11-16) ─────────────────────────────
// Jen reader (znackaSvg je v runar-znacka.js, načte se po utils — volá se až za běhu). Shrine to nevolá.
var MOTTA_CEKANI = ['motto_image', 'motto_mirror', 'motto_paths'];
function _loadingMotto() {   // heslo zrcadla pod čekáním — čtení i runa dne (runar-runa-dne.js)
  return t(MOTTA_CEKANI[Math.floor(Math.random() * MOTTA_CEKANI.length)]);
}
// Komponenta čekání na model jako HTML — JEDINÉ místo pro čekání skládané v JS (runa dne, strom, rozbor jména); čtení ji má
// v runar-reader.html (#reading-loading), soupis komponent a pravidlo E v scripts/verify_komponenty.js. 2026-11-16 (hlášení 64005ae3).
// Přepnutí jazyka během čekání (updateUIText): texty čekání do té doby zůstaly v původním jazyce, dokud nepřišla odpověď (2026-12-30).
function _cekaniJazyk() {
  document.querySelectorAll('.whispers-loading-inner').forEach(function (e) {
    var m = e.querySelector('.reading-loading-motto');
    var l = e.querySelector('.whispers-loading-label'); if (l && l.textContent) l.textContent = t('reading_loading');
    if (m && m.textContent && !MOTTA_CEKANI.some(function (k) { return t(k) === m.textContent; })) m.textContent = _loadingMotto();   // updateUIText chodí i beze změny jazyka
  });
}
// Čtečka obrazovky (2027-01-01): řekne, že se čeká, a přečte text, který se na obrazovce objevil sám. Do té doby mlčela a kdo nevidí, nevěděl, že
// čtení dorazilo. Místo stojí v runar-reader.html od začátku (přidané až s textem by čtečka přešla); pauza, ať ohlásí i tentýž text podruhé.
var _ohlasT = 0;
function ohlas(text) {
  var e = document.getElementById('sr-say'); if (!e) return;
  clearTimeout(_ohlasT); e.textContent = '';
  _ohlasT = setTimeout(function () { e.textContent = text || ''; }, 120);
}
// sKamenem = nad čekáním stojí tažená runa a světlo nese ona (runaTemaHtml, ceka); bez ní nese světlo značka ᚱ (owner 2027-01-01, W-57)
function _cekaniHtml(sKamenem) {
  return '<div class="whispers-loading-inner">' + (sKamenem ? '' : '<span class="whispers-loading-star">' + znackaSvg({ svetlo: true }) + '</span>')
    + '<div class="whispers-loading-label">' + escapeHtml(t('reading_loading')) + '</div>'
    + '<div class="reading-loading-motto">' + escapeHtml(_loadingMotto()) + '</div></div>';
}
