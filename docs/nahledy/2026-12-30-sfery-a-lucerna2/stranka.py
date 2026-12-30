# Živý náhled: jak vypadá výběr sféry (cesty runy) a jak má Lucerna 2 vypadat jako mindfulness (owner 2026-12-30: „u sfer neni rozhodnuto jak to
# vzhledove bude vypadat“ · „lucerna 2 je mindfullness a tak by mela vizualne vysputovat. jak to udelat?“ · „muzeme zacit od textu a popripade grafiku doplnit“).
#   python -X utf8 docs/nahledy/2026-12-30-sfery-a-lucerna2/stranka.py
# Telefon, styly, význam runy a světlo po kameni se berou z ../2026-12-30-vyznam-runy/stranka.py (ta z ../2026-12-28-prostredi-v4/stranky.py),
# ať vzhled nežije ve dvou kopiích. UI v EN. Texty čtení, Lucerny 1 a Lucerny 2 = schválené z hesla Kenaz a z appky. Nové (návrh): věta s oběma
# stranami pod jménem sféry (VETY), řádek obecného čtení, řádek s cenou = spread_cost z appky.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-30-vyznam-runy', 'stranka.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
n = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("STRANKA = r'''")], VZOR, 'exec'), n)
styl_v = zdroj[zdroj.index('.ap{touch-action:manipulation}'):zdroj.index("</style></head>")]
KUS = zdroj[zdroj.index("var SIP='<svg"):zdroj.index("var P=[['1. Sv")].replace('__PUVOD__', '')
BOTA = n['B']['ct']
JS = r"""
const cp=require('child_process');const c=cp.execFileSync('git',['show','HEAD:v2/runar-character.js'],{encoding:'utf8',maxBuffer:1<<27});
const i=c.indexOf('var SFERY_VETY = {'),V=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return SFERY_VETY')().Kenaz.konvice;
const o=(c.match(/The kettle whistles, but the page on the table is only half written\./)||[])[0];if(!o)throw 'obraz konvice v kodu neni';
console.log(JSON.stringify([o,V.v2[0],V.v3,V.v4]));
"""
KONVICE = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
VETY = ['Once seen, a thing can be spoken of, or lived with in silence.', 'One more change can make a thing, or spoil it.',
        'A thing lasts while it is tended, and tending it takes from the rest.']

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Výběr sféry a Lucerna 2</title><style>
__ZAKLAD____STYL__
__STYLV__
.uvod{margin:2px 8px 6px;text-align:center;font:15px/1.5 Literata,serif;color:#a9bdd1}.cena{margin:14px 8px 0;text-align:center;font:14px/1.5 Literata,serif;color:#8ba5c0}
.ap .rv_{display:block;margin:10px auto 0;min-height:44px;padding:0 14px;font:12px Cinzel,serif;letter-spacing:1.5px;color:#D6A85C}
.byl{display:block;margin-top:5px;font:13.5px/1.4 Literata,serif;color:#8ba5c0}.ap button.byl{min-height:44px;color:#D6A85C;width:100%}.byl .sip{transform:rotate(-90deg);margin-left:5px;width:9px;height:9px}
/* A: jen slova */
.sA{margin-top:0}.sA .ra{padding:10px 4px 8px;text-align:center;transition:opacity .35s}.ap .sA .vol{display:block;width:100%}.sA b{display:block;font:500 18px/1.3 Cinzel,serif;letter-spacing:1.4px;color:#FFBF00}.sA i{display:block;margin:6px auto 0;max-width:290px;font:16.5px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance}
.jde .ra:not(.on),.jde .cena,.jde .rv_{opacity:.18}.jde .ra.on b{text-shadow:0 0 16px rgba(255,191,0,.75)}.ra b{transition:text-shadow .35s}
/* B: kapitoly */
.sB{margin-top:12px}.sB .ra{transition:opacity .35s}.ap .sB .vol{display:grid;grid-template-columns:34px 1fr;width:100%;text-align:left;min-height:56px;align-items:center}.sB u{text-decoration:none;font:13px Cinzel,serif;letter-spacing:1px;color:#8ba5c0}.sB b{font:500 17px/1.3 Cinzel,serif;letter-spacing:1.2px;color:#FFBF00}
.sB .ob_{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s cubic-bezier(.3,0,.15,1)}.sB .ob_>div{overflow:hidden;padding-left:34px;visibility:hidden;transition:visibility .42s}.sB .ra.on .ob_{grid-template-rows:1fr}.sB .ra.on .ob_>div{visibility:visible}.sB i{display:block;font:17px/1.55 Literata,serif;color:#E6E2D8}.sB .bt{margin-top:14px}.sB .cena{text-align:left;margin:8px 0 18px}
.sB.vy .ra:not(.on) b,.sB.vy .ra:not(.on) u{opacity:.45}.sB .byl{text-align:left}.ap .sB button.byl{text-align:left;padding:0}
/* C: karta */
.kar{display:flex;gap:10px;margin:2px -16px 0;padding:0 34px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.kar .ra{flex:0 0 292px;scroll-snap-align:center;text-align:center;transition:opacity .35s;opacity:.35}.kar .ra.on{opacity:1}.kar u{display:block;text-decoration:none;font:13px Cinzel,serif;letter-spacing:2px;color:#8ba5c0}.kar .kr_{height:148px;display:flex;align-items:center;justify-content:center}.kar .kr_ svg{width:156px;height:139px;overflow:visible}
.kar b{display:block;font:500 19px/1.3 Cinzel,serif;letter-spacing:1.6px;color:#FFBF00}.kar i{display:block;margin:7px auto 0;max-width:262px;min-height:50px;font:16.5px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance}
.tec{display:flex;justify-content:center;gap:4px;margin-top:4px}.ap .tec button{width:32px;height:32px;padding:0;position:relative}.tec button::before{content:'';position:absolute;left:13px;top:13px;width:6px;height:6px;border-radius:50%;background:#3a5a85}.tec button.on::before{background:#FFBF00}.sC .bt{margin-top:4px}.sC .cena{margin-top:8px}.sC .rv_{margin-top:2px}
.kr_ svg *{fill:none;stroke:#D6A85C;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.kr_ svg .sve{fill:url(#sve);stroke:none}.kr_ svg .sla{opacity:.45;stroke-dasharray:3 5}.kr_ svg .pla{fill:rgba(255,191,0,.16);stroke:#FFBF00}
/* staré čtení z deníku */
.dat{margin-top:12px}
/* počítač */
.sir{position:relative;width:980px;max-width:100%;padding:0 0 34px;outline:1px solid #2a3650;background:radial-gradient(ellipse 90% 60% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;overflow:hidden}.sir button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}
.sir .stre{text-align:center;padding:26px 20px 6px}.sir .tri{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 26px 0}.sir .ra{padding:16px 14px;text-align:center;transition:opacity .35s}.sir .ra b{display:block;font:500 18px/1.3 Cinzel,serif;letter-spacing:1.3px;color:#FFBF00}.sir .ra i{display:block;margin:8px auto 0;max-width:250px;font:16.5px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance}.sir .tri:hover .ra:not(:hover){opacity:.5}.sir button.byl{display:block;width:100%;min-height:44px;margin-top:4px;color:#D6A85C;font:13.5px Literata,serif}.sir .rv_{display:block;margin:14px auto 0;min-height:44px;font:12px Cinzel,serif;letter-spacing:1.5px;color:#D6A85C}
@media(max-width:760px){.sir .tri{grid-template-columns:1fr}}
/* Lucerna 2 */
.ap .li span,.ap .nv span{transition:opacity 1.2s}.ap.tis .li span,.ap.tis .nv span{opacity:.16}.ap .te{transition:opacity 1.1s}.ap.tis .te{opacity:0;pointer-events:none}
.l2{position:absolute;left:0;right:0;top:74px;bottom:0;overflow:hidden;z-index:4;cursor:pointer}.l2 .tma{position:absolute;inset:0;background:#05070b;animation:nab 1.4s both}
.l2 .hal{position:absolute;left:50%;top:var(--hy);width:560px;height:560px;margin:-280px 0 0 -280px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,60,.34),rgba(255,180,30,.13) 42%,rgba(255,170,0,.04) 68%,transparent)}
.l2 .vt_{position:absolute;left:26px;right:26px;text-align:center;font:21px/1.5 Literata,serif;color:#F6F1E4;text-wrap:balance}.l2 .vt_ span{animation:nab 1.6s var(--od) both}.l2 .vt_ .d2{display:block;margin-top:18px}
.l2 .pn_{position:absolute;left:26px;right:26px;bottom:34px;animation:nab 1.6s var(--od) both}.l2 .pn_ input{width:100%;background:none;border:0;border-bottom:1px solid #3a5a85;color:#E6E2D8;font:16px Literata,serif;padding:10px 0;outline:0;border-radius:0}.l2 .pn_ input:focus{border-color:#FFBF00}.l2 .pn_ input::placeholder{color:#8ba5c0;opacity:1}.l2 .pn_ p{margin-top:9px;font:13.5px Literata,serif;color:#8ba5c0;text-align:center}
.l2.hned *{animation-delay:0s!important;animation-duration:.4s!important}.l2.hned .hal,.l2.hned .fl{animation-duration:10s!important}
/* 1 dech světla: 4 s se rozlévá, 6 s ustupuje */
.d1 .hal{width:460px;height:460px;margin:-230px 0 0 -230px;animation:dech 10s 1s ease-in-out infinite both}@keyframes dech{0%,100%{transform:scale(.55);opacity:.6}40%{transform:scale(1.12);opacity:1}}.d1 .pl_{position:absolute;left:50%;margin-left:-13px;top:calc(var(--hy) - 19px);animation:nab 1.4s both}
/* 2 odstup: lucerna vystoupá, světlo se rozlije a místo, kde svítila, zůstane malé dole */
.d2_ .hal{animation:roz 4.2s .2s cubic-bezier(.3,0,.15,1) both}@keyframes roz{0%{transform:translateY(120px) scale(.35);opacity:.9}100%{transform:scale(1.75);opacity:.85}}.d2_ .lam{position:absolute;left:0;right:0;top:0;animation:sto 4.2s .2s cubic-bezier(.3,0,.15,1) both}@keyframes sto{0%{transform:translateY(130px) scale(1)}100%{transform:translateY(14px) scale(.5)}}
.d2_ .kol{position:absolute;left:50%;top:0;width:360px;height:318px;margin-left:-180px;animation:pad_ 4.2s .2s cubic-bezier(.3,0,.15,1) both}@keyframes pad_{0%{transform:translateY(10px);opacity:.8}100%{transform:translateY(304px) scale(.3);opacity:.6}}.d2_ .kol span{position:absolute;transform:translate(-50%,-50%);width:104px;text-align:center;font:15.5px/1.3 Literata,serif;color:#a9bdd1}.d2_ .kol b{font-weight:400;animation:zmi 2.2s 1s both}.d2_ .kol span::after{content:'';position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#D6A85C;animation:nab 2s 2s both}
/* 3 ticho: žádná kresba, jedna věta, pak jen otázka a čára, která se pomalu dotáhne */
.d3 .pr{position:absolute;left:26px;right:26px;top:210px;text-align:center;font:22px/1.5 Literata,serif;color:#E6E2D8;text-wrap:balance;animation:prijde 6.5s 1.2s both}@keyframes prijde{0%{opacity:0}22%,78%{opacity:1}100%{opacity:0}}.d3 .vt_{top:200px;font-size:24px}.d3 .car{position:absolute;left:50%;top:372px;width:200px;height:1px;margin-left:-100px;background:linear-gradient(90deg,transparent,#D6A85C 20%,#D6A85C 80%,transparent);transform-origin:50% 50%;animation:car 9s 9.5s linear both}@keyframes car{0%{transform:scaleX(0)}}
.d3.hned .pr{animation:none!important;opacity:1;top:96px;font-size:17px;color:#a9bdd1}
@media(prefers-reduced-motion:reduce){.l2 .hal,.l2 .lam{animation:none!important;transform:scale(1)}.d2_ .lam{transform:translateY(14px) scale(.5)}.d2_ .kol b{display:none}.d2_ .kol{animation:none!important;transform:translateY(304px) scale(.3);opacity:.6}.d3 .pr{animation:none!important;opacity:1;top:96px;font-size:17px;color:#a9bdd1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__<linearGradient id="sve" x1="0" x2="1"><stop offset="0" stop-color="#FFBF00" stop-opacity=".5"/><stop offset="1" stop-color="#FFBF00" stop-opacity="0"/></linearGradient></svg>
<h1>Výběr sféry a Lucerna 2</h1>
<p class="uv">Telefony jsou živé. Ťuknutím na sféru se otevře čtení, ‹ BACK vede zpátky. Taking Shape v náhledu čtení nemá, proto šedé pruhy.</p>
<h2>1. Výběr sféry po tahu</h2>
<p class="uv">Přepni účet, věty pod názvy a jestli má být v nabídce i obecné čtení.</p>
<div class="ov" id="o1"></div><div class="ov" id="o2"></div><div class="ov" id="o3"></div>
<div class="telefony" id="p1"></div>
<h2>2. Totéž na počítači</h2>
<p class="uv">Na šířku se tři sféry vejdou vedle sebe, takže se nemusí posouvat. Najetím myší ostatní dvě ustoupí.</p>
<div id="p2"></div>
<h2>3. Lucerna 2</h2>
<p class="uv">Ťukni na HOLD THE LANTERN HIGHER. Kdo nechce čekat, ťukne do obrazovky a celý text je tam hned.</p>
<div class="ov"><button id="znovu">Vrátit všechny tři na začátek</button></div>
<div class="telefony" id="p3"></div>
<script>__STROJ__
__VEJDI____KUS__
var VETY=__VETY__,CT=[__BOTA__,null,__KONVICE__],RIM=['I','II','III'],U={ucet:2,strany:1,cela:0},stareV=obraz,VF=[];
var CTENO=[null,'12 November',null];
var KRESBY=['<svg viewBox="0 0 168 150"><path class="sve" d="M52 28L160 96L160 138L52 122z"/><path d="M26 122V20h26v102M52 20l-19 10v98l19-6"/><path d="M8 122h18M52 122h108"/><path d="M104 122c0-9 6-14 14-14s13 5 13 14"/></svg>',
 '<svg viewBox="0 0 168 150"><path class="sla" d="M34 30h100v92H34z"/><path d="M46 62h76c0 32-14 50-38 50S46 94 46 62z"/><path d="M46 62c0-6 17-10 38-10s38 4 38 10-17 10-38 10-38-4-38-10z"/><path d="M68 112h32"/></svg>',
 '<svg viewBox="0 0 168 150"><path class="pla" d="M84 40c4 18 20 26 20 46a20 20 0 0 1-40 0c0-9 5-14 8-20 3 5 5 8 8 8 4-9-1-20 4-34z"/><path d="M36 62c-6 30 8 58 40 66M132 62c6 30-8 58-40 66"/></svg>'];
function sip(){return SIP}
function byl(i){if(!CTENO[i])return '';return U.ucet===2?'<button class="byl" data-x="stare">last read '+CTENO[i]+sip()+'</button>':'<span class="byl">read before</span>'}
function veta(i){return U.strany?VETY[i]:D.m[i]}
var CELA=['The Whole Rune','The rune itself, without choosing a way.'];
function kolik(){return U.cela?4:3}
function jm(i){return i>2?CELA[0]:CESTY[i]}function ve_(i){return i>2?CELA[1]:veta(i)}function by(i){return i>2?'':byl(i)}
function rady(f){var o='';for(var i=0;i<kolik();i++)o+=f(i);return o}
var CENA='<p class="cena">Choosing a way costs one rune reading.</p>',RUN='<button class="rv_" data-x="runar">LET RÚNAR CHOOSE</button>',UV='<p class="uvod">Three ways this rune can go.</p>';
function sfery(s){var h=lista('RUNE READING',1,1)+'<div class="te">'+hlava(s,s.t==='C'?56:76)+nap(1);
 if(s.t==='A')h+='<div class="sA">'+rady(function(i){return '<div class="ra" data-i="'+i+'"><button class="vol" data-x="vol"><b>'+jm(i)+'</b><i>'+ve_(i)+'</i></button>'+by(i)+'</div>'})+'</div>'+CENA+RUN;
 if(s.t==='B')h+='<div class="sB">'+rady(function(i){return '<div class="ra" data-i="'+i+'"><button class="vol" data-x="rozbal" aria-expanded="false"><u>'+(RIM[i]||'')+'</u><b>'+jm(i)+'</b></button><div class="ob_"><div><i>'+ve_(i)+'</i>'+by(i)+'<button class="bt" data-x="vol">OPEN THE READING</button><p class="cena">Costs one rune reading.</p></div></div></div>'})+'</div>'+RUN;
 if(s.t==='C')h+='<div class="sC"><div class="kar" tabindex="0" aria-label="Three ways">'+rady(function(i){return '<div class="ra'+(i===s.i?' on':'')+'" data-i="'+i+'"><u>'+(RIM[i]||'')+'</u><div class="kr_">'+(KRESBY[i]||k('Kenaz',84))+'</div><b>'+jm(i)+'</b><i>'+ve_(i)+'</i>'+(by(i)||'<span class="byl">&nbsp;</span>')+'</div>'})+'</div><div class="tec">'+rady(function(i){return '<button data-x="tecka" data-i="'+i+'" class="'+(i===s.i?'on':'')+'" aria-label="'+jm(i)+'"></button>'})+'</div><button class="bt" data-x="vol">OPEN THE READING</button><p class="cena">Costs one rune reading.</p>'+RUN+'</div>';
 return h+'</div>'}
obraz=function(s){
 if(s.misto==='sfery')return sfery(s);
 if(s.misto==='ct'){var c=s.i>2?null:CT[s.i];return lista('RUNE READING',1,1)+'<div class="te">'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">'+jm(s.i)+'</p><div class="ct">'+svicka()+(c?'<p class="tx">'+c.join(' ')+'</p>':pruhy(7))+'</div></div>'}
 if(s.misto==='stare')return lista('JOURNAL',1,1)+'<div class="te"><p class="dat">12 November 2026</p>'+hlava(s,64)+'<p class="kw" style="margin:2px 0 14px">Taking Shape</p>'+pruhy(6)+'<p class="pn">What stayed with you</p>'+pruhy(1)+'</div>';
 if(s.misto==='lu')return lista('RUNE READING',1,1)+'<div class="te"><div data-lu class="sviti">'+kamSviti(s,9)+'</div><div class="l3t"><p>'+L1+'</p></div><button class="bt" data-x="vys">HOLD THE LANTERN HIGHER</button></div>';
 return stareV(s)};
function rozsvit(z){var m=z.querySelector('.ko_');if(!m)return;m.classList.add('vy');m.querySelector('.st4').classList.add('on');var p=m.querySelector('.sp');p.style.transform='scale(1.5)';p.style.opacity=1}
var V1=L2.split('. ')[0]+'.',V2=L2.split('. ')[1];
function druha(d){var p='<div class="pn_" style="--od:'+[0,11,8.5,15][d]+'s"><input placeholder="What stayed with you" aria-label="What stayed with you"><p>The Lantern is kept in your journal.</p></div>';
 if(d===1)return '<div class="l2 d1" style="--hy:170px"><div class="tma"></div><div class="hal"></div>'+plam(26)+'<p class="vt_" style="top:286px"><span style="--od:2.4s">'+V1+'</span><span class="d2" style="--od:6.6s">'+V2+'</span></p>'+p+'</div>';
 if(d===2)return '<div class="l2 d2_" style="--hy:210px"><div class="tma" style="animation-duration:3s"></div><div class="hal"></div><div class="kol">'+STAGES.map(function(a,i){return '<span style="left:'+MISTA4[i][0]+'px;top:'+MISTA4[i][1]+'px"><b>'+a+'</b></span>'}).join('')+'</div><div class="lam sviti">'+kresbaL(74)+'</div><p class="vt_" style="top:120px"><span style="--od:3.4s">'+V1+'</span><span class="d2" style="--od:6.4s">'+V2+'</span></p>'+p+'</div>';
 return '<div class="l2 d3"><div class="tma"></div><p class="pr">'+V1+'</p><p class="vt_"><span style="--od:8s">'+V2+'</span></p><i class="car"></i>'+p+'</div>'}
function telS(kam,nazev,popis,zac){var a=telV(kam,nazev,popis,Object.assign({v:1,i:0},zac)),z=a.z,s=a.s,bezi=false;
 function na(misto,i){s.misto=misto;if(i!=null)s.i=i;s.oz=null;z.classList.remove('tis');a.znovu();po()}
 function po(){if(s.misto==='lu')rozsvit(z);var kr=z.querySelector('.kar');if(kr){var ka=kr.children[s.i];if(ka)kr.scrollLeft=ka.offsetLeft-(kr.clientWidth-ka.offsetWidth)/2;kr.addEventListener('scroll',function(){var st=kr.scrollLeft+kr.clientWidth/2,b=0,mi=1e9;[].forEach.call(kr.children,function(c,i){var d=Math.abs(c.offsetLeft+c.offsetWidth/2-st);if(d<mi){mi=d;b=i}});if(b!==s.i){s.i=b;[].forEach.call(kr.children,function(c,i){c.classList.toggle('on',i===b)});[].forEach.call(z.querySelectorAll('.tec button'),function(c,i){c.classList.toggle('on',i===b)})}},{passive:true})}}
 function otevri(i){if(bezi)return;bezi=true;var r=z.querySelector('.ra[data-i="'+i+'"]');z.querySelector('.te').classList.add('jde');[].forEach.call(z.querySelectorAll('.ra'),function(q){q.classList.toggle('on',q===r)});
  setTimeout(function(){bezi=false;na('ct',i);z.querySelector('.te').animate([{opacity:0},{opacity:1}],{duration:KLID?1:450})},KLID?1:620)}
 /* rodič + capture: běží dřív než posluchače telefonu, který ‹ BACK jinak zastaví */
 z.parentNode.addEventListener('click',function(e){var b=e.target.closest('[data-x]'),zp=e.target.closest('[data-j=zpet]'),l2=z.querySelector('.l2');
  if(zp){if(s.oz!=null)return;e.stopPropagation();if(l2){l2.remove();z.classList.remove('tis');return}if(s.misto==='ct'||s.misto==='stare')na('sfery');return}
  if(l2){if(!e.target.closest('input')){l2.classList.add('hned')}e.stopPropagation();return}
  if(!b)return;e.stopPropagation();var ra=b.closest('.ra'),i=ra?+ra.dataset.i:s.i;
  switch(b.dataset.x){case 'vol':otevri(i);break;case 'stare':na('stare',i);break;
   case 'runar':var kan=[0,1,2].filter(function(q){return !CTENO[q]});otevri(kan[Math.floor(Math.random()*kan.length)]);break;
   case 'rozbal':var on=!ra.classList.contains('on'),v=ra.parentNode;[].forEach.call(v.children,function(q){q.classList.toggle('on',on&&q===ra);q.querySelector('.vol').setAttribute('aria-expanded',on&&q===ra)});v.classList.toggle('vy',on);break;
   case 'tecka':var kr=z.querySelector('.kar'),ka=kr.children[+b.dataset.i];kr.scrollTo({left:ka.offsetLeft-(kr.clientWidth-ka.offsetWidth)/2,behavior:KLID?'auto':'smooth'});break;
   case 'vys':z.classList.add('tis');z.insertAdjacentHTML('beforeend',druha(s.d));break}},true);
 a.na=na;po();return a}
var SF=[['A. Jen slova','Názvy a věty na střed, bez linek a rámečků. Ťuknutí na sféru rovnou otevře čtení.','A'],['B. Kapitoly','Nejdřív jen názvy, jako obsah knihy. Po ťuknutí se rozbalí věta a tlačítko.','B'],['C. Jako tarotová karta','Číslo, kresba, název. Jedna sféra na obrazovku, mezi nimi se přejíždí prstem. Bez rámečku.','C']].map(function(q){return telS('p1',q[0],q[1],{misto:'sfery',t:q[2]})});
var LU=[['1. Dech světla','Všechno zhasne a zůstane plamen. Světlo se kolem něj čtyři sekundy rozlévá a šest ustupuje.',1],['2. Odstup','Lucerna vystoupá a světlo se rozlije do šířky. Oblasti života se zmenší na pár světýlek dole.',2],['3. Ticho','Žádná kresba. První věta přijde a odejde, zůstane jen otázka a pod ní se pomalu dotahuje čára.',3]].map(function(q){return telS('p3',q[0],q[1],{misto:'lu',d:q[2],ucet:2})});
function pocitac(){document.getElementById('p2').innerHTML='<div class="sir">'+lista('RUNE READING',1,1)+'<div class="stre">'+k('Kenaz',84)+'<p class="na" style="margin-top:10px">Kenaz</p><p class="uvod" style="margin-top:8px">Three ways this rune can go.</p></div><div class="tri">'+[0,1,2].map(function(i){return '<div class="ra"><button><b>'+CESTY[i]+'</b><i>'+veta(i)+'</i></button>'+byl(i)+'</div>'}).join('')+'</div>'+CENA+RUN+'</div>'}
pocitac();
[['o1',['Rune Seeker a Rune Walker','Rune Wanderer (přesné datum)'],'ucet',[1,2]],['o2',['Věta s oběma stranami (nová)','Krátká věta z dnešního náhledu'],'strany',[1,0]],['o3',['Bez obecného čtení','S obecným čtením'],'cela',[0,1]]].forEach(function(o){var el=document.getElementById(o[0]);
 function kr(){el.innerHTML=o[1].map(function(n,i){return '<button data-v="'+o[3][i]+'" class="'+(U[o[2]]===o[3][i]?'on':'')+'">'+n+'</button>'}).join('')}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;U[o[2]]=+b.dataset.v;kr();SF.forEach(function(a){a.na('sfery',Math.min(a.s.i,kolik()-1))});pocitac()};kr()});
document.getElementById('znovu').onclick=function(){LU.forEach(function(a){a.na('lu')})};
window._n={SF:SF,LU:LU,U:U};
</script></body></html>'''
html = STRANKA.replace('__KUS__', KUS).replace('__STYLV__', styl_v).replace('__STYL__', n['STYL']).replace('__STROJ__', n['STROJ']).replace('__VEJDI__', n['VEJDI'])
for a, b in (('__VETY__', VETY), ('__BOTA__', BOTA), ('__KONVICE__', KONVICE)):
    assert html.count(a) == 1, a
    html = html.replace(a, json.dumps(b, ensure_ascii=False))
n['g']['slozit']('2026-12-30-sfery-a-lucerna2.html', html)
