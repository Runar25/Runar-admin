# Složí docs/nahledy/2026-12-27-napoveda.html ze snímků skutečné appky (stavy: stavy.js v téže složce; snímky se do repa neukládají).
#   python -X utf8 docs/nahledy/2026-12-27-napoveda/napoveda_stranka.py <složka se snímky 390 px>
import base64, io, os, sys
from PIL import Image
SN = sys.argv[1]
TADY = os.path.dirname(os.path.abspath(__file__))


def obr(jm):
    b = io.BytesIO()
    Image.open(SN + '/' + jm + '.jpg').convert('RGB').save(b, 'WEBP', quality=82, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()


def tel(jm, popis):
    return '<figure><img src="' + obr(jm) + '" alt="' + popis + '"><figcaption>' + popis + '</figcaption></figure>'


def prep(a, b, pa, pb):   # ťuknutím se přepne zavřeno / otevřeno
    return ('<figure class="prep" tabindex="0" role="button"><img src="' + obr(a) + '" alt="' + pa + '"><img src="' + obr(b) + '" alt="' + pb + '" hidden>'
            '<figcaption><span>' + pa + '</span><span hidden>' + pb + '</span></figcaption></figure>')


CSS = '''*{box-sizing:border-box}body{margin:0;background:#0a0c12;color:#E6E2D8;font:16px/1.6 Georgia,serif}main{max-width:1240px;margin:0 auto;padding:28px 20px 80px}
h1{font-size:26px;font-weight:400;color:#FFBF00;margin:0 0 6px}h2{font-size:21px;font-weight:400;color:#FFBF00;margin:0 0 8px}
section{border-top:1px solid #2E4A70;padding:30px 0 10px;margin-top:34px}.p{max-width:720px;margin:0 0 10px}ul{max-width:720px;margin:0 0 20px;padding-left:20px}li{margin:4px 0}
.r{display:flex;flex-wrap:wrap;gap:26px;align-items:flex-start}figure{margin:0;flex:1 1 300px;max-width:390px}img{display:block;width:100%;border:1px solid #2E4A70}img[hidden],span[hidden]{display:none}
figcaption{color:#8ba5c0;font-size:14.5px;padding:8px 2px 0}.prep{cursor:pointer}.prep figcaption::after{content:" · ťukni na obrázek";color:#FFBF00}.d{color:#0a0c12;background:#FFBF00;font-size:13px;padding:2px 8px;margin-left:10px;vertical-align:3px}'''
JS = '''document.querySelectorAll('.prep').forEach(function(f){function p(){f.querySelectorAll('img,span').forEach(function(e){e.hidden=!e.hidden})}
f.addEventListener('click',p);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();p()}})})'''

telo = '''<h1>Nápověda bez vyskakovacích oken</h1>
<p class="p">Tři návrhy na skutečné obrazovce appky, texty anglicky. Ve všech třech mizí plovoucí okna a „+“. Co se rozbaluje do delšího textu, má stejnou šipku jako nabídka RUNE READING nahoře.</p>
<section><h2>Dnes</h2><div class="r">''' + tel('dnes-form', 'Formulář') + tel('dnes-form-otazka', 'Po ťuknutí na „?“') + '''</div></section>
<section><h2>Návrh 1 · Věta vedle nadpisu <span class="d">doporučuji</span></h2>
<ul><li>Místo „(optional) +“ stojí rovnou pár slov, co volba udělá. Nic se neotvírá.</li>
<li>Že je všechno dobrovolné, říká jednou věta nahoře.</li><li>„?“ nahoře zmizí, není co vysvětlovat.</li>
<li>U čtení je pod runou řádek „Tap the rune for its meaning.“, jen dokud na runu poprvé neťukneš.</li><li>Formulář je prakticky stejně dlouhý (o 4 px víc).</li></ul>
<div class="r">''' + tel('v1-form', 'Formulář') + tel('v1-cteni', 'Hotové čtení') + '''</div></section>
<section><h2>Návrh 2 · Otazník u nadpisu</h2>
<ul><li>Tvůj nápad: „?“ místo „+“ hned říká, že se tam skrývá vysvětlení.</li><li>Po ťuknutí se nadpis promění ve větu, další ťuknutí ho vrátí. Nic se nepřekrývá ani neposune.</li>
<li>Kdo neťukne, nic se nedozví, a otazníků je na obrazovce pět.</li></ul>
<div class="r">''' + prep('v2-form', 'v2-form-otevreno', 'Zavřeno', 'Otevřené AREA OF LIFE') + '''</div></section>
<section><h2>Návrh 3 · Jeden otazník rozsvítí vysvětlivky</h2>
<ul><li>„?“ nahoře je vypínač. Zapnutý svítí a věty se vepíšou pod nadpisy, i s HOW A READING WORKS.</li>
<li>Vypnutý nechá nejčistší a nejkratší formulář (o 66 px kratší než dnes).</li><li>Nový člověk ho má zapnutý, appka si volbu pamatuje.</li>
<li>Přepnutí posune obsah a zapnutý formulář je o 97 px delší než dnes.</li></ul>
<div class="r">''' + prep('v3-form', 'v3-form-zapnuto', 'Vypnuto', 'Zapnuto') + '''</div></section>'''
out = os.path.join(TADY, '..', '2026-12-27-napoveda.html')
open(out, 'w', encoding='utf-8').write('<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nápověda: tři návrhy</title><style>'
                                       + CSS + '</style></head><body><main>' + telo + '</main><script>' + JS + '</script></body></html>')
print(os.path.getsize(out) // 1024, 'kB')
