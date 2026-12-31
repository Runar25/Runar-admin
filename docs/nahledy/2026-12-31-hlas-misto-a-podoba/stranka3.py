# Živý náhled 3: nota pod runou (B) a přehrávač vysunutý z lišty, na všech obrazovkách, kde Rúnar mluví. Owner 2026-12-31:
# „kde jeste se nahrava zvuk? me se libi B ale nevim jak to bude vypadat jinde“ · „prehravac mohli udelat prave jako vysuvny z listy … u texu
# nebo pod runou kliknes na notu a otevre se prehravac. uplne v pravo krizek na zavreni prehravace.“
#   python -X utf8 docs/nahledy/2026-12-31-hlas-misto-a-podoba/stranka3.py
# Přehrávač, telefon a hodiny místo zvuku bere ze stranka.py (tam i důvody). Přehrávač je jeden prvek: v pruhu, nebo na místě pod runou.
import io, os
TADY = os.path.dirname(os.path.abspath(__file__))
PRVNI = os.path.join(TADY, 'stranka.py')
_z = io.open(PRVNI, encoding='utf-8').read()
p = {'__file__': PRVNI, '__name__': 'prvni'}
exec(compile(_z[:_z.index("STRANKA = r'''")], PRVNI, 'exec'), p)
HODINY = _z[_z.index('function zvuk(el)'):_z.index('function hlas(id)')]

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hlas: nota pod runou a pruh z lišty</title><style>
__ZAKLAD__
__STYL__
.ap{height:600px}.te{padding-bottom:60px;overflow-anchor:none}.te .tx{text-align:center;text-wrap:pretty}.kam{display:flex;justify-content:center;gap:9px;margin:14px 0 12px}.na{margin-bottom:2px}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px;transition:background .4s}.usek{margin-top:26px}.usek.on .sd{background:#8a6a1c}
.dop{color:#FFBF00}.ta_{text-align:center;font-size:14px;color:#8ba5c0;margin:6px 0 0}.dat{font:10.5px Cinzel,serif;letter-spacing:1px;color:#8ba5c0;margin-top:14px}.nad{font:11px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00;margin-top:26px}
.ap .bt{display:block;width:100%;padding:14px;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;text-align:center;margin-top:26px}
/* místo hlasu u textu: čára, nota a slova. Vždy stejně vysoké, takže text pod ním se nikdy nehne */
.mis{position:relative;margin:0 -16px;padding:0 16px}.ap .svp{height:50px;margin:0;position:relative;top:0}.ap .svp-nota{padding:9px;color:#FFBF00;transition:left .6s cubic-bezier(.3,0,.15,1),opacity .3s}
.ap .sl_{display:block;width:100%;text-align:center;font:10.5px Cinzel,serif;letter-spacing:2px;color:#D6A85C;height:20px;line-height:18px;margin:-10px 0 12px;transition:opacity .3s}.ap .sl_.pryc{opacity:0;pointer-events:none}
.zb{position:absolute;right:13px;top:19.5px;width:30px;height:18px;font:500 11.5px/18px Cinzel,serif;color:#D6A85C;text-align:left;opacity:0;transition:opacity .4s;pointer-events:none}.svp.jede .zb{opacity:1}
/* připnutý pod runou i v panelu návodu */
.naMiste .svp-stopa{left:48px;right:51px}.naMiste .svp.jede .svp-nota{left:26px}.mis.drz{position:sticky;top:0;z-index:5}.mis.pri{background:#080b12}
/* pruh z lišty: zasunutý má výšku 0, vyjede zpod lišty a má její barvu. Nota vlevo pod ‹ BACK, křížek vpravo pod Aa */
.pr{position:sticky;top:0;z-index:6;height:0;margin:0 -16px;overflow:hidden;transition:height .34s cubic-bezier(.2,.7,.2,1)}.pr.ven{height:48px}
.prv{position:absolute;left:0;right:0;bottom:0;height:48px;background:#080b12;box-shadow:inset 0 -1px rgba(255,191,0,.16)}.pr .svp{margin-top:-3px}.pr .svp-rada{width:100%}
.pr .svp .svp-nota,.pr .svp.jede .svp-nota{left:29px}.pr .svp-cara::before{display:none}.pr .svp-stopa{left:50px;right:86px;opacity:1}.pr .svp:not(.jede) .svp-stopa::after{opacity:0}.pr .svp-rada::after{left:29px;width:70px;margin-left:-35px}.pr .zb{right:46px}
.ap .kx{position:absolute;right:0;top:2px;width:46px;height:44px;display:flex;align-items:center;justify-content:center}.kx svg{width:13px;height:13px;stroke:#D6A85C;stroke-width:1.4;fill:none;stroke-linecap:round}
/* zatímco je pruh venku, u textu zůstane jen čára */
.klidny.ven_ .svp{pointer-events:none}.klidny.ven_ .svp-nota{opacity:0}.klidny.ven_ .svp-cara::before{background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
/* výklad: kameny drží pod pruhem */
.ks{margin:0 -16px;padding:8px 16px 0}.ks .kam svg{width:40px;height:auto;transition:width .3s,opacity .3s,filter .3s}.ks.hr{position:sticky;top:48px;z-index:4;background:#080b12;padding-bottom:6px}.ks.hr .kam{margin:4px 0}.ks.hr .kam svg{width:26px;opacity:.5}.ks.hr .kam svg.on{opacity:1;filter:drop-shadow(0 0 6px rgba(255,191,0,.8))}
.mi{display:block;text-align:center;font:10.5px/16px Cinzel,serif;letter-spacing:2px;color:#FFBF00;height:0;overflow:hidden}.ks.hr .mi{height:16px}
.mluv{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s ease}.mluv>div{overflow:hidden}.mluv.on{grid-template-rows:1fr;margin-bottom:26px}.mluv .sd{background:#8a6a1c}
/* panel návodu */
.clo{position:absolute;inset:0;background:rgba(4,6,10,.72)}.pan{position:absolute;top:0;right:0;bottom:0;width:86%;background:radial-gradient(ellipse 120% 40% at 50% 0%,rgba(46,74,112,.4),transparent 60%),#0a0c12;border-left:1px solid #b07a4a;padding:0 20px}
.zal{display:flex;align-items:center;gap:14px;height:62px;border-bottom:1px solid #24344d;font:10.5px/1.3 Cinzel,serif;letter-spacing:1px;color:#8ba5c0;margin-bottom:12px}.zal span:first-child{color:#FFBF00}.zal .kz{margin-left:auto;color:#D6A85C;font-size:16px}.pan .tx{margin-top:12px}.pan .mis{margin:0;padding:0}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before,.ap *::after{animation:none!important;transition:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Hlas: nota pod runou a pruh z lišty</h1>
<p class="uv">V klidu to vypadá všude jako B: zlatá čára, nota a slova, k čemu to je. Zvuk tu není, běží jen čas (24 sekund) a čekání na hlas je zkrácené na 4 sekundy. Tmavé pruhy zastupují text.</p>
<div class="ov"><button data-u="pust">Pustit hlas ve všech telefonech</button><button data-u="dolu">Posunout text dolů a zpět</button><button data-u="znovu">Od začátku</button></div>
<h2>1. Co se stane po ťuknutí na notu</h2>
<div class="telefony" id="s1"></div>
<h2>2. Pruh z lišty na ostatních obrazovkách</h2>
<div class="telefony" id="s2"></div>
<script>
var D=__D__,VB=__VB__;__LISTA__
function t(q){return {player_listen:'Listen to Rúnar',player_seek:'Recording'}[q]||''}
__SVICKA__
var DEL=24,SLOVA='HEAR RÚNAR SPEAK',CEKA='RÚNAR GATHERS HIS VOICE…',MISTA=['1 · Urður','2 · Verðandi','3 · Skuld'],
 // hned = hlas je hotová nahrávka, na nic se nečeká
 T={p:{pin:1},r:{},v:{},d:{},j:{slova:'HEAR THE READING'},k:{hned:1},n:{hned:1,panel:1}},IDS=Object.keys(T);
__HODINY__
function hlas(id){return svickaHtml(id,'cas').replace('<audio','<u hidden').replace('</audio>','</u>').replace('</button></div>','</button><span class="zb" id="'+id+'-z"></span></div>')}
function klid(id){return '<div class="mis klidny" id="'+id+'-k"><div class="svp"><div class="svp-rada"><div class="svp-cara"></div><button type="button" class="svp-nota" aria-label="Listen to Rúnar">'+_SVICKA_NOTA+'</button></div></div></div>'}
function slova(id){return '<button class="sl_" id="'+id+'-s">'+(T[id].slova||SLOVA)+'</button>'}
function misto(id){return (T[id].pin||T[id].panel?'<div class="mis naMiste" id="'+id+'-o">'+hlas(id)+'</div>':klid(id))+slova(id)}
function pruh(id){return '<div class="pr" id="'+id+'-p"><div class="prv">'+hlas(id)+'<button type="button" class="kx" id="'+id+'-x" aria-label="Close the player"><svg viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13"/></svg></button></div></div>'}
function pruhy(){return [100,94,97,62].map(function(s){return '<span class="sd" style="width:'+s+'%"></span>'}).join('')}
function e(id){return document.getElementById(id)}
function runa(n,v){return '<div class="kam">'+k(n,v||64)+'</div><p class="na">'+n+'</p>'}
function telefon(id,b,i,dop,kde,h,zpet){return '<div class="sl"><b'+(dop?' class="dop"':'')+'>'+b+(dop?' · doporučuju':'')+'</b><i>'+i+'</i><div class="ap">'+lista(kde,zpet!==0,1)+'<div class="te" id="'+id+'-t">'+(T[id].pin?'':pruh(id))+h+'</div></div></div>'}
var text='<p class="tx">'+D.ct.join(' ')+'</p>',u='<div class="usek">'+pruhy()+'</div>',konec='<button class="bt">START OVER</button>',KE=D.r.filter(function(x){return x.n==='Kenaz'})[0];
e('s1').innerHTML=telefon('p','Připne se na místě pod runou','Nota i čára zůstanou pod runou a drží nahoře, až když text odjede.',0,'RUNE READING',runa('Kenaz')+misto('p')+text+u+u+konec)
 +telefon('r','Pruh se vysune z lišty','Vlevo nota (pauza), pak čára, zbývající čas a křížek. Po dohrání se sám zasune.',1,'RUNE READING',runa('Kenaz')+misto('r')+text+u+u+konec);
e('s2').innerHTML=telefon('v','Výklad s více runami','Kameny drží pod pruhem, svítí ta, o které Rúnar mluví.',0,'RUNE READING','<div class="ks" id="v-ks"><div class="kam">'+['Ansuz','Raidho','Kenaz'].map(function(n){return k(n,40)}).join('')+'</div><span class="mi" id="v-m"></span></div>'+misto('v')+u+u+u+konec)
 +telefon('d','Runa dne','Hlas tu máš zatím jen ty.',0,'RUNE OF THE DAY',runa('Fehu',80)+'<p class="ta_">Tap the rune for its meaning.</p>'+misto('d')+u+u+u+u,0)
 +telefon('j','Deník, otevřený záznam','Dnes je tu tlačítko až pod textem. Jednou namluvené čtení už se nenahrává znovu.',0,'JOURNAL','<p class="dat">29 DEC 2026 · LOVE</p>'+runa('Kenaz')+misto('j')+text+'<p class="nad">YOU ASKED RÚNAR</p>'+u+u)
 +telefon('k','Runes Collection','Rúnar tu říká jiný text, než je napsaný. Po ťuknutí se jeho slova rozvinou pod notou, popis runy zůstane pod nimi.',0,'RUNES COLLECTION',runa('Kenaz')+misto('k')+'<div class="mluv" id="k-mt"><div>'+pruhy()+'<br>'+pruhy()+'</div></div>'+KE.t.map(function(q){return '<p class="tx" style="margin-top:14px">'+q+'</p>'}).join(''))
 +'<div class="sl"><b>Návod a BEFORE WE BEGIN</b><i>Panel má vlastní křížek a krátký text, takže tu přehrávač zůstává na místě, bez pruhu.</i><div class="ap">'+lista('RUNE READING',0,1)+'<div class="clo"></div><div class="pan" id="n-t"><div class="zal"><span>HOW A READING<br>WORKS</span><span>BEFORE WE<br>BEGIN</span><span class="kz">✕</span></div>'+misto('n')+'<p class="tx">'+D.g[0]+'</p><p class="tx">'+D.g[1]+'</p></div></div></div>';
var ceka={},vyska={};
IDS.forEach(function(id){zvuk(e(id+'-a'));svickaNapoj(id);e(id+'-a').removeAttribute('src');e(id+'-s').onclick=function(){tukni(id)};
 if(e(id+'-k'))e(id+'-k').onclick=function(){tukni(id)};
 if(e(id+'-x'))e(id+'-x').onclick=function(){zavri(id)};
 if(e(id+'-o'))e(id+'-o').addEventListener('click',function(x){if(!e(id+'-a').getAttribute('src')&&x.target.closest('.svp')){x.stopPropagation();x.preventDefault();tukni(id)}},true)});
function tukni(id){var a=e(id+'-a');if(a.getAttribute('src')){if(a.paused)svickaPrepni(id);return}if(_SVICKY[id]._stav().stav==='tvori')return;
 if(T[id].hned){a.setAttribute('src','cas');svickaPrepni(id);return}
 svickaTvor(id);ceka[id]=setTimeout(function(){a.setAttribute('src','cas');svickaHotovo(id);svickaPrepni(id)},4000)}
function zavri(id){var a=e(id+'-a');clearTimeout(ceka[id]);a.pause();a.currentTime=0;if(_SVICKY[id]._stav().stav==='tvori')a.removeAttribute('src');_SVICKY[id].reset()}
(function f(){IDS.forEach(function(id){var st=_SVICKY[id]._stav().stav,a=e(id+'-a'),o=e(id+'-o'),s=e(id+'-s'),te=e(id+'-t'),pr=e(id+'-p'),hr=st==='jede'||st==='stoji',zivy=hr||st==='tvori';
  if(pr){pr.classList.toggle('ven',zivy);e(id+'-k').classList.toggle('ven_',zivy);
   // pruh se vysouvá v toku: nahoře stránku odsune, uprostřed textu ji podrží, aby čtenému textu neuskočil řádek
   var h=pr.offsetHeight,r=h-(vyska[id]||0);if(r&&te.scrollTop>3)te.scrollTop+=r;vyska[id]=h}
  if(T[id].pin){o.classList.toggle('drz',zivy);o.classList.toggle('pri',zivy&&te.scrollTop>2&&o.getBoundingClientRect().top<=te.getBoundingClientRect().top+1)}
  var w=st==='tvori'?CEKA:T[id].slova||SLOVA;if(s.textContent!==w)s.textContent=w;s.classList.toggle('pryc',hr);
  if(hr)e(id+'-z').textContent=_svickaCas(Math.ceil(DEL-a.currentTime));
  if(id==='k')e('k-mt').classList.toggle('on',zivy||a.getAttribute('src')!==null);
  if(id==='v'){var i=hr?Math.min(2,Math.floor(a.currentTime/DEL*3)):-1,ks=e('v-ks');ks.classList.toggle('hr',hr);ks.querySelectorAll('svg').forEach(function(g,j){g.classList.toggle('on',j===i)});te.querySelectorAll('.usek').forEach(function(g,j){g.classList.toggle('on',j===i)});if(i>=0)e('v-m').textContent=MISTA[i]}
 });requestAnimationFrame(f)})();
document.addEventListener('click',function(x){var b=x.target.closest('[data-u]');if(!b)return;var u=b.dataset.u;IDS.forEach(function(id){var te=e(id+'-t');
 if(u==='pust')tukni(id);
 if(u==='dolu'&&!T[id].panel)te.scrollTo({top:te.scrollTop>120?0:220,behavior:'smooth'});
 if(u==='znovu'){zavri(id);e(id+'-a').removeAttribute('src');te.scrollTop=0}})});
</script></body></html>'''
p['n']['slozit']('2026-12-31-hlas-pruh-z-listy.html', STRANKA.replace('__SVICKA__', p['SVICKA']).replace('__STYL__', p['STYL']).replace('__HODINY__', HODINY))
