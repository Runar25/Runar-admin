// ═══════════════════════════════════════════════════════
// RÚNAR · TREE OF LIFE
// Life rune reading, DOB handling, tree name, side panel controls
// Depends on globals: lang, currentUser, userTier, readerUser,
//   activeChar, corrections, sb, RUNAR_MODES, RUNES,
//   DELAY_ERROR_RESET, DURATION_SAVED
// Depends on functions: t(), callProxy(), buildSysPrompt(),
//   buildLifeRunePrompt(), getCorrPrompt(),
//   fetchUserProfile(), showAppTab()
// ═══════════════════════════════════════════════════════

// ─── TREE OF LIFE ─────────────────────────────────────────────────────────────

// Cached life rune reading from DB
var _lifeRuneText  = null;  // text of generated reading
var _nameLoreFor   = null;  // pro KTERE severske jmeno rozbor vznikl (pise server)
var _nameLoreCount = 0;     // kolik rozboru od modelu uz probehlo (pise server, strop NAME_LORE_LIMIT)
var _nameLoreText  = null;  // rozbor jmena — SAMOSTATNA volba vedle zivotni runy (2026-09-11)
var userTreeFounded = false;   // z DB (tree_founded_at) — server-only sloupec
var _foundingPending = false;  // uzivatel klikl na zalozeni; ceka se na Norny
var _foundingDone = false;     // po zakladacich Nornach: pribeh zustava nad ctenim, pod nim tlacitko do stromu (2026-10-11)
var _foundingText = null;      // text zakladacich Norn (z readings)
var _lifeRuneLang  = null;  // lang of stored reading
var _lifeRuneNum   = null;  // rune number 1-24

// Show Tree tab — renders correct state based on tier + data
// FREE-SOLO living tree (ADMIN-only beta) — crown-composer tree grown from ALL your readings.
// Source = the `readings` table (journal). Trunk = life rune; branches grow from readings.
// Popisek, který uživatel naklikal -> kanonický slug, kterým mluví strom.
// AREAS/INTENTIONS (runar-runes.js) jsou index-paralelní pole; tady se z nich
// jen ČTE. Tvarové mapování (co znamená která oblast pro růst) si strom drží
// sám — proto slugy bydlí tady, ne ve sdílené vrstvě.
// Pořadí MUSÍ sedět na AREAS.en/AREAS.is. Hlídá smoke ⑬ (porovnává délky).
var TREE_AREA_SLUG = ['love', 'purpose', 'career', 'healing', 'spirituality', 'family', 'inner', 'crossroads'];
// DRUH seekingu (2026-10-11): novy strom tvaruje vetev i koren podle druhu. Poradi MUSI sedet na SEEKS.en/SEEKS.is; hlida smoke ⑬.
var TREE_SEEK_SLUG = ['general', 'clarity', 'confirmation', 'insight', 'reflection'];

// _labelIndex(label, pack) bydlí v runar-utils.js (2026-11-23).
function _areaSlug(label) {
  var i = _labelIndex(label, typeof AREAS !== 'undefined' ? AREAS : null);
  return i >= 0 ? (TREE_AREA_SLUG[i] || null) : null;
}
// Záměr jako slug labu (past / present / decision = INT_AXIS v runar-tree-prod.js), index-paralelní s INTENTIONS (Right now ·
// Decision ahead · Understanding the past). Do 2026-10-11 (port) sem šla osa Noren (urd/verdandi/skuld) pro starý renderer.
var TREE_INT_SLUG = ['present', 'decision', 'past'];
function _intentionSlug(label) {
  var i = _labelIndex(label, typeof INTENTIONS !== 'undefined' ? INTENTIONS : null);
  return i >= 0 ? (TREE_INT_SLUG[i] || null) : null;
}
// Seeking: aplikace ho u kazdeho cteni uklada (readings.seeking); do stromu jde DRUH (TREE_SEEK_SLUG). Do 2026-10-11 sem sla osa Noren
// (SEEKS.norns: Clarity i Confirmation = verdandi, Insight i Reflection = urd) — pro stary strom (vyska) stacila, novy tvaruje vetve
// a koreny podle druhu a ty by splynuly (KUKY 2026-10-11: "musi to byt driv, nez to posleme do produkce"). runar-tree-prod.js seeking necte.
function _seekSlug(label) {
  var i = _labelIndex(label, typeof SEEKS !== 'undefined' ? SEEKS : null);
  return i >= 0 ? (TREE_SEEK_SLUG[i] || null) : null;
}

function readingsToTreeLog(rows) {
  var byGlyph = {};
  RUNES.forEach(function(r){ byGlyph[r.g] = ((r.elements && r.elements[0]) || 'Earth').toLowerCase(); });
  // Blank/Óðinn: v runar-runes.js má elements ['Water','Shadow'], takže první je Water.
  // Strom ji ale řadí ke SHADOW (§3 RUNAR_TREE.md — studené a skryté runy) a renderer
  // pro ni má připravenou duchovní větev jako el:'shadow' (runar-branch.js, k:'odinn').
  // Přepisuje se TADY, ne ve sdílených datech — pořadí elementů čte i výklad čtení.
  var BLANK_G = null;
  RUNES.forEach(function(r){ if (r.n === 'Blank') { BLANK_G = r.g; byGlyph[r.g] = 'shadow'; } });
  // Klíče run labu (runar-branch.js: k ↔ g); Blank je tam 'odinn' s jiným glyfem, proto podle příznaku. Bez RunarBranch (kontrola ⑬
  // ve VM) zůstane glyf — strom ho tam nekreslí.
  var keyOf = {}, ODINN = null;
  ((typeof window !== 'undefined' && window.RunarBranch && window.RunarBranch.RUNES) || []).forEach(function (b) {
    keyOf[b.g] = b.k; if (b.k === 'odinn') ODINN = b.k; });
  var out = [];
  (rows || []).forEach(function(row) {
    var name = (row.rune_name || '').toUpperCase();
    var isSpread = /NORNS|KRIZ|CROSS|COMPASS|HORSESHOE|YGGDRASIL/.test(name);
    var st = row.short_text || '';
    var src = (row.rune_glyph || '') + ' ' + st;
    if (!isSpread) {
      // Jednoduché čtení: runa jen z políčka runy, nikdy z prózy, kterou napsal model (BACKLOG „spread_data“, 2026-11-14).
      // Dvě staré THE GATHERING (políčko ✦, runy jen v textu) tím ze stromu vypadnou — owner 2026-11-14: „nejsou vůbec
      // důležitá … úplně vynechat“. Až Gathering přijde jako spread, patří do isSpread výš, ne zpátky sem.
      src = row.rune_glyph || '';
    }
    var runes = [];
    // Ptáme se, jestli je znak ZNÁMÝ GLYF, ne jestli padne do runového rozsahu.
    // Rozsahová podmínka tiše vynechávala Blank ('○' je U+25CB) a tím maže celé čtení.
    // Zbytkové riziko, které tím vědomě beru: kdyby model napsal '○' do prózy, přibude
    // fantomová duchovní větev. Menší zlo než mazat zaplacené čtení — a §5 stejně
    // zakazuje '○' jako zobrazení Blank runy, takže do Rúnarova slovníku nepatří.
    for (var i = 0; i < src.length; i++) {
      var g = src.charAt(i);
      if (!byGlyph[g]) continue;
      runes.push(g === BLANK_G ? { rune: ODINN || g, g: g, el: 'shadow', blank: true }
                               : { rune: keyOf[g] || g, g: g, el: byGlyph[g] });
    }
    if (!runes.length) return;
    if (!isSpread) runes = [runes[0]];
    var area = (row.area && row.area !== 'spread') ? row.area : (row.aol || null);
    out.push({ spread: isSpread ? name.toLowerCase() : 'single', runes: runes,
               area: _areaSlug(area), intention: _intentionSlug(row.intention), seeking: _seekSlug(row.seeking),
               at: row.drawn_at || null, id: row.id || null });   // at = kdy čtení vzniklo, jen pro popisek posuvníku (2026-10-11); renderer ho nečte
  });
  return out;
}

// Přehrávání růstu. Celý log si držíme tady; posuvník mění jen KOLIK z něj se pošle.
var _treeLog  = [];      // všechna čtení, chronologicky
var _treeRkey = null;    // klíč životní runy pro renderer
var _treeDob  = null;
var _treeSeekWired = false;
var _treeFrameSh = null;         // svislý rám celého stromu (renderer) — přehrávání historie ho drží, ať strom při růstu neposkakuje
var _treeFrameH = null;          // výška plátna celého stromu (plátno je oříznuté na strom) — přehrávání ji drží, ať posuvník neposkakuje
var _foundingReadingId = null;   // id zakládacích Norn (user_profiles.founding_reading_id, píše server) — jdou ve stromě první

// ── OVLÁDÁNÍ STROMU (2026-10-11, KUKY „12. ano · 13. ano · plná šířka“; strom zatím vidí jen admin) ──
// Proč: s novým stromem trvá jedno nakreslení na středním telefonu ~2 s (DECISIONS 2026-10-11 (29)), takže se strom nesmí kreslit
// při každém pohybu prstu. Posuvník při tažení mění jen popisek a kreslí po puštění; šipky ‹ › posunou přesně o jedno čtení
// (posuvník při 400 čteních přeskakuje — KUKY) a podržením jedou rychle. Přiblížení: dva prsty, dvojité ťuknutí, tažení přiblíženého,
// tlačítka + − a „celý strom“; během gesta se jen zvětší obraz (CSS transform), ostrý strom se nakreslí po něm (KUKY „8. to je dobrý“).
// Nepřiblížený strom nechytá prst (touch-action: pan-y) — jinak by se na telefonu nedalo odjet pod strom.
var _tv = { z: 1, x: 0, y: 0 };   // pohled: zvětšení a posun v souřadnicích modelu (W×H rendereru)
var TREE_ZMAX = 6;
var _treeAim = null;               // místo posledního ťuknutí (model) — tam míří tlačítko +

// Vykreslí strom ve stavu „po n čteních". n === null nebo n === délka logu = celý strom.
// Renderer počítá věk z délky logu, takže kratší log = MLADŠÍ strom, ne jen chudší.
// Na nule se rozsvítí zakládací stav (founding), tedy tři kořeny bez koruny.
function _drawTreeAt(n) {
  var cv = document.getElementById('tree-living-canvas');
  if (!cv || !window.RunarTreeProd || !_treeRkey) return;
  var full = (n == null || n >= _treeLog.length);
  var view = full ? _treeLog : _treeLog.slice(0, n);
  _treeViewN = n;
  _treePick = window.RunarTreeProd.render(cv, { log: view, rune: _treeRkey, dob: _treeDob, view: _tv, sel: _treeSelK,
                                                frameSh: full ? null : _treeFrameSh, frameH: full ? null : _treeFrameH }) || null;
  // Rám z celého stromu (2026-10-11, KUKY „strom je nepřirozeně nízko“; týž den „posuvník mnohem blíže kořenům … posouvat dynamicky
  // s tím, jak roste strom“): plátno je oříznuté na strom, posuvník pod ním roste se stromem; přehrávání drží rám celku.
  if (full && _treePick) { _treeFrameSh = _treePick.frameSh; _treeFrameH = _treePick.H; }
  cv.style.transform = '';   // náhled gesta pryč až s hotovým ostrým stromem — v témže snímku, bez probliknutí
  _treeHighlight(cv);
  _treeZoomUi();
  _treeSeekLabel(n);
}

// Runa z glyfu jako holá linka z RUNE_SVGS (§5: kresba, ne písmo — písmo se na zařízeních liší). Blank se hledá podle příznaku:
// v datech větví má glyf '◇', v runar-runes.js '○'.
function _treeRuneSvg(g, blank, cls) {
  var rr = RUNES.filter(function (q) { return blank ? q.n === 'Blank' : q.g === g; })[0];
  return rr ? runeSvg(rr, { frame: false, cls: cls }) : '';
}
// Datum čtení jako v deníku — týmž pomocníkem datumUI (runar-utils.js), i se zálohou pro prohlížeč bez islandských dat. Do 2026-10-11
// tu stála vlastní kopie té logiky (CODE-tree); deník zálohu neměl a CODE-tree v BACKLOGu navrhl jeden pomocník pro oba (§18).
function _treeDatum(iso) {
  return datumUI(iso, lang);
}

// Popisek posuvníku: kolikáté čtení, kdy vzniklo a jeho runy (holá linka, §5). U celého stromu jen souhrn.
function _treeSeekLabel(n) {
  var lbl = document.getElementById('tree-seek-lbl');
  if (!lbl) return;
  var total = _treeLog.length;
  if (n == null || n >= total) { lbl.textContent = tp('tree_hist_all', { casts: vn('cast', total, lang) }); return; }
  if (n <= 0) { lbl.textContent = t('tree_hist_seed'); return; }
  var r = _treeLog[n - 1] || {}, datum = _treeDatum(r.at);
  var runy = (r.runes || []).map(function (x) { return _treeRuneSvg(x.g || x.rune, x.blank, 'tsl-rune'); }).join('');
  lbl.innerHTML = escapeHtml(tp('tree_hist_at', { k: n, n: total })) + (datum ? ' · ' + escapeHtml(datum) : '') +
    (runy ? '<span class="tsl-runes">' + runy + '</span>' : '');
}

// ── INSPEKCE VĚTVE (admin diagnostika) ────────────────────────────────────
// Aby owner mohl místo „nějaká větev poskočila" říct „tahle: Kenaz / oheň / 4 čtení".
// Portováno z labu (crown-composer.html · _pick + showInspect).
var _treePick = null;
var _treeInspWired = false;
var _treeSelK = null;    // index vybrane vetve; drzi se pres posun posuvniku
var _treeViewN = null;   // aktualni poloha posuvniku (kvuli prekresleni po kliku)

function _inspHint() {
  var box = document.getElementById('tree-insp');
  if (box) box.innerHTML = '<span class="ti-dim">' + t('tree_insp_hint') + '</span>';
}

function _inspShow(m) {
  var box = document.getElementById('tree-insp');
  if (!box) return;
  // Hodnoty jsou NAŠE data (runar-branch.js), ne uživatelský vstup — proto se
  // nescreenují. Kdyby sem někdy šel text od uživatele, musí projít escapeHtml.
  var poradi = (m.ord != null) ? (' <span class="ti-dim">· ' + (m.ord + 1) + '.</span>') : '';
  var dalsi  = (m.rank && m.rank.length > 1)
      ? ('<br><span class="ti-dim">' + t('tree_insp_rank') + ' ' + m.rank.join(' › ') + '</span>') : '';   // 2026-10-10 §31: do té doby natvrdo česky
  // Picky labu (od portu 2026-10-11) nemají u kořenů a větviček ætt, svět ani počet → jen to, co je (dřív by stálo „undefined“).
  var radek = [m.el, m.aett, m.world].filter(function (x) { return x != null && x !== ''; }).join(' <span class="ti-dim">·</span> ');
  var pocet = (typeof m.count === 'number') ? ('<br>' + tp('tree_insp_count', { casts: vn('cast', m.count, lang) })) : '';
  box.innerHTML =
    '<span class="ti-glyph">' + (_treeRuneSvg(m.g, m.blank, 'ti-rune') || m.g || '') + '</span><b>' + (m.name || '') + '</b>' + poradi +   // §5 kresba (2026-10-11; dřív písmo)
    (radek ? '<br>' + radek : '') + pocet + dalsi;
}

// Obtáhne vybranou větev zlatou linkou a zároveň obnoví panel — takže když
// posuneš posuvník, VIDÍŠ, jestli ta samá větev změnila runu. To je celý smysl:
// odlišit „strom se změnil, protože přibylo čtení" od „změnil se sám".
function _treeHighlight(cv) {
  // Zlatou linku kreslí od portu (2026-10-11) renderer sám (sel → lab, ve své transformaci s auto-fitem); tady jen panel.
  if (_treeSelK == null || !_treePick || !_treePick.pick) return;
  var sel = null, p = _treePick.pick;
  for (var i = 0; i < p.length; i++) if (String(p[i].k) === String(_treeSelK)) sel = p[i];
  if (!sel) { _inspHint(); return; }   // vetev v tomhle stavu jeste neexistuje
  _inspShow(sel.meta);
}

// ── EXPORT STAVU (admin) ──────────────────────────────────────────────────
// Zkopíruje log stromu do schránky. Owner ho vloží do chatu a Code si strom
// postaví přesně u sebe — místo aby usuzoval z obrázků.
function exportTreeState() {
  var box = document.getElementById('tree-insp');
  var ta  = document.getElementById('tree-export-ta');
  var payload = {
    v: 1,
    ts: new Date().toISOString(),
    lang: lang,
    dob: _treeDob,            // dobSeed = hash(d-m-y) -> bez toho reprodukce nesedne
    rune: _treeRkey,          // klic zivotni runy (kmen: naklon + barva)
    viewN: _treeViewN,        // poloha posuvniku, na ktere si owner necheho vsiml
    n: _treeLog.length,
    // Popis sloupcu primo v datech — at se to da precist i bez tohohle kodu.
    // Priznak blank MUSI ven: Blank ma v runar-runes.js glyf '○', ale v branch datech
    // je jako 'odinn' s glyfem '◇' — mapovani jde pres priznak, ne pres glyf. Bez nej
    // by Odinn v rekonstrukci vypadl z poradi run a strom by se rozesel.
    // (Nalezeno zpatecni zkouskou 2026-07-19: 4 blank v originale, 0 v rekonstrukci.)
    cols: ['spread', 'area', 'intention', 'runes[key,el,blank?1]'],   // od portu 2026-10-11 klíče run labu (dřív glyf)
    log: _treeLog.map(function (r) {
      return [ r.spread, r.area || '', r.intention || '',
               (r.runes || []).map(function (x) {
                 return x.blank ? [x.rune, x.el, 1] : [x.rune, x.el];
               }) ];
    })
  };
  var json = JSON.stringify(payload);
  var kb   = (json.length / 1024).toFixed(1);

  function hotovo() {
    if (box) box.innerHTML = '<span class="ti-dim">' +
      tp('tree_export_ok', { casts: vn('cast', _treeLog.length, lang), kb: kb }) + '</span>';
  }
  function nouzovka() {
    // Schranka umi selhat (odepreny pristup, nezabezpeceny kontext) — pak at ma
    // owner text aspon oznaceny k rucnimu zkopirovani, ne prazdny klik.
    if (ta) { ta.style.display = 'block'; ta.value = json; ta.focus(); ta.select(); }
    if (box) box.innerHTML = '<span class="ti-dim">' + t('tree_export_fail') + '</span>';
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(json).then(hotovo, nouzovka);
    } else { nouzovka(); }
  } catch (e) { nouzovka(); }
}

// Ťuknutí -> nejbližší bod větve do 22 px plátna. Klient → plátno (W×H rendereru přes obdélník scény) → model (odečte přiblížení).
// Volá ji ovládání po jednom ťuknutí (_tUp), ne samostatný 'click': dvojité ťuknutí by ji pustilo dvakrát (2026-10-11).
function _inspHitAt(px, py) {
  if (!_treePick || !_treePick.pick || !_treePick.pick.length) return;
  var B = _treeBox();
  if (!B) return;
  var v = _treePick.view || { z: 1, x: 0, y: 0 }, cxp = (px - B.left) * B.k, cyp = (py - B.top) * B.k;
  var mm = _treePick.toModel ? _treePick.toModel(cxp, cyp) : { x: (cxp - v.x) / v.z, y: (cyp - v.y) / v.z };   // lab: auto-fit + přiblížení
  var mx = mm.x, my = mm.y;
  var best = null, bd = 22 / (_treePick.scale || v.z);   // dosah ťuknutí na obrazovce stejný i v přiblížení
  for (var i = 0; i < _treePick.pick.length; i++) {
    var p = _treePick.pick[i];
    for (var j = 0; j < p.pts.length; j++) {
      var dx = p.pts[j].x - mx, dy = p.pts[j].y - my;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bd) { bd = d; best = p; }
    }
  }
  var k = best ? best.k : null;
  // Výběr se nezměnil → nepřekreslovat: ťuknutí slouží i jako cíl pro +, a překreslení stojí s novým stromem na telefonu ~2 s.
  if (k === _treeSelK) return;
  _treeSelK = k;
  _drawTreeAt(_treeViewN);
  if (k == null) _inspHint();
}

// Zlatá výplň dráhy — týž mechanismus jako audio seek (_capPct v runar-app.js; do 2026-10-11 tu stál odkaz na runar-reading.js:625).
// 2026-10-11: --p (0–1) místo --pct — výplň teď končí na středu jezdce (vysvětlení u .cap-seek v CSS).
function _treeSeekPaint(el) {
  var max = +el.max || 1;
  el.style.setProperty('--p', Math.min(1, Math.max(0, +el.value / max)).toFixed(4));
}

// ── Ovládání stromu: scéna, pohled, gesta, šipky (proč → OVLÁDÁNÍ STROMU výš) ──
// Obdélník scény (#tree-stage), ne plátna: plátno má během gesta CSS transform a jeho obdélník by lhal.
function _treeBox() {
  var st = document.getElementById('tree-stage');
  if (!st) return null;
  var r = st.getBoundingClientRect();
  if (!r.width || !r.height) return null;   // skrytá záložka → 0×0 → dělení nulou; radši nic
  var W = (_treePick && _treePick.W) || 560;
  return { left: r.left, top: r.top, width: r.width, height: r.height, k: W / r.width };
}
function _tvClamp(v) {   // strom nesmí z plátna odjet: okraj modelu nejvýš na okraj plátna
  var W = (_treePick && _treePick.W) || 560, H = (_treePick && _treePick.H) || 900;
  var z = Math.max(1, Math.min(TREE_ZMAX, v.z));
  if (z <= 1.001) return { z: 1, x: 0, y: 0 };
  return { z: z, x: Math.min(0, Math.max(W - W * z, v.x)), y: Math.min(0, Math.max(H - H * z, v.y)) };
}
// Přiblížit na z1 tak, aby bod pod (cx, cy) zůstal na místě (dvojité ťuknutí, tlačítka).
function _tvZoomAt(cx, cy, z1) {
  var B = _treeBox();
  if (!B) return;
  var mx = ((cx - B.left) * B.k - _tv.x) / _tv.z, my = ((cy - B.top) * B.k - _tv.y) / _tv.z;
  z1 = Math.max(1, Math.min(TREE_ZMAX, z1));
  _tv = _tvClamp({ z: z1, x: (cx - B.left) * B.k - mx * z1, y: (cy - B.top) * B.k - my * z1 });
  _drawTreeAt(_treeViewN);
}
function treeZoom(dir) {   // tlačítka + a − (onclick v runar-reader.html)
  var B = _treeBox();
  if (!B) return;
  var cx = B.left + B.width / 2, cy = B.top + B.height / 2;
  if (dir > 0 && _treeAim) {   // + míří tam, kam se naposled ťuklo (KUKY) — jen když je to místo pořád vidět, po posunu může být mimo
    var px = B.left + (_treeAim.x * _tv.z + _tv.x) / B.k, py = B.top + (_treeAim.y * _tv.z + _tv.y) / B.k;
    if (px >= B.left && px <= B.left + B.width && py >= B.top && py <= B.top + B.height) { cx = px; cy = py; }
  }
  _tvZoomAt(cx, cy, dir > 0 ? _tv.z * 2 : _tv.z / 2);
}
function treeZoomAll() { _tv = { z: 1, x: 0, y: 0 }; _treeAim = null; _drawTreeAt(_treeViewN); }
function _treeZoomUi() {
  var zoomed = _tv.z > 1;
  var cv = document.getElementById('tree-living-canvas');
  if (cv) cv.style.touchAction = zoomed ? 'none' : 'pan-y';
  var all = document.getElementById('tree-zoom-all'), zin = document.getElementById('tree-zoom-in'), zout = document.getElementById('tree-zoom-out');
  if (all) all.style.display = zoomed ? '' : 'none';   // „celý strom“ jen když je co vracet (KUKY)
  if (zin) zin.disabled = _tv.z >= TREE_ZMAX;
  if (zout) zout.disabled = !zoomed;
}
function _treeCtlLabels() {   // popisky tlačítek (title + čtečka) z UI_TEXT, IS i EN (§31)
  [['tree-zoom-in', 'tree_zoom_in'], ['tree-zoom-out', 'tree_zoom_out'], ['tree-zoom-all', 'tree_zoom_all'],
   ['tree-step-prev', 'tree_step_prev'], ['tree-step-next', 'tree_step_next']].forEach(function (p) {
    var b = document.getElementById(p[0]);
    if (b) { b.title = t(p[1]); b.setAttribute('aria-label', t(p[1])); }
  });
}

// Gesta. Náhled = CSS transform plátna z pohledu, ve kterém je strom nakreslený, do pohledu pod prsty; ostrý strom až po gestu.
var _tp = {}, _tg = null, _tPrev = null, _tMoved = false, _tLastTap = null, _tTapTimer = null;
function _tPair() { var ids = Object.keys(_tp); return ids.length >= 2 ? [_tp[ids[0]], _tp[ids[1]]] : null; }
function _tPreview() {
  var cv = document.getElementById('tree-living-canvas'), B = _treeBox();
  if (!cv || !B || !_tPrev) return;
  var vd = (_treePick && _treePick.view) || { z: 1, x: 0, y: 0 }, s = _tPrev.z / vd.z;
  cv.style.transform = 'translate(' + ((_tPrev.x - vd.x * s) / B.k) + 'px,' + ((_tPrev.y - vd.y * s) / B.k) + 'px) scale(' + s + ')';
}
function _tDown(ev) {
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (e) {}
  _tp[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
  var pr = _tPair();
  if (pr) {   // druhý prst = sevření; navazuje na náhled, kdyby už běžel posun
    _tg = { kind: 'pinch', d0: Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y) || 1,
            m0: { x: (pr[0].x + pr[1].x) / 2, y: (pr[0].y + pr[1].y) / 2 }, v0: _tPrev || _tv };
    _tMoved = true;
  } else {
    _tg = { kind: 'one', x0: ev.clientX, y0: ev.clientY, v0: _tv };
    _tMoved = false;
  }
}
function _tMove(ev) {
  if (!_tp[ev.pointerId] || !_tg) return;
  _tp[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
  var B = _treeBox();
  if (!B) return;
  if (_tg.kind === 'pinch') {
    var pr = _tPair();
    if (!pr) return;
    var m = { x: (pr[0].x + pr[1].x) / 2, y: (pr[0].y + pr[1].y) / 2 };
    var z1 = Math.max(1, Math.min(TREE_ZMAX, _tg.v0.z * Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y) / _tg.d0));
    var mx = ((_tg.m0.x - B.left) * B.k - _tg.v0.x) / _tg.v0.z, my = ((_tg.m0.y - B.top) * B.k - _tg.v0.y) / _tg.v0.z;
    _tPrev = _tvClamp({ z: z1, x: (m.x - B.left) * B.k - mx * z1, y: (m.y - B.top) * B.k - my * z1 });
    _tPreview();
  } else {
    var dx = ev.clientX - _tg.x0, dy = ev.clientY - _tg.y0;
    if (!_tMoved && Math.abs(dx) + Math.abs(dy) > 8) _tMoved = true;
    if (_tMoved && _tg.v0.z > 1) {   // nepřiblížený strom se nehýbe — stránku posouvá prohlížeč (pan-y)
      _tPrev = _tvClamp({ z: _tg.v0.z, x: _tg.v0.x + dx * B.k, y: _tg.v0.y + dy * B.k });
      _tPreview();
    }
  }
}
function _tUp(ev) {
  if (!_tp[ev.pointerId]) return;
  delete _tp[ev.pointerId];
  var zbyva = Object.keys(_tp);
  if (zbyva.length) {   // sevření skončilo a jeden prst zůstal → pokračuje jako posun od svého místa, bez skoku
    if (_tg && _tg.kind === 'pinch') { var p = _tp[zbyva[0]]; _tg = { kind: 'one', x0: p.x, y0: p.y, v0: _tPrev || _tv }; }
    return;
  }
  var g = _tg;
  _tg = null;
  if (_tPrev) { _tv = _tPrev; _tPrev = null; _drawTreeAt(_treeViewN); return; }   // konec gesta → ostrý strom
  if (!g || g.kind !== 'one' || _tMoved || ev.type !== 'pointerup') return;
  var cx = ev.clientX, cy = ev.clientY, now = Date.now();
  if (_tLastTap && now - _tLastTap.t < 320 && Math.abs(cx - _tLastTap.x) + Math.abs(cy - _tLastTap.y) < 30) {
    clearTimeout(_tTapTimer);
    _tLastTap = null;
    _tvZoomAt(cx, cy, _tv.z * 2);   // dvojité ťuknutí = přiblížit na tom místě
    return;
  }
  _tLastTap = { t: now, x: cx, y: cy };
  // Jedno ťuknutí počká, jestli nepřijde druhé: inspekce překresluje strom (s novým stromem na telefonu ~2 s)
  // a druhé ťuknutí by pak nestihlo okno dvojitého.
  clearTimeout(_tTapTimer);
  _tTapTimer = setTimeout(function () { _treeAimAt(cx, cy); _inspHitAt(cx, cy); }, 330);
}
function _treeAimAt(cx, cy) {   // místo pro tlačítko + a zlatý kroužek, ať je vidět, kam + povede
  var B = _treeBox();
  if (!B) return;
  _treeAim = { x: ((cx - B.left) * B.k - _tv.x) / _tv.z, y: ((cy - B.top) * B.k - _tv.y) / _tv.z };
  var ring = document.getElementById('tree-aim');
  if (!ring) return;
  ring.style.left = (cx - B.left) + 'px';
  ring.style.top  = (cy - B.top) + 'px';
  ring.classList.remove('on'); void ring.offsetWidth; ring.classList.add('on');   // znovu spustit animaci kroužku
}

// Šipky u posuvníku: krok o jedno čtení; podržení po 0,42 s jede po 70 ms. Strom se kreslí až po puštění, s odstupem 0,3 s, aby
// rychlé ťukání nespustilo kreslení po každém ťuknutí. Klávesnice (Enter / mezerník → click bez ukazatele) kreslí hned.
var _tStep = { held: false, ptr: false, t1: null, t2: null, dr: null };
function _treeSeekSet(v, draw) {
  var seek = document.getElementById('tree-seek');
  if (!seek) return;
  v = Math.max(0, Math.min(+seek.max || 0, v));
  seek.value = v;
  _treeSeekPaint(seek);
  _treeSeekLabel(v);
  if (draw) _treeDrawIfMoved(v);
}
function _treeDrawIfMoved(v) {   // stejná poloha jako nakreslená → nekreslit znovu (stojí ~2 s na telefonu)
  var drawn = (_treeViewN == null) ? _treeLog.length : _treeViewN;
  if (+v !== drawn) _drawTreeAt(+v);
}
function _treeStepWire(btn, d) {
  var seek = document.getElementById('tree-seek');
  if (!btn || !seek) return;
  btn.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    _tStep.held = true; _tStep.ptr = true;
    clearTimeout(_tStep.dr); clearTimeout(_tStep.t1); clearInterval(_tStep.t2);
    _treeSeekSet(+seek.value + d, false);
    _tStep.t1 = setTimeout(function () { _tStep.t2 = setInterval(function () { _treeSeekSet(+seek.value + d, false); }, 70); }, 420);
  });
  var pust = function () {
    if (!_tStep.held) return;
    _tStep.held = false;
    clearTimeout(_tStep.t1); clearInterval(_tStep.t2);
    _tStep.dr = setTimeout(function () { _treeDrawIfMoved(+seek.value); }, 300);
    setTimeout(function () { _tStep.ptr = false; }, 400);   // click hned po puštění už nic nedělá — krok udělal ukazatel
  };
  btn.addEventListener('pointerup', pust);
  btn.addEventListener('pointerleave', pust);
  btn.addEventListener('pointercancel', pust);
  btn.addEventListener('click', function () {
    if (_tStep.ptr) return;
    _treeSeekSet(+seek.value + d, true);   // klávesnice
  });
}

// Kdo vidí strom: záložku (runar-auth.js updateTabVisibility), kreslení (renderLivingTree) i nabídky, které do stromu vedou.
// JEDNO místo (§18) — do 2026-10-11 stála táž podmínka zvlášť v záložce a v kreslení a nabídka založení by vedla do záložky,
// kterou člověk nevidí. 2026-12-26 nikdo, ani admin (owner: „strom muzeme ted odstanit z apky. ted s nim vubec nepocitam. mozna se vrati
// v budoucnu.“, DECISIONS 2026-12-26 (1)). Kód stromu zůstává; návrat = vrátit sem podmínku a položku nabídky (atab-tree).
function treeVisibleFor() { return false; }

// Engine kresby stromu se načte AŽ tomu, kdo strom vidí (2026-10-22, owner „bod 3 … strom života“, DECISIONS 2026-10-22 (12)). Do té doby
// ho reader načítal každému při startu a sw.js ho dával do precache (~263 kB), ačkoli strom vidí jen admin. Pořadí je povinné (CODE-tree):
// RunarTreeProd.render() bez RunarTrunk/RunarBranch vrátí null a readingsToTreeLog bez RunarBranch tiše vynechá větve — proto postupně,
// každý soubor až po načtení předchozího, a renderLivingTree čeká, než se zeptá na window.RunarTreeProd. Jednou za relaci (sdílený slib);
// selhání se nepamatuje, další kresba to zkusí znovu. ?v= = verze běžícího kódu, ať HTTP cache nevrátí engine z jiné verze.
var TREE_ENGINE = ['tree-lab-trunk-composer/runar-trunk.js', 'tree-lab-branch-composer/runar-branch.js', 'runar-tree-prod.js'];
var _treeEngine = null;
function _nactiTreeEngine() {
  if (window.RunarTrunk && window.RunarBranch && window.RunarTreeProd) return Promise.resolve(true);
  if (_treeEngine) return _treeEngine;
  var v = (typeof RUNAR_VERZE === 'string') ? '?v=' + RUNAR_VERZE : '';
  _treeEngine = TREE_ENGINE.reduce(function (p, src) {
    return p.then(function () { return new Promise(function (ok, chyba) {
      var s = document.createElement('script'); s.src = src + v; s.onload = ok;
      s.onerror = function () { chyba(new Error(src)); }; document.head.appendChild(s);
    }); });
  }, Promise.resolve()).then(function () { return true; }, function (e) { console.warn('treeEngine', e && e.message); _treeEngine = null; return false; });
  return _treeEngine;
}

async function renderLivingTree(rune) {
  try {
    var wrap = document.getElementById('tree-living');
    var cv   = document.getElementById('tree-living-canvas');
    if (wrap && cv && rune && treeVisibleFor() && !window.RunarTreeProd) await _nactiTreeEngine();   // engine jen tomu, kdo strom vidí
    // ZIVY STROM JEN PRO ADMINA (KUKY 2026-10-11: "strom by testeri videt nemeli, aspon zatim. dam jim ho, az se seznami s Runarem.").
    // Do 2026-10-11 i testeri (is_tester). Az je owner pusti, vrati se sem `|| isTester` — nic jineho na tom nevisi.
    if (!wrap || !cv || !window.RunarTreeProd || !rune || !treeVisibleFor()) {
      if (wrap) wrap.style.display = 'none'; return;
    }
    var log = [];
    // PRODUKCE = DRIVEJSI CHOVANI (2026-10-03, KUKY: "v produkci byla stara verze a klidne si tam rad prohlednu
    // tuhle novou, az bude skoro hotova"). Brana zalozeni (bez zalozeni seminko, se zalozenim vsechna cteni,
    // Norny prvni) bydli v LABU (build_crown_composer.py) a prijde sem s novym modelem stromu. 2026-10-02/03
    // tu byla i v produkci a ownerovi, kteremu reset zivotni runy smazal zalozeni, sebrala strom ze 410 cteni
    // i posuvnik historie. Pred portem: ownerovi vratit zalozeni (tree_founded_at + founding_reading_id).
    try {
      var res = await sb.from('readings').select('*').eq('user_id', currentUser.id).order('drawn_at', { ascending: true });
      if (res && res.data) log = readingsToTreeLog(res.data);
    } catch(e) {}
    var bk = (window.RunarBranch && window.RunarBranch.RUNES.filter(function(x){ return x.g === rune.g; })[0]);
    // ZALOŽENÍ (port 2026-10-11, kánon RUNAR_TREE.md §2): strom roste až po založení — bez něj semínko (prázdný log). Pak obsahuje
    // VŠECHNA čtení, i ta před založením; zakládací Norny jdou první (dávají obrys), ostatní v čase. Lab sám bere první Norny za
    // zakládací — tady se dopředu posune to skutečné (founding_reading_id), jinak by vzal nejstarší Norny z deníku.
    if (!userTreeFounded) log = [];
    else if (_foundingReadingId) {
      var _fi = -1; for (var _q = 0; _q < log.length; _q++) if (log[_q].id === _foundingReadingId) { _fi = _q; break; }
      if (_fi > 0) log = [log[_fi]].concat(log.slice(0, _fi), log.slice(_fi + 1));
    }
    _treeLog  = log;
    _treeRkey = bk ? bk.k : 'berkano';
    // y = uložený rok starého účtu, nebo null — dobSeed v runar-tree-prod.js ho míchá do hashe, takže stávajícím stromům
    // se tvar nemění a nový účet dostane stabilní semínko „d-m-null“ (2026-10-09, rok se už nezadává).
    _treeDob  = { d: readerUser.d, m: readerUser.m, y: readerUser.y || null };
    wrap.style.display = 'block';

    var bar  = document.getElementById('tree-seek-bar');
    var seek = document.getElementById('tree-seek');
    if (bar && seek) {
      // Jedno čtení se přehrávat nedá — posuvník by měl jedinou polohu.
      bar.style.display = (log.length >= 2) ? 'flex' : 'none';
      seek.max   = log.length;
      seek.value = log.length;          // start vždy u dneška
      _treeSeekPaint(seek);
      if (!_treeSeekWired) {
        _treeSeekWired = true;
        // Při tažení jen popisek, strom až po puštění (change) — proč → OVLÁDÁNÍ STROMU výš.
        seek.addEventListener('input', function () { _treeSeekPaint(seek); _treeSeekLabel(+seek.value); });
        seek.addEventListener('change', function () { _treeDrawIfMoved(+seek.value); });
        _treeStepWire(document.getElementById('tree-step-prev'), -1);
        _treeStepWire(document.getElementById('tree-step-next'), +1);
      }
    }
    var exp = document.getElementById('tree-export');
    var expBtn = document.getElementById('tree-export-btn');
    if (exp && expBtn) { exp.style.display = 'block'; expBtn.textContent = t('tree_export_btn'); }
    var insp = document.getElementById('tree-insp');
    if (insp) { insp.style.display = 'block'; _inspHint(); }
    _treeCtlLabels();
    if (!_treeInspWired) {   // gesta + ťuknutí (inspekce, cíl pro +) na jednom místě
      _treeInspWired = true;
      cv.style.cursor = 'pointer';
      cv.addEventListener('pointerdown', _tDown);
      cv.addEventListener('pointermove', _tMove);
      cv.addEventListener('pointerup', _tUp);
      cv.addEventListener('pointercancel', _tUp);
    }
    _tv = { z: 1, x: 0, y: 0 }; _treeAim = null;   // otevření stromu = vždy celý strom
    _drawTreeAt(null);
  } catch(e) {}
}

function updateTreeTab() {
  var isIs = lang === 'is';
  // Tester bar: viditelny jen tester uctum (is_tester). Server-owned flag,
  // klient ho jen cte (runar-app.js). Ostatni ho nikdy nevidi.
  var _tb = document.getElementById('tree-tester-bar');
  if (_tb) {
    var _isT = (typeof isTester !== 'undefined') && isTester;
    _tb.style.display = _isT ? 'block' : 'none';
    if (_isT) {
      var _rb = document.getElementById('tree-tester-reset');
      if (_rb) _rb.textContent = t('tester_reset_btn');
    }
  }
  var hasDob = readerUser && readerUser.d && readerUser.m;   // 2026-10-09: rok se nezadává (report 58a0c728)
  var isStdPlus = currentUser && (userTier === 'standard' || userTier === 'premium' || isAdmin(currentUser.email));
  // Hotový text patří své runě, i kdyby u účtu datum chybělo (2026-12-30): jinak by se appka znovu ptala na datum, které databáze už nepřijme.
  var rune = _lifeRuneHotova() || (hasDob ? calcLifeRune(readerUser.d, readerUser.m, readerUser.y) : null);
  if (_lifeRuneHotova()) _datumMenim = false;   // text mezitím vznikl: datum už databáze nezmění
  hasDob = (hasDob && !_datumMenim) || !!_lifeRuneHotova();
  // Vytazeno sem 2026-09-11: potrebuje ho uz vetev navstevnika niz. `rune` muze byt null
  // (bez data narozeni), proto ten guard — driv se tenhle radek pocital az za ni.

  // Hide all states
  // 'tree-founding-cta' tu 2026-07-19 CHYBELO -> jednou zobrazene uz se neskrylo
  // a prosakovalo i do stavu bez zivotni runy (pod formular na datum narozeni).
  var states = ['tree-no-dob','tree-rs-teaser','tree-reveal-cta','tree-loading','tree-reading-exists','tree-founding-cta',
                'tree-need-rune','lr-plant'];
  states.forEach(function(id){ var el=document.getElementById(id); if(el) el.style.display='none'; });
  // 2026-09-27: odkud runa je (půlměsíc narození, moderní rozdělení roku) — pod runou ve všech stavech, kde se runa ukazuje;
  // statický text, ale plní se tady, protože prvky existují jen v téhle záložce (DECISIONS 2026-09-27 (5)).
  document.querySelectorAll('.tree-lr-origin').forEach(function (el) { el.textContent = t('tree_lr_origin'); });
  document.querySelectorAll('.lr-datum').forEach(function (el) { el.textContent = t('lr_datum_btn'); });
  var _gsec = document.getElementById('tree-growth-section');
  if (_gsec) _gsec.style.display = 'block';
  // CESTA K ZALOŽENÍ (KUKY 2026-10-11): kdo strom vidí a životní runu ještě nemá, dostane v záložce stromu nabídku ji vyložit —
  // do té doby tam po resetu nebylo nic („smazal se na prázdno“). Až po načtení profilu, jinak by nabídka bliknula i tomu, kdo runu má.
  var _treeMine = !!currentUser && treeVisibleFor() && (typeof profileLoaded === 'undefined' || profileLoaded);
  if (_treeMine && !_lifeRuneText) {
    var _nr = document.getElementById('tree-need-rune');
    if (_nr) { _nr.style.display = 'block'; setText('tree-need-rune-text', t('tree_need_rune')); setText('tree-need-rune-btn', t('atab_liferune')); }
  }
  // PRED vetvenim: `updateTreeTab` ma nekolik `return`u a sekce se ma chovat spravne
  // ve vsech (navstevnik ji nema videt, prihlaseny se jmenem ano).
  _renderNameLore();

  if (!currentUser) {
    // KUKY 2026-09-11: „ta life rune ma byt pro vsechny." Zivotni runa je ciste vypocet
    // z data narozeni (`calcLifeRune`) — zadny server, zadny ucet. Navstevnik ji proto
    // dostane celou: ukaze se mu, KTEROU nese. Za prihlasenim zustava jen CTENI.
    // ⚠️ Do teto zmeny tu byla SLEPA ULICKA: formular na datum se navstevnikovi zobrazil,
    // tlacitko rikalo „REVEAL MY LIFE RUNE", a po odeslani se vratila tataz brana —
    // protoze tahle vetev skoncila drive, nez se stihlo cokoli odhalit.
    if (!hasDob) {
      var noDob = document.getElementById('tree-no-dob');
      if (noDob) {
        noDob.style.display = 'block';
        var txt = document.getElementById('tree-no-dob-text');
        if (txt) txt.textContent = t('tree_visitor_dob');
      }
      return;
    }
    // Datum je zadane — tentyz teaser jako u Rune Seekera, ale bez nabidky za kredity.
    var tsV = document.getElementById('tree-rs-teaser');
    if (tsV) {
      tsV.style.display = 'block';
      _treeTema('tree-tema-teaser', rune);
      // 2026-11-01 (owner, náhled teaserů bod 5): pozvánka v panelu jako ostatní pozvánky návštěvníka (#tree-visitor-cta = .tier-notice)
      // šablonou „… opens with {tier}“; text Rune Seekera (#tree-teaser-text) se návštěvníkovi skryje — dřív v něm stálo „Sign up to read…“.
      var ttV = document.getElementById('tree-teaser-text');
      if (ttV) { ttV.textContent = ''; ttV.style.display = 'none'; }
      // Nabidka „za 3 kredity" nema pro nepřihlášeného smysl — nema ucet ani zustatek.
      var ctaV = document.getElementById('tree-rs-cta-block');
      if (ctaV) ctaV.style.display = 'none';
      // 2026-10-10: tlačítko k registraci — do té doby tu stál jen text „Sign in to read…“ a nebylo na co klepnout (slepá ulička).
      setText('tree-visitor-txt', tp('tree_visitor_read', { tier: tierLabel('rune_seeker', lang, 'dat') }));
      setText('tree-visitor-btn', tlacitkoNavstevnika());
      var vbV = document.getElementById('tree-visitor-cta'); if (vbV) vbV.style.display = '';
    }
    return;
  }

  // Profil se nenačetl ani napodruhé (2026-10-12, fetchUserProfile): hláška a „zkusit znovu“ místo formuláře na datum narození — dřív
  // se tu člověka, který datum i hotové čtení má, appka znovu ptala „When were you born?“ (nález CODE-read). Nabídky výš čekají na profileLoaded.
  if (typeof profileLoadFailed !== 'undefined' && profileLoadFailed) {
    _treeCekaniChyba(t('profile_load_err'));
    var _tlfr = document.getElementById('tree-loading-retry'); if (_tlfr) { _tlfr.style.display = ''; _tlfr.textContent = t('profile_retry_btn'); }
    return;
  }
  var _tlr0 = document.getElementById('tree-loading-retry'); if (_tlr0) _tlr0.style.display = 'none';

  if (!hasDob) {
    // Profil se jeste nacita (currentUser je hned, readerUser.d dorazi z DB ~1-2s):
    // ukaz loading misto no-dob formulare, jinak to blikne jako "kdy ses narodil?" a vypada rozbite.
    if (currentUser && typeof profileLoaded !== 'undefined' && !profileLoaded) {
      _treeCekani('');
      return;
    }
    var noDob = document.getElementById('tree-no-dob');
    if (noDob) {
      noDob.style.display = 'block';
      var txt = document.getElementById('tree-no-dob-text');
      if (txt) txt.innerHTML = t('tree_intro');
    }
    return;
  }

  renderLivingTree(rune);

  if (_lifeRuneBezi === currentUser.id && !_lifeRuneText) { _treeCekani(runaTemaHtml(rune, { nad: t('life_rune_lbl'), ceka: true })); return; }
  // Hotove cteni se ukazuje VSEM tierum. Do 2026-07-19 tenhle test zil az ZA
  // `return` z RS vetve, takze Rune Seeker svou zivotni runu nikdy neuvidel:
  // vygenerovala se, jednou zobrazila, a pri prvnim prekresleni tabu se vratil
  // teaser s tlacitkem REVEAL. Tier rozhoduje o tom, jak se cteni NABIZI —
  // ne o tom, jestli uz hotove cteni smi uzivatel videt.
  if (_lifeRuneText) {
    _showTreeReading(rune, isIs);
    var _gsecR = document.getElementById('tree-growth-section');
    if (_gsecR) _gsecR.style.display = 'none';
    var tnsAll = document.getElementById('tree-name-section');
    if (tnsAll) tnsAll.style.display = 'block';
    _renderTreeNameState();
    // Zakladaci Norny zustavaji ve strome naporad, stejne jako zivotni runa
    // (KUKY 2026-07-19: „mel by se presunout ke stromu tak, aby tam zustal navzdy").
    var fr = document.getElementById('tree-founding-reading');
    if (fr) {
      fr.style.display = _foundingText ? 'block' : 'none';
      if (_foundingText) {
        var fn = document.getElementById('tree-founding-name');
        var ft2 = document.getElementById('tree-founding-text');
        if (fn)  fn.textContent = t('tree_founding_reading_lbl');
        // escapeHtml: text od modelu nesmí jít do stránky jako HTML (2026-10-10, kontrola architektury)
        if (ft2) ft2.innerHTML = escapeHtml(String(_foundingText)
          .replace(/^#[^\n]*\n+/, '').trim()).replace(/\n/g, '<br>');
      }
    }

    // Krok 2 ritualu: zivotni runa je, strom jeste ne -> nabidnout zalozeni.
    var fcta = document.getElementById('tree-founding-cta');
    if (fcta) {
      fcta.style.display = userTreeFounded ? 'none' : 'block';
      var fi = document.getElementById('tree-founding-intro');
      var fb = document.getElementById('tree-founding-btn');
      if (fi) fi.textContent = t('tree_founding_intro');
      if (fb) fb.textContent = t('tree_founding_btn');
    }
    // Krok 1→2 v záložce Životní runa (oddělená od stromu 2026-09-11; nabídka zasadit strom tam od té doby chyběla): po vyložení
    // runy cesta do stromu, kde čeká založení. Jen tomu, kdo strom vidí — jinak by vedla do skryté záložky.
    var lrp = document.getElementById('lr-plant');
    if (lrp && !userTreeFounded && _treeMine) {
      lrp.style.display = 'block';
      setText('lr-plant-text', t('lr_plant_intro'));
      setText('lr-plant-btn', t('atab_tree'));
    }
    return;
  }

  if (!isStdPlus) {
    // RS teaser
    var teaserEl = document.getElementById('tree-rs-teaser');
    if (teaserEl) {
      teaserEl.style.display = 'block';
      // Vetev navstevnika vys tenhle blok skryva — prihlasenemu ho musime vratit,
      // jinak by po prihlaseni zustal neviditelny (styl zustava na prvku).
      var ctaR = document.getElementById('tree-rs-cta-block');
      if (ctaR) ctaR.style.display = '';
      var vbR = document.getElementById('tree-visitor-cta'); if (vbR) vbR.style.display = 'none';   // jen pro návštěvníka (2026-10-10)
      _treeTema('tree-tema-teaser', rune);
      var tt = document.getElementById('tree-teaser-text');
      if (tt) { tt.textContent = t('tree_rs_teaser'); tt.style.display = ''; }   // návštěvníkovi skrytý (výš) — přihlášenému zpět
      // Credits balance + button state
      var LIFE_RUNE_COST = (SPREAD_COSTS && SPREAD_COSTS.life_rune) ? SPREAD_COSTS.life_rune.credits : 3;
      var bal = typeof userCredits !== 'undefined' ? userCredits : 0;
      var costLbl = document.getElementById('tree-rs-cost-label');
      var balLbl  = document.getElementById('tree-rs-balance-label');
      var balVal  = document.getElementById('tree-rs-balance-val');
      if (costLbl) costLbl.textContent = LIFE_RUNE_COST > 0
        ? vn('unit', LIFE_RUNE_COST, lang)
        : t('life_rune_free');
      if (balLbl)  balLbl.textContent  = t('tree_rs_balance');
      if (balVal)  balVal.textContent  = bal;
      // 2026-10-21: zdarma = zůstatek ani řádek o volném čtení k věci nejsou (ukazovaly jen userCredits, menu jiné číslo)
      var balWrap = document.getElementById('tree-rs-balance-wrap');
      if (balWrap) balWrap.style.display = LIFE_RUNE_COST > 0 ? '' : 'none';
      // Free reading — oddelene od credits (credits_balance != onboarding free reading)
      var freeLineEl = document.getElementById('tree-rs-free-line');
      if (freeLineEl && LIFE_RUNE_COST <= 0) freeLineEl.style.display = 'none';
      else if (freeLineEl && currentUser) {
        var freeRem  = Math.max(0, userFreeBalance);
        if (freeRem > 0) {
          // 2026-10-10 (ráčna ㉸, CODE-read): text z UI_TEXT tree_rs_free_line, znění beze změny; dřív natvrdo podle jazyka.
          freeLineEl.textContent = tp('tree_rs_free_line', { casts: vn('cast', freeRem, lang) });
          freeLineEl.style.display = '';
        } else {
          freeLineEl.style.display = 'none';
        }
      }
      var revBtn = document.getElementById('tree-rs-reveal-btn');
      if (revBtn) revBtn.textContent = t('tree_read_btn');
      if (revBtn) {
        revBtn.disabled = bal < LIFE_RUNE_COST;
        revBtn.title = bal < LIFE_RUNE_COST
          ? tp('life_need_units', { units: vn('unit', LIFE_RUNE_COST, lang) })
          : '';
      }
    }
    return;
  }

  // Sem se dojde jen bez hotoveho cteni (test vys) a jako std+ -> nabidka.
  {
    var ctaEl = document.getElementById('tree-reveal-cta');
    if (ctaEl) {
      ctaEl.style.display = 'block';
      _treeTema('tree-tema-cta', rune);
      var intro = document.getElementById('tree-reveal-intro');
      if (intro) intro.textContent = t('tree_reveal_intro');
      var btn = document.getElementById('tree-reveal-btn');
      if (btn) btn.textContent = t('tree_read_btn');
    }
  }
}

// Hlavička životní runy ve všech stavech záložky: YOUR LIFE RUNE, kámen, jméno (runaTemaHtml v runar-utils.js).
function _treeTema(id, rune, o) {
  var el = document.getElementById(id);
  if (el) el.innerHTML = runaTemaHtml(rune, Object.assign({ nad: t('life_rune_lbl') }, o));
}
function _showTreeReading(rune, isIs) {
  var existsEl = document.getElementById('tree-reading-exists');
  if (!existsEl) return;
  existsEl.style.display = 'block';
  // 2026-10-06 (KUKY „ze stromu ji smažeme“): citát „The runes do not predict your fate…“ na konci záložky Strom pryč — týž citát
  // stojí nad čtením (hero_quote v UI_TEXT).
  // Hlavička = kámen a jméno pod ním jako v Kolekci (runaTemaHtml; 2026-12-27, DECISIONS 2026-12-27 (1)); do té doby věta „You carry the life
  // rune Gebo“ nad malým kamenem. Kámen je klikací jako ve čtení (KUKY 2026-09-13) — popup + data-lore zapíná ťuknutí na význam, které
  // zvýrazní místo v textu (runar-rune-popup.js). Jméno i klíče k tomu jdou v JAZYCE ULOŽENÉHO TEXTU (_lifeRuneLang), ne UI — hledají se v něm.
  _treeTema('tree-tema', rune, { lore: 'tree-reading-text', jazyk: (_lifeRuneLang === 'is' || (!_lifeRuneLang && isIs)) ? 'is' : 'en' });
  var open = document.getElementById('tree-static-open');
  if (open) open.textContent = '';
  var txt = document.getElementById('tree-reading-text');
  // Strip any leading markdown header (# ...) from stored Claude output
  var cleanText = (_lifeRuneText || '').replace(/^#[^\n]*\n+/, '').trim();
  if (txt) txt.innerHTML = escapeHtml(cleanText).replace(/\n/g, '<br>');   // 2026-10-10: escapovat — text od modelu / z profilu
  setText('tree-odkud-lbl', t('lr_origin_btn')); setText('tree-odkud-text', t('tree_lr_origin'));   // řádek se šipkou pod textem (temaPuvod)
  // ADMIN reset (KUKY 2026-09-14) — jen adminum; stav zavisi na uzivateli, proto tady a ne
  // v updateUIText() (§14).
  var rb = document.getElementById('tree-admin-reset');
  if (rb) {
    var jeAdminR = !!(currentUser && typeof isAdmin === 'function' && isAdmin(currentUser.email));
    rb.style.display = jeAdminR ? '' : 'none';
    if (jeAdminR) rb.textContent = t('tree_admin_reset');
  }
  setPH('tree-name-inp', t('tree_name_ph'));
  // Prepinac cocky bydli v tomhle okne (2026-09-15) a jeho viditelnost visi na _lifeRuneNum —
  // ten je az TED jiste nacteny (flags select v fetchUserProfile umi dobehnout driv).
}

// ADMIN: reset zivotni runy (KUKY 2026-09-14). Navrat tlacitka odstraneneho 2026-07-19 —
// §26: tehdejsi vada byla, ze klient mazal sam jako `authenticated` (trigger ho blokoval)
// a tlacitko v DOM nebyla brana. Ted rozhoduje SERVER: proxy overi admina z JWT a maze pres
// service_role, zrcadlem sql/admin_reset_life_rune.sql (vc. zalozeni — §13 full-path).
async function adminResetLifeRune() {
  if (!currentUser || typeof isAdmin !== 'function' || !isAdmin(currentUser.email)) return;
  var res = await callProxy('', '', 1, false, 1, null, 'life_rune_reset');
  if (!res || res.error || !res.reset) { showToast(t('reading_error')); return; }
  _lifeRuneText = null; _lifeRuneNum = null; _lifeRuneLang = null;
  _datumUlozeno = false;
  _foundingText = null; userTreeFounded = false; _foundingReadingId = null;   // reset maže i založení (RUNAR_TREE.md §2); do 2026-10-11 to klient nevěděl do obnovení
  if (readerUser) { readerUser.d = null; readerUser.m = null; readerUser.y = null; readerUser.lifeRune = null; }
  if (currentUser) currentUser.tree_name = '';
  if (typeof _renderTreeNameState === 'function') _renderTreeNameState();
  updateTreeTab();
  showToast(t('tree_admin_reset_done'));
}

// Datum narození v databázi. Zapsat se MUSÍ dřív, než vznikne text životní runy: pak ho databáze zamkne (trg_life_rune_immutable). Do 2026-12-30
// se datum zadané před přihlášením nezapsalo vůbec; po novém otevření text zmizel a zadat ho znovu nešlo.
var _datumUlozeno = false;
async function _ulozDatum() {
  if (_datumUlozeno) return true;
  if (!currentUser || !readerUser.d || !readerUser.m) return false;
  var uid = currentUser.id, chyba = null;
  try {
    var r = await sb.from('user_profiles').update({ dob_day: readerUser.d, dob_month: readerUser.m }).eq('id', uid).select('id');   // dob_year se nezapisuje (2026-10-09)
    chyba = (r && r.error) || (r && r.data && r.data.length ? null : new Error('no row'));   // nula řádků není uloženo (2026-12-31)
  } catch (e) { chyba = e; }
  if (chyba) { console.error('persist DOB failed:', chyba.message); return false; }
  if (currentUser && currentUser.id === uid) _datumUlozeno = true;
  return true;
}
function _lifeRuneHotova() { return _lifeRuneText && _lifeRuneNum ? RUNES[_lifeRuneNum - 1] || null : null; }

// Překlep v datu (2026-12-30, owner T-47 „ano opravit“): formulář se vrátí i s dosavadním datem. Staré datum platí, dokud se nové neuloží.
var _datumMenim = false;
function zmenDatum() {
  if (_lifeRuneText || (currentUser && _lifeRuneBezi === currentUser.id)) return;
  _datumMenim = true;
  document.getElementById('tree-dob-d').value = readerUser.d || '';
  document.getElementById('tree-dob-m').value = readerUser.m || '';
  updateTreeTab();
}
async function setTreeDOB() {
  if (document.getElementById('tree-dob-btn').disabled) return;
  var d = parseInt(document.getElementById('tree-dob-d').value);
  var m = parseInt(document.getElementById('tree-dob-m').value);
  // 2026-10-09 (report 58a0c728, KUKY „už není potřeba zadávat rok narození… Nikde“): jen den a měsíc. Runa rok nikdy nepotřebovala,
  // islandský měsíc se počítá bez něj (getBirthMonth). Datum se ale musí dát v nějakém roce: 31. 4. ne, 29. 2. ano (přestupný 2000).
  if (!d || !m || d < 1 || d > 31 || m < 1 || m > 12 || new Date(Date.UTC(2000, m - 1, d)).getUTCMonth() !== m - 1) {
    var btn = document.getElementById('tree-dob-btn');
    if (btn) { btn.textContent = t('invalid_date'); setTimeout(function(){ btn.textContent = t('tree_reveal_btn') + ' →'; }, DELAY_ERROR_RESET); }
    return;
  }
  var drivD = readerUser.d || null, drivM = readerUser.m || null, drivY = readerUser.y || null;
  readerUser.d = d; readerUser.m = m; readerUser.y = null;   // rok jen u starých účtů (semínko stromu), nově se nesbírá
  if (currentUser) {   // neuloženo = nepokračovat: formulář i zadané datum zůstanou a jde to zkusit znovu
    _datumUlozeno = false;
    var tl = document.getElementById('tree-dob-btn'); tl.disabled = true;   // druhé ťuknutí s jiným datem: appka a databáze se rozešly (2027-01-02)
    var ulozeno = await _ulozDatum(); tl.disabled = false;
    if (!ulozeno) { readerUser.d = drivD; readerUser.m = drivM; readerUser.y = drivY; showToast(t('err_save_failed')); return; }
  }
  _datumMenim = false;
  updateTreeTab();
}

// Render tree-name section in the right state: a saved name -> read-only display,
// otherwise the edit input. Single source of truth = currentUser.tree_name.
function _renderTreeNameState() {
  var editV = document.getElementById('tree-name-edit');
  var dispV = document.getElementById('tree-name-display');
  var name = (currentUser && currentUser.tree_name) ? currentUser.tree_name : '';
  // Keep all labels localized regardless of state
  var tnl = document.getElementById('tree-name-label'); if (tnl) tnl.textContent = t('tree_name_label');
  var tnb = document.getElementById('tree-name-save-btn'); if (tnb) tnb.textContent = t('save_btn');
  var dlbl = document.getElementById('tree-named-lbl'); if (dlbl) dlbl.textContent = t('tree_named_label');
  var elink = document.getElementById('tree-name-edit-link'); if (elink) elink.textContent = t('tree_name_edit');
  setPH('tree-name-inp', t('tree_name_ph'));
  if (name) {
    var nmEl = document.getElementById('tree-named-nm'); if (nmEl) nmEl.textContent = name;
    if (editV) editV.style.display = 'none';
    if (dispV) dispV.style.display = 'block';
  } else {
    if (dispV) dispV.style.display = 'none';
    if (editV) editV.style.display = 'block';
  }
}

// 'edit' link: switch back to the input, pre-filled with the current name.
function editTreeName() {
  var editV = document.getElementById('tree-name-edit');
  var dispV = document.getElementById('tree-name-display');
  var inp = document.getElementById('tree-name-inp');
  if (inp) inp.value = (currentUser && currentUser.tree_name) ? currentUser.tree_name : '';
  if (dispV) dispV.style.display = 'none';
  if (editV) editV.style.display = 'block';
  if (inp) inp.focus();
}

async function saveTreeName() {
  var inp = document.getElementById('tree-name-inp');
  var saved = document.getElementById('tree-name-saved');
  if (!inp || !currentUser) return;
  var name = inp.value.trim();
  if (!name) return;
  try {
    const _treeRes = await sb.from('user_profiles').update({ tree_name: name }).eq('id', currentUser.id);
    if (_treeRes && _treeRes.error) {
      console.error('persist tree name failed:', _treeRes.error.message);
      showToast(t('err_save_failed'));
    }
    currentUser.tree_name = name;
    _renderTreeNameState();  // swap to read-only display = the confirmation
  } catch(e) {
    console.warn('saveTreeName:', e.message);
    if (saved) {
      saved.textContent = t('tree_name_err');
      saved.style.display = 'block';
      setTimeout(function(){ saved.style.display = 'none'; }, DURATION_SAVED);
    }
  }
}


// RS Life Rune reading — credit check + call generateLifeRuneReading
function _rsLifeRuneReading() {
  var COST = (SPREAD_COSTS && SPREAD_COSTS.life_rune) ? SPREAD_COSTS.life_rune.credits : 3;
  var bal  = typeof userCredits !== 'undefined' ? userCredits : 0;
  if (bal < COST) {
    // 2026-10-16: jednotka i jméno karty z VOCAB (§10) — dřív „{n} credits“ / „reading gift card“ natvrdo, jinde jednotka „rune reading“
    // a karta „Rune Reading Card“; IS „{n} kredit“ navíc bez množného čísla.
    showToast(tp('life_need_credits', { units: vn('unit', COST, lang), card: vl('card', lang) }));
    return;
  }
  generateLifeRuneReading();
}

// §12: jmeno ma JEDINY zdroj — `displayName()`. `readerUser.name` plni jen `startReading()`,
// takze kdo prijde rovnou na zalozku zivotni runy (a od 2026-09-11 je to vlastni zalozka,
// takze to dela vetsina lidi), mel tu prazdno — a cteni ho oslovovalo „you" misto jmenem.
// Vlastni funkce proto, aby to sla protlacit kontrolou; `generateLifeRuneReading` chodi na sit.
// Doklad a nasledek -> RUNAR_DECISIONS.md 2026-09-11 (6).
// Rozbor jmena: tlacitko, dokud text neni; pak text. Ukazuje se JEN prihlasenemu, ktery
// jmeno opravdu ma — bez jmena neni co rozebirat a nabizet prazdnou volbu je matouci.
// KUKY 2026-09-11: „pokud zadam jmeno, muze se mi to nabidnout jako dalsi moznost."
function _renderNameLore() {
  var box = document.getElementById('tree-name-lore');
  if (!box) return;
  if (!currentUser) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  var jm = (typeof norseName !== 'undefined' && norseName) ? norseName : '';
  var lbl = document.getElementById('name-lore-lbl');
  var edit = document.getElementById('name-lore-edit');
  var intro = document.getElementById('name-lore-intro');
  var cta = document.getElementById('name-lore-cta');
  var txt = document.getElementById('name-lore-text');
  var btn = document.getElementById('name-lore-btn');
  function zobraz(uvod, tlacitko, text) {
    if (intro) { intro.style.display = uvod ? 'block' : 'none'; if (uvod) intro.textContent = uvod; }
    if (cta) cta.style.display = tlacitko ? '' : 'none';
    if (btn && tlacitko && !btn.disabled) btn.textContent = tlacitko;
    if (txt) { txt.style.display = text ? 'block' : 'none'; if (text) txt.innerHTML = escapeHtml(String(text)).replace(/\n/g, '<br>'); }   // 2026-10-10: escapovat (rozbor jména od modelu)
  }
  // Nadpis nese SAMO JMENO, ne „YOUR NAME". KUKY 2026-09-12: „melo by tam byt uz napsane me
  // uvedene jmeno Kuky a ne YOUR NAME!" Severske jmeno ma prednost (sekce je o nem); bez nej
  // ukaze jmeno, kterym Runar oslovuje. Do vecera 2026-09-12 tu bylo jen severske — a owner
  // s prezdivkou a bez severskeho jmena videl „YOUR NORSE NAME": „nevidim svoje jmeno!!!"
  // Obecny nadpis zbyva jen tomu, kdo nema jmeno zadne.
  var nadpis = jm || ((typeof userName !== 'undefined' && userName) ? userName : '');
  if (lbl) lbl.textContent = nadpis ? String(nadpis).toLocaleUpperCase() : t('name_lore_lbl');
  if (edit) edit.style.display = 'none';   // 2026-10-28 (hlášení 912b92ad): jméno se mění jen tužkou v horní liště (prvek z HTML pryč)

  // 1) severske jmeno jeste neni → pozvanka, tlacitko otevre okno se jmeny
  if (!jm) { zobraz(t('name_lore_intro_add'), t('name_lore_add_btn'), ''); return; }
  var jeAdminNL2 = !!(currentUser && typeof isAdmin === 'function' && isAdmin(currentUser.email));
  // 2) rozbor od modelu uz existuje PRO TOHLE jmeno — admin dostane k textu i tlacitko
  //    (testuje nekonecne, KUKY 2026-09-14; server strop pro adminy nevynucuje).
  if (_nameLoreText && _nameLoreFor === jm) { zobraz('', jeAdminNL2 ? t('name_lore_btn') : '', _nameLoreText); return; }
  // 3) neni to severske jmeno z naseho seznamu → hotova veta hned, bez tlacitka a bez modelu.
  //    Nic se neuklada: je vypoctena z dat, takze by uklada kopie jen zastarala (§20).
  var veta = _nameLoreFixedSentence(jm);
  if (veta) { zobraz('', '', veta); return; }
  // 4) severske, ale strop rozboru vycerpany (admina strop nezastavi)
  if (!jeAdminNL2 && _nameLoreCount >= NAME_LORE_LIMIT) { zobraz('', '', t('name_lore_limit')); return; }
  // 5) severske a jde precist
  zobraz(t('name_lore_intro'), t('name_lore_btn'), '');
}

// Hotova veta pro jmeno, ktere NEMA byt ctene modelem. null = je severske, cte se.
// Poradi (2026-09-11/12): kuratorovany seznam rozhoduje · nesevrske s puvodem · Island ho zna,
// ale koreny jsme nedohledali · nezname jmeno.
function _nameLoreFixedSentence(jm) {
  var z = _nameLookup(jm);
  if (z && z.norse) return null;
  var pv = z && (lang === 'is' ? z.origin_is : z.origin);
  if (pv) return tp('name_no_norse_from', { origin: pv });
  if (!z && (_inRegistry(jm) || _nameCasti(jm).some(_inRegistry))) return t('name_known_untraced');
  return t('name_no_norse');
}

// Tlacitko v sekci rozboru dela dve veci podle stavu — at v HTML neni druhe tlacitko navic.
function onNameLoreBtn() {
  if (typeof norseName === 'undefined' || !norseName) { if (typeof openNamesEdit === 'function') openNamesEdit(); return; }
  generateNameLore();
}

// Vyhledani v seznamu: kanonicke jmeno NEBO prezdivka, bez ohledu na velikost pismen.
// Diakritika a þ/ð: viz `_nameFold` nize (od 2026-09-12 se u kanonickeho jmena skladaji).
// Je to VUBEC islandske jmeno? Rejstrik (Mannanafnaskra) nese jen jmena, zadnou etymologii,
// takze `norse` z nej NEPLYNE — rozhoduje jedinou vec: znamе ho Island, nebo ne.
// Set se staví az pri prvni otazce; retezec je v souboru schvalne jako retezec (37 kB proti
// 47 kB v poli), at se pri nacteni stranky nic neparsuje.
// Porovnavaci tvar jmena: male pismena, bez diakritiky, þ → th, ð → d, æ → ae.
// 2026-09-12: Thor → Þór. Do vecera 2026-09-12 tu stalo, ze „Thora" neni „Þóra" a slucovat je
// je domysleni. Owner zadal severske jmeno „Thor" a dostal „znam, koreny nedohledal", prestoze
// Þór v seznamu je: „neni tam Thor! jak to?" Ta uvaha michala dve veci: rejstrik vede Thor a Þór
// jako dve polozky (uredne), ale koren je jeden — Tor/Thor je „Younger form of Þórr"
// (nordicnames.de/wiki/Tor). Koren dal dodava SEZNAM, ne model; skladani jen najde, ktery zaznam.
// Hranice: sklada se jen KANONICKE jmeno a jen kdyz vede na JEDINY zaznam. Prezdivky ne —
// „Dora" (recke jmeno) neni „Dóra" od Halldóry.
function _nameFold(s) {
  return String(s || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae');
}
var _regSet = null, _regFold = null;
function _inRegistry(jmeno) {
  if (typeof IS_NAME_REGISTRY === 'undefined') return false;
  if (!_regSet) {
    _regSet = new Set(IS_NAME_REGISTRY.split(' '));
    _regFold = new Set();
    _regSet.forEach(function (n) { _regFold.add(_nameFold(n)); });
  }
  var q = String(jmeno || '').trim().toLowerCase();
  return !!q && (_regSet.has(q) || _regFold.has(_nameFold(q)));
}
// Víc jmen (2026-11-17, hlášení 7ba9af13 — „Sigrún Björg“ dostala „žádný severský kořen“, protože se hledal celý řetězec):
// owner „Islanďané mají více jmen a jen jedno třeba bude vhodné na rozbor“. Celé jméno napřed; když ho seznam nezná, rozhoduje
// PRVNÍ severské z jednotlivých jmen, a když žádné není severské, první, které seznam zná (kvůli původu ve větě). Rozbor pak mluví
// o tom jednom jméně (_nameProRozbor), ne o celém řetězci.
function _nameCasti(jmeno) { return String(jmeno || '').trim().split(/[\s-]+/).filter(Boolean); }
function _nameLookup(jmeno) {
  var z = _nameLookup1(jmeno);
  var casti = _nameCasti(jmeno);
  if (z || casti.length < 2) return z;
  var nalez = casti.map(_nameLookup1);
  for (var i = 0; i < nalez.length; i++) if (nalez[i] && nalez[i].norse) return nalez[i];
  for (var j = 0; j < nalez.length; j++) if (nalez[j]) return nalez[j];
  return null;
}
// Jméno, o kterém rozbor mluví: celé, když ho seznam zná celé; jinak to jedno severské z více jmen (kanonický tvar ze seznamu).
function _nameProRozbor(jmeno) {
  if (_nameLookup1(jmeno)) return jmeno;
  var z = _nameLookup(jmeno);
  return z ? z.name : jmeno;
}
function _nameLookup1(jmeno) {
  if (!jmeno || typeof NORSE_NAMES === 'undefined') return null;
  var q = String(jmeno).trim().toLowerCase();
  if (!q) return null;
  // Poradi: presne kanonicke jmeno → presna prezdivka → slozene kanonicke jmeno.
  var f = _nameFold(q), prezd = [], slozene = [];
  for (var i = 0; i < NORSE_NAMES.length; i++) {
    var z = NORSE_NAMES[i];
    if (z.name.toLowerCase() === q) return z;
    for (var k = 0; k < (z.nick || []).length; k++) {
      if (String(z.nick[k]).toLowerCase() === q) { prezd.push(z); break; }
    }
    if (_nameFold(z.name) === f) slozene.push(z);
  }
  // Prezdivka dvou jmen (Keli = Þorkell i Ketill, Ragga, Gugga) nevraci NIC. Do 2026-09-12
  // vracela prvni v poli — tedy koren podle poradi radku, ne podle jmena (§23).
  if (prezd.length) return prezd.length === 1 ? prezd[0] : null;
  return slozene.length === 1 ? slozene[0] : null;
}
async function generateNameLore() {
  if (!currentUser) return;
  // Rozbor bere SEVERSKE jmeno, ne osloveni (2026-09-12). Kdo si nechava rikat „Trpaslik"
  // a severske jmeno ma Sigrun, dostane rozbor Sigrun.
  var jm = (typeof norseName !== 'undefined' && norseName) ? norseName : '';
  if (!jm) { if (typeof openNamesEdit === 'function') openNamesEdit(); return; }
  // Model se vola JEN pro severske jmeno, ktere jeste rozbor nema a strop neni vycerpany.
  // Vsechno ostatni vyresi _renderNameLore() sam, bez site.
  var jeAdminNL = !!(currentUser && typeof isAdmin === 'function' && isAdmin(currentUser.email));
  if (_nameLoreFixedSentence(jm) || (!jeAdminNL && ((_nameLoreText && _nameLoreFor === jm) || _nameLoreCount >= NAME_LORE_LIMIT))) {
    _renderNameLore();
    return;
  }
  var btn = document.getElementById('name-lore-btn');
  if (btn) btn.disabled = true;
  var nlCta = document.getElementById('name-lore-cta'); if (nlCta) nlCta.style.display = 'none';
  var nlWait = document.getElementById('name-lore-wait'); if (nlWait) { nlWait.innerHTML = _cekaniHtml(); nlWait.style.display = ''; ohlas(t('reading_loading')); }
  var mode = RUNAR_MODES.name_lore;
  var prompt = buildNameLorePrompt(_nameProRozbor(jm), _nameLookup(jm), lang, corrections);   // víc jmen → to jedno severské (2026-11-17)
  var sys = buildSysPrompt(activeChar, lang);
  // Zdarma — o tom i o strop rozhoduje PROXY (podle `mode` a sloupcu, na ktere klient nesahne).
  var res = await callProxy(sys, prompt, mode.max_tokens, false, 0, null, 'name_lore');
  if (btn) btn.disabled = false;
  if (nlWait) { nlWait.innerHTML = ''; nlWait.style.display = 'none'; }   // cta vrátí _renderNameLore níž (každá větev)
  if (res && /^name_lore_(limit|done|no_name)$/.test(String(res.error || ''))) {
    // Server rika, ze tohle cist nebude — klient mel stary stav. Srovnat z DB a ukazat pravdu.
    await loadLifeRuneFromDB();
    _renderNameLore();
    return;
  }
  if (!res || res.error || !res.text) { showToast(t('reading_error')); _renderNameLore(); return; }   // 2026-12-30: hláška šla do záložky Čtení, kde ji nikdo neviděl
  // ⚠️ Klient uz nic NEUKLADA — text, jmeno i pocitadlo zapsal server v tomtez kroku jako cteni.
  // Do 2026-09-12 si to klient ukladal sam, a proto sel rozbor z konzole generovat dokola.
  _nameLoreText  = res.text;
  _nameLoreFor   = res.name_lore_for || jm;
  _nameLoreCount = (typeof res.name_lore_count === 'number') ? res.name_lore_count : (_nameLoreCount + 1);
  if (res.name_lore_saved === false) console.warn('name lore: the server returned the text, but saving it failed');   // 2026-10-10 §31: do té doby česky bez diakritiky
  _renderNameLore(); ohlas(res.text);
}

// Čekání ve stromu (2026-11-16): komponenta čekání jako u čtení (_cekaniHtml) s kamenem runy nad ní, nebo chybová hláška místo ní.
function _treeCekani(kamen) {
  var el = document.getElementById('tree-loading'); if (el) el.style.display = 'block';
  var g = document.getElementById('tree-loading-glyph'); if (g) g.innerHTML = kamen || '';
  var w = document.getElementById('tree-loading-wait'); if (w) { w.innerHTML = _cekaniHtml(!!kamen); w.style.display = ''; }
  var e = document.getElementById('tree-loading-text'); if (e) e.style.display = 'none';
}
function _treeCekaniChyba(text) {
  var el = document.getElementById('tree-loading'); if (el) el.style.display = 'block';
  var g = document.getElementById('tree-loading-glyph'); if (g) g.innerHTML = '';
  var w = document.getElementById('tree-loading-wait'); if (w) { w.innerHTML = ''; w.style.display = 'none'; }
  var e = document.getElementById('tree-loading-text'); if (e) { e.textContent = text; e.style.display = ''; }
}

function _lifeRuneName() {
  var z = (typeof displayName === 'function') ? displayName() : '';
  if (z) return z;
  if (readerUser && readerUser.name) return readerUser.name;
  return t('name_you');
}
// Čí životní runa se právě píše (2026-12-30): odchod na jinou obrazovku a návrat během psaní do té doby čekání schoval a nabídl tlačítko znovu.
var _lifeRuneBezi = null;
async function generateLifeRuneReading() {
  if (!currentUser || _lifeRuneBezi === currentUser.id) return;
  _lifeRuneBezi = currentUser.id;
  var chyba = '';
  try { chyba = await _napisZivotniRunu(); } finally { _lifeRuneBezi = null; }
  if (chyba) { showToast(chyba); updateTreeTab(); }   // nabídka zpátky; do 2026-12-30 zbyla jen věta o chybě a žádné tlačítko
}
async function _napisZivotniRunu() {
  var hasDob = readerUser && readerUser.d && readerUser.m;   // 2026-10-09: rok se nezadává (report 58a0c728)
  if (!hasDob) return;
  // Zivotni runa je NEMENNA. Skutecna brana je DB trigger trg_life_rune_immutable
  // (sql/2026-07-19_life_rune_immutable.sql) — sloupce life_rune_* jsou pro klienta
  // zapisovatelne, takze tenhle radek obejde kazdy, kdo umi otevrit konzoli.
  // Je tu proto, aby se nestrhl kredit za zapis, ktery server stejne odmitne.
  if (_lifeRuneText) return;
  if (!_datumUlozeno && !(await _ulozDatum())) return t('err_save_failed');

  var rune = calcLifeRune(readerUser.d, readerUser.m, readerUser.y);
  var isIs = lang === 'is';

  // Show loading
  ['tree-reveal-cta','tree-rs-teaser','tree-reading-exists'].forEach(function(id){
    var el=document.getElementById(id); if(el) el.style.display='none';
  });
  _treeCekani(runaTemaHtml(rune, { nad: t('life_rune_lbl'), ceka: true }));
  ohlas(t('reading_loading'));

  var name = _lifeRuneName();
  // 2026-10-11: jeden režim pro všechny. Premium a admin měli strop 2000 místo 1200 tokenů, ale týž prompt a strop se nikdy
  // nedotkl (nejdelší uložené čtení ~480 tokenů, změřeno v DB) — premium je „jen víc čtení“, ne delší výklad (DECISIONS 2026-10-11).
  var mode = RUNAR_MODES.life_rune_standard;
  // Korekce pridava DISPECER buildLifeRunePrompt (character.js) — tady uz ne (§18).
  var prompt = buildLifeRunePrompt(name, rune, readerUser.d, readerUser.m, readerUser.y, lang, corrections);
  var sys = buildSysPrompt(activeChar, lang);

  // Zivotni runa je zdarma pro vsechny. O cene rozhoduje PROXY podle mode='life_rune',
  // ne tahle dve cisla — klient si zdarma rict nesmi (viz claude-proxy, isLifeRune).
  var uid = currentUser.id, L = lang;   // čí a v jakém jazyce runa vzniká: jazyk jde přepnout i během psaní (2026-12-29)
  var res = await callProxy(sys, prompt, mode.max_tokens, false, 0, null, 'life_rune');
  if (!currentUser || currentUser.id !== uid) return;   // odhlášení nebo jiný účet; server ji už zapsal svému
  // 2026-11-23: do té doby tu stálo loadEl / loadTxt, které c61cc37 zrušil → ReferenceError u uživatelů (client_error 11-17, 11-19).
  var _tl = document.getElementById('tree-loading'); if (_tl) _tl.style.display = 'none';

  if (res.error) {
    // Server odmítl, protože životní runa už je (druhé zařízení, dřívější ztracená odpověď) → ukázat ji, ne chybu (2026-12-29).
    await loadLifeRuneFromDB();
    if (_lifeRuneText) { if (typeof _syncNornsGate === 'function') _syncNornsGate(); _showTreeReading(_lifeRuneHotova() || rune, isIs); return; }
    return t('reading_error');
  }

  var text = res.text || '';
  _lifeRuneText = text;
  // Zivotni runa prave vznikla -> Norny se maji objevit hned, bez reloadu.
  if (typeof _syncNornsGate === 'function') _syncNornsGate();
  _lifeRuneLang = L;
  _lifeRuneNum  = RUNES.findIndex(function(r){ return r.n === rune.n; }) + 1;

  // Save to DB — the result MUST be checked (see setTreeDOB): discarding it leaves a life rune
  // that exists only in this session.
  if (currentUser) {
    var _lrRes = await sb.from('user_profiles').update({
      life_rune_number: _lifeRuneNum,
      life_rune_text:   _lifeRuneText,
      life_rune_lang:   _lifeRuneLang
    }).eq('id', currentUser.id);
    if (_lrRes && _lrRes.error) {
      console.error('persist life rune failed:', _lrRes.error.message);
      showToast(t('err_save_failed'));
    }
  }

  _showTreeReading(rune, isIs);
  ohlas(text);
}

// Load life rune reading from DB (called after fetchUserProfile)
async function loadLifeRuneFromDB() {
  if (!currentUser) return;
  var res = await sb.from('user_profiles')
    .select('life_rune_number, life_rune_text, life_rune_lang, name_lore_text, name_lore_for, name_lore_count')
    .eq('id', currentUser.id)
    .single();
  if (res.data && res.data.life_rune_text) {
    _lifeRuneText = res.data.life_rune_text;
    _lifeRuneLang = res.data.life_rune_lang;
    _lifeRuneNum  = res.data.life_rune_number;
  }
  // MIMO podmínku výš schválně: rozbor jména je samostatná volba a může existovat i tehdy,
  // když životní runa ještě vygenerovaná není. Uvnitř by se načetl jen někomu.
  if (res.data) {
    _nameLoreText  = res.data.name_lore_text || null;
    _nameLoreFor   = res.data.name_lore_for || null;
    _nameLoreCount = Number(res.data.name_lore_count || 0);
  }
}

function closeSidePanel() {
  document.getElementById('side-panel').classList.remove('open');
  document.getElementById('side-overlay').classList.remove('open');
}
function updateSidePanelLang() {
  const isIs = lang === 'is';
  const spEn = document.getElementById('sp-btn-en');
  const spIs = document.getElementById('sp-btn-is');
  if (spEn) { _vyber(spEn, !isIs); }
  if (spIs) { _vyber(spIs, isIs); }
  const lbl = document.getElementById('sp-lang-lbl');
  if (lbl) lbl.textContent = t('language_lbl');
}



// Zalozeni stromu = jedny Norny, zdarma a bez hlasu. Tenhle prechod jen nastavi
// priznak a prepne do readeru; o tom, ze je cteni zdarma, rozhoduje PROXY podle
// mode='founding' (klient si zdarma rict nesmi). Server navic overi, ze zivotni
// runa uz existuje a ze strom jeste zalozeny neni.
async function startTreeFounding() {
  if (!currentUser || !_lifeRuneText || userTreeFounded) return;
  _foundingPending = true;
  if (typeof _resetReadingTab === 'function') _resetReadingTab();   // předchozí výklad pryč (do 2026-12-26 to dělal showAppTab)
  if (typeof showAppTab === 'function') showAppTab('reading');
  if (typeof _setSpreadMode === 'function') _setSpreadMode('norns');
  // TAH ZAKLÁDACÍCH NOREN (2026-10-11, owner: „neukážou se runy“): mřížku run a čtenáře nastavuje startReading(), který se při
  // založení přeskočí (formulář je schovaný, rituál je daný) → karta tahu byla bez run. Totéž tady, ale bez kontroly kreditů
  // (založení je zdarma, startReading by člověka bez kreditů zastavil). Datum narození zůstává — strom podle něj hledá životní runu
  // (do 2026-10-11 ho startReading nuloval a strom pak ukázal formulář na datum — opraveno v startReading, RUNAR_DECISIONS.md 2026-10-11 (59)).
  if (typeof _readingMode !== 'undefined') _readingMode = 'mine';
  readerUser = Object.assign({}, readerUser || {}, {
    name: (typeof userName !== 'undefined' && userName) || t('name_you'),
    lifeRune: _lifeRuneNum ? RUNES[_lifeRuneNum - 1] : null,
    area: '', seeking: '', intention: '', question: '' });
  var _out = document.getElementById('reader-output'); if (_out) _out.style.display = 'none';
  if (typeof buildGrid === 'function') buildGrid();
  if (typeof _paintSpreadCost === 'function') _paintSpreadCost();
  if (typeof showToast === 'function') showToast(t('tree_founding_toast'));
}

// Text zakladacich Norn se do stromu nacita podle id, ktere pri zalozeni zapsal
// SERVER (user_profiles.founding_reading_id). Klient si ho nevybira — jinak by si
// do stromu mohl nechat zobrazit libovolne cizi cteni.
async function _loadFoundingReading(id) {
  _foundingReadingId = id || null;   // port 2026-10-11: strom podle něj řadí zakládací Norny první
  if (!currentUser || !id) return;
  var res = await sb.from('readings')
    .select('deep_text, short_text')
    .eq('id', id).eq('user_id', currentUser.id).maybeSingle();
  if (res.error) { console.warn('founding reading load failed:', res.error.message); return; }
  if (!res.data) return;
  _foundingText = res.data.deep_text || res.data.short_text || null;
  if (typeof activeAppTab !== 'undefined' && activeAppTab === 'tree') updateTreeTab();
}

// Sbaleci hlavicka zalozeni (founding). Cteni zivotni runy sbaleni NEMA — text je vzdy
// viditelny (KUKY 2026-09-14); tady zustava, protoze zalozeni je dlouhy rital a owner ho nerusil.
function toggleFoundingReading() {
  var body = document.getElementById('tree-founding-body');
  var head = document.getElementById('tree-founding-head');
  if (!body) return;
  var open = body.style.display !== 'none';
  body.style.display = open ? 'none' : 'block';
  // 2026-10-20: „+“ se otočí na „×“ podle aria-expanded (rozbalovač, runar-reader.css). Do té doby se text měnil na „−“ A ZÁROVEŇ
  // otáčel o 45° — otevřené založení ukazovalo šikmou čárku.
  if (head) head.setAttribute('aria-expanded', open ? 'false' : 'true');
}

// Tester-only reset stromu. Sama brana je na SERVERU (edge funkce reset-tree
// overuje is_tester); tohle je jen vyvolani + osetreni odpovedi. Bezny ucet,
// ktery by funkci zavolal z konzole, dostane 403.
async function resetTreeTester() {
  if (typeof isTester === 'undefined' || !isTester || !currentUser) return;
  var btn = document.getElementById('tree-tester-reset');
  if (!confirm(t('tester_reset_confirm'))) return;
  if (btn) { btn.disabled = true; btn.style.opacity = '0.3'; }
  try {
    var session = await sb.auth.getSession();
    var token = session.data.session && session.data.session.access_token;
    if (!token) throw new Error('no session');
    var res = await fetch(RESET_TREE, {
      method: 'POST', signal: casovyStrop(45000),
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }
    });
    var data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'reset failed');
    // Vycistit lokalni stav + prenacist profil, at strom spadne na zacatek.
    _lifeRuneText = null; _lifeRuneLang = null; _lifeRuneNum = null;
    _foundingText = null; userTreeFounded = false; _foundingReadingId = null;
    if (readerUser) { readerUser.d = null; readerUser.m = null; readerUser.y = null; }
    if (typeof fetchUserProfile === 'function') await fetchUserProfile(currentUser.id);
    updateTreeTab();
    showToast(t('tester_reset_done'));
  } catch (e) {
    showToast('reset: ' + e.message);
  }
  if (btn) { btn.disabled = false; btn.style.opacity = ''; }
}
