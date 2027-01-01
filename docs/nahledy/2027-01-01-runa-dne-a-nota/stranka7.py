# Živý náhled 7: výklad podle A bez nadpisu a bez čar; jméno runy s místem vedle sebe, nebo souvislý text jako dnes.
# Owner 2027-01-01 k náhledu 6: „A. tohle uz muzeme dat do apky ne? je to vlastne stejne jako pro v2 nebo ne? / nmavrh B neni spatny, jen si nejsem jisty je
# jde jednoznacne poznat ze ma cteni hlas. / A. mozna jmena run a hned vedle jeji pozici? / mozna show the runes of compass? bez compass ve cteni /
# zadne jmena run myslim nejsou mezi carami. nevim jestli je to dobry smer. ale otazka je jak bude cely sread presne udealny. zatim jsme ho moc neresili. takze sam nevim.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka7.py
# Text: skutečné čtení Compassu z promptu appky v4.9 (docs/eval/2026-08-23-spready-v49/kriz-en.jsonl, první řádek); na části po runách je rozdělené
# tady po větách, appka si části říká modelu sama (pole rune/text, _parseSegments v v2/runar-character.js). UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PATA = os.path.join(TADY, 'stranka5.py')
z = io.open(PATA, encoding='utf-8').read()
q = {'__file__': PATA, '__name__': 'pata'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], PATA, 'exec'), q)
n, p = q['n'], q['p']
CSS5 = z[z.index('/* lišta se schovanými věcmi'):z.index('/* formulář jen naznačený */')]
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Výklad: jména run s místem, nebo souvislý text</title><style>
__ZAKLAD__
__CSS__
__VT__
.str .ap{height:640px}.te{scrollbar-width:none}.te::-webkit-scrollbar{display:none}.sl>i{min-height:58px}
.dvoj{display:flex;flex-wrap:wrap;gap:28px;margin-bottom:30px}h3{font-size:15px;font-weight:600;margin:22px 0 10px;color:#FFBF00}
.cist .tx{margin:0 0 14px}.cast{margin-top:24px}.cast .mi2{display:block;text-align:center;font:10.5px/16px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1;margin:-6px 0 8px}
.ap button.mes{display:flex;min-height:44px;margin:12px auto 2px;font:11.5px/18px Cinzel,serif;letter-spacing:3px;color:#FFBF00;text-transform:uppercase}
.nad{font:400 24px/1.3 Cinzel,serif;letter-spacing:5px;color:#FFBF00;text-align:center;text-transform:uppercase;margin:26px 0 4px}
.rad{font:italic 14px/1.4 Literata,serif;color:#8ba5c0;text-align:center;margin:2px 0 8px}
__CSS5__
.pan p.nvt{text-align:center;text-wrap:balance;margin:0 10px 14px}
.hr{min-height:44px;padding:0 18px;border:1px solid #D6A85C;border-radius:3px;background:none;color:#FFBF00;font:14px/1 inherit;cursor:pointer}
.ap button.jm{display:block;width:100%;min-height:44px;margin:0;text-align:center;font:14px/18px Cinzel,serif;letter-spacing:3px;color:#FFBF00;text-transform:uppercase}.ap .cast button.jm i{display:inline;min-height:0;font:11px/18px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1;text-transform:none;margin-left:10px;font-style:normal}
.cist .cast{margin-top:16px}.cist .cast:first-child{margin-top:8px}.cz{transition:color .4s}.cz.on,.cz.on .w{color:#FFBF00}
.w.nova{animation:slovo 1.5s linear both}@keyframes slovo{0%{opacity:0;color:#FFBF00;text-shadow:0 0 10px rgba(255,191,0,.6)}15%{opacity:1;color:#FFBF00}100%{opacity:1;color:#F2F5F7;text-shadow:none}}
.pryc{visibility:hidden}.klon{position:absolute;z-index:4;pointer-events:none;line-height:0}.sch{transition:opacity .4s}.nic .sch,.nic .te>.mi,.nic .jm{opacity:0}.nic .te>.mi,.nic .jm{transition:none}.te>.mi,.jm{transition:opacity .5s}
/* scéna významu */
.sce{position:relative;min-height:200px}.sce .mriz{transition:opacity .35s}.sce.ote .mriz{opacity:0;pointer-events:none}
.mriz button{display:block;line-height:0;padding:0}
.vys{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;cursor:pointer}.sce.ote .vys{opacity:1;visibility:visible;transition:opacity .3s}
.vys .du{display:flex;align-items:center;gap:20px}.vys .du svg{display:block;filter:drop-shadow(0 0 6px rgba(255,191,0,.5))}.sl2{font:16.5px/1.5 Literata,serif;color:#F2F5F7;text-align:left}.sl2 span{display:block;opacity:0}.ote .sl2 span{animation:sl2 .4s ease both}@keyframes sl2{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
.vys .na{margin-top:12px;font:19px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-transform:uppercase}.vys .mi2{font:10.5px/20px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
.hl .kn{display:block;line-height:0}.hl .du1{display:flex;align-items:center;justify-content:center;transition:gap .35s;gap:0}.hl .du1 .sl2{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}.hl.ote .du1{gap:20px}.hl.ote .du1 .sl2{max-width:210px}
@media(prefers-reduced-motion:reduce){.ap *{animation:none!important;transition:none!important}.sl2 span{opacity:1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Výklad: jména run s místem, nebo souvislý text</h1>
<p class="uv">Oba telefony mají stejné čtení a stejnou lištu. Liší se jen tím, jestli nad částmi textu stojí jména run.</p>
<p class="uv"><button class="hr" id="hraj">Ukázat, jak přijde text</button></p>
<div class="telefony str dvoj" id="a"></div>
<script>
var D=__D__,VB=__VB__,DNY=__DNY__,VETY=__VETY__,UI=__UI__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
__POM__
var NV=NS.replace('</svg>','<path class="ob" pathLength="100" d="M9 18a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0V5.6l10.5-2V15.8a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0"/></svg>');
function tel(id,nazev,popis,obsah,tr){return '<div class="sl"><b>'+nazev+'</b><i>'+popis+'</i><div class="ap v1 '+(tr||'')+'" id="'+id+'">'+obsah+'</div></div>'}
function misto(){return '<button class="mi" data-h="1" aria-label="Hear Rúnar speak"><span class="c"></span><span class="nt">'+NV+'</span><span class="sv">HEAR RÚNAR SPEAK</span></button>'}
var PRUH='<div class="pr"><button class="pn" data-h="1" aria-label="Pause"><span class="nt">'+NV+'</span></button><span class="dr"><b></b></span><span class="zb">0:42</span><button class="kx" data-h="0" aria-label="Close">×</button></div>';
function popisek(id,x){return '<button data-p="'+id+'" aria-expanded="false">'+x+'<u>⌄</u></button>'}
function slova(r){return R[r].k.split(',').map(function(x,i){return '<span style="animation-delay:'+(.25+i*.17)+'s">'+x.trim()+'</span>'}).join('')}
var V={r:['Berkana','Laguz','Othila','Tiwaz','Uruz'],m:['Centre','Above','Below','Behind','Ahead'],t:__TXT__};
function pan(){return '<div class="pan" data-pan="k"><button class="kz" data-z="1" aria-label="Close" style="z-index:3">×</button><div class="sce"><div class="mriz"><div class="vt vt-kriz">'+V.r.map(function(r,i){return '<span class="vt-p vt-p'+(i+1)+'"><button data-r="'+i+'" aria-label="'+r+'">'+k(r,46)+'</button></span>'}).join('')+'</div><p class="rad" style="margin:14px 0 0">Tap a rune for its meaning.</p></div><div class="vys"></div></div></div>'}
function sl(x,i){return '<span class="cz" data-c="'+i+'">'+x.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ')+'</span>'}
function casti(){return '<div class="cist">'+V.r.map(function(r,i){return '<div class="cast"><button class="jm" data-j="'+i+'">'+r+'<i>'+V.m[i]+'</i></button><p class="tx">'+sl(V.t[i],i)+'</p></div>'}).join('')+'</div>'}
function celek(){return '<div class="cist" style="margin-top:14px"><p class="tx">'+V.t.map(sl).join(' ')+'</p></div>'}
function sch(x){return '<div class="sch ven">'+x+'</div>'}
var SR=popisek('k','COMPASS · SHOW THE RUNES');
e('a').innerHTML=tel('a1','Jména run s místem','Jméno a hned vedle něj místo, bez čar. Kameny dojdou ke svým částem a zmizí.',lista('RUNE READING')+PRUH+sch(SR)+pan()+'<div class="te">'+misto()+casti()+'</div>','s34')
 +tel('a2','Souvislý text','Jako dnes v appce, jen tvar výkladu je schovaný. Kameny odejdou nahoru do lišty.',lista('RUNE READING')+PRUH+sch(SR)+pan()+'<div class="te">'+misto()+celek()+'</div>','s34');
/* příchod textu: tvar leží přes prázdnou stránku, pak kameny odejdou a slova přicházejí zlatá a zbělají */
var BEH=0;
function prijd(ap){var b=BEH,te=ap.querySelector('.te'),ws=[].slice.call(te.querySelectorAll('.w'));vsechny(ap);zlat(ap,-1);zavri(ap);hlas(ap,false);te.scrollTop=0;ap.classList.add('nic');
 [].forEach.call(ap.querySelectorAll('.klon'),function(x){x.remove()});ws.forEach(function(w){w.classList.remove('nova');w.classList.add('pryc')});
 var A=ap.getBoundingClientRect(),sx=A.width/ap.offsetWidth,stred=ap.offsetWidth/2,P=[[0,0],[0,-92],[0,92],[-72,0],[72,0]];
 var ks=V.r.map(function(r,i){var d=document.createElement('div');d.className='klon';d.innerHTML=k(r,48);ap.appendChild(d);d.style.left=(stred+P[i][0]-d.offsetWidth/2)+'px';d.style.top=(290+P[i][1]-d.offsetHeight/2)+'px';return d});
 function slovaV(c,od){var t=od;[].forEach.call(c.querySelectorAll('.w'),function(w){w.style.animationDelay=t+'ms';w.classList.remove('pryc');w.classList.add('nova');t+=/[.,?]$/.test(w.textContent)?165:55});return t}
 setTimeout(function(){if(b!==BEH)return;ap.classList.remove('nic');
  if(ap.id==='a1'){var t=1300;[].forEach.call(te.querySelectorAll('.cast'),function(c,i){var q=c.querySelector('.tx').getBoundingClientRect(),d=ks[i],y=(q.top-A.top)/sx+6,x=stred-d.offsetWidth/2,dx=x-d.offsetLeft,dy=y-d.offsetTop;
    d.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px)'}],{duration:1000,delay:i*110,easing:'cubic-bezier(.3,0,.15,1)',fill:'both'});
    d.animate([{opacity:1},{opacity:0}],{duration:400,delay:t-100,fill:'forwards'}).onfinish=function(){d.remove()};t=slovaV(c,t)})}
  else{ks.forEach(function(d,i){d.animate([{transform:'none',opacity:1},{transform:'translate('+(stred-d.offsetWidth/2-d.offsetLeft)*.8+'px,'+(96-d.offsetTop)+'px) scale(.25)',opacity:0}],{duration:750,delay:i*70,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'}).onfinish=function(){d.remove()}});slovaV(te,700)}
 },1500)}
e('hraj').onclick=function(){BEH++;prijd(e('a1'));prijd(e('a2'))};
document.addEventListener('animationend',function(x){if(x.animationName==='slovo')x.target.classList.remove('nova')});
/* ---- ovládání ---- */
function zavri(ap){[].forEach.call(ap.querySelectorAll('.pan'),function(x){x.classList.remove('ven')});[].forEach.call(ap.querySelectorAll('[data-p]'),function(x){x.setAttribute('aria-expanded','false')})}
function otevri(ap,id){zavri(ap);ap.querySelector('[data-p='+id+']').setAttribute('aria-expanded','true');ap.querySelector('[data-pan='+id+']').classList.add('ven')}
var ZL={};
function dohas(ap){clearTimeout(ZL[ap.id]);ZL[ap.id]=setTimeout(function(){zlat(ap,-1)},5000)}
function zlat(ap,i){clearTimeout(ZL[ap.id]);[].forEach.call(ap.querySelectorAll('.cz'),function(c){c.classList.toggle('on',+c.dataset.c===i)})}
function vsechny(ap){var s=ap.querySelector('.sce');if(s)s.classList.remove('ote')}
/* kámen vyletí ze svého místa ve tvaru doprostřed panelu, slova se objeví vedle něj */
function ukaz(ap,i){zlat(ap,i);var s=ap.querySelector('.sce'),v=s.querySelector('.vys'),r=V.r[i],od=s.querySelector('[data-r="'+i+'"] svg').getBoundingClientRect();
 v.innerHTML='<div class="du">'+k(r,76)+'<div class="sl2">'+slova(r)+'</div></div><p class="na">'+r+'</p><span class="mi2">'+V.m[i]+'</span><p class="rad" style="margin:4px 0 0">Tap the rune to see them all.</p>';s.classList.add('ote');
 var g=v.querySelector('svg'),d=g.getBoundingClientRect(),m=od.width/d.width;g.animate([{transform:'translate('+(od.left+od.width/2-d.left-d.width/2)+'px,'+(od.top+od.height/2-d.top-d.height/2)+'px) scale('+m+')'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,0,.15,1)'})}
function hlas(ap,ano){ap.classList.toggle('ven',ano);ap.classList.toggle('hraje',ano)}
document.addEventListener('click',function(x){var t=x.target,ap=t.closest('.ap'),b;if(!ap)return;
 if(b=t.closest('[data-h]')){return hlas(ap,b.dataset.h==='1'&&!ap.classList.contains('hraje'))}
 if(b=t.closest('[data-p]')){var o=b.getAttribute('aria-expanded')==='true';vsechny(ap);if(o)dohas(ap);return o?zavri(ap):otevri(ap,b.dataset.p)}
 if(t.closest('[data-z]')){vsechny(ap);dohas(ap);return zavri(ap)}
 if(b=t.closest('[data-j]')){vsechny(ap);otevri(ap,'k');var i=+b.dataset.j;return setTimeout(function(){ukaz(ap,i)},520)}
 if(b=t.closest('[data-r]'))return ukaz(ap,+b.dataset.r);
 if(t.closest('.vys'))return vsechny(ap);
 if(b=t.closest('[data-s]')){var h=b.closest('.hl'),w=h.querySelector('.sl2');if(!h.classList.contains('ote'))w.innerHTML=slova('Kenaz');return h.classList.toggle('ote')}
 if(b=t.closest('[data-l]')){var P=b.closest('.pan'),j=(+P.dataset.i||0)+ +b.dataset.l;P.dataset.i=j;P.querySelector('.ls').innerHTML=list(j);P.querySelector('.kd span').textContent=(j+1)+' / '+STR;var q=P.querySelectorAll('.kd button');q[0].disabled=!j;q[1].disabled=j===STR-1;return}
 if(!t.closest('.pan')&&ap.querySelector('.pan.ven'))(vsechny(ap),dohas(ap),zavri(ap))});
</script></body></html>'''
r0 = json.loads(io.open(os.path.join(TADY, '..', '..', 'eval', '2026-08-23-spready-v49', 'kriz-en.jsonl'), encoding='utf-8').readline())
assert r0['runes'] == ['Berkana', 'Laguz', 'Othila', 'Tiwaz', 'Uruz'], r0['runes']
v = re.split(r'(?<=[.?]) ', r0['reading_text'])
assert len(v) == 6, len(v)
TXT = v[:4] + [v[4] + ' ' + v[5]]
STRANKA = STRANKA.replace('__TXT__', json.dumps(TXT, ensure_ascii=False))
for a, b in (('__CSS__', p['CSS']), ('__CSS5__', CSS5), ('__VT__', q['q']['q']['VT']), ('__POM__', p['POM']), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False)),
             ('__VETY__', json.dumps(q['q']['VETY']['t'], ensure_ascii=False)), ('__UI__', json.dumps(q['UI'], ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-vyklad-jmena-nebo-souvisly.html', STRANKA)
