# Živý náhled 3: čekání na text na všech místech appky — místo dýchajícího ᚱ obíhá světlo tažený kámen.
# Owner 2027-01-01 k W-57: „ano. to je moc povedene. tim se nam meni nacitani runy ci spreadu? podivej se na to kdyz se objevi runarovo R
# pri nacitani nebo to je prave ten cekajici text? na kolika mistech to mame?“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka3.py
# Dnešní podoba = _cekaniHtml (v2/runar-utils.js) a .whispers-loading-* ; tvary výkladů = .vt-* (v2/runar-reader.css); ᚱ = v2/runar-znacka.js.
# Kameny, světlo a telefon ze stranka.py a stranka2.py. UI v EN.
import io, json, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
DRUHY = os.path.join(TADY, 'stranka2.py')
z = io.open(DRUHY, encoding='utf-8').read()
p = {'__file__': DRUHY, '__name__': 'druhy'}
exec(compile(z[:re.search(r"^STRANKA = ", z, re.M).start()], DRUHY, 'exec'), p)
n = p['n']
CSS2 = z[z.index('/* světlo po obrysu kamene */'):z.index('.rd{display:flex')]
ZN = io.open(os.path.join(TADY, '..', '..', '..', 'v2', 'runar-znacka.js'), encoding='utf-8').read()
VT = '\n'.join(r for r in io.open(os.path.join(TADY, '..', '..', '..', 'v2', 'runar-reader.css'), encoding='utf-8').read().split('\n')
               if re.match(r'\.vt(-p|-norns|-kriz|-horseshoe|-yggdrasil)?[ {]', r) and 'rlbl' not in r)
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Čekání na text: světlo místo R</title><style>
__ZAKLAD__
__CSS__
__CSS2__
__VT__
.niz .ap{height:440px}#t2 .ap{height:620px}#t3 .ap{height:300px}
.st{margin-top:56px}.vt{--vt-c:54px;--vt-m:12px}.vt-horseshoe,.vt-yggdrasil{--vt-c:42px;--vt-m:9px}
.hs{font:italic 15px/1.55 Literata,Georgia,serif;color:#8ba5c0;text-align:center;max-width:300px;margin:12px auto 0}
.er{text-align:center;color:#FFBF00;font-size:26px;animation:dy 2.4s ease-in-out infinite}@keyframes dy{0%,100%{opacity:.4}50%{opacity:1}}
.er.ve{font-size:58px;animation:none;color:#B98F4C}.er .sv2{fill:none;stroke:#FFF3C4;stroke-width:9;stroke-dasharray:16 200;animation:ote2 2.6s linear infinite;filter:drop-shadow(0 0 5px #FFBF00)}
.ka.klid .sb path{opacity:0;animation:none}.ka.ted .sb path{stroke-width:.45;animation:ote2 1.5s ease-in-out both}
.ot{font:italic 16px/1.5 Literata,Georgia,serif;color:#F2F5F7;margin:24px 22px 0}
@media(prefers-reduced-motion:reduce){.er,.er .sv2,.ka .sb path{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Čekání na text: světlo místo R</h1>
<p class="uv">Takhle vypadá chvíle, než Rúnar odpoví. Texty pod kamenem jsou dnešní a zůstávají.</p>
<h2>1. Dnes a nově</h2><div class="telefony niz" id="t1"></div>
<h2>2. Výklady: světlo jde od kamene ke kameni, jak se táhly</h2><div class="telefony niz" id="t2"></div>
<h2>3. Kde žádný kámen není</h2><p class="uv">Světlo jde po Rúnarově R.</p><div class="telefony niz" id="t3"></div>
<script>
__ZNACKA__
var D=__D__,VB=__VB__,OB=__OB__,DNY=__DNY__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
__POM__
function tel(nazev,popis,obsah){return '<div class="sl"><b>'+nazev+'</b><i>'+popis+'</i><div class="ap">'+obsah+'</div></div>'}
function ka(r,w,tr){return '<span class="ka '+(tr||'')+'">'+k(r,w)+'<svg class="sb" viewBox="'+VB[r].join(' ')+'" aria-hidden="true">'+OB[r]+'</svg></span>'}
var TX='<p class="ce">THE STONES SPEAK IN SILENCE…</p><p class="hs">Rúnar speaks in images — the rune lives inside the image.</p>';
function jedna(nad,r){return lista(nad)+'<div class="te"><div class="hl st">'+ka(r,100,'porad')+'<p class="na" style="margin-top:16px">'+r+'</p></div>'+TX+'</div>'}
function vyk(nad,m,w,runy){return lista(nad)+'<div class="te"><div class="st vt vt-'+m+'" data-vt>'+runy.map(function(r,i){return '<span class="vt-p vt-p'+(i+1)+'">'+ka(r,w,'klid')+'</span>'}).join('')+'</div>'+TX+'</div>'}
function er(nove){var s=znackaSvg();if(nove)s=s.replace('</svg>','<path class="sv2" pathLength="100" d="M5.85 100 V2.5 L50.1 25.7 L25.3 49.3 L52 99"/></svg>');return '<div class="er'+(nove?' ve':'')+'">'+s+'</div>'}
e('t1').innerHTML=tel('Dnes','Kámen při čekání zmizí a dýchá jen malé R.',lista('READING')+'<div class="te"><div style="margin-top:120px">'+er()+'</div>'+TX+'</div>')
 +tel('Nově: čtení jedné runy','Tažený kámen zůstane a světlo ho obíhá. Až text přijde, kámen už stojí na svém místě.',jedna('READING','Kenaz'))
 +tel('Runa dne a životní runa','Kámen tu dnes při čekání je, R dýchá pod ním. R odejde, světlo přijde na kámen.',jedna('RUNE OF THE DAY','Othila'));
e('t2').innerHTML=tel('Norns','Tři runy v řadě.',vyk('NORNS','norns',54,['Kenaz','Othila','Tiwaz']))
 +tel('Compass','Pět run do kříže.',vyk('COMPASS','kriz',54,['Gebo','Jera','Isa','Raidho','Algiz']))
 +tel('Yggdrasil','Devět run.',vyk('YGGDRASIL','yggdrasil',42,['Fehu','Uruz','Ansuz','Wunjo','Perth','Sowilo','Berkana','Laguz','Dagaz']));
e('t3').innerHTML=tel('Ask: dnes','Pod otázkou dýchá malé R.',lista('READING')+'<div class="te"><p class="ot">What does Kenaz mean in this reading?</p><div style="margin-top:40px">'+er()+'</div><p class="ce" style="margin-top:12px">Rúnar listens…</p></div>')
 +tel('Ask a význam jména: nově','Kámen tu není, proto zůstává R. Světlo projde jeho tahem.',lista('READING')+'<div class="te"><p class="ot">What does Kenaz mean in this reading?</p><div style="margin-top:40px">'+er(1)+'</div><p class="ce" style="margin-top:12px">Rúnar listens…</p></div>');
/* výklad: když světlo oběhne jeden kámen, rozběhne se u dalšího */
[].forEach.call(document.querySelectorAll('[data-vt]'),function(v){var s=v.querySelectorAll('.ka'),i=-1;function dal(){if(i>=0)s[i].classList.remove('ted');i=(i+1)%s.length;s[i].classList.add('ted')}v.addEventListener('animationend',dal);dal()});
</script></body></html>'''
for a, b in (('__CSS__', p['CSS']), ('__CSS2__', CSS2), ('__VT__', VT), ('__ZNACKA__', ZN), ('__POM__', p['POM']), ('__OB__', json.dumps(p['OB'])), ('__NOTA__', p['p']['NOTA']), ('__DNY__', json.dumps(p['p']['DNY'], ensure_ascii=False))):
    assert a in STRANKA or a == '__NOTA__', a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-cekani-na-text.html', STRANKA)
