# Živý náhled 2: přehrávač připnutý nahoře (neprůhledný, bez slov, zbývající čas za čarou) a kde stojí HEAR RÚNAR SPEAK. Owner 2026-12-31:
# „prehravac muze zustat nahore, bez text. mit svoje vyhranene misto na ktere se pripne … nebume byt prusvitne“ · „jen kolik zbyva ale presne
# za carou. vycetrovane stred cisel na caru“ · „co vypada vic ciste?“
#   python -X utf8 docs/nahledy/2026-12-31-hlas-misto-a-podoba/stranka2.py
# Přehrávač, telefon a hodiny místo zvuku bere ze stranka.py (tam i důvody).
import io, os
TADY = os.path.dirname(os.path.abspath(__file__))
PRVNI = os.path.join(TADY, 'stranka.py')
_z = io.open(PRVNI, encoding='utf-8').read()
p = {'__file__': PRVNI, '__name__': 'prvni'}
exec(compile(_z[:_z.index("STRANKA = r'''")], PRVNI, 'exec'), p)
HODINY = _z[_z.index('function zvuk(el)'):_z.index('function hlas(id)')]

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hlas nahoře: jak to bude vypadat</title><style>
__ZAKLAD__
__STYL__
.ap{height:600px}.te{padding-bottom:60px}.te .tx{text-align:center;text-wrap:pretty}.kam{display:flex;justify-content:center;gap:9px;margin:14px 0 12px}.na{margin-bottom:2px}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px;transition:background .4s}.usek{margin-top:26px}.usek.on .sd{background:#8a6a1c}
/* vyhrazené místo přehrávače: 50 px pod jménem runy. Dokud Rúnar mluví (i čeká na hlas), drží pod lištou, přes celou šířku a neprůhledně, v barvě lišty */
.hl{position:relative;margin:0 -16px 12px;padding:0 16px}.hl.drz{position:sticky;top:0;z-index:5}.hl.pri{background:#080b12}
.ap .svp{height:50px;margin:0;position:relative;top:0}.ap .svp-nota{padding:9px;color:#FFBF00;transition:left .6s cubic-bezier(.3,0,.15,1),opacity .4s}
/* zbývající čas přesně za čarou, střed číslic na čáře; nota a čas mají od krajů stejně */
.svp-stopa{left:48px;right:51px}.svp.jede .svp-nota{left:26px}
.zb{position:absolute;right:13px;top:19.5px;width:30px;height:18px;font:500 11.5px/18px Cinzel,serif;color:#D6A85C;text-align:left;opacity:0;transition:opacity .4s;pointer-events:none}.svp.jede .zb{opacity:1}
/* A: v klidu jen čára bez noty */
.a:not(.zivy) .svp{pointer-events:none}.a:not(.zivy) .svp-nota{opacity:0}.a:not(.zivy) .svp-cara::before{background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
.ap .sl_{display:block;width:100%;text-align:center;font:10.5px Cinzel,serif;letter-spacing:2px;color:#D6A85C;height:20px;line-height:18px;margin:-10px 0 12px;transition:opacity .4s}.ap .sl_.pryc{opacity:0;pointer-events:none}
.ap .bt{display:block;width:100%;padding:14px;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;text-align:center;margin-top:16px}.ap .bt.ceka{opacity:.55;cursor:default}.ap .bt.prv{margin-top:26px}
/* výklad: kameny a pod nimi přehrávač jako jeden celek */
.vk .kam svg{width:40px;height:auto;transition:width .3s,opacity .3s,filter .3s,transform .3s}.vk{padding-top:10px}.vk .kam{margin-top:4px}.vk.hr .kam{margin:0 0 4px}.vk.hr .kam svg{width:26px;opacity:.5}.vk.hr .kam svg.on{opacity:1;filter:drop-shadow(0 0 6px rgba(255,191,0,.8));transform:scale(1.12)}
.mi{display:block;text-align:center;font:10.5px/16px Cinzel,serif;letter-spacing:2px;color:#FFBF00;height:0;overflow:hidden}.vk.hr .mi{height:16px}
.dop{color:#FFBF00}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before,.ap *::after{animation:none!important;transition:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Hlas nahoře: jak to bude vypadat</h1>
<p class="uv">Zvuk tu není, běží jen čas (24 sekund) a čekání na hlas je zkrácené na 4 sekundy. Tmavé pruhy zastupují delší text, aby šlo posouvat. Text jde posouvat, na notu i na čáru jde ťuknout.</p>
<div class="ov"><button data-u="pust">Pustit hlas ve všech telefonech</button><button data-u="dolu">Posunout text dolů</button><button data-u="znovu">Od začátku</button></div>
<h2>1. Kde bude HEAR RÚNAR SPEAK</h2>
<p class="uv">Přehrávač je v obou stejný: má vlastní místo pod jménem runy, a když text odjede, připne se pod lištu. Je neprůhledný, bez slov, zbývající čas stojí za čarou. Liší se jen to, čím se pouští.</p>
<div class="telefony" id="s1"></div>
<h2>2. Výklad s více runami</h2>
<p class="uv">Kameny a přehrávač drží nahoře spolu jako jeden celek. Pod kameny je místo runy, o které Rúnar zrovna mluví.</p>
<div class="telefony" id="s2"></div>
<script>
var D=__D__,VB=__VB__;__LISTA__
function t(q){return {player_listen:'Listen to Rúnar',player_seek:'Recording'}[q]||''}
__SVICKA__
var DEL=24,SLOVA='HEAR RÚNAR SPEAK',CEKA='RÚNAR GATHERS HIS VOICE…',MLUVI='RÚNAR IS SPEAKING…',MISTA=['1 · Urður','2 · Verðandi','3 · Skuld'],IDS=['a','b','v'];
__HODINY__
function hlas(id){return svickaHtml(id,'cas').replace('<audio','<u hidden').replace('</audio>','</u>').replace('</button></div>','</button><span class="zb" id="'+id+'-z"></span></div>')}
function pruhy(){return [100,94,97,62].map(function(s){return '<span class="sd" style="width:'+s+'%"></span>'}).join('')}
function e(id){return document.getElementById(id)}
var text='<p class="tx">'+D.ct.join(' ')+'</p>',jmeno='<div class="kam">'+k('Kenaz',64)+'</div><p class="na">Kenaz</p>';
function telefon(id,b,i,dop,h){return '<div class="sl"><b'+(dop?' class="dop"':'')+'>'+b+(dop?' · doporučuju':'')+'</b><i>'+i+'</i><div class="ap">'+lista('RUNE READING',1,1)+'<div class="te" id="'+id+'-t">'+h+'</div></div></div>'}
function tlac(id){return '<button class="bt prv" id="'+id+'-s">'+SLOVA+'</button>'}
var konec='<button class="bt">START OVER</button>',u3='<div class="usek">'+pruhy()+'</div>';
e('s1').innerHTML=telefon('a','A. Tlačítko dole pod textem','Nahoře je v klidu jen runa, jméno a čára. Po ťuknutí se na čáře objeví nota.',1,jmeno+'<div class="hl a" id="a-o">'+hlas('a')+'</div>'+text+u3+u3+tlac('a')+konec)
 +telefon('b','B. Nota a slova nahoře','Hlas jde pustit hned bez rolování, ale mezi runou a textem je víc věcí.',0,jmeno+'<div class="hl b" id="b-o">'+hlas('b')+'</div><button class="sl_" id="b-s">'+SLOVA+'</button>'+text+u3+u3+konec.replace('bt','bt prv'));
e('s2').innerHTML=telefon('v','Norny, tlačítko dole','Část, kterou hlas čte, se zlatí a její kámen svítí, stejně jako dnes.',0,'<div class="hl a vk" id="v-o"><div class="kam">'+['Ansuz','Raidho','Kenaz'].map(function(n){return k(n,40)}).join('')+'</div><span class="mi" id="v-m"></span>'+hlas('v')+'</div>'+u3+u3+u3+u3.replace('usek','usek tri')+tlac('v')+konec);
var ceka={};
IDS.forEach(function(id){zvuk(e(id+'-a'));svickaNapoj(id);e(id+'-a').removeAttribute('src');e(id+'-s').onclick=function(){tukni(id)};
 e(id+'-o').addEventListener('click',function(x){if(!e(id+'-a').getAttribute('src')&&x.target.closest('.svp')){x.stopPropagation();x.preventDefault();tukni(id)}},true)});
function tukni(id){var a=e(id+'-a');if(a.getAttribute('src')){if(a.paused)svickaPrepni(id);return}if(_SVICKY[id]._stav().stav==='tvori')return;svickaTvor(id);
 ceka[id]=setTimeout(function(){a.setAttribute('src','cas');svickaHotovo(id);svickaPrepni(id)},4000)}
(function f(){IDS.forEach(function(id){var st=_SVICKY[id]._stav().stav,a=e(id+'-a'),o=e(id+'-o'),s=e(id+'-s'),te=e(id+'-t'),hr=st==='jede'||st==='stoji',zivy=hr||st==='tvori';
  o.classList.toggle('hr',hr);o.classList.toggle('zivy',zivy);o.classList.toggle('drz',zivy);o.classList.toggle('pri',zivy&&te.scrollTop>2&&o.getBoundingClientRect().top<=te.getBoundingClientRect().top+1);
  var w=st==='tvori'?CEKA:st==='jede'&&id!=='b'?MLUVI:SLOVA;if(s.textContent!==w)s.textContent=w;s.classList.toggle('ceka',st==='tvori'||st==='jede');if(id==='b')s.classList.toggle('pryc',hr);
  if(hr)e(id+'-z').textContent=_svickaCas(Math.ceil(DEL-a.currentTime));
  if(id==='v'){var i=hr?Math.min(2,Math.floor(a.currentTime/DEL*3)):-1;o.querySelectorAll('.kam svg').forEach(function(g,j){g.classList.toggle('on',j===i)});te.querySelectorAll('.usek').forEach(function(g,j){g.classList.toggle('on',j===i)});if(i>=0)e('v-m').textContent=MISTA[i]}
 });requestAnimationFrame(f)})();
document.addEventListener('click',function(x){var b=x.target.closest('[data-u]');if(!b)return;var u=b.dataset.u;IDS.forEach(function(id){var a=e(id+'-a'),te=e(id+'-t');
 if(u==='pust')tukni(id);
 if(u==='dolu')te.scrollTo({top:te.scrollTop>200?0:260,behavior:'smooth'});
 if(u==='znovu'){clearTimeout(ceka[id]);a.pause();a.currentTime=0;a.removeAttribute('src');_SVICKY[id].reset();te.scrollTop=0}})});
</script></body></html>'''
p['n']['slozit']('2026-12-31-hlas-nahore.html', STRANKA.replace('__SVICKA__', p['SVICKA']).replace('__STYL__', p['STYL']).replace('__HODINY__', HODINY))
