# Živý náhled 9: kolik místa berou návody na začátku čtení; dnes, lišta se dvěma názvy, jedno slovo u názvu obrazovky, návrh V4.
# Owner 2027-01-01 k W-66: „popripade font tvochu mensi, ale lista stejne velka. / me spis jde o to aby to nezabiralo moc mista pro neco co muze byt
# dulezitejsi. kde se ted vsude na zacatku objevuji tyto dve vety? porovnej pro v4 sedign.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka9.py
# Výšky dnešních řádků změřené v appce v1050 na 360 px (dva řádky po 44 px a mezery = 116 px). Řádek V4 z docs/nahledy/2026-12-28-prostredi-v4.html. UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PATA = os.path.join(TADY, 'stranka5.py')
z = io.open(PATA, encoding='utf-8').read()
q = {'__file__': PATA, '__name__': 'pata'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], PATA, 'exec'), q)
n, p = q['n'], q['p']
CSS5 = z[z.index('/* lišta se schovanými věcmi'):z.index('/* formulář jen naznačený */')]
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kolik místa berou návody</title><style>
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
.ra{display:flex;align-items:center;min-height:44px;margin:4px 0 0}.ra+.ra{margin-top:14px}.ra:last-of-type{margin-bottom:0}.ap .ra button{min-height:44px;font:12px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00;text-align:left}
.do{margin-bottom:10px}.vp{display:flex;align-items:center;gap:14px;height:44px;margin:0}.ap .vp button{min-height:44px;font:10.5px Cinzel,serif;letter-spacing:1.3px;color:#8ba5c0;white-space:nowrap}.ap .vp button:last-child{margin-left:auto;color:#FFBF00}
.rz{display:flex;gap:10px;margin:10px 0 16px}.rz span{flex:1;border:1px solid #24344d;text-align:center;font:11px Cinzel,serif;letter-spacing:1.5px;color:#8ba5c0;padding:11px 0}.rz span:first-child{border-color:#D6A85C;color:#FFBF00}
.ap .male{font-size:9.5px;letter-spacing:1.1px}.s34 .sch button.male{padding:0 6px}
.ap .vr{position:absolute;right:14px;z-index:12;font:10px Cinzel,serif;letter-spacing:.8px;color:#a9bdd1;white-space:nowrap}.ap .vr u,.sch u{text-decoration:none}
#n3 .pan{top:74px}#n4 .pan{top:118px}.zl3{display:flex;justify-content:center;gap:22px;margin:0 30px 16px}.ap .zl3 button{min-height:44px;font:11px Cinzel,serif;letter-spacing:1.3px;color:#8ba5c0;border-bottom:1px solid transparent}.ap .zl3 button.on{color:#FFBF00;border-color:#FFBF00}
/* scéna významu */
.sce{position:relative;min-height:200px}.sce .mriz{transition:opacity .35s}.sce.ote .mriz{opacity:0;pointer-events:none}
.mriz button{display:block;line-height:0;padding:0}
.vys{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;cursor:pointer}.sce.ote .vys{opacity:1;visibility:visible;transition:opacity .3s}
.vys .du{display:flex;align-items:center;gap:20px}.vys .du svg{display:block;filter:drop-shadow(0 0 6px rgba(255,191,0,.5))}.sl2{font:16.5px/1.5 Literata,serif;color:#F2F5F7;text-align:left}.sl2 span{display:block;opacity:0}.ote .sl2 span{animation:sl2 .4s ease both}@keyframes sl2{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
.vys .na{margin-top:12px;font:19px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-transform:uppercase}.vys .mi2{font:10.5px/20px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
.hl .kn{display:block;line-height:0}.hl .du1{display:flex;align-items:center;justify-content:center;transition:gap .35s;gap:0}.hl .du1 .sl2{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}.hl.ote .du1{gap:20px}.hl.ote .du1 .sl2{max-width:210px}
@media(prefers-reduced-motion:reduce){.ap *{animation:none!important;transition:none!important}.sl2 span{opacity:1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Kolik místa berou návody</h1>
<p class="uv">Číslo nad telefonem říká, o kolik návody posunou zbytek stránky dolů. Na zlaté názvy se dá ťuknout.</p>
<div class="telefony str" id="a"></div>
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
/* návody */
var U=UI.en,STR=Math.ceil(U.gl.length/2);
function list(i){return U.gl.slice(i*2,i*2+2).map(function(x){return '<p class="nvt">'+x+'</p>'}).join('')}
function mriz(){return '<div class="mr">'+D.r.map(function(r){return '<button>'+k(r.n,38)+r.n+'</button>'}).join('')+'</div>'}
var RZ='<div class="rz"><span>MY READING</span><span>FOR SOMEONE</span></div>';
function pg(v){return '<div class="pan" data-pan="g"><button class="kz" data-z="1" aria-label="Close">×</button>'+(v||'')+misto()+'<div class="ls">'+list(0)+'</div><div class="kd"><button data-l="-1" aria-label="Back" disabled>‹</button><span>1 / '+STR+'</span><button data-l="1" aria-label="Next">›</button></div></div>'}
function pb(v){return '<div class="pan" data-pan="b"><button class="kz" data-z="1" aria-label="Close">×</button>'+(v||'')+misto()+'<p class="nvt" style="margin-bottom:0">'+U.r+'</p></div>'}
function zal(x){return '<div class="zl3"><button data-t="g" class="'+(x==='g'?'on':'')+'">HOW IT WORKS</button><button data-t="b" class="'+(x==='b'?'on':'')+'">BEFORE WE BEGIN</button></div>'}
function maly(id,x){return popisek(id,x).replace('<button','<button class="male"')}
e('a').innerHTML=tel('n1','Dnes: 116 px','Dva řádky ve formuláři, text vyjíždí z boku (tady neklikací).',lista('RUNE READING')+'<div class="te"><div class="ra"><button>HOW A READING WORKS</button></div>'+RZ.replace('16px','0')+'<div class="ra"><button>BEFORE WE BEGIN</button></div>'+mriz()+'</div>')
 +tel('n2','Lišta s oběma názvy: 34 px','Menší písmo, lišta stejně vysoká jako ostatní.',lista('RUNE READING')+sch(maly('g','HOW A READING WORKS')+maly('b','BEFORE WE BEGIN'))+pg()+pb()+'<div class="te">'+RZ+mriz()+'</div>','s34')
 +tel('n3','Jedno slovo nahoře: 0 px','Na řádku s názvem obrazovky. Druhý návod je v témže panelu.',lista('RUNE READING')+'<button class="vr" data-p="g" aria-expanded="false">HOW IT WORKS</button>'+pg(zal('g'))+pb(zal('b'))+'<div class="te">'+RZ+mriz()+'</div>')
 +tel('n4','Návrh V4: 0 px','Na řádku s volbami, formulář už není. Druhý návod je v témže panelu.',lista('RUNE READING')+pg(zal('g'))+pb(zal('b'))+'<div class="te"><div class="vp"><button>SINGLE RUNE ⌄</button><button>FOR ME ⌄</button><button data-p="g" aria-expanded="false">HOW IT WORKS ›</button></div>'+mriz()+'</div>');
function sch(x){return '<div class="sch ven">'+x+'</div>'}
(function(){var ap=e('n3'),m=ap.getBoundingClientRect().width/ap.offsetWidth,A=ap.getBoundingClientRect(),w=document.createTreeWalker(ap,4),t;while(t=w.nextNode())if(/RUNE READING/.test(t.data)){var g=document.createRange();g.selectNodeContents(t);var q=g.getBoundingClientRect(),v=ap.querySelector('.vr');v.style.height='44px';v.style.top=((q.top+q.height/2-A.top)/m-22)+'px';break}})();
/* ---- ovládání ---- */
function zavri(ap){[].forEach.call(ap.querySelectorAll('.pan'),function(x){x.classList.remove('ven')});[].forEach.call(ap.querySelectorAll('[data-p]'),function(x){x.setAttribute('aria-expanded','false')})}
function otevri(ap,id){zavri(ap);var tl=ap.querySelector('[data-p='+id+']')||ap.querySelector('[data-p]');tl.setAttribute('aria-expanded','true');ap.querySelector('[data-pan='+id+']').classList.add('ven')}
function vsechny(ap){var s=ap.querySelector('.sce');if(s)s.classList.remove('ote')}
/* kámen vyletí ze svého místa ve tvaru doprostřed panelu, slova se objeví vedle něj */
function ukaz(ap,i){var s=ap.querySelector('.sce'),v=s.querySelector('.vys'),r=V.r[i],od=s.querySelector('[data-r="'+i+'"] svg').getBoundingClientRect();
 v.innerHTML='<div class="du">'+k(r,76)+'<div class="sl2">'+slova(r)+'</div></div><p class="na">'+r+'</p><span class="mi2">'+V.m[i]+'</span><p class="rad" style="margin:4px 0 0">Tap the rune to see them all.</p>';s.classList.add('ote');
 var g=v.querySelector('svg'),d=g.getBoundingClientRect(),m=od.width/d.width;g.animate([{transform:'translate('+(od.left+od.width/2-d.left-d.width/2)+'px,'+(od.top+od.height/2-d.top-d.height/2)+'px) scale('+m+')'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,0,.15,1)'})}
function hlas(ap,ano){ap.classList.toggle('ven',ano);ap.classList.toggle('hraje',ano)}
document.addEventListener('click',function(x){var t=x.target,ap=t.closest('.ap'),b;if(!ap)return;
 if(b=t.closest('[data-h]')){return;return hlas(ap,b.dataset.h==='1'&&!ap.classList.contains('hraje'))}
 if(b=t.closest('[data-p]')){var o=b.getAttribute('aria-expanded')==='true';vsechny(ap);return o?zavri(ap):otevri(ap,b.dataset.p)}
 if(t.closest('[data-z]'))return zavri(ap);
 if(b=t.closest('[data-t]'))return otevri(ap,b.dataset.t);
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
n['slozit']('2027-01-01-navody-kolik-mista.html', STRANKA)
