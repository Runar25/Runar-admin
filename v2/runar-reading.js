// ═══════════════════════════════════════════════════════
// RÚNAR · READING
// Core reading flow: prompt builder, generate, stream, reader UI,
// main audio player (cap), voice generation.
// Depends on globals: lang, currentUser, userTier, readerUser,
//   readerRune, readerTexts, activeChar, corrections, sb,
//   RUNAR_MODES, READING_ANGLES, READING_ANGLES_IS, DELAY_SCROLL
// Depends on functions: t(), callProxy(), buildSysPrompt(), stream(),
//   shouldUseCredit(), canUseVoice(), syncFreeBalance(),
//   loadJournal(), updateAuthUI(), setSt(), showToast(), EL_PROXY
// (2026-10-09: checkStaticAudio, elVoiceId, elModel, EL_VOICE_SETTINGS ze seznamu pryč — tenhle soubor je nevolá; hlas a model
//  volí server, elevenlabs-proxy.)
// (2026-10-10: pryč i FREE_TRIAL_LIMIT, DELAY_TRIAL_END, incTrialCount, getTrialCount (zkušební počítadlo odstraněno,
//  runar-app.js u konstant) a FREE_REGISTERED_LIMIT, DELAY_ERROR_RESET, getCorrPrompt — tenhle soubor je nečte; korekce
//  skládají buildery v runar-character.js. READING_ANGLES(_IS) bydlí v runar-utils.js.)
// ═══════════════════════════════════════════════════════

// ─── READING CORE ────────────────────────────────────────

// ─── PURE PROMPT BUILDER ─────────────────────────────────────
// Receives everything as parameters — no globals read.
// Returns the full prompt string for _generateReading().
// Fáze A — segmentovaný výstup: parse JSON [{rune,text}]. Fallback: když to není JSON, ber celý text jako jedno čtení.
// 2026-09-28: `_lastDeeper` pryč — `deeper_meaning` žádný prompt nežádá a hodnota se nikde nečetla.
var _lastSegs = [];  // Fáze B1: per-rune [{rune,text}] segments of the last reading (tap highlight)
// Runove OBJEKTY posledniho cteni (single i spread). Napoveda i Ask prompt potrebuji vedet,
// KTERE runy padly — a to `_lastSegs` neumi: jeho jmena psal model do JSON, takze porovnani
// se zivotni runou by viselo na jeho pravopisu. Plni se tam, kde `_lastSegs` (2026-09-10).
var _lastDrawn = [];

// ─── GPT-6 SOL: ROZBOR ČTENÍ (jen admin, KUKY 2026-09-23) ─────────────────────────────
// Owner dosud kopíroval čtení a Ask ručně do chatu s GPT a nechal si ho rozebrat. Tlačítko pošle totéž
// jedním klikem: PŘESNÝ systémový prompt a PŘESNÉ zadání, se kterým čtení vzniklo (_lastGen — bez nich
// GPT nevidí, jaký obraz a úhel Rúnar dostal, a nepozná opsanou větu ze zadání), hotový text a výměny v Asku.
// Jen vlastní čtení v adminově session: cizí čtení k OpenAI nejdou (RUNAR_PRIVACY.md — OpenAI není uvedený
// zpracovatel). Odpověď je česky, protože ji čte owner.
// 2026-09-27 (BACKLOG „Obraz se může zopakovat napříč zařízeními“): obraz z POSLEDNÍHO čtení téže runy z deníku → _imgServerLast
// (character.js), _seasonalImagery ho vyřadí z losu. Sáček a „poslední obraz“ jsou dál v localStorage (per zařízení) — tohle je
// jen pojistka napříč zařízeními. Nikdy nezdrží čtení: při chybě nebo po 1,5 s se jede bez ní (jako dřív).
async function _loadServerLastImage(drawn) {
  _imgServerLast = {};
  if (!currentUser || typeof sb === 'undefined' || !sb || !drawn || !drawn.n) return;
  try {
    var dotaz = sb.from('readings').select('prompt_draws').eq('user_id', currentUser.id).eq('rune_name', drawn.n)
      .order('drawn_at', { ascending: false }).limit(1);
    var res = await Promise.race([dotaz, new Promise(function (ok) { setTimeout(function () { ok(null); }, 1500); })]);
    var row = res && !res.error && res.data && res.data[0];
    var img = row && row.prompt_draws && row.prompt_draws.image;
    if (img) _imgServerLast[drawn.n] = _imgNorm(img);
  } catch (e) {}
}
var _lastGen = null;   // { sys, prompt, lang, kind } posledního vygenerovaného čtení
var _askLog = [];      // [{ q, a, lang }] výměny v Asku k tomuto čtení — od 2026-10-04 předchozí výměna pro další Ask (_askBuild)
// 2026-10-09: rozbor čtení modelem GPT (tlačítko „GPT-6 luna“, edge fn gpt-review) ZRUŠEN 2026-10-09 (KUKY „Lunu už nepoužívám… zrušit úplně“). Rubrika, payload a tlačítko
// žijí v gitu (naposledy commit 893a622), návrat jen očištěný (§26).
// ─── Opus 5 jako čtecí engine (jen admin) — od 2026-10-09 čtou všichni přes GPT-6 sol ─────────────
// 2026-09-24 – 2026-10-08 opačně: přepínač zapínal sol (test, DECISIONS 2026-09-24 (17)). Od 2026-10-09 (KUKY „začínáme
// používat výhradně GPT sol 6 pro čtení. Opus 5 bude přepínač pro adminy“, DECISIONS 2026-10-09 (13)) čte sol každý a
// přepínač vrací adminovi Opus 5 — u všech čtení i Asku, životní runy a rozboru jména.
// Volba žije v localStorage (jen tenhle prohlížeč); READ_ENGINE čtou buildery i callProxy. Ne-admin = vždy sol,
// i kdyby v localStorage něco zůstalo. Server Opus stejně pustí jen adminovi — tohle je pohodlí, ne brána.
// Klíč 'runar_engine' zůstal; hodnota 'sol' z doby testu teď znamená totéž co prázdná (sol).
function _paintOpusToggle() {
  var box = document.getElementById('opus-toggle'), cb = document.getElementById('opus-toggle-cb');
  var admin = !!(currentUser && isAdmin(currentUser.email));
  var on = false;
  if (admin) { try { on = localStorage.getItem('runar_engine') === 'opus'; } catch (e) {} }
  READ_ENGINE = on ? 'opus' : 'sol';
  if (box) box.style.display = admin ? 'flex' : 'none';
  if (cb) cb.checked = on;
}
function toggleOpus(on) {
  if (!(currentUser && isAdmin(currentUser.email))) return;
  try { localStorage.setItem('runar_engine', on ? 'opus' : ''); } catch (e) {}
  _paintOpusToggle();
}
// ─── Výběr obrazu pro admina (2026-10-06, KUKY „přidej výběr obrazu pro admina“) ────────────────────
// Proč a jak se volba použije: komentář u IMG_PIN v runar-character.js. Volba je per runa v localStorage ('runar_img_pin')
// a platí, dokud ji admin nevrátí na „náhodně“ — i ve spreadech, kde ta runa padne. Ne-admin = vždy los (IMG_PIN null).
function _imgPinMapa() { try { return JSON.parse(localStorage.getItem('runar_img_pin') || '{}') || {}; } catch (e) { return {}; } }
function _paintImgPin() {
  var box = document.getElementById('img-pin'), si = document.getElementById('img-pin-img'), sv = document.getElementById('img-pin-vyz');
  var admin = !!(currentUser && isAdmin(currentUser.email));
  IMG_PIN = admin ? _imgPinMapa() : null;
  if (!box) return;
  if (!admin || !readerRune) { box.style.display = 'none'; return; }
  var runa = readerRune.n, isIs = lang === 'is';
  var rows = RUNE_IMAGES.filter(function (row) { return row[0] === runa && !_imgVypnuto(row); });   // vypnuté (IMG_VYPNUTE) se nenabízí
  var p = IMG_PIN[runa] || {}, row = null;
  for (var i = 0; i < rows.length; i++) if (_imgId(rows[i]) === p.img) row = rows[i];
  var zkr = function (s) { s = String(s || ''); return s.length > 64 ? s.slice(0, 64) + '…' : s; };
  // Ve výběru jsou VŠECHNY obrazy runy, i mimo sezónu (volba sezónu přeskočí). 2026-10-06 (KUKY „chtěl bych tam mít i ty mimo
  // sezónní obrazy“): byly tam, ale jen s kódem „cold/bright“ → čitelná sezóna a značka, který obraz teď los nenabídne.
  var ted = _seasonBucket(new Date().getMonth() + 1);
  var sezona = function (x) {
    var lbl = x[1] === 'cold' ? t('img_pin_cold') : x[1] === 'bright' ? t('img_pin_bright') : '';
    var mimo = IMG_SVATKY[x[1]] ? !_svatekOkno(x[1]) : (RUNE_IMG_SEASONS[x[1]] || RUNE_IMG_SEASONS.any).indexOf(ted) === -1;   // sváteční obraz: jen kolem svátku
    return (lbl ? ' · ' + lbl : '') + (mimo ? ' · ' + t('img_pin_offseason') : '');
  };
  if (si) {
    var moznost = function (x) {
      var id = _imgId(x);
      return '<option value="' + escapeHtml(id) + '"' + (row && _imgId(row) === id ? ' selected' : '') + '>' +
        escapeHtml((x[11] ? _imgStitek(x) + ' · ' : '') + zkr(isIs ? x[2] : x[3]) + sezona(x)) + '</option>';   // P22: sféra na začátku (owner „co testuju“)
    };
    // 2026-12-08: obrazy po sférách — nadpis „S4 · jméno (kolik obrazů)“, pod ním S4.1, S4.2; obrazy bez sféry nahoře jako dřív
    var sfery = rows.map(function (x) { return x[11] || ''; }).filter(function (s, i, a) { return s && a.indexOf(s) === i; }).sort();
    si.innerHTML = '<option value="">— ' + escapeHtml(t('img_pin_random')) + ' —</option>' +
      rows.filter(function (x) { return !x[11]; }).map(moznost).join('') +
      sfery.map(function (s) {
        var jeji = rows.filter(function (x) { return x[11] === s; }), jm = _sferaJmeno(runa, s, lang);
        return '<optgroup label="' + escapeHtml(s + (jm ? ' · ' + jm : '') + ' (' + jeji.length + ')') + '">' + jeji.map(moznost).join('') + '</optgroup>';
      }).join('');
  }
  var alt = row ? String(row[isIs ? 4 : 5] || '').split('|') : [];
  if (sv) {
    sv.style.display = alt.length > 1 ? '' : 'none';
    sv.innerHTML = '<option value="">' + escapeHtml(t('img_pin_vyz_auto')) + '</option>' + alt.map(function (a, i) {
      return '<option value="' + i + '"' + (String(p.vyz) === String(i) ? ' selected' : '') + '>' + escapeHtml(a.trim()) + '</option>';
    }).join('');
  }
  box.style.display = 'flex';
}
function setImgPin() {
  if (!(currentUser && isAdmin(currentUser.email)) || !readerRune) return;
  var si = document.getElementById('img-pin-img'), sv = document.getElementById('img-pin-vyz');
  var m = _imgPinMapa(), img = si ? si.value : '';
  if (img) m[readerRune.n] = { img: img, vyz: (m[readerRune.n] && m[readerRune.n].img === img && sv) ? sv.value : '' };
  else delete m[readerRune.n];
  try { localStorage.setItem('runar_img_pin', JSON.stringify(m)); } catch (e) {}
  _paintImgPin();
}
// Co si prompt vylosoval + značka, že obraz zvolil admin (los to nebyl — databáze čtení ho označí 📌).
// + recept (2026-10-23, krok 4): kusy = jména kusů promptu v pořadí (_skladba) — spolu s losy výš přesně to, z čeho čtení vzniklo.
function _drawsSPinem(prompt, lang, kusy) {
  var d = _promptDraws(prompt, lang);
  if (d && typeof _imgPinPouzit !== 'undefined' && _imgPinPouzit) d.pin = 1;
  if (d && kusy && kusy.length) d.kusy = kusy;
  return d;
}
// ─── Složení čtení pro report (jen admin, 2026-09-25) ───────────────────────────────────
// KUKY (report 08:41): „líbilo by se mi vidět v reportu jen pro adminy, z čeho se to čtení složilo“. Čte se zpětně
// z hotového promptu (_promptDraws — tentýž zápis, který jde do DB), takže je to přesně to, co model dostal.
// Štítky anglicky: čtou ho oba admini (owner i Sigrún); je to meta, ne text pro uživatele.
// Zadání po větách pro READING COMPOSITION (2026-12-05, owner přes CODE-read: „v reportech potřebuju vidět, co přesně jde do čtení, tak
// abych mohl vidět, proč to asi zní tak, jak to zní“). Řádky se BEROU ze zadání (u admina serverové, prompt_admin), neskládají se znovu
// z dat — owner vidí přesně to, co model dostal. Každý řádek stojí právě jednou: v první skupině, na kterou sedí, jinak ve „rest“ v pořadí
// zadání. Skupiny poznává podle začátku řádku a podle dat, ze kterých řádek vzniká (konce ENDING_*, věta sféry SFERY_RUN, plán
// SFERY_VETY_POKYN, NAME_PLACEMENTS). Spready nemají věty 1–4 — u nich skoro vše stojí ve „rest“.
function _zadaniPoVetach(p, L) {
  var isIs = L === 'is';
  var radky = String(p || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
  if (!radky.length) return [];
  var zac = function (pool) { return (pool || []).map(function (x) { return String(x).split('{')[0].trim(); }).filter(function (x) { return x.length > 12; }); };
  var ma = function (l, kusy) { return kusy.some(function (k) { return l.indexOf(k) !== -1; }); };
  var KONCE = zac(isIs ? ENDING_OPEN_IS.concat(ENDING_HEAVY_IS) : ENDING_OPEN.concat(ENDING_HEAVY));
  if (typeof SFERY_RUN !== 'undefined') Object.keys(SFERY_RUN).forEach(function (r) { Object.keys(SFERY_RUN[r]).forEach(function (sf) {
    var k = SFERY_RUN[r][sf].konec; if (k && k[isIs ? 'is' : 'en']) KONCE.push(k[isIs ? 'is' : 'en']); }); });
  var JMENO = isIs ? NAME_PLACEMENTS_IS : NAME_PLACEMENTS;
  var SK = [
    ['rune and focus', function (l) { return /^(DRAWN RUNE|DREGNA RÚNIN)\b/.test(l); }],
    ['sentences 1–4 — the finished reading, word for word', function (l) { return l === SFERY_VETY_POKYN.en || /^TEXT — /.test(l); }],
    ['sentence 1 — opening, the picture', function (l) { return /^(READING ANGLE|SJÓNARHORN)\b/.test(l) || /^(IMAGE|MYND) — /.test(l); }],
    ['sentence 2 — the meaning', function (l) { return /^(THE ESSENCE LINE|KJARNALÍNAN)\b/.test(l); }],
    ['sentence 3', function (l) { return /^(The reading is for|Þessi lestur snýst um)\b/.test(l); }],
    ['sentence 4 — the ending', function (l) { return ma(l, KONCE); }],
    ['name', function (l) { return JMENO.some(function (x) { var c = x.split('{name}'); return l.indexOf(c[0].trim()) === 0 && l.indexOf(c[1].trim()) !== -1; }); }],
    ['thought ✦', function (l) { return /^(AFTER THE READING|Á EFTIR LESTRINUM)\b/.test(l); }],
  ];
  var sk = SK.map(function (x) { return { jm: x[0], radky: [] }; }), zbytek = { jm: 'rest of the prompt, in order', radky: [] };
  radky.forEach(function (l) {
    for (var i = 0; i < SK.length; i++) if (SK[i][1](l)) { sk[i].radky.push(l); return; }
    zbytek.radky.push(l);
  });
  return sk.concat([zbytek]).filter(function (g) { return g.radky.length; });
}
// Vstupy čtení pro READING COMPOSITION (2026-12-05, hlášení 519f6d22) — kopie v okamžiku čtení, ne odkaz na readerUser.
function _vstupCteni(u) {
  u = u || {};
  return { area: u.area || '', seeking: u.seeking || '', intention: u.intention || '', question: u.question || '',
    name: (typeof _skutecneJmeno === 'function' && _skutecneJmeno(u.name)) ? u.name : '', mode: _readingMode,
    lifeRune: (u.lifeRune && u.lifeRune.n) || '' };
}
function _slozeniCteni() {
  if (!_lastGen || !(currentUser && isAdmin(currentUser.email))) return '';
  var L = _lastGen.lang, isIs = L === 'is', d = _lastGen.draws || _promptDraws(_lastGen.prompt, L) || {};   // F3b: los serveru
  var out = ['[READING COMPOSITION — admin]',
    'model: ' + (_lastGen.model || '?') + ' · prompt ' + RUNAR_PROMPT_VERSION + ' · ' + _lastGen.kind + ' · ' + L];
  if (_lastGen.usage && costLabel(_lastGen.usage)) out.push('cost: ' + costLabel(_lastGen.usage));   // 2026-09-29
  // id čtení = spojka report ↔ čtení v DB, 2026-09-25 (do 2026-10-09 i ↔ rozbor GPT v tabulce gpt_reviews — rozbor zrušen, data zůstala)
  if (_lastReadingId) out.push('reading id: ' + _lastReadingId);
  // 2026-12-05 (hlášení 519f6d22 „Je v reading composition vypsáno vše, co jsem pro toto čtení zadával?“): vstupy člověka v okamžiku
  // čtení (pilulky se mezitím můžou přepnout) a kam los poslal jméno (draws.jmeno — ze serverového losu, ne z textu prohlížeče).
  var v = _lastGen.vstup;
  if (v) {
    out.push('inputs: area: ' + (v.area || '—') + ' · seeking: ' + (v.seeking || '—') + ' · intention: ' + (v.intention || '—')
      + ' · question: ' + (v.question ? '"' + v.question + '"' : '—') + ' · for: ' + (v.mode === 'someone' ? 'someone else' : 'myself')
      + ' · life rune: ' + (v.lifeRune || '—'));
    out.push('name: ' + (v.name ? v.name + ' · placement: ' + (['in the middle', 'late, near the close', 'not used this time'][d.jmeno] || 'unknown') : '— (no name instruction)'));
  }
  var ang = isIs ? READING_ANGLES_IS : READING_ANGLES;
  if (typeof d.angle === 'number') out.push('angle: ' + ang[d.angle]);
  if (d.image) out.push('image: ' + d.image + (d.place ? ' (place: ' + d.place + ')' : ''));
  // 2026-12-05 (CODE-read, §19.2): pin na obraz, který je vypnutý (IMG_VYPNUTE) nebo z banky zmizel, los tiše přeskočí a výběr ukáže
  // „náhodně“ — admin by testoval jiný obraz, než si myslí. Výběr vypnuté obrazy nenabízí; tohle chytá pin uložený DŘÍV, než obraz
  // vypnuli nebo odebrali (2026-12-05 Fehu: vědro a kráva pryč).
  var pinM = (typeof _imgPinMapa === 'function') ? _imgPinMapa() : {};
  ((_hdr && _hdr.runes) || (readerRune ? [readerRune] : [])).forEach(function (r) {
    var pid = r && pinM[r.n] && pinM[r.n].img;
    if (!pid || typeof RUNE_IMAGES === 'undefined') return;
    var prow = RUNE_IMAGES.filter(function (x) { return x[0] === r.n && _imgId(x) === pid; })[0];
    if (prow && !_imgVypnuto(prow)) return;
    out.push('pinned image for ' + r.n + (prow ? ' is switched off' : ' is no longer in the bank') + ' — drawn instead: ' + (d.image || '?'));
  });
  // P22 2026-12-01 (owner „to stejné platí v reportu, abych viděl, co vidět mám“): sféra obrazu z 12. sloupce RUNE_IMAGES
  if (d.image && typeof RUNE_IMAGES !== 'undefined') {
    var obr = String(d.image).slice(0, 40), sf = RUNE_IMAGES.filter(function (x) { return x[11] && (x[2].slice(0, 40) === obr || x[3].slice(0, 40) === obr); })[0];
    if (sf) out.push('sphere: ' + _imgStitek(sf) + ' (' + (_sferaJmeno(sf[0], sf[11], 'en') || sf[5]) + ')');
  }
  // 2026-12-23: stálé čtení (SFERY_VETY) — owner musí vědět, co testuje a co text nemění
  if (d.vety) out.push('finished reading: ' + d.vety + ' (' + d.vety_runa + ') · written in advance, word for word · sentence 2 ' + (d.vety_jmeno ? 'with' : 'without')
    + ' the rune name · area, seeking, intention and name do not change it');
  // P22 2026-12-02: co sféra v tomhle čtení řídila (SFERY_RUN) — úhel z její sady, věta konce, zdroj ✦
  var sfR = d.sfera && typeof SFERY_RUN !== 'undefined' && SFERY_RUN[d.sfera_runa] && SFERY_RUN[d.sfera_runa][d.sfera];
  if (sfR) out.push('sphere steering: angle from the ' + d.sfera + ' set · ending line: ' + sfR.konec[isIs ? 'is' : 'en']
    + ' · thought source: ' + (d.sfera_mysl ? d.sfera_mysl + ' (sphere)' : 'Collection'));
  var ai = (typeof _areaIdx === 'function' && readerUser) ? _areaIdx(readerUser.area) : -1;
  if (typeof d.area_face === 'number' && ai >= 0) out.push('area face: ' + AREA_FACES[ai][d.area_face][isIs ? 'is' : 'en'][0]);
  if (d.ending) {
    var tvar = ['one line', 'two possibilities', 'a question', 'tension (both at once)', 'return to their question'][Number(String(d.ending).slice(-1))] || d.ending;
    out.push('ending: ' + tvar + (String(d.ending).indexOf('heavy') === 0 ? ' (heavy — no comfort)' : ''));
  }
  if (d.essence !== undefined) out.push('essence line: ' + (d.essence === 'blank' ? 'Blank' : ['what the rune does', 'the rune named by the meaning in the picture'][d.essence]));
  if (d.kws) out.push('keywords: ' + d.kws);
  out.push('life-rune lens: ' + (d.lens ? 'yes' : 'no'));
  if (_lastGen.kind === 'single') out.push('rune question under the ending: ' + (/grow out of the rune|eiga rót í spurningu/.test(_lastGen.prompt) ? 'yes' : 'no'));
  var zad = _zadaniPoVetach(_lastGen.prompt, L);
  if (zad.length) {
    out.push('', 'WHAT THE MODEL WAS TOLD — word for word, by the sentence each line steers (' + (_lastGen.promptServer ? 'server prompt' : 'browser prompt — the server draws its own, may differ') + '):');
    zad.forEach(function (g) { out.push('· ' + g.jm + ':'); g.radky.forEach(function (r) { out.push('    ' + r); }); });
  }
  return out.join('\n');
}
// ─── HLAVIČKA ČTENÍ: tažená runa + volby čtení (2026-09-23) ─────────────────────────────
// KUKY 2026-09-23: „vedle vybrané runy by se mělo zobrazit, co si uživatel vybere — AREA, SEEKING,
// INTENTION“ (poprvé v reportu 2026-09-21). Volby se berou jako INDEXY v okamžiku čtení: pilulky
// si člověk mezitím může přepnout pro další čtení, a řádek má říkat, s čím vzniklo TOHLE čtení.
// Popisek se skládá až při kreslení, v aktuálním jazyce — proto přežije přepnutí jazyka.
// Hlavičku kreslí JEN _paintReadingHeader(). Do 2026-09-23 ji updateUIText() při přepnutí jazyka
// přepsal na „✦ RÚNAR SPEAKS“ (single) nebo na jméno výkladu (Kriz/Horseshoe/Yggdrasil) a glyf tažené
// runy zmizel — porušení §14 (updateUIText smí jen statické texty), nalezeno při této práci.
var _hdr = null;   // null = žádné čtení · {lblId, runes, single, cast:{area,seeking,intention}, ceka: text se teprve píše}
var _SPREAD_LBL = { norns: 's3-norns-lbl', kriz: 's5-kriz-lbl', horseshoe: 's7-horseshoe-lbl', yggdrasil: 's9-yggdrasil-lbl' };
function _castIdx(u) {
  var c = {};
  [['area', typeof AREAS === 'undefined' ? null : AREAS],
   ['seeking', typeof SEEKS === 'undefined' ? null : SEEKS],
   ['intention', typeof INTENTIONS === 'undefined' ? null : INTENTIONS]].forEach(function (p) {
    var v = u && u[p[0]], D = p[1];
    if (!v || !D) return;
    var i = (D.en || []).indexOf(v);
    if (i === -1) i = (D.is || []).indexOf(v);
    c[p[0]] = i >= 0 ? i : v;   // mimo seznam (volný text) zůstává, jak je
  });
  return c;
}
function _castLineHtml(cast) {
  if (!cast) return '';
  var casti = [['area', typeof AREAS === 'undefined' ? null : AREAS],
               ['seeking', typeof SEEKS === 'undefined' ? null : SEEKS],
               ['intention', typeof INTENTIONS === 'undefined' ? null : INTENTIONS]].map(function (p) {
    var v = cast[p[0]], D = p[1];
    if (v === undefined || v === null || v === '') return '';
    if (typeof v === 'number') return (D && (D[lang] || D.en || [])[v]) || '';
    return String(v);
  }).filter(Boolean);
  if (!casti.length) return '';
  return '<span class="rlbl-cast">' + casti.map(escapeHtml).join(' · ') + '</span>';
}
// ─── VÝKLAD PŘI HLASU: tvar, svítící kámen a zlatý text (varianta D) ───────────────────────────────────────────────────
// 2026-12-19, owner: „D bych udelal ted pro V2 na vyzkouseni. a C v zaloze, je mozne ze ho pouzijeme pro V4“ (hlášení 7a9be37d;
// náhled docs/nahledy/2026-12-17-vyklad-hlas-tvar.html). Do té doby stála nad textem výkladu řada run a hlas o textu nevěděl.
// Teď: runy v tvaru výkladu (stejné rozmístění jako sloty tahu), za hlasu přilepené pod horní lištou a zmenšené; svítí kámen části,
// kterou hlas čte, pod tvarem stojí její místo (SPREAD_CONFIG positions) a její text se zlatí. Klepnutí na kámen hlas posune k té runě.
// Kde hlas v textu je: od 2026-12-19 (owner „ano, zapni ukládání časů“) podle ČASŮ SLOV, které vrací elevenlabs-proxy (casy,
// _shared/voice_casy.ts); do té doby ODHAD z délky textu (lab docs/eval/2026-12-19-casy-hlasu/: o 0,4–1,0 s napřed). Odhad zůstává
// pro hlas bez časů (starší nahrávka, slova hlasu nesedla na čtení). Klepnutí na runu bez hlasu zlatí text a ukáže význam (runar-rune-popup.js).
var _VT_POZICE = { norns: 'norns', kriz: 'cross', horseshoe: 'horseshoe', yggdrasil: 'yggdrasil' };
function _vtRezim() {
  if (!_hdr || _hdr.single) return null;
  for (var m in _SPREAD_LBL) if (_SPREAD_LBL[m] === _hdr.lblId) return m;
  return null;
}
function _vtHtml(runy) {
  var m = _vtRezim();
  if (!m) return runy.join('<span class="rlbl-sep">·</span>');
  return vyzHtml('<span class="vt vt-' + m + '">' + runy.map(function (g, i) { return '<span class="vt-p vt-p' + (i + 1) + '">' + g + '</span>'; }).join('')
    + '</span>', true) + '<span class="vt-misto" aria-live="polite"></span>';
}
function _vtMisto(i, rezim) {   // rezim jen v deníku, kde výklad není na obrazovce čtení
  var m = rezim || _vtRezim(), c = m && typeof SPREAD_CONFIG !== 'undefined' ? SPREAD_CONFIG[_VT_POZICE[m]] : null;
  var p = c && c.positions ? (c.positions[lang] || c.positions.en || []) : [];
  return p[i] ? (i + 1) + ' · ' + p[i] : '';
}
// začátky částí jako podíl délky hlasu. S časy slov (audio._vtCasy z generateVoice): čas prvního slova části — jen když počet slov
// částí na obrazovce = počet časů (jinak by zlato skočilo ke špatné runě). Bez nich odhad: podíl znaků innerText (hlas ho čte — generateVoice).
function _vtSlov(t) { return String(t || '').split(/\s+/).filter(Boolean).length; }
function _vtZacatky() {
  var out = _hdr && document.getElementById(_hdr.outId);
  if (!out) return [];
  var segs = out.querySelectorAll('.rseg'), z = [], i;
  var a = document.getElementById('cap-a'), c = a && a._vtCasy;
  if (c && c.length && a.duration && isFinite(a.duration)) {
    var n = 0, poc = [];
    for (i = 0; i < segs.length; i++) { poc.push(n); n += _vtSlov(segs[i].textContent); }
    if (n === c.length) return poc.map(function (k) { return Math.min(c[k] / a.duration, 1); });
  }
  var celk = (out.innerText || '').length || 1, pred = 0;
  for (i = 0; i < segs.length; i++) { z.push(pred / celk); pred += segs[i].textContent.length + 1; }
  return z;
}
var _vtAkt = -1;
function _vtUkaz(i, posun) {
  var lbl = _hdr && document.getElementById(_hdr.lblId), out = _hdr && document.getElementById(_hdr.outId);
  if (!lbl || !out) return;
  out.querySelectorAll('.rseg.on').forEach(function (s) { if (+s.getAttribute('data-seg') !== i) s.classList.remove('on'); });
  lbl.querySelectorAll('.rlbl-glyph.seg-active').forEach(function (g) { if (+g.getAttribute('data-seg') !== i) g.classList.remove('seg-active'); });
  var misto = lbl.querySelector('.vt-misto');
  if (misto) misto.textContent = i >= 0 ? _vtMisto(i) : '';
  if (i < 0) return;
  var s = out.querySelector('.rseg[data-seg="' + i + '"]'), g = lbl.querySelector('.rlbl-glyph[data-seg="' + i + '"]');
  if (s) s.classList.add('on');
  if (g) g.classList.add('seg-active');
  if (posun && s) {
    // pod tvar, když drží nahoře; na nízké obrazovce odjíždí s textem (runar-reader.css), tam pod lištu s přehrávačem (2026-12-31)
    var drzi = getComputedStyle(lbl).position === 'sticky';
    var dole = (drzi ? lbl.getBoundingClientRect().bottom : _podListou()) + 12, r = s.getBoundingClientRect();
    if (r.top < dole || r.top > window.innerHeight * 0.62) window.scrollBy({ top: r.top - dole, behavior: 'smooth' });
  }
}
function _vtKrok() {
  var a = document.getElementById('cap-a');
  if (!a || !_vtRezim() || !a.duration || !isFinite(a.duration)) return;
  if (a.paused && !a.currentTime) { _vtKonec(); return; }   // zvuk stojí na začátku (dohrál, nebo ho zavřel křížek pruhu): tvar je zase velký
  var lbl = document.getElementById(_hdr.lblId);
  if (lbl && !lbl.classList.contains('vt-hraje')) { if (lbl.querySelector('.vyz-ote')) vyznamZavri(); lbl.classList.add('vt-hraje'); }
  _vtBezi(!a.paused);
  if (a.paused) return;
  var z = _vtZacatky(), f = a.currentTime / a.duration, i = -1;
  for (var k = 0; k < z.length; k++) if (f >= z[k]) i = k;
  var zmena = i !== _vtAkt;
  _vtAkt = i;
  _vtUkaz(i, zmena);
}
function _vtKonec() {
  _vtAkt = -1;
  _vtBezi(false);
  document.querySelectorAll('.vt-lepi.vt-hraje').forEach(_vtNarust);
  if (_vtRezim()) _vtUkaz(-1, false);
}
// Tvar výkladu drží nahoře, jen když hlas opravdu hraje (owner 2026-12-30, T-46: bez hlasu bral u devíti run půl obrazovky). Pauza ho pustí.
function _vtBezi(ano) {
  var lbl = _hdr && document.getElementById(_hdr.lblId);
  document.querySelectorAll('.vt-lepi').forEach(function (l) { l.classList.toggle('vt-bezi', ano && l === lbl); });
  _vtDrzi();
}
// Po hlasu se tvar vrátí na plnou velikost. Je-li nad obrazovkou, povyrostl by a text pod ním by uskočil (Safari si místo v textu samo nedrží):
// zvětší se naráz a stránka se posune o totéž.
function _vtNarust(l) {
  var pryc = l.getBoundingClientRect().bottom < (parseFloat(getComputedStyle(l).top) || 0), k = document.documentElement;
  if (!pryc) { l.classList.remove('vt-hraje'); return; }
  var v0 = l.offsetHeight, misto = l.querySelector('.vt-misto');
  k.style.overflowAnchor = 'none'; l.classList.add('vt-hned'); l.classList.remove('vt-hraje'); if (misto) misto.textContent = '';
  window.scrollBy(0, l.offsetHeight - v0);
  setTimeout(function () { l.classList.remove('vt-hned'); k.style.overflowAnchor = ''; }, 60);
}
function _vtNapoj(a) {
  if (!a || a._vtNapojeno) return;
  a._vtNapojeno = true;
  a.addEventListener('timeupdate', _vtKrok);
  a.addEventListener('play', _vtKrok);
  a.addEventListener('pause', _vtKrok);
  a.addEventListener('ended', _vtKonec);
  a.addEventListener('emptied', _vtKonec);
}
// přilepení pod horní lištu a řádek se šipkou (výšku drží _navVyska v runar-pohyb.js)
function _vtLepi(el) { el.style.top = 'var(--pod-listou, 76px)'; }
// Podklad má tvar výkladu jen, dokud je přilepený a text pod ním projíždí (.vt-drzi); v klidu žádný, jako ostatní stránky (owner 2026-12-27)
function _vtDrzi() {
  document.querySelectorAll('.vt-lepi').forEach(function (l) {
    var r = l.getBoundingClientRect();
    if (r.height) l.classList.toggle('vt-drzi', l.classList.contains('vt-bezi') && r.top <= (parseFloat(getComputedStyle(l).top) || 0) + 1);
  });
}
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') window.addEventListener('scroll', _vtDrzi, { passive: true });
// jen v prohlížeči: kontroly (verify_ask_hints.js aj.) načítají tenhle soubor se zástupným document bez addEventListener
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', function (e) {
  var g = e.target && e.target.closest ? e.target.closest('.vt .rlbl-glyph') : null;
  var a = document.getElementById('cap-a');
  if (!g || !a || !a.src || !a.duration || !isFinite(a.duration) || (a.paused && !a.currentTime)) return;
  var z = _vtZacatky(), i = +g.getAttribute('data-seg');
  if (!(i >= 0 && i < z.length)) return;
  a.currentTime = z[i] * a.duration + 0.05;
  if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
  setTimeout(function () { _vtAkt = -1; _vtKrok(); }, 0);   // po zlacení z runar-rune-popup.js vrátit stav hlasu
});

function _paintReadingHeader() {
  var l1 = document.getElementById('layer1-lbl');
  Object.keys(_SPREAD_LBL).forEach(function (m) {
    var el = document.getElementById(_SPREAD_LBL[m]);
    if (el && !(_hdr && _hdr.lblId === _SPREAD_LBL[m]) && m !== 'norns') el.textContent = '✦ ' + t('spread_mode_' + m);
  });
  if (!_hdr) { if (l1) l1.textContent = t('layer1_lbl'); return; }
  var el = document.getElementById(_hdr.lblId);
  if (!el) return;
  var runy = _hdr.runes.map(function (r, i) {
    return runaKamenHtml(r, { cls: 'rlbl-stone', seg: i, misto: _hdr.single ? '' : _vtMisto(i) });
  });
  // Návštěvník čtení nedostane — po tahu má u runy aspoň popis jejího tvaru ze Safn rúna (KUKY 2026-10-10: „můžeme pro visitora po
  // tažení runy bez textu přidat vedle runy text popisu tvaru runy, co máme v rune collection“). Text = UI_TEXT.coll_shape (jedno
  // místo, §20), vzhled = .coll-detail-shape. Kreslí se tady, ne v _showVisitorJoin, aby po přepnutí jazyka přišel v novém (§14).
  var _tv = (_hdr.single && !currentUser) ? t('coll_shape') : null;
  var tvar = (_tv && typeof _tv === 'object' && _tv[_hdr.runes[0].n]) || '';
  // Jedna runa má od 2026-12-30 hlavičku jako Life Rune a runa dne, jen s menším kamenem (DECISIONS 2026-12-30 (5)); tvar pro návštěvníka stojí
  // pod ní jako v Kolekci.
  el.innerHTML = _hdr.single
    ? '<div class="runa-tema runa-tema-m">' + runaTemaHtml(_hdr.runes[0], { ceka: _hdr.ceka }) + '</div>' + (tvar ? '<p class="rlbl-tvar">' + escapeHtml(tvar) + '</p>' : '') + _castLineHtml(_hdr.cast)
    : _vtHtml(runy) + _castLineHtml(_hdr.cast);
  el.classList.toggle('vt-lepi', !_hdr.single && !!_vtRezim());   // varianta D (2026-12-19): tvar výkladu přilepený při hlasu
  el.classList.remove('vt-hraje', 'vt-bezi', 'vt-drzi');
  if (!_hdr.single) _vtLepi(el);
  if (_hdr.ceka && !_hdr.single) _svetloVykladu(el);
  if (!_hdr.single && l1) l1.textContent = t('layer1_lbl');
}
// ─── ČEKÁNÍ NA TEXT (2027-01-01, DECISIONS 2027-01-01 (7)) ───
// Tažené kameny stojí od začátku tam, kde budou nad hotovým textem, takže při jeho příchodu neposkočí. U jedné runy světlo obíhá kámen, u výkladu
// jde od kamene ke kameni v pořadí _SVETLO_PORADI (místa výkladu od nuly; pořadí jde vyměnit tady). Do té doby tu dýchala značka ᚱ a co
// člověk vytáhl, viděl až s textem.
var _SVETLO_PORADI = { norns: [0, 1, 2], kriz: [0, 1, 2, 3, 4], horseshoe: [0, 1, 2, 3, 4, 5, 6], yggdrasil: [0, 1, 2, 3, 4, 5, 6, 7, 8] };
function _cekejNaText(h) {
  h.ceka = true; _hdr = h;
  _paintReadingHeader();
  var l = document.getElementById(h.lblId), c = document.getElementById('reading-loading');
  setText('reading-loading-txt', t('reading_loading'));
  _paintLoadingMotto();   // heslo zrcadla se losuje při každém čekání (reporty #5/#6 2026-09-21)
  if (l && c) { l.after(c); c.style.display = 'block'; }
  ohlas(t('reading_loading'));
}
// Text nepřišel: kameny zmizí s čekáním.
function _konecCekani() {
  var c = document.getElementById('reading-loading'); if (c) c.style.display = 'none';
  if (!_hdr || !_hdr.ceka) return;
  var l = document.getElementById(_hdr.lblId); _hdr = null;
  if (l) { l.innerHTML = ''; l.classList.remove('vt-lepi'); }
}
// Text přišel (owner 2027-01-01, W-59: „svetlo se nepresune k textu, ale zmizi z runy“): světlo i slova čekání dohasnou, kameny zůstanou stát.
// Hlavička se překreslí až potom, jinak by světlo před zhasnutím skočilo na začátek.
async function _dosvit() {
  var c = document.getElementById('reading-loading'), l = _hdr && document.getElementById(_hdr.lblId), oba = [c, l].filter(Boolean);
  if (_hdr) _hdr.ceka = false;
  oba.forEach(function (e) { e.classList.add('wait-out'); });
  if (!bezPohybu()) await new Promise(function (r) { setTimeout(r, 450); });
  oba.forEach(function (e) { e.classList.remove('wait-out'); });
  if (l) _paintReadingHeader();   // teprve teď: kámen bez světla, s leskem pro toho, kdo na runu ještě neťukl
  if (c) c.style.display = 'none';
}
// Vypíše text čtení. Zámek čtení pustí, sotva text stojí na obrazovce: psaní trvá až 15 s a START OVER, ‹ BACK ani přepnutí jazyka na ně čekat
// nemají (2027-01-01; do té doby se odkládaly, dokud se text nedopsal). Vrátí true, když je pořád vidět tohle čtení: teprve pak k němu patří
// myšlenka a Ask. Hlas jde pustit hned, text pro něj je celý.
function _vypisCteni(outId, text) {
  var _rt = _rtNyni();
  document.getElementById(outId).textContent = text;
  _renderSegments(outId, _lastSegs);
  ohlas(text);
  _hlasMisto(_hlasSmi);
  var psani = stream(outId);
  _pustZamek(_cteniBezi);
  return psani.then(function (cele) { return cele && _rtNyni() === _rt; });
}
function _svetloVykladu(el) {
  var m = _vtRezim(), h = _hdr, i = -1, k = el.querySelectorAll('.rlbl-glyph');
  if (!m || !k.length) return;
  var dal = function () {
    if (_hdr !== h || !h.ceka || !k[0].isConnected) return;   // text přišel, nebo se hlavička překreslila do druhého jazyka
    var n = _SVETLO_PORADI[m][++i % k.length];
    k[n].insertAdjacentHTML('beforeend', obehHtml(h.runes[n], 'obeh-step'));
    k[n].lastElementChild.addEventListener('animationend', function () { this.remove(); dal(); });
  };
  dal();
}
// _parseSegments lives in runar-character.js now (shared reader+shrine, §18/§20 —
// same reason the reading-prompt builders do). character.js loads before this file,
// so callers below still see it as a global.

// Fáze B1: re-render the reading as per-rune spans so a tap can gild one segment.
// innerText is unchanged (spans add no text) -> voice + displayed text identical.
// Only for spreads (2+ segments); a single rune stays plain.
function _renderSegments(elId, segs) {
  var el = document.getElementById(elId);
  if (!el || !segs || segs.length < 2) return;
  el.innerHTML = '';
  segs.forEach(function (sg, i) {
    if (i) el.appendChild(document.createTextNode(' '));
    var span = document.createElement('span');
    span.className = 'rseg';
    span.setAttribute('data-seg', String(i));
    span.textContent = sg.text;
    el.appendChild(span);
  });
}

// One source for reading-flow error copy (§18). claude-proxy vrací víc kódů (too_long, unauthorized, overloaded, empty,
// unavailable, ask_limit…); vlastní text mají jen tři níž, zbytek dostane err_generic. ⚠️ Patří sem i `unauthorized` —
// návštěvník po tahu runy čte „Rúnar odpočívá, zkus to znovu“, ačkoli mu čtení nepřijde nikdy (RUNAR_BACKLOG.md
// „Kontrola architektury“, část 1 bod 3). Do 2026-10-09 tu stálo „claude-proxy returns only rate_limited | no_credits“.
function _readingErrMsg(errorType) {
  if (errorType === 'rate_limited')  return t('err_rate_limited');
  if (errorType === 'no_credits')    return tp('err_no_credits', { card: vl('card', lang) });
  if (errorType === 'monthly_limit') return t('err_monthly_limit');
  if (errorType === 'session_expired') return t('auth_expired');   // 2026-10-22: přihlášení otevřela callProxy
  return t('err_generic');
}

async function _generateReading() {
  if (!readerRune) return;
  if (!currentUser) { _showVisitorJoin(); return; }   // návštěvník: výzva k registraci, ne volání proxy (2026-10-10, viz _showVisitorJoin)
  _hideAllSpreadOutputs();  // isolate: no stale spread pane lingers over a single reading
  setSt('st-reader', '');
  _hlasMisto(false); svickaStop('cap'); setSt('st-voice', '');
  document.getElementById('out-short').innerHTML = '';
  document.getElementById('out-deep').innerHTML  = '';
  _clearThought();
  var _aqS = document.getElementById('ask-runar'); if (_aqS) _aqS.style.display = 'none';
  var _preL2 = document.getElementById('single-layer2');
  if (_preL2) _preL2.style.display = 'none';
  const u = readerUser, drawn = readerRune;
  var _castNow = _castIdx(u);
  _cekejNaText({ lblId: 'layer1-lbl', runes: [drawn], single: true, cast: _castNow });
  const sys = buildSysPrompt(activeChar, lang);
  await _loadServerLastImage(drawn);   // 2026-09-27: obraz z posledního čtení téže runy (jakékoli zařízení) → los ho vyřadí
  // 2026-10-23 recept čtení (krok 4, owner „10. ano 11. ano“): skládání v _skladba → kusy promptu v pořadí do prompt_draws.kusy; text beze změny.
  var _sl = _skladba(function () {
  var prompt = buildReadingPrompt(u, drawn, lang, corrections);
  prompt += _promptKonec('SINGLE', [drawn], lang, _thoughtAllowed());   // myšlenka ✦ + připomínka délky (runar-character.js, týž kód jako server)
  return prompt;
  });
  var prompt = _sl.text, _receptL = _sl.kusy.map(function (k) { return k.kus; });
  _lastGen = { sys: sys, prompt: prompt, lang: lang, kind: 'single', vstup: _vstupCteni(u) };   // pro rozbor GPT-6 sol (jen admin)

  // Journal meta for the SERVER-SIDE save (proxy saves it right after the deduction; two writes, not atomic).
  // Only for a logged-in user saving their own reading; null = do not save.
  // 'someone' readings are stored only for TESTERS (test data for the shrine) — a normal user's
  // third-party reading is never stored (that person never consented). Journal filters them out.
  var _journal = (currentUser && (_readingMode === 'mine' || isTester)) ? {
    kind: 'single', id: _uuid(), rune_name: drawn.n, rune_glyph: drawn.g, lang: lang,
    area: u.area || null, aol: u.area || null, seeking: u.seeking || null, intention: u.intention || null,
    question: u.question || null, life_rune: (u.lifeRune && u.lifeRune.n) || null,
    prompt_version: RUNAR_PROMPT_VERSION, address: userGender, reading_mode: _readingMode,
    // Co si prompt vylosoval (úhel · obraz · tvar konce · umístění jména). Bez toho
    // nejde u reálného čtení říct, která páka za výsledek může — viz _promptDraws.
    draws: _drawsSPinem(prompt, lang, _receptL)
  } : null;
  _lastReadingId = null; _voiceTicket = null;
  const res = await callProxy(sys, prompt, RUNAR_MODES.quick_reading.max_tokens, shouldUseCredit(), SPREAD_COSTS.single.credits, _journal);
  if (_lastGen && res && res.model) _lastGen.model = res.model;
  // F3b (2026-11-02): model dostal prompt, který složil a vylosoval SERVER — los (Ask: význam runy) a u admina i text bere appka od něj
  if (_lastGen && res && res.draws) _lastGen.draws = res.draws;
  if (_lastGen && res && res.prompt_admin) { _lastGen.prompt = res.prompt_admin; _lastGen.promptServer = true; }
  if (_lastGen && res && res.usage) _lastGen.usage = res.usage;   // 2026-09-29: cena čtení do reportu (costLabel)   // skutečný model (sol může spadnout na Opus) — složení v reportu
  _lastReadingId = (res && res.reading_id) || (_journal ? _journal.id : null);
  _voiceTicket = (res && res.voice) || null;   // jen neuložené čtení; uložené hlas najde podle reading_id
  if (_journal && res && !res.error && res.text && !res.reading_id) _pendAdd('pendingReadings', { id: _journal.id, journal: _journal, model_text: res.text, podpis: res.ulozeni });
  _flushPending();
  if (res.error === 'rate_limited') {
    _konecCekani();
    setSt('st-reader', _readingErrMsg('rate_limited'), 'err');
    return res.error;   // confirmLangSwitch podle toho vrátí předchozí čtení (2026-12-30)
  }
  if (res.error === 'no_credits') {
    _konecCekani();
    document.getElementById('out-short').innerHTML = '';
    document.getElementById('out-deep').innerHTML  = '';
    setSt('st-reader', _readingErrMsg('no_credits'), 'err');
    if (currentUser) { syncFreeBalance(currentUser.id); await fetchUserProfile(currentUser.id); }
    return res.error;
  }
  if (res.error) {
    _konecCekani();
    console.error('reading failed:', res.error, res.status || '');
    setSt('st-reader', _readingErrMsg(res.error), 'err');
    if (currentUser) { syncFreeBalance(currentUser.id); await fetchUserProfile(currentUser.id); }
    return res.error;
  }

  // Unified reading — single block, no split
  var _seg = _parseSegments(res.text);
  var _th = _splitThought(_seg.reading.trim(), _seg.segs);   // 2026-09-30: řádek ✦ zvlášť — ne do textu čtení ani do hlasu
  const reading = _th.reading;
  _lastSegs = _th.segs;
  _lastDrawn = [drawn];   // 2026-12-30: runa, ze které čtení vzniklo, ne ta, která je vybraná teď
  // id a podpis hlasu patří k TOMUHLE textu: přepnutí jazyka vytvoří jiné čtení a hlas se musí vázat na to, které je vidět (DECISIONS 2026-10-11 (61)).
  // Zbytek (segmenty, myšlenka, hlavička, zadání, výměny v Asku) = co po přepnutí jazyka vrátí showCachedReading (2026-12-30).
  readerTexts[lang] = { short: reading, deep: '', id: _lastReadingId, voice: _voiceTicket, segs: _lastSegs, thought: _th.thought, gen: _lastGen,
                        hdr: { lblId: 'layer1-lbl', runes: [drawn], single: true, cast: _castNow }, log: [] };

  // Po čtení obnov panel; přihlášenému i strom, deník a zůstatek. Návštěvník sem nedojde — místo čtení dostane výzvu
  // k registraci (_showVisitorJoin, return před voláním proxy).
  if (!currentUser) {
    updateAuthUI();
  } else {
    // Journal is saved SERVER-SIDE by the proxy (right after the credit deduction) so a
    // charged reading is always journaled — even if the app is backgrounded before this
    // point. Here we only refresh local views: journal + balance. (Do 2026-10-12 i treeLog v úložišti prohlížeče — nečetlo ho
    // nic, viz STARE_KLICE v runar-app.js.)
    if (_readingMode === 'mine') {
      loadJournal();
    }
    await syncFreeBalance(currentUser.id);
  }

  await _dosvit();
  var _ul2 = document.getElementById('single-layer2');
  if (_ul2) _ul2.style.display = 'none';
  document.getElementById('out-deep').innerHTML = '';
  _hlasSmi = canUseVoice();   // hlas jen pokud ho tier dovoluje (runar-config.js TIERS)
  if (!await _vypisCteni('out-short', reading)) return;
  _paintThought('out-short', _th.thought);
  _showAsk();
}

// ─── READER FLOW ─────────────────────────────────────────
// Návštěvník po tahu runy (2026-10-10, DECISIONS 2026-10-10 (1) bod 1 — KUKY „návštěvník po tahu uvidí výzvu k registraci“).
// Proxy nepřihlášeného odmítá od 2026-08-02 (401) a appka mu do té doby po tahu ukázala „Rúnar odpočívá“. Teď runu vidí v hlavičce
// (glyf + jméno; ťuknutím na glyf se otevře její význam, runar-rune-popup.js) a místo čtení kartu trial-end s výzvou stát se
// Rune Seekerem (texty visitor_join_* v _updateTrialTexts). Zkušební počítadlo nic nehradilo a je pryč (2026-10-10, runar-app.js
// u konstant) — návštěvník může tahat kolikrát chce, čtení nedostane nikdy.
function _showVisitorJoin() {
  var ld = document.getElementById('reading-loading'); if (ld) ld.style.display = 'none';
  var os = document.getElementById('out-short'); if (os) os.innerHTML = '';
  _hlasMisto(false);
  // 2026-10-10 (KUKY: „deeper reflection nevím, co tam dělá“): prázdný rámeček „~ DEEPER REFLECTION“. _hideAllSpreadOutputs ho při tahu
  // vrací a přihlášenému ho schová až _generateReading před voláním proxy — návštěvníkovi, který tam nedojde, ho nikdo neschoval.
  var l2 = document.getElementById('single-layer2'); if (l2) l2.style.display = 'none';
  _hdr = { lblId: 'layer1-lbl', runes: [readerRune], single: true, cast: _castIdx(readerUser) };
  _paintReadingHeader();
  _visitorJoin(true);
}
// Karta po tahu návštěvníka MÍSTO horního pruhu návštěvníka (KUKY 2026-10-10: „dva rámečky become a rune seeker asi zbytečné“).
// Obojí řídí třída .host-drawn na #apane-reading (runar-reader.css); tohle je jediné místo, které ji mění. Vypíná ji každý návrat
// k tahu: resetReader, _resetReadingTab. Do 2026-10-10 _showTrialEnd: inline display karty, horní pruh zůstával.
function _visitorJoin(on) {
  var p = document.getElementById('apane-reading');
  if (p) p.classList.toggle('host-drawn', !!on);
  if (on && typeof _updateTrialTexts === 'function') _updateTrialTexts();   // jednotné / množné číslo karty podle _hdr (2026-10-22)
  var el = document.getElementById('trial-end');
  // 2026-10-13 (owner: „platí všude“): výzva horní hranou pod lištou jako ostatní skoky, dřív na střed obrazovky
  if (on && el) setTimeout(function () { _posunPodListu(el, false, 8); }, DELAY_SCROLL);
}

function startReading() {
  if (_cteniBezi) { _vratCteni(); return; }   // předchozí čtení se ještě píše (‹ BACK ho jen odložil)
  // Rune Seeker without enough for THIS reading is stopped here, before the draw. Single: free reading or ≥ 1 credit.
  // Spread: credits ≥ its price — 2026-10-09 the free reading stopped covering spreads (lacksCredits / shouldUseCredit in
  // runar-app.js, same rule in claude-proxy); until then a spread without credits got through to a 402 after the runes were drawn.
  // Rune Walker / Rune Wanderer / Admin are never blocked here.
  // 2026-12-30: ‹ BACK z výkladu ho nechá vybraný. Kdo na něj nemá, ale na jednu runu ano, začne jednou runou; do té doby ho formulář odmítl
  // („What you have left is not enough“) a k volbě jedné runy se bez obnovení stránky nedostal.
  if (_spreadMode !== 'single' && _chybiKredity()) _naJednuRunu();
  if (_chybiKredity()) {
    updateAuthUI();
    setSt('st-setup', _readingErrMsg('no_credits'));
    return;
  }
  // 2026-10-12 (DECISIONS 2026-10-12 (7), krok 2): otázka bez souhlasu se neposílá. Čtení nezačne — kredit by padl na čtení bez otázky,
  // kterou člověk napsal; ukáže se políčko souhlasu a co dál. Bez otázky jde čtení jako dosud.
  var _qEl = document.getElementById('r-question');
  if (_qEl && _qEl.value.trim() && _needsQuestionConsent()) { _showQuestionConsent(_qEl); setSt('st-setup', t('qconsent_need')); return; }
  var isMine = (_readingMode === 'mine');
  var knownUser = isMine && userName && _lifeRuneNum;
  // Use stored name if own reading and name is known
  var name = knownUser ? userName : document.getElementById('r-name').value.trim();
  if (!name) name = t('name_you');   // §12; 2026-10-10 z UI_TEXT
  // Life rune from DB (own reading) or null (reading for someone else)
  var lifeRune = (isMine && _lifeRuneNum) ? RUNES[_lifeRuneNum - 1] : null;
  // Datum narození (profil účtu) zůstává: čte ho záložka Životní runa a strom, příprava čtení ne (životní runa jde zvlášť v lifeRune).
  // Do 2026-10-11 se tu nulovalo → po každém čtení ukázala Životní runa formulář na datum a strom zmizel (ověřeno v prohlížeči).
  readerUser = { name, d: readerUser.d || null, m: readerUser.m || null, y: readerUser.y || null, lifeRune,
    area: readerUser.area || '', seeking: readerUser.seeking || '',
    intention: readerUser.intention || '',
    question: document.getElementById('r-question').value.trim(),
    // 2026-10-16 v5.15 (A3.2): čtení pro někoho → _addressContext neoslovuje rodem majitele účtu (neutrální „hán“)
    proNekoho: !isMine };
  document.getElementById('reader-setup').style.display = 'none';
  document.getElementById('reader-rune-card').style.display = 'block';
  document.getElementById('reader-output').style.display = 'none';
  buildGrid(); setSt('st-setup', ''); setSt('st-reader', ''); _paintSpreadCost();   // cena podle toho, co se teď táhne
  document.getElementById('reader-rune-info').textContent = ''; _syncSpeakBtn();   // 2026-12-27: nový tah začíná bez runy z minula (zůstával její popis a zapnuté HEAR RÚNAR SPEAK)
  // 2026-10-13 (hlášení ownera 1e562586, b674e012 + jeho screenshot téhož dne): fotka i formulář zmizely, stránka zůstala posunutá →
  // obrazovka ležela na konci mřížky. Teď začíná horní hranou karty tahu: nahoře výběr čtení (Single a spready), pod ním runy od Fehu.
  // (Ráno téhož dne cíl = čára záložek; mezi ní a kartou ale stojí pruh, takže karta zůstala níž — owner poslal, jak to má vypadat.)
  _posunPodListu(document.getElementById('reader-rune-card'), false, 8);
}



var _readingMode  = 'mine';   // 'mine' = personal reading, 'someone' = for another person
var _spreadMode   = 'single';
var _spread3Runes = [];
var _spread5Runes = [];
var _spread7Runes = [];   // Horseshoe (7 runes)
var _spread9Runes = [];   // Yggdrasil (9 worlds)
// ─── SPREAD MODE ─────────────────────────────────────────
function _setSpreadMode(mode) {
  _clearThought();   // 2026-09-30 (§13)
  _konecZalozeni();
  _spreadMode   = mode;
  _spread3Runes = [];
  _spread5Runes = [];
  _spread7Runes = [];
  _spread9Runes = [];
  readerRune    = null;
  // Toggle mode buttons
  var btnSingle  = document.getElementById('mode-btn-single');
  if (btnSingle)  _vyber(btnSingle, mode === 'single');
  var btnKriz  = document.getElementById('mode-btn-kriz');
  var btnNorns = document.getElementById('mode-btn-norns');
  if (btnKriz)  _vyber(btnKriz, mode === 'kriz');
  if (btnNorns) _vyber(btnNorns, mode === 'norns');
  var btnHorseshoe = document.getElementById('mode-btn-horseshoe');
  var btnYggdrasil = document.getElementById('mode-btn-yggdrasil');
  if (btnHorseshoe) _vyber(btnHorseshoe, mode === 'horseshoe');
  if (btnYggdrasil) _vyber(btnYggdrasil, mode === 'yggdrasil');
  // Reset output
  _hideAllSpreadOutputs();
  document.getElementById('reader-rune-card').style.display = 'block';
  document.getElementById('reader-output').style.display    = 'none';
  _updateSpread3Slots();
  _updateSpread5Slots();
  _updateSpread7Slots();
  _updateSpread9Slots();
  _paintSpreadCost();
  // Spread mode: reset btn-speak to 'DRAW YOUR RUNES'
  if (mode !== 'single') {
    var _sb = document.getElementById('btn-speak');
    if (_sb) { _sb.textContent = t('speak_btn_draw'); _sb.disabled = true; }
  }
  _tahStav();
  mrizkaVejdi('reader-grid');   // řádek výkladu nad mřížkou je u každého jinak vysoký (runar-app.js)
}

// Cena tohoto typu čtení (2026-09-29, reporty KUKY 13:01/13:06/13:09: „chybová hláška říká, že nemám dost kreditu, ale nikde
// nevidím, kolik to stojí“). Číslo z SPREAD_COSTS (§8), jednotka z VOCAB (§15). Návštěvník ho nevidí — single má zdarma a spready
// jsou pro něj zamčené. Volá _setSpreadMode a _updateReadingForm (přepnutí jazyka, načtení profilu).
var _SPREAD_COST_KEY = { single: 'single', norns: 'norns', kriz: 'cross', horseshoe: 'horseshoe', yggdrasil: 'yggdrasil' };
function _paintSpreadCost() {
  var el = document.getElementById('spread-cost');
  if (!el) return;
  var c = SPREAD_COSTS[_SPREAD_COST_KEY[_spreadMode] || 'single'];
  var navstevnik = !currentUser || userTier === 'free_trial';
  if (navstevnik || !c) { el.style.display = 'none'; return; }
  // Zakládací Norny jsou zdarma (proxy mode 'founding' nic neúčtuje) — do 2026-10-11 tu při založení stálo „stojí 2 čtení“ (owner, snímek).
  if (typeof _foundingPending !== 'undefined' && _foundingPending && _spreadMode === 'norns') { el.textContent = t('founding_cost'); el.style.display = ''; return; }
  // Nemá-li na tenhle výklad, řekne se to hned u volby, ne až po vytažení run (2026-12-30)
  el.textContent = tp('spread_cost', { casts: vn('cast', c.credits, lang) }) + (_chybiKredity() ? ' ' + _readingErrMsg('no_credits') : '');
  el.style.display = '';
}

// Má Rune Seeker na to, co je právě vybrané? Zakládací Norny jsou zdarma.
function _chybiKredity() {
  if (typeof _foundingPending !== 'undefined' && _foundingPending && _spreadMode === 'norns') return false;
  return lacksCredits((SPREAD_COSTS[_SPREAD_COST_KEY[_spreadMode] || 'single'] || {}).credits);
}
// Runy aktuálního spreadu (multi-rune) → zabránit duplicitnímu výběru
function _spreadRunesNow() {
  if (_spreadMode === 'norns')     return _spread3Runes;
  if (_spreadMode === 'kriz')      return _spread5Runes;
  if (_spreadMode === 'horseshoe') return _spread7Runes;
  if (_spreadMode === 'yggdrasil') return _spread9Runes;
  return [];
}
// Positional spread model: fixed slots, holes = null. Removing a slot leaves a
// hole (no shift); a re-draw fills the first empty position.
function _spreadCount(arr) {
  var c = 0; for (var i = 0; i < arr.length; i++) { if (arr[i]) c++; } return c;
}
// Text tlačítka tahu podle stavu (§14). Do 2026-10-10 ho přepnutí jazyka (updateUIText) přepsalo na speak_btn i uprostřed výkladu —
// „HEAR RÚNAR SPEAK“ na vypnutém tlačítku, když runy ještě chyběly (BACKLOG „Kontrola návštěvníka“ bod 4, ověřeno ve všech čtyřech
// výkladech). Přechody (_setSpreadMode, klik do mřížky, readRune) text nastavují samy; tahle funkce musí vracet totéž.
function _speakBtnKey() {
  if (_spreadMode === 'single') return currentUser ? 'speak_btn' : 'speak_btn_visitor';
  var cfg = SPREAD_CONFIG[_SPREAD_COST_KEY[_spreadMode]];
  var n = _spreadCount(_spreadRunesNow());
  if (cfg && n >= cfg.rune_count) return 'speak_btn';
  return (n > 0 || readerRune) ? 'speak_btn_add' : 'speak_btn_draw';
}
// Tlačítko tahu po přidání runy do spreadu: text z _speakBtnKey(), vypnuté, dokud nejsou plné sloty (počet = SPREAD_CONFIG.rune_count).
// 2026-10-11: dřív čtyři kopie v readRune() s počtem natvrdo (5/7/9/3) a pravidlo „nový spread musí přepnout text tlačítka“ jen
// v paměti (§30, nález CODE-read). Nový spread teď potřebuje jen data: SPREAD_CONFIG + _SPREAD_COST_KEY + pole v _spreadRunesNow().
// Počet run aktuálního spreadu (SPREAD_CONFIG.rune_count) — jediné místo, odkud ho readRune() bere (2026-10-11).
function _spreadN() {
  var cfg = SPREAD_CONFIG[_SPREAD_COST_KEY[_spreadMode]];
  return cfg ? cfg.rune_count : 0;
}
function _spreadPlny() { var n = _spreadN(); return n > 1 && _spreadCount(_spreadRunesNow()) >= n; }
function _syncSpeakBtn() {
  var b = document.getElementById('btn-speak');
  if (!b) return;
  var cfg = SPREAD_CONFIG[_SPREAD_COST_KEY[_spreadMode]];
  b.disabled = !!cfg && _spreadCount(_spreadRunesNow()) < cfg.rune_count;
  b.textContent = t(_speakBtnKey());
  if (typeof _tahStav === 'function') _tahStav();   // runar-app.js; kontroly načítají tenhle soubor i bez něj
}
function _spreadAdd(arr, n, rune) {
  for (var i = 0; i < n; i++) { if (!arr[i]) { arr[i] = rune; return true; } }
  return false;
}
// Označí grid tlačítka už vybraných run jako disabled (a uvolní ostatní)
function _syncGridUsed() {
  var names = _spreadRunesNow().filter(Boolean).map(function(x){ return x.n; });
  document.querySelectorAll('#reader-grid .rb').forEach(function(b){
    var used = names.indexOf(b.dataset.rune) !== -1;
    b.classList.toggle('used', used);
    if (used) { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }   // položená runa už není vybraná
    b.disabled = used;
  });
}
// ─── Spread slot renderer (§18: one body, per-mode config) ───────────────
var _SPREAD_SLOT_CFG = {
  norns:     { slotsId: 'spread3-slots', mode: 'norns',     get: function() { return _spread3Runes; }, id: function(i) { return 'slot' + (i + 1); },   n: 3 },
  kriz:      { slotsId: 'spread5-slots', mode: 'kriz',      get: function() { return _spread5Runes; }, id: function(i) { return 's5slot' + (i + 1); }, n: 5 },
  horseshoe: { slotsId: 'spread7-slots', mode: 'horseshoe', display: 'grid', get: function() { return _spread7Runes; }, id: function(i) { return 's7slot' + (i + 1); }, n: 7 },
  yggdrasil: { slotsId: 'spread9-slots', mode: 'yggdrasil', display: 'grid', get: function() { return _spread9Runes; }, id: function(i) { return 's9slot' + (i + 1); }, n: 9 },
};
var _SLOT_GLYPHS = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨'];

function _updateSpreadSlots(cfg) {
  var slotEl = document.getElementById(cfg.slotsId);
  if (!slotEl) return;
  // 2026-10-11: Horseshoe a Yggdrasil jsou mřížky se stejným rozestupem (cfg.display 'grid', CSS .spread7-slots / .spread9-slots);
  // Norny zůstávají řada (flex), Cross má mřížku uvnitř rámečku (.s5-cross).
  slotEl.style.display = (_spreadMode === cfg.mode) ? (cfg.display || 'flex') : 'none';
  var runes = cfg.get();
  for (var i = 0; i < cfg.n; i++) {
    var el = document.getElementById(cfg.id(i));
    if (!el) continue;
    var rune = runes[i];
    el.innerHTML = rune ? runeSvg(rune, { frame: true, cls: 'slot-stone' }) : _SLOT_GLYPHS[i];
    el.classList.toggle('filled', !!rune);
    if (rune) {
      el.title = rn(rune) + ' — ' + t('slot_remove_hint');
      el.style.cursor = 'pointer';
      el.onclick = (function(idx) {
        return function() {
          cfg.get()[idx] = null;
          _updateSpreadSlots(cfg);
          var speakBtn = document.getElementById('btn-speak');
          if (speakBtn) speakBtn.disabled = true;
          _tahStav();
        };
      })(i);
    } else {
      el.title = '';
      el.style.cursor = 'default';
      el.onclick = null;
    }
  }
  _syncGridUsed();
}

function _updateSpread3Slots() { _updateSpreadSlots(_SPREAD_SLOT_CFG.norns); }

function _hideAllSpreadOutputs() {

  ['spread3-output','spread5-output','spread7-output','spread9-output'].forEach(function(id) {
    var out = document.getElementById(id);
    if (out) out.style.display = 'none';
  });
  var s1 = document.getElementById('single-layer1');
  var s2 = document.getElementById('single-layer2');
  if (s1) s1.style.display = '';
  if (s2) s2.style.display = '';
}
function _updateSpread5Slots() { _updateSpreadSlots(_SPREAD_SLOT_CFG.kriz); }

// ─── HORSESHOE (7 rune) helpers ──────────────────────────────────────────
function _updateSpread7Slots() { _updateSpreadSlots(_SPREAD_SLOT_CFG.horseshoe); }

// ─── YGGDRASIL (9 rune) helpers ──────────────────────────────────────────
function _updateSpread9Slots() { _updateSpreadSlots(_SPREAD_SLOT_CFG.yggdrasil); }

// Mřížka pryč, výklad sem (single i všechny spready). 2026-10-13 (owner: „obrazovka začíná naspodu místo nahoře… platí všude“):
// mřížka nad výkladem zmizela a stránka zůstala posunutá → obrazovka ležela dole ve výkladu. Teď začíná jeho horní hranou.
function _ukazVyklad() {
  document.getElementById('reader-rune-card').style.display = 'none';
  var out = document.getElementById('reader-output');
  out.style.display = 'block';
  _posunPodListu(out, false, 8);
}
// ‹ BACK z tahu i z hotového čtení na formulář (2026-11-01 z tahu, owner: „když kliknu na begin the reading a zmáčkl jsem to omylem, tak se
// nemůžu vrátit k předchozímu oknu“; 2026-12-27 i ze čtení). Vyplněné volby (jméno, otázka, oblast, hledání, záměr) zůstanou. Hotové čtení
// je v deníku, návštěvníkovi se neukládá a zmizí jako po START OVER. Čtení, které se právě píše, se jen odloží: je zaplacené.
var _cteniStranou = false;
function zpetNaFormular() {
  var out = document.getElementById('reader-output');
  if (_cteniBezi) _cteniStranou = true;
  else if (out.style.display !== 'none') { svickaZtisVse(); _clearThought(); _resetReadingTab(); }
  else {
    readerRune = null;
    _spread3Runes = []; _spread5Runes = []; _spread7Runes = []; _spread9Runes = [];
    _updateSpread3Slots(); _updateSpread5Slots(); _updateSpread7Slots(); _updateSpread9Slots();
    _syncSpeakBtn();
  }
  out.style.display = 'none';
  document.getElementById('reader-rune-card').style.display = 'none';
  var setup = document.getElementById('reader-setup');
  setup.style.display = 'block';
  setSt('st-reader', '');
  _posunPodListu(setup, false, 8);
}
// Odložené čtení zpátky na obrazovku: když dopsalo, nebo když člověk mezitím klepl na BEGIN THE READING (druhé by běželo přes první).
function _vratCteni() {
  _cteniStranou = false;
  document.getElementById('reader-setup').style.display = 'none';
  _ukazVyklad();
}
// Přepnutí jazyka počká, až čtení doběhne (2026-12-26): text by se jinak uložil pod jazyk, do kterého člověk mezitím přepnul, a hlas i Ask
// by pracovaly s textem v jiném jazyce. setLang (runar-app.js) si volbu odloží do _jazykPoCteni a řekne to.
// _cteniBezi = zámek běžícího čtení (každé má vlastní), nebo false. Pouští ho _vypisCteni, sotva text přijde, jinak konec _drzJazyk.
var _cteniBezi = false, _jazykPoCteni = null;
async function _drzJazyk(tvor) {
  var zamek = _cteniBezi = {};
  try { return await tvor(); }
  finally { _pustZamek(zamek); }
}
function _pustZamek(zamek) {
  if (!zamek || _cteniBezi !== zamek) return;   // už puštěný, nebo mezitím běží další čtení
  _cteniBezi = false;
  if (_cteniStranou) { if (_rtNyni().short) _vratCteni(); else { _cteniStranou = false; _resetReadingTab(); } }   // nepovedlo se → formulář zůstane, chybu píše st-reader
  var l = _jazykPoCteni; _jazykPoCteni = null;
  if (l && l !== lang) setLang(l);
}
// Text čtení, které je na obrazovce. Výklad po přepnutí jazyka zůstává v tom, ve kterém vznikl, a hlas i Ask patří k němu.
function _rtNyni() { return readerTexts[lang] || readerTexts[lang === 'is' ? 'en' : 'is'] || {}; }
async function readRune() {
  if (_chybiKredity()) { showToast(_readingErrMsg('no_credits'), 6000); return; }   // před tahem, ne po něm (2026-12-30)
  if (_spreadMode === 'kriz') {
    // Návštěvník táhne jako přihlášený; kartu po tahu dá _generateSpreadReading (2026-10-22, DECISIONS 2026-10-22 (4) bod 8b).
    if (_spreadCount(_spread5Runes) === _spreadN() && !readerRune) {
      _ukazVyklad();
      readerTexts = {};
      await _drzJazyk(_generateSpread5Reading);
      return;
    }
    if (!readerRune) return;
    _spreadAdd(_spread5Runes, _spreadN(), readerRune);
    readerRune = null;
    _updateSpread5Slots();
    _syncSpeakBtn();
    return;
  }
  if (_spreadMode === 'horseshoe') {
    // Návštěvník táhne jako přihlášený; kartu po tahu dá _generateSpreadReading (2026-10-22, DECISIONS 2026-10-22 (4) bod 8b).
    if (_spreadCount(_spread7Runes) === _spreadN() && !readerRune) {
      _ukazVyklad();
      readerTexts = {};
      await _drzJazyk(_generateHorseshoeReading);
      return;
    }
    if (!readerRune) return;
    _spreadAdd(_spread7Runes, _spreadN(), readerRune);
    readerRune = null;
    _updateSpread7Slots();
    _syncSpeakBtn();
    return;
  }
  if (_spreadMode === 'yggdrasil') {
    // Návštěvník táhne jako přihlášený; kartu po tahu dá _generateSpreadReading (2026-10-22, DECISIONS 2026-10-22 (4) bod 8b).
    // 2026-10-21 (owner „ano odeber“, DECISIONS 2026-10-21 (6)): hláška „its full power returns December 14–28“ pryč — sílu o slunovratu
    // kód nemá (prompt ani strom datum nečtou), hláška slibovala, co není. Vrátit jen s postavenou silou (RUNAR_SPREADY.md, Yggdrasil „Slunovrat sem nepatří“).
    if (_spreadCount(_spread9Runes) === _spreadN() && !readerRune) {
      _ukazVyklad();
      readerTexts = {};
      await _drzJazyk(_generateYggdrasilReading);
      return;
    }
    if (!readerRune) return;
    _spreadAdd(_spread9Runes, _spreadN(), readerRune);
    readerRune = null;
    _updateSpread9Slots();
    _syncSpeakBtn();
    return;
  }
  if (_spreadMode === 'norns') {
    // Návštěvník táhne jako přihlášený; kartu po tahu dá _generateSpreadReading (2026-10-22, DECISIONS 2026-10-22 (4) bod 8b).
    if (_spreadCount(_spread3Runes) === _spreadN() && !readerRune) {
      _ukazVyklad();
      readerTexts = {};
      await _drzJazyk(_generateNornsReading);
      return;
    }
    if (!readerRune) return;
    _spreadAdd(_spread3Runes, _spreadN(), readerRune);
    readerRune = null;
    _updateSpread3Slots();
    _syncSpeakBtn();
    return;
  }
  // Single rune mode (original)
  if (!readerRune) return;
  // Rámeček životní runy nad čtením (jedna runa i výklady) pryč 2026-12-27, owner: „Rámeček s zivotni runou můžeme schovat. Nebude potřeba.“
  _ukazVyklad();
  readerTexts = {};
  await _drzJazyk(_generateReading);
}

// ─── Ask Rúnar — follow-up Q&A (Premium, one question per reading) ───────────
var _askCount = 0;   // kolik Asků už k tomuto čtení padlo (dřív boolean _askUsed = jen jeden)
// Kolik Asků smí tenhle člověk k jednomu čtení (2026-09-24, KUKY: premium 2, standard 1, vše zdarma). Jediný zdroj =
// TIERS.*.asks_per_reading (2026-09-26: náhradní větev přes TIERS.*.ask a vypínač ASK_MULTI_LIVE odebrány — neběžely).
// Admin = premium (server dělá totéž, claude-proxy isAdmin → userTier 'premium').
// Myšlenka ✦: kdo ji dostane a z jaké runy, rozhoduje _promptKonec v runar-character.js (týž kód skládá i server, F3a 2026-11-02).
function _thoughtAllowed() {
  return !!currentUser && _myslenkaPro(userTier, isAdmin(currentUser.email));
}
// Řádek ✦ jako SOUSED výstupu čtení, ne uvnitř: generateVoice čte innerText výstupu → myšlenka zůstane bez hlasu (KUKY).
function _paintThought(afterId, thought) {
  var el = document.getElementById('reading-thought');
  if (!el) { el = document.createElement('p'); el.id = 'reading-thought'; el.className = 'reading-thought'; }
  var kotva = document.getElementById(afterId);
  el.className = 'reading-thought';
  // (Teaser „With Rune Walker, each reading brings a thought…“ pryč 2026-10-29 — owner: „text, který nenabízí vysvětlení, co to znamená“;
  //  myšlenku má od té doby i Rune Seeker, takže ji má každý přihlášený. DECISIONS 2026-10-29 (1).)
  if (!thought || !kotva) { el.textContent = ''; el.style.display = 'none'; return; }
  kotva.after(el);
  el.innerHTML = myslenkaSvg() + escapeHtml(thought);   // 2026-10-30: pírko Huginna místo ✦ (myslenkaSvg v runar-utils.js)
  el.style.display = '';
}
function _clearThought() { var el = document.getElementById('reading-thought'); if (el) { el.textContent = ''; el.style.display = 'none'; } }
function _askLimit() {
  if (!currentUser) return 0;
  return (TIERS[isAdmin(currentUser.email) ? 'premium' : userTier] || {}).asks_per_reading || 0;
}
// Další výměny (2., 3.…) se přidávají POD předchozí odpověď a pole se posune pod ně, ať to čte jako
// rozhovor. První výměna zůstává v původních #ask-question/#ask-answer (reporter, styly).
// Místo pro výměnu číslo `cislo` ve vlákně; vrátí prvky otázky a odpovědi (nová otázka i návrat ke čtení po přepnutí jazyka).
function _askMisto(cislo, q) {
  var qEl, ans, ansId;
  if (cislo === 1) {
    qEl = document.getElementById('ask-question'); ans = document.getElementById('ask-answer'); ansId = 'ask-answer';
  } else {
    // další výměna pod poslední odpověď (od 2026-10-04 krok 2: Rúnar dostane i poslední výměnu, viz _askBuild)
    var posledni = document.querySelectorAll('#ask-runar .ask-answer');
    posledni = posledni[posledni.length - 1];
    qEl = document.createElement('div'); qEl.className = 'ask-question ask-extra';
    ans = document.createElement('div'); ans.className = 'out-txt ask-answer ask-extra'; ansId = 'ask-answer-' + cislo; ans.id = ansId;
    posledni.after(qEl); qEl.after(ans);
  }
  if (qEl) { qEl.textContent = q; qEl.style.display = 'block'; }
  if (ans) ans.style.display = 'block';
  return { q: qEl, ans: ans, id: ansId };
}
// Pole a řádek o vyšším účtu pod poslední odpovědí; vrátí, jestli pole zůstává.
function _askPole(ans) {
  var wrap = document.getElementById('ask-input-wrap'), dalsi = _askCount < _askLimit();
  // 2026-11-01 (owner, náhled teaserů bod 2): po poslední povolené otázce pole ZŮSTANE, má-li vyšší účet víc otázek — člověk další
  // otázku napíše a po ASK se rozzáří závoj (_askZavoj). Do té doby pole zmizelo a zůstala jen věta. Nejvyšší účet: pole pryč jako dřív.
  var pole = dalsi || !!_askVyssiTarif(_askLimit());
  if (!pole) _askPhStop();   // pole mizí, timer nemá co dělat
  if (wrap) {
    if (pole && ans) { ans.after(wrap); wrap.style.display = ''; } else wrap.style.display = 'none';
  }
  if (!dalsi) _showAskMoreTeaser(pole && wrap ? wrap : ans);   // 2026-09-30: Standard po své otázce uvidí, že další otevírá Premium (pod polem)
  return pole;
}
// Výměny čtení, ke kterému se člověk vrátil přepnutím jazyka (po _showAsk, který vlákno vyprázdní). Počítají se dál: strop platí na čtení.
function _askObnov(log) {
  if (!log || !log.length || _askLimit() <= 0) return;
  var posl = null;
  log.forEach(function (x, i) { var m = _askMisto(i + 1, x.q); if (m.ans) { m.ans.textContent = x.a; posl = m.ans; } });
  _askLog = log.slice(); _askCount = log.length;
  _askPole(posl);
}
function _askResetThread() {
  document.querySelectorAll('#ask-runar .ask-extra').forEach(function (e) { e.remove(); });
  if (typeof zavojPryc === 'function') zavojPryc('zavoj-ask');   // závoj zamčeného Asku patří k předchozímu čtení
  var wrap = document.getElementById('ask-input-wrap'), teaser = document.getElementById('ask-teaser');
  // 2026-09-30: teaser mohl odejít pod poslední odpověď (_showAskMoreTeaser) — vrátit pořadí pole · teaser · první otázka.
  var q1 = document.getElementById('ask-question');
  if (q1 && q1.parentNode) { if (wrap) q1.parentNode.insertBefore(wrap, q1); if (teaser) q1.parentNode.insertBefore(teaser, q1); }
  else if (wrap && teaser && teaser.parentNode) teaser.parentNode.insertBefore(wrap, teaser);
}
var _lastReadingId = null;   // id of the last saved reading — links an Ask Runar follow-up to it
var _voiceTicket = null;     // {text, ticket} — podpis NEuloženého čtení pro hlas z claude-proxy (2026-10-11, DECISIONS (61))
var _askPhIdx = -1;
// ── ROTACE UKAZEK FORMULACE (KUKY 8.9.) ───────────────────────────────────────
// Cyklus 5 s: 1 s prichod · 3 s stani · 1 s odchod. Prolinani jde pres `::placeholder`
// (trida `ph-out` v runar-reader.css), NE pres prekryvny prvek — prekryv by se musel
// trefit do paddingu a fontu pole a pri kazde zmene stylu by se tise rozesel.
// Kde prohlizec ::placeholder neanimuje, text se jen prostrida; nic se nerozbije.
// Jeden rotator slouzi obema polim (ask-input i r-question) — dve skoro stejne funkce
// je presne to, co §18 zakazuje.
var _phTimers = {};
function _phStop(id) {
  var t = _phTimers[id];
  if (!t) return;
  clearInterval(t.cyklus); clearTimeout(t.odchod);
  var el = document.getElementById(id);
  if (el && el.classList) el.classList.remove('ph-out');
  delete _phTimers[id];
}
// `seznam` je FUNKCE, ne pole: pri prepnuti jazyka se tim vezme nova sada sama,
// bez restartu zvenci (§14 — dynamicky obsah nepatri do updateUIText).
function _phRotate(id, seznam, idx0) {
  _phStop(id);
  var el0 = document.getElementById(id);
  if (!el0 || el0.disabled) return;          // teaser / zamcene pole: nerotovat
  var i = (typeof idx0 === 'number') ? idx0 : 0;
  var t = { cyklus: null, odchod: null };
  _phTimers[id] = t;
  // Zastavi se, jakmile by prekazela: pole zmizelo, ma fokus, nebo se do nej pise.
  // Menici se text pod rukama je ruseni, ne napoveda.
  function zivy(el) {
    return el && !el.disabled && !el.value && el.offsetParent !== null
      && document.activeElement !== el;
  }
  function krok() {
    var el = document.getElementById(id);
    if (!zivy(el)) { _phStop(id); return; }
    var s = seznam() || [];
    if (!s.length) { _phStop(id); return; }
    el.placeholder = s[i % s.length];
    i++;
    el.classList.remove('ph-out');                       // 1 s prichod
    t.odchod = setTimeout(function () {                  // 3 s stani, pak 1 s odchod
      var e2 = document.getElementById(id);
      if (zivy(e2)) e2.classList.add('ph-out');
    }, 4000);
  }
  // Casovac se zaklada PRED prvnim krokem: kdyby krok() rovnou zjistil, ze pole neni
  // videt, zavolal by _phStop() nad jeste neexistujicim handlem — a interval zalozeny
  // az potom by uz nemel kdo uklidit a bezel by donekonecna nad skrytym polem.
  // Nasel to seed-and-assert s falesnymi hodinami, ne cteni kodu.
  t.cyklus = setInterval(krok, 5000);
  krok();
}
// Napoveda „na co se muzu zeptat" (KUKY 2026-09-10) — a od te doby se STAVI, neopisuje.
// Duvod je meritelny: klik na hotovou vetu ukotvi cteni +2,7 b., vlastnimi slovy +8,8 b.
// (2026-08-16). Napoveda ma tedy ucit TVAR otazky; tip, do ktereho je uz dosazene jmeno
// runy z tohohle cteni, je z poloviny otazka toho cloveka a ten rozdil stira.
// Druhy duvod: konstantni seznam nabizel i to, co pro dane cteni neplati — spojeni mezi
// runami u jedne runy, „jak to souvisi s tim, na co jsem se ptal" u cteni bez otazky,
// zivotni runu tomu, kdo zadnou nema. Napoveda, ktera lze, uci spatne ptani.
// Tenhle seznam je ZAROVEN sada rotujicich placeholderu (§18) — jedno misto, dve podoby.
// Zamer se do tipu nedosazuje jako POPISEK — kazda ze tri hodnot ma vlastni celou vetu.
// Duvod je islandsky: nazvy zameru („Akvordun framundan") by se musely sklonovat podle
// vazby ve vete, a to sablona neumi. Cela veta ten problem odstranuje, ne obchazi.
// Index hledani v SEEKS. 0 = „Almenn leiðsögn / General Guidance" — vedome BEZ tipu.
function _seekIdx(v) { return _labelIndex(v, typeof SEEKS !== 'undefined' ? SEEKS : null); }
function _intentIdx(v) { return _labelIndex(v, typeof INTENTIONS !== 'undefined' ? INTENTIONS : null); }
// Co Runar o ZADANI ctenia vi, kdyz clovek pouzije Ask. Ma vlastni funkci ze dvou duvodu:
// (1) je to jedno misto (§18) — az pribude dalsi pole, pribude tady a nikde jinde;
// (2) `askRunar()` potrebuje DOM, takze se z kontroly zavolat neda. Bez tehle funkce by
//     kontrola musela sber faktu OPSAT — a opsana hranice neni otestovana hranice (§19.1).
// Presne tuhle diru mel `ask_h_asked`: nabizel „jak to souvisi s tim, na co jsem se ptal",
// ale puvodni otazka se do promptu nikdy neposilala a nic to nehlidalo.
// Pozice ve spreadu — vlastni funkce vedle `_askCast`, a zamerne NE v nem: `_askCast` vlastni
// to, co clovek VYPLNIL (ownerovo pravidlo 2026-09-11), kdezto pozice jsou struktura ctení.
// Michat je do jednoho objektu by rozmazalo smysl kontroly, ktera `_askCast` hlida.
// Jmena z `_lastDrawn` (kanonicka), ne z `_lastSegs` — ta psal model.
// JEDNO misto, kde se Ask prompt sklada. Kontrola musi projit TUDY, jinak testuje builder
// a ne zapojeni — a dira ve volani ji neproskoci (stalo se 2026-09-11 u pozic).
function _askBuild(reading, q, runes) {
  var _lf = (readerUser && readerUser.lifeRune) || null;
  if (_lf && (_lastDrawn || []).some(function (r) { return r && r.n === _lf.n; })) _lf = null;
  // 2026-10-04 krok 2: předchozí výměna jen ve STEJNÉM jazyce — po přepnutí jazyka by stála v cizí řeči vedle čtení.
  var _pred = (_askLog || []).filter(function (x) { return x && x.lang === lang; });
  return buildAskPrompt(reading, q, runes, lang, corrections, _lf, _askCast(), _askSpread(), _askAspect(), _pred);
}
// Význam runy, ze kterého single čtení vzniklo (2026-09-26, viz buildAskPrompt). Čte se z promptu TOHO čtení (`_lastGen`) —
// stejný zdroj, jaký zapisuje prompt_draws.kws, žádná druhá kopie. Prázdné, když: nejde o single; Ask je v jiném jazyce než
// čtení (aspekt by byl v cizím jazyce); nebo `_lastGen` patří jiné runě (neúspěšné nové čtení nechá starý `_lastGen`).
function _askAspect() {
  if (!_lastGen || _lastGen.kind !== 'single' || _lastGen.lang !== lang) return '';
  var d = (_lastDrawn || []).filter(Boolean);
  if (d.length !== 1 || _lastGen.prompt.indexOf(': ' + rnPrompt(d[0]) + ' — ') === -1) return '';
  return (_lastGen.draws || _promptDraws(_lastGen.prompt, _lastGen.lang) || {}).kws || '';   // F3b: význam z losu serveru
}
// Jak čtení skončilo (2026-11-23, BACKLOG 14): index losu konce z prompt_draws.ending (_lastGen.draws, F3b) — 1 dvě možnosti,
// 2 otázka, 3 dvě věci v napětí; -1 = nevíme (spread, deník, _lastGen jiné runy). Táž kontrola „patří _lastGen tomuhle čtení“
// jako _askAspect: neúspěšné nové čtení nechá starý _lastGen.
function _askKonec() {
  if (!_lastGen || _lastGen.kind !== 'single') return -1;
  var d = (_lastDrawn || []).filter(Boolean);
  if (d.length !== 1 || String(_lastGen.prompt || '').indexOf(': ' + rnPrompt(d[0]) + ' — ') === -1) return -1;
  var k = (_lastGen.draws || _promptDraws(_lastGen.prompt, _lastGen.lang) || {}).ending;
  if (!k) return -1;
  var i = Number(String(k).slice(-1));
  return isNaN(i) ? -1 : i;
}
function _askSpread() {
  return { mode: _spreadMode,
           runy: (_lastDrawn || []).filter(Boolean).map(function (r) { return rnPrompt(r); }) };   // do promptu bez glosy (2026-09-24)
}
function _askCast() {
  var u = readerUser || {};
  return { area: u.area, intention: u.intention, seeking: u.seeking, question: u.question };
}
function _askHints() {
  var out = [], u = readerUser || {}, dr = (_lastDrawn || []).filter(Boolean);
  var many = dr.length > 1, life = u.lifeRune;
  var lifeDrawn = !!(life && dr.some(function (r) { return r.n === life.n; }));
  // ZIVOTNI RUNA PRVNI — jediny tip, ktery zna obe jmena, a otazka, kterou si owner polozil
  // sam (2026-09-10). Odpada, kdyz byla tazena: pak je predmetem cteni a „jak ovlivnuje
  // sebe" nedava smysl (tentyz test, ktery v promptu dela `_lifeWasDrawn`).
  // 2026-09-25 (KUKY: „aby se to nevztahovalo přesně na runu, ale čtení“) — jedna věta pro single i spread.
  // 2026-10-06 (KUKY: „how my life rune Isa affect this rune (místo run jméno té runy) in this reading“): u single se tip ptá na
  // TAŽENOU RUNU jménem; spread dál na čtení. Sol (API, docs/eval/2026-10-06-ask-zivotni-runa): ozvěna „drawn“ 0/6, led 0/6, vazba
  // na obraz 5/6. „Where is my life rune Isa in this picture?“ vyvolávala „Isa is not among the runes drawn“ 5/6 → nepoužito.
  if (life && dr.length && !lifeDrawn) out.push(!many ? tp('ask_h_life_rune', { life: rnSplit(life).name, rune: rnSplit(dr[0]).name })
                                                      : tp('ask_h_life_all', { life: rnSplit(life).name }));
  // 2026-09-25 (KUKY): výklad runy bez obrazu — owner tak Asku dává otázku sám a odpověď „perfektně vysvětluje význam runy“.
  // 2026-10-06 (KUKY report 14:32 „posunout na první místo… uživatel by měl v nabídce vidět prvně ty, co mají nejlepší odpověď“
  // + „životní bude pořád první“): hned za životní runu, před „What does X mean in this reading?“.
  out.push(!many && dr[0] ? tp('ask_h_explain', { rune: rnSplit(dr[0]).name }) : t('ask_h_explain_all'));
  // Třetí řádek: význam tažené runy. 2026-10-06 večer (KUKY nad nabídkou: „proč je tak otázka na life rune 2×? jedna tam nemá co
  // dělat.“): se životní runou (netaženou) se VYNECHÁ — na životní runu se ptá už první tip a „What does X mean in this reading?“ by
  // zdvojil druhý („Explain X without the image“). Do té doby tu stál druhý tip na životní runu („…show itself in this reading?“).
  if (many) out.push(t('ask_h_runes'));
  else if (dr[0] && !(life && !lifeDrawn)) out.push(tp('ask_h_rune', { rune: rnSplit(dr[0]).name }));
  // Obraz nese KAZDE cteni (150/150 dvojic) — a kdyz si clovek vybral oblast, tentyz radek
  // ji rovnou pojmenuje. Prompt oblast zna, ale ma zakazane ji vyslovit; tady se na ni
  // smi zeptat nahlas. Popisek uz je v aktualnim jazyce (_syncPillLang v runar-app.js).
  var _obl = (u.area && typeof AREAS !== 'undefined'
    && ((AREAS.en || []).indexOf(u.area) !== -1 || (AREAS.is || []).indexOf(u.area) !== -1))
    ? u.area : '';
  out.push(_obl ? tp('ask_h_image_area', { area: _obl }) : t('ask_h_image'));
  // OSOBNÍ SLOT (2026-09-25, KUKY „přidáváme další větu… nepůjdeme přes 7“): s vlastní otázkou „jak to souvisí s tím, na co jsem
  // se ptal“, bez ní „How does this reading affect me?“ — týž vzor jako časový slot níž (přesnější věta přebírá místo).
  out.push(u.question ? t('ask_h_asked') : t('ask_h_me'));
  // KONEC ČTENÍ (2026-11-23, BACKLOG 14, owner „dej to tam“): poslední věta má vlastní tip, jen když čtení tak opravdu končí.
  // Single má do té doby nejvýš 6 tipů → se sedmým se vejde pod strop 7 (KUKY 2026-09-25), spready konec nelosují.
  var _ko = _askKonec();
  if (_ko === 1 || _ko === 3) out.push(t('ask_h_two_sides'));
  else if (_ko === 2) out.push(t('ask_h_why_question'));
  // CASOVY SLOT: jen kdyz si clovek zvolil zamer — pak veta k nemu.
  // 2026-10-06 (KUKY „odstranit“): bez záměru už žádný tip. „Why is this showing up now?“ se ptal po PŘÍČINĚ (znamení), kterou
  // NO COLD READING zakazuje — sol začal odpověď odmítnutím 9/9 („Algiz does not say why this appears now“), náhrady „Why does this
  // matter now?“ 8/9 a „What in this belongs to now?“ 8/9 ozvěna (docs/eval/2026-10-06-ask-otazky, pokus B).
  var _zi = _intentIdx(u.intention);
  if (_zi >= 0) out.push(t(['ask_h_when_now', 'ask_h_when_ahead', 'ask_h_when_past'][_zi]));
  var _hi = _seekIdx(u.seeking);
  // 2026-10-06 (KUKY „pryč“): „Does this confirm what I already feel?“ úplně pryč. Rúnar ho z podstaty odmítá (zrcadlo
  // nepotvrzuje, DECISIONS 2026-09-25); do té doby se ukazoval jen při méně než 6 tipech a po odebrání „Why now“ by naskakoval
  // častěji. U hledání Confirmation se řádek vynechá a nic ho nenahrazuje — týž vzor, jaký dřív platil při plném seznamu.
  if (_hi !== 2)
    out.push(_hi > 0 ? t(['', 'ask_h_seek_clarity', '', 'ask_h_seek_challenge', 'ask_h_seek_reflect'][_hi])
                     : t('ask_h_unseen'));
  // 2026-09-25 (KUKY: „při druhém asku mi nabízí stejnou možnost, kterou jsem použil při prvním“): položené otázky pryč.
  var polozene = (_askLog || []).map(function (x) { return String(x.q || '').trim().toLowerCase(); });
  return out.filter(Boolean).filter(function (x) { return polozene.indexOf(x.trim().toLowerCase()) === -1; });
}
// Jedno ze tri hesel zrcadla do #reading-loading-motto (prazdne = prvek chybi, nic nespadne).
function _paintLoadingMotto() {
  var el = document.getElementById('reading-loading-motto');
  if (!el) return;
  el.textContent = _loadingMotto();
}
function toggleAskHints() {
  var btn = document.getElementById('ask-lbl'), box = document.getElementById('ask-hints');
  if (!btn || !box) return;
  var otevrit = box.style.display === 'none';
  btn.setAttribute('aria-expanded', otevrit ? 'true' : 'false');
  box.style.display = otevrit ? '' : 'none';
  if (!otevrit) { box.innerHTML = ''; return; }
  _paintAskHints();
}
function _paintAskHints() {
  var box = document.getElementById('ask-hints');
  if (!box || box.style.display === 'none') return;
  box.innerHTML = '';
  _askHints().forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ask-hint'; b.textContent = t;
    // VLOZI, NEODESLE — volny text ukotvi cteni 3x lepe nez vyber z nabidky (2026-08-16),
    // takze uzivatel musi mit posledni slovo. Kurzor zustava v poli.
    b.onclick = function () {
      var inp = document.getElementById('ask-input');
      if (!inp || inp.disabled) return;
      _askPhStop();                       // rotace placeholderu uz nema co delat
      inp.value = t; inp.focus();
      try { inp.setSelectionRange(t.length, t.length); } catch (e) {}
      toggleAskHints();
    };
    box.appendChild(b);
  });
}

function _askPhStop() { _phStop('ask-input'); }
function _askPhStart() {
  _askPhIdx++;   // kazde otevreni Ask zacina jinde v sade, at to neni porad tataz prvni
  _phRotate('ask-input', _askHints, _askPhIdx);
}
function _askPlaceholder() {
  var phs = _askHints();
  if (!phs.length) return t('ask_placeholder');
  var i = _askPhIdx < 0 ? 0 : _askPhIdx;
  return phs[i % phs.length] || '';
}
// Teaser radka nese jmeno tieru + jazyk, takze se musi prekreslit i pri prepnuti
// jazyka (§13 full-path) — vola ji `_showAsk` i `updateUIText` (runar-app.js).
// Jmeno tieru VZDY z configu, nikdy natvrdo (§8/§15); jazykova varianta je domaci
// inline ternar (vzor runar-app.js:789/798, sdileny helper neexistuje).
// Tarif, který dá víc otázek než můj limit — nejnižší takový (§8: počty z TIERS.*.asks_per_reading, jména z configu).
function _askVyssiTarif(lim) {
  return ['standard', 'premium'].filter(function (k) { return ((TIERS[k] || {}).asks_per_reading || 0) > lim; })[0] || null;
}
function _refreshAskTeaser() {
  var tEl = document.getElementById('ask-teaser');
  if (!tEl || tEl.style.display === 'none') return;
  var lim = _askLimit();
  // 2026-09-30 (KUKY: „u Standard má druhou, kterou Premium odemyká“): vyčerpaný limit → další otázku otevírá vyšší tarif.
  if (lim > 0) {
    var vt = _askVyssiTarif(lim);
    if (!vt) { tEl.style.display = 'none'; return; }
    tEl.textContent = tp('ask_teaser_more', { tier: tierLabel(vt, lang, 'dat') });
    return;
  }
  // 2026-09-25: nejnižší tarif, který Ask má (dnes Standard) — ne natvrdo Premium (§8).
  tEl.textContent = tp('ask_teaser', { tier: tierLabel(_askVyssiTarif(0) || 'premium', lang, 'dat') });
}
// Po poslední povolené otázce: řádek „další otázku otevírá <tarif>“ pod poslední odpovědí (jen když vyšší tarif dá víc).
function _showAskMoreTeaser(pod) {
  var tEl = document.getElementById('ask-teaser');
  var lim = _askLimit();
  if (!tEl || !lim || !_askVyssiTarif(lim)) return;
  if (pod && pod.after) pod.after(tEl);
  tEl.style.display = '';
  _refreshAskTeaser();
}
// Zamčený Ask po ASK (owner 2026-11-01, schválený náhled docs/nahledy/2026-11-01-teasery.html body 1–2): model se NEvolá; pod otázkou se
// rozzáří závoj — Rune Seeker: Rúnarova věta ask_zavoj, řádek ask_teaser pod polem zůstává (upozornil předem); Rune Walker po poslední
// otázce: ask_teaser_more (řádek pod polem ustoupí závoji se stejnou větou). Tlačítko WALK ON AS {TIER} → otevře okno cesty. Otázka
// čeká u tohoto čtení (_askCeka) a po přechodu na vyšší účet se vrátí do pole (_askPoZmeneUctu). Bránu dál drží proxy (asks_per_reading).
function _askZavoj(q) {
  var lim = _askLimit(), vt = _askVyssiTarif(lim);
  if (!vt) return;
  _askCeka('uloz', q);
  var tEl = document.getElementById('ask-teaser'), wrap = document.getElementById('ask-input-wrap'), text;
  if (lim > 0) { if (tEl) tEl.style.display = 'none'; text = tp('ask_teaser_more', { tier: tierLabel(vt, lang, 'dat') }); }
  else text = tp('ask_zavoj', { tier: tierLabel(vt, lang, 'dat') });
  zavoj('zavoj-ask', (tEl && tEl.style.display !== 'none') ? tEl : wrap, text, zavojKrok(vt), function () { openJourney(); }, true);
}
// Čekající otázka ze zamčeného Asku — sessionStorage (přežije odchod do okna cesty a na web v téže kartě). akce: 'uloz' | 'vezmi' | 'pryc'.
// Váže se ke čtení (_lastReadingId; u neuloženého čtení začátek jeho textu): u jiného čtení 'vezmi' nevrátí nic.
function _askCeka(akce, q) {
  var cteni = _lastReadingId || ('t:' + String(_rtNyni().short || '').slice(0, 80));
  try {
    if (akce === 'uloz') sessionStorage.setItem('runar_ask_ceka', JSON.stringify({ q: q, cteni: cteni }));
    else if (akce === 'pryc') sessionStorage.removeItem('runar_ask_ceka');
    else { var c = JSON.parse(sessionStorage.getItem('runar_ask_ceka') || 'null'); return (c && c.q && c.cteni === cteni) ? c.q : ''; }
  } catch (e) {}
  return '';
}
// Návrat s odemčeným Askem (owner 2026-11-01, bod 1: „otázka zůstane uložená a po přechodu … se pošle“). Volá ho fetchUserProfile
// (runar-app.js) po každém načtení profilu. Jen když u čtení svítí závoj Asku a účet teď otázku dovolí: závoj pryč, pole a ASK živé,
// uložená otázka zpět v poli a ASK se rozzáří. Sám ji NEodešle — psaná otázka chce souhlas (_needsQuestionConsent, DECISIONS
// 2026-10-12 (7)) a model se volá jen na klepnutí člověka.
function _askPoZmeneUctu() {
  var el = document.getElementById('ask-runar');
  if (!el || el.style.display === 'none' || !document.getElementById('zavoj-ask') || _askCount >= _askLimit()) return;
  zavojPryc('zavoj-ask');
  var tEl = document.getElementById('ask-teaser'); if (tEl) tEl.style.display = 'none';
  var wrap = document.getElementById('ask-input-wrap'); if (wrap) wrap.style.display = '';
  var inp = document.getElementById('ask-input'), btn = document.getElementById('ask-btn'), q = _askCeka('vezmi');
  if (inp) { inp.disabled = false; if (q) { _askPhStop(); inp.value = q; } }
  if (btn) { btn.disabled = false; btn.textContent = t('ask_btn'); if (q && typeof window.rozsvit === 'function') window.rozsvit(btn); }
}
// Návrat do appky (z okna cesty na web) se svítícím závojem Asku: profil se načte znovu, ať se nový účet projeví bez obnovení stránky.
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('visibilitychange', function () {
  if (document.visibilityState !== 'visible' || !currentUser || !document.getElementById('zavoj-ask')) return;
  if (typeof fetchUserProfile === 'function') fetchUserProfile(currentUser.id);
});

function _showAsk() {
  _askLog = [];
  var el = document.getElementById('ask-runar');
  if (!el) return;
  // Who gets the follow-up = TIERS.<tier>.asks_per_reading (§8), not a tier name spelled out here.
  var canAsk = _askLimit() > 0;
  _askResetThread();
  // Kdo NEMA opravneni, ale JE prihlaseny, dostane teaser: featura je videt cela,
  // jen se s ni neda hnout (KUKY 2026-08-09). Od 2026-11-01 (owner, náhled teaserů bod 1) se s ní hnout DÁ: otázky z nabídky,
  // pole i ASK jsou živé, po ASK se model nevolá a rozzáří se závoj (_askZavoj). Neprihlaseny nevidi nic — jeho dalsi
  // krok je registrace, ne Premium.
  var teaser = !canAsk && !!currentUser;
  if (!canAsk && !teaser) { el.style.display = 'none'; return; }
  _askCount = 0;   // teaser neprojde: _askLimit() je u nej 0
  var tEl = document.getElementById('ask-teaser');
  if (tEl) { tEl.style.display = teaser ? '' : 'none'; if (!teaser) tEl.textContent = ''; }
  _refreshAskTeaser();
  _askPhIdx++;  // rotate the placeholder each time the ask opens
  var inp = document.getElementById('ask-input');
  if (inp) { inp.value = ''; inp.placeholder = _askPlaceholder(); inp.disabled = false; }
  _askPhStart();
  var hb = document.getElementById('ask-hints');
  if (hb) { hb.innerHTML = ''; hb.style.display = 'none'; }
  var hl = document.getElementById('ask-lbl'); if (hl) hl.setAttribute('aria-expanded', 'false');
  var wrap = document.getElementById('ask-input-wrap'); if (wrap) wrap.style.display = '';
  var qEl2 = document.getElementById('ask-question'); if (qEl2) { qEl2.textContent = ''; qEl2.style.display = 'none'; }
  var ans = document.getElementById('ask-answer'); if (ans) { ans.textContent = ''; ans.style.display = 'none'; }
  var btn = document.getElementById('ask-btn'); if (btn) { btn.disabled = false; btn.textContent = t('ask_btn'); }
  setSt('ask-status', '');
  el.style.display = 'block';
}
// Pojistka proti useknutemu follow-upu: kdyz text nekonci terminalni interpunkci,
// orizni ho k posledni cele vete. Radsi kratsi cela myslenka nez fragment bez tecky.
// Nema-li zadnou celou vetu, nech ho byt (fragment > prazdno).
function _trimToSentence(t) {
  if (!t) return t;
  if (/[.!?\u2026]["\u201d\u00bb)]?\s*$/.test(t)) return t;
  var i = Math.max(t.lastIndexOf('.'), t.lastIndexOf('!'), t.lastIndexOf('?'), t.lastIndexOf('\u2026'));
  return i > 0 ? t.slice(0, i + 1).trim() : t;
}

async function askRunar() {
  // Skutecnou branu ma proxy (mode:'ask' + strop asks_per_reading tieru -> 403); tohle jen setri roundtrip.
  var inp = document.getElementById('ask-input');
  var q = inp ? inp.value.trim() : '';
  // Zamčený / vyčerpaný Ask (owner 2026-11-01, body 1–2): model se nevolá, rozzáří se závoj s účtem, který otázku otevře.
  if (_askCount >= _askLimit()) { if (q) _askZavoj(q); return; }
  if (!q) return;
  // 2026-10-12 (DECISIONS 2026-10-12 (7), krok 2): psaná otázka bez souhlasu se neposílá — políčko souhlasu pod polem.
  if (_needsQuestionConsent()) { _showQuestionConsent(inp); setSt('ask-status', t('qconsent_need_ask')); return; }
  var reading = _rtNyni().short || '';
  if (!reading) return;
  var runes = (_lastSegs && _lastSegs.length)
    ? _lastSegs.map(function (s) { return s.rune; }).filter(Boolean).join(', ')
    : (readerRune ? rnPrompt(readerRune) : '');   // do promptu bez glosy (2026-09-24)
  var btn = document.getElementById('ask-btn');
  if (btn) { btn.disabled = true; btn.textContent = t('ask_thinking'); }
  if (inp) inp.disabled = true;   // 2026-09-24: Enter v poli posílal během dotazu druhý Ask (průzkum 2026-09-23)
  setSt('ask-status', '');
  // 2026-09-28 (KUKY k pomalému Asku: „ať je to pro uživatele vizuálně zřetelné“): otázka a „Rúnar listens…“ se ukážou HNED,
  // ne až s odpovědí. Dřív se během čekání změnil jen nápis tlačítka — netrpělivý člověk nevěděl, jestli se něco děje.
  // Kámen tu není, světlo jde tahem značky ᚱ (2027-01-01).
  var cislo = _askCount + 1;
  var wrap = document.getElementById('ask-input-wrap');
  var misto = _askMisto(cislo, q), qEl = misto.q, ans = misto.ans, ansId = misto.id;
  if (ans) {
    ans.innerHTML = '<div class="whispers-loading-inner"><span class="whispers-loading-star">' + znackaSvg({ svetlo: true }) + '</span>'
      + '<div class="whispers-loading-label">' + escapeHtml(t('ask_thinking')) + '</div></div>';
  }
  if (wrap) wrap.style.display = 'none';   // pole se vrátí pod odpověď, až přijde
  ohlas(t('ask_thinking'));
  var sys = buildSysPrompt(activeChar, lang);
  var prompt = _askBuild(reading, q, runes);
  // Attach the follow-up whenever the reading was actually stored — _lastReadingId is set
  // only then, so it is the single gate (never re-check the save conditions here: that is how
  // 'someone' readings silently lost their Ask). Identical for mine + someone.
  var _askEntryId = _uuid();
  // Odpověď patří čtení, u kterého otázka padla (2026-12-29). Každé nové čtení má nové readerTexts; do té doby se odpověď, která dorazila až
  // po START OVER a dalším tahu, vypsala do nového čtení a sebrala mu otázku. Uložená je u svého čtení v deníku.
  // 2026-12-30: „jiné čtení“ je i totéž čtení v druhém jazyce (přepnutí jazyka během odpovědi), proto se porovnává záznam čtení, ne celé readerTexts.
  var _rtA = _rtNyni(), _askCteni = _lastReadingId, _askJazyk = lang;
  var _askJournal = (currentUser && _askCteni)
    ? { kind: 'ask', reading_id: _askCteni, ask_entry_id: _askEntryId, question: q } : null;
  // mode 'ask' = not a cast: it must not draw down the monthly cap (see claude-proxy).
  // Strop odpovědi = RUNAR_MODES.ask.max_tokens (config, §10; historie stropu stojí tam). Do 2026-10-12 tu stál natvrdo
  // a komentář sliboval strop podle jazyka — byl jeden pro oba.
  var askCap = RUNAR_MODES.ask.max_tokens;
  // Neuložené čtení (pro někoho jiného): Ask stejně jako u vlastního — server ho pozná podle podpisu čtení (owner 2026-10-31).
  var _askListek = (!_askJournal && _rtA.voice) ? { ticket: _rtA.voice.ticket, text: _rtA.voice.text } : null;
  var res = await callProxy(sys, prompt, askCap, shouldUseCredit(), SPREAD_COSTS.single.credits, _askJournal, 'ask', _askListek);
  var _jineCteni = _rtNyni() !== _rtA;
  if (res.error) {
    if (_jineCteni) return;
    // chyba: výměna zmizí, jako by se Ask nestal (otázka zůstává v poli k novému pokusu)
    if (cislo === 1) { if (qEl) qEl.style.display = 'none'; if (ans) { ans.innerHTML = ''; ans.style.display = 'none'; } }
    else { if (qEl) qEl.remove(); if (ans) ans.remove(); }
    if (wrap) wrap.style.display = '';
    if (btn) { btn.disabled = false; btn.textContent = t('ask_btn'); }
    if (inp) inp.disabled = false;
    setSt('ask-status', _readingErrMsg(res.error), 'err');
    return;
  }
  var answer = _parseSegments(res.text || '').reading || (res.text || '').trim(); // defensive: unwrap if model returns JSON
  answer = _trimToSentence(answer);  // FU pojistka: nikdy useknuty fragment
  if (_askJournal && res && !res.error && !res.ask_saved) { _pendAdd('pendingAsks', { id: _askEntryId, reading_id: _askCteni, question: q, answer: answer, model_text: res.text, podpis: res.ulozeni }); _flushPending(); }
  (_rtA.log = _rtA.log || []).push({ q: q, a: answer, lang: _askJazyk });   // i když je teď vidět jiné čtení: vrátí se s ním (_askObnov)
  if (_jineCteni) return;
  _askCount++;
  _askLog.push({ q: q, a: answer, lang: _askJazyk });   // rozbor GPT-6 sol + předchozí výměna pro další Ask (krok 2, _askBuild)
  _askCeka('pryc');   // otázka odešla — čekající ze závoje už nepatří nikam
  if (ans) ans.textContent = '';   // pryč „Rúnar listens…“, přichází odpověď
  var pole = _askPole(ans);
  ohlas(answer);
  await stream(ansId, answer);
  if (_rtNyni() !== _rtA) return;   // během vypisování začalo jiné čtení — jeho pole nemazat
  if (pole) {
    if (inp) { inp.value = ''; inp.disabled = false; }
    if (btn) { btn.disabled = false; btn.textContent = t('ask_btn'); }
  }
}

// drawAnother() (DRAW ANOTHER RUNE) pryč 2026-10-27 — owner 2026-10-20 „draw another rune můžeme asi zrušit a nechat jen jedno velké
// Start over“ (DECISIONS 2026-10-20 (1)). Další tah = START OVER (resetReader).

// Volba zpátky na jednu runu, bez vytažených run. Obrazovky nepřepíná (na rozdíl od _setSpreadMode).
function _naJednuRunu() {
  _spreadMode = 'single';
  _spread3Runes = []; _spread5Runes = []; _spread7Runes = []; _spread9Runes = [];
  readerRune = null;
  ['single','kriz','norns','horseshoe','yggdrasil'].forEach(function (m) { var b = document.getElementById('mode-btn-' + m); if (b) _vyber(b, m === 'single'); });
  _updateSpread3Slots(); _updateSpread5Slots(); _updateSpread7Slots(); _updateSpread9Slots();
}
// Smaže výklad z obrazovky čtení bez zásahu do formuláře. Do 2026-12-26 ji volal každý návrat na záložku čtení; teď čtení zůstává (DECISIONS
// 2026-12-26 (2)) a volá ji jen založení stromu a přepnutí jazyka na jiné obrazovce (setLang).
function _resetReadingTab() {
  _konecZalozeni();
  _naJednuRunu();
  readerTexts = {};
  _hdr = null;
  _hideAllSpreadOutputs();
  var _ro = document.getElementById('reader-output'); if (_ro) _ro.style.display = 'none';
  _visitorJoin(false);   // karta po tahu návštěvníka pryč, horní pruh zpět (2026-10-10)
  _hdr = null;
  var _l1 = document.getElementById('layer1-lbl'); if (_l1) { _l1.textContent = t('layer1_lbl'); }
  _syncNornsGate();
}

function resetReader() {
  if (_cteniBezi) { zpetNaFormular(); return; }   // čtení se právě píše a je zaplacené: jen odložit jako ‹ BACK, ukáže se, až dopíše (2026-12-29)
  svickaZtisVse();   // 2026-12-30: hlas čtení, které mizí, hrál dál nad prázdným formulářem (‹ BACK ho zastavoval)
  _clearThought();   // 2026-09-30 (§13)
  _naJednuRunu();
  _hideAllSpreadOutputs();
  readerUser = { d: readerUser.d, m: readerUser.m, y: readerUser.y };   // datum narození zůstává (viz startReading, 2026-10-11)
  readerTexts = {};
  _konecZalozeni();
  document.getElementById('reader-output').style.display = 'none';
  document.getElementById('reader-rune-card').style.display = 'none';
  _visitorJoin(false);
  // 2026-10-19 (vada 6): bez čtení se formulář dřív neukázal (návrat z června) — Start over končil prázdnou obrazovkou.
  if (currentUser && userTier === 'rune_seeker' && userFreeBalance <= 0 && userCredits <= 0) updateAuthUI();
  document.getElementById('reader-setup').style.display = 'block';
  ['r-name','r-question'].forEach(id => {   // r-day/r-month/r-year v HTML nejsou (2026-10-09)
    const el = document.getElementById(id); if (el) el.value = '';
  });
  _hideQuestionConsent();   // 2026-10-12: otázka je pryč, políčko souhlasu k ní taky (DECISIONS 2026-10-12 (7))
  if (activeAppTab === 'reading') _posunNa(0);   // Start over = začátek obrazovky čtení (2026-10-13; Rúnar má od 2026-12-26 vlastní)
  readerUser.intention = '';
  buildPills();
}

// ─── VOICE ───────────────────────────────────────────────
// Místo hlasu (nota a slova) stojí hned pod runou nebo tvarem výkladu a nad textem (owner 2026-12-31, T-55: „pokud chce hlas hned to vidi pokud
// chce jen text scrooluje dolu“). Každý výklad má vlastní okno, místo je jedno a stěhuje se k hlavičce, která je na obrazovce. Zvuk
// žije v pruhu lišty (runar-svicka.js), stěhování ho nezastaví. Ťuká od chvíle, kdy text přišel, i když se ještě píše (2027-01-01).
var _hlasSmi = false;   // smí mít poslední dopsané čtení hlas? (po návratu z druhého jazyka se podle toho místo ukáže zas)
function _hlasMisto(ano) {
  var h = document.getElementById('cap-host'), m = document.getElementById('cap-misto'), l = _hdr && document.getElementById(_hdr.lblId);
  if (!h || !m) return;
  if (ano && l && l.nextElementSibling !== h) l.after(h);
  h.hidden = !ano;
  svickaMistoKresli('cap');
}
// Hláška k chybě hlasu — JEDNO místo pro čtení i deník (§18; do 2026-10-11 stála jen v generateVoice). Měsíční strop a minutový rate
// limit chodí oba jako 429 — rozlišuje je kód chyby; bez toho by tester, kterému došly hlasy, četl „počkej chvíli“ a čekal marně.
// voice_quota_rest = brzda kreditů ElevenLabs (brzdaHlasu v _shared/voice_usage.ts, DECISIONS 2026-10-11 (48)). Strop hlasu má od
// 2026-10-11 jen tester (DECISIONS (61)); počet posílá server, zrcadlo z configu jen pojistka.
function _voiceErrMsg(data, status) {
  if (data && data.error === 'voice_monthly_limit') return tp('err_voice_month', { n: data.limit || VOICE_MONTHLY_LIMIT_TESTER });
  if (data && data.error === 'voice_quota_rest') return t('err_voice_quota');
  if (_prihlaseniVyprselo(status)) return t('auth_expired');   // 2026-10-22: 401 přihlášenému — otevře přihlášení (čtení i deník)
  if (status === 429) return t('err_rate_limited');
  return t('voice_resting');
}

// Hlas dorazil, ale appka ho nepustila (2026-12-29): server o tom neví a čtenář to většinou nenapíše. Tak hlas nehrál do v1004 (zakázaný zdroj
// v hlavičce webu) a přišlo se na to až z hlášení. Jde touž cestou jako chyby skriptů (runar-client-errors.js), bez textu čtení.
function hlasNehraje(err) { if (typeof runarZaznam === 'function') runarZaznam('voice arrived but did not play: ' + ((err && err.message) || '')); }

function _hlasDoPrehravace(hlas) {
  const audio = document.getElementById('cap-a');
  audio._vtCasy = Array.isArray(hlas.casy) ? hlas.casy : null;   // časy slov k TOMUHLE hlasu (2026-12-19); bez nich odhad (_vtZacatky)
  audio.src = URL.createObjectURL(hlas.blob);
  _vtNapoj(audio);   // výklad: tvar, svítící kámen a zlatý text jdou s hlasem (2026-12-19)
  // název na zamčené obrazovce = nadpis čtení, který je vidět (jméno runy / výkladu), bez ozdob
  svickaNazev('cap', function () { var l = [].find.call(document.querySelectorAll('#reader-output .layer1-lbl'), function (e) { return e.offsetParent !== null; });
    if (!l) return '';
    l = l.cloneNode(true); l.querySelectorAll('.vyz,.vyz-pod,.vt-misto,.runa-rada,.rlbl-tvar').forEach(function (x) { x.remove(); });   // jen jméno a volby, ne slova a rady
    return Array.prototype.map.call(l.querySelectorAll('.tema-jmeno,.rlbl-cast'), function (x) { return x.textContent; }).join(' · ') || l.textContent.replace(/[✦~]/g, '').trim(); },
    function () { return (_lastDrawn || []).filter(Boolean); });   // runy na zamčené obrazovce: jedna runa i všechny runy výkladu
  svickaHotovo('cap');   // začne hrát, pokud člověk mezitím neodešel nebo pruh nezavřel
}

async function generateVoice() {
  var voiceText;
  if (_spreadMode === 'kriz') {
    var s5el = document.getElementById('s5-out');
    voiceText = s5el ? s5el.innerText.trim() : '';
  } else if (_spreadMode === 'norns') {
    var s3nEl = document.getElementById('s3-out');
    voiceText = s3nEl ? s3nEl.innerText.trim() : '';
  } else if (_spreadMode === 'horseshoe') {
    var s7el = document.getElementById('s7-out');
    voiceText = s7el ? s7el.innerText.trim() : '';
  } else if (_spreadMode === 'yggdrasil') {
    var s9el = document.getElementById('s9-out');
    voiceText = s9el ? s9el.innerText.trim() : '';
  } else {
    voiceText = document.getElementById('out-short').innerText.trim();
  }
  if (!voiceText) return;
  const deepText = voiceText;
  setSt('st-voice', '');
  // 2026-10-30 (owner „10. ok“ k návrhu čekání): přehrávač se ukáže hned a světlo v něm u noty dýchá, dokud hlas nedorazí (runar-svicka.js).
  // Dřív se do příchodu hlasu změnil jen nápis tlačítka — owner: „po zmáčknutí… vlastně nejde poznat, jestli se něco děje“.
  svickaStop('cap'); svickaTvor('cap');
  var _hlasPrisel = false;
  // Hlas, který dorazí až po START OVER, nezačne hrát v dalším čtení ani mu nesebere tlačítko (2026-12-29; deník to hlídal už dřív).
  // Zaplacený je uložený u svého čtení a pustí se z deníku.
  // 2026-12-30: ani po přepnutí na totéž čtení v druhém jazyce. Hlas patří záznamu čtení a jazyku, ve kterém vzniklo (výklad zůstává ve svém).
  const _rt = _rtNyni();   // čtení, které je na obrazovce (po přepnutí jazyka to není _lastReadingId)
  const _jazykTextu = readerTexts[lang] === _rt ? lang : (Object.keys(readerTexts).find(function (k) { return readerTexts[k] === _rt; }) || lang);
  var _jine = function () { return _rtNyni() !== _rt; };
  var _bezHlasu = function () { svickaStop('cap'); };   // chyba / hlas už zazněl: pruh se zasune
  // Hlas tohohle čtení už jednou dorazil (2026-12-31): po návratu z druhého jazyka se pustí ten. Neuložené čtení by server podruhé odmítl
  // („už zaznělo“), i když ho člověk neslyšel.
  if (_rt.hlas) { _hlasDoPrehravace(_rt.hlas); return; }
  try {
    const { data: { session: elSession } } = await sb.auth.getSession();
    const elHeaders = { 'Content-Type': 'application/json' };
    if (elSession?.access_token) elHeaders['Authorization'] = 'Bearer ' + elSession.access_token;
    // 2026-10-11 (DECISIONS (61)): hlas patří ke čtení — uložené čtení server najde podle reading_id (text vezme z deníku a hlas uloží,
    // další přehrání je zdarma), neuložené nese podpis z claude-proxy (_voiceTicket). `text` posílá appka dál jen kvůli staré verzi
    // serveru, dokud se nová nenasadí; nová ho od ne-admina nebere.
    const res = await fetch(EL_PROXY, {
      method: 'POST', signal: casovyStrop(150000),
      headers: elHeaders,
      body: JSON.stringify({ text: deepText, lang: _jazykTextu, reading_id: _rt.id || undefined,
                             ticket: _rt.voice ? _rt.voice.ticket : undefined, voice_text: _rt.voice ? _rt.voice.text : undefined })
    });
    if (!res.ok) {
      let data = {};
      try { data = await res.json(); } catch (_e) {}
      console.error('voice failed:', res.status, (data && data.error) || '');
      if (_jine()) return;
      // Tohle čtení už jednou zaznělo (neuložené čtení, nebo druhé ťuknutí) — není to chyba, hlas se jen neopakuje.
      _bezHlasu();
      if (data && data.error === 'voice_used') { svickaZaznelo('cap'); return; }
      setSt('st-voice', _voiceErrMsg(data, res.status), 'err'); return;
    }
    const data = await res.json();
    if (data.error) {
      if (_jine()) return;
      _bezHlasu();
      setSt('st-voice', _voiceErrMsg(data, 0), 'err'); return;
    }
    if (!data.audio_url) throw new Error('No audio_url');
    _hlasPrisel = true;
    if (currentUser && typeof syncFreeBalance === 'function') syncFreeBalance(currentUser.id);   // 2026-10-11: počítadlo hlasů v menu
    _rt.hlas = { blob: await hlasBlob(data.audio_url), casy: data.casy };   // zůstane u čtení i po přepnutí jazyka
    if (_jine()) return;
    _hlasDoPrehravace(_rt.hlas);
    setSt('st-voice', '');
  } catch (err) {
    // 2026-10-11: dřív „Voice error: …“ natvrdo anglicky i v islandské appce (technická hláška, třeba výpadek sítě). Člověk dostane hlášku
    // hlasu z UI_TEXT jako u chyby serveru, technický text jde do konzole. Našla ji ráčna ㊾ (anglický text natvrdo v JS readeru).
    console.error('voice error:', err && err.message);
    if (_hlasPrisel) hlasNehraje(err);
    if (_jine()) return;
    _bezHlasu();
    setSt('st-voice', _voiceErrMsg(null, 0), 'err');
  }
}


// ─── MULTI-RUNE SPREAD GENERATE (shared) ────────────────
// One reading flow for all multi-rune spreads. The 4 wrappers below differ
// only in: rune array, min count, prompt builder, tokens, credits, the
// output/label element ids, and the journal kind.
async function _generateSpreadReading(o) {
  _hideAllSpreadOutputs();  // isolate: clear any other spread's pane before this one
  if (o.runes.length < o.min) return;

  _hlasMisto(false); svickaStop('cap');
  setSt('st-voice', '');

  var s1 = document.getElementById('single-layer1');
  var s2 = document.getElementById('single-layer2');
  if (s1) s1.style.display = 'none';
  if (s2) s2.style.display = 'none';
  var out = document.getElementById(o.outputId);
  if (out) out.style.display = 'block';
  // Vymaz THIS spread strip (o.lblId) + text (o.outId) PRED renderem, jinak zustanou
  // glyfy z predesleho cteni (single _generateReading uz maze; spready ne = bug).
  // Sdilene telo => pokryva norns/kriz/horseshoe/yggdrasil + founding najednou (§13).
  var _lbl0 = document.getElementById(o.lblId); if (_lbl0) _lbl0.innerHTML = '';
  var _out0 = document.getElementById(o.outId); if (_out0) _out0.innerHTML = '';
  _clearThought();
  // 2026-10-22 (DECISIONS 2026-10-22 (4) bod 8b, owner „8. b“): návštěvník — runy výkladu v hlavičce a tatáž karta jako po jedné runě
  // (_visitorJoin: čtení je pro Rune Seekery). Proxy se nevolá. Do té doby ho readRune hláškou přepnul zpět na jednu runu.
  if (!currentUser) {
    _hdr = { lblId: o.lblId, outId: o.outId, runes: o.runes.slice(), single: false, cast: _castIdx(readerUser) };
    _paintReadingHeader();
    _visitorJoin(true);
    return;
  }

  var _aqP = document.getElementById('ask-runar'); if (_aqP) _aqP.style.display = 'none';
  var u = readerUser;
  var _castNowS = _castIdx(u);
  _cekejNaText({ lblId: o.lblId, outId: o.outId, runes: o.runes.slice(), single: false, cast: _castNowS });
  var sys = buildSysPrompt(activeChar, lang);
  // 2026-10-23 recept čtení (krok 4): jako u jedné runy — kusy promptu do prompt_draws.kusy, text beze změny.
  var _ss = _skladba(function () {
  var prompt = o.buildPrompt(u, o.runes, lang, corrections);
  prompt += _promptKonec(o.kind, o.runes, lang, _thoughtAllowed());   // myšlenka ✦ (runar-character.js, týž kód jako server)
  return prompt;
  });
  var prompt = _ss.text, _receptS = _ss.kusy.map(function (k) { return k.kus; });
  _lastGen = { sys: sys, prompt: prompt, lang: lang, kind: o.kind, vstup: _vstupCteni(u) };   // pro rozbor GPT-6 sol (jen admin)

  // Journal meta for the SERVER-SIDE save (proxy saves it right after the deduction; two writes, not atomic).
  var _runeDisplay = o.runes.map(function (r) { return ((r.g || '') + ' ' + (rn(r) || '').toUpperCase()).trim(); }).join(' · ');
  var _journalS = (currentUser && (_readingMode === 'mine' || isTester)) ? {
    kind: 'spread', id: _uuid(), rune_name: o.kind, rune_glyph: '✦', lang: lang,
    area: 'spread', aol: u.area || null, seeking: u.seeking || null, intention: u.intention || null,
    question: u.question || null, life_rune: (u.lifeRune && u.lifeRune.n) || null,
    rune_display: _runeDisplay, prompt_version: RUNAR_PROMPT_VERSION, address: userGender,
    reading_mode: _readingMode, draws: _drawsSPinem(prompt, lang, _receptS)
  } : null;
  _lastReadingId = null; _voiceTicket = null;
  // Zakladaci Norny: zdarma a BEZ HLASU (hlas = 95 % ceny cteni, proto se nekona).
  // Cenu vynucuje proxy podle mode='founding', ne tahle dve cisla.
  // `o.kind` je to, co _generateNornsReading() skutecne posila ('NORNS').
  // Do 2026-07-19 tu stalo `o.mode`, coz na predavanem objektu NEEXISTUJE —
  // vyraz byl vzdy false a zakladani se nespustilo ani jednou.
  var _isFounding = (o.kind === 'NORNS' && typeof _foundingPending !== 'undefined' && _foundingPending);
  var res = await callProxy(sys, prompt, o.tokens,
                            _isFounding ? false : shouldUseCredit(o.credits),   // cena spreadu: volné čtení jen na single (2026-10-09)
                            _isFounding ? 0 : o.credits,
                            _journalS, _isFounding ? 'founding' : '');
  if (_lastGen && res && res.model) _lastGen.model = res.model;
  // F3b (2026-11-02): model dostal prompt, který složil a vylosoval SERVER — los (Ask: význam runy) a u admina i text bere appka od něj
  if (_lastGen && res && res.draws) _lastGen.draws = res.draws;
  if (_lastGen && res && res.prompt_admin) { _lastGen.prompt = res.prompt_admin; _lastGen.promptServer = true; }
  if (_lastGen && res && res.usage) _lastGen.usage = res.usage;   // 2026-09-29: cena čtení do reportu (costLabel)
  _lastReadingId = (res && res.reading_id) || (_journalS ? _journalS.id : null);
  _voiceTicket = (res && res.voice) || null;   // jen neuložené čtení; uložené hlas najde podle reading_id
  if (_journalS && res && !res.error && res.text && !res.reading_id) _pendAdd('pendingReadings', { id: _journalS.id, journal: _journalS, model_text: res.text, podpis: res.ulozeni });
  _flushPending();

  if (res.error) _konecCekani();

  if (res.error === 'rate_limited') {
    setSt('st-reader', _readingErrMsg('rate_limited'), 'err');
    return;
  }
  if (res.error === 'no_credits') {
    setSt('st-reader', _readingErrMsg('no_credits'), 'err');
    if (currentUser) { syncFreeBalance(currentUser.id); await fetchUserProfile(currentUser.id); }
    return;
  }
  if (res.error) {
    console.error('spread reading failed:', res.error, res.status || '');
    setSt('st-reader', _readingErrMsg(res.error), 'err');
    if (currentUser) { syncFreeBalance(currentUser.id); await fetchUserProfile(currentUser.id); }
    return;
  }

  var _seg = _parseSegments(res.text || '');
  var _thX = _splitThought(_seg.reading, _seg.segs);   // 2026-09-30: řádek ✦ zvlášť (viz single)
  var text = _thX.reading;
  _lastSegs = _thX.segs;
  _lastDrawn = (o.runes || []).slice();
  readerTexts[lang] = { short: text, deep: '', id: _lastReadingId, voice: _voiceTicket };   // hlas k tomuhle textu (viz single)

  if (currentUser) {
    // Journal saved SERVER-SIDE by the proxy (right after the deduction). Refresh local views.
    if (_readingMode === 'mine') { loadJournal(); }   // 2026-10-12: bez treeLog (STARE_KLICE v runar-app.js)
    await syncFreeBalance(currentUser.id);
  } else { updateAuthUI(); }

  // U zalozeni se hlas NENABIZI — je to textovy ritual a jeho bezplatnost stoji
  // prave na tom, ze se TTS nekona. (Skryte tlacitko neni ochrana, jen dusledna
  // nabidka; EL proxy o typu cteni nevi — zapsano v RUNAR_DECISIONS.)
  _hlasSmi = canUseVoice(o.credits) && !_isFounding;
  await _dosvit();
  var _psani = _vypisCteni(o.outId, text);
  if (_isFounding && !res.error) {
    _foundingPending = false;
    userTreeFounded  = true;
    // 2026-10-11 (KUKY po založení v produkci: „this is rooting před čtením zůstane celou dobu… až si to přečtu a jsem spokojený,
    // tak kliknu na zobrazit strom… a pak teprve se ukáže strom“): příběh zůstává nad čtením, do stromu vede tlačítko pod čtením.
    // Do té doby příběh se čtením zmizel a appka za 4 s sama skočila do stromu (DELAY_FOUNDING_TO_TREE) — čtení nešlo dočíst.
    _foundingDone = true;
    _syncFoundingLock();          // odemknout ostatni spready; pribeh a tlacitko drzi _foundingDone
    if (currentUser && typeof _loadFoundingReading === 'function' && res.reading_id) {
      await _loadFoundingReading(res.reading_id);
    }
  }
  if (!await _psani) return;
  _paintThought(o.outId, _thX.thought);
  _showAsk();
}

function _spreadTokens(key, fallback) {
  return (SPREAD_CONFIG && SPREAD_CONFIG[key]) ? SPREAD_CONFIG[key].tokens : fallback;
}

// Kříž — 5-rune cross
function _generateSpread5Reading() {
  return _generateSpreadReading({ runes: _spread5Runes.filter(Boolean), min: 5, buildPrompt: buildKrizPrompt,
    tokens: _spreadTokens('cross', 1100), credits: SPREAD_COSTS.cross.credits,
    outputId: 'spread5-output', outId: 's5-out', lblId: 's5-kriz-lbl', kind: 'KRIZ' });
}

// Horseshoe — 7 runes
function _generateHorseshoeReading() {
  return _generateSpreadReading({ runes: _spread7Runes.filter(Boolean), min: 7, buildPrompt: buildHorseshoePrompt,
    tokens: _spreadTokens('horseshoe', 1300), credits: SPREAD_COSTS.horseshoe.credits,
    outputId: 'spread7-output', outId: 's7-out', lblId: 's7-horseshoe-lbl', kind: 'HORSESHOE' });
}

// Yggdrasil — 9 worlds
function _generateYggdrasilReading() {
  return _generateSpreadReading({ runes: _spread9Runes.filter(Boolean), min: 9, buildPrompt: buildYggdrasilPrompt,
    tokens: _spreadTokens('yggdrasil', 1800), credits: SPREAD_COSTS.yggdrasil.credits,
    outputId: 'spread9-output', outId: 's9-out', lblId: 's9-yggdrasil-lbl', kind: 'YGGDRASIL' });
}

// Norns — 3-rune fate axis (norns_axis: [0]=urd [1]=verdandi [2]=skuld)
function _generateNornsReading() {
  return _generateSpreadReading({ runes: _spread3Runes.filter(Boolean), min: 3, buildPrompt: buildNornsPrompt,
    tokens: _spreadTokens('norns', 900), credits: SPREAD_COSTS.norns.credits,
    outputId: 'spread3-output', outId: 's3-out', lblId: 's3-norns-lbl', kind: 'NORNS' });
}

// ─── READING MODE ─────────────────────────────────────────────────────────────

// Switch between 'mine' (personal) and 'someone' (for another person, no save).
function switchReadingMode(mode) {
  _readingMode = mode;
  var nameInp = document.getElementById('r-name');
  if (nameInp) nameInp.value = '';
  setSt('st-setup', '');
  _updateReadingForm();
}

// Update Reading setup form based on mode + user state.
// Called on: showAppTab('reading'), lang change, login, name save.
function _updateReadingForm() {
  _paintSpreadCost();   // 2026-09-29: cena čtení se mění s jazykem a s přihlášením
  var isMine    = (_readingMode === 'mine');
  var isRS      = currentUser && (userTier === 'rune_seeker' || userTier === 'standard'
                  || userTier === 'premium' || isAdmin(currentUser.email));
  // Known = mine mode + name known + life rune revealed in ToL
  var knownUser = isMine && !!userName && !!_lifeRuneNum;

  // Mode toggle visibility — RS+ only
  var modeRow = document.getElementById('reading-mode-row');
  if (modeRow) modeRow.style.display = isRS ? 'flex' : 'none';

  // Mode button labels + active state
  var btnMine = document.getElementById('rmode-btn-mine');
  var btnSom  = document.getElementById('rmode-btn-someone');
  if (btnMine) { _vyber(btnMine, isMine); btnMine.textContent = t('reading_mode_mine'); }
  if (btnSom)  { _vyber(btnSom, !isMine); btnSom.textContent = t('reading_mode_someone'); }

  // Card title — always BEFORE WE BEGIN; append name when user is fully known (MY READING mode)
  // 2026-10-21 (owner „A“ — svíčka z náhledu docs/nahledy/2026-10-21-svicka-lucerna-nahled.html): svíčka místo ✦, tenká linka jako ikony
  // záložek, ve vlastním prvku #card1-svicka — rozzáří se jen ona (_svickaPriOtevreni v runar-app.js), ne celý nadpis.
  var titleEl = document.getElementById('reader-card1-lbl');
  var nadpis = (knownUser && userName && isMine) ? t('reader_card1_lbl') + ', ' + userName.toUpperCase() : t('reader_card1_lbl');
  // 2026-10-21 (owner „není vycentrovaná … odstraň ten podtácek … celá svíčka s plamenem bude mírně zářit“): bez podtácku; vertical-align 0
  // změřeno inkoustem na střed textu (−0.42em dávalo 5,1 px níž); stálá jemná záře drop-shadow.
  // 2026-10-30 (owner „Z3 — svíčka kadidlo, to by šlo“): kadidlo místo svíčky — rituál nabízí „svíčku nebo kadidlo“ a svíčka teď znamená
  // přehrávač hlasu. Tvar K1 z náhledu docs/nahledy/2026-10-30-papir.html (owner „K1 je dobrý, dej to do appky, ale bez těch čárek nad
  // tyčkou“): tyčinka šikmo v misce; kouř jen při zapálení (.kad-hori, _svickaPriOtevreni v runar-app.js), vychází z konce tyčinky
  // (15.6, 9.4) — pramínky jsou kreslené od (12, 14), proto posun. Rozmazání kouře = filtr přímo v ikoně (jediná instance na stránce).
  // 2026-10-31 (owner „kadidlo níž než text, znova, tohle už tu bylo“): K1 má těžiště níž než svíčka (inkoust 9,4–20,6 z 24, svíčka byla
  // na středu), se starým vertical-align 0 sedělo 3,2 px pod středem písmen (změřeno: inkoust ikony × výška verzálek Cinzel, 11,2 px).
  // .28em = ten rozdíl v em, drží i na telefonu. Hlídá smoke ㊎ verify_telefon.js (střed kresby = střed písmen ±1 px).
  if (titleEl) titleEl.innerHTML = '<span id="card1-ikona" style="display:inline-block;vertical-align:.28em;margin-right:0.45em">'
    + '<svg class="atab-ikona" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"'
    + ' aria-hidden="true" style="margin-right:0;vertical-align:top;overflow:visible;filter:drop-shadow(0 0 2.5px rgba(255,191,0,0.55))">'
    + '<defs><filter id="kadMlha" x="-80%" y="-50%" width="260%" height="200%"><feGaussianBlur stdDeviation="1.5"/></filter></defs>'
    + '<path d="M5.5 17h13"/><path d="M6.5 17c.6 2.4 2.7 3.6 5.5 3.6s4.9-1.2 5.5-3.6"/><path d="M10.4 17l5.2-7.6"/>'
    + '<g transform="translate(3.6 -4.6)"><circle class="kad-zhava" cx="12" cy="14.7" r="1.1"/><g filter="url(#kadMlha)">'
    + '<path pathLength="100" class="kad-dym kad-d1" d="M12 14C11.7 10.5 12 7 12.6 4C13.2 1 14.4 -2 16 -5.5"/>'
    + '<path pathLength="100" class="kad-dym kad-d2" d="M12 14C11.6 10 12.4 6.5 13.6 4C15.2 1 19.5 -2 28 -4.5"/>'
    + '<path pathLength="100" class="kad-dym kad-d3" d="M12 14C12.4 10 14 7 16.4 5C19.5 2.6 25 1.8 35 1"/></g></g></svg></span>'
    + String(nadpis).replace(/&/g, '&amp;').replace(/</g, '&lt;');   // „+“ rozbalovače = ::after jako u ostatních (runar-reader.css)

  // Note text — same message for both known and unknown (MY READING); different for FOR SOMEONE
  var noteEl = document.getElementById('reader-note');
  if (noteEl) {
    if (!isMine) noteEl.textContent = t('setup_someone_note');
    else         noteEl.textContent = t('reader_note');
  }

  // Řádek rodu oslovení (jen IS) mluví o majiteli účtu („Hvernig Rúnar ávarpar þig“) — ve čtení pro někoho neplatí, skrýt (2026-10-16,
  // A3.2). Patří sem, ne do updateUIText (§14): závisí na režimu; _updateGenderVisibility zůstává jen podle jazyka a volá se dřív.
  var genderRow = document.getElementById('setup-gender-row');
  if (genderRow) genderRow.style.display = (lang === 'is' && isMine) ? 'block' : 'none';

  // Name row — hidden when own reading and user is fully known
  var nameRow = document.getElementById('setup-name-row');
  if (nameRow) nameRow.style.display = knownUser ? 'none' : 'block';

  // Name label + placeholder
  var nameLbl = document.getElementById('name-lbl');
  var nameInp = document.getElementById('r-name');
  if (nameLbl) nameLbl.textContent = isMine ? t('name_lbl') : t('setup_for_name_lbl');
  if (nameInp) nameInp.placeholder = isMine ? t('name_ph') : t('setup_for_name_ph');

  // Návštěvník čtení nedostane (proxy ho odmítá, 401) — tlačítka mu ho neslibují (KUKY 2026-10-10: „nechal jsem si udělat čtení
  // a tohle jsem dostal… bez jakékoliv zprávy“). Do té doby i jemu „BEGIN THE READING“ a „HEAR RÚNAR SPEAK“. Stavový text patří sem,
  // ne do updateUIText (§14). Text tlačítka tahu určuje _speakBtnKey pro všechny výklady (2026-10-10).
  setText('begin-btn', t(currentUser ? 'begin_btn' : 'begin_btn_visitor'));
  setText('btn-speak', t(_speakBtnKey()));
}

// 2026-10-10 večer: _syncVisitorDraw (návštěvník rovnou k tahu, bez formuláře — 2a3f03b) vrácen CELÝ. KUKY po 2a3f03b: „neopravuješ
// dvě věci, vracíš, co jsi zkurvil“; CODE-tune tehdy (9b28dfa) opravil jen Norny a fotku a formulář nechal pryč → KUKY 21:55: „znova
// se vracíme k tomu, co jsi rozjebal a nenapravil“. Návštěvník má zase formulář jako přihlášený (zamčené volby, DRAW A RUNE).

// Norns = NORMALNI placeny spread (2 kredity) pro KAZDEHO prihlaseneho (KUKY 2026-08-03,
// oprava regrese: founding gate driv skryl Norns i jako normalni spread). Nize je o FOUNDINGU:
// Duvod je rituálni i prakticky: Norny jsou zakladani stromu a to je KROK 2 —
// server je bez zivotni runy stejne odmitne (claude-proxy, mode 'founding').
// Tohle je jen dusledna nabidka, ne ochrana; branou je proxy.
// Behem zakladani jsou ostatni spready NEDOSTUPNE. Zalozeni je ritual s jednim
// krokem, ne nabidka — a kdyby uzivatel odesel do jineho spreadu, priznak
// _foundingPending by mu zdarma zaplatil neco jineho, nez si vybral.
function _syncFoundingLock() {
  var lock = (typeof _foundingPending !== 'undefined') && _foundingPending;
  // Formular (oblast zivota, co hledas, pro koho) u zakladani nedava smysl —
  // ritual je dany, ne konfigurovatelny. Owner na nej narazil a nevedel, proc tam je.
  var setup = document.getElementById('reader-setup');
  var story = document.getElementById('founding-story');
  if (setup) {
    if (lock) {
      setup.style.display = 'none';
    } else {
      // Neukazovat setup zpet, kdyz uz bezi cteni (rune-card nebo output viditelny).
      // _syncFoundingLock jede i z async fetchUserProfile ~1-2s po startu cteni; bez teto
      // podminky prekryl rozdelane cteni formularem (oprava KUKY 2026-08-03).
      var _rc = document.getElementById('reader-rune-card');
      var _ro = document.getElementById('reader-output');
      var _mid = (_rc && _rc.style.display !== 'none') || (_ro && _ro.style.display !== 'none');
      if (!_mid) setup.style.display = '';
    }
  }
  var hotovo = (typeof _foundingDone !== 'undefined') && _foundingDone;   // po založení příběh zůstává nad čtením (2026-10-11)
  var ftt = document.getElementById('founding-to-tree');
  if (ftt) { ftt.style.display = hotovo ? '' : 'none'; if (hotovo) ftt.textContent = t('atab_tree'); }
  if (story) {
    story.style.display = (lock || hotovo) ? 'block' : 'none';
    if (lock || hotovo) {
      var sl = document.getElementById('founding-story-lbl');
      var stx = document.getElementById('founding-story-text');
      if (sl)  sl.textContent  = t('founding_story_lbl');
      if (stx) stx.textContent = t('founding_story_text');
    }
  }
  ['single','kriz','horseshoe','yggdrasil'].forEach(function (m) {
    var b = document.getElementById('mode-btn-' + m);
    if (!b) return;
    b.disabled = lock;
    b.style.opacity = lock ? '0.35' : '';
    b.style.pointerEvents = lock ? 'none' : '';
  });
}

// Konec pohledu po založení (příběh + tlačítko do stromu): jakmile člověk jde dál — jiný výklad, další tah, START OVER, návrat do záložky.
function _konecZalozeni() {
  if (typeof _foundingDone !== 'undefined' && _foundingDone) { _foundingDone = false; _syncFoundingLock(); }
}

function _syncNornsGate() {
  // Norny vidí každý, i návštěvník — jako ostatní spready; runy vytáhne a dostane kartu jako po jedné runě (2026-10-22, _generateSpreadReading).
  // KUKY 2026-10-10: „proč jsi smazal NORN?“ Do té doby has = !!currentUser: návštěvníkovi se Norny skryly po přepnutí záložky
  // a CODE-tune je 2a3f03b skryl i při čerstvém načtení. Founding rozlišuje _foundingPending, ne viditelnost.
  var has = true;
  var btn = document.getElementById('mode-btn-norns');
  var row = document.getElementById('spread-mode-row');
  if (btn) btn.style.display = has ? '' : 'none';
  if (row) row.classList.toggle('no-norns', !has);
  // Kdyby uzivatel v Nornach stal a runu ztratil (odhlaseni, reset), nesmi
  // zustat ve skrytem modu — spadl by do slotu, ktery nevidi.
  if (!has && typeof _spreadMode !== 'undefined' && _spreadMode === 'norns') {
    _setSpreadMode('single');
  }
  _syncFoundingLock();
}
