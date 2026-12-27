'use strict';
// Stavy náhledu nápovědy: každý vrací kód, který se pustí ve skutečné appce (v2/ se nemění).
module.exports = ({ TAH, R, spi }) => {
  const NOVE = `window.__n = (function () {
    var SIP = '<svg class="n-sip" viewBox="0 0 12 6" aria-hidden="true"><path d="M1 1l5 4 5-4"/></svg>';
    // vedle nadpisu (návrh 1) · v řádku nadpisu po ťuknutí (2) · pod nadpisem (3)
    var VEDLE = { area: 'where the picture lands', seek: 'shapes the ending', intention: 'its time, for one rune', q: 'nothing about your health' };
    var V = { area: 'Where in your life the picture lands.', seek: 'How the reading ends.', intention: 'The time it speaks to, for a single rune.', q: 'Please write nothing about your health here.' };
    var st = document.createElement('style'); st.textContent =
      '.n .hint-tgl::after,.n .guide-lbl::after,.n #reader-card1-lbl::after,.n .ask-lbl::after{display:none}' +
      '.n .hint-papir{display:none}' +
      '.n-sip{width:11px;height:6px;margin-left:.75em;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;position:relative;top:-1px}' +
      '.n-veta{font-family:Literata,serif;font-size:14px;line-height:1.45;letter-spacing:0;text-transform:none;color:var(--muted);margin:0 0 9px}' +
      '.n .flbl.n-tes{margin-bottom:1px}' +
      '.n-ot{display:inline-block;margin-left:.7em;font-family:Cinzel,serif;font-size:1.2em;line-height:1;color:var(--gold)}' +
      '.n-vedle{margin-left:.8em;font-family:Literata,serif;font-size:14px;line-height:1;letter-spacing:0;text-transform:none;color:var(--muted)}' +
      '.n-radek{font-family:Literata,serif;font-size:14px;line-height:1;letter-spacing:0;text-transform:none;color:var(--read)}' +
      '.n-sviti{text-shadow:0 0 10px rgba(255,191,0,1),0 0 4px rgba(255,191,0,.9)!important;font-size:17px!important}' +
      '.n-podkamen{font-family:Literata,serif;font-size:14px;letter-spacing:0;text-transform:none;line-height:1.45;color:var(--muted);text-align:left;margin:8px 0 14px}';
    document.head.appendChild(st);
    function lbl(k) { return document.getElementById(k + '-lbl'); }
    var POLE = ['area', 'seek', 'intention', 'q'];
    function cisti() {
      document.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      document.querySelectorAll('.n-sip,.n-veta,.n-ot,.n-vedle,.n-podkamen,[data-hb-popis],.svice-halo').forEach(function (e) { e.remove(); });
      document.querySelectorAll('.svice').forEach(function (e) { e.classList.remove('svice'); });
      document.querySelectorAll('.n-tes').forEach(function (e) { e.classList.remove('n-tes'); });
      document.body.classList.remove('n');
      var hb = document.getElementById('hb-btn'); hb.style.display = ''; hb.classList.remove('n-sviti');
      ['q-hint', 'read-guide-papir'].forEach(function (i) { document.getElementById(i).style.display = ''; });
      updateUIText(); _updateReadingForm(); jakoOwner();
    }
    // jméno i datum známé, THE SITUATION vidí jen admin
    function jakoOwner() { document.getElementById('setup-name-row').style.display = 'none'; document.getElementById('q-section').style.display = 'block'; var f = document.getElementById('rep-btn'); if (f) f.style.display = 'none'; }
    function sipka(id) { document.getElementById(id).insertAdjacentHTML('beforeend', SIP); }
    function bezVolby() { document.querySelectorAll('#reader-setup .flbl .opt').forEach(function (e) { e.remove(); }); }
    function vedle() { POLE.forEach(function (k) { lbl(k).insertAdjacentHTML('beforeend', '<span class="n-vedle">' + VEDLE[k] + '</span>'); }); }
    function vety() { POLE.forEach(function (k) { var e = lbl(k); e.classList.add('n-tes'); e.insertAdjacentHTML('afterend', '<p class="n-veta">' + V[k] + '</p>'); }); }
    function otaz(e) { e.insertAdjacentHTML('beforeend', '<span class="n-ot">?</span>'); }
    function uvod() { document.getElementById('reader-note').textContent = 'Choose what you want, or nothing at all.'; }
    function kamen(txt) { var g = Array.prototype.find.call(document.querySelectorAll('.rlbl-glyph'), function (e) { return e.offsetWidth; }); var o = document.getElementById('out-main') || document.querySelector('.out-txt'); if (g && o) o.insertAdjacentHTML('beforebegin', '<p class="n-podkamen">' + txt + '</p>'); }
    return { V: V, lbl: lbl, cisti: cisti, sipka: sipka, bezVolby: bezVolby, vedle: vedle, vety: vety, otaz: otaz, uvod: uvod, kamen: kamen, jakoOwner: jakoOwner };
  })(); `;
  // úpravy až po tom, co appka obrazovku dokreslí (jinak je přepíše)
  const form = (co) => "(async()=>{ showAppTab('reading'); resetReader(); switchReadingMode('mine'); " + spi(500) + "__n.cisti(); document.body.classList.add('n'); var hb=document.getElementById('hb-btn'); " + co + " })()";
  const cteni = (co) => "(async()=>{ __n.cisti(); resetReader(); " + TAH + "_setSpreadMode('single'); readerRune=" + R('Kenaz') + "; await readRune(); " + spi(2400) + co + " })()";
  const BEZ = "document.getElementById('hb-btn').style.display='none'; ";
  const N = "document.body.classList.add('n'); ";
  const PAPIRY = "__n.sipka('read-guide-lbl'); __n.sipka('reader-card1-lbl'); ";
  return [
    ['dnes-form', NOVE + "(async()=>{ showAppTab('reading'); resetReader(); switchReadingMode('mine'); " + spi(500) + "__n.jakoOwner(); })()"],
    ['dnes-form-otazka', "window._helperTest.svitit(); 1"],
    ['v1-form', form(BEZ + "__n.bezVolby(); __n.vedle(); __n.uvod(); " + PAPIRY)],
    ['v2-form', form(BEZ + "['area','seek','intention','q'].forEach(k=>__n.otaz(document.querySelector('#'+k+'-lbl .hint-tgl'))); __n.otaz(document.getElementById('read-guide-lbl')); __n.sipka('reader-card1-lbl');")],
    ['v2-form-otevreno', "document.querySelector('#area-lbl .hint-tgl').innerHTML='<span class=\"n-radek\">'+__n.V.area+'</span><span class=\"n-ot\" style=\"font-family:Literata;font-size:19px;line-height:0;position:relative;top:2px\">×</span>'; 1"],
    ['v3-form', form("__n.bezVolby(); document.getElementById('read-guide-papir').style.display='none'; __n.sipka('reader-card1-lbl');")],
    ['v3-form-zapnuto', form("hb.classList.add('n-sviti'); __n.bezVolby(); __n.vety(); __n.uvod(); " + PAPIRY)],
    ['dnes-cteni', cteni("")],
    ['v1-cteni', cteni(N + BEZ + "__n.sipka('ask-lbl'); __n.kamen('Tap the rune for its meaning.');")],
  ];
};
