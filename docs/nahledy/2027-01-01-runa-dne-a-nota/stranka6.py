# Živý náhled 6: jedna runa a výklad mají stejnou stavbu; význam runy jde otevřít i z jejího jména v textu; návody na střed.
# Owner 2027-01-01 k náhledu 5: „v how a reading works a before we begin nemas dobre zarovnany text. na byt na stred. / rozdil mezi single kde je runa
# a spread kde je nazev runy v care a hlavne nad ni je hlas nesedi. / a mizi nam tim rozkliknuti runy pro jeji definici, vznamy ze?“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka6.py
# Scéna významu = .vyz (v2/runar-rune-popup.js): kámen vystoupí, slova runy vedle něj, pod ním jméno, místo a „Tap the rune to see them all.“
# Styly lišty a panelu ze stranka5.py. Jak text přichází, ukazuje náhled 5; tady už stojí. Texty výkladu jsou výplň z Kolekce. UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PATA = os.path.join(TADY, 'stranka5.py')
z = io.open(PATA, encoding='utf-8').read()
q = {'__file__': PATA, '__name__': 'pata'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], PATA, 'exec'), q)
n, p = q['n'], q['p']
CSS5 = z[z.index('/* lišta se schovanými věcmi'):z.index('/* formulář jen naznačený */')]
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jedna runa a výklad stejně, význam runy a návody na střed</title><style>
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
/* scéna významu */
.sce{position:relative;min-height:200px}.sce .mriz{transition:opacity .35s}.sce.ote .mriz{opacity:0;pointer-events:none}
.mriz button{display:block;line-height:0;padding:0}
.vys{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;cursor:pointer}.sce.ote .vys{opacity:1;visibility:visible;transition:opacity .3s}
.vys .du{display:flex;align-items:center;gap:20px}.vys .du svg{display:block;filter:drop-shadow(0 0 6px rgba(255,191,0,.5))}.sl2{font:16.5px/1.5 Literata,serif;color:#F2F5F7;text-align:left}.sl2 span{display:block;opacity:0}.ote .sl2 span{animation:sl2 .4s ease both}@keyframes sl2{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
.vys .na{margin-top:12px;font:19px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-transform:uppercase}.vys .mi2{font:10.5px/20px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
.hl .kn{display:block;line-height:0}.hl .du1{display:flex;align-items:center;justify-content:center;transition:gap .35s;gap:0}.hl .du1 .sl2{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}.hl.ote .du1{gap:20px}.hl.ote .du1 .sl2{max-width:210px}
@media(prefers-reduced-motion:reduce){.ap *{animation:none!important;transition:none!important}.sl2 span{opacity:1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Jedna runa a výklad stejně, význam runy a návody na střed</h1>
<p class="uv">Telefony jsou živé. Ťukni na kámen, na zlaté jméno runy v textu nebo na popisek v liště.</p>
<h2>1. Stejná stavba pro jednu runu i pro výklad</h2>
<h3>A. Nadpis, hlas, text</h3><div class="telefony str dvoj" id="a"></div>
<h3>B. Hlas v liště, v textu jen runy a slova</h3><div class="telefony str dvoj" id="b"></div>
<h2>2. Návody na střed</h2><div class="telefony str" id="c"></div>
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
var V={r:['Gebo','Jera','Isa','Raidho','Algiz'],m:['Centre','Above','Below','Behind','Ahead']};
function pan(){return '<div class="pan" data-pan="k"><button class="kz" data-z="1" aria-label="Close" style="z-index:3">×</button><div class="sce"><div class="mriz"><div class="vt vt-kriz">'+V.r.map(function(r,i){return '<span class="vt-p vt-p'+(i+1)+'"><button data-r="'+i+'" aria-label="'+r+'">'+k(r,46)+'</button></span>'}).join('')+'</div><p class="rad" style="margin:14px 0 0">Tap a rune for its meaning.</p></div><div class="vys"></div></div></div>'}
function casti(){return '<div class="cist">'+V.r.map(function(r,i){return '<div class="cast"><button class="mes" data-j="'+i+'">'+r+'</button><span class="mi2">'+V.m[i]+'</span><p class="tx">'+R[r].t[2]+'</p></div>'}).join('')+'</div>'}
function jedna(hl){return '<div class="hl"><div class="du1"><button class="kn" data-s="1" aria-label="Kenaz">'+k('Kenaz',84)+'</button><div class="sl2"></div></div><p class="na">Kenaz</p></div>'+(hl?misto():'')+'<div class="cist" style="margin-top:16px">'+VETY.map(function(v){return '<p class="tx">'+v+'</p>'}).join('')+'</div>'}
function sch(x){return '<div class="sch ven">'+x+'</div>'}
var HL='<button data-h="1">♪ HEAR RÚNAR SPEAK</button>',SR=popisek('k','SHOW THE RUNES');
e('a').innerHTML=tel('a1','Jedna runa','Kámen a jméno, hlas, text. Jako dnes.',lista('RUNE READING')+PRUH+'<div class="te">'+jedna(1)+'</div>')
 +tel('a2','Výklad','Jméno výkladu stejně velké jako jméno runy, pod ním hlas, pak text. Jména run v čáře jsou až pod tím, jako kapitoly.',lista('RUNE READING')+PRUH+sch(SR)+pan()+'<div class="te"><p class="nad">Compass</p>'+misto()+casti()+'</div>','s34');
e('b').innerHTML=tel('b1','Jedna runa','Pod kamenem hned začíná text.',lista('RUNE READING')+PRUH+sch(HL)+'<div class="te">'+jedna(0)+'</div>','s34')
 +tel('b2','Výklad','Bez nadpisu výkladu, text začíná první runou.',lista('RUNE READING')+PRUH+sch(HL+SR)+pan()+'<div class="te">'+casti()+'</div>','s34');
/* návody */
var U=UI.en,STR=Math.ceil(U.gl.length/2);
function list(i){return U.gl.slice(i*2,i*2+2).map(function(x){return '<p class="nvt">'+x+'</p>'}).join('')}
e('c').innerHTML=tel('c1','Oba návody','Text, hlas i listování na střed.',lista('RUNE READING')+sch(popisek('g',U.g.toUpperCase())+popisek('b',U.b))+'<div class="pan ven" data-pan="g"><button class="kz" data-z="1" aria-label="Close">×</button>'+misto()+'<div class="ls">'+list(0)+'</div><div class="kd"><button data-l="-1" aria-label="Back" disabled>‹</button><span>1 / '+STR+'</span><button data-l="1" aria-label="Next">›</button></div></div><div class="pan" data-pan="b"><button class="kz" data-z="1" aria-label="Close">×</button>'+misto()+'<p class="nvt" style="margin-bottom:0">'+U.r+'</p></div><div class="te"><div class="mr">'+D.r.map(function(r){return '<button>'+k(r.n,38)+r.n+'</button>'}).join('')+'</div></div>','s34');
e('c1').querySelector('[data-p=g]').setAttribute('aria-expanded','true');
/* ---- ovládání ---- */
function zavri(ap){[].forEach.call(ap.querySelectorAll('.pan'),function(x){x.classList.remove('ven')});[].forEach.call(ap.querySelectorAll('[data-p]'),function(x){x.setAttribute('aria-expanded','false')})}
function otevri(ap,id){zavri(ap);ap.querySelector('[data-p='+id+']').setAttribute('aria-expanded','true');ap.querySelector('[data-pan='+id+']').classList.add('ven')}
function vsechny(ap){var s=ap.querySelector('.sce');if(s)s.classList.remove('ote')}
/* kámen vyletí ze svého místa ve tvaru doprostřed panelu, slova se objeví vedle něj */
function ukaz(ap,i){var s=ap.querySelector('.sce'),v=s.querySelector('.vys'),r=V.r[i],od=s.querySelector('[data-r="'+i+'"] svg').getBoundingClientRect();
 v.innerHTML='<div class="du">'+k(r,76)+'<div class="sl2">'+slova(r)+'</div></div><p class="na">'+r+'</p><span class="mi2">'+V.m[i]+'</span><p class="rad" style="margin:4px 0 0">Tap the rune to see them all.</p>';s.classList.add('ote');
 var g=v.querySelector('svg'),d=g.getBoundingClientRect(),m=od.width/d.width;g.animate([{transform:'translate('+(od.left+od.width/2-d.left-d.width/2)+'px,'+(od.top+od.height/2-d.top-d.height/2)+'px) scale('+m+')'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,0,.15,1)'})}
function hlas(ap,ano){ap.classList.toggle('ven',ano);ap.classList.toggle('hraje',ano)}
document.addEventListener('click',function(x){var t=x.target,ap=t.closest('.ap'),b;if(!ap)return;
 if(b=t.closest('[data-h]')){if(ap.id==='c1')return;return hlas(ap,b.dataset.h==='1'&&!ap.classList.contains('hraje'))}
 if(b=t.closest('[data-p]')){var o=b.getAttribute('aria-expanded')==='true';vsechny(ap);return o?zavri(ap):otevri(ap,b.dataset.p)}
 if(t.closest('[data-z]'))return zavri(ap);
 if(b=t.closest('[data-j]')){vsechny(ap);otevri(ap,'k');var i=+b.dataset.j;return setTimeout(function(){ukaz(ap,i)},520)}
 if(b=t.closest('[data-r]'))return ukaz(ap,+b.dataset.r);
 if(t.closest('.vys'))return vsechny(ap);
 if(b=t.closest('[data-s]')){var h=b.closest('.hl'),w=h.querySelector('.sl2');if(!h.classList.contains('ote'))w.innerHTML=slova('Kenaz');return h.classList.toggle('ote')}
 if(b=t.closest('[data-l]')){var P=b.closest('.pan'),j=(+P.dataset.i||0)+ +b.dataset.l;P.dataset.i=j;P.querySelector('.ls').innerHTML=list(j);P.querySelector('.kd span').textContent=(j+1)+' / '+STR;var q=P.querySelectorAll('.kd button');q[0].disabled=!j;q[1].disabled=j===STR-1;return}
 if(!t.closest('.pan')&&ap.querySelector('.pan.ven'))zavri(ap)});
</script></body></html>'''
for a, b in (('__CSS__', p['CSS']), ('__CSS5__', CSS5), ('__VT__', q['q']['q']['VT']), ('__POM__', p['POM']), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False)),
             ('__VETY__', json.dumps(q['q']['VETY']['t'], ensure_ascii=False)), ('__UI__', json.dumps(q['UI'], ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-stejna-stavba-a-vyznam.html', STRANKA)
