# Živý náhled 11: nápověda V4 ve stejné podobě jako výběr výkladu; každý výklad projde místo po místu. A nápověda při prvním otevření výkladu.
# Owner 2027-01-01 (k náhledu 10): „tohle je vyborne. urcite novy navrh. … pokud uzivatel pozdeji rozklikne poprve jakykoliv sread mela by se mu objevit take
# napoveda jestli vi jak na to nebo si chce nechat nejaky spread vysvetlit. … how a reading works by vlastne melo mit tuhle nabidku … quiide ktery dokazal projit
# kazdy sread a popsat jednotlive kroky, u kazde runy ve spreadu co popisuje a proc. tak aby to pochcopil fakt kazdy.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka11.py
# Co které místo ukazuje = zkrácené z pozic, podle kterých dnes appka čte (RP_NORNS, RP_KRIZ, RP_HORSESHOE, RP_YGGDRASIL v v2/runar-character.js, jména míst
# SPREAD_CONFIG). Věta „proč“ je ukázka znění. Nový výklad = jeden řádek v NAP. UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PATA = os.path.join(TADY, 'stranka5.py')
z = io.open(PATA, encoding='utf-8').read()
q = {'__file__': PATA, '__name__': 'pata'}
exec(compile(z[:re.search(r'^STRANKA = ', z, re.M).start()], PATA, 'exec'), q)
n, p = q['n'], q['p']
CSS5 = z[z.index('/* lišta se schovanými věcmi'):z.index('/* formulář jen naznačený */')]
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nápověda ke každému výkladu</title><style>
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

.vk .sp{font:20px Cinzel,serif;color:#D6A85C}.nap{display:flex;flex-direction:column;min-height:100%}.nap .vt{margin:16px auto 12px}.nap .vt-p{display:block;height:auto;border:0;cursor:pointer;opacity:.34;transition:opacity .3s,filter .3s;line-height:0}.nap .vt-p svg{display:block;width:100%;height:auto}.nap .vt-p.on{opacity:1;filter:drop-shadow(0 0 7px rgba(255,191,0,.7))}.nap.vse .vt-p{opacity:1}
.nap .vt-norns{--vt-c:72px;--vt-m:18px}.nap .vt-kriz{--vt-c:46px;--vt-m:9px}.nap .vt-horseshoe{--vt-c:42px;--vt-m:8px}.nap .vt-yggdrasil{--vt-c:33px;--vt-m:6px}.nap .vt-single{--vt-c:96px}
.mst{font:15px/1.5 Cinzel,serif;letter-spacing:2px;color:#FFBF00;text-align:center;margin:8px 0 6px;text-transform:uppercase}.mst small{display:block;font-size:11px;letter-spacing:1.4px;color:#a9bdd1}.co{font:20px/1.45 Literata,serif;color:#F2F5F7;text-align:center;text-wrap:balance;margin:0 6px 8px}.pc{font:16px/1.5 Literata,serif;color:#a9bdd1;text-align:center;text-wrap:balance;margin:0 10px}
.kr2{display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:12px}.ap .kr2 button{min-width:92px;min-height:48px;font:12px Cinzel,serif;letter-spacing:1.6px;color:#a9bdd1}.ap .kr2 button.dl{border:1px solid #D6A85C;color:#FFBF00}.kr2 span{font:12px Cinzel,serif;color:#8ba5c0}.ap .kr2 button:disabled{opacity:0}
.rada .vb2{display:flex;gap:10px;margin-top:14px}.ap .rada .vb2 button{flex:1;min-height:48px;font:12px Cinzel,serif;letter-spacing:1.4px;color:#a9bdd1;border:1px solid #24344d}.ap .rada .vb2 button:first-child{border-color:#D6A85C;color:#FFBF00}
.te>.nap{height:100%}#g1 .te,#g2 .te{padding-bottom:16px}.misto0{display:flex;justify-content:center}
/* scéna významu */
.sce{position:relative;min-height:200px}.sce .mriz{transition:opacity .35s}.sce.ote .mriz{opacity:0;pointer-events:none}
.mriz button{display:block;line-height:0;padding:0}
.vys{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;cursor:pointer}.sce.ote .vys{opacity:1;visibility:visible;transition:opacity .3s}
.vys .du{display:flex;align-items:center;gap:20px}.vys .du svg{display:block;filter:drop-shadow(0 0 6px rgba(255,191,0,.5))}.sl2{font:16.5px/1.5 Literata,serif;color:#F2F5F7;text-align:left}.sl2 span{display:block;opacity:0}.ote .sl2 span{animation:sl2 .4s ease both}@keyframes sl2{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
.vys .na{margin-top:12px;font:19px Cinzel,serif;letter-spacing:4px;color:#FFBF00;text-transform:uppercase}.vys .mi2{font:10.5px/20px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
.hl .kn{display:block;line-height:0}.hl .du1{display:flex;align-items:center;justify-content:center;transition:gap .35s;gap:0}.hl .du1 .sl2{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}.hl.ote .du1{gap:20px}.hl.ote .du1 .sl2{max-width:210px}
@media(prefers-reduced-motion:reduce){.ap *{animation:none!important;transition:none!important}.sl2 span{opacity:1}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Nápověda ke každému výkladu</h1>
<p class="uv">Oba telefony se dají proklikat. Ve vysvětlení jde ťuknout i na kámen. Věty na obrazovkách jsou ukázka, ne hotové znění.</p>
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
var CENY=__CENY__,VYKL=[['single','SINGLE RUNE','One rune, one image',1,'single'],['norns','NORNS','How it came to this',3,'norns'],['kriz','COMPASS','One matter from all sides',5,'cross'],['horseshoe','HORSESHOE','Where it is moving',7,'horseshoe'],['yggdrasil','YGGDRASIL','The whole picture',9,'yggdrasil']];
var DEN='Othila';
function tv(v){var x='';for(var i=1;i<=v[3];i++)x+='<span class="vt-p vt-p'+i+'"></span>';return '<div class="vt vt-'+v[0]+'">'+x+'</div>'}
function radky(on){return VYKL.map(function(v,i){var c=CENY[v[4]];return '<button class="vk'+(i===on?' on':'')+'" data-v="'+i+'">'+tv(v)+'<span><b>'+v[1]+'</b><em>'+v[2]+'</em></span><span>'+c+(c===1?' reading':' readings')+'</span></button>'}).join('')}
var PRO='<div class="pro"><button class="on" data-k="0">FOR ME</button><button data-k="1">FOR SOMEONE</button></div>';
var LDR='<button class="ldr" data-los="1">LET THE RUNES DECIDE</button>';

/* nápověda: [klíč, jméno, věta v seznamu, k čemu je, místa [jméno, podtitul, co ukazuje, proč tam je], jak číst celek] */
var NAP=[
['single','RUNE OF THE DAY','One rune for today','One rune a day, free. It gives you one question to carry with you.',[['The stone','','Draw it yourself, or let the runes decide.','Both ways are right.'],['The question','','It is asked by the rune, for this day.','It does not tell the future. Keep it, or let it go.'],['The reading','','If you want more, the same rune has a whole reading.','You can also stop here.']],''],
['single','SINGLE RUNE','One rune, one image','One rune for one matter. The best place to start.',[['The rune','','Each rune opens one way of looking.','Tap the stone to see its words.'],['The image','','The rune speaks through a picture of a place or a moment.','Read it slowly and notice what stays with you.'],['The last line','','A possibility or a question for you to weigh.','It is not advice. The meaning is yours to find.']],''],
['norns','NORNS','How it came to this','Three runes on one thread: what was, what is, and where it leans.',[['Urður','Past','What was woven and cannot be undone.','It comes first, because the other two grow from it.'],['Verðandi','Present','What is being woven right now.','It stands between what is fixed and what is still open.'],['Skuld','Future','Where the thread is heading, if it keeps its course.','It is not a prediction. The thread can still turn.']],'One story told by three voices. Read from left to right and notice what changes.'],
['kriz','COMPASS','One matter from all sides','Five runes around one matter. They show what it is made of.',[['Centre','Core','The heart of the matter.','Everything around it speaks about this one rune.'],['Above','Support','What helps.','It shows what the matter can lean on.'],['Below','Obstacle','What stands in the way.','Even a good rune shows its other side here.'],['Behind','Past','What led here.','Read it together with the centre: this is where it comes from.'],['Ahead','Direction','Where it is heading, if nothing changes.','A direction, not a prediction.']],'Start in the middle. Then look for the one thing all five say together.'],
['horseshoe','HORSESHOE','Where it is moving','Seven runes along one arc, from what shaped the matter to where it is heading.',[['Past','','What has shaped this.','The arc begins here.'],['Present','','What is active now.','Next to the first rune you see what has moved.'],['Hidden','Near future','What is only now emerging.','It is there, but not yet in plain sight.'],['Challenges','','What weighs or blocks.','It lies at the bottom of the arc, where the way turns.'],['Outside forces','','What acts from beyond.','Not everything in a matter begins with you.'],['Inner state','','What lives inside.','It stands across from the present: one is seen, the other is not.'],['Outcome','','Where this is heading, if nothing changes.','It is not a prophecy, only the end of this arc.']],'Follow the arc down and up again. The whole way matters more than the last rune.'],
['yggdrasil','YGGDRASIL','The whole picture','Nine runes, nine worlds, one tree. One life seen through nine windows.',[['Asgard','Highest self','The seat from which all the other worlds are seen.','Crown: what shows itself.'],['Vanaheim','Harmony','What lies in daylight and needs no digging.','Crown: what shows itself.'],['Alfheim','Creativity','The brightest light in the tree.','Crown: what shows itself.'],['Midgard','Daily reality','Everyday life, inside the fence.','Trunk: what carries.'],['Jotunheim','Challenge','The weather no fence can hold.','Trunk: what carries.'],['Svartalfheim','Hidden craft','Hands that work unseen.','Roots: what feeds the rest.'],['Nidavellir','Deep source','Wealth that was found, not grown.','Roots: what feeds the rest.'],['Niflheim','Origin','The one spring that feeds the rivers.','Roots: what feeds the rest.'],['Hel','Completion','The quiet the roots feed on.','Roots: what feeds the rest.']],'Read from the crown down to the roots. At the end, step back and see the whole tree.']];
var KAM=['Ansuz','Jera','Raidho','Berkana','Sowilo','Kenaz','Laguz','Gebo','Othila'];
function seznam(){return '<p class="nz" style="margin:16px 0 8px;font-size:13px">HOW IT WORKS</p><p class="pc" style="margin-bottom:8px">Choose what you want explained.</p><div class="rk">'+NAP.map(function(v,i){return '<button class="vk" data-g="'+i+'">'+tv([v[0],'','',v[0]==='single'?1:v[4].length])+'<span><b>'+v[1]+'</b><em>'+v[2]+'</em></span><span class="sp">›</span></button>'}).join('')+'</div><button class="mes" data-bw="1" style="letter-spacing:1.6px">BEFORE WE BEGIN</button>'}
function velky(v,on){var n=v[0]==='single'?1:v[4].length,x='';for(var i=0;i<n;i++)x+='<span class="vt-p vt-p'+(i+1)+(n===1||on===i?' on':'')+'" data-m="'+i+'">'+k(KAM[i],60)+'</span>';return '<div class="vt vt-'+v[0]+'">'+x+'</div>'}
/* strana 0 = k čemu výklad je, 1..n = místa, poslední (jen u výkladů) = jak číst celek */
function strana(ap,g,i){var v=NAP[g],n=v[4].length,ce=v[5]?1:0,posl=n+ce,m=v[4][i-1],t;ap.dataset.gi=g;ap.dataset.st=i;
 t=i===0?'<p class="mst">'+v[1]+'</p><p class="co">'+v[3]+'</p>':m&&i<=n?'<p class="mst">'+m[0]+(m[1]?'<small>'+m[1]+'</small>':'')+'</p><p class="co">'+m[2]+'</p><p class="pc">'+m[3]+'</p>':'<p class="mst">All together</p><p class="co">'+v[5]+'</p>';
 ap.querySelector('.te').innerHTML='<div class="nap'+(i===0||i>n?' vse':'')+'">'+velky(v,i-1)+t+'<div class="kr2"><button data-s2="-1">‹ BACK</button><span>'+(i&&i<=n?i+' / '+n:'')+'</span><button class="dl" data-s2="1">'+(i===posl?(ap.id==='g2'?'DRAW':'DONE'):'NEXT ›')+'</button></div></div>'}
function domu(ap){ap.querySelector('.te').innerHTML=seznam()}
e('a').innerHTML=tel('g1','HOW IT WORKS','Stejný seznam jako při výběru výkladu. Ťuknutím se výklad projde místo po místu.',lista('RUNE READING')+'<div class="te">'+seznam()+'</div>')
 +tel('g2','Poprvé otevřený výklad','Vyber třeba NORNS. Otázka se ukáže u každého výkladu jen jednou.',lista('RUNE READING')+'<div class="te"></div>');
function vyberte(ap){var ra=ap.querySelector('.rada');if(ra)ra.remove();ap.querySelector('.te').innerHTML='<p class="nz" style="margin:30px 0 12px;font-size:13px">CHOOSE YOUR READING</p><div class="rk">'+radky(-1)+'</div>'}
function kameny(ap,i,ptej){var ra=ap.querySelector('.rada');if(ra)ra.remove();ap.querySelector('.te').innerHTML='<div class="vr2"><button data-zpet2="1">'+VYKL[i][1]+' · FOR ME ⌄</button><button data-g="'+(i+1)+'">HOW IT WORKS</button></div>'+LDR+mriz();
 if(ptej)ap.insertAdjacentHTML('beforeend','<div class="rada">First time with '+['one rune','the Norns','the Compass','the Horseshoe','Yggdrasil'][i]+'?<div class="vb2"><button data-g="'+(i+1)+'">SHOW ME</button><button data-vim="1">I KNOW HOW</button></div></div>')}
var VIDEL={};vyberte(e('g2'));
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
 if(t.closest('[data-bw]')){ap.querySelector('.te').innerHTML='<div class="nap"><p class="mst" style="margin:40px 0 16px">BEFORE WE BEGIN</p><p class="co" style="font-size:18px">'+U.r+'</p><div class="kr2"><button data-dm="1">‹ BACK</button></div></div>';return}
 if(t.closest('[data-dm]'))return domu(ap);
 if(b=t.closest('[data-g]')){var rr=ap.querySelector('.rada');if(rr)rr.remove();return strana(ap,+b.dataset.g,0)}
 if(b=t.closest('[data-m]')){var G=+ap.dataset.gi;if(NAP[G][0]!=='single')strana(ap,G,+b.dataset.m+1);return}
 if(b=t.closest('[data-s2]')){var g=+ap.dataset.gi,j=+ap.dataset.st+ +b.dataset.s2,mx=NAP[g][4].length+(NAP[g][5]?1:0);if(j<0||j>mx)return ap.id==='g1'?domu(ap):kameny(ap,Math.max(0,g-1),0);return strana(ap,g,j)}
 if(ap.id==='g2'&&(b=t.closest('[data-v]'))){var V=+b.dataset.v,novy=!VIDEL[V];VIDEL[V]=1;return kameny(ap,V,novy)}
 if(t.closest('[data-vim]'))return ap.querySelector('.rada').remove();
 if(t.closest('[data-zpet2]'))return vyberte(ap);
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
n['slozit']('2027-01-01-napoveda-vyklady.html', STRANKA)
