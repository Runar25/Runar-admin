// runar-pohyb.js — řádek pod horní lištou: šipka s nabídkou, posun obrazovek do stran, připnutí na počítači, ‹ BACK a „Aa“ (velikost textu).
// Jen reader. Zadání: DECISIONS 2026-12-26 (1), (2); modely docs/nahledy/2026-12-26-pohyb-do-stran.html a 2026-12-26-pocitac.html.
// Vzhled = blok „POHYB DO STRAN“ v runar-reader.css. Přepnutí obrazovky samo vlastní showAppTab (runar-app.js); tady je jen cesta k němu.
// Expects globals: activeAppTab, showAppTab(), loadCollection(), updateTreeTab(), t(), setText(), _wtsVidel(); pro ‹ BACK zpetNaFormular(),
// zavriZaznam(), closeCollDetail(), rodZpet() a stavy _jStav, _collOte, _rodStav, _foundingPending

// ─── KRUH ────────────────────────────────────────────────
// Obrazovky leží vedle sebe v kruhu bez konce; pořadí = ownerem schválený model. Rune of the Day má jen přihlášený (_rodPaint skrývá položku).
var NAV_KRUH = ['runar', 'reading', 'journal', 'collection', 'liferune', 'runeday'];
var NAV_VIDEL = 'runar_nabidka_videl', NAV_PIN = 'runar_nabidka_pin';
function _navKruh() {
  var d = document.getElementById('atab-runeday');
  return NAV_KRUH.filter(function (k) { return k !== 'runeday' || (d && d.style.display !== 'none'); });
}
function _navEl(tab) { return document.getElementById(tab === 'runar' ? 'reader-hero' : 'apane-' + tab); }
function _navLista() { return document.querySelector('.topbar'); }
function _navSiroky() { return window.matchMedia('(min-width:1000px)').matches; }
function _navKlid() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
// Výška všeho, co drží nahoře: lišta, řádek se šipkou (připnutá nabídka je součást lišty) a pruh s hlasem. Jedno místo pro posuny stránky (_posunPodListu) i
// pro přilepenou řadu run ve výkladu (_vtLepi, přes --pod-listou).
function _podListou() {
  var l = _navLista(); if (!l) return 0;
  var r = document.getElementById('nav-rada'), pin = l.classList.contains('nav-pripnuto') && _navSiroky();
  return l.offsetHeight + (r && !pin ? r.offsetHeight : 0) + pruhVyska();   // + přehrávač, když je venku (runar-svicka.js)
}
function _navVyska() { document.documentElement.style.setProperty('--pod-listou', _podListou() + 'px'); }

// Název obrazovky u šipky a popisky pro čtečku. Volá showAppTab a updateUIText.
function navKresli() {
  var n = document.getElementById('nav-nazev'); if (!n) return;
  n.textContent = activeAppTab === 'runar' ? '' : t('atab_' + activeAppTab);
  var pin = _navLista().classList.contains('nav-pripnuto'), p = document.getElementById('nav-pin');
  document.getElementById('nav-sipka').setAttribute('aria-label', (n.textContent ? n.textContent + ' · ' : '') + t('nav_menu'));
  document.getElementById('nav-zpet').setAttribute('aria-label', t('nav_prev'));
  document.getElementById('nav-dal').setAttribute('aria-label', t('nav_next'));
  p.setAttribute('aria-label', t(pin ? 'nav_unpin' : 'nav_pin')); p.title = t(pin ? 'nav_unpin' : 'nav_pin'); p.setAttribute('aria-pressed', String(pin));
  _navLista().classList.toggle('nav-no-day', _navKruh().indexOf('runeday') < 0);
  setText('aa-lbl-f', t('aa_size')); setText('aa-lbl-l', t('aa_line')); setText('aa-reset', t('aa_reset')); setText('aa-done', t('aa_done'));
  document.getElementById('aa-btn').setAttribute('aria-label', t('aa_size'));
  document.getElementById('jak-btn').hidden = activeAppTab !== 'reading'; _jakSrovnej();
  setText('nav-back-txt', t('j_back'));
  hloubkaSrovnej();
}

// HOW IT WORKS stojí v témže řádku vpravo (2027-01-01, W-68). Nevejde-li se vedle názvu (telefon 320 px, písmo telefonu na 130 % a víc), stojí
// tam „?“ a jméno zůstává pro čtečku. Slova zůstávají v rozvržení i schovaná, aby šlo měřit, kdy se zase vejdou.
function _jakSrovnej() {
  var b = document.getElementById('jak-btn'), l = _navLista();
  if (!b || !b.getClientRects().length) return;
  var nab = _navSiroky() && (_navOte() || l.classList.contains('nav-pripnuto'));   // na počítači stojí na místě řádku celá nabídka
  var vlevo = Math.max.apply(null, [].map.call(l.querySelectorAll(nab ? '.nav-polozka' : '#nav-sipka svg,#nav-dal'), function (e) { return e.getBoundingClientRect().right; }));
  b.classList.toggle('jak-uzko', document.getElementById('jak-txt').getBoundingClientRect().left < vlevo + 8);
}

// ─── ‹ BACK A TLAČÍTKO ZPĚT TELEFONU ─────────────────────
// Owner 2026-12-26 (DECISIONS 2026-12-26 (7)): „chtel bych ho videt porad … dostavame hloubeji a je potreba navrat“. Kde je člověk hlouběji
// než na obrazovce samé, stojí v řádku se šipkou ‹ BACK; řádek drží nahoře, takže je vidět i dole na stránce. _hloubka() je jediné místo,
// které říká, kde to je a kam se odtud vrací. Kde stojí na počítači oba sloupce vedle sebe (Journal, Kolekce), hloubka není.
function _hloubka() {
  var vid = function (id) { var e = document.getElementById(id); return !!e && e.style.display !== 'none'; };
  if (typeof vyznamOtevreny === 'function' && vyznamOtevreny()) return vyznamZavri;   // vystouplá runa: napřed se vrátí na místo (2026-12-30)
  if (activeAppTab === 'reading') return (vid('reader-rune-card') || vid('reader-output')) && !_foundingPending ? zpetNaFormular : null;   // zakládání stromu je rituál bez kroku zpět
  if (activeAppTab === 'journal') return _jStav.ote && !_navSiroky() ? zavriZaznam : null;
  if (activeAppTab === 'collection') return _collOte && !_navSiroky() ? closeCollDetail : null;
  if (activeAppTab === 'runeday') return _rodStav === 'tah' ? rodZpet : null;
  return null;
}
// Co leží nad obrazovkou a zpět telefonu to zavře. Do 2026-12-30 to platilo jen nad otevřenou runou nebo čtením: z okna na hlavní obrazovce
// zpět odešlo z appky i s rozepsaným textem. Okno bez zavření zvenku (souhlas testera, OKNA_ZAVRI) sem nepatří.
function _oknoZpet() {
  if (document.querySelector('#br-ov.on')) return window._reportZavri || null;
  if (navodOtevreny()) return navodZavri;
  if (document.querySelector('.side-panel.open')) return closeSidePanel;
  var o = _oknoNavrchu(); return (o && OKNA_ZAVRI[o.id]) || null;
}
function hloubkaZpet() { var z = _hloubka(); if (z) z(); }
// Volá se při každé změně obrazovky (MutationObserver dole), ne z jednotlivých míst — nová cesta do hloubky nebo z ní tak nemůže chybět.
function hloubkaSrovnej() {
  var b = document.getElementById('nav-back'); if (!b) return;
  var h = !!_hloubka();
  if (b.hidden === h) { b.hidden = !h; _navLista().classList.toggle('hloub', h); }
  _histSrovnej(h || !!_oknoZpet());   // panel ani okno nemá ‹ BACK, ale zpět v telefonu je zavře (panel 2026-12-29, okna 2026-12-30)
}
// Tlačítko zpět telefonu (a prohlížeče) = ‹ BACK: v hloubce má historie o krok víc, návrat ten krok spotřebuje. Vrátí-li se člověk v appce,
// krok navíc se uklidí sám; dokud úklid neproběhl (history.back je opožděný), nic dalšího se do historie nezapisuje.
var _hist = { krok: false, uklid: null, odchod: false };
function _histSrovnej(h) {
  if (_hist.uklid || _hist.odchod) return;
  try {
    if (h && !_hist.krok) { history.pushState({ hloub: 1 }, ''); _hist.krok = true; }
    else if (!h && _hist.krok) {
      _hist.uklid = setTimeout(function () { _hist.uklid = null; _hist.krok = false; hloubkaSrovnej(); }, 600);   // krok zpět nepřišel (není kam)
      history.back();
    }
  } catch (e) {}
}
window.addEventListener('popstate', function (e) {
  var uklid = _hist.uklid; if (uklid) { clearTimeout(uklid); _hist.uklid = null; }
  _hist.krok = !!(e.state && e.state.hloub);
  if (!uklid && !_hist.krok) {
    (_oknoZpet() || hloubkaZpet)();   // okno nad otevřenou runou nebo čtením: napřed se zavře ono
  }
  hloubkaSrovnej();
});

// Appka se načítá znovu JEN tudy (2026-12-30): history.back() rozjeté načtení zruší. Zavřel-li se právě panel nebo okno, výzva „nová verze“
// ani odhlášení pak stránku neobnovily. Napřed doběhne rozdělaný krok zpět a nový se už nezapíše.
function nactiZnovu() {
  if (_hist.odchod) return;
  _hist.odchod = true;
  var n = 0;
  (function jdi() {
    if (_hist.uklid && n++ < 14) { setTimeout(jdi, 50); return; }
    window.location.reload();
  })();
}

// ─── NABÍDKA ─────────────────────────────────────────────
function _navOte() { return _navLista().classList.contains('nav-ote'); }
var _navOdkud = 0;   // kde stránka stála, když se nabídka rozbalila
function nabidka(otevrit) {
  var l = _navLista(); if (!l) return;
  var o = otevrit === undefined ? !_navOte() : otevrit;
  l.classList.toggle('nav-ote', o);
  document.getElementById('nav-sipka').setAttribute('aria-expanded', String(o));
  if (o) { _navOdkud = window.scrollY; aaPrepni(true); }
  _jakSrovnej();
}
function navPripni() {
  var l = _navLista(), pin = l.classList.toggle('nav-pripnuto');
  try { if (pin) localStorage.setItem(NAV_PIN, '1'); else localStorage.removeItem(NAV_PIN); } catch (e) {}
  nabidka(false); navKresli(); _navVyska();
}
// Napoprvé se nabídka jednou rozbalí sama, ať nový člověk ví, kam může jít: na Rúnarově obrazovce, až po úvodu a po okně „Where to start“.
// Kdo se mezitím pohnul sám, už to ví (navJdi si to zapíše).
function _navPoprve() {
  try { if (localStorage.getItem(NAV_VIDEL) === '1') return; } catch (e) { return; }
  var pokusu = 0, hlidac = setInterval(function () {
    var videl = false; try { videl = localStorage.getItem(NAV_VIDEL) === '1'; } catch (e) {}
    if (videl || ++pokusu > 240) { clearInterval(hlidac); return; }
    if (document.documentElement.classList.contains('uvod') || !_wtsVidel() || document.querySelector('.modal-overlay.open,.side-panel.open')
      || activeAppTab !== 'runar' || _wtsOdchod || _tah) return;
    clearInterval(hlidac);
    _navZapisVidel();
    if (!_navLista().classList.contains('nav-pripnuto') || !_navSiroky()) nabidka(true);
  }, 500);
}
function _navZapisVidel() { try { localStorage.setItem(NAV_VIDEL, '1'); } catch (e) {} }

// ─── CESTA NA JINOU OBRAZOVKU ────────────────────────────
// Sousední obrazovka na telefonu přijede ze strany, na které v kruhu leží; vzdálenější a na počítači se ukáže rovnou.
function navJdi(tab) {
  _navZapisVidel();
  nabidka(false);
  if (tab === activeAppTab) { if (tab === 'runar') window.scrollTo(0, 0); else if (tab !== 'reading') hloubkaZpet(); return; }   // z otevřeného záznamu nebo runy zpět na seznam; čtení jen ‹ BACK
  var k = _navKruh(), od = k.indexOf(activeAppTab), rozdil = (k.indexOf(tab) - od + k.length) % k.length;
  var smer = rozdil === 1 ? 1 : rozdil === k.length - 1 ? -1 : 0;
  if (!smer || _navSiroky() || _navKlid() || od < 0) { _navDokonci(); showAppTab(tab); return; }
  _navDokonci();
  _navPriprav(smer); _navPoloz(0, false); void document.body.offsetWidth; _navPust(true);
}
function navKrok(smer) {
  var k = _navKruh(), i = Math.max(0, k.indexOf(activeAppTab));
  navJdi(k[(i + smer + k.length) % k.length]);
}

// ─── POSUN PRSTEM ────────────────────────────────────────
// Vedlejší obrazovka se položí vedle té dnešní (position:fixed ve stejné výšce, jakou bude mít v toku), obě jedou s prstem. Po puštění dojedou
// a teprve pak přepne showAppTab, takže zbytek appky o tahu neví. _tah = rozdělaný pohyb, _navHotovo = co udělat, když přijde další dotyk dřív.
var _tah = null, _navHotovo = null;
function _navPriprav(smer) {
  var k = _navKruh(), i = Math.max(0, k.indexOf(activeAppTab)), tab = k[(i + smer + k.length) % k.length];
  var ja = _navEl(activeAppTab), vedle = _navEl(tab);
  document.documentElement.classList.add('nav-tah');
  if (tab === 'collection' && !document.querySelector('#coll-grid .coll-cell')) loadCollection();
  if (tab === 'liferune' && typeof updateTreeTab === 'function') updateTreeTab();
  if (tab === 'reading' && typeof _updateReadingForm === 'function') _updateReadingForm();
  vedle.classList.add('nav-vedle');
  var vrch = _navLista().offsetHeight, app = document.querySelector('.app');
  if (tab === 'runar') { vedle.style.left = '0'; vedle.style.width = '100%'; }
  else {
    var s = getComputedStyle(app), r = app.getBoundingClientRect(), pl = parseFloat(s.paddingLeft);
    vrch += parseFloat(s.paddingTop) - pruhVyska();   // po přepnutí se pruh s hlasem zasune
    vedle.style.display = 'block'; vedle.style.left = (r.left + pl) + 'px'; vedle.style.width = (r.width - pl - parseFloat(s.paddingRight)) + 'px';
  }
  vedle.style.top = vrch + 'px'; vedle.style.height = 'calc(100vh - ' + vrch + 'px)';
  _tah = { smer: smer, tab: tab, ja: ja, vedle: vedle, w: document.documentElement.clientWidth };
}
function _navPoloz(dx, jede) {
  [[_tah.ja, 0], [_tah.vedle, _tah.smer * _tah.w]].forEach(function (x) {
    x[0].classList.toggle('nav-jede', !!jede);
    x[0].style.transform = 'translateX(' + (x[1] + dx) + 'px)';
  });
}
function _navUklid() {
  var z = _tah; _tah = null; _navHotovo = null;
  if (!z) return;
  [z.ja, z.vedle].forEach(function (e) { e.classList.remove('nav-jede', 'nav-vedle'); ['transform', 'top', 'left', 'width', 'height'].forEach(function (p) { e.style[p] = ''; }); });
  if (z.tab !== 'runar' && z.tab !== activeAppTab) z.vedle.style.display = 'none';
  document.documentElement.classList.remove('nav-tah');
}
function _navPust(prejit) {   // dojet: na vedlejší obrazovku, nebo zpátky
  var z = _tah, hotovo = function () {
    if (_navHotovo !== hotovo) return;
    _navUklid();
    if (prejit) { _navZapisVidel(); showAppTab(z.tab); }
  };
  _navHotovo = hotovo;
  _navPoloz(prejit ? -z.smer * z.w : 0, true);
  setTimeout(hotovo, _navKlid() ? 0 : 310);
}
function _navDokonci() { if (_navHotovo) _navHotovo(); else if (_tah) _navUklid(); }

// Na čem tah začít nesmí: posuvník hlasu a „Aa“, pole, okna a menu; a kde se už něco posouvá do stran samo.
var NAV_NE = 'input,textarea,select,[contenteditable="true"],[role="slider"],canvas,.nota-pruh,.aa-okno,.modal-overlay,.side-panel,.auth-dropdown,.nav-okno';
(function () {
  var p = null;   // dotyk: x, y, čas, osa ('' = ještě se neví, 'x' = jede obrazovka, 'y' = roluje stránka)
  // Tah poslouchá PRVEK, na kterém prst začal, ne dokument: překreslí-li appka formulář uprostřed tahu (doběhlo přihlášení), zmizelému prvku
  // dotyky chodí dál, dokumentu už ne — obrazovka zůstala viset napůl (2026-12-26, našel útok pod zátěží).
  var cil = null;
  function posluchej(el) {
    if (cil) { cil.removeEventListener('touchmove', tahni); cil.removeEventListener('touchend', konec); cil.removeEventListener('touchcancel', konec); }
    cil = el;
    if (cil) { cil.addEventListener('touchmove', tahni, { passive: false }); cil.addEventListener('touchend', konec); cil.addEventListener('touchcancel', konec); }
  }
  function konec(e) {
    var d = p; p = null; posluchej(null);
    if (!d || d.osa !== 'x' || !_tah) return;
    var dx = d.dx, rychle = Math.abs(dx) > 30 && Date.now() - d.t < 250;
    _navPust(e.type !== 'touchcancel' && dx * _tah.smer < 0 && (Math.abs(dx) > 80 || rychle));
  }
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) { if (p && p.osa === 'x' && _tah) _navPust(false); p = null; posluchej(null); return; }
    _navDokonci(); posluchej(null);
    var c = e.touches[0], w = document.documentElement.clientWidth;
    p = null;
    if (c.clientX < 20 || c.clientX > w - 20) return;   // okraj patří telefonu (krok zpět)
    if (document.documentElement.classList.contains('uvod') || document.querySelector('.modal-overlay.open,.side-panel.open') || navodOtevreny()) return;
    if (!e.target.closest || e.target.closest(NAV_NE) || (_navLista() && e.target.closest('.topbar-inner'))) return;
    if (String(window.getSelection ? window.getSelection() : '')) return;   // člověk označuje text
    p = { x: c.clientX, y: c.clientY, t: Date.now(), osa: '', dx: 0 }; posluchej(e.target);
  }, { passive: true });
  function tahni(e) {
    if (!p) return;
    var c = e.touches[0], dx = c.clientX - p.x, dy = c.clientY - p.y;
    if (!p.osa) {
      if (Math.abs(dx) + Math.abs(dy) < 10) return;
      p.osa = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';   // i když už dotyk nejde zastavit (telefon nestíhá): vodorovně stránka neroluje (touch-action)
      if (_navOte()) nabidka(false);
    }
    if (p.osa !== 'x') return;
    if (e.cancelable) e.preventDefault();
    p.dx = dx;
    if (!dx) return;
    var smer = dx < 0 ? 1 : -1;
    if (_tah && _tah.smer !== smer) _navUklid();   // prst se vrátil přes začátek na druhou stranu
    if (!_tah) _navPriprav(smer);
    _navPoloz(Math.max(-_tah.w, Math.min(_tah.w, dx)), false);
  }
  document.addEventListener('touchmove', function () { if (!p && _navOte()) nabidka(false); }, { passive: false });   // passive:false: prohlížeč drží dotyky zastavitelné už od začátku tahu

  // Ťuknutí vedle rozbalenou nabídku jen zavře (nic pod ní nespustí); rolování taky.
  document.addEventListener('click', function (e) {
    if (!_navOte() || !e.target.closest || e.target.closest('.nav') || !e.isTrusted) return;
    if (!e.target.closest('.topbar-inner')) { e.preventDefault(); e.stopPropagation(); }
    nabidka(false);
  }, true);
  // jen skutečné rolování: drobný posun udělá i zavřená klávesnice nebo doskok stránky a nabídka by zmizela hned po ťuknutí na šipku
  window.addEventListener('scroll', function () { if (_navLista() && _navOte() && Math.abs(window.scrollY - _navOdkud) > 24) nabidka(false); }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (_navOte()) { nabidka(false); document.getElementById('nav-sipka').focus(); }
      else if (!document.getElementById('aa-okno').hidden) { aaPrepni(true); document.getElementById('aa-btn').focus(); }
      return;
    }
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    if (document.querySelector('.modal-overlay.open,.side-panel.open') || navodOtevreny() || document.documentElement.classList.contains('uvod')) return;
    if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"],[role="slider"]')) return;
    e.preventDefault(); navKrok(e.key === 'ArrowRight' ? 1 : -1);
  });
  window.addEventListener('resize', function () { _navVyska(); hloubkaSrovnej(); });
  // okno se roztáhlo na dva sloupce a v Kolekci ještě žádná runa otevřená není: vpravo by zůstalo prázdno
  window.matchMedia('(min-width:1000px)').addEventListener('change', function (m) { if (m.matches && activeAppTab === 'collection' && !activeCollRune) _kresliKolekci(); });
})();

// ─── „Aa“ ────────────────────────────────────────────────
// Velikost a řádkování všeho textu ke čtení (--read-size, --read-line na <html>). Pamatuje si to telefon; před vykreslením to nasadí skript
// v hlavičce runar-reader.html. Výchozí hodnoty vlastní runar-reader.css (:root). Owner 2026-12-26: „zatim dobre. uvidime jak se osvedci“.
var AA_KLIC = 'runar_pismo';
var AA_TEXT = '.out-txt,.tree-reading-text,.coll-rune-text p,.coll-detail-shape,.jcard-text';
function _aaHodnoty() {   // spočítané hodnoty (výchozí velikost je clamp podle šířky), ne text proměnné
  var e = document.createElement('span'); e.className = 'out-txt'; e.style.cssText = 'position:absolute;visibility:hidden;';
  document.body.appendChild(e);
  var s = getComputedStyle(e), f = parseFloat(s.fontSize), l = parseFloat(s.lineHeight) / f;
  e.remove();
  return { f: Math.round(f), l: Math.round(l * 20) / 20 };
}
function _aaUkaz() { var h = _aaHodnoty(); document.getElementById('aa-f').value = h.f; document.getElementById('aa-l').value = h.l; }
function aaPrepni(zavri) {
  var o = document.getElementById('aa-okno'); if (!o) return;
  o.hidden = zavri === true || !o.hidden;
  document.getElementById('aa-btn').setAttribute('aria-expanded', String(!o.hidden));
  document.body.classList.toggle('aa-ote', !o.hidden);
  if (!o.hidden) { nabidka(false); _aaUkaz(); }
}
function aaZmen() {
  var p = { f: +document.getElementById('aa-f').value, l: +document.getElementById('aa-l').value }, s = document.documentElement.style;
  s.setProperty('--read-size', p.f + 'px'); s.setProperty('--read-line', p.l);
  try { localStorage.setItem(AA_KLIC, JSON.stringify(p)); } catch (e) {}
  if (typeof vyznamSrovnej === 'function') vyznamSrovnej();   // slova vedle kamene mají velikost podle „Aa“
}
function aaZpet() {
  var s = document.documentElement.style;
  s.removeProperty('--read-size'); s.removeProperty('--read-line');
  try { localStorage.removeItem(AA_KLIC); } catch (e) {}
  _aaUkaz();
  if (typeof vyznamSrovnej === 'function') vyznamSrovnej();
}
document.addEventListener('click', function (e) {
  if (!document.getElementById('aa-okno').hidden && !e.target.closest('#aa-okno,#aa-btn')) aaPrepni(true);
});
// Je na obrazovce text ke čtení? Tlačítko „Aa“ je jen tam a „?“ tam mizí. Text přichází z mnoha míst (čtení, deník, Kolekce, životní runa, runa
// dne), proto se hlídá stránka sama, ne každé z nich zvlášť.
function _aaStav() {
  var p = activeAppTab === 'runar' ? null : _navEl(activeAppTab);
  var ma = !!p && Array.prototype.some.call(p.querySelectorAll(AA_TEXT), function (e) { return e.textContent.trim().length > 20 && e.getClientRects().length; });
  document.body.classList.toggle('ma-text', ma);
  if (!ma && !document.getElementById('aa-okno').hidden) aaPrepni(true);
}
document.addEventListener('DOMContentLoaded', function () {
  try { if (localStorage.getItem(NAV_PIN) === '1') _navLista().classList.add('nav-pripnuto'); } catch (e) {}
  try { history.scrollRestoration = 'manual'; _hist.krok = !!(history.state && history.state.hloub); } catch (e) {}   // místo na stránce vrací appka sama; po obnovení stránky v hloubce zůstal krok navíc
  navKresli(); _navVyska(); _navPoprve();
  if (typeof ResizeObserver !== 'undefined') {   // dojelo písmo, jiný jazyk, větší písmo telefonu
    var m = new ResizeObserver(_jakSrovnej); ['nav', 'nav-sipka', 'jak-txt'].forEach(function (i) { m.observe(document.getElementById(i)); });
  }
  var ceka = null;
  new MutationObserver(function () { hloubkaSrovnej(); _pruhSrovnej(); if (!ceka) ceka = setTimeout(function () { ceka = null; _aaStav(); }, 120); })
    .observe(document.querySelector('.app'), { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
  var okna = new MutationObserver(hloubkaSrovnej);   // okna a postranní panel leží mimo .app; panel hlášení ⚑ volá hloubkaSrovnej sám
  document.querySelectorAll('.modal-overlay,.side-panel').forEach(function (o) { okna.observe(o, { attributes: true, attributeFilter: ['class'] }); });
});
