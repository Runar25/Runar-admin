# Živý náhled 2: vybraná nota (dech + světlo po obrysu), kde jinde se to světlo hodí, a nadpis v čáře jako měsíc v deníku.
# Owner 2027-01-01: „ano, nota ať všude dýchá a jeste ji svetlo obteka, v klidu stojí. to obkresleni se mi libi. asi ho muzeme pouzit nekde jinde“ ·
# „for today jsem myslel, ze by bylo soucasti te cary jako mame mesic v journal. chtel bych drzet stejny styl vsude.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka2.py
# Telefon, texty a pohyb pruhu ze stranka.py (tam i důvody); nadpis v čáře = .j-month z v2/runar-reader.css. Texty runy dne a otázek nejsou
# schválené, vede je CODE-v4; tady jde jen o podobu nadpisu. UI v EN.
import io, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
PRVNI = os.path.join(TADY, 'stranka.py')
z = io.open(PRVNI, encoding='utf-8').read()
p = {'__file__': PRVNI, '__name__': 'prvni'}
exec(compile(z[:z.index("STRANKA = r'''")], PRVNI, 'exec'), p)
n = p['n']


def usek(a, b):
    assert z.count(a) == 1 and z.index(b, z.index(a)) > 0, a
    return z[z.index(a):z.index(b, z.index(a))]


CSS = usek('.ap{touch-action:manipulation}', '</style>')
POM = usek('function e(i)', 'function nota(v)')
STROJ = usek('var DEL=14', '/* ---- 2. a 3.')
OBRYS = '<svg viewBox="%s" aria-hidden="true">' + '%s</svg>'


def obrys(r):
    """Vnější obrys kamene jako dráha světla; délka přepočtená na 100, ať je světlo u všech kamenů stejně dlouhé."""
    d = re.search(r' d="([^"]*)"', n['rub'](r)).group(1)
    return '<path pathLength="100" d="%s"/>' % d


OB = {r['n']: obrys(r['n']) for r in n['D']['r']}
STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nota, světlo po obrysu a nadpis v čáře</title><style>
__ZAKLAD__
__CSS__
.niz .ap{height:420px}.str .ap{height:600px}
/* vybraná nota: jedno světlo obteče celou notu */
.nt svg .ob{stroke:#FFF3C4;stroke-width:2;stroke-dasharray:17 200;stroke-dashoffset:17;opacity:0;filter:drop-shadow(0 0 2px #FFBF00)}
@keyframes ote{0%{stroke-dashoffset:17;opacity:1}100%{stroke-dashoffset:-100;opacity:1}}
.ap .nt svg.tuk .ob{animation:ote .8s ease-in-out}.ap.hraje .nt svg:not(.tuk) .ob{animation:ote 2.8s linear infinite}.ap.ceka .nt svg:not(.tuk) .ob{animation:ote 1.5s linear infinite}
/* světlo po obrysu kamene */
.ka{position:relative;display:inline-block;line-height:0}.ka .sb{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:#FFF0B8;stroke-width:.3;stroke-linecap:round;filter:drop-shadow(0 0 3px #FFBF00);pointer-events:none}
.sb path{stroke-dasharray:14 200;stroke-dashoffset:14;opacity:0}.jednou .sb path{stroke-width:.6;animation:ote2 1.1s ease-in-out both}.porad .sb path{animation:ote2 3.2s linear infinite}
@keyframes ote2{0%{stroke-dashoffset:14;opacity:1}99%{opacity:1}100%{stroke-dashoffset:-100;opacity:0}}
.mr button{min-width:0}.mr .ka{transition:transform .2s}.mr button.on .ka{transform:scale(1.32)}.ap .mr button.on .ka>svg{transform:none}
.ce{text-align:center;font:11px Cinzel,serif;letter-spacing:2px;color:#D6A85C;margin-top:26px}
.rd{display:flex;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid #16202f}.rd>span{flex:1}.rd b{display:block;font:500 14px Cinzel,serif;letter-spacing:2px;color:#F2F5F7}.rd i{font-style:normal;font-size:13px;color:#8ba5c0;float:right}.rd .sd{margin:9px 0 0}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Nota, světlo po obrysu a nadpis v čáře</h1>
<p class="uv">Telefony jsou živé. Zvuk tu není, běží jen čas.</p>
<h2>1. Vybraná nota: dýchá a světlo ji obtéká</h2>
<div class="ov"><button data-u="tuk">Ťuknout na notu</button><button data-u="cek">Ukázat čekání na hlas</button><button data-u="stop">Zastavit</button></div>
<div class="telefony niz" id="t1"></div>
<h2>2. Kde se stejné světlo ještě hodí</h2>
<p class="uv">V prvním telefonu ťukni na kterýkoli kámen.</p>
<div class="telefony str" id="t2"></div>
<h2>3. Nadpis v čáře, všude stejně</h2>
<p class="uv">První telefon je dnešní deník a je vzor. Jde jen o podobu nadpisu, slova a texty ještě nejsou hotové.</p>
<div class="telefony str" id="t3"></div>
<script>
var D=__D__,VB=__VB__,OB=__OB__,DNY=__DNY__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
__POM__
var NV=NS.replace('</svg>','<path class="ob" pathLength="100" d="M9 18a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0V5.6l10.5-2V15.8a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0"/></svg>');
function nota(){return '<span class="nt">'+NV+'</span>'}
function misto(){return '<button class="mi" aria-label="Hear Rúnar speak"><span class="c"></span>'+nota()+'<span class="sv">HEAR RÚNAR SPEAK</span></button>'}
function hlava(r){return '<div class="hl">'+k(r,92)+'<p class="na">'+r+'</p></div>'}
function tel(nazev,popis,obsah,tr){return '<div class="sl"><b>'+nazev+'</b><i>'+popis+'</i><div class="ap '+(tr||'')+'">'+obsah+'</div></div>'}
function mes(x){return '<div class="mes">'+x+'</div>'}
function ka(r,w,tr){return '<span class="ka '+(tr||'')+'">'+k(r,w)+'<svg class="sb" viewBox="'+VB[r].join(' ')+'" aria-hidden="true">'+OB[r]+'</svg></span>'}
e('t1').innerHTML=tel('Dech a světlo','Ťuknutí: nota se zvětší a světlo ji jednou obteče. Za hlasu dýchá a světlo jde kolem dál. Při čekání totéž rychleji a tlumeně. V klidu stojí.',lista('RUNE OF THE DAY',0,1)+'<div class="pr"><button class="pn" aria-label="Pause">'+nota()+'</button><span class="dr"><b></b></span><span class="zb"></span><button class="kx" aria-label="Close">×</button></div><div class="te">'+hlava('Othila')+misto()+pruhy([96,88,54])+'</div>','v1');
__STROJ__
/* ---- 2. světlo jinde ---- */
e('t2').innerHTML=tel('Vybraný kámen','Při tahu: světlo jednou oběhne kámen, na který člověk ťukl. Řekne „tenhle je tvůj“.',lista('RUNE OF THE DAY')+'<div class="te"><div class="mr" style="margin-top:22px">'+D.r.map(function(r){return '<button data-t="'+r.n+'">'+ka(r.n,42)+r.n+'</button>'}).join('')+'</div></div>')
 +tel('Čekání na text','Než Rúnar odpoví, světlo klidně obíhá tažený kámen. Je vidět, že se něco děje, a oko zůstane u runy.',lista('RUNE OF THE DAY')+'<div class="te"><div class="hl" style="margin-top:90px">'+ka('Othila',112,'porad')+'<p class="na" style="margin-top:18px">Othila</p></div><p class="ce">THE STONES SPEAK IN SILENCE…</p></div>');
e('t2').onclick=function(x){var b=x.target.closest('[data-t]');if(!b)return;var m=b.parentNode;[].forEach.call(m.children,function(q){q.classList.remove('on');q.querySelector('.ka').classList.remove('jednou')});m.classList.add('vy');b.classList.add('on');b.getBoundingClientRect();b.querySelector('.ka').classList.add('jednou')};
/* ---- 3. nadpis v čáře ---- */
function rd(r,d){return '<div class="rd">'+k(r,34)+'<span><i>'+d+'</i><b>'+r+'</b>'+pruhy([92])+'</span></div>'}
var o=DNY.Othila,t=R.Tiwaz.t,q=t[3].replace(/^.*?:\s*/,'');q=q.charAt(0).toUpperCase()+q.slice(1);
e('t3').innerHTML=tel('Deník (vzor)','Takhle je to v appce dnes.',lista('JOURNAL')+'<div class="te">'+mes('January 2027')+rd('Othila','1 Jan')+mes('December 2026')+rd('Kenaz','31 Dec')+rd('Jera','30 Dec')+rd('Tiwaz','28 Dec')+'</div>')
 +tel('Runa dne','FOR TODAY stojí v čáře, pod ním zlatá věta.',lista('RUNE OF THE DAY',0,1)+'<div class="te">'+hlava('Othila')+'<p class="tx" style="margin-top:14px">'+o.kr+'</p>'+mes('For today')+'<p class="zl">'+o.jm+'</p></div>')
 +tel('Kolekce','Stejně by tu stála otázka runy.',lista('RUNES COLLECTION',1,1)+'<div class="te">'+hlava('Tiwaz')+'<p class="tx" style="margin-top:14px">'+t[2]+'</p>'+mes('Tiwaz asks')+'<p class="ot2">'+q+'</p></div>');
</script></body></html>'''
import json
for a, b in (('__CSS__', CSS), ('__POM__', POM), ('__STROJ__', STROJ), ('__OB__', json.dumps(OB)), ('__NOTA__', p['NOTA']), ('__DNY__', json.dumps(p['DNY'], ensure_ascii=False))):
    assert a in STRANKA, a
    STRANKA = STRANKA.replace(a, b)
n['slozit']('2027-01-01-nota-a-nadpis-v-care.html', STRANKA)
