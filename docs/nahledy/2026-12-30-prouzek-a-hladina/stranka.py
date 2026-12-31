# Živý náhled: 1. co jde po zlatém proužku místo plamínku, 2. kameny se převrátí pod čáru a slova Zrcadla k hladině (owner 2026-12-30:
# „zlatu prouzek ale neco jineho misto plaminku?“ · „co kdyby se kameny do vody prevratili pod zlatou caru a tim se objevili jako zrcadlo pod
# carou? ale libi se mi ze zustane jen zlata cara a text preprezentuje ty runy ci runu“ · k větě „potrebuju to videt“).
#   python -X utf8 docs/nahledy/2026-12-30-prouzek-a-hladina/stranka.py
# Hodiny místo zvuku, nota a rozložení run z ../2026-12-30-prehravac/stranka.py; dnešní hladina V4 z ../2026-12-30-sfery-a-lucerna2/stranka.py.
# Text čtení i Zrcadla = schválené (konvice). Nové (návrh): jména tlačítka a nadpisu, věta o vodě. UI v EN.
import io, os, re
TADY = os.path.dirname(os.path.abspath(__file__))


def vzor(slozka, konec):
    p = os.path.join(TADY, '..', slozka, 'stranka.py')
    z = io.open(p, encoding='utf-8').read()
    m = {'__file__': p, '__name__': 'vzor'}
    exec(compile(z[:z.index(konec)], p, 'exec'), m)
    return z, m


prz, pr = vzor('2026-12-30-prehravac', "\nSTRANKA = r'''")
sfz, sf = vzor('2026-12-30-sfery-a-lucerna2', "\nSTRANKA = r'''")
n = pr['n']   # písma, kresby run a slozit() ze 2026-12-28-prostredi-v4
zakl = pr['zdroj']


def radky(z, *zac):
    """Řádky zdroje podle začátku; každý musí být právě jeden, ať se náhled nerozejde se vzorem potichu."""
    o = []
    for q in zac:
        r = [x for x in z.split('\n') if x.startswith(q)]
        assert len(r) == 1, (q, len(r))
        o.append(r[0])
    return '\n'.join(o)


CSS_HL = radky(zakl, '.vo{', '.vi{', '.vm{', '.vo .h{', '.vo .p,', '.vo .p svg', '@keyframes pad', '.vo .k{') + '\n' + radky(sfz, '.l2 .pruh,', '.l2 .pruh::before,.hl27', '.hl27{', '.hl27 .p svg', '.hl27.zrad .p svg', '.hl27 .vo .h{', '.hl27 .vo .h::before')
CSS_HL += '\n' + radky(zakl, '.dole{')
JS_PR = radky(prz, 'function zvuk(', ' Object.defineProperties(', ' el.load=', ' el.pause=', 'function vy_(', 'function boxZnaku(', 'function mez(', 'function tah(')
TV = prz[prz.index('TV=[{j:'):prz.index(',v=0,PL=[]')]
NOTA_SVG = re.search(r"var _SVICKA_NOTA = '(.*?)';", pr['SVICKA']).group(1)
MIRROR = radky(zakl, 'var MIRROR=')

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zlatý proužek a hladina</title><style>
__ZAKLAD__
__CSSHL__
.ap{touch-action:manipulation}.te .tx{text-align:center;text-wrap:pretty}.te .kw{margin:2px 0 14px}.sl>i{min-height:62px}.niz .ap{height:470px}.zr .ap{height:560px}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px}
.hl{position:relative;margin:14px 0 10px}.hl .tv{position:relative}.hl .tv>span{position:absolute;transform:translateX(-50%)}.hl svg,.zrc svg{display:block}
.ap .bt{display:block;width:100%;border:1px solid #D6A85C;color:#FFBF00;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:14px;margin-top:22px}
/* proužek s notou: v klidu nota uprostřed, za hlasu vlevo */
.pr{position:relative;width:264px;max-width:100%;height:54px;margin:0 auto 10px}.pr .c{position:absolute;top:34px;height:1px;left:0;right:0;background:linear-gradient(to right,transparent,rgba(255,191,0,.75) 42%,transparent 42.1%,transparent 57.9%,rgba(255,191,0,.75) 58%,transparent);transition:opacity .4s}
.ap .nt{position:absolute;left:50%;margin-left:-22px;top:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#FFBF00;transition:left .6s cubic-bezier(.3,0,.15,1)}.nt svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.pr .dr{position:absolute;left:44px;top:0;width:212px;height:54px;opacity:0;transition:opacity .5s .25s;cursor:pointer;touch-action:pan-y;overflow:visible}.pr.jede .c{opacity:0}.pr.jede .nt{left:18px}.pr.jede .nt svg{filter:drop-shadow(0 0 3px rgba(255,191,0,.6))}.pr.jede .dr{opacity:1}
/* hladina: kameny se převrátí přes čáru */
.zrc{position:relative;height:430px}.zrc .bl{position:absolute;left:-16px;right:-16px;top:0;height:300px}.zrc .kn{position:absolute;transform-origin:50% 100%}
.zrc .od{position:absolute;-webkit-mask-image:linear-gradient(#000,rgba(0,0,0,.25));mask-image:linear-gradient(#000,rgba(0,0,0,.25));opacity:0}.zrc .od svg{transform:scaleY(-1)}
.zrc .ca{position:absolute;left:50%;width:264px;margin-left:-132px;height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}.zrc .ca::before{content:'';position:absolute;left:0;right:0;top:-34px;height:69px;background:radial-gradient(closest-side,rgba(255,191,0,.5),rgba(255,191,0,.12) 55%,transparent);opacity:.3}
.zrc .kr{position:absolute;border:1.2px solid rgba(240,200,120,.9);border-radius:50%;opacity:0}
.zrc .pod{position:absolute;left:0;right:0;top:0}.zj{text-align:center;font:19px Cinzel,serif;letter-spacing:5px;color:#FFBF00;text-transform:uppercase;margin:0 -5px 14px 0}
.zrc .ve{position:absolute;left:0;right:0;text-align:center;font:italic 17.5px/1.55 Literata,serif;color:#E6E2D8;text-wrap:balance}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Zlatý proužek a hladina</h1>
<p class="uv">Všechno je živé, ťukni v telefonu na notu nebo na tlačítko. Zvuk tu není, běží jen čas, 24 sekund.</p>
<div class="ov" id="o"></div>
<h2>1. Co jde po proužku místo plamínku</h2>
<div class="telefony niz" id="t"></div>
<h2>2. Kameny a hladina</h2>
<p class="uv">Vyber slova a jestli má před textem přijít věta. Potom ťukni na tlačítko pod čtením. Věta je jen u druhé a třetí podoby.</p>
<div class="ov" id="s"></div>
<div class="telefony zr" id="z"></div>
<script>
var D=__D__,VB=__VB__;__LISTA__
__MIRROR__
function vk(n,w){return w*VB[n][3]/VB[n][2]}
var KLID=matchMedia('(prefers-reduced-motion:reduce)').matches,DEL=24,__TV__,v=0,PL=[],NOTA='__NOTA__';
__JSPR__
function pruhy(n){var o='';for(var i=0;i<n;i++)o+='<span class="sd" style="width:'+[100,94,97,62][i%4]+'%"></span>';return o}
__HLADINA__
var NS='http://www.w3.org/2000/svg';
function el(t,a,r){var e=document.createElementNS(NS,t);for(var q in a)e.setAttribute(q,a[q]);if(r)r.appendChild(e);return e}
function hlava(){var q=TV[v],vys=Math.max.apply(null,q.r.map(function(r,i){return q.m[i][1]*q.y+vy_(r,q.w)}));return '<div class="hl"><div class="tv" style="height:'+vys.toFixed(0)+'px">'+q.r.map(function(r,i){return '<span style="left:calc(50% + '+(q.m[i][0]*q.x)+'px);top:'+(q.m[i][1]*q.y)+'px">'+k(r,q.w)+'</span>'}).join('')+'</div></div>'+(v?'':'<p class="na">Kenaz</p><p class="kw">Keeping the Flame</p>')}
function text(i){return v?pruhy(4)+'<br>'+pruhy(i||4):'<p class="tx">'+D.ct.join(' ')+'</p>'}
/* ---- 1. proužek ---- */
var P=[['1. Světlo (vybráno)','Nic navíc: po čáře se posouvá jen jasnější místo a za ním zůstává rozsvícená. Stejné světlo, jaké přejíždí po kameni.'],['2. Tažená runa (záloha)','Po čáře jde sama runa. Ve výkladu se mění podle toho, o které runě Rúnar právě mluví.'],['3. Slunce nad obzorem (záloha)','Čára je obzor. Slunce vyjde vlevo, jde nízko nad ní a na konci hlasu zapadne.'],['4. Vlny na hladině (záloha)','Čára je hladina a hlas ji rozvlní. Když Rúnar mlčí nebo ho zastavíš, je klidná.']];
var Y=34,W=212;
function pruh(d,ap){var a=ap.querySelector('u'),pr=ap.querySelector('.pr'),nt=ap.querySelector('.nt'),dr=ap.querySelector('.dr'),id='g'+d;zvuk(a);
 var de=el('defs',{},dr),gr=el('linearGradient',{id:id,gradientUnits:'userSpaceOnUse',x1:0,x2:W,y1:0,y2:0},de),s=[0,0,0,1].map(function(o,i){return el('stop',{offset:o,'stop-color':'#FFBF00','stop-opacity':[.3,.95,.24,.24][i]},gr)}),rg=el('radialGradient',{id:id+'r'},de);
 [[0,.95],[.35,.45],[1,0]].forEach(function(q){el('stop',{offset:q[0],'stop-color':'#FFBF00','stop-opacity':q[1]},rg)});
 var cp=el('clipPath',{id:id+'c'},de);el('rect',{x:-20,y:-40,width:W+40,height:40+Y},cp);
 var ca=el('path',{fill:'none','stroke-width':1.1,stroke:'url(#'+id+')'},dr),g=el('g',{},dr),runy=TV[v].r;
 if(d===1){el('ellipse',{rx:30,ry:9,fill:'url(#'+id+'r)'},g);el('ellipse',{rx:13,ry:1.1,fill:'#FFF0B8'},g)}
 if(d===2){el('ellipse',{rx:20,ry:18,cy:-13,fill:'url(#'+id+'r)',opacity:.35},g);runy.forEach(function(r){var b=boxZnaku(r),h=22,w=h*b.width/b.height,q=el('svg',{x:(-w/2).toFixed(2),y:-26,width:w.toFixed(2),height:h,viewBox:[b.x,b.y,b.width,b.height].join(' '),overflow:'visible','data-r':1},g);q.innerHTML=document.getElementById('h-'+r).innerHTML;q.style.transition='opacity .35s'})}
 if(d===3){var ob=el('g',{'clip-path':'url(#'+id+'c)'},dr);ob.appendChild(g);el('circle',{r:19,fill:'url(#'+id+'r)',opacity:.75},g);el('circle',{r:6,fill:'#FFCF3F'},g)}
 var bezi=true,sila=0,faze=0,posl=performance.now();
 (function f(){if(!bezi||!a.isConnected)return;var t=performance.now(),dt=Math.min(.05,(t-posl)/1000),p=a.currentTime/DEL,x=p*W,cl=a.paused||KLID?0:1;posl=t;faze+=dt;sila+=((cl?.35+.65*Math.abs(Math.sin(faze*2.3)*Math.sin(faze*5.1+1)):0)-sila)*Math.min(1,dt*7);
  s[1].setAttribute('offset',p);s[2].setAttribute('offset',Math.min(1,p+.004));
  if(d===4){var o='';for(var i=0;i<=106;i++){var X=i*2,u=(X-x)/38,ob_=Math.exp(-u*u)*Math.min(1,X/14,(W-X)/14);o+=(i?'L':'M')+X+','+(Y+sila*8.5*ob_*Math.sin(X*.34-faze*8)).toFixed(2)}ca.setAttribute('d',o);ca.setAttribute('stroke-width',1.3)}
  else ca.setAttribute('d','M0,'+Y+' L'+W+','+(Y+.01));
  g.setAttribute('transform','translate('+x.toFixed(2)+','+(d===3?Y+7-31*Math.sin(Math.PI*p):Y).toFixed(2)+')');
  if(d===2){var j=Math.min(runy.length-1,Math.floor(p*runy.length));[].forEach.call(g.querySelectorAll('[data-r]'),function(q,i){q.style.opacity=i===j?1:0})}
  requestAnimationFrame(f)})();PL.push(function(){bezi=false});
 nt.onclick=function(){if(!a.paused){a.pause();return}[].forEach.call(document.querySelectorAll('#t u'),function(q){if(q!==a&&q.pause)q.pause()});a.play()};
 a.addEventListener('play',function(){pr.classList.add('jede')});a.addEventListener('ended',function(){setTimeout(function(){if(a.paused){pr.classList.remove('jede');setTimeout(function(){if(a.paused)a.currentTime=0},500)}},1300)});
 tah(dr,a,function(){return pr.classList.contains('jede')},function(e){var r=dr.getBoundingClientRect();return mez((e.clientX-r.left)/r.width)})}
/* ---- 2. hladina ---- */
var SL=[['SEE THE REFLECTION','The Reflection'],['SEE THE REFLECTION','The Mirror'],['LOOK INTO THE MIRROR','The Mirror']],sl=0,veta=0,VETA='Still water shows what stands above it.';
var Z=[['A. Spadnou do vody (platí)','Kameny spadnou do vody a zmizí.'],['B. Převrátí se a zůstanou (záloha)','Kameny se přetočí přes čáru a pod ní zůstane odraz ve tvaru výkladu. Text je až pod ním.'],['C. Převrátí se a stane se z nich text (záloha)','Odraz ve tvaru výkladu je chvíli vidět a na jeho místě se objeví text. Zůstane jen zlatá čára a slova.']];
function cteni(i){var ap=document.querySelectorAll('#z .ap')[i];ap.innerHTML=lista('RUNE READING',1,1)+'<div class="te">'+hlava()+(v?pruhy(8):text())+'<button class="bt">'+SL[sl][0]+'</button></div>';ap.querySelector('.bt').onclick=function(){zrc(i)};ap.querySelector('.zp').onclick=function(){cteni(i)}}
function an(e,kf,ms,od,kr){return e.animate(kf,{duration:KLID?1:ms,delay:KLID?0:od||0,easing:kr||'cubic-bezier(.3,0,.15,1)',fill:'both'})}
function zrc(i){var ap=document.querySelectorAll('#z .ap')[i],te=ap.querySelector('.te');
 if(!i){te.innerHTML='<div class="hl27 zrad">'+hladina({zr:1,tvar:v===2?3:v,rada:1}).replace('>The Reflection<','>'+SL[sl][1]+'<')+'</div>';te.scrollTop=0;return}
 var q=TVARY27[v===2?3:v],m=q.r.length,uz=Math.min(1,te.clientWidth/360),w=(m===1?64:m===3?56:40)*uz,dx=(m===3?98:47)*uz,KX=(m===7?84:98)*uz,KY=(m===7?52:0)*uz,vys=Math.max.apply(null,q.r.map(function(r){return vk(r,w)})),L=Math.round(vys+16),F=56,nej=Math.max.apply(null,q.m.map(function(b){return b[1]}))*KY;
 var h='<div class="zrc"><div class="bl">'+q.r.map(function(r,j){var x=(j-(m-1)/2)*dx-w/2,H=vk(r,w);return '<div class="kn" style="left:calc(50% + '+x.toFixed(1)+'px);top:'+(L-4-H).toFixed(1)+'px;height:'+(H+4).toFixed(1)+'px">'+k(r,w)+'</div><div class="od" style="left:calc(50% + '+x.toFixed(1)+'px);top:'+(L+4)+'px">'+k(r,w)+'</div><i class="kr" style="left:calc(50% + '+(x+w/2-w*1.1).toFixed(1)+'px);top:'+(L-w*.17).toFixed(1)+'px;width:'+(w*2.2)+'px;height:'+(w*.34).toFixed(1)+'px"></i>'}).join('')+'<i class="ca" style="top:'+L+'px"></i></div>'
  +(veta?'<p class="ve" style="top:'+(L+26)+'px">'+VETA+'</p>':'')+'<div class="pod"><p class="zj">'+SL[sl][1]+'</p>'+(v?'<div class="zt">'+pruhy(4)+'</div>':'<p class="tx zt">'+MIRROR.map(function(x){return '<span>'+x+' </span>'}).join('')+'</p>')+'</div></div>';
 te.innerHTML=h;te.scrollTop=0;var $=function(s){return [].slice.call(te.querySelectorAll(s))},zac=veta?3000:900,krok=m>1?(m===3?260:155):0,ot=620,kon=zac+krok*(m-1)+ot;
 an($('.ca')[0],[{transform:'scaleX(.1)',opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],800,100);
 if(veta){var ve=$('.ve')[0];ve.animate([{opacity:0},{opacity:1}],{duration:KLID?1:700,delay:KLID?0:500,fill:'both'});setTimeout(function(){an(ve,[{opacity:1},{opacity:0}],350)},KLID?1800:zac-250)}
 $('.kn').forEach(function(e,j){var o=$('.od')[j],t=zac+j*krok;an(e,[{transform:'scaleY(1)',opacity:1},{transform:'scaleY(0)',opacity:.9}],ot/2,t,'cubic-bezier(.5,0,.9,.6)');o.style.transformOrigin='50% -4px';var px=m===1?0:q.m[j][0]*KX-(j-(m-1)/2)*dx,py=q.m[j][1]*KY,pl=m===7?1500:ot*1.1,ka=m===7?.38:.7;an(o,[{transform:'translate(0,0) scaleY(0)',opacity:.75,easing:'cubic-bezier(.1,.5,.3,1)'},{transform:'translate(0,0) scaleY(1.05)',opacity:.6,offset:ka,easing:'cubic-bezier(.4,0,.2,1)'},{transform:'translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px) scaleY(1)',opacity:.55}],pl,t+ot/2,'linear');an($('.kr')[j],[{transform:'scale(.2)',opacity:0},{opacity:.8,offset:.15},{transform:'none',opacity:0}],1200,t+ot/2-60,'cubic-bezier(.1,.5,.3,1)')});
 var ven=kon+(m===7?850:0)+(i===2?1150:750),pod=$('.pod')[0],kam=F+(i===2?30:nej+vys+30);pod.style.top=kam+'px';
 te.firstChild.style.height=(kam+(i===2?300:310))+'px';an($('.bl')[0],[{transform:'none'},{transform:'translateY('+(F-L)+'px)'}],620,ven-200);
 if(i===2)$('.od').forEach(function(o,j){setTimeout(function(){o.animate([{opacity:.55,filter:'blur(0)'},{opacity:0,filter:'blur(7px)'}],{duration:KLID?1:900,fill:'both'})},KLID?900:ven+j*40)});
 an($('.zj')[0],[{opacity:0},{opacity:1}],700,ven+(i===2?450:350),'ease');
 $(v?'.zt':'.zt span').forEach(function(e,j){an(e,[{opacity:0},{opacity:1}],700,ven+(i===2?800:700)+j*550,'ease')})}
/* ---- */
function kresli(){PL.forEach(function(p){p()});PL=[];
 document.getElementById('o').innerHTML=TV.map(function(q,i){return '<button data-v="'+i+'" class="'+(v===i?'on':'')+'">'+q.j.replace(' (nejširší)','')+'</button>'}).join('');
 document.getElementById('t').innerHTML=P.map(function(p,i){return '<div class="sl"><b>'+p[0]+'</b><i>'+p[1]+'</i><div class="ap">'+lista('RUNE READING',1,1)+'<div class="te">'+hlava()+'<div class="pr"><u class="c"></u><svg class="dr" viewBox="0 0 212 54" role="slider" tabindex="0" aria-label="Recording"></svg><button class="nt" aria-label="Listen to Rúnar">'+NOTA+'</button><u hidden></u></div>'+text()+'</div></div></div>'}).join('');
 [].forEach.call(document.querySelectorAll('#t .ap'),function(ap,i){ap.querySelector('.c').outerHTML='<b class="c"></b>';pruh(i+1,ap)});slova()}
function slova(){document.getElementById('s').innerHTML=SL.map(function(q,i){return '<button data-s="'+i+'" class="'+(sl===i?'on':'')+'">'+q[0]+' → '+q[1]+'</button>'}).join('')+'<button data-w="1" class="'+(veta?'on':'')+'">S větou</button><button data-w="0" class="'+(veta?'':'on')+'">Bez věty</button><button data-p="1">Přehrát všechny tři</button>';
 if(!document.getElementById('z').innerHTML)document.getElementById('z').innerHTML=Z.map(function(p){return '<div class="sl"><b>'+p[0]+'</b><i>'+p[1]+'</i><div class="ap"></div></div>'}).join('');[0,1,2].forEach(cteni)}
document.getElementById('o').onclick=function(e){var b=e.target.closest('button');if(b){v=+b.dataset.v;kresli()}};
document.getElementById('s').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.p){[0,1,2].forEach(zrc);return}if(b.dataset.s)sl=+b.dataset.s;else veta=+b.dataset.w;slova()};
kresli();
</script></body></html>'''
for a, b in (('__CSSHL__', CSS_HL), ('__JSPR__', JS_PR), ('__TV__', TV), ('__NOTA__', NOTA_SVG), ('__MIRROR__', MIRROR), ('__HLADINA__', sf['HLADINA'])):
    assert a in STRANKA, a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2026-12-30-prouzek-a-hladina.html', STRANKA)
