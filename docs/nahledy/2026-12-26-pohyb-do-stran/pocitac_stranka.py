import base64, io, json, os, re, shutil
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(S, 'mer')
REPO = 'C:/Users/zkuku/Downloads/Runar-admin/'
R = REPO + 'docs/nahledy/'
mer = json.load(io.open(os.path.join(S, 'mer_posun_en_620x720.json'), encoding='utf-8'))['posun en 620x720']


def ot(k, v):
    return Image.open(os.path.join(M, f'{k}_posun_en_{v}.png')).convert('RGB')


def b64(im, q=80):
    f = io.BytesIO()
    im.save(f, 'WEBP', quality=q, method=4)
    return 'data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode()


BG = (10, 11, 16)
I = {'lista': b64(ot('runarpo', '1280x720').crop((0, 0, 1280, 50)), 92)}
for k in ('runarpred', 'runarpo', 'formular', 'cteni', 'zivotni', 'rodpred', 'runadne', 'kolekce', 'denik'):
    a = ot(k, '1280x720')
    I[k] = b64(a.crop((0, 50, 1280, a.height)))


def vedle(levy, pravy, y0, y1, nahore):   # seznam vlevo (440), text vpravo (620); šířka dohromady 1060
    l, p = ot(levy, '440x720'), ot(pravy, '620x720')
    l, p = l.crop((0, nahore, 440, l.height)), p.crop((0, y0, 620, y1))
    h = max(l.height, p.height) + 90
    o = Image.new('RGB', (1280, max(h, 670)), BG)
    o.paste(l, (104, 60))
    o.paste(p, (556, 60))
    return b64(o)


I['kolekce2'] = vedle('kolekce', 'runa', mer['runa']['cil'][0], mer['runa']['cil'][1], 86)
I['denik2'] = vedle('denik', 'zapis', mer['zapis']['cil'][0], mer['zapis']['cil'][1], 86)
F = {n: 'data:font/woff2;base64,' + base64.b64encode(io.open(REPO + 'v2/fonts/' + n, 'rb').read()).decode() for n in ('cinzel-latin.woff2', 'cinzel-latin-ext.woff2')}
app = io.open(REPO + 'v2/runar-app.js', encoding='utf-8').read()
blok = app[app.index('var TAB_IKONY = {'):]
IK = dict(re.findall(r"(\w+):\s+'(<[^\n]+?)'(?:,|\s|$)", blok[:blok.index('};')]))

HTML = '''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rúnar na počítači</title><style>
@font-face{font-family:Cinzel;src:url(__F2__) format('woff2');font-weight:400 900;unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Cinzel;src:url(__F1__) format('woff2');font-weight:400 900;unicode-range:U+0000-00FF,U+2000-206F}
*{box-sizing:border-box}body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 20px 50px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}p{margin:0 0 12px;color:#b7c5d3;max-width:54em}
.ov{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.ov button{font:inherit;font-size:14.5px;background:#10151f;color:#dfe6ee;border:1px solid #33415a;padding:7px 12px;cursor:pointer}.ov button.on{border-color:#FFBF00;color:#FFBF00}
.obal{width:100%;max-width:1280px;overflow:hidden;border:1px solid #2a3650;position:relative}
.pc{position:relative;width:1280px;height:720px;overflow:hidden;background:#0a0b10;transform-origin:0 0;user-select:none}
.pc img{display:block;-webkit-user-drag:none}.lst{position:absolute;left:0;top:0;z-index:6}
.dum{position:absolute;left:80px;top:0;width:100px;height:50px;z-index:7;cursor:pointer}
.okno{position:absolute;left:0;right:0;top:50px;bottom:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#2a3650 transparent}.okno img{transition:margin-top .25s}
.rada{position:absolute;left:0;right:0;top:50px;height:28px;z-index:5;display:flex;align-items:center;justify-content:center;gap:22px;background:#0a0b10}.rada.ciste{background:none}
.sip{font-family:Cinzel,serif;font-size:11.5px;letter-spacing:1.8px;color:#FFBF00;background:none;border:0;padding:9px 14px;cursor:pointer;display:flex;align-items:center;gap:8px}
.sip svg{width:14px;height:7px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.str{font-size:24px;line-height:1;color:#FFBF00;background:none;border:0;padding:2px 12px 6px;cursor:pointer;opacity:.85}
.aa{position:absolute;right:112px;font-family:Cinzel,serif;font-size:14px;color:#FFBF00}
.nab{position:absolute;left:0;right:0;top:50px;height:46px;z-index:5;background:#0d1220;border-bottom:1px solid rgba(255,191,0,.5);display:flex;align-items:stretch;justify-content:center;gap:6px;transform:translateY(-110%);visibility:hidden;transition:transform .25s,visibility 0s .25s}
.nab.ote{transform:none;visibility:visible;transition:transform .25s}
.nab button{font-family:Cinzel,serif;font-size:12.5px;letter-spacing:1px;color:#9fb2c6;background:none;border:0;border-bottom:2px solid transparent;padding:0 15px;cursor:pointer;display:flex;align-items:center;gap:8px;white-space:nowrap}
.nab button:hover{color:#fff}.nab button.on{color:#FFBF00;border-bottom-color:#FFBF00}.nab svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.nab .pin{position:absolute;right:20px;top:0;height:46px;padding:0 12px}.nab .pin.on{border-bottom-color:transparent}.nab .pin svg{transform:rotate(35deg);transition:transform .2s}.nab .pin.on svg{transform:none;fill:rgba(255,191,0,.25)}
</style></head><body>
<h1>Rúnar na počítači</h1>
<p>Klikací model na obrazovce 1280 × 720. Ťukni na malou šipku nahoře, nabídka se rozbalí do jednoho řádku. Připínáček vpravo ji nechá otevřenou.</p>
<div class="ov"><button id="b1" class="on">Journal a Collection vedle sebe</button><button id="b0">Journal a Collection jako dnes</button><button id="bz">začít znovu</button></div>
<div class="obal"><div class="pc" id="pc"><img class="lst" alt="" src="" id="li"><div class="dum" title="RÚNAR"></div><div class="okno"><img alt=""></div><div class="rada"></div><div class="nab"></div></div></div>
<script>
var I=__I__,IK=__IK__;
var P=[['runar','RÚNAR'],['reading','RUNE READING'],['journal','JOURNAL'],['collection','RUNES COLLECTION'],['liferune','LIFE RUNE'],['runeday','RUNE OF THE DAY']];
var RAD=['liferune','runeday','reading','journal','collection'],PC=document.getElementById('pc'),i=0,ote=false,pin=false,dva=true,den=false,ct=false;
var OK=PC.querySelector('.okno'),RA=PC.querySelector('.rada'),NA=PC.querySelector('.nab');document.getElementById('li').src=I.lista;
var PIN='<svg viewBox="0 0 24 24"><path d="M9 3h6l-1 6 4 4H6l4-4z"/><path d="M12 13v8"/></svg>';
function obr(k){return k==='runar'?(den?'runarpo':'runarpred'):k==='reading'?(ct?'cteni':'formular'):k==='journal'?(dva?'denik2':'denik'):k==='collection'?(dva?'kolekce2':'kolekce'):k==='liferune'?'zivotni':(den?'runadne':'rodpred')}
function kresli(nahoru){var k=P[i][0],v=pin||ote,aa=k==='liferune'||(k==='runeday'&&den)||(k==='reading'&&ct)||((k==='journal'||k==='collection')&&dva);
 OK.firstChild.src=I[obr(k)];OK.firstChild.style.marginTop=pin?'0':'-20px';if(nahoru)OK.scrollTop=0;
 RA.className='rada'+(k==='runar'?' ciste':'');RA.style.visibility=v?'hidden':'visible';
 RA.innerHTML='<button class="str" data-d="-1">‹</button><button class="sip">'+(k==='runar'?'':P[i][1])+'<svg viewBox="0 0 12 6"><path d="M1 1l5 4 5-4"/></svg></button><button class="str" data-d="1">›</button>'+(aa?'<span class="aa">Aa</span>':'');
 NA.classList.toggle('ote',v);NA.innerHTML=RAD.map(function(r){return '<button data-k="'+r+'" class="'+(r===k?'on':'')+'"><svg viewBox="0 0 24 24">'+IK[r]+'</svg>'+P.find(function(p){return p[0]===r})[1]+'</button>'}).join('')+(aa?'<span class="aa" style="right:74px;top:12px">Aa</span>':'')+'<button class="pin'+(pin?' on':'')+'" title="'+(pin?'Unpin':'Pin')+'">'+PIN+'</button>';
 b1.classList.toggle('on',dva);b0.classList.toggle('on',!dva)}
function jdi(n){i=(n+6)%6;ote=false;kresli(true)}
RA.onclick=function(e){var s=e.target.closest('.str');if(s)return jdi(i+(+s.dataset.d));if(e.target.closest('.sip')){ote=true;kresli()}};
NA.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.classList.contains('pin')){pin=!pin;ote=false;return kresli()}jdi(P.findIndex(function(p){return p[0]===b.dataset.k}))};
PC.querySelector('.dum').onclick=function(){jdi(0)};
OK.onclick=function(e){if(ote&&!pin){ote=false;return kresli()}var r=OK.getBoundingClientRect(),y=(e.clientY-r.top)*670/r.height+OK.scrollTop+(pin?0:20)+50,x=(e.clientX-r.left)*1280/r.width,k=P[i][0];
 if(k==='runar'&&!den&&x>540&&y>300&&y<430)jdi(5);else if(k==='runeday'&&!den&&y>200&&y<360){den=true;kresli(true)}else if(k==='reading'&&!ct&&y>680){ct=true;kresli(true)}else if(k==='reading'&&ct&&y>590){ct=false;kresli(true)}};
OK.onscroll=function(){if(ote&&!pin){ote=false;kresli()}};
window.onkeydown=function(e){if(e.key==='ArrowRight')jdi(i+1);if(e.key==='ArrowLeft')jdi(i-1)};
var b1=document.getElementById('b1'),b0=document.getElementById('b0');b1.onclick=function(){dva=true;if(P[i][0]!=='collection')i=2;kresli(true)};b0.onclick=function(){dva=false;if(P[i][0]!=='collection')i=2;kresli(true)};document.getElementById('bz').onclick=function(){den=ct=pin=ote=false;dva=true;jdi(0)};
function vel(){var o=PC.parentNode,z=Math.min(1,o.clientWidth/1280);PC.style.transform='scale('+z+')';o.style.height=Math.round(720*z)+2+'px'}window.onresize=vel;vel();
window.__pc=function(a){pin=!!a.pin;ote=!!a.ote;i=a.i;kresli(true)};kresli();
</script></body></html>'''
HTML = HTML.replace('__F2__', F['cinzel-latin-ext.woff2']).replace('__F1__', F['cinzel-latin.woff2']).replace('__IK__', json.dumps(IK)).replace('__I__', json.dumps(I))
io.open(R + '2026-12-26-pocitac.html', 'w', encoding='utf-8', newline='\n').write(HTML)
for n in ('pocitac_stranka.py', 'posun_zaklad.css'):
    shutil.copy(os.path.join(S, n), R + '2026-12-26-pohyb-do-stran/' + n)
print(round(len(HTML) / 1024), 'kB')
