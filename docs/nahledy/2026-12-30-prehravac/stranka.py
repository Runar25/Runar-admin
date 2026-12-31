# Živý náhled: čtyři podoby přehrávače hlasu, které nechají text přesně pod runou (W-46; owner 2026-12-30: „jak by to vypadalo kdyby byla vedle
# runy?“ · „muzeme ji vysunout ze strany?“ · „uplne jiny prehravac ale zajimavy coz svicka je … dej mi alespon 3 varianty“).
#   python -X utf8 docs/nahledy/2026-12-30-prehravac/stranka.py
# Svíčka v 1 a 2 je skutečná: kód v2/runar-svicka.js a její styl z v2/runar-reader.css (git HEAD), ne překreslená kopie. Telefon, kresby run,
# písma a text čtení konvice z ../2026-12-28-prostredi-v4/stranky.py. Zvuk v náhledu není, běží jen hodiny (24 s). UI v EN.
import io, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-28-prostredi-v4', 'stranky.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
n = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("KOLEKCE = r'''")], VZOR, 'exec'), n)


def git(f):
    # 87594fd = poslední appka se svíčkou; od 4b22537 je v ní světlo na proužku a svíčka v záloze (owner 2026-12-31)
    return subprocess.run(['git', 'show', '87594fd:v2/' + f], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout


SVICKA = git('runar-svicka.js')
_css = git('runar-reader.css')
_a, _b = _css.index('.svp{display:flex'), _css.index('@media (prefers-reduced-motion:reduce){.svp-svicka .svp-plamen')
STYL_SV = _css[_a:_css.index('\n', _b)]
STYL_SV += '\n' + re.search(r'@keyframes notaHoupe\{.*?\}\s*\}', _css, re.S).group(0)
_v = _css.index('.svp-svisla{position:absolute')
STYL_SV = _css[_v:_css.index('}', _v) + 1] + '\n' + STYL_SV
for _p, _h in (('gold', '#FFBF00'), ('gold-soft', '#D6A85C'), ('card', '#12161f'), ('muted', '#8ba5c0'), ('flame-core', '#fff3c4')):
    assert re.search(r'--%s:%s' % (_p, _h), _css), _p
    STYL_SV = STYL_SV.replace('var(--%s)' % _p, _h)


def znak(r):
    """Jen znak runy bez kamene: první cesta kresby, u Jery první dvě (stejně jako rub_puvodni ve stranky.py)."""
    zl = [p for p in re.findall(r'<path[^>]*>', n['D']['sv'][r]['paths']) if '#1e2535' not in p]
    return ''.join(zl[:2 if r == 'Jera' else 1])


RUNY = ('Kenaz', 'Fehu', 'Gebo', 'Isa', 'Uruz', 'Raidho', 'Hagalaz', 'Dagaz')
n['SYM'] += ''.join('<symbol id="g-%s" viewBox="%s">%s</symbol>' % (r, n['D']['sv'][r]['vb'], znak(r)) for r in RUNY)
n['SYM'] += ''.join('<symbol id="h-%s" viewBox="%s">%s</symbol>' % (r, n['D']['sv'][r]['vb'], znak(r).replace('#D6A85C', '#FFBF00').replace('#d6a85c', '#FFBF00')) for r in RUNY)

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hlas: čtyři podoby přehrávače</title><style>
__ZAKLAD__
__SVSTYL__
.ap{touch-action:manipulation}.te .tx{text-align:center;text-wrap:pretty}.te .kw{margin:2px 0 14px}.sl>i{min-height:62px}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px}
.hl{position:relative;margin:14px 0 10px}.hl .tv{position:relative;margin:0 auto}.hl .tv>span{position:absolute;transform:translateX(-50%)}.hl svg{display:block}
.ap .svp-nota{color:#FFBF00;font-size:15px;width:44px;height:44px;margin:0;padding:0;display:flex;align-items:center;justify-content:center}.ap .svp-nota svg{width:26px;height:26px}
.ap .svp-svisla{overflow:visible}
/* 1: nota vlevo, svíčka vpravo od runy; stojí na stejné podlaze jako kámen */
.v1 .nt{position:absolute;left:calc(50% - var(--od) - 44px);top:50%;margin-top:-22px}.v1 .svp-svisla{right:auto;left:calc(50% + var(--od));top:auto;bottom:-24px;height:118px;width:34px}
/* 2: nota u kraje; po ťuknutí se svíčka vysune zprava do volného okraje */
.v2 .ct{position:relative;padding:0 24px}.v2 .nt{position:absolute;right:-17px;top:-6px}.v2 .svp-svisla{right:-14px;top:40px;height:230px;transform:translateX(46px);transition:transform .7s cubic-bezier(.3,0,.15,1)}.v2 .svp-svisla.ven{transform:none}
/* 3: světlo stoupá runou */
.v3 .nt{position:absolute;left:calc(50% - var(--od) - 44px);top:50%;margin-top:-22px}.v3 .ka{position:relative;display:block}.v3 .ka svg+svg{position:absolute;left:0;top:0}.v3 .ka .zn{transition:opacity .6s}.v3 .hraje_ .ka .zn{opacity:.2}.v3 .ka .sv_{opacity:0;transition:opacity .6s}.v3 .hraje_ .ka .sv_{opacity:1;filter:drop-shadow(0 0 5px rgba(255,191,0,.7))}
.v3 .hraje_ .tv{cursor:ns-resize;touch-action:none}
/* 4: plamínek jde po zlatém proužku */
.pr{position:relative;width:264px;max-width:100%;height:44px;margin:2px auto 12px}.pr .c{position:absolute;top:22px;height:1px;left:0;right:0;background:linear-gradient(to right,transparent,rgba(255,191,0,.75) 42%,transparent 42.1%,transparent 57.9%,rgba(255,191,0,.75) 58%,transparent);transition:opacity .4s}
.pr .nt{position:absolute;left:50%;margin-left:-22px;top:0;transition:left .6s cubic-bezier(.3,0,.15,1)}.pr .dr{position:absolute;left:44px;right:8px;top:0;bottom:0;opacity:0;transition:opacity .5s .25s;cursor:pointer;touch-action:pan-y}
.pr .dr::before{content:'';position:absolute;left:0;right:0;top:22px;height:1px;background:rgba(255,191,0,.24)}.pr .dr b{position:absolute;left:0;top:22px;height:1px;width:calc(var(--p)*100%);background:linear-gradient(to right,rgba(255,191,0,.25),#FFBF00);box-shadow:0 0 6px rgba(255,191,0,.6)}
.pr .dr svg{position:absolute;left:calc(var(--p)*100%);top:-1px;width:14px;height:24px;margin-left:-7px;overflow:visible;transition:opacity .4s}.pr .dr path{transform-box:fill-box;transform-origin:50% 100%}.pr .dr .fl{fill:#FFBF00;filter:drop-shadow(0 0 5px rgba(255,191,0,.8));animation:svpMihot .9s ease-in-out infinite alternate}.pr .dr .ja{fill:#fff3c4}
.pr.jede .c{opacity:0}.pr.jede .nt{left:18px}.pr.jede .dr{opacity:1}.pr.stoji .dr svg{opacity:.35}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before{animation:none!important;transition:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Hlas: čtyři podoby přehrávače</h1>
<p class="uv">Ťukni v telefonu na notu. Zvuk tu není, běží jen čas, 24 sekund. Další ťuknutí na notu zastaví. Text je ve všech čtyřech přesně pod runou.</p>
<div class="ov" id="o"></div>
<div class="telefony" id="t"></div>
<script>
var D=__D__,VB=__VB__;__LISTA__
function t(q){return {player_listen:'Listen to Rúnar',player_seek:'Recording'}[q]||''}
__SVICKA__
var DEL=24,TV=[{j:'Jedna runa',r:['Kenaz'],m:[[0,0]],w:64,x:0,y:0},{j:'Norns',r:['Fehu','Gebo','Isa'],m:[[-1,0],[0,0],[1,0]],w:50,x:72,y:0},
 {j:'Horseshoe (nejširší)',r:['Fehu','Uruz','Raidho','Gebo','Hagalaz','Isa','Dagaz'],m:[[-1,0],[-1.5,1],[-1,2],[0,2.25],[1,2],[1.5,1],[1,0]],w:38,x:64,y:58}],v=0,PL=[];
/* náhradní zvuk: hodiny, které se chovají jako <audio> (play, pause, currentTime, události) */
function zvuk(el){var c=0,b=null,T0=0,ja=function(q){el.dispatchEvent(new Event(q))};el.setAttribute('src','cas');
 Object.defineProperties(el,{duration:{value:DEL},ended:{get:function(){return c>=DEL}},paused:{get:function(){return b===null}},playbackRate:{value:1},error:{value:null},currentTime:{get:function(){return b===null?c:Math.min(DEL,c+(performance.now()-T0)/1000)},set:function(x){c=x;T0=performance.now();ja('seeked')}}});
 el.load=function(){};el.play=function(){if(b!==null)return Promise.resolve();if(c>=DEL)c=0;T0=performance.now();b=setInterval(function(){if(!el.isConnected){clearInterval(b);return}if(c+(performance.now()-T0)/1000>=DEL){c=DEL;clearInterval(b);b=null;ja('pause');ja('ended')}else ja('timeupdate')},120);ja('play');return Promise.resolve()};
 el.pause=function(){if(b===null)return;c=el.currentTime;clearInterval(b);b=null;ja('pause')};return el}
function vy_(q,w){return w*VB[q][3]/VB[q][2]}
function hlava(druh){var q=TV[v],vys=Math.max.apply(null,q.r.map(function(r,i){return q.m[i][1]*q.y+vy_(r,q.w)})),sir=Math.max.apply(null,q.m.map(function(m){return Math.abs(m[0])}))*q.x+q.w/2;
 return {od:Math.ceil(sir)+(v===2?0:16),h:'<div class="tv" style="height:'+vys.toFixed(0)+'px">'+q.r.map(function(r,i){return '<span style="left:calc(50% + '+(q.m[i][0]*q.x)+'px);top:'+(q.m[i][1]*q.y)+'px">'+(druh===3?runa3(r,q.w,i):k(r,q.w))+'</span>'}).join('')+'</div>'}}
function runa3(r,w,i){var a=' width="'+w+'" height="'+vy_(r,w).toFixed(1)+'"',b=VB[r].join(' ');return '<span class="ka" data-i="'+i+'"><svg'+a+'><use href="#y-'+r+'"/></svg><svg class="zn"'+a+'><use href="#g-'+r+'"/></svg><svg class="sv_"'+a+' viewBox="'+b+'"><clipPath id="c3-'+i+'"><rect x="'+VB[r][0]+'" y="0" width="'+VB[r][2]+'" height="0"/></clipPath><g clip-path="url(#c3-'+i+')"><use href="#h-'+r+'" x="'+VB[r][0]+'" y="'+VB[r][1]+'" width="'+VB[r][2]+'" height="'+VB[r][3]+'"/></g></svg></span>'}
function text(){return v?[0,1,2].map(function(){return [100,94,97,62].map(function(s){return '<span class="sd" style="width:'+s+'%"></span>'}).join('')}).join('<br>'):'<p class="tx">'+D.ct.join(' ')+'</p>'}
function podtitul(){return v?'':'<p class="na">Kenaz</p><p class="kw">Keeping the Flame</p>'}
var NOTA=function(id){return '<span class="nt"><button type="button" class="svp-nota" id="'+id+'-pb" aria-pressed="false" aria-label="Listen to Rúnar">'+_SVICKA_NOTA+'</button></span><u id="'+id+'-a" hidden></u>'},SVI=function(id){return '<svg class="svp-svisla" id="'+id+'-sv" role="slider" tabindex="0" aria-label="Recording"></svg>'};
var P=[['1. Svíčka vedle runy','Nota vlevo, svíčka vpravo na stejné podlaze jako kámen. Text má celou šířku.'],['2. Svíčka se vysune ze strany','U kraje je jen nota. Po ťuknutí svíčka přijede zprava do volného okraje, po dohoření zase zmizí. Text se nehne.'],['3. Rozsvítí se sama runa','Žádná svíčka. Znak na kameni ztmavne a světlo jím stoupá zdola nahoru, jak Rúnar mluví. Ve výkladu svítí runa, o které právě mluví.'],['4. Plamínek na zlatém proužku','Nota sedí uprostřed proužku jako měsíc v deníku. Po ťuknutí uhne vlevo a po proužku jde plamínek, za ním zůstává světlo.']];
function kresli(){
 PL.forEach(function(p){p()});PL=[];for(var q in _SVICKY)_SVICKY[q].zrus();
 document.getElementById('o').innerHTML=TV.map(function(q,i){return '<button data-v="'+i+'" class="'+(v===i?'on':'')+'">'+q.j+'</button>'}).join('');
 document.getElementById('t').innerHTML=P.map(function(p,i){var d=i+1,h=hlava(d),id='p'+d;
  return '<div class="sl"><b>'+p[0]+'</b><i>'+p[1]+'</i><div class="ap v'+d+'">'+lista('RUNE READING',1,1)+'<div class="te"><div class="hl" style="--od:'+h.od+'px">'+h.h+(d===1?NOTA(id)+SVI(id):d===3?NOTA(id):'')+'</div>'+podtitul()
   +(d===4?'<div class="pr" id="p4-pr" style="--p:0"><u class="c"></u><div class="dr" id="p4-dr"><b></b><svg viewBox="-7 -20 14 24"><path class="fl" d="M0,0 C-4,-4 -4,-10 0,-17 C4,-10 4,-4 0,0 Z"/><path class="ja" d="M0,-1 C-1.6,-3 -1.6,-6 0,-9 C1.6,-6 1.6,-3 0,-1 Z"/></svg></div>'+NOTA(id)+'</div>':'')
   +'<div class="ct">'+(d===2?NOTA(id)+SVI(id):'')+text()+'</div></div></div></div>'}).join('');
 [1,2,3,4].forEach(function(d){zvuk(document.getElementById('p'+d+'-a'))});svickaNapoj('p1');svickaNapoj('p2');
 var a2=document.getElementById('p2-a'),s2=document.getElementById('p2-sv'),hl=setInterval(function(){var q=_SVICKY.p2._stav();s2.classList.toggle('ven',q.delka>0)},60);
 PL.push(function(){clearInterval(hl)});tri();ctyri()}
function ostatni(ja){['p1','p2','p3','p4'].forEach(function(q){if(q!==ja){if(_SVICKY[q])_SVICKY[q].ztis();var a=document.getElementById(q+'-a');if(a&&!a.paused)a.pause()}})}
function smycka(a,krok){var bezi=true;(function f(){if(!bezi||!a.isConnected)return;krok();requestAnimationFrame(f)})();PL.push(function(){bezi=false})}
function nota(id,a){var b=document.getElementById(id+'-pb');a.addEventListener('play',function(){b.classList.add('hraje');b.setAttribute('aria-pressed','true');ostatni(id)});a.addEventListener('pause',function(){b.classList.remove('hraje');b.setAttribute('aria-pressed','false')});b.onclick=function(){a.paused?a.play():a.pause()}}
function tah(el,a,zacal,podil){var t_=false;el.addEventListener('pointerdown',function(e){if(!zacal())return;t_=true;el.setPointerCapture(e.pointerId);a.currentTime=podil(e)*DEL});el.addEventListener('pointermove',function(e){if(t_)a.currentTime=podil(e)*DEL});['pointerup','pointercancel'].forEach(function(u){el.addEventListener(u,function(){t_=false})})}
function mez(x){return Math.max(0,Math.min(.995,x))}
function tri(){var a=document.getElementById('p3-a'),ap=a.closest('.hl'),ka=[].slice.call(ap.querySelectorAll('.ka')),tv=ap.querySelector('.tv');nota('p3',a);
 var bb=ka.map(function(q){return q.querySelector('.sv_ use').getBBox?boxZnaku(TV[v].r[+q.dataset.i]):null});
 a.addEventListener('play',function(){ap.classList.add('hraje_')});a.addEventListener('ended',function(){setTimeout(function(){if(a.paused&&a.isConnected){ap.classList.remove('hraje_');a.currentTime=0}},2200)});
 smycka(a,function(){var p=a.currentTime/DEL*ka.length;ka.forEach(function(q,i){var x=Math.max(0,Math.min(1,p-i)),b=bb[i],r=q.querySelector('rect'),h=(b.height+.6)*x;r.setAttribute('y',b.y+b.height+.3-h);r.setAttribute('height',h)})});
 tah(tv,a,function(){return ap.classList.contains('hraje_')},function(e){var i=ka.length===1?0:ka.reduce(function(m,q,j){var f=function(z){var r=z.getBoundingClientRect();return Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)};return f(q)<f(ka[m])?j:m},0),r=ka[i].getBoundingClientRect();return mez((i+mez((r.bottom-e.clientY)/r.height))/ka.length)})}
function boxZnaku(r){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.style.cssText='position:absolute;visibility:hidden';s.innerHTML=document.getElementById('g-'+r).innerHTML;document.body.appendChild(s);var b=s.getBBox();s.remove();return b}
function ctyri(){var a=document.getElementById('p4-a'),pr=document.getElementById('p4-pr'),dr=document.getElementById('p4-dr');nota('p4',a);
 a.addEventListener('play',function(){pr.classList.add('jede');pr.classList.remove('stoji')});a.addEventListener('pause',function(){pr.classList.add('stoji')});a.addEventListener('ended',function(){setTimeout(function(){if(a.paused&&a.isConnected){pr.classList.remove('jede','stoji');setTimeout(function(){if(a.paused)a.currentTime=0},500)}},1600)});
 smycka(a,function(){pr.style.setProperty('--p',(a.currentTime/DEL).toFixed(4))});
 tah(dr,a,function(){return pr.classList.contains('jede')},function(e){var r=dr.getBoundingClientRect();return mez((e.clientX-r.left)/r.width)})}
['p1','p2'].forEach(function(q){document.addEventListener('click',function(e){if(e.target.closest('#'+q+'-pb'))ostatni(q)},true)});
document.getElementById('o').onclick=function(e){var b=e.target.closest('button');if(b){v=+b.dataset.v;kresli()}};
kresli();
</script></body></html>'''
n['slozit']('2026-12-30-prehravac.html', STRANKA.replace('__SVICKA__', SVICKA).replace('__SVSTYL__', STYL_SV))
