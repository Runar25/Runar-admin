# Živý náhled: co místo „?“ za jménem runy a jedna podoba významu runy všude (owner 2026-12-30: „ten otaznik za jmenem runy nevypada dobre …
# jak jinak to udelat?“ · „prikliknuti na runy kde se zobrazi vyznamy runy by melo byt na zivotni rune a urcite jeste nekde jinde … at to mame vsude stejne“).
#   python -X utf8 docs/nahledy/2026-12-30-vyznam-runy/stranka.py
# Telefon, styly a scéna významu se berou z náhledu V4 (../2026-12-28-prostredi-v4/stranky.py), ať vzhled nežije ve dvou kopiích. UI v EN.
# Texty: čtení o botě, věta runy dne a #tree_lr_origin jsou z appky a hesla Kenaz; nový je jen řádek „Where this rune comes from“ (návrh).
import base64, io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-28-prostredi-v4', 'stranky.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
g = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("KOLEKCE = r'''")], VZOR, 'exec'), g)
v4 = zdroj[zdroj.index("V4 = r'''") + 9:]
STYL = v4[v4.index('__ZAKLAD__') + 10:v4.index('</style>')]
STROJ = v4[v4.index('<script>') + 8:v4.index("var VY=telS(")]


# Slova vedle kamene se vejdou vždy (owner 2026-12-30: „nemelo by to pretekat. automaticky zmenit velikost pisma?“): napřed povyroste kámen
# (nejvýš KROST ×), teprve pak se zmenší písmo i s řádkováním ve stejném poměru. Vzor z 2026-12-28 řádky jen mačkal a písmo nechal.
STARE = """vt.style.lineHeight=Math.min(23,(vk(n,KV)-1)/vt.children.length).toFixed(1)+'px';
   var tw=Math.ceil(vt.getBoundingClientRect().width),l=(360-KV-MEZ-tw)/2;b.style.setProperty('--ox',(l+KV/2)+'px');b.style.setProperty('--os',KV/w);v.style.setProperty('--tx',(l+KV+MEZ)+'px');"""
NOVE = """var rz=vejdi(vt,n),KN=rz.kv,tw=rz.tw,l=(360-KN-MEZ-tw)/2;b.style.setProperty('--ox',(l+KN/2)+'px');b.style.setProperty('--os',KN/w);v.style.setProperty('--tx',(l+KN+MEZ)+'px');
   if(!v.dataset.ho)v.dataset.ho=parseFloat(v.style.getPropertyValue('--ho'));v.style.setProperty('--ho',Math.max(+v.dataset.ho,vk(n,KN)+16).toFixed(0)+'px');"""
assert STROJ.count(STARE) == 1, 'scéna ve vzoru se změnila'
STROJ = STROJ.replace(STARE, NOVE)
VEJDI = r"""var PISMO=16.5,RAD=1.4,OBSAH=1.52,KROST=1.15,OKRAJ=14;
/* OBSAH = výška písma Literata i s horním a dolním tahem; podle něj se měří první a poslední řádek */
function vejdi(vt,n){var p=vt.children.length,f=PISMO,kv,tw;
 function vyska(q){return ((p-1)*RAD+OBSAH)*q}
 function sirka(){vt.style.fontSize=f.toFixed(2)+'px';vt.style.lineHeight=(f*RAD).toFixed(2)+'px';return Math.ceil(vt.getBoundingClientRect().width)}
 for(var i=0;i<12;i++){tw=sirka();kv=Math.min(KV*KROST,Math.max(KV,KV*vyska(f)/vk(n,KV)));kv=Math.max(KV,Math.min(kv,360-2*OKRAJ-MEZ-tw));
  var m=Math.min(1,vk(n,kv)/vyska(f),(360-2*OKRAJ-MEZ-kv)/tw);if(m>.999)break;f*=m*.998}
 return {kv:kv,tw:tw,f:f}}
"""


def z_gitu(cesta):
    return subprocess.run(['git', 'show', 'HEAD:' + cesta], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout


JS = r"""
const cp=require('child_process');const c=cp.execFileSync('git',['show','HEAD:v2/runar-character.js'],{encoding:'utf8',maxBuffer:1<<27});
const i=c.indexOf('var SFERY_VETY = {'),V=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return SFERY_VETY')().Kenaz.bota;
const o=(c.match(/Something in the boot presses like a stone, and the walk goes on\./)||[])[0];if(!o)throw 'obraz boty v kodu neni';
console.log(JSON.stringify({ct:[o,V.v2[0],V.v3,V.v4],my:V.mysl}));
"""
B = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
g['D']['ct'], g['D']['my'] = B['ct'], B['my']
PUVOD = re.search(r"tree_lr_origin:\s*'([^']+)'", z_gitu('v2/runar-translations.js')).group(1)


def foto(n):
    return 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(TADY, n + '.webp'), 'rb').read()).decode()


STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Význam runy: bez otazníku a všude stejně</title><style>
__ZAKLAD____STYL__
.ap{touch-action:manipulation}.vz .vt{max-width:none}.dnes{display:flex;flex-wrap:wrap;gap:28px;margin:14px 0 8px}.dnes figure{margin:0;width:260px}.dnes img{display:block;width:260px;border:1px solid #22304a}.dnes figcaption{font-size:14px;line-height:1.45;color:#a9bdd1;margin-top:8px}
.rada{min-height:26px;margin:2px 8px 12px;text-align:center;font:14px/1.5 Literata,serif;color:#8ba5c0;transition:opacity .5s}.rada.jednou{height:26px;overflow:hidden;transition:opacity .4s,height .45s,min-height .45s}.umi .rada.jednou,.je .rada{opacity:0}.umi .rada.jednou{height:0;min-height:0}
.sip{display:inline-block;width:11px;height:11px;margin-left:9px;transform:translateY(-1px)}.sip path{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ap .rada button{color:#a9bdd1;font:15px Literata,serif;min-height:32px;padding:0 12px}
.v3 .na span::after{content:'';position:absolute;left:0;right:6px;bottom:-5px;height:1px;background:linear-gradient(90deg,transparent,rgba(214,168,92,.85) 18%,rgba(214,168,92,.85) 82%,transparent)}
/* světlo přejede po kameni: světlejší otisk téže kresby, vidět je jen pruh, který po něm projede */
.lesk{position:absolute;inset:0;pointer-events:none;filter:brightness(1.7) drop-shadow(0 0 5px rgba(255,214,120,.8))!important;-webkit-mask:linear-gradient(112deg,transparent 42%,#000 50%,transparent 58%) 120% 0/300% 100% no-repeat;mask:linear-gradient(112deg,transparent 42%,#000 50%,transparent 58%) 120% 0/300% 100% no-repeat;animation:lesk 6s calc(var(--d,0s) + .9s) linear infinite both}
@keyframes lesk{0%{-webkit-mask-position:120% 0;mask-position:120% 0}22%,100%{-webkit-mask-position:-20% 0;mask-position:-20% 0}}
.ap.umi .lesk,.ap.je .lesk{display:none!important}
.cl{margin-top:16px}.cl .sd{transition:background .4s,box-shadow .4s}.cl .sd.sv_{background:#D6A85C;box-shadow:0 0 10px rgba(255,191,0,.45)}
.zivot .vz.oz .vt{pointer-events:auto}.zivot .vt b{cursor:pointer;transition:color .3s}.zivot .vt b.sv_{color:#FFBF00}
.nadr{text-align:center;font:12px Cinzel,serif;letter-spacing:2px;color:#8ba5c0;margin:18px 0 4px}.ap .odkud{display:block;margin:26px auto 0;min-height:44px;color:#8ba5c0;font:15px Literata,serif}.odkud[aria-expanded=true] .sip{transform:rotate(180deg)}.pvd{font-size:15.5px;line-height:1.6;color:#a9bdd1;margin-top:4px}
.ve{margin:18px 4px 0;text-align:center;font:24px/1.42 Literata,serif;color:#F6F1E4;text-wrap:balance}.dat{font:13px Literata,serif;color:#8ba5c0;margin:14px 0 0;text-align:center}
.nm{min-height:84px}.nm.oz{min-height:104px}
@media(prefers-reduced-motion:reduce){.lesk{display:none}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Význam runy: bez otazníku a všude stejně</h1>
<p class="uv">Telefony jsou živé, ťukej na runy. Šedé pruhy jsou texty, které ještě nejsou napsané.</p>
<h2>Jak je to v appce dnes</h2>
<p class="uv">Na runu jde ťuknout na šesti místech, ale význam se ukáže pokaždé jinak a nápověda je jen u čtení s jednou runou.</p>
<div class="dnes"><figure><img src="__F1__" alt=""><figcaption>Čtení a deník: okno, ve čtení zakryje text.</figcaption></figure><figure><img src="__F2__" alt=""><figcaption>Životní runa: rámečky pod jménem. Že jde na runu ťuknout, nic neříká.</figcaption></figure><figure><img src="__F3__" alt=""><figcaption>Výklad: řádek pod kameny.</figcaption></figure></div>
<h2>1. Co místo otazníku</h2>
<p class="uv">Co se stane po ťuknutí, je u všech tří stejné: kámen ustoupí stranou a slova se objeví vedle něj. Zavře se dalším ťuknutím nebo přes ‹ BACK.</p>
<div class="ov"><button id="znovu">Ukázat znovu jako poprvé</button></div>
<div class="telefony" id="p1"></div>
<h2>2. Všude stejná scéna</h2>
<p class="uv">Na všech pěti obrazovkách platí jedna podoba. Přepnout jde, která z tří náhrad otazníku se má ukázat.</p>
<div class="ov" id="v1"></div>
<div class="telefony" id="p2"></div>
<h2>Kde se co změní</h2>
<table><tr><th>místo</th><th>dnes</th><th>návrh</th></tr>
<tr><td>životní runa, runa dne</td><td>slova pod jménem, bez nápovědy</td><td>stejná scéna, stejná nápověda</td></tr>
<tr><td>čtení, záznam v deníku</td><td>okno přes text</td><td>stejná scéna, text se posune, nic ho nezakryje</td></tr>
<tr><td>výklad</td><td>řádek pod kameny</td><td>vybraná runa vystoupí doprostřed, slova vedle ní</td></tr>
<tr><td>Runes Collection</td><td>slova vidět pořád</td><td>beze změny, runa je tam sama tématem</td></tr>
<tr><td>mřížka 25 run, seznam v deníku</td><td>ťuknutí runu vybere nebo otevře záznam</td><td>beze změny, ťuknutí tam má jiný úkol</td></tr>
<tr><td>YOUR LIFE RUNE ?</td><td>otazník u nadpisu</td><td>řádek se šipkou pod textem</td></tr>
<tr><td>otazníky ve formuláři a u HOW A READING WORKS</td><td>čtyři na jedné obrazovce</td><td>ve V4 zmizí s formulářem, návod má šipku</td></tr></table>
<script>__STROJ__
__VEJDI__var SIP='<svg class="sip" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>',VAR=1,VSE=[],stary=obraz;
function nap(v,vice){return v===2?(vice?'<p class="rada">Tap a rune for its meaning.</p>':'<p class="rada"><button data-j="vyznam" data-i="0" tabindex="-1">'+slova1('Kenaz')+SIP+'</button></p>'):v===3?(vice?'<p class="rada">Tap a rune for its meaning.</p>':''):'<p class="rada jednou">Tap '+(vice?'a':'the')+' rune for its meaning.</p>'}
function slova1(n){return R.filter(function(r){return r.n===n})[0].k.split(', ')[0]}
function hlava(s,w){return scena(['Kenaz'],[[0,0]],w,0,0)+'<button class="na" data-j="vyznam" data-i="0" aria-expanded="false"><span>Kenaz</span></button>'}
obraz=function(s){var m=s.misto,h,cte='<div class="ct">'+svicka()+'<p class="tx">'+D.ct.join(' ')+'</p></div>';
 if(m==='cesty')h=lista('RUNE READING',1)+'<div class="te">'+hlava(s,84)+nap(s.v)+CESTY.map(function(n,i){return '<div class="sf"><b>'+n+'</b><i>'+D.m[i]+'</i></div>'}).join('')+'</div>';
 if(m==='zivotni')h=lista('LIFE RUNE',0,1)+'<div class="te zivot"><p class="nadr">YOUR LIFE RUNE</p>'+hlava(s,104)+nap(s.v)+'<div class="cl">'+pruhy(7)+'</div><button class="odkud" data-x="odkud" aria-expanded="false">Where this rune comes from'+SIP+'</button><p class="pvd" hidden>__PUVOD__</p></div>';
 if(m==='den')h=lista('RUNE OF THE DAY',0,1)+'<div class="te">'+hlava(s,104)+nap(s.v)+'<p class="ve">In the dark, a thing is free to be any size.</p><button class="bt">OPEN THE READING</button></div>';
 if(m==='cteni')h=lista('RUNE READING',1,1)+'<div class="te">'+hlava(s,64)+'<p class="kw" style="margin:2px 0 4px">What the Light Shows</p>'+nap(s.v)+cte+'<button class="bt">'+DO_ZR+'</button></div>';
 if(m==='denik')h=lista('JOURNAL',1,1)+'<div class="te"><p class="dat">28 December 2026</p>'+hlava(s,64)+'<p class="kw" style="margin:2px 0 4px">What the Light Shows</p>'+nap(s.v)+'<p class="tx">'+D.ct.join(' ')+'</p><p class="ot">✦ '+D.my+'</p></div>';
 if(m==='vyklad')h=lista('RUNE READING',1,1)+'<div class="te">'+leziVyklad(s).replace(/<div class="nm">[\s\S]*$/,'<div class="nm">'+nap(s.v,1)+'</div>')+'<div class="ct">'+svicka()+TVARY[s.tvar].r.map(function(n){return '<p class="nd">'+n+'</p>'+pruhy(3)}).join('')+'</div></div>';
 return h};
/* zac.volne = telefon jde celou cestou (jinak ‹ BACK vrací na začátek), zac.cesta = kroky řídí základ */
function telV(kam,nazev,popis,zac){
 var a=tel(kam,nazev,popis,zac,!zac.volne),z=a.z,s=a.s,umi=false,puv=a.kresli;
 function dopln(){z.className='ap v'+s.v+(umi?' umi':'');if(s.v===1)[].forEach.call(z.querySelectorAll('.kn'),function(b,i){var l=b.firstChild.cloneNode(true);l.setAttribute('class','lesk');l.style.setProperty('--d',i*.28+'s');b.appendChild(l)})}
 function obnov(){puv('bez');dopln()}
 function stav(){var je=s.oz!=null;z.classList.toggle('je',je);if(je){umi=true;z.classList.add('umi')}
  var nm=z.querySelector('.nm');if(nm){var x=nm.querySelector('i');if(x)x.remove();if(!je)nm.innerHTML=nap(s.v,1)}
  var na=z.querySelector('.na');if(na)na.setAttribute('aria-expanded',je);
  {var b=z.querySelector('.zp');if(je&&!b){b=document.createElement('button');b.className='zp';b.dataset.navic=1;b.dataset.j='zpet';b.textContent='‹ BACK';z.querySelector('.nv').prepend(b)}else if(!je&&b&&b.dataset.navic)b.remove()}
  if(!je)[].forEach.call(z.querySelectorAll('.sv_'),function(q){q.classList.remove('sv_')})}
 /* životní runa: slovo vedle kamene rozsvítí místo v textu, jako dnes */
 z.addEventListener('click',function(e){var w=e.target.closest('.zivot .vz.oz .vt b'),o=e.target.closest('[data-x=odkud]'),b=e.target.closest('[data-j=zpet]');
  if(w){e.stopImmediatePropagation();var i=[].indexOf.call(w.parentNode.children,w),byl=w.classList.contains('sv_');[].forEach.call(z.querySelectorAll('.sv_'),function(q){q.classList.remove('sv_')});if(!byl){w.classList.add('sv_');z.querySelectorAll('.cl .sd')[i+1].classList.add('sv_')}return}
  if(o){e.stopImmediatePropagation();var p=o.nextSibling,n=p.hidden;p.hidden=!n;o.setAttribute('aria-expanded',n);if(n)p.scrollIntoView({block:'nearest',behavior:KLID?'auto':'smooth'});return}
  if(b&&s.oz==null&&!s.cesta)e.stopImmediatePropagation()},true);
 z.addEventListener('click',stav);
 a.znovu=function(){umi=false;obnov();stav()};a.dopln=dopln;dopln();VSE.push(a);return a}
var P=[['1. Světlo přejede po kameni (vybráno)','Po kameni jednou za chvíli přejede světlo a pod jménem stojí jeden řádek. Po prvním ťuknutí obojí navždy zmizí a zůstane čistá runa se jménem.'],['2. První slovo a šipka','Pod jménem stojí pořád první význam runy a šipka, stejná jako jinde v appce, kde se něco rozbalí.'],['3. Tenká linka pod jménem','Jméno vypadá jako odkaz. Nic nehýbe a nic nepíše, ale zůstává pořád.']].map(function(q,i){return telV('p1',q[0],q[1],{misto:'cesty',v:i+1})});
var M=[['Životní runa','Slovo vedle kamene navíc rozsvítí své místo v textu, jako dnes.','zivotni'],['Runa dne','Věta zůstane vidět i s otevřeným významem.','den'],['Čtení','Malý kámen vyroste, text se posune dolů.','cteni'],['Výklad','Vybraná runa vystoupí doprostřed.','vyklad'],['Záznam v deníku','Stejná hlavička jako u čtení.','denik']].map(function(q){return telV('p2',q[0],q[1],{misto:q[2],v:1,vyklad:q[2]==='vyklad',tvar:q[2]==='vyklad'?1:0})});
document.getElementById('znovu').onclick=function(){P.forEach(function(a){a.znovu()})};
(function(){var el=document.getElementById('v1');el.innerHTML=['1. Světlo po kameni','2. První slovo a šipka','3. Linka pod jménem'].map(function(n,i){return '<button data-v="'+(i+1)+'" class="'+(i?'':'on')+'">'+n+'</button>'}).join('')+'<button data-v="0">Ukázat znovu jako poprvé</button>';
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;var v=+b.dataset.v;if(v)[].forEach.call(el.children,function(x){x.classList.toggle('on',x===b)});M.forEach(function(a){if(v)a.s.v=v;a.znovu()})}})();
window._n={P:P,M:M};
</script></body></html>'''
html = STRANKA.replace('__PUVOD__', PUVOD).replace('__STYL__', STYL).replace('__STROJ__', STROJ).replace('__VEJDI__', VEJDI)
for i, n in enumerate(['dnes-cteni', 'dnes-zivotni', 'dnes-vyklad']):
    html = html.replace('__F%d__' % (i + 1), foto(n))
g['slozit']('2026-12-30-vyznam-runy.html', html)
