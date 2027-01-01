# Živý náhled 10: první otevření appky a výběr výkladu pro V4.
# Owner 2027-01-01: „to okno na zactku bude potreba pro V4 opravit aby zapadalo do stylu. prijde mi ze je hodne agresivni. mozna jen okno s vyberem. nejaky
# jednoduchy navod pro nekoho kdo nikdy nedelal s runami nebo ma problme s mobily“ · „musime rozhodnout jka se dostat do spreadu … spis lidi pujdou do single cteni
# primo z denni runy, pak ze do nej pujdou jako prvni volba mimo denni runu. panel. okno, choose your reading? … co uzivatel pouziva nejvic ma hned nastavene“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka10.py
# Ceny čte z v2/runar-config.js (SPREAD_COSTS), otázka dne je z dnešní knihovny. Ostatní věty na obrazovkách jsou ukázka znění. UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PATA = os.path.join(TADY, 'stranka5.py')
z = io.open(PATA, encoding='utf-8').read()
q = {'__file__': PATA, '__name__': 'pata'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], PATA, 'exec'), q)
n, p = q['n'], q['p']
CSS5 = z[z.index('/* lišta se schovanými věcmi'):z.index('/* formulář jen naznačený */')]
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>První otevření a výběr výkladu</title><style>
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

.ap .hor{position:absolute;inset:0;z-index:20;background:#0a0c12;padding:0 22px;display:flex;flex-direction:column;transition:opacity .35s,visibility 0s .35s;opacity:0;visibility:hidden}.ap .hor.ven{opacity:1;visibility:visible;transition:opacity .35s}
.zc{width:264px;height:1px;margin:0 auto;background:linear-gradient(90deg,transparent,rgba(255,191,0,.75),transparent)}
.nz{font:15px Cinzel,serif;letter-spacing:3px;color:#FFBF00;text-align:center;margin:0}
.ap .vb{display:block;width:100%;min-height:76px;text-align:center;padding:14px 10px;border-bottom:1px solid rgba(139,165,192,.16)}.vb b{display:block;font:400 13.5px/1.5 Cinzel,serif;letter-spacing:1.8px;color:#FFBF00}.vb span{display:block;font:16px/1.5 Literata,serif;color:#c6d3e0;margin-top:2px}
.aaa{display:flex;align-items:center;justify-content:center;gap:6px;margin:auto 0 26px;font:14px Literata,serif;color:#8ba5c0}.ap .aaa button{width:48px;height:48px;color:#8ba5c0;font-family:Literata,serif;border-bottom:1px solid transparent}.ap .aaa button.on{color:#FFBF00;border-color:#FFBF00}
.rada{position:absolute;left:0;right:0;bottom:0;z-index:9;background:#0a0e17;border-top:1px solid rgba(255,191,0,.3);padding:16px 22px 18px;text-align:center;font:17px/1.5 Literata,serif;color:#F2F5F7;text-wrap:balance}.rada small{display:block;font:11px Cinzel,serif;letter-spacing:1.5px;color:#8ba5c0;margin-bottom:6px}
.v1.velke .rada,.v1.velke .vb span{font-size:20px}.v1.velke .vb b{font-size:15.5px}.v1.velke .ot{font-size:25px}
.ot{font:22px/1.45 Literata,serif;color:#F2F5F7;text-align:center;text-wrap:balance;margin:14px 8px 22px}.jmr{font:17px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-align:center;margin:14px 0 0;text-transform:uppercase}.stred{display:flex;justify-content:center;margin-top:34px}.stred svg{display:block}
.ap .tlc{display:block;margin:0 auto;min-height:48px;padding:0 22px;border:1px solid #D6A85C;font:12px Cinzel,serif;letter-spacing:1.8px;color:#FFBF00}
.sviti{box-shadow:0 0 0 1px rgba(255,191,0,.55),0 0 22px rgba(255,191,0,.28)}.zt .mr{opacity:.5}
.ap .ldr{display:block;width:100%;min-height:46px;margin:14px 0 4px;border:1px solid #D6A85C;font:12px Cinzel,serif;letter-spacing:1.8px;color:#FFBF00}
.vr2{display:flex;align-items:center;height:44px}.ap .vr2 button{min-height:44px;font:10.5px Cinzel,serif;letter-spacing:1.3px;white-space:nowrap;color:#FFBF00}.ap .vr2 button:last-child{margin-left:auto;color:#a9bdd1}
.ap .vk{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:12px;width:100%;min-height:62px;text-align:left;border-bottom:1px solid rgba(139,165,192,.14);padding:5px 4px}.vk b{display:block;font:400 12.5px/1.5 Cinzel,serif;letter-spacing:1.6px;color:#c6d3e0}.vk.on b{color:#FFBF00}.vk em{display:block;font:14px/1.4 Literata,serif;color:#8ba5c0}.vk>span:last-child{font:12.5px Literata,serif;color:#8ba5c0;white-space:nowrap}
.vk .vt,.pan .vk .vt{--vt-c:8px;--vt-m:3px;--vt-r:11px;margin:0;transition:none}.vk .vt-p{height:11px;width:8px;border:1px solid #8ba5c0;border-radius:2px;box-sizing:border-box}.vk.on .vt-p{border-color:#FFBF00}
.pan .vk .vt-horseshoe,.pan .vk .vt-yggdrasil{--vt-c:7px;--vt-m:2px}
.ap .pro{display:flex;gap:22px;justify-content:center;margin-top:12px}.ap .pro button{min-height:44px;font:11px Cinzel,serif;letter-spacing:1.4px;color:#8ba5c0;border-bottom:1px solid transparent}.ap .pro button.on{color:#FFBF00;border-color:#FFBF00}
#m1 .pan,#m2 .pan{top:74px;padding:16px 18px 16px}.pan .nz{font-size:12.5px;letter-spacing:2px;margin:4px 0 8px}
.dnes1{position:absolute;left:16px;right:16px;top:88px;z-index:9;border:1px solid #D6A85C;background:#10141d;padding:22px 16px}.dnes1 p{font:15.5px/1.45 Literata,serif;color:#8fb0d8;margin:0 0 16px}.dnes1 .nz{text-align:left;font-size:13.5px;letter-spacing:2px;margin:12px 0 8px}.dnes1 i{display:block;text-align:center;font:600 13.5px/1.35 Cinzel,serif;letter-spacing:1.6px;padding:18px 10px;background:#F0BC42;color:#10141d}.dnes1 i+i{background:none;border:1px solid #D6A85C;color:#D6A85C;font:10.5px Cinzel,serif;margin-top:12px;padding:14px}
/* scéna významu */
.sce{position:relative;min-height:200px}.sce .mriz{transition:opacity .35s}.sce.ote .mriz{opacity:0;pointer-events:none}
.mriz button{display:block;line-height:0;padding:0}
.vys{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;cursor:pointer}.sce.ote .vys{opacity:1;visibility:visible;transition:opacity .3s}
.vys .du{display:flex;align-items:center;gap:20px}.vys .du svg{display:block;filter:drop-shadow(0 0 6px rgba(255,191,0,.5))}.sl2{font:16.5px/1.5 Literata,serif;color:#F2F5F7;text-align:left}.sl2 span{display:block;opacity:0}.ote .sl2 span{animation:sl2 .4s ease both}@keyframes sl2{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
.vys .na{margin-top:12px;font:19px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-transform:uppercase}.vys .mi2{font:10.5px/20px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
.hl .kn{display:block;line-height:0}.hl .du1{display:flex;align-items:center;justify-content:center;transition:gap .35s;gap:0}.hl .du1 .sl2{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}.hl.ote .du1{gap:20px}.hl.ote .du1 .sl2{max-width:210px}
@media(prefers-reduced-motion:reduce){.ap *{animation:none!important;transition:none!important}.sl2 span{opacity:1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>První otevření a výběr výkladu</h1>
<p class="uv">Všechno zlaté se dá ťuknout. Věty na obrazovkách jsou ukázka, ne hotové znění.</p>
<h3>1. První otevření</h3><div class="telefony str" id="a"></div>
<h3>2. Výběr výkladu</h3><div class="telefony str" id="b"></div>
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
var CENY=__CENY__,VYKL=[['single','SINGLE RUNE','One rune, one image',1,'single'],['norns','NORNS','How it came to this',3,'norns'],['kriz','COMPASS','One matter from all sides',5,'cross'],['horseshoe','HORSESHOE','Where it is moving',7,'horseshoe'],['yggdrasil','YGGDRASIL','The whole picture',9,'yggdrasil']];
var DEN='Othila';
function tv(v){var x='';for(var i=1;i<=v[3];i++)x+='<span class="vt-p vt-p'+i+'"></span>';return '<div class="vt vt-'+v[0]+'">'+x+'</div>'}
function radky(on){return VYKL.map(function(v,i){var c=CENY[v[4]];return '<button class="vk'+(i===on?' on':'')+'" data-v="'+i+'">'+tv(v)+'<span><b>'+v[1]+'</b><em>'+v[2]+'</em></span><span>'+c+(c===1?' reading':' readings')+'</span></button>'}).join('')}
var PRO='<div class="pro"><button class="on" data-k="0">FOR ME</button><button data-k="1">FOR SOMEONE</button></div>';
var LDR='<button class="ldr" data-los="1">LET THE RUNES DECIDE</button>';
/* první otevření: volba, pak runa dne s jednou větou nápovědy u každého kroku */
var UVOD='<div class="hor ven" data-uv="1"><p class="nz" style="margin:118px 0 16px">FIRST TIME HERE?</p><div class="zc"></div><button class="vb" data-nov="1"><b>YES, SHOW ME HOW</b><span>Draw your first rune with help.</span></button><button class="vb" data-nov="0"><b>I KNOW MY WAY</b><span>Go straight to the runes.</span></button><div class="aaa">Text size <button class="on" data-aa="0" style="font-size:16px" aria-label="Normal text">A</button><button data-aa="1" style="font-size:23px" aria-label="Larger text">A</button></div></div>';
function rada(i,x){return '<div class="rada"><small>'+i+' OF 3</small>'+x+'</div>'}
function krok(ap,i,pomoc){var te=ap.querySelector('.te'),ra=ap.querySelector('.rada');if(ra)ra.remove();ap.dataset.po=pomoc?1:'';te.scrollTop=0;
 if(i===1){te.innerHTML=(pomoc?'':'')+LDR+mriz();te.style.paddingBottom=pomoc?'130px':'';if(pomoc)te.querySelector('.ldr').classList.add('sviti')}
 if(i===2)te.innerHTML='<div class="stred">'+k(DEN,104)+'</div><p class="jmr">'+DEN+'</p><p class="ot">'+DNY[DEN].zl+'</p>'+(pomoc?'<button class="tlc" data-dal="3">NEXT</button>':'<button class="tlc" data-cist="1">OPEN THE READING</button>');
 if(i===3)te.innerHTML='<div class="stred">'+k(DEN,104)+'</div><p class="jmr">'+DEN+'</p><p class="ot">'+DNY[DEN].zl+'</p><button class="tlc sviti" data-cist="1">OPEN THE READING</button>';
 if(pomoc)ap.insertAdjacentHTML('beforeend',rada(i,['','Each stone carries a rune. Tap the button and one of them will be yours for today.','This is a question for your day. It does not tell the future. Keep it with you, or let it go.','If you want to know more, the rune has a whole reading for you. You can also stop here.'][i]))}
function cteni(ap){var ra=ap.querySelector('.rada');if(ra)ra.remove();ap.querySelector('.nv span').textContent='RUNE READING ⌄';ap.querySelector('.te').innerHTML='<div class="stred">'+k(DEN,64)+'</div><p class="jmr">'+DEN+'</p>'+misto()+'<div style="margin:26px 40px">'+pruhy([96,88,100,72,94,60])+'</div><p class="rad">Here follows the reading of this one rune.</p><button class="tlc" data-znovu="1" style="margin-top:20px">START AGAIN</button>'}
e('a').innerHTML=tel('o1','Dnes','Rámeček přes obrazovku, plné tlačítko a tři odstavce ke čtení.',lista('RÚNAR')+'<div class="te"></div><div class="dnes1">'+k('Ansuz',46)+'<p class="nz">WHERE TO START</p><p>I speak in images, not in plain answers. Each reading is a picture with a rune inside it.</p><p>Begin in the Runes Collection. Under every rune I tell you how I see it, and what to look for when it comes to you.</p><p>You will find this again under “How a reading works”.</p><i>OPEN THE RUNES COLLECTION</i><i>LATER</i></div>')
 +tel('o2','Návrh','Dvě volby. Kdo chce pomoc, vytáhne si rovnou runu dne a u každého kroku má jednu větu.',lista('RUNE OF THE DAY')+'<div class="te"></div>'+UVOD);
/* výběr výkladu */
function radek(i,pro){return '<div class="vr2"><button data-p="v" aria-expanded="false">'+VYKL[i][1]+' · '+(pro?'FOR SOMEONE':'FOR ME')+' ⌄</button><button data-p="g" aria-expanded="false">HOW IT WORKS</button></div>'}
function vyber(i){return '<div class="pan" data-pan="v"><button class="kz" data-z="1" aria-label="Close">×</button><p class="nz">CHOOSE YOUR READING</p><div class="rk">'+radky(i)+'</div>'+PRO+'</div>'}
function obr(i,pro){return radek(i,pro)+LDR+mriz()}
e('b').innerHTML=tel('m1','A. Nastavené předem, změna na ťuknutí','Kameny jsou hned vidět. Ťukni na SINGLE RUNE · FOR ME.',lista('RUNE READING')+vyber(0)+pg(zal('g'))+pb(zal('b'))+'<div class="te">'+obr(0,0)+'</div>')
 +tel('m2','B. Výběr pokaždé','Nejdřív vybereš, pak přijdou kameny. O krok víc u každého čtení.',lista('RUNE READING')+pg(zal('g'))+pb(zal('b'))+'<div class="te"><p class="nz" style="margin:30px 0 12px;font-size:13px">CHOOSE YOUR READING</p><div class="rk">'+radky(-1)+'</div>'+PRO+'</div>');
function nastav(ap){var i=+ap.dataset.v||0,pro=+ap.dataset.k||0;ap.querySelector('.te').innerHTML=obr(i,pro).replace(ap.id==='m2'?'data-p="v"':'~','data-zpetv="1"')}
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
 if(b=t.closest('[data-aa]')){ap.classList.toggle('velke',b.dataset.aa==='1');[].forEach.call(ap.querySelectorAll('[data-aa]'),function(q){q.classList.toggle('on',q===b)});return}
 if(b=t.closest('[data-nov]')){ap.querySelector('.hor').classList.remove('ven');return krok(ap,1,b.dataset.nov==='1')}
 if(t.closest('[data-cist]'))return cteni(ap);
 if(t.closest('[data-znovu]')){ap.querySelector('.nv span').textContent='RUNE OF THE DAY ⌄';return ap.querySelector('.hor').classList.add('ven')}
 if(b=t.closest('[data-dal]'))return krok(ap,+b.dataset.dal,true);
 if(ap.id==='o2'&&(t.closest('[data-los]')||t.closest('.mr button')))return krok(ap,2,!!ap.dataset.po);
 if(b=t.closest('[data-k]')){ap.dataset.k=b.dataset.k;[].forEach.call(ap.querySelectorAll('[data-k]'),function(q){if(q!==ap)q.classList.toggle('on',q===b)});if(ap.id==='m1')nastav(ap);return}
 if(b=t.closest('[data-v]')){if(b!==ap){ap.dataset.v=b.dataset.v;[].forEach.call(ap.querySelectorAll('.vk'),function(q){q.classList.toggle('on',q===b)});nastav(ap);return zavri(ap)}}
 if(t.closest('[data-zpetv]')){ap.querySelector('.te').innerHTML='<p class="nz" style="margin:30px 0 12px;font-size:13px">CHOOSE YOUR READING</p><div class="rk">'+radky(+ap.dataset.v||0)+'</div>'+PRO;ap.dataset.k=0;return}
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
CFG = io.open(os.path.join(TADY, '..', '..', '..', 'v2', 'runar-config.js'), encoding='utf-8').read()
CENY = {a: int(b) for a, b in re.findall(r'(\w+):\s+\{ free: \w+,\s+credits: (\d+)', CFG)}
for a, b in (('__CENY__', json.dumps(CENY)), ('__CSS__', p['CSS']), ('__CSS5__', CSS5), ('__VT__', q['q']['q']['VT']), ('__POM__', p['POM']), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False)),
             ('__VETY__', json.dumps(q['q']['VETY']['t'], ensure_ascii=False)), ('__UI__', json.dumps(q['UI'], ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-prvni-otevreni-a-vyber.html', STRANKA)
