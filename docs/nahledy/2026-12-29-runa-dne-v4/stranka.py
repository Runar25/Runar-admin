# Živý náhled: runa dne ve V4 a přechod z ní do čtení (owner 2026-12-29: „ano, nakresli runu dne a přechod do čtení“). UI v EN.
#   python -X utf8 docs/nahledy/2026-12-29-runa-dne-v4/stranka.py
# Telefon, styly a scéna významu runy se berou z náhledu V4 (../2026-12-28-prostredi-v4/stranky.py), ať vzhled nežije ve dvou kopiích.
# Texty: věta runy dne #126 a čtení o botě (SFERY_VETY.bota) schválené ownerem; věta o runě = jeho vzor s pochodní (H121). Zrcadlo pro tohle
# čtení schválené není → šedé pruhy. Nový text je jen tlačítko OPEN THE READING (návrh).
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-28-prostredi-v4', 'stranky.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
g = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("KOLEKCE = r'''")], VZOR, 'exec'), g)
v4 = zdroj[zdroj.index("V4 = r'''") + 9:]
STYL = v4[v4.index('__ZAKLAD__') + 10:v4.index('</style>')]
STROJ = v4[v4.index('<script>') + 8:v4.index("var VY=tel(")]
JS = r"""
const cp=require('child_process');const c=cp.execFileSync('git',['show','HEAD:v2/runar-character.js'],{encoding:'utf8',maxBuffer:1<<27});
const i=c.indexOf('var SFERY_VETY = {'),V=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return SFERY_VETY')().Kenaz.bota;
const o=(c.match(/Something in the boot presses like a stone, and the walk goes on\./)||[])[0];if(!o)throw 'obraz boty v kodu neni';
console.log(JSON.stringify({ct:[o,V.v2[0],V.v3,V.v4],my:V.mysl}));
"""
B = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
g['D']['ct'], g['D']['my'] = B['ct'], B['my']
zaznam = subprocess.run(['git', 'show', 'HEAD:docs/runy/kenaz.md'], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout
assert 'In the dark, a thing is free to be any size.' in zaznam

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Runa dne ve V4 a přechod do čtení</title><style>
__ZAKLAD____STYL__
.ap{touch-action:manipulation}
.rv{min-height:600px;display:flex;flex-direction:column;justify-content:center}
.rv .vz{flex:none;margin-top:0}
.ve{margin:26px 4px 0;text-align:center;font:24px/1.42 Literata,serif;color:#F6F1E4;text-wrap:balance}
.ve span{opacity:1}.ve.nab span{animation:nab .8s calc(var(--i)*.13s + .35s) both}
.rv .bt{margin-top:34px}
.rv .pn{margin-top:30px}.pn small{display:block;font:14px Literata,serif;color:#7f93a8;margin-top:4px}
.uvt{margin:14px 6px 4px;text-align:center;font-size:15px;line-height:1.5;color:#a9bdd1;text-wrap:balance}
.zv_{margin:0 6px 16px;text-align:center;font:italic 15px/1.45 Literata,serif;color:#a9bdd1;text-wrap:balance}
.letk{position:absolute;left:0;top:0;z-index:9;transform-origin:0 0;pointer-events:none}.letk svg{display:block}
.vrst{position:absolute;inset:0;overflow:hidden}
.zno{background:#111a28;border:1px solid #2f435f;color:#dfe6ee;font:14px system-ui;padding:9px 14px;cursor:pointer;margin-top:10px}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Runa dne ve V4 a přechod do čtení</h1>
<p class="uv">Telefony jsou živé. Runa je vždy Kenaz, protože jen on má schválené texty pro celou cestu. Šedé pruhy jsou texty, které ještě nejsou napsané.</p>
<div class="ov"><button id="pomalu">Pustit všechno čtyřikrát pomaleji</button></div>
<h2>1. Přechod do čtení: tři podoby</h2>
<p class="uv">Ťukni na OPEN THE READING. ‹ BACK vede zpátky k větě runy dne.</p>
<div class="telefony" id="p1"></div>
<h2>2. Celá cesta od rána po čtení</h2>
<p class="uv">Začíná tahem. Věta o cestě runy otevře rovnou její čtení, věta o runě samé vede napřed k výběru ze tří cest.</p>
<div class="ov" id="v1"></div><div class="ov" id="v2"></div><div class="ov" id="v3"></div>
<div class="telefony" id="p2"></div>
<h2>3. Později ten samý den</h2>
<p class="uv">Runa dne zůstává celý den. Ráno pod větou není nic než cesta do čtení; řádek na poznámku přibude, až když se člověk vrátí.</p>
<div class="telefony" id="p3"></div>
<h2>Co se proti dnešku mění</h2>
<table><tr><th>dnes</th><th>ve V4</th></tr>
<tr><td>úvodní text a tlačítko, teprve potom kameny</td><td>kameny hned, stejně jako u čtení</td></tr>
<tr><td>většinou tři odstavce o runě</td><td>jedna věta na jeden dech</td></tr>
<tr><td>u runy dne to končí</td><td>jedno ťuknutí otevře čtení, ze kterého věta vychází</td></tr>
<tr><td>poznámka jen v deníku</td><td>poznámka i pod větou, když se člověk během dne vrátí</td></tr></table>
<script>__STROJ__
var VETA={cesta:'In the dark, a thing is free to be any size.',runa:'A torch does not illuminate the entire path to the horizon, only the single step that lies directly ahead.'},CESTA='What the Light Shows';
var stary=obraz;
function slovaV(v,nab){return '<p class="ve'+(nab?' nab':'')+'" aria-live="polite"'+(v.length>70?' style="font-size:21px"':'')+'>'+v.split(' ').map(function(x,i){return '<span style="--i:'+i+'">'+x+'</span>'}).join(' ')+'</p>'}
obraz=function(s){
 if(s.krok==='rano')return lista('RUNE OF THE DAY')+'<div class="te"><p class="uvt">One rune for this day. Draw it with your own hand, or let the runes choose.</p><div class="mr">'+R.map(function(r){return '<button data-x="tah">'+k(r.n,42)+r.n+'</button>'}).join('')+'</div><button class="bt ti" data-x="tah">LET THE RUNES DECIDE</button></div>';
 if(s.krok==='veta')return lista('RUNE OF THE DAY',0,1)+'<div class="te"><div class="rv">'+scena(['Kenaz'],[[0,0]],112,0,0)+'<button class="na" data-j="vyznam" data-i="0" aria-expanded="false"><span>Kenaz</span></button>'+slovaV(VETA[s.veta],s.nova)
   +'<button class="bt" data-x="cist">'+(s.cteno?'BACK TO THE READING':'OPEN THE READING')+'</button>'+(s.pozdeji?'<p class="pn">What stayed with you<small>One line is enough.</small></p>':'')+'</div></div>';
 var h=stary(s).replace('<i>?</i>','');
 if(s.krok==='cteni'){h=h.replace('Keeping the Flame',CESTA).replace('<button class="bt ti" data-j="znovu">DRAW AGAIN</button>','');if(s.pr==='b'&&s.veta==='cesta')h=h.replace('<div class="ct">','<p class="zv_">'+VETA.cesta+'</p><div class="ct">')}
 if(s.krok==='zrcadlo')h=h.replace(/<p class="tx zt"[\s\S]*?<\/p>/,'<div class="zt" style="padding:0 8px"><span style="--i:0;--od:1.75s;display:block">'+pruhy(4)+'</span></div>');
 return h};
function telR(kam,nazev,popis,zac){
 var a=tel(kam,nazev,popis,Object.assign({krok:'rano',veta:'cesta',pr:'a',ucet:2,jenZr:1,zr:2},zac)),z=a.z,s=a.s,bezi=false;
 function anim(el,kf,ms,e){return el.animate(kf,{duration:KLID?1:ms*POMALU,easing:e||'cubic-bezier(.3,0,.15,1)',fill:'both'}).finished}
 function misto(el){var r=el.getBoundingClientRect(),o=z.getBoundingClientRect();return {x:r.left-o.left,y:r.top-o.top,w:r.width}}
 function let_(z0,z1,ms){var f=document.createElement('div');f.className='letk';f.innerHTML=k('Kenaz',112);z.appendChild(f);var t=function(q){return 'translate('+q.x+'px,'+q.y+'px) scale('+q.w/112+')'};
  return anim(f,[{transform:t(z0),filter:'drop-shadow(0 0 9px rgba(255,191,0,.6))'},{transform:t(z1),filter:'drop-shadow(0 0 0 rgba(255,191,0,0))'}],ms).then(function(){f.remove()})}
 function kamen(){return z.querySelector(s.krok==='cteni'?'.km svg':'.vz .kn svg')}
 /* čtení se rozsvěcí po větách, ať jde čtenář s ním */
 function poVetach(){var p=z.querySelector('.ct .tx');if(!p||s.krok!=='cteni')return;p.innerHTML=D.ct.map(function(v,i){return '<span>'+v+' </span>'}).join('');[].forEach.call(p.children,function(q,i){q.animate([{opacity:0},{opacity:1}],{duration:KLID?1:800*POMALU,delay:KLID?0:(420+i*420)*POMALU,fill:'both'})});
  [].forEach.call(z.querySelectorAll('.te>.bt,.te>.ot'),function(q){q.animate([{opacity:0},{opacity:1}],{duration:KLID?1:600*POMALU,delay:KLID?0:2300*POMALU,fill:'both'})})}
 async function prejdi(kamKrok,zpet){if(bezi)return;bezi=true;
  if(s.oz!=null){a.kresli('bez')}
  var st=document.createElement('div');st.className='vrst';var z0=misto(kamen()),vet=z.querySelector(zpet?'.zv_':'.ve'),v0=vet&&misto(vet),ve0=vet&&vet.cloneNode(true);
  while(z.firstChild)st.appendChild(z.firstChild);
  s.krok=kamKrok;s.nova=false;a.kresli('bez');var no=document.createElement('div');no.className='vrst';while(z.firstChild)no.appendChild(z.firstChild);z.appendChild(st);z.appendChild(no);
  z.querySelector('.vrst:last-child .te').scrollTop=0;
  if(s.pr==='c'){var d=zpet?-1:1;anim(st,[{transform:'none'},{transform:'translateX('+(-100*d)+'%)'}],340);await anim(no,[{transform:'translateX('+100*d+'%)'},{transform:'none'}],340)}
  else{var kn=no.querySelector(kamKrok==='cteni'?'.km svg':'.vz .kn svg'),z1=misto(kn),sk=st.querySelector('.km svg,.vz .kn svg');kn.style.visibility='hidden';sk.style.visibility='hidden';
   var nv=s.pr==='b'?no.querySelector(zpet?'.ve':'.zv_'):null,le=null;
   if(nv&&ve0){var v1=misto(nv),f0=zpet?15:24,f1=zpet?24:15;nv.style.visibility='hidden';vet.style.visibility='hidden';le=document.createElement('div');le.className='letk';le.style.cssText='width:'+v0.w+'px';ve0.style.margin=0;ve0.style.visibility='';ve0.classList.remove('nab');le.appendChild(ve0);z.appendChild(le);
    var cil=f1/f0;le=anim(le,[{transform:'translate('+v0.x+'px,'+v0.y+'px)',opacity:1},{transform:'translate('+(180-v0.w*cil/2)+'px,'+v1.y+'px) scale('+cil+')',opacity:.75}],720).then(function(){le_.remove();nv.style.visibility=''});var le_=z.lastChild}
   anim(st,[{opacity:1},{opacity:0}],300);anim(no,[{opacity:0},{opacity:0,offset:.74},{opacity:1}],1000);if(!zpet)poVetach();
   await Promise.all([let_(z0,z1,720),le]);kn.style.visibility=''}
  st.remove();while(no.firstChild)z.appendChild(no.firstChild);no.remove();no=null;bezi=false}
 z.addEventListener('click',function(e){if(bezi){e.stopImmediatePropagation();return}var b=e.target.closest('[data-x],[data-j]');if(!b)return;var x=b.dataset.x,j=b.dataset.j;
  if(x==='tah'){e.stopImmediatePropagation();s.krok='veta';s.nova=true;a.kresli(false);s.nova=false;return}
  if(x==='cist'){e.stopImmediatePropagation();prejdi(s.veta==='cesta'||s.cteno?'cteni':'sfera');return}
  if(s.krok==='sfera'&&j==='cteni'){e.stopImmediatePropagation();prejdi('cteni');return}
  if(j==='zpet'&&s.oz==null){e.stopImmediatePropagation();if(s.krok==='cteni'){s.cteno=true;prejdi(s.veta==='runa'?'sfera':'veta',1)}else if(s.krok==='sfera')prejdi('veta',1);else if(s.krok==='zrcadlo'){s.krok='cteni';a.kresli(false)}return}
  if(j==='znovu'){e.stopImmediatePropagation();s.cteno=true;s.krok='veta';a.kresli(false)}},true);
 a.prejdi=prejdi;a.kresli(false);return a}
var P=[['A. Kámen jde s tebou (vybráno)','Kámen runy dne se zmenší na své místo ve čtení, věta zhasne a čtení se rozsvítí po větách.','a'],['B. Věta zůstane nad čtením','Kámen udělá totéž a ranní věta se přestěhuje nad čtení, takže je vidět, odkud člověk přišel.','b'],['C. Posun do strany','Stejný pohyb jako dnes mezi obrazovkami. Runa dne a čtení jsou dvě oddělené věci.','c']].map(function(q){return telR('p1',q[0],q[1],{krok:'veta',pr:q[2]})});
var C=telR('p2','','',{});
var L=[telR('p3','Čtení ještě neotevřené','Pod větou je tlačítko do čtení a řádek na poznámku.',{krok:'veta',pozdeji:1}),telR('p3','Čtení už otevřené','Tlačítko vede zpátky k témuž čtení, nové se nezačíná.',{krok:'veta',pozdeji:1,cteno:1})];
document.getElementById('pomalu').onclick=function(){POMALU=POMALU===1?4:1;this.classList.toggle('on',POMALU>1)};
[['v1',[['Věta o cestě runy','cesta'],['Věta o runě samé','runa']],'veta'],['v2',[['A. Kámen jde s tebou','a'],['B. Věta zůstane','b'],['C. Posun do strany','c']],'pr'],['v3',[['Rune Seeker',0],['Rune Walker',1],['Rune Wanderer',2]],'ucet']].forEach(function(o){var el=document.getElementById(o[0]);
 el.innerHTML=o[1].map(function(q,i){return '<button data-v="'+i+'">'+q[0]+'</button>'}).join('');function on(){[].forEach.call(el.children,function(b,i){b.classList.toggle('on',o[1][i][1]===C.s[o[2]])})}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;C.s[o[2]]=o[1][+b.dataset.v][1];C.s.krok='rano';C.s.cteno=false;C.kresli(false);on()};on()});
window._n={P:P,C:C,L:L};
</script></body></html>'''
html = STRANKA.replace('__STYL__', STYL).replace('__STROJ__', STROJ)
g['slozit']('2026-12-29-runa-dne-v4.html', html)
