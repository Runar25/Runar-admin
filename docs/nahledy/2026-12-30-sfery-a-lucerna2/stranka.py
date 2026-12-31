# Živý náhled: jak vypadá výběr sféry (cesty runy) a jak má Lucerna 2 vypadat jako mindfulness (owner 2026-12-30: „u sfer neni rozhodnuto jak to
# vzhledove bude vypadat“ · „lucerna 2 je mindfullness a tak by mela vizualne vysputovat. jak to udelat?“ · „muzeme zacit od textu a popripade grafiku doplnit“).
#   python -X utf8 docs/nahledy/2026-12-30-sfery-a-lucerna2/stranka.py
# Telefon, styly, význam runy a světlo po kameni se berou z ../2026-12-30-vyznam-runy/stranka.py (ta z ../2026-12-28-prostredi-v4/stranky.py),
# ať vzhled nežije ve dvou kopiích. UI v EN. Texty čtení, Lucerny 1 a Lucerny 2 = schválené z hesla Kenaz a z appky. Nové (návrh): věta s oběma
# stranami pod jménem sféry (VETY). Druhé kolo (owner 2026-12-30): vybraná A, B v záloze, Lucerna 2 = ticho + odstup, deník se Zrcadlem a Lucernou.
# Tlačítka, výběr se ztlumením ostatních, běžící světlo, cena, pole poznámky i řádek deníku = dnešní appka (.btn-random, .btn-full, .vybrano,
# spread_cost, rod_j_note_lbl, .j-row …), nic nového: owner „pozor na to aby jsme zbytecne nevytvareli neco co uz mame“.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-30-vyznam-runy', 'stranka.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
n = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("STRANKA = r'''")], VZOR, 'exec'), n)
styl_v = zdroj[zdroj.index('.ap{touch-action:manipulation}'):zdroj.index("</style></head>")]
KUS = zdroj[zdroj.index("var SIP='<svg"):zdroj.index("var P=[['1. Sv")].replace('__PUVOD__', '')
BOTA = n['B']['ct']
# Celá cesta jednou runou i výkladem (obraz() v ../2026-12-28-prostredi-v4/stranky.py) běží na stroji odsud; berou ho i 2026-12-29-runa-dne-v4 a 2026-12-30-kolekce-a-konec-cteni.
JS = r"""
const cp=require('child_process');const c=cp.execFileSync('git',['show','HEAD:v2/runar-character.js'],{encoding:'utf8',maxBuffer:1<<27});
const i=c.indexOf('var SFERY_VETY = {'),V=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return SFERY_VETY')().Kenaz.konvice;
const o=(c.match(/The kettle whistles, but the page on the table is only half written\./)||[])[0];if(!o)throw 'obraz konvice v kodu neni';
const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27}),W=new Function(g('runar-translations.js')+';return UI_TEXT')().en;
const q=g('runar-config.js'),j=q.indexOf('const TIERS = {'),T=new Function(q.slice(j,q.indexOf('\n};',j)+3)+';return TIERS')().standard.label;if(!T)throw 'jmeno uctu nenalezeno';
console.log(JSON.stringify({ct:[o,V.v2[0],V.v3,V.v4],my:V.mysl,tier:T,krok:W.journey_walk_on.replace('{tier}',T.toUpperCase())+' →'}));
"""
Z_APPKY = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
KONVICE = Z_APPKY['ct']
MYSL = [n['B']['my'], None, Z_APPKY['my']]
POZV = {q: Z_APPKY[q] for q in ('tier', 'krok')}
VETY = ['Once seen, a thing can be spoken of, or lived with in silence.', 'One more change can make a thing, or spoil it.',
        'A thing lasts while it is tended, and tending it takes from the rest.']

# Zrcadlo, hladina ze čtvrtého kola (2026-12-29 11:21): kameny padají do tvaru výkladu. Bere se z historie, ne opisem (owner 2026-12-30 „najdi tu predchozi verzy“).
_h = subprocess.run(['git', 'show', '27a29c6:docs/nahledy/2026-12-28-prostredi-v4/stranky.py'], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout
HLADINA = _h[_h.index("var TVARY=["):_h.index('function rubS(')] + _h[_h.index('function zrcadlo(s)'):_h.index('/* Lucerna: kruh s lucernou')]
HLADINA = HLADINA.replace('>The Mirror<', '>The Reflection<')   # jméno pod čárou (owner 2026-12-31, W-50)
for _a, _b in (('var TVARY=', 'var TVARY27='), ('function zrcadlo(s){var t=TVARY[', 'function hladina(s){var t=TVARY27['),
               # druhá podoba: od začátku v řadě nahoře, padá pomaleji a cestou se rozejde do tvaru
               (';posl=Math.max' if ';posl=Math.max' in _h else 'posl=Math.max(posl,dop);', 'if(s.rada){z=8+(88-h)/2;od=.3+(g*(t.krok||0)*1.6+j*45)/1000;dop=od+.7}var rx=s.rada?180+(i-(t.r.length-1)/2)*Math.min(98,330/t.r.length)-x:0;posl=Math.max(posl,dop);'),
               ("px;--t:'+od.toFixed(3)+'s;'", "px;--rx:'+rx.toFixed(1)+'px;--t:'+od.toFixed(3)+'s;'")):
    assert HLADINA.count(_a) == 1, (_a, HLADINA.count(_a))
    HLADINA = HLADINA.replace(_a, _b)

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Výběr sféry a Lucerna 2</title><style>
__ZAKLAD____STYL__
__STYLV__
.uvod{margin:2px 8px 6px;text-align:center;font:15px/1.5 Literata,serif;color:#a9bdd1}.cena{margin:10px 8px 0;text-align:center;font:14px/1.5 Literata,serif;color:#8ba5c0}
/* tlačítka z appky: .btn-random (obrys) a .btn-full (plná zlatá, zamčená .3) */
.ap .bR,.sir .bR{display:block;width:100%;padding:10px;min-height:40px;background:rgba(255,191,0,.05);border:1px solid rgba(255,191,0,.7);color:#FFBF00;font:12.5px Cinzel,serif;letter-spacing:1.5px;cursor:pointer}.ap .bR:disabled{opacity:.5}
.ap .bF,.sir .bF{display:block;width:100%;padding:16px;margin-top:10px;background:#FFBF00;border:0;color:#000;font:700 14px Cinzel,serif;letter-spacing:2px;text-transform:uppercase;cursor:pointer;transition:opacity .25s}.ap .bF:disabled,.sir .bF:disabled{opacity:.3;cursor:not-allowed}
.byl{display:block;margin-top:3px;font:13.5px/1.4 Literata,serif;color:#8ba5c0}.ap button.byl{min-height:40px;margin:0 0 -8px;color:#D6A85C;width:100%}.byl .sip{transform:rotate(-90deg);margin-left:5px;width:9px;height:9px}
/* A: jen slova */
.sA{margin-top:0}.ra{transition:opacity .25s}.sA .ra{padding:6px 4px;text-align:center}.ap .sA .vol{display:block;width:100%}.sA b{display:block;font:500 18px/1.3 Cinzel,serif;letter-spacing:1.4px;color:#FFBF00;transition:text-shadow .25s}.sA i{display:block;margin:5px auto 0;max-width:290px;font:16.5px/1.45 Literata,serif;color:#E6E2D8;text-wrap:balance}
.vybrano .ra:not(.on){opacity:.4}.ra.on b,.ra.bezi b{text-shadow:0 0 16px rgba(255,191,0,.85)}.pata{margin-top:4px}
/* B: kapitoly */
.sB{height:297px;display:flex;flex-direction:column;justify-content:center}.ap .sB .vol{display:grid;grid-template-columns:34px 1fr;width:100%;text-align:left;min-height:48px;align-items:center}.sB u{text-decoration:none;font:13px Cinzel,serif;letter-spacing:1px;color:#8ba5c0}.sB b{font:500 17px/1.3 Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;transition:text-shadow .25s}
.slot{display:grid;height:101px;margin-top:10px;padding-left:34px}.slot .sl{grid-area:1/1;visibility:hidden;opacity:0;transition:opacity .25s}.slot .sl.on{visibility:visible;opacity:1}.slot i{display:block;font:17px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance}
.slot .byl{text-align:left}.ap .slot button.byl{text-align:left;padding:0}
/* staré čtení z deníku */
.dat{margin-top:12px}
/* počítač */
.sir{position:relative;width:980px;max-width:100%;padding:0 0 34px;outline:1px solid #2a3650;background:radial-gradient(ellipse 90% 60% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;overflow:hidden}.sir button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}
.sir .stre{text-align:center;padding:26px 20px 6px}.sir .tri{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 26px 0}.sir .ra{padding:16px 14px;text-align:center;transition:opacity .35s}.sir .ra b{display:block;font:500 18px/1.3 Cinzel,serif;letter-spacing:1.3px;color:#FFBF00}.sir .ra i{display:block;margin:8px auto 0;max-width:250px;font:16.5px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance}.sir button.byl{display:block;width:100%;min-height:44px;color:#D6A85C;font:13.5px Literata,serif}.sir .ra button:first-child{width:100%}.sir .pata{width:420px;max-width:calc(100% - 32px);margin:22px auto 0}
@media(max-width:760px){.sir .tri{grid-template-columns:1fr}}
/* Lucerna 2 */
.ap .li span,.ap .nv span{transition:opacity 1.2s}.ap.tis .li span,.ap.tis .nv span{opacity:.16}.ap .te{transition:opacity 1.1s}.ap.tis .te{opacity:0;pointer-events:none}
.l2{position:absolute;left:0;right:0;top:74px;bottom:0;overflow:hidden;z-index:4;cursor:pointer}.l2 .tma{position:absolute;inset:0;background:#05070b;animation:nab 1.4s both}
.l2 .vt_{position:absolute;left:26px;right:26px;top:var(--vt,190px);text-align:center;font:21px/1.5 Literata,serif;color:#F6F1E4;text-wrap:balance}.l2 .vt_ span{animation:nab 1.6s var(--od) both}.l2 .vt_ .d2{display:block;margin-top:18px}
.pozn{text-align:left}.pozn label{display:block;font:11.5px Cinzel,serif;letter-spacing:2px;color:#FFBF00;margin:16px 0 4px}.pozn textarea{display:block;width:100%;resize:none;background:none;border:0;border-bottom:1px solid #3a5a85;color:#F2F5F7;font:16px/1.5 Literata,serif;padding:8px 0;outline:0;border-radius:0;overflow:hidden}.pozn textarea:focus{border-color:#FFBF00}.pozn textarea::placeholder{color:#8ba5c0;opacity:1}
.ap .bV{display:block;width:100%;padding:12px;margin-top:10px;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px}.l2 .pozn .bV{visibility:hidden}.l2 .pozn.pise .bV{visibility:visible}
.l2 .pozn{position:absolute;left:26px;right:26px;bottom:22px;animation:nab 1.6s var(--od) both}
.l2.hned *{animation-delay:0s!important;animation-duration:.4s!important}
/* odstup: lucerna se napřed pohne (zhoupne se, jako když ji někdo zvedne), teprve pak se vzdaluje; světlo má jen svoje a zmenšuje se s ní */
.l2 .lam{position:absolute;left:var(--lx);top:var(--ly);width:74px;height:74px;margin:-37px 0 0 -37px;animation:pryc 2.6s 2s cubic-bezier(.45,0,.2,1) both}
@keyframes pryc{0%{transform:none}100%{transform:translate(0,var(--dy)) scale(.5)}}
.l2.dal .lam{animation:dal 4.6s 2s cubic-bezier(.4,0,.5,1) both}@keyframes dal{0%{transform:none;opacity:1}70%{opacity:1}100%{transform:translate(0,var(--dy)) scale(.03);opacity:0}}
.l2.pru .lam{animation:pru 1.25s .55s cubic-bezier(.45,0,.3,1) both}@keyframes pru{0%{transform:none;opacity:1}62%{opacity:1}100%{transform:translate(0,var(--dy)) scale(.42,.2);opacity:0}}
/* Zlatý proužek má jednu definici (owner 2026-12-30: „at se nam to nerozchazi“): 1 px, délka 264 px = 80 % šířky textu na telefonu, jas uprostřed .75, záře .3.
   Deník má tentýž proužek s měsícem uprostřed, jen bez záře: ta patří okamžiku, kdy se světlo rozlije. */
.l2 .pruh,.hl27 .vo .h,.vzor_ .pruh{height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
.l2 .pruh::before,.hl27 .vo .h::before,.vzor_ .pruh.zar::before{content:'';position:absolute;left:0;right:0;top:-34px;height:69px;background:radial-gradient(closest-side,rgba(255,191,0,.5),rgba(255,191,0,.12) 55%,transparent);opacity:.3}
.l2 .pruh{position:absolute;left:50%;top:56px;width:264px;margin-left:-132px;animation:rozl .95s 1.45s cubic-bezier(.15,.6,.2,1) both}@keyframes rozl{0%{transform:scaleX(.1);opacity:0}22%{opacity:1}100%{transform:none}}
.l2 .pruh::before{animation:dosvit 2.2s 1.5s ease-out both}@keyframes dosvit{0%{opacity:1}100%{opacity:.3}}
.l2.pru .hou{animation-duration:2.1s}
.l2 .hou{transform-origin:50% 4%;animation:houp 3.4s .15s both}
@keyframes houp{0%{transform:none;animation-timing-function:ease-out}7%{transform:translateY(5px);animation-timing-function:ease-in-out}16%{transform:translateY(-3px) rotate(-7deg);animation-timing-function:ease-in-out}28%{transform:translateY(-2px) rotate(6deg);animation-timing-function:ease-in-out}42%{transform:rotate(-4.4deg);animation-timing-function:ease-in-out}57%{transform:rotate(3deg);animation-timing-function:ease-in-out}73%{transform:rotate(-1.7deg);animation-timing-function:ease-in-out}88%{transform:rotate(.7deg);animation-timing-function:ease-in-out}100%{transform:none}}
.l2 .hou::before{content:'';position:absolute;left:50%;top:56%;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,191,0,.3),rgba(255,191,0,.1) 50%,transparent)}.l2 .lu_{position:relative;padding:0}
.sviti .l3t{margin-top:0}
/* Hladina: linka skončí jako proužek Lucerny 2, na stejném místě; --F = kde v .vo */
.hl27{--L:104px;--F:56px}.hl27 .vo{animation-name:vos27}.hl27 .vi{animation-name:vis27}@keyframes vos27{0%{height:var(--H)}100%{height:calc(var(--F) + 40px)}}@keyframes vis27{0%{transform:none}100%{transform:translateY(calc(var(--F) - var(--L)))}}
.hl27 .p svg,.hl27 .q svg{animation-duration:.5s;animation-timing-function:cubic-bezier(.55,0,.9,.5)}
.hl27.zrad .p svg,.hl27.zrad .q svg{animation-duration:.85s;animation-timing-function:cubic-bezier(.5,0,.88,.62)}.hl27.zrad .p,.hl27.zrad .q{animation:doTvaru .8s var(--t) cubic-bezier(.4,0,.5,1) both}@keyframes doTvaru{0%{transform:translateX(var(--rx))}100%{transform:none}}
.hl27 .vo .h{animation:zuz .62s var(--T) cubic-bezier(.3,0,.15,1) both}@keyframes zuz{0%{transform:none}100%{transform:scaleX(.7333)}}
.hl27 .vo .h::before{animation:nab .8s var(--T) both}
/* Zrcadlo: runa prosvitne zezadu, tedy převráceně, a zhasne dřív, než přijde text */
.rb_ .b>svg.gl{position:absolute;left:0;top:0;animation:prosvit 1.5s 1s ease-in-out both}@keyframes prosvit{0%{opacity:0}40%,55%{opacity:.55}100%{opacity:0}}
.rb_ .gl~.i .zj{animation:nab .7s 2s both}
@media(prefers-reduced-motion:reduce){.rb_ .b>svg.gl{display:none}}
/* konec čtení a rub kamene s pozvánkou pro Rune Seeker */
.kon .pozn:not(.pise) .bV,.dole .pozn:not(.pise) .bV{display:none}.kon .pozn,.dole .pozn{margin-top:26px}.ap .tnb{border:1px solid rgba(255,191,0,.7);color:#FFBF00;font:12px Cinzel,serif;letter-spacing:1px;padding:0 8px;min-height:44px;white-space:nowrap}
.zamc{text-align:center;animation:nab .8s var(--od,1.35s) both}.zamc p{font:17px/1.6 Literata,serif;color:#E6E2D8;margin-bottom:20px;text-wrap:balance}
/* deník: řádky, záložky a pilulky z appky */
.jb{display:flex;gap:18px;align-items:center;padding-top:4px}.ap .jt{padding:12px 0 6px;font:11px Cinzel,serif;letter-spacing:1px;color:#8ba5c0;border-bottom:1px solid transparent}.ap .jt.on{color:#FFBF00;border-color:#FFBF00}.ap .jv{margin-left:auto;min-height:44px;font:11px Cinzel,serif;letter-spacing:1px;color:#8ba5c0}.ap .jv.on{color:#FFBF00}.jv .sip{width:10px;height:10px}.jv[aria-expanded=true] .sip{transform:rotate(180deg)}
.jp{display:flex;flex-wrap:wrap;gap:6px 8px;padding:6px 0 8px}.ap .pi{padding:5px 10px;min-height:34px;border:1px solid #2E4A70;color:#8ba5c0;font:14px Literata,serif}.ap .pi.on{border-color:#FFBF00;color:#FFBF00;background:rgba(255,191,0,.08)}
/* dnešní měsíc v deníku appky (.j-month), jen pro srovnání */
.jm.dnes_{width:328px}.jm.dnes_::before{background:linear-gradient(to right,transparent,rgba(255,191,0,.55))}.jm.dnes_::after{background:linear-gradient(to left,transparent,rgba(255,191,0,.55))}
.vzor_{width:360px;max-width:100%;background:#0a0c12;outline:1px solid #2a3650;padding:6px 16px 18px;margin-bottom:22px}.vzor_ p{font:13.5px system-ui;color:#9db0c3;margin:16px 0 6px}.vzor_ .mis{position:relative;height:72px}.vzor_ .pruh{display:block;position:absolute;top:36px;left:50%;width:264px;margin-left:-132px}
.ap .jr{display:grid;grid-template-columns:48px minmax(0,1fr);column-gap:16px;align-items:center;width:100%;padding:14px 0;border-bottom:1px solid rgba(46,74,112,.38);text-align:left}.jr:last-child{border:0}.jr u{display:flex;justify-content:space-between;text-decoration:none;font:14px Cinzel,serif;letter-spacing:1px;color:#FFBF00}.jr u em{font:11.5px Cinzel,serif;color:#8ba5c0}.jr i{display:block;margin-top:4px;font:italic 16px/1.45 Literata,serif;color:#E6E2D8}.jr i.mo{font-style:normal}
@media(prefers-reduced-motion:reduce){.l2 .lam{animation:none!important;transform:translate(0,var(--dy)) scale(.5)}.l2.dal .lam,.l2.pru .lam{display:none}.l2 .pruh{animation:none}.l2 .hou{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Výběr sféry, Zrcadlo, Lucerna 2 a deník</h1>
<p class="uv">Telefony jsou živé. Tlačítka, ztlumení ostatních, cena, poznámka i řádky deníku jsou převzaté z dnešní appky.</p>
<h2>1. Výběr sféry po tahu</h2>
<p class="uv">Ťukni na sféru: zůstane rozsvícená, ostatní se ztlumí a zlaté tlačítko se odemkne. LET THE RUNES DECIDE rozběhne světlo po sférách stejně jako dnes po kamenech.</p>
<div class="ov" id="o1"></div>
<div class="telefony" id="p1"></div>
<h2>2. Totéž na počítači</h2>
<div id="p2"></div>
<h2>3. Lucerna 2: ticho a proužek světla</h2>
<p class="uv">Ťukni na HOLD THE LANTERN HIGHER. Lucerna se zhoupne, rozlije se do světla a všechno ostatní zhasne. Ťuknutí do obrazovky ukáže celý text hned.</p>
<div class="ov"><button id="znovu">Přehrát znovu</button></div>
<div class="telefony" id="p3"></div>
<h2>4. Deník se Zrcadlem a Lucernou (vybráno)</h2>
<p class="uv">Vlevo seznam: ALL RUNES ⌄ rozbalí výběr jako dnes, nové jsou v něm jen The Reflection a The Lantern. Vpravo otevřené čtení se vším, co k němu patří. Šedé pruhy jsou texty, které ještě nejsou napsané.</p>
<div class="telefony" id="p4"></div>
<h2>5. Zrcadlo: hladina, rub kamene v záloze</h2>
<p class="uv">Přepínač přehraje obě podoby hned. Zlatý proužek hladiny je stejný a na stejném místě jako v Lucerně 2. U výkladů jsou místo textu pruhy, protože Zrcadla výkladů ještě nejsou napsaná.</p>
<div class="ov" id="o5"></div>
<div class="telefony" id="p5"></div>
<h2>6. Zlatý proužek: všude stejný</h2>
<p class="uv">Zrcadlo a Lucerna 2 berou proužek z jednoho místa, takže se nemůžou rozejít. Měsíc v deníku má dnes proužek delší a slabší.</p>
<div class="vzor_"><p>Zrcadlo a Lucerna 2</p><div class="mis"><i class="pruh zar"></i></div><p>Měsíc v deníku dnes</p><div class="jm dnes_">DECEMBER</div><p>Měsíc v deníku sjednocený: stejná délka, tloušťka i jas, bez záře</p><div class="jm">DECEMBER</div></div>
<h2>7. Proužek jako dělítko</h2>
<p class="uv">V deníku a ve výkladu má uprostřed slovo, v Kolekci je bez něj.</p>
<div class="telefony" id="p7"></div>
<h2>8. Hlas: světlo na zlatém proužku</h2>
<p class="uv">Ťukni na notu, světlo jde po čáře 24 sekund (bez zvuku). Druhé ťuknutí ho zastaví. Když text odroluješ, čára zůstane nahoře, takže hlas jde zastavit odkudkoli.</p>
<div class="telefony" id="p8"></div>
<script>__STROJ__
__VEJDI____KUS__
var VETY=__VETY__,CT=[__BOTA__,null,__KONVICE__],MYSL=__MYSL__,POZV=__POZV__,RIM=['I','II','III'],U={ucet:2},stareV=obraz;
var CTENO=[null,'12 November',null];
function sip(){return SIP}
function byl(i){if(!CTENO[i])return '';return U.ucet===2?'<button class="byl" data-x="stare">last read '+CTENO[i]+sip()+'</button>':'<span class="byl">read before</span>'}
function rady(f){return f(0)+f(1)+f(2)}
var CENA='<p class="cena">This reading costs 1 rune reading.</p>',RUN='<button class="bR" data-x="runy">LET THE RUNES DECIDE</button>',CTI='<button class="bF" data-x="cti" disabled>OPEN THE READING</button>',PATA='<div class="pata">'+RUN+CTI+CENA+'</div>';
function sfery(s){var h=lista('RUNE READING',1,1)+'<div class="te" style="padding-bottom:14px">'+hlava(s,56)+nap(1);
 if(s.t==='A')h+='<div class="sA">'+rady(function(i){return '<div class="ra" data-i="'+i+'"><button class="vol" data-x="vyber" aria-pressed="false"><b>'+CESTY[i]+'</b><i>'+VETY[i]+'</i></button>'+byl(i)+'</div>'})+'</div>'+PATA;
 if(s.t==='B')h+='<div class="sB"><div class="radyB">'+rady(function(i){return '<div class="ra" data-i="'+i+'"><button class="vol" data-x="vyber" aria-pressed="false"><u>'+RIM[i]+'</u><b>'+CESTY[i]+'</b></button></div>'})+'</div><div class="slot" aria-live="polite">'+rady(function(i){return '<div class="sl" data-i="'+i+'"><i>'+VETY[i]+'</i>'+byl(i)+'</div>'})+'</div></div>'+PATA;
 return h+'</div>'}
function pozn(od,uloz){return '<div class="pozn"'+(od?' style="--od:'+od+'s"':'')+'><label>WHAT STAYED WITH YOU</label><textarea rows="1" placeholder="One line is enough." aria-label="What stayed with you"></textarea><button class="bV" data-x="uloz">SAVE</button></div>'}
var ZAZ=[{r:'Kenaz',d:'30 Dec',c:2,m:'',z:MIRROR[0],l:L2.split('. ')[1]},{r:'Isa',d:'29 Dec',m:'I did not call back. It was all right.'},{r:'Gebo',d:'27 Dec',l:null},{r:'Kenaz',d:'12 Nov',c:1,z:'While a thing is in motion, direction and shape are easy to change; once it sets, every change costs far more.',l:'What comes into view when you look just one step ahead?'}];
function denikS(s){var f=s.filtr||'',o='',me='';ZAZ.forEach(function(q){var t=f==='z'?q.z:f==='l'?q.l:(q.m||(q.r==='Kenaz'?q.z:null)),me2=q.d.split(' ')[1]==='Dec'?'DECEMBER':'NOVEMBER';if(me2!==me){o+='<div class="jm">'+me2+'</div>';me=me2}
  o+='<button class="jr" data-x="zaznam">'+k(q.r,42)+'<span><u>'+q.r+'<em>'+q.d+'</em></u>'+(t?'<i'+(!f&&q.m?' class="mo"':'')+'>'+(!f&&q.m?'“'+t+'”':t)+'</i>':pruhy(2))+'</span></button>'});
 var J=['','The Reflection','The Lantern'][f==='z'?1:f==='l'?2:0];
 return lista('JOURNAL')+'<div class="te"><div class="jb"><button class="jt on">ALL</button><button class="jt">READINGS</button><button class="jt">RUNE OF THE DAY</button></div><div class="jb" style="padding:0"><button class="jv'+(f?' on':'')+'" style="margin:0" data-x="vyb" aria-expanded="'+!!s.vyb+'">'+(J?J.toUpperCase():'ALL RUNES')+SIP+'</button>'+(f?'<button class="jv on" style="margin:0" data-x="filtr" data-f="" aria-label="All runes">✕</button>':'')+'</div>'
  +(s.vyb?'<div class="jp">'+[['z','The Reflection'],['l','The Lantern']].map(function(q){return '<button class="pi'+(f===q[0]?' on':'')+'" data-x="filtr" data-f="'+q[0]+'">'+q[1]+'</button>'}).join('')+['Spreads','Relationships','Work & creating'].map(function(q){return '<button class="pi">'+q+'</button>'}).join('')+'</div>':'')+o+'</div>'}
function denikZ(s){return lista('JOURNAL',1,1)+'<div class="te"><p class="dat">30 December 2026</p>'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">Keeping the Flame</p><p class="tx">'+CT[2].join(' ')+'</p><span class="fl_">THE REFLECTION</span><p class="tx">'+MIRROR.join(' ')+'</p><span class="fl_">THE LANTERN</span><p class="tx">'+L1+'</p><p class="tx">'+L2+'</p>'+pozn(0)+'</div>'}
var ZT=/<p class="tx zt"[\s\S]*?<\/p>|<div class="zt">[\s\S]*?<\/div>/;
function pozvanka(tvar,zr){var o=zr>1?zrcadlo({zr:2,tvar:tvar||0}):'<div class="hl27 zrad">'+hladina({zr:1,tvar:tvar||0,rada:1})+'</div>';if(!ZT.test(o))throw 'text Zrcadla nenalezen';
 return o.replace(ZT,function(q){return '<div class="zamc" style="'+(q.match(/--od:[^";]*/)||[''])[0]+'"><p>'+(zr>1?'This side of the stone opens':'It comes')+' with '+POZV.tier+'.</p><button class="tnb">'+POZV.krok+'</button></div>'})}
/* 1 hladina (vybraná), 2 rub kamene, 3 původní rub (zálohy) */
function zrcadloS(s){var tv=s.vyklad||s.jenZr?s.tvar||0:0,o;
 if(s.zr===1)o='<div class="hl27 zrad">'+hladina({zr:1,tvar:tv,rada:1})+'</div>';else{o=zrcadlo({zr:s.zr,tvar:tv});if(s.zr===2)o=prosvit(o,tv)}
 if(!tv&&!maText(s))o=o.replace(ZT,function(q){return '<div class="zt"><span style="--i:0;'+(q.match(/--od:[^"]*/)||[''])[0]+';display:block">'+pruhy(4)+'</span></div>'});return o}
function prosvit(o,tv){var nj=TVARY[tv].r[TVARY[tv].nej];return o.replace('<div class="i">',k(nj,352).replace('<svg ','<svg data-gl viewBox="'+VB[nj].join(' ')+'" ').replace(/<use[^>]*>(<\/use>)?/,znak(nj))+'<div class="i">').replace(/--od:1\.75s/g,'--od:2.3s')}
obraz=function(s){
 if(!s.misto)return stary(s);
 if(s.misto==='sfery')return sfery(s);
 if(s.misto==='seznam')return denikS(s);if(s.misto==='zaznam')return denikZ(s);
 if(s.misto==='pred')return lista('RUNE READING',1,1)+'<div class="te">'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">Keeping the Flame</p><div class="ct">'+svicka()+'<p class="tx">'+CT[2].join(' ')+'</p></div><button class="bt" data-x="otoc">'+DO_ZR+'</button></div>';
 if(s.misto==='zr')return lista('RUNE READING',1,1)+'<div class="te">'+zrcadloS({zr:s.gl?2:1,tvar:s.tvar,vyklad:!!s.tvar})+'</div>';
 if(s.misto==='ct'){var c=CT[s.i];return lista('RUNE READING',1,1)+'<div class="te">'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">'+CESTY[s.i]+'</p><div class="ct">'+svicka()+(c?'<p class="tx">'+c.join(' ')+'</p>':pruhy(7))+'</div></div>'}
 if(s.misto==='stare')return lista('JOURNAL',1,1)+'<div class="te"><p class="dat">12 November 2026</p>'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">Taking Shape</p>'+pruhy(6)+pozn(0)+'</div>';
 if(s.misto==='lu')return lista('RUNE READING',1,1)+'<div class="te"><div data-lu class="sviti">'+kamSviti(s,9)+'</div><div class="l3t" data-kt>'+L1+'</div><div class="dole"><button class="bt" data-x="vys">HOLD THE LANTERN HIGHER</button></div></div>';
 if(s.misto==='kolekce'){var r=R.filter(function(q){return q.n===s.runa})[0],i=R.indexOf(r),so=function(o,x){return '<span style="position:absolute;top:84px;left:calc(50% + '+x+'px);transform:translate(-50%,-50%);opacity:'+(o?.55:1)+'">'+k(R[(i+o+25)%25].n,o?52:100)+'</span>'};
  return lista('RUNES COLLECTION',1,1)+'<div class="te"><div style="position:relative;height:172px">'+so(-1,-118)+so(1,118)+so(0,0)+'</div><p class="na">'+r.n+'</p><p class="kw">'+r.k+'</p><p class="tx">'+r.s+'</p><i class="cara"></i>'+r.t.map(function(q,j){return '<p class="'+(j===r.t.length-1?'ot':'tx')+'">'+q+'</p>'}).join('')+'</div>'}
 return stareV(s)};
function rozsvit(z){var m=z.querySelector('.ko_');if(!m)return;m.classList.add('vy');m.querySelector('.st4').classList.add('on');var p=m.querySelector('.sp');p.style.transform='scale(1.5)';p.style.opacity=1}
var V1=L2.split('. ')[0]+'.',V2=L2.split('. ')[1];
/* jen znak runy, bez kresby kamene (první zlatá cesta symbolu) */
__HLADINA__
function znak(n){return [].filter.call(document.getElementById('r-'+n).children,function(c){return c.outerHTML.indexOf('#1e2535')<0}).slice(0,n==='Jera'?2:1).map(function(c){return c.outerHTML}).join('')}
function druha(z,v,pr){var g=z.querySelector('.st4 .lu_ svg')||z.querySelector('.lu_ svg'),a=g.getBoundingClientRect(),b=z.getBoundingClientRect(),x=a.left-b.left+a.width/2,y=a.top-b.top-74+a.height/2,c=[[4.4,8.2,12.4,190],[6,9.8,14,200],[2.3,5.6,9.4,150]][v];g.style.visibility='hidden';
 return '<div class="l2'+['',' dal',' pru'][v]+'" style="--vt:'+c[3]+'px"><div class="tma"'+(v===2?' style="animation-duration:.9s"':'')+'></div>'+(v===2?'<i class="pruh"></i>':'')+'<div class="lam sviti" style="--lx:'+x.toFixed(1)+'px;--ly:'+y.toFixed(1)+'px;--dy:'+(56-y).toFixed(1)+'px"><div class="hou">'+kresbaL(74)+'</div></div><p class="vt_"><span style="--od:'+c[0]+'s'+(pr?';display:block':'')+'">'+(pr?pruhy(2):V1)+'</span><span class="d2" style="--od:'+c[1]+'s">'+(pr?pruhy(1):V2)+'</span></p>'+pozn(c[2])+'</div>'}
function telS(kam,nazev,popis,zac){var a=telV(kam,nazev,popis,Object.assign({v:1,i:0},zac)),z=a.z,s=a.s,kr=a.kresli;s.nt={};
 /* s.cesta: kroky (s.krok) řídí základ, tady jen to, co přibylo; a.jdi = jiný přechod do čtení (runa dne) */
 a.kresli=function(d){z.classList.remove('tis');kr(d);dokresli()};
 function klic(){return s.krok==='veta'?'den':'cteni'}
 function dokresli(){if(s.oz==null&&z.querySelector('.kn')&&!z.querySelector('.lesk')&&!z.querySelector('.l2'))a.dopln();po();if(!s.cesta)return;if(/^(tah|oblast|rano)$/.test(s.krok))delete s.nt.cteni;
  var t=z.querySelector('.pozn textarea');if(t&&!t.value&&s.nt[klic()]){t.value=s.nt[klic()];t.style.height=t.scrollHeight+'px';t.parentNode.classList.add('pise');t.nextSibling.textContent='SAVED ✓'}}
 if(s.cesta)z.addEventListener('click',dokresli);a.dokresli=dokresli;
 function na(misto,i){s.misto=misto;if(i!=null)s.i=i;s.oz=null;z.classList.remove('tis');a.znovu();po()}
 function po(){if(s.misto==='lu')rozsvit(z);if(s.misto==='zr'&&!KLID)z.querySelector('.te').getAnimations({subtree:true}).forEach(function(q){q.currentTime=0;q.play()});var g=z.querySelector('[data-gl]');if(g)g.classList.add('gl')}
 function otevri(i){na('ct',i);z.querySelector('.te').animate([{opacity:0},{opacity:1}],{duration:KLID?1:450})}
 /* rodič + capture: běží dřív než posluchače telefonu, který ‹ BACK jinak zastaví */
 z.parentNode.addEventListener('click',function(e){var b=e.target.closest('[data-x]'),zp=e.target.closest('[data-j=zpet]'),l2=z.querySelector('.l2');
  if(zp){if(s.oz!=null)return;if(s.cesta){if(l2){e.stopPropagation();l2.remove();z.classList.remove('tis');z.querySelector('.lu_ svg').style.visibility=''}else if(s.misto){e.stopPropagation();s.misto=null;a.kresli('bez')}return}e.stopPropagation();if(l2){na('lu');return}if(s.misto==='ct'||s.misto==='stare')na('sfery');else if(s.misto==='zr')na('pred');else if(s.misto==='zaznam'&&s.sez)na('seznam');return}
  if(b&&b.dataset.x==='uloz'){e.stopPropagation();b.textContent='SAVED ✓';return}
  if(l2){if(!e.target.closest('.pozn'))l2.classList.add('hned');e.stopPropagation();return}
  if(!b)return;e.stopPropagation();var ra=b.closest('.ra'),di=b.closest('[data-i]'),i=di?+di.dataset.i:s.i;
  switch(b.dataset.x){case 'vol':otevri(i);break;case 'stare':na('stare',i);break;
   case 'vyber':vyberS(z,ra);break;case 'cti':if(s.cesta){s.sf=+z.querySelector('.ra.on').dataset.i;if(a.jdi)a.jdi();else{s.krok='cteni';a.kresli(false)}break}otevri(+z.querySelector('.ra.on').dataset.i);break;case 'runy':losuj(z,function(r){vyberS(z,r,1)});break;
   case 'otoc':na('zr');break;case 'vyb':s.vyb=!s.vyb;na('seznam');break;case 'filtr':s.filtr=s.filtr===b.dataset.f?'':b.dataset.f;s.vyb=false;na('seznam');break;case 'zaznam':s.sez=1;na('zaznam');break;
   case 'vys':var o=druha(z,s.dal,s.cesta&&!maText(s));z.classList.add('tis');z.insertAdjacentHTML('beforeend',o);dokresli();break}},true);
 z.addEventListener('input',function(e){var t=e.target;t.style.height='auto';t.style.height=t.scrollHeight+'px';t.parentNode.classList.toggle('pise',!!t.value);t.nextSibling.textContent='SAVE';s.nt[klic()]=t.value});
 a.na=na;if(s.cesta)dokresli();else po();return a}
/* jako tah v appce: vybraná svítí, ostatní .4, zlaté tlačítko se odemkne; druhé ťuknutí výběr zruší */
function vyberS(z,ra,jen){var v=ra.parentNode,on=jen||!ra.classList.contains('on');[].forEach.call(v.children,function(q){var je=on&&q===ra;q.classList.toggle('on',je);q.querySelector('button').setAttribute('aria-pressed',je)});v.classList.toggle('vybrano',on);[].forEach.call(z.querySelectorAll('.sl'),function(q,i){q.classList.toggle('on',on&&i===+ra.dataset.i)});z.querySelector('[data-x=cti]').disabled=!on}
/* světlo běží po sférách a zpomalí, stejný rytmus jako drawRandomRune v runar-app.js, jen kratší: jsou tři, ne dvacet pět */
function losuj(z,hotovo){var ra=[].slice.call(z.querySelectorAll('.ra')),b=z.querySelector('[data-x=runy]'),c=z.querySelector('[data-x=cti]'),cas=[90,90,90,110,140,180,240,320,430,560],i=0,p=-1,cil=Math.floor(Math.random()*3);b.disabled=true;if(c)c.disabled=true;ra.forEach(function(r){r.classList.remove('on')});ra[0].parentNode.classList.remove('vybrano');[].forEach.call(z.querySelectorAll('.sl.on'),function(q){q.classList.remove('on')});if(KLID)i=cas.length;
 var zac=((cil-cas.length+1)%3+3)%3;(function t(){if(!ra[0].isConnected)return;if(p>=0)ra[p].classList.remove('bezi');if(i<cas.length){p=(zac+i)%3;ra[p].classList.add('bezi');setTimeout(t,cas[i++])}else{b.disabled=false;hotovo(ra[cil])}})()}
var SF=[['A. Jen slova (vybráno)','Vybraná sféra svítí, ostatní se ztlumí, zlaté tlačítko otevře čtení.','A'],['B. Kapitoly (v záloze)','Nejdřív jen názvy. Věta vybrané sféry se objeví na svém místě pod nimi, nic se neposune.','B']].map(function(q){return telS('p1',q[0],q[1],{misto:'sfery',t:q[2]})});
var LU=[telS('p3','Lucerna 2 (vybráno)','Zhoupne se už cestou nahoru, zmizí a její světlo se rozlije do zlatého proužku, stejného jako u měsíců v deníku.',{misto:'lu',ucet:2,dal:2})];
var DE=[telS('p4','Seznam','Zkus v ALL RUNES ⌄ vybrat The Lantern: u každého čtení se ukáže jen jeho otázka.',{misto:'zaznam',sez:1}),telS('p4','Otevřené čtení','Čtení, Zrcadlo, Lucerna a poznámka pod sebou.',{misto:'zaznam'})];
var ZC=[telS('p5','Hladina (vybráno)','Kameny jsou od začátku vidět v řadě a do vody dopadnou ve tvaru výkladu.',{misto:'pred',rada:1}),telS('p5','Rub kamene (záloha)','Kámen se otočí, na okamžik zezadu prosvitne runa a zhasne před textem.',{misto:'pred',gl:1})];
var PJ=[telS('p7','Otevřené čtení v deníku','Zrcadlo a Lucerna mají v deníku stejné znamení, pod kterým je člověk viděl.',{misto:'zaznam'}),telS('p7','Výklad','Jméno runy stojí v proužku nad svou částí.',{krok:'cteni',cesta:1,vyklad:true,tvar:1}),telS('p7','Kolekce','Proužek místo krátké čárky, text na střed. Celý text runy Kenaz z dnešní appky.',{misto:'kolekce',runa:'Kenaz'})];
var SV=[telS('p8','Jedna runa','Text má celou šířku a stojí přesně pod runou.',{misto:'pred'}),telS('p8','Výklad','Odroluj text, čára zůstane na očích.',{krok:'cteni',cesta:1,vyklad:true,tvar:3})];
DE[0].na('seznam');
(function(){var el=document.getElementById('o5'),v=0;function kr(){el.innerHTML=['Jedna runa','Norns','The Cross','Horseshoe','Yggdrasil'].map(function(n,i){return '<button data-v="'+i+'" class="'+(v===i?'on':'')+'">'+n+'</button>'}).join('')+'<button data-v="z">Přehrát znovu</button>'}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.v!=='z')v=+b.dataset.v;kr();ZC.forEach(function(a){a.s.tvar=v;a.na('zr')})};kr()})();
function pocitac(){var p=document.getElementById('p2');p.innerHTML='<div class="sir">'+lista('RUNE READING',1,1)+'<div class="stre">'+k('Kenaz',84)+'<p class="na" style="margin-top:10px">Kenaz</p></div><div class="tri">'+[0,1,2].map(function(i){return '<div class="ra" data-i="'+i+'"><button data-x="vyber" aria-pressed="false"><b>'+CESTY[i]+'</b><i>'+VETY[i]+'</i></button>'+byl(i)+'</div>'}).join('')+'</div>'+PATA+'</div>';
 p.onclick=function(e){var b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='vyber')vyberS(p,b.closest('.ra'));if(b.dataset.x==='runy')losuj(p,function(r){vyberS(p,r,1)})}}
pocitac();
(function(){var el=document.getElementById('o1'),J=[['Rune Seeker a Rune Walker',1],['Rune Wanderer (přesné datum)',2]];
 function kr(){el.innerHTML=J.map(function(q){return '<button data-v="'+q[1]+'" class="'+(U.ucet===q[1]?'on':'')+'">'+q[0]+'</button>'}).join('')}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;U.ucet=+b.dataset.v;kr();SF.forEach(function(a){a.na('sfery')});pocitac()};kr()})();
document.getElementById('znovu').onclick=function(){LU.forEach(function(a){a.na('lu');setTimeout(function(){a.z.querySelector('[data-x=vys]').click()},KLID?1:500)})};
window._n={PJ:PJ,SV:SV,SF:SF,LU:LU,DE:DE,ZC:ZC,U:U};
</script></body></html>'''
html = STRANKA.replace('__HLADINA__', HLADINA).replace('__KUS__', KUS).replace('__STYLV__', styl_v).replace('__STYL__', n['STYL']).replace('__STROJ__', n['STROJ']).replace('__VEJDI__', n['VEJDI'])
for a, b in (('__VETY__', VETY), ('__BOTA__', BOTA), ('__KONVICE__', KONVICE), ('__MYSL__', MYSL), ('__POZV__', POZV)):
    assert html.count(a) == 1, a
    html = html.replace(a, json.dumps(b, ensure_ascii=False))
n['g']['slozit']('2026-12-30-sfery-a-lucerna2.html', html)
