# Živý náhled 4: kámen se po načtení promění v text čtení; ve výkladu se runy rozejdou na svá místa a při čekání spolu mluví.
# Owner 2027-01-01: „jak by to mohlo vypadat kdyby se runa jako kamen po nacteni textu rozlozila na text toho cteni? jake jsou moznosti. pro spredy
# kdyby kazdy kamen runy sel na svoje misto kde je v textu a taky se zmenil na text … asi by runy mohli taky mirne dychat. u spreadu by ta probihajici
# carakolem kamene kohla byt jako komunikace mezi runami.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka4.py
# Pravidla, která podoby drží: text se jen odkrývá, řádky se nehýbou (rozhrani-v2, „text in the middle“); kámen nahoře po proměně zase stojí, protože
# se na něj ťuká pro význam (rozhrani-v4, W-26) a za hlasu svítí; při omezeném pohybu se text prostě objeví.
# Text jedné runy = hotové čtení Kenazu z appky (SFERY_VETY); texty ve výkladech jsou jen výplň z popisů v Kolekci, výklad V4 napsaný není. UI v EN.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
TRETI = os.path.join(TADY, 'stranka3.py')
z = io.open(TRETI, encoding='utf-8').read()
q = {'__file__': TRETI, '__name__': 'treti'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], TRETI, 'exec'), q)
n, p = q['n'], q['p']
JS = r"""const cp=require('child_process');const c=cp.execFileSync('git',['show','HEAD:v2/runar-character.js'],{encoding:'utf8',maxBuffer:1<<27});
const i=c.indexOf('var SFERY_VETY = {');const V=new Function(c.slice(i,c.indexOf(String.fromCharCode(10)+'};',i)+3)+';return SFERY_VETY')();
const k=Object.keys(V.Kenaz)[0],x=V.Kenaz[k];const f=a=>Array.isArray(a)?a[0]:a;const r=c.split(String.fromCharCode(10)).find(l=>l.includes("['Kenaz', ")&&l.includes("'"+k+"']"));const v1=new Function('return '+r.trim().replace(/,$/,''))()[3];console.log(JSON.stringify({t:[v1,x.v2,x.v3,x.v4].map(f)}))"""
VETY = json.loads(subprocess.run(['node', '-e', JS], cwd=n.get('REPO') or os.path.join(TADY, '..', '..', '..'), capture_output=True, encoding='utf-8', check=True).stdout)
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kámen se promění v text</title><style>
__ZAKLAD__
__CSS__
__CSS2__
__VT__
.str .ap{height:640px}.te{scrollbar-width:none}.te::-webkit-scrollbar{display:none}
.ob2{position:relative;min-height:100%;padding-bottom:40px}
.vrs{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3}
.hl .ka,.vt .ka{transition:opacity .5s}
.cek{position:absolute;left:0;right:0;transition:opacity .35s}.hs{font:italic 15px/1.55 Literata,Georgia,serif;color:#8ba5c0;text-align:center;max-width:300px;margin:12px auto 0}
.cist{margin-top:24px}.cist .w{opacity:0;transition:opacity .5s,color 1.1s;color:#FFBF00}.cist .w.on{opacity:1;color:#E9E4D6}
.te .cist .tx{margin:0 0 14px}
.dych{animation:dk 3.4s ease-in-out infinite}@keyframes dk{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
.vt{--vt-c:54px;--vt-m:24px;margin-top:26px}.vt-yggdrasil{--vt-c:42px;--vt-m:17px}
.ka.klid .sb path{opacity:0;animation:none}.ka.ted .sb path{stroke-width:.5;animation:ote2 1.15s ease-in-out both}
.ka.otisk{opacity:.2}
.cast{position:relative;margin-top:26px}.cast .mes{opacity:0;transition:opacity .6s}.cast.on .mes{opacity:1}.cast .mi2{display:block;text-align:center;font:10.5px/16px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1;margin:-6px 0 8px;opacity:0;transition:opacity .6s}.cast.on .mi2{opacity:1}
.klon{position:absolute;left:0;top:0;z-index:2;transition:transform .9s cubic-bezier(.45,.05,.25,1),opacity .18s}
@media(prefers-reduced-motion:reduce){.dych,.ka .sb path{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Kámen se promění v text</h1>
<p class="uv">Každý telefon nejdřív čeká. Text přijde tlačítkem, nebo ťukni na jeden telefon a přehraje se jen ten. Kameny při čekání mírně dýchají, potom stojí.</p>
<h2>1. Jedna runa, tři možnosti</h2>
<div class="ov"><button data-g="t1" data-a="text">Text přišel</button><button data-g="t1" data-a="cek">Znovu čekat</button></div>
<div class="telefony str" id="t1"></div>
<h2>2. Výklady: runy spolu mluví, pak se rozejdou na svá místa</h2>
<p class="uv">Při čekání přeskakuje světlo mezi runami, které k sobě patří. Pak jde každý kámen ke své části a rozvine se do ní. Části níž se promění, až k nim dojedeš. Texty ve výkladech jsou jen výplň.</p>
<div class="ov"><button data-g="t2" data-a="text">Text přišel</button><button data-g="t2" data-a="cek">Znovu čekat</button></div>
<div class="telefony str" id="t2"></div>
<script>
var D=__D__,VB=__VB__,OB=__OB__,DNY=__DNY__,VETY=__VETY__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
__POM__
var NSV='http://www.w3.org/2000/svg',KLID=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tel(id,nazev,popis,obsah){return '<div class="sl"><b>'+nazev+'</b><i>'+popis+'</i><div class="ap" id="'+id+'">'+obsah+'</div></div>'}
function ka(r,w,tr){return '<span class="ka '+(tr||'')+'" data-r="'+r+'">'+k(r,w)+'<svg class="sb" viewBox="'+VB[r].join(' ')+'" aria-hidden="true">'+OB[r]+'</svg></span>'}
function slova(t){return t.split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ')}
var CEK='<div class="cek"><p class="ce">THE STONES SPEAK IN SILENCE…</p><p class="hs">Rúnar speaks in images — the rune lives inside the image.</p></div>';
var LAYER='<svg class="vrs" aria-hidden="true"></svg>';
function jedna(){return lista('READING')+'<div class="te"><div class="ob2"><div class="hl" style="margin-top:20px">'+ka('Kenaz',92,'porad dych')+'<p class="na">Kenaz</p></div>'+CEK+'<div class="cist">'+VETY.map(function(v){return '<p class="tx">'+slova(v)+'</p>'}).join('')+'</div>'+LAYER+'</div></div>'}
/* pořadí světla: kdo s kým mluví, podle tvaru výkladu */
var VYK={norns:{w:54,n:'NORNS',m:['Past','Present','Future'],r:['Kenaz','Othila','Tiwaz'],c:[0,1,2,1]},
 kriz:{w:54,n:'COMPASS',m:['Centre','Above','Below','Behind','Ahead'],r:['Gebo','Jera','Isa','Raidho','Algiz'],c:[0,1,0,4,0,2,0,3]},
 yggdrasil:{w:42,n:'YGGDRASIL',m:['1','2','3','4','5','6','7','8','9'],r:['Fehu','Uruz','Ansuz','Wunjo','Perth','Sowilo','Berkana','Laguz','Dagaz'],c:[0,1,3,5,6,8,6,7,4,2]}};
function vyk(m){var v=VYK[m];return lista(v.n)+'<div class="te"><div class="ob2"><div class="vt vt-'+m+'">'+v.r.map(function(r,i){return '<span class="vt-p vt-p'+(i+1)+'">'+ka(r,v.w,'klid dych')+'</span>'}).join('')+'</div>'+CEK+'<div class="cist">'+v.r.map(function(r,i){return '<div class="cast" data-i="'+i+'"><div class="mes">'+r+'</div>'+(m==='yggdrasil'?'':'<span class="mi2">'+v.m[i]+'</span>')+'<p class="tx">'+slova(R[r].t[2])+'</p></div>'}).join('')+'</div>'+LAYER+'</div></div>'}
e('t1').innerHTML=tel('pA','A. Rozvine se do řádků','Obrys kamene se rozvine do zlatých čar a z každé čáry vystoupí jeden řádek textu.',jedna())
 +tel('pB','B. Rozpadne se na prach','Kámen se rozsype na zlatý prach, prach doletí na svá místa a složí slova.',jedna())
 +tel('pC','C. Světlo text napíše','Kámen zůstane celý. Světlo, které ho obíhalo, seběhne dolů a řádek po řádku text rozsvítí.',jedna());
e('t2').innerHTML=tel('vN','Norns','Minulost mluví s přítomností a ta s budoucností.',vyk('norns'))+tel('vK','Compass','Všechny čtyři strany mluví se středem.',vyk('kriz'))+tel('vY','Yggdrasil','Světlo obejde celý strom po sousedech.',vyk('yggdrasil'));

/* ---- společné ---- */
var BEH={};   // číslo běhu telefonu: starý běh po novém ťuknutí skončí
function ted(id,b){return BEH[id]===b}
function cas(ms){return new Promise(function(r){setTimeout(r,ms)})}
function snimky(ms,f){return new Promise(function(hot){var s=performance.now();(function t(c){var x=Math.min(1,Math.max(0,(c-s)/ms));f(x);x<1?requestAnimationFrame(t):hot()})(s)})}
function mez(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function poc(ap){var r=ap.querySelector('.ob2').getBoundingClientRect();return{x:r.left,y:r.top}}
function body(kam,N,ap){var c=kam.querySelector('.sb path'),L=c.getTotalLength(),m=c.getScreenCTM(),o=poc(ap),v=[];for(var i=0;i<=N;i++){var b=c.getPointAtLength(L*i/N).matrixTransform(m);v.push([b.x-o.x,b.y-o.y])}return v}
function radky(kde,ap){var o=poc(ap),v=[],posl=null;[].forEach.call(kde.querySelectorAll('.w'),function(w){var r=w.getBoundingClientRect();if(!posl||Math.abs(r.top-posl.t)>6){posl={t:r.top,x1:r.left-o.x,x2:0,y:r.bottom-o.y-3,w:[]};v.push(posl)}posl.x2=r.right-o.x;posl.w.push(w)});return v}
function prvek(ap,jm,at){var x=document.createElementNS(NSV,jm);for(var a in at)x.setAttribute(a,at[a]);ap.querySelector('.vrs').appendChild(x);return x}
function rozsvit(r,po){r.w.forEach(function(w,i){setTimeout(function(){w.classList.add('on')},(po||0)*i)})}

/* A: obrys → řádky */
async function rozvin(ap,id,b,kam,kde){var ra=radky(kde,ap),K=26,bo=body(kam,ra.length*K,ap);kam.style.opacity=0;
 await Promise.all(ra.map(async function(r,i){var z=bo.slice(i*K,(i+1)*K+1);if(z[0][0]>z[K][0])z.reverse();
  var c=prvek(ap,'polyline',{fill:'none',stroke:'#FFBF00','stroke-width':1.6,'stroke-linecap':'round',style:'filter:drop-shadow(0 0 3px rgba(255,191,0,.7))'});
  c.setAttribute('points',z.join(' '));await cas(i*75);
  await snimky(950,function(x){var m=mez(x),pr=Math.sin(Math.PI*x)*10;c.setAttribute('points',z.map(function(q,j){var cx=r.x1+(r.x2-r.x1)*j/K;return [q[0]+(cx-q[0])*m,q[1]+(r.y-q[1])*m+pr*Math.sin(j/K*Math.PI*2)]}).join(' '))});
  if(ted(id,b))rozsvit(r,18);await snimky(900,function(x){c.style.opacity=1-x});c.remove()}))}
/* B: prach */
async function prach(ap,id,b,kam,kde){var ra=radky(kde,ap),sl=[];ra.forEach(function(r){r.w.forEach(function(w){var q=w.getBoundingClientRect(),o=poc(ap);sl.push({w:w,x:q.left-o.x,y:q.top-o.y,s:q.width,v:q.height})})});
 var bo=body(kam,160,ap),st=bo.reduce(function(a,q){return[a[0]+q[0]/bo.length,a[1]+q[1]/bo.length]},[0,0]),ob=ap.querySelector('.ob2'),cv=document.createElement('canvas'),dp=devicePixelRatio||1;
 cv.className='vrs';cv.width=ob.offsetWidth*dp;cv.height=ob.offsetHeight*dp;ob.appendChild(cv);var g=cv.getContext('2d');g.scale(dp,dp);
 var N=Math.max(420,sl.length*7),z=[];for(var i=0;i<N;i++){var q=bo[Math.floor(Math.random()*bo.length)],d=Math.random()<.6?1:Math.sqrt(Math.random()),s=Math.floor(i/N*sl.length),w=sl[s];
  z.push({a:[st[0]+(q[0]-st[0])*d,st[1]+(q[1]-st[1])*d],c:[w.x+Math.random()*w.s,w.y+w.v*(.3+.45*Math.random())],od:.05+.42*s/sl.length+Math.random()*.1,k:(Math.random()-.5)*90,r:.5+Math.random()*.9})}
 kam.style.opacity=0;var hot={};
 await snimky(2600,function(x){g.clearRect(0,0,cv.width,cv.height);z.forEach(function(q,i){var t=Math.min(1,Math.max(0,(x-q.od)/.42)),m=mez(t),f=Math.sin(Math.PI*m);
   var X=q.a[0]+(q.c[0]-q.a[0])*m+q.k*f*.6,Y=q.a[1]+(q.c[1]-q.a[1])*m-14*f+(t===0?Math.sin(x*40+i)*.6:0);g.globalAlpha=t===1?Math.max(0,1-(x-q.od-.42)/.12):.95;g.fillStyle=i%3?'#FFBF00':'#FFF0B8';g.beginPath();g.arc(X,Y,q.r,0,7);g.fill();
   if(t>.93){var s=Math.floor(i/z.length*sl.length);if(!hot[s]){hot[s]=1;if(ted(id,b))sl[s].w.classList.add('on')}}})});cv.remove()}
/* C: světlo seběhne a píše */
async function pis(ap,id,b,kam,kde){var ra=radky(kde,ap),bo=body(kam,40,ap),dno=bo.reduce(function(a,q){return q[1]>a[1]?q:a});kam.classList.remove('porad');
 var s=prvek(ap,'ellipse',{rx:16,ry:2.2,fill:'#FFF0B8',style:'filter:drop-shadow(0 0 6px #FFBF00)'}),od=dno;
 async function jdi(c,ms){var a=od;await snimky(ms,function(x){var m=mez(x);s.setAttribute('cx',a[0]+(c[0]-a[0])*m);s.setAttribute('cy',a[1]+(c[1]-a[1])*m)});od=c}
 await jdi([ra[0].x1,ra[0].y],520);
 for(var i=0;i<ra.length&&ted(id,b);i++){var r=ra[i],o=poc(ap);r.w.forEach(function(w){var q=(w.getBoundingClientRect().left-o.x-r.x1)/(r.x2-r.x1);setTimeout(function(){if(ted(id,b))w.classList.add('on')},q*330)});
  await snimky(340,function(x){s.setAttribute('cx',r.x1+(r.x2-r.x1)*x);s.setAttribute('cy',r.y)});od=[r.x2,r.y];if(ra[i+1]){s.style.opacity=0;od=[ra[i+1].x1,ra[i+1].y];await cas(45);s.style.opacity=1}}
 await snimky(400,function(x){s.style.opacity=1-x});s.remove()}

/* ---- stavy telefonu ---- */
function uklid(ap){ap.querySelector('.vrs').innerHTML='';[].forEach.call(ap.querySelectorAll('canvas,.klon'),function(x){x.remove()});[].forEach.call(ap.querySelectorAll('.on'),function(x){x.classList.remove('on')});ap.querySelector('.te').scrollTop=0;ap.querySelector('.cek').style.opacity=1;if(ap._io)ap._io.disconnect();
 [].forEach.call(ap.querySelectorAll('.ka'),function(x){x.style.opacity='';x.classList.remove('otisk','ted');x.classList.add('dych')})}
function cekej1(id){var ap=e(id);BEH[id]=(BEH[id]||0)+1;uklid(ap);ap.querySelector('.ka').classList.add('porad')}
async function text1(id,f){var ap=e(id);cekej1(id);var b=BEH[id],kam=ap.querySelector('.ka');ap.querySelector('.cek').style.opacity=0;kam.classList.remove('dych');
 if(KLID){kam.classList.remove('porad');[].forEach.call(ap.querySelectorAll('.w'),function(w){w.classList.add('on')});return}
 await cas(300);if(!ted(id,b))return;await f(ap,id,b,kam,ap.querySelector('.cist'));if(ted(id,b)){kam.classList.remove('porad');kam.style.opacity=1}}
/* výklad: světlo oběhne kámen a po vlákně přeskočí k tomu, s kým mluví */
async function mluv(id,m){var ap=e(id);BEH[id]=(BEH[id]||0)+1;var b=BEH[id];uklid(ap);if(KLID)return;var ks=ap.querySelectorAll('.vt .ka'),c=VYK[m].c;
 [].forEach.call(ks,function(x,i){x.style.animationDelay=(-i*.55)+'s'});
 for(var i=0;ted(id,b);i++){var a=ks[c[i%c.length]],d=ks[c[(i+1)%c.length]];a.classList.add('ted');await cas(900);if(!ted(id,b))return;
  var o=poc(ap),p1=a.getBoundingClientRect(),p2=d.getBoundingClientRect(),A=[p1.left+p1.width/2-o.x,p1.top+p1.height/2-o.y],B=[p2.left+p2.width/2-o.x,p2.top+p2.height/2-o.y],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);
  var kr=function(r){return Math.min(r.width/2/Math.max(.001,Math.abs(dx/L)),r.height/2/Math.max(.001,Math.abs(dy/L)))+1},s=kr(p1),t=L-kr(p2),X=function(u){return[A[0]+dx/L*u,A[1]+dy/L*u]},u1=X(s),u2=X(t);
  var v=prvek(ap,'line',{x1:u1[0],y1:u1[1],x2:u2[0],y2:u2[1],stroke:'rgba(255,191,0,.55)','stroke-width':1}),j=prvek(ap,'circle',{r:2.6,fill:'#FFF0B8',style:'filter:drop-shadow(0 0 5px #FFBF00)'});
  await snimky(420,function(x){var q=X(s+(t-s)*mez(x));j.setAttribute('cx',q[0]);j.setAttribute('cy',q[1]);v.style.opacity=Math.sin(Math.PI*Math.min(1,x+.2))});j.remove();a.classList.remove('ted');(function(v){snimky(700,function(x){v.style.opacity=.6*(1-x)}).then(function(){v.remove()})})(v)}}
async function textV(id,m){var ap=e(id);BEH[id]=(BEH[id]||0)+1;var b=BEH[id];uklid(ap);ap.querySelector('.cek').style.opacity=0;var ks=ap.querySelectorAll('.vt .ka'),ca=ap.querySelectorAll('.cast'),ob=ap.querySelector('.ob2');
 [].forEach.call(ks,function(x){x.classList.remove('dych');x.style.animationDelay=''});
 if(KLID){[].forEach.call(ap.querySelectorAll('.w,.cast'),function(w){w.classList.add('on')});return}
 await cas(300);if(!ted(id,b))return;var o=poc(ap),kl=[];
 [].forEach.call(ks,function(x,i){var r=x.getBoundingClientRect(),t=ca[i].querySelector('.tx').getBoundingClientRect(),c=x.cloneNode(true);c.className='ka klid klon';c.style.transform='translate('+(r.left-o.x)+'px,'+(r.top-o.y)+'px)';ob.appendChild(c);kl.push(c);x.classList.add('otisk');
  c.getBoundingClientRect();setTimeout(function(){c.style.transform='translate('+(t.left+t.width/2-r.width/2-o.x)+'px,'+(t.top+t.height/2-r.height/2-o.y)+'px)'},i*170)});
 await cas(950);if(!ted(id,b))return;var fr=Promise.resolve();
 ap._io=new IntersectionObserver(function(z){z.sort(function(x,y){return x.target.dataset.i-y.target.dataset.i}).forEach(function(x){if(!x.isIntersecting)return;ap._io.unobserve(x.target);var i=+x.target.dataset.i;
   fr=fr.then(async function(){await cas(260);if(!ted(id,b))return;x.target.classList.add('on');rozvin(ap,id,b,kl[i],x.target.querySelector('.tx')).then(function(){kl[i].remove();if(ted(id,b))ks[i].classList.remove('otisk')})})})},{root:ap.querySelector('.te'),threshold:.45});
 [].forEach.call(ca,function(x){ap._io.observe(x)})}
var J={pA:rozvin,pB:prach,pC:pis},V={vN:'norns',vK:'kriz',vY:'yggdrasil'};
function akce(g,a){if(g==='t1')for(var i in J)a==='text'?text1(i,J[i]):cekej1(i);else for(var v in V)a==='text'?textV(v,V[v]):mluv(v,V[v])}
document.addEventListener('click',function(x){var b=x.target.closest('[data-a]');if(b)return akce(b.dataset.g,b.dataset.a);var t=x.target.closest('.ap');if(!t)return;J[t.id]?text1(t.id,J[t.id]):textV(t.id,V[t.id])});
document.fonts.ready.then(function(){akce('t1','cek');akce('t2','cek')});
</script></body></html>'''
for a, b in (('__CSS__', p['CSS']), ('__CSS2__', q['CSS2']), ('__VT__', q['VT']), ('__POM__', p['POM']), ('__OB__', json.dumps(p['OB'])), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False)), ('__VETY__', json.dumps(VETY['t'], ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-kamen-se-promeni-v-text.html', STRANKA)
