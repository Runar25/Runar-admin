# Živý náhled 5: text se vypíše ze zlaté do bílé; kameny výkladu dojdou na svá místa, zmizí a čekají schované v liště nahoře; stejně i oba návody.
# Owner 2027-01-01 (W-59, W-60): „svetlo se nepresune k textu, ale zmizi z runy a objevi se a pise text. ale nebude to ta vodorovna cara. nechame jen
# text text. postupne se objevovanat to ze zacina ze zlate a prechazi na bilou se mi libi. neco na zpusob co mame ted.“ · „libi se mi jak se runy posunou
# do svych pozic … pak by jen meli zmizet a text vypat jako u single … kamney by se mohli zasunout do panelu nahoru. tak jak mame hlas a zustane jen popis
# ze se sipkou na rozbaleni … ale text se neposouva. kamney vysuvou a zasunout s krizkem jak u hlasu … tak by jsme mohli udelat i how a reading works
# a before we begin.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka5.py
# Lišta a pruh hlasu = .nota-pruh (v2/runar-reader.css), dnešní návod = #navod (v2/runar-reader.html), texty návodu = UI_TEXT. Texty výkladů jsou výplň
# z Kolekce. UI v EN; popisek SHOW THE RUNES je nový a neschválený.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
CTVRTA = os.path.join(TADY, 'stranka4.py')
z = io.open(CTVRTA, encoding='utf-8').read()
q = {'__file__': CTVRTA, '__name__': 'ctvrta'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], CTVRTA, 'exec'), q)
n, p = q['n'], q['p']
JS = r"""const cp=require('child_process');const g=cp.execFileSync('git',['show','HEAD:v2/runar-translations.js'],{encoding:'utf8',maxBuffer:1<<27});
const U=new Function(g+';return UI_TEXT')();const f=u=>({g:u.guide_title,gl:u.guide_lines,b:u.reader_card1_lbl,r:u.ritual_text});console.log(JSON.stringify({en:f(U.en),is:f(U.is)}))"""
UI = json.loads(subprocess.run(['node', '-e', JS], cwd=os.path.join(TADY, '..', '..', '..'), capture_output=True, encoding='utf-8', check=True).stdout)
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Text se vypíše, kameny a návody čekají v liště</title><style>
__ZAKLAD__
__CSS__
__CSS2__
__VT__
.str .ap{height:640px}.te{scrollbar-width:none}.te::-webkit-scrollbar{display:none}
.ob2{position:relative;min-height:100%;padding-bottom:40px}
.cek{position:absolute;left:0;right:0;transition:opacity .35s}.hs{font:italic 15px/1.55 Literata,Georgia,serif;color:#8ba5c0;text-align:center;max-width:300px;margin:12px auto 0}
.cist .tx{margin:0 0 14px}.w{opacity:0;color:#FFBF00;text-shadow:0 0 9px rgba(255,191,0,.75);transition:opacity .28s ease-out}
.w.on{opacity:1;color:#F2F5F7;text-shadow:0 0 0 rgba(255,191,0,0);transition:opacity .28s ease-out,color 1.5s ease-in .15s,text-shadow 1.1s ease-in .1s}
.dych{animation:dk 3.4s ease-in-out infinite}@keyframes dk{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
.ka .sb{transition:opacity .45s}.ka.dosvit .sb{opacity:0}
.tvar{position:absolute;left:0;right:0;top:44px}.tvar.pryc{display:none}.vt{--vt-c:54px;--vt-m:22px;margin:0 auto}.vt-yggdrasil{--vt-c:42px;--vt-m:15px}
.ka.klid .sb path{opacity:0;animation:none}.ka.ted .sb path{stroke-width:.5;animation:ote2 1.15s ease-in-out both}
.vrs{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3}
.klon{position:absolute;left:0;top:0;z-index:2;transition:transform 1s cubic-bezier(.45,.05,.25,1),opacity .45s}
.cast{margin-top:26px}.cast .mes{opacity:0;transition:opacity .7s}.cast.jm .mes{opacity:1}.cast .mi2{display:block;text-align:center;font:10.5px/16px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1;margin:-6px 0 8px;opacity:0;transition:opacity .7s}.cast.jm .mi2{opacity:1}
.hlas{opacity:0;transition:opacity .6s;pointer-events:none}.hlas.on{opacity:1;pointer-events:auto}
/* lišta se schovanými věcmi: řádek popisků pod názvem obrazovky, panel vyjede zpod něj a text pod ním stojí */
.sch{position:absolute;left:0;right:0;top:74px;height:34px;z-index:6;display:flex;justify-content:center;gap:22px;background:#080b12;border-bottom:1px solid rgba(255,191,0,.16);transform:translateY(-100%);transition:transform .34s cubic-bezier(.2,.7,.2,1),top .34s cubic-bezier(.2,.7,.2,1)}
.li,.nv{z-index:8}.li{position:relative}.sch.ven{transform:none}.ap .sch button{height:34px;padding:0 4px;font:10.5px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00;white-space:nowrap}
.sch button u{display:inline-block;text-decoration:none;margin-left:6px;transition:transform .3s}.sch button[aria-expanded=true] u{transform:rotate(180deg)}
.sch.bli button{animation:bl 1.3s ease-out}@keyframes bl{0%{color:#FFBF00;text-shadow:none}35%{color:#FFF3C4;text-shadow:0 0 12px #FFBF00}100%{color:#FFBF00;text-shadow:none}}
.pan{position:absolute;left:0;right:0;top:108px;z-index:5;background:#0a0e17;border-bottom:1px solid rgba(255,191,0,.3);box-shadow:0 16px 30px rgba(0,0,0,.6);padding:22px 20px 24px;transform:translateY(calc(-100% - 40px));visibility:hidden;transition:transform .38s cubic-bezier(.2,.7,.2,1),visibility 0s .38s,top .34s}
.pan.ven{transform:none;visibility:visible;transition:transform .38s cubic-bezier(.2,.7,.2,1),top .34s}.pan .vt{--vt-c:46px;--vt-m:10px}.pan .vt-yggdrasil{--vt-c:38px;--vt-m:8px}
.ap .pan .kz{position:absolute;right:0;top:0;width:46px;height:46px;color:#D6A85C;font-size:19px}
.bok .kd{display:flex;justify-content:space-between;align-items:center;font:11px Cinzel,serif;color:#D6A85C;margin:0 -12px}.ap .bok .kd button{width:44px;height:44px;font-size:22px;color:#FFBF00}
.pan p.nvt{font:17px/1.6 Literata,serif;color:#F2F5F7;margin:0 24px 12px 0}.pan .kd{display:flex;justify-content:space-between;align-items:center;font:11px Cinzel,serif;color:#D6A85C;margin:0 -12px -14px}.ap .pan .kd button{width:44px;height:44px;font-size:22px;color:#FFBF00}.pan .kd button:disabled{opacity:.25}
.pan .mi{margin-top:-8px}
.ap.ven .sch{top:122px}.ap.ven .pan{top:156px}
.s34 .te{top:108px}.ap.ven.s34 .te{top:156px}.pr{z-index:7}
/* formulář jen naznačený */
.fm .gl{display:block;min-height:44px;font:14px Cinzel,serif;letter-spacing:1px;color:#FFBF00;text-align:left}.fm .mr{margin-top:20px}
.fm .rz{display:flex;gap:10px;margin:10px 0 16px}.fm .rz span{flex:1;border:1px solid #24344d;text-align:center;font:11px Cinzel,serif;letter-spacing:1.5px;color:#8ba5c0;padding:11px 0}.fm .rz span:first-child{border-color:#D6A85C;color:#FFBF00}
.clona{position:absolute;inset:0;background:rgba(3,5,9,.62);opacity:0;visibility:hidden;transition:.34s;z-index:9}.bok{position:absolute;top:0;right:0;bottom:0;width:86%;background:#0a0e17;border-left:1px solid #24344d;padding:14px 20px;transform:translateX(100%);transition:transform .34s cubic-bezier(.2,.7,.2,1);z-index:10}
.ap.bokem .clona{opacity:1;visibility:visible}.ap.bokem .bok{transform:none}.bok .zl2{display:flex;gap:16px;border-bottom:1px solid #24344d;margin-bottom:20px;padding-right:34px}.ap .bok .zl2 button{font:12px/1.35 Cinzel,serif;letter-spacing:1px;color:#8ba5c0;min-height:48px;text-align:left}.ap .bok .zl2 button.on{color:#FFBF00;border-bottom:1px solid #FFBF00}.ap .bok .kz{position:absolute;right:4px;top:8px;width:44px;height:44px;color:#D6A85C;font-size:18px}.bok p{font:17px/1.6 Literata,serif;margin-bottom:14px}
@media(prefers-reduced-motion:reduce){.dych,.ka .sb path,.sch button{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Text se vypíše, kameny a návody čekají v liště</h1>
<p class="uv">Telefony jsou živé, na vše zlaté se dá ťuknout. Zvuk tu není.</p>
<h2>1. Od čekání k textu</h2>
<div class="ov"><button data-a="text">Text přišel</button><button data-a="cek">Znovu čekat</button></div>
<div class="telefony str" id="t1"></div>
<h2>2. Návody: dnes a nově</h2>
<p class="uv">Dnes jsou to dva řádky ve formuláři a panel z boku. Nově stojí oba v liště a text vyjede shora, stejně jako hlas a kameny. Zbytek formuláře je jen naznačený.</p>
<div class="telefony str" id="t2"></div>
<script>
var D=__D__,VB=__VB__,OB=__OB__,DNY=__DNY__,VETY=__VETY__,UI=__UI__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
__POM__
var NV=NS.replace('</svg>','<path class="ob" pathLength="100" d="M9 18a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0V5.6l10.5-2V15.8a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0"/></svg>');
var NSV='http://www.w3.org/2000/svg',KLID=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tel(id,nazev,popis,obsah,tr){return '<div class="sl"><b>'+nazev+'</b><i>'+popis+'</i><div class="ap v1 '+(tr||'')+'" id="'+id+'">'+obsah+'</div></div>'}
function ka(r,w,tr){return '<span class="ka '+(tr||'')+'" data-r="'+r+'">'+k(r,w)+'<svg class="sb" viewBox="'+VB[r].join(' ')+'" aria-hidden="true">'+OB[r]+'</svg></span>'}
function slova(t){return t.split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ')}
function misto(tr){return '<button class="mi '+(tr||'')+'" data-h="1" aria-label="Hear Rúnar speak"><span class="c"></span><span class="nt">'+NV+'</span><span class="sv">HEAR RÚNAR SPEAK</span></button>'}
var PRUH='<div class="pr"><button class="pn" data-h="1" aria-label="Pause"><span class="nt">'+NV+'</span></button><span class="dr"><b></b></span><span class="zb">0:42</span><button class="kx" data-h="0" aria-label="Close">×</button></div>';
function cek(y){return '<div class="cek" style="top:'+y+'px"><p class="ce" style="margin-top:0">THE STONES SPEAK IN SILENCE…</p><p class="hs">Rúnar speaks in images — the rune lives inside the image.</p></div>'}
function popisek(id,x){return '<button data-p="'+id+'" aria-expanded="false">'+x+'<u>⌄</u></button>'}
function jedna(){return lista('READING')+PRUH+'<div class="te"><div class="ob2"><div class="hl" style="margin-top:20px">'+ka('Kenaz',92,'porad dych')+'<p class="na">Kenaz</p></div><div style="position:relative">'+cek(18)+misto('hlas')+'<div class="cist" style="margin-top:16px">'+VETY.map(function(v){return '<p class="tx">'+slova(v)+'</p>'}).join('')+'</div></div></div></div>'}
var VYK={kriz:{w:54,y:392,n:'COMPASS',m:['Centre','Above','Below','Behind','Ahead'],r:['Gebo','Jera','Isa','Raidho','Algiz'],c:[0,1,0,4,0,2,0,3]},
 yggdrasil:{w:42,y:440,n:'YGGDRASIL',m:null,r:['Fehu','Uruz','Ansuz','Wunjo','Perth','Sowilo','Berkana','Laguz','Dagaz'],c:[0,1,3,5,6,8,6,7,4,2]}};
function tvar(m,w,tr){var v=VYK[m];return '<div class="vt vt-'+m+'">'+v.r.map(function(r,i){return '<span class="vt-p vt-p'+(i+1)+'">'+ka(r,w,tr)+'</span>'}).join('')+'</div>'}
function vyk(m){var v=VYK[m];return lista(v.n)+PRUH+'<div class="sch">'+popisek('k','SHOW THE RUNES')+'</div><div class="pan" data-pan="k"><button class="kz" data-z="1" aria-label="Close">×</button>'+tvar(m,m==='kriz'?46:38,'klid')+'</div><div class="te"><div class="ob2"><div class="tvar">'+tvar(m,v.w,'klid dych')+'</div>'+cek(v.y)+'<div style="padding-top:12px">'+misto('hlas')+'</div><div class="cist">'+v.r.map(function(r,i){return '<div class="cast"><div class="mes">'+r+'</div>'+(v.m?'<span class="mi2">'+v.m[i]+'</span>':'')+'<p class="tx">'+slova(R[r].t[2])+'</p></div>'}).join('')+'</div><svg class="vrs" aria-hidden="true"></svg></div></div>'}
e('t1').innerHTML=tel('pS','Jedna runa','Světlo na kameni dohasne. Text se vypisuje slovo po slovu, každé začne zlaté a zbělá.',jedna())
 +tel('vK','Compass','Kameny dojdou na svá místa, zmizí a na jejich místě se vypíše text. Pak ťukni nahoře na SHOW THE RUNES.',vyk('kriz'),'s34')
 +tel('vY','Yggdrasil','Totéž s devíti runami. Text pod vysunutým panelem stojí.',vyk('yggdrasil'),'s34');

/* ---- návody ---- */
function form(){return '<div class="rz"><span>MY READING</span><span>FOR SOMEONE</span></div>'+pruhy([40])+'<div class="mr">'+D.r.map(function(r){return '<button>'+k(r.n,38)+r.n+'</button>'}).join('')+'</div>'}
var U=UI.en,STR=Math.ceil(U.gl.length/2);
function list(i){return U.gl.slice(i*2,i*2+2).map(function(x){return '<p class="nvt">'+x+'</p>'}).join('')}
function kde(){return '<div class="kd"><button data-l="-1" aria-label="Back" disabled>‹</button><span>1 / '+STR+'</span><button data-l="1" aria-label="Next">›</button></div>'}
e('t2').innerHTML=tel('nD','Dnes','Dva zlaté řádky nahoře ve formuláři. Ťukni na ně.',lista('READING')+'<div class="te fm"><button class="gl" data-b="0">'+U.g+'</button><button class="gl" data-b="1">'+U.b+'</button>'+form()+'</div><div class="clona" data-b="x"></div><div class="bok"><div class="zl2"><button data-b="0">'+U.g+'</button><button data-b="1">'+U.b+'</button></div><button class="kz" data-b="x" aria-label="Close">✕</button><div class="bt2"></div></div>')
 +tel('nN','Nově','Oba popisky stojí v liště a jsou vidět hned. Text vyjede shora, zavře ho křížek. Formulář začíná výš a nehýbe se.',lista('READING')+'<div class="sch ven">'+popisek('g',U.g.toUpperCase())+popisek('b',U.b)+'</div><div class="pan" data-pan="g"><button class="kz" data-z="1" aria-label="Close">×</button>'+misto()+'<div class="ls">'+list(0)+'</div>'+kde()+'</div><div class="pan" data-pan="b"><button class="kz" data-z="1" aria-label="Close">×</button>'+misto()+'<p class="nvt" style="margin-bottom:0">'+U.r+'</p></div><div class="te fm">'+form()+'</div>','s34');

/* ---- panely ---- */
function zavri(ap){[].forEach.call(ap.querySelectorAll('.pan'),function(x){x.classList.remove('ven')});[].forEach.call(ap.querySelectorAll('[data-p]'),function(x){x.setAttribute('aria-expanded','false')})}
function hlas(ap,ano){ap.classList.toggle('ven',ano);ap.classList.toggle('hraje',ano);if(ano)[].forEach.call(ap.querySelectorAll('.nt svg'),function(s){s.classList.remove('tuk');s.getBoundingClientRect();s.classList.add('tuk');setTimeout(function(){s.classList.remove('tuk')},800)})}
document.addEventListener('click',function(x){var t=x.target,ap=t.closest('.ap'),b;
 if(b=t.closest('[data-a]'))return vse(b.dataset.a);
 if(!ap)return;
 if(b=t.closest('[data-h]')){if(ap.id==='nN')return;return hlas(ap,b.dataset.h==='1'&&!ap.classList.contains('hraje'))}
 if(b=t.closest('[data-p]')){var o=b.getAttribute('aria-expanded')==='true';zavri(ap);if(!o){b.setAttribute('aria-expanded','true');ap.querySelector('[data-pan='+b.dataset.p+']').classList.add('ven')}return}
 if(t.closest('[data-z]'))return zavri(ap);
 if(b=t.closest('[data-l]')){var P=b.closest('.pan'),i=(+P.dataset.i||0)+ +b.dataset.l;P.dataset.i=i;P.querySelector('.ls').innerHTML=list(i);P.querySelector('.kd span').textContent=(i+1)+' / '+STR;var q=P.querySelectorAll('.kd button');q[0].disabled=!i;q[1].disabled=i===STR-1;return}
 if(b=t.closest('[data-b]')){if(b.dataset.b==='x')return ap.classList.remove('bokem');ap.classList.add('bokem');var j=+b.dataset.b;[].forEach.call(ap.querySelectorAll('.zl2 button'),function(y,i){y.classList.toggle('on',i===j)});ap.querySelector('.bt2').innerHTML=j?'<p>'+U.r+'</p>':list(0)+kde();return}
 if(!t.closest('.pan')&&ap.querySelector('.pan.ven'))zavri(ap)});

/* ---- od čekání k textu ---- */
var BEH={},SLOVO=55;
function cas(ms){return new Promise(function(r){setTimeout(r,ms)})}
function snimky(ms,f){return new Promise(function(hot){var s=performance.now();(function t(c){var x=Math.min(1,Math.max(0,(c-s)/ms));f(x);x<1?requestAnimationFrame(t):hot()})(s)})}
function mez(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function poc(ap){var r=ap.querySelector('.ob2').getBoundingClientRect();return{x:r.left,y:r.top}}
function novy(id){BEH[id]=(BEH[id]||0)+1;var ap=e(id);zavri(ap);hlas(ap,false);[].forEach.call(ap.querySelectorAll('.klon'),function(x){x.remove()});[].forEach.call(ap.querySelectorAll('.on,.jm'),function(x){x.classList.remove('on','jm')});
 ap.querySelector('.te').scrollTop=0;ap.querySelector('.cek').style.opacity=1;var s=ap.querySelector('.sch');if(s)s.classList.remove('ven','bli');var t=ap.querySelector('.tvar');if(t)t.classList.remove('pryc');var v=ap.querySelector('.vrs');if(v)v.innerHTML='';
 [].forEach.call(ap.querySelectorAll('.te .ka'),function(x){x.classList.remove('ted','dosvit');x.classList.add('dych')});return BEH[id]}
async function vypis(id,b,kde){var w=kde.querySelectorAll('.w');for(var i=0;i<w.length;i++){if(BEH[id]!==b)return false;w[i].classList.add('on');if(!KLID)await cas(/[.,?!…]$/.test(w[i].textContent)?SLOVO*3:SLOVO)}return BEH[id]===b}
function cekej1(id){novy(id);e(id).querySelector('.ka').classList.add('porad')}
async function text1(id){cekej1(id);var b=BEH[id],ap=e(id),kam=ap.querySelector('.ka');ap.querySelector('.cek').style.opacity=0;kam.classList.add('dosvit');kam.classList.remove('dych');await cas(480);if(BEH[id]!==b)return;kam.classList.remove('porad');ap.querySelector('.hlas').classList.add('on');await vypis(id,b,ap.querySelector('.cist'))}
async function mluv(id,m){var b=novy(id),ap=e(id);if(KLID)return;var ks=ap.querySelectorAll('.tvar .ka'),c=VYK[m].c,ja=function(){return BEH[id]===b};
 [].forEach.call(ks,function(x,i){x.style.animationDelay=(-i*.55)+'s'});
 for(var i=0;ja();i++){var a=ks[c[i%c.length]],d=ks[c[(i+1)%c.length]];a.classList.add('ted');await cas(900);if(!ja())return;
  var o=poc(ap),p1=a.getBoundingClientRect(),p2=d.getBoundingClientRect(),A=[p1.left+p1.width/2-o.x,p1.top+p1.height/2-o.y],dx=p2.left+p2.width/2-o.x-A[0],dy=p2.top+p2.height/2-o.y-A[1],L=Math.hypot(dx,dy),
   kr=function(r){return Math.min(r.width/2/Math.max(.001,Math.abs(dx/L)),r.height/2/Math.max(.001,Math.abs(dy/L)))+1},s=kr(p1),t=L-kr(p2),j=document.createElementNS(NSV,'circle');
  j.setAttribute('r',2.6);j.setAttribute('fill','#FFF0B8');j.style.filter='drop-shadow(0 0 5px #FFBF00)';ap.querySelector('.vrs').appendChild(j);
  await snimky(420,function(x){var u=s+(t-s)*mez(x);j.setAttribute('cx',A[0]+dx/L*u);j.setAttribute('cy',A[1]+dy/L*u)});j.remove();a.classList.remove('ted')}}
async function textV(id){var b=novy(id),ap=e(id),ja=function(){return BEH[id]===b};ap.querySelector('.cek').style.opacity=0;var ks=ap.querySelectorAll('.tvar .ka'),ca=ap.querySelectorAll('.cast'),ob=ap.querySelector('.ob2'),s=ap.querySelector('.sch');
 [].forEach.call(ks,function(x){x.classList.remove('dych');x.style.animationDelay=''});
 if(!KLID){await cas(350);if(!ja())return;var o=poc(ap),kl=[];
 [].forEach.call(ks,function(x,i){var r=x.getBoundingClientRect(),t=ca[i].querySelector('.tx').getBoundingClientRect(),c=x.cloneNode(true);c.className='ka klid klon';c.style.transform='translate('+(r.left-o.x)+'px,'+(r.top-o.y)+'px)';ob.appendChild(c);kl.push(c);c.getBoundingClientRect();
  setTimeout(function(){c.style.transform='translate('+(t.left+t.width/2-r.width/2-o.x)+'px,'+(t.top+t.height/2-r.height/2-o.y)+'px)';ca[i].classList.add('jm')},i*130)});
 ap.querySelector('.tvar').classList.add('pryc');await cas(1000+Math.min(4,ks.length)*130);if(!ja())return}
 else{ap.querySelector('.tvar').classList.add('pryc');[].forEach.call(ca,function(x){x.classList.add('jm')})}
 ap.querySelector('.hlas').classList.add('on');s.classList.add('ven','bli');
 for(var i=0;i<ca.length;i++){if(kl){kl[i].style.opacity=0;await cas(380)}if(!ja()||!await vypis(id,b,ca[i]))return}}
function vse(a){if(a==='text'){text1('pS');textV('vK');textV('vY')}else{cekej1('pS');mluv('vK','kriz');mluv('vY','yggdrasil')}}
document.fonts.ready.then(function(){vse('cek')});
</script></body></html>'''
for a, b in (('__CSS__', p['CSS']), ('__CSS2__', q['q']['CSS2']), ('__VT__', q['q']['VT']), ('__POM__', p['POM']), ('__OB__', json.dumps(p['OB'])), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False)),
             ('__VETY__', json.dumps(q['VETY']['t'], ensure_ascii=False)), ('__UI__', json.dumps(UI, ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-kameny-a-navody-v-liste.html', STRANKA)
