# Zkušební V4 na celou obrazovku telefonu: celá cesta jednou runou i výkladem, tři doplněné obrazovky (bez účtu, došlá čtení, návrat k runě dne), EN i IS.
# Owner 2027-01-01: „ano, dokresli ty tři chybějící obrazovky / 4. dodelat co jde. / 5. dodelat co IS? / 6. muzes mi dat verzy to shrine.“ · „jestli mas neco lepsio nez shrine tak sem stim.“
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka13.py   → ../2027-01-01-v4-na-zkousku.html (tentýž soubor je soukromý odkaz pro telefon)
# Nic se tu nekreslí podruhé: stroj cesty a styly = ../2026-12-30-sfery-a-lucerna2/stranka.py, přechod runy dne do čtení = ../2026-12-29-runa-dne-v4/stranka.py,
# nápověda a její data = stranka12.py, tvary výkladů = appka (.vt-*). Texty appky v obou jazycích = UI_TEXT, VOCAB, TIERS, SPREAD_CONFIG.
# Islandské popisky, které appka nemá: kostra/rozhrani-v4.is.md a slovník IS_NOVE níž (návrh). Co v IS napsané není, je šedý pruh, ne anglická věta.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))


def stroj(cesta, konec, regex=False):
    z = io.open(cesta, encoding='utf-8').read()
    m = {'__file__': cesta, '__name__': 'vzor'}
    exec(compile(z[:re.search(konec, z, re.M).start() if regex else z.index(konec)], cesta, 'exec'), m)
    return z, m


def jednou(text, dvojice):
    for a, b in dvojice:
        assert text.count(a) == 1, (text.count(a), a[:90])
        text = text.replace(a, b)
    return text


_, SF = stroj(os.path.join(TADY, '..', '2026-12-30-sfery-a-lucerna2', 'stranka.py'), "n['g']['slozit'](")
H = SF['html']
STYL = H[H.index('<style>') + 7:H.index('</style></head>')]
STROJ = H[H.index('<script>') + 8:H.index('var SF=[')]
STROJ = jednou(STROJ, [
    ("s.tazeno=q.j==='los'?3:(s.tazeno||0)+1;drz='bez';if(s.tazeno>=3)", "s.tazeno=q.j==='los'?pocet(s):(s.tazeno||0)+1;drz='bez';if(s.tazeno>=pocet(s))"),
    (" of 3':'Draw your rune')", " of '+pocet(s):'Draw your rune')"),
    ("N.slice(0,s.tazeno||0).indexOf(r.n)", "TVARY[s.tvar].r.slice(0,s.tazeno||0).indexOf(r.n)"),
])
z29 = io.open(os.path.join(TADY, '..', '2026-12-29-runa-dne-v4', 'stranka.py'), encoding='utf-8').read()
CSS29 = z29[z29.index('.rv{min-height'):z29.index('.zno{background')]
TELR = z29[z29.index('function slovaV('):z29.index('obraz=function(s){\n if(s.krok===')] + z29[z29.index('function telR('):z29.index("var P=[['A.")]
TELR = jednou(TELR, [
    ("prejdi(s.veta==='cesta'||s.cteno?'cteni':'sfera')", "dal(a)"),
    ("if(s.krok==='cteni'){s.cteno=true;prejdi(s.veta==='runa'?'sfera':'veta',1)}else if(s.krok==='sfera')prejdi('veta',1);else if(s.krok==='zrcadlo'){s.krok='cteni';a.kresli(false)}return}", "zpetZ(a);return}"),
    ("s.cteno=true;s.krok='veta';a.kresli(false)}},true);", "znovuZ(a)}},true);"),
    ("a.jdi=function(){prejdi('cteni')}", "a.jdi=function(){zaplat(a);prejdi('cteni')}"),
])
z12 = io.open(os.path.join(TADY, 'stranka12.py'), encoding='utf-8').read()
NAP = z12[z12.index('var NAP=['):z12.index('function seznam()')]
VYKL = re.search(r'VYKL=(\[\[.*?\]\]);', z12).group(1)
TVAR = lambda t: re.sub(r'\.vt(?=[-{])', '.tvr', t)
_, P5 = stroj(os.path.join(TADY, 'stranka5.py'), r'^STRANKA = ', True)
VT = TVAR(P5['q']['q']['VT'])

JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const U=new Function(g('runar-translations.js')+';return UI_TEXT')(),R=new Function(g('runar-runes.js')+';return RUNES')();
const C=new Function('window','document',g('runar-config.js')+';return {V:VOCAB,T:TIERS,L:TIER_LIMITS,S:SPREAD_CONFIG,P:SPREAD_COSTS}')({},{});
const d={},cist=x=>x.replace(/<[^>]+>/g,'');
const par=(a,b)=>{if(typeof a==='string'&&typeof b==='string'){if(a!==b&&!/[<{]/.test(a)&&!(a in d))d[a]=b}else if(a&&b&&typeof a==='object')for(const k in a)par(a[k],b[k])};
for(const k of ['coll_rune','coll_shape','guide_title','reader_card1_lbl','ritual_text','random_btn','rod_btn','rod_sub','rod_j_note_lbl','rod_j_note_ph','j_back','save_btn','atab_reading','atab_journal','atab_collection','reading_mode_mine','reading_mode_someone','spread3_mode_single','spread_mode_norns','spread_mode_kriz','spread_mode_horseshoe','spread_mode_yggdrasil','speak_btn_draw','draw_lbl','jtab_readings','jf_all_runes','jf_all','sign_in_btn','helper_glyph','helper_glyph_one'])par(U.en[k],U.is[k]);
for(const r of R)r.k.split(', ').forEach((x,i)=>{const y=r.k_is.split(', ');if(y.length===r.k.split(', ').length)d[x]=y[i]});
for(const r of R)d[r.k]=r.k_is;
const T=C.T,V=C.V;
const text=(l,tier)=>{const is=l==='is',u=U[l],rs=T.rune_seeker;const f=x=>x.replace('{visitor}',is?T.free_trial.label_is:T.free_trial.label).replace('{tier}',is?rs.label_is:rs.label).replace('{tier_dat}',rs.label_is_dat).replace('{onboarding}',C.L.rune_seeker['onboarding_label_'+l]);
 return {host:f(u.visitor_join_note).split('<br><br>'),denik:f(u.journal_gate_txt),karta:u.err_no_credits.replace('{card}',is?V.card.is:V.card.en),koupit:u.gift_card_btn.replace(/^\+ /,'').replace('{card}',(is?V.card.is:V.card.en).toUpperCase()),kod:u.redeem_card_code.replace('{card}',(is?V.card.is_dat_def:V.card.en).toUpperCase()),
  cena:n=>0,c1:u.spread_cost.replace('{casts}','1 '+V.cast[l]),cn:u.spread_cost.replace('{casts}','# '+V.cast[l+'_pl']),sp:[V.cast[l],V.cast[l+'_pl']],walk:u.journey_walk_on.replace('{tier}',(is?T.standard.label_is:T.standard.label).toUpperCase())}};
for(const k of ['norns','cross','horseshoe','yggdrasil'])C.S[k].positions.en.forEach((x,i)=>{const a=x.split(/ [\/—] /),b=C.S[k].positions.is[i].split(/ [\/—] /);d[x]=C.S[k].positions.is[i];a.forEach((q,j)=>{if(b[j])d[q]=b[j]})});
console.log(JSON.stringify({d:d,t:{en:text('en'),is:text('is')},ucty:['rune_seeker','standard','premium'].map(k=>[T[k].label,T[k].label_is]),dat:T.standard.label_is_dat,p:Object.fromEntries(Object.entries(C.P).map(([k,v])=>[k,v.credits])),obdrzi:C.L.rune_seeker.onboarding,lim:['standard','premium'].map(k=>T[k].monthly_readings)}));
"""
APP = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)

# Popisky obrazovek V4, které appka nemá. První skupina = tabulka v kostra/rozhrani-v4.is.md (čte se z ní, ať nežije dvakrát); druhá = nové, 2027-01-01.
KARTA = io.open(os.path.join(REPO, 'kostra', 'rozhrani-v4.is.md'), encoding='utf-8').read()
IS_KARTA = {a.strip(): b.strip() for a, b in re.findall(r'^\| ([^|]+?) \| ([^|]+?) \| [^|]*\|$', KARTA, re.M) if a.strip() not in ('EN', '---')}
IS_NOVE = json.load(io.open(os.path.join(TADY, 'popisky13.json'), encoding='utf-8'))
SLOVNIK = dict(APP['d'])
SLOVNIK.update({k: v for k, v in IS_KARTA.items() if '{' not in v and not k.startswith('DRAW AGAIN,')})
for k, v in IS_KARTA.items():
    if k.startswith('It comes with'):
        SLOVNIK[k] = v.replace('{tier_dat}', APP['dat'])
    if k.startswith('DRAW AGAIN, one'):
        SLOVNIK['DRAW AGAIN'] = v
    if k.startswith('DRAW AGAIN, a spread'):
        SLOVNIK['DRAW AGAIN*'] = v
SLOVNIK['THE REFLECTION'], SLOVNIK['THE LANTERN'] = SLOVNIK['The Reflection'].upper(), SLOVNIK['The Lantern'].upper()
SLOVNIK[APP['t']['en']['walk'] + ' →'] = APP['t']['is']['walk'] + ' →'
SLOVNIK.update(IS_NOVE)

STRANKA = r'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Rúnar V4 trial</title><meta name="claude:search" content="A full-screen phone prototype of a rune reading app. A person draws a rune of the day, opens a reading, sees its reflection in water and lights a lantern. A menu switches the kind of account, the readings left and the language, English or Icelandic."><meta name="viewport" content="width=device-width,initial-scale=1"><style>
__STYL__
__CSS29__
__VT__
/* celá obrazovka: šířka podle telefonu, obsah ve sloupci 360 px uprostřed */
html,body{height:100%}body{padding:0;margin:0;background:#05070b;overflow:hidden}#t,.sl{width:100%;height:100%;margin:0;max-width:none}
.ap{width:100%;height:100vh;height:100dvh;outline:0}.ap .te{padding-left:max(16px,calc((100% - 328px)/2));padding-right:max(16px,calc((100% - 328px)/2))}.ap .te>.nap{max-width:328px;margin:0 auto}
.l2 .vt_,.l2 .pozn{left:max(26px,calc((100% - 308px)/2));right:max(26px,calc((100% - 308px)/2))}
.rv{min-height:calc(100dvh - 130px)}.ap .rv .bt{margin-top:26px}
/* lišta: HOW IT WORKS má na každé obrazovce totéž místo vpravo u názvu (W-72), Aa je v menu */
.ap .li button{min-height:44px;font:11.5px Cinzel,serif;letter-spacing:2px;color:#D6A85C}.ap .li .hb{width:44px;margin-right:-11px;display:flex;align-items:center;justify-content:center}.ap .li .si{letter-spacing:1.4px;color:#FFBF00}
.ap .nv .nz_{min-height:44px;padding:0 8px;font:10.5px Cinzel,serif;letter-spacing:1.6px;color:#FFBF00;white-space:nowrap}.ap .nv .hw_{position:absolute;right:6px;top:-8px;height:44px;padding:0 8px;font:10px Cinzel,serif;letter-spacing:.8px;color:#a9bdd1;white-space:nowrap}.ap .nv .hw_.on{color:#FFBF00}
.hw_.zar{animation:zarh 1.1s ease 2}@keyframes zarh{50%{color:#FFBF00;text-shadow:0 0 12px rgba(255,191,0,.9)}}
html[lang=is] .ap .nv .nz_{letter-spacing:1.1px}html[lang=is] .ap .nv .hw_{letter-spacing:.3px;font-size:9.5px}html[lang=is] .ap .nv .zp{letter-spacing:.8px;padding:0 8px}
/* nabídka obrazovek pod názvem, výběr výkladu, menu zkoušky */
.sta{position:absolute;inset:74px 0 0;z-index:14;background:rgba(3,5,9,.6);animation:nab .25s both}.pnl{position:absolute;left:0;right:0;top:74px;z-index:15;max-height:calc(100% - 74px);overflow-y:auto;background:#0a0e17;border-bottom:1px solid rgba(255,191,0,.45);padding:10px max(18px,calc((100% - 328px)/2)) 18px;animation:sjed .28s cubic-bezier(.2,0,.1,1) both}@keyframes sjed{0%{transform:translateY(-14px);opacity:0}}
.ap .pnl .kam{display:block;width:100%;min-height:50px;font:12.5px Cinzel,serif;letter-spacing:2px;color:#c6d3e0;border-bottom:1px solid rgba(139,165,192,.14)}.ap .pnl .kam.on{color:#FFBF00}.pnl .kam:last-child{border:0}
.nadp{font:12.5px Cinzel,serif;letter-spacing:2px;color:#FFBF00;text-align:center;margin:12px 0 8px}
.ap .vk{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:12px;width:100%;min-height:62px;text-align:left;border-bottom:1px solid rgba(139,165,192,.14);padding:5px 4px}.vk b{display:block;font:400 12.5px/1.5 Cinzel,serif;letter-spacing:1.6px;color:#c6d3e0}.vk.on b{color:#FFBF00}.vk em{display:block;font:14px/1.4 Literata,serif;color:#8ba5c0}.vk>span:last-child{font:13px Literata,serif;color:#8ba5c0;white-space:nowrap}.vk.nema>*{opacity:.45}.vk .sp{font:20px Cinzel,serif;color:#D6A85C}
.vk .tvr{--vt-c:8px;--vt-m:3px;--vt-r:11px;margin:0}.vk .tvr-p{height:11px;width:8px;border:1px solid #8ba5c0;border-radius:2px;box-sizing:border-box}.vk.on .tvr-p{border-color:#FFBF00}.vk .tvr-horseshoe,.vk .tvr-yggdrasil{--vt-c:7px;--vt-m:2px}
.ap .pro{display:flex;gap:22px;justify-content:center;margin-top:12px}.ap .pro button{min-height:44px;font:11px Cinzel,serif;letter-spacing:1.4px;color:#8ba5c0;border-bottom:1px solid transparent}.ap .pro button.on{color:#FFBF00;border-color:#FFBF00}
.ap .vyb_{display:block;margin:0 auto;min-height:44px;font:11px Cinzel,serif;letter-spacing:1.5px;color:#a9bdd1}
/* první okno */
.hor{position:absolute;inset:0;z-index:20;background:#0a0c12;padding:0 max(22px,calc((100% - 320px)/2));display:flex;flex-direction:column}.hor .nz{font:15px Cinzel,serif;letter-spacing:3px;color:#FFBF00;text-align:center;margin:15vh 0 16px}.hor .cara{margin:0 auto}
.ap .vb{display:block;width:100%;min-height:76px;text-align:center;padding:14px 10px;border-bottom:1px solid rgba(139,165,192,.16)}.vb b{display:block;font:400 13.5px/1.5 Cinzel,serif;letter-spacing:1.8px;color:#FFBF00}.vb span{display:block;font:16px/1.5 Literata,serif;color:#c6d3e0;margin-top:2px}
.kde{font:16px/1.5 Literata,serif;color:#c6d3e0;text-align:center;text-wrap:balance;margin:22px 4px 0}.sl .kde b{display:inline;font:400 13px Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;white-space:nowrap}
.aaa{display:flex;align-items:center;justify-content:center;gap:6px;margin:auto 0 26px;font:14px Literata,serif;color:#8ba5c0}.ap .aaa button{width:48px;height:48px;color:#8ba5c0;font-family:Literata,serif;border-bottom:1px solid transparent}.ap .aaa button.on{color:#FFBF00;border-color:#FFBF00}
/* pruh s pomocí dole */
.pomoc{position:absolute;left:0;right:0;bottom:0;z-index:9;background:#0a0e17;border-top:1px solid rgba(255,191,0,.3);padding:14px max(22px,calc((100% - 320px)/2)) 18px;text-align:center;font:17px/1.5 Literata,serif;color:#F2F5F7;text-wrap:balance;animation:nab .5s both}.pomoc small{display:block;font:11px Cinzel,serif;letter-spacing:1.5px;color:#8ba5c0;margin-bottom:6px}
.pomoc .dv{display:flex;gap:10px;margin-top:12px}.ap .pomoc .dv button{flex:1;min-height:46px;font:12px Cinzel,serif;letter-spacing:1.4px;color:#a9bdd1;border:1px solid #24344d}.ap .pomoc .dv button:first-child{border-color:#D6A85C;color:#FFBF00}
.spom .te{padding-bottom:190px}.spom .rv{min-height:calc(100dvh - 290px)}.ap .sviti_{box-shadow:0 0 0 1px rgba(255,191,0,.55),0 0 22px rgba(255,191,0,.28)}
/* nápověda */
.nap{display:flex;flex-direction:column;min-height:calc(100dvh - 100px)}.nap .tvr{margin:16px auto 12px}.nap .tvr-p{display:block;height:auto;border:0;cursor:pointer;opacity:.34;transition:opacity .3s,filter .3s;line-height:0}.nap .tvr-p svg{display:block;width:100%;height:auto}.nap .tvr-p.on{opacity:1;filter:drop-shadow(0 0 7px rgba(255,191,0,.7))}.nap.vse .tvr-p{opacity:1}
.nap .tvr-norns{--vt-c:72px;--vt-m:18px}.nap .tvr-kriz{--vt-c:46px;--vt-m:9px}.nap .tvr-horseshoe{--vt-c:42px;--vt-m:8px}.nap .tvr-yggdrasil{--vt-c:33px;--vt-m:6px}.nap .tvr-single{--vt-c:96px}
.mst{font:15px/1.5 Cinzel,serif;letter-spacing:2px;color:#FFBF00;text-align:center;margin:8px 0 6px;text-transform:uppercase}.mst small{display:block;font-size:11px;letter-spacing:1.4px;color:#a9bdd1}.co{font:20px/1.45 Literata,serif;color:#F2F5F7;text-align:center;text-wrap:balance;margin:0 6px 8px}.pc{font:16px/1.5 Literata,serif;color:#a9bdd1;text-align:center;text-wrap:balance;margin:0 10px}
.kr2{display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:12px}.ap .kr2 button{min-width:92px;min-height:48px;font:12px Cinzel,serif;letter-spacing:1.6px;color:#a9bdd1}.ap .kr2 button.dl{border:1px solid #D6A85C;color:#FFBF00}.kr2 span{font:12px Cinzel,serif;color:#8ba5c0}
/* tři doplněné obrazovky */
.ap .tich{display:block;width:100%;min-height:46px;margin-top:10px;font:12px Cinzel,serif;letter-spacing:1.5px;color:#8ba5c0}.dosl{margin:26px 6px 0;text-align:center;font:16px/1.5 Literata,serif;color:#c6d3e0;text-wrap:balance}.rv .dosl+.bt{margin-top:14px}
.dnesni{text-align:center;font:14px/1.5 Literata,serif;color:#8ba5c0;margin-bottom:10px}.zitra{text-align:center;font:14px/1.5 Literata,serif;color:#8ba5c0;margin-top:22px}
.ap .bt[disabled]{opacity:.35}.zhas .mr{opacity:.28;pointer-events:none}.brn .tx{text-align:center;text-wrap:pretty}.brn strong{font-weight:500;color:#FFBF00}
.pod{display:block;font:13.5px/1.5 Literata,serif;color:#D6A85C;margin-top:3px}
.hs.jen{margin-bottom:0}.hs.jen s{opacity:0}
.tost{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:30;width:min(320px,calc(100% - 32px));background:#16202f;border:1px solid #3a5a85;color:#dfe6ee;font:15px/1.45 Literata,serif;text-align:center;padding:12px 16px;animation:nab .3s both}
.ap .nv button{transition:opacity 1.2s}.ap.tis .nv button:not(.zp),.ap.tis .li button{opacity:.16}
/* větší písmo */
.velke .tx,.velke .co,.velke .pomoc,.velke .vb span,.velke .kde,.velke .dosl{font-size:21px}.velke .uvt,.velke .pc,.velke .kw,.velke .rada,.velke .sA i,.velke .l3t,.velke .pnl em{font-size:18.5px}.velke .rada.jednou{height:auto}.velke .ot{font-size:20.5px}.velke .l2 .vt_,.velke .ve{font-size:28px!important}
/* text, který v islandštině ještě není napsaný: šedé řádky místo anglické věty */
.chybi{color:transparent!important;text-shadow:none!important;background:repeating-linear-gradient(transparent 0 .5em,#1f2c42 .5em 1.02em,transparent 1.02em 1lh);-webkit-user-select:none;user-select:none;border-radius:2px}.chybi *{color:transparent!important}
/* menu zkoušky */
.mn h2{font:500 13px system-ui,sans-serif;color:#9db0c3;margin:14px 0 6px}.mn .ry{display:flex;flex-wrap:wrap;gap:6px}.mn .ry button,.mn .zn{min-height:42px;padding:0 13px;border:1px solid #2f435f;background:#111a28;color:#dfe6ee;font:14px system-ui,sans-serif;cursor:pointer}.mn .ry button.on{border-color:#FFBF00;color:#FFBF00}.mn p{font:13.5px/1.5 system-ui,sans-serif;color:#9db0c3;margin:14px 0 0}.mn .zn{width:100%;margin-top:16px}.ap .mn .ry button,.ap .mn .zn{border:1px solid #2f435f;background:#111a28;color:#dfe6ee;font:14px system-ui,sans-serif}.ap .mn .ry button.on{border-color:#FFBF00;color:#FFBF00}
#bok{display:none}
@media(min-width:820px){body{overflow:auto}.plo{display:grid;grid-template-columns:390px minmax(0,420px);gap:40px;justify-content:center;padding:28px 20px}#t,.sl{height:auto}.ap{height:800px;outline:1px solid #2a3650}.rv{min-height:670px}.spom .rv{min-height:510px}.nap{min-height:700px}.hor .nz{margin-top:118px}#bok{display:block}#bok h1{font:600 21px system-ui,sans-serif;color:#dfe6ee;margin:0}.ap .hb{visibility:hidden}}
</style></head><body><svg width="0" height="0" style="position:absolute" aria-hidden="true">__SYM__</svg>
<div class="plo"><div id="t"></div><aside id="bok"><h1>Rúnar V4 trial</h1><div class="mn"></div></aside></div>
<script>
function pocet(s){return TVARY[s.tvar].r.length}
__STROJ__
var A=__APP__,SL=__SLOVNIK__,VYKL=__VYKL__,VETA='In the dark, a thing is free to be any size.';
/* stav zkoušky: kdo to je, kolik má čtení, co už dnes udělal */
var S=null,ST={host:false,kred:A.obdrzi,lng:'en',obl:false,pom:false,vk:0,pro:0,videl:{},sfDne:null};
function T(){return A.t[ST.lng]}
function cenaN(n){var t=T();return n===1?t.c1:t.cn.replace('#',n)}
function spaN(n){return n+' '+T().sp[n===1?0:1]}
CENA='';PATA='<div class="pata">'+RUN+CTI+'<p class="cena" data-cena="1"></p></div>';
lista=function(kde,zpet){return '<div class="li"><span>RÚNAR</span>'+(ST.host?'<button class="si" data-q="prihlas">SIGN IN</button>':'<span>YOU ▾</span><span class="kr">'+ST.kred+'</span>')+'<button class="hb" data-q="menu" aria-label="Trial settings"><span class="ha"></span></button></div><div class="nv">'+(zpet?'<button class="zp" data-j="zpet">‹ BACK</button>':'')+'<button class="nz_" data-q="nabidka">'+kde+' ⌄</button><button class="hw_'+(S&&S.misto==='pomoc'?' on':'')+'" data-q="jak">HOW IT WORKS</button></div>'};
__TELRS__
var NAP_=0;__NAP__
function tvar(v){var x='';for(var i=1;i<=v[3];i++)x+='<span class="tvr-p tvr-p'+i+'"></span>';return '<div class="tvr tvr-'+v[0]+'">'+x+'</div>'}
function velky_(v,on){var n=v[0]==='single'?1:v[4].length,x='';for(var i=0;i<n;i++)x+='<span class="tvr-p tvr-p'+(i+1)+(n===1||on===i?' on':'')+'"'+(n>1?' data-q="strana" data-i="'+(i+1)+'"':'')+'>'+k(KAM[i],60)+'</span>';return '<div class="tvr tvr-'+v[0]+'">'+x+'</div>'}
function odkud(s){return s.predP?(s.predP==='seznam'||s.predP==='zaznam'||s.predP==='brana'?'JOURNAL':'RUNES COLLECTION'):/^(uvod|rano|veta)$/.test(s.krok)||(s.krok==='vstup'&&s.zDne)?'RUNE OF THE DAY':'RUNE READING'}
function pomocS(s){var p=s.np;if(!p)return lista(odkud(s),1)+'<div class="te"><p class="pc" style="margin:16px 10px 8px">Choose what you want explained.</p>'+NAP.map(function(v,i){return '<button class="vk" data-q="kapitola" data-i="'+i+'">'+tvar([v[0],0,0,v[0]==='single'?1:v[4].length])+'<span><b>'+v[1]+'</b><em>'+v[2]+'</em></span><span class="sp">›</span></button>'}).join('')+'<button class="tich" data-q="nez">BEFORE WE BEGIN</button></div>';
 if(p.g<0)return lista(odkud(s),1)+'<div class="te"><div class="nap"><p class="mst" style="margin:40px 0 16px">BEFORE WE BEGIN</p><p class="co" style="font-size:18px">'+D.ri+'</p></div></div>';
 var v=NAP[p.g],n=v[4].length,posl=n+(v[5]?1:0),i=p.i,m=v[4][i-1],t;
 t=i===0?'<p class="mst">'+v[1]+'</p><p class="co">'+v[3]+'</p>':m&&i<=n?'<p class="mst">'+m[0]+(m[1]?'<small>'+m[1]+'</small>':'')+'</p><p class="co">'+m[2]+'</p><p class="pc">'+m[3]+'</p>':'<p class="mst">All together</p><p class="co">'+v[5]+'</p>';
 return lista(odkud(s),1)+'<div class="te"><div class="nap'+(i===0||i>n?' vse':'')+'">'+velky_(v,i-1)+t+'<div class="kr2"><button data-q="strana" data-i="'+(i-1)+'">‹ PREVIOUS</button><span>'+(i&&i<=n?i+' / '+n:'')+'</span><button class="dl" data-q="strana" data-i="'+(i===posl?99:i+1)+'">'+(i===posl?'DONE':'NEXT')+'</button></div></div></div>'}
/* pomoc při prvním průchodu: runa dne a hned za ní čtení jedné runy (W-69) */
var KROKY={rano:[1,'Each stone carries a rune. Tap the button and one of them will be yours for today.'],veta:[2,'This is a sentence for your day. It does not tell the future. Keep it with you, or let it go.'],vic:[3,'If you want to know more, the rune has a whole reading for you. You can also stop here.'],sfera:[4,'A rune can be read in more than one way. Choose the one that draws you, or let the runes decide.'],cteni:[5,'Tap the note if you want to listen. Read slowly and notice what stays with you.']};
function pas(s){if(!ST.pom||s.misto)return '';var x=s.krok==='veta'&&s.vic?'vic':s.krok,q=KROKY[x];if(!q||s.skryt===x||(x==='vic'&&s.cteno))return '';
 return '<div class="pomoc" role="status"><small>'+q[0]+' OF 5</small>'+q[1]+(x==='rano'||x==='vic'?'':'<div class="dv"><button data-q="rozumim" data-i="'+x+'">'+(x==='veta'?'NEXT':'GOT IT')+'</button></div>')+'</div>'}
function den(){var d=new Date();return d.getDate()+(ST.lng==='is'?'. ':' ')+['January','February','March','April','May','June','July','August','September','October','November','December'].map(function(m,i){return ST.lng==='is'?['janúar','febrúar','mars','apríl','maí','júní','júlí','ágúst','september','október','nóvember','desember'][i]:m})[d.getMonth()]}
function nedost(n){return !ST.host&&ST.kred<n}
function karta(){return '<p class="dosl" data-hot="1">'+T().karta+'</p><button class="bt" data-q="koupit" data-hot="1">'+T().koupit+'</button><button class="tich" data-q="kod" data-hot="1">'+T().kod+'</button>'}
function runaDne(s){var t=s.pozdeji?'<p class="dnesni">Your rune for today, <span data-hot="1">'+den()+'</span></p>':'';
 var akce=s.cteno?'<button class="bt" data-b="cist">BACK TO THE READING</button>':nedost(1)?karta():'<button class="bt'+(ST.pom&&s.vic?' sviti_':'')+'" data-b="cist">OPEN THE READING</button>'+(ST.host?'':'<p class="cena" data-hot="1">'+cenaN(1)+'</p>');
 return lista('RUNE OF THE DAY')+'<div class="te"><div class="rv">'+t+hlava(s,112)+nap(1)+slovaV(VETA,s.nova)+akce+'<button class="tich" data-q="kniha">RUNES COLLECTION</button>'+(ST.host?'':pozn(0))+(s.pozdeji?'<p class="zitra">A new rune waits for you tomorrow.</p>':'')+'</div></div>'}
/* bez účtu: runa, kterou člověk vytáhl, zůstává nahoře a po přihlášení se otevře její čtení */
function vstup(s){var t=T().host;return lista(s.zDne?'RUNE OF THE DAY':'RUNE READING',1)+'<div class="te brn">'+hlava(s,84)+nap(1)+'<i class="cara" style="margin:10px auto 20px"></i><p class="tx" data-hot="1">'+t[0]+'</p><button class="bF" data-q="prihlas" style="margin-top:24px">SIGN IN</button><p class="tx" data-hot="1" style="margin-top:26px;color:#a9bdd1">'+t[1]+'</p><button class="tich" data-q="kniha">RUNES COLLECTION</button></div>'}
function tah1(s){var v=VYKL[s.tvar||0],c=A.p[v[4]],malo=nedost(c);
 return lista('RUNE READING',s.vyklad)+'<div class="te'+(malo?' zhas':'')+'"><button class="vyb_" data-q="vyber_">'+'<span>'+v[1]+'</span> · <span>'+(ST.pro?'FOR SOMEONE':'MY READING')+'</span> ⌄</button>'
  +(malo?karta():(s.vyklad?'<p class="nd" style="text-align:center;margin:4px 0 10px"><span>DRAW YOUR RUNES</span> · '+(s.tazeno||0)+' / '+pocet(s)+'</p>':'')+'<button class="bR" data-j="los">LET THE RUNES DECIDE</button>'+(s.vyklad?'':'<p class="cena" data-hot="1">'+cenaN(c)+'</p>'))
  +'<div class="mr">'+R.map(function(r,i){return '<button data-j="runa" data-i="'+i+'" class="'+(s.vyklad&&TVARY[s.tvar].r.slice(0,s.tazeno||0).indexOf(r.n)>=0?'on':'')+'">'+k(r.n,42)+r.n+'</button>'}).join('')+'</div></div>'}
/* první vlna Lucerny svítí na celý obraz a neptá se: oblast bez textu se neukazuje (H213, H332) */
var lucernaO=lucerna;lucerna=function(s){if(s.vyklad||ST.obl)return lucernaO(s);s.lampa=9;
 return '<div class="sviti" style="padding-top:18px">'+kresbaL(74)+'</div><p class="zj" style="margin:6px -5px 0 0">The Lantern</p><p class="lj">'+CELE+'</p>'+nota()+'<div class="l3t" style="min-height:0">'+svit(9,s)+'</div><div class="dole">'+dole(s)+'</div>'};
function nota(){return svicka().replace('class="hs"','class="hs jen"')}
var puvodni=obraz;
obraz=function(s){var h;if(s.krok==='veta')ST.tazeno=true;if(s.krok==='cteni'&&s.vyklad&&!s.zaplaceno){ST.kred=Math.max(0,ST.kred-A.p[VYKL[s.tvar][4]]);s.zaplaceno=true}
 if(s.sf==null&&s.krok==='cteni'&&!s.vyklad)s.sf=0;
 if(s.misto==='pomoc')return pomocS(s);
 if(s.misto==='mrizka')return lista('RUNES COLLECTION',0)+'<div class="te"><p class="kw" style="margin:14px 0 6px">Twenty-five runes, each with a meaning of its own.</p><div class="mr">'+R.map(function(r){return '<button data-q="runa_" data-n="'+r.n+'">'+k(r.n,44)+r.n+'</button>'}).join('')+'</div></div>';
 if(s.misto==='brana')return lista('JOURNAL',0)+'<div class="te brn"><p class="tx" data-hot="1" style="margin-top:22vh">'+T().denik+'</p><button class="bF" data-q="prihlas" style="margin-top:28px">SIGN IN</button></div>';
 if(s.misto)return puvodni(s);
 if(s.krok==='uvod')return lista('RUNE OF THE DAY')+'<div class="te"></div><div class="hor"><p class="nz">FIRST TIME HERE?</p><i class="cara"></i><button class="vb" data-q="nov" data-i="1"><b>YES, SHOW ME HOW</b><span>Draw your first rune with help.</span></button><button class="vb" data-q="nov" data-i="0"><b>I KNOW MY WAY</b><span>Go straight to the runes.</span></button><p class="kde"><span>Whenever you need help again, tap</span> <b>HOW IT WORKS</b> <span>at the top of the screen.</span></p><div class="aaa"><span>Text size</span> <button data-q="aa" data-i="0" class="'+(ST.aa?'':'on')+'" style="font-size:16px" aria-label="Normal text">A</button><button data-q="aa" data-i="1" class="'+(ST.aa?'on':'')+'" style="font-size:23px" aria-label="Larger text">A</button></div></div>';
 if(s.krok==='rano')h=lista('RUNE OF THE DAY')+'<div class="te"><p class="uvt">One rune for this day. Draw it with your own hand, or let the runes choose.</p><button class="bR'+(ST.pom?' sviti_':'')+'" data-b="tah" style="margin:12px 0 4px">LET THE RUNES DECIDE</button><div class="mr">'+R.map(function(r){return '<button data-b="tah">'+k(r.n,42)+r.n+'</button>'}).join('')+'</div></div>';
 else if(s.krok==='veta')h=runaDne(s);
 else if(s.krok==='vstup')h=vstup(s);
 else if(s.krok==='tah')h=tah1(s);
 else{h=puvodni(s);
  if(s.krok==='sfera'){h=h.replace('data-cena="1">','data-hot="1">'+cenaN(1));if(s.zDne)h=h.replace('<i>'+VETY[0]+'</i></button>','<i>'+VETY[0]+'</i><span class="pod">your sentence for today comes from here</span></button>')}
  if(s.krok==='oblast')h=h.replace(/<div class="rd">[\s\S]*?<\/div>/,'<button class="vyb_" data-q="vyber_"><span>'+VYKL[s.tvar][1]+'</span> · <span>'+(ST.pro?'FOR SOMEONE':'MY READING')+'</span> ⌄</button>')+(s.ptej?'<div class="pomoc">'+PRVNI[s.tvar]+'<div class="dv"><button data-q="ukaz">SHOW ME</button><button data-q="vim">I KNOW HOW</button></div></div>':'');
  if(s.krok==='zrcadlo'&&s.ucet)h=h.replace('<p class="zj">The Reflection</p>','<p class="zj">The Reflection</p>'+nota());
  if(s.zDne)h=h.replace('<button class="bt ti" data-j="znovu">DRAW AGAIN</button>','')}
 return h+pas(s)};
var PRVNI=['','First time with the Norns?','First time with the Compass?','First time with the Horseshoe?','First time with Yggdrasil?'];
/* „read before“ jen u cesty, kterou člověk v téhle zkoušce opravdu otevřel */
CTENO=[null,null,null];byl=function(i){return CTENO[i]?'<span class="byl" data-hot="1">'+(S.ucet===2?(ST.lng==='is'?'síðast lesið ':'last read ')+CTENO[i]:ST.lng==='is'?'áður lesið':'read before')+'</span>':''};
/* přechody, které stroj runy dne volá */
function dal(a){var s=a.s;if(s.cteno){s.sf=ST.sfDne;a.prejdi('cteni');return}if(ST.host){s.krok='vstup';a.kresli(false);return}if(nedost(1)){a.kresli('bez');return}a.prejdi('sfera')}
function zaplat(a){var s=a.s;if(!s.zaplaceno){ST.kred=Math.max(0,ST.kred-1);s.zaplaceno=true}if(s.zDne)ST.sfDne=s.sf;if(s.sf!=null)CTENO[s.sf]=den()}
function zpetZ(a){var s=a.s,k=s.krok;s.vic=true;
 if(k==='cteni'||k==='sfera'||k==='vstup'){if(k==='cteni'&&s.zDne)s.cteno=true;if(s.zDne){s.zaplaceno=false;if(k==='vstup'){s.krok='veta';a.kresli(false)}else a.prejdi('veta',1)}else{s.krok=s.vyklad?'oblast':'tah';s.tazeno=0;s.oblast=undefined;s.zaplaceno=false;a.kresli(false)}return}
 if(k==='zrcadlo')s.krok='cteni';else if(k==='lucerna')s.krok='zrcadlo';else if(k==='tah'){s.krok='oblast';s.oblast=undefined;s.tazeno=0}a.kresli(false)}
function znovuZ(a){var s=a.s;cteniZ(a,s.vyklad?s.tvar:0)}
function cteniZ(a,v){ST.vk=v;var n=v>0&&!ST.videl[v];Object.assign(a.s,{misto:null,zDne:false,vyklad:v>0,tvar:v,krok:v>0&&!nedost(A.p[VYKL[v][4]])?'oblast':'tah',oblast:undefined,tazeno:0,sf:null,lampa:null,zaplaceno:false,ptej:n});a.kresli(false)}
function denZ(a){Object.assign(a.s,{misto:null,zDne:true,vyklad:false,tvar:0,sf:ST.sfDne,lampa:null,zaplaceno:false,nova:false,vic:true,krok:ST.tazeno?'veta':'rano',pozdeji:!!ST.tazeno});a.kresli(false)}
var X=telR('t','','',{krok:'uvod',zDne:true,sf:null,ucet:0,dal:2,jenZr:0}),Z=X.z,kresliX=X.kresli;S=X.s;
/* po každém překreslení: pomoc dole, jazyk, zaplacený výklad, runa dne už tažená */
X.kresli=function(d){U.ucet=S.ucet;kresliX(d);po_()};
function po_(){if(!S)return;document.documentElement.lang=ST.lng;Z.parentNode.classList.toggle('spom',!!Z.querySelector('.pomoc'));Z.parentNode.classList.toggle('velke',!!ST.aa);preloz(document.getElementById('t'))}
/* ---- islandština: přeloží se hotové popisky; text čtení, který v IS není, zůstane jako šedé řádky ---- */
function slovo(x){if(SL[x]!=null)return SL[x];var m;
 if(m=x.match(/^(.*?)( ⌄| ›| →)$/))return (SL[x]!=null?SL[x]:SL[m[1]]!=null?SL[m[1]]+m[2]:null);
 if(m=x.match(/^(‹ )(.+)$/))return SL[m[2]]!=null?m[1]+SL[m[2]]:null;
 if(m=x.match(/^(\d) OF (\d)$/))return m[1]+' AF '+m[2];
 if(m=x.match(/^(.+) can be$/))return 'Til dæmis:';return null}
var TEXTY='.tx,.ot,.ve,.l3t,.vt_,.co,.pc,.jr i',hlida;
function preloz(kde){if(ST.lng!=='is')return;var w=document.createTreeWalker(kde,NodeFilter.SHOW_TEXT),u,sb=[];while(u=w.nextNode())sb.push(u);
 sb.forEach(function(t){var x=t.nodeValue.trim(),r=t.parentNode;if(!x||!r||r.closest('[data-hot],.mn,script,style,.chybi')||t._is===x)return;var q=S.vyklad&&x==='DRAW AGAIN'?SL['DRAW AGAIN*']:slovo(x);
  if(q!=null){t.nodeValue=t.nodeValue.replace(x,q);t._is=q;return}if(/^[\d\s·\/,.–%✦×?A-]*$/.test(x))return;var b=r.closest(TEXTY);if(b&&x.length>3)b.classList.add('chybi')});
 [].forEach.call(kde.querySelectorAll('textarea[placeholder]'),function(q){var p=SL[q.placeholder];if(p)q.placeholder=p})}
hlida=new MutationObserver(po_);hlida.observe(document.getElementById('t'),{childList:true,subtree:true});
/* ---- nabídka, výběr výkladu, menu zkoušky ---- */
function zavriP(){[].forEach.call(Z.querySelectorAll('.pnl,.sta'),function(x){x.remove()})}
function panelP(h,druh){var byl=Z.querySelector('.pnl');zavriP();if(byl&&byl.dataset.d===druh)return;Z.insertAdjacentHTML('beforeend','<div class="sta" data-q="zavri_"></div><div class="pnl" data-d="'+druh+'">'+h+'</div>')}
function vyberP(){return '<p class="nadp">CHOOSE YOUR READING</p>'+VYKL.map(function(v,i){var c=A.p[v[4]];return '<button class="vk'+(i===ST.vk?' on':'')+(nedost(c)?' nema':'')+'" data-q="vyklad_" data-i="'+i+'">'+tvar(v)+'<span><b>'+v[1]+'</b><em>'+v[2]+'</em></span><span data-hot="1">'+spaN(c)+'</span></button>'}).join('')+'<div class="pro"><button data-q="pro" data-i="0" class="'+(ST.pro?'':'on')+'">MY READING</button><button data-q="pro" data-i="1" class="'+(ST.pro?'on':'')+'">FOR SOMEONE</button></div>'}
function ry(n,jm,p,on){return '<h2>'+n+'</h2><div class="ry">'+p.map(function(x,i){return '<button data-q="'+jm+'" data-i="'+i+'" class="'+(on===i?'on':'')+'">'+x+'</button>'}).join('')+'</div>'}
var KRE=[0,1,10];
function menuH(){return ry('Who is holding the phone','kdo',['Visitor','Rune Seeker','Rune Walker','Rune Wanderer'],ST.host?0:S.ucet+1)+(ST.host?'':ry('Readings left','kred',KRE,KRE.indexOf(ST.kred)))
 +ry('Rune of the day','dne',['Not drawn yet','Drawn this morning','Drawn, reading opened'],!ST.tazeno?0:S.cteno?2:1)+ry('Language','lng',['English','Íslenska'],ST.lng==='is'?1:0)+ry('Text size','aa',['Normal','Larger'],ST.aa?1:0)+ry('The first Lantern','obl',['The whole image','With areas of life'],ST.obl?1:0)
 +'<button class="zn" data-q="odznova">Start from the first window</button><p>Grey bars are texts that are not written yet. Every draw gives Kenaz, the only rune with its texts; the way with all of them is Keeping the Flame. There is no sound, and nothing is saved or sent.</p>'}
function bok(){document.querySelector('#bok .mn').innerHTML=menuH()}
function tost(x){var o=Z.querySelector('.tost');if(o)o.remove();Z.insertAdjacentHTML('beforeend','<div class="tost" data-hot="1" role="status">'+x+'</div>');o=Z.querySelector('.tost');setTimeout(function(){o.remove()},4200)}
function prihlas(){ST.host=false;S.ucet=0;ST.kred=A.obdrzi;tost('Trial: signed in as a new Rune Seeker.');if(S.misto==='brana'){S.misto='seznam';return 1}if(S.krok==='vstup'){S.krok='sfera';return 1}return 1}
var KAMJ=[['RUNE OF THE DAY','den'],['RUNE READING','cteni_'],['JOURNAL','denik'],['RUNES COLLECTION','kniha']];
document.addEventListener('click',function(e){var b=e.target.closest('[data-q]');
 if(!b){var v=e.target.closest('.tnb');if(v){tost('In the app this opens the accounts.');e.stopPropagation()}
  /* los a runa u jedné runy bez účtu končí u přihlášení */
  var j=e.target.closest('[data-j=los],[data-j=runa]');if(j&&S.krok==='tah'&&!S.vyklad&&ST.host){e.stopPropagation();S.krok='vstup';X.kresli(false)}
  return}
 e.stopPropagation();var q=b.dataset.q,i=+b.dataset.i,kr=true;
 switch(q){
  case 'menu':panelP('<div class="mn">'+menuH()+'</div>','menu');return;
  case 'nabidka':panelP(KAMJ.map(function(x){return '<button class="kam" data-q="'+x[1]+'">'+x[0]+'</button>'}).join(''),'nab');return;
  case 'vyber_':panelP(vyberP(),'vyber');return;
  case 'zavri_':zavriP();return;
  case 'pro':ST.pro=i;zavriP();break;
  case 'vyklad_':zavriP();cteniZ(X,i);ST.videl[i]=1;return;
  case 'den':denZ(X);bok();return;
  case 'cteni_':cteniZ(X,ST.vk);ST.videl[ST.vk]=1;return;
  case 'denik':S.misto=ST.host?'brana':'seznam';break;
  case 'kniha':if(S.krok==='veta'||S.krok==='vstup'){if(b.classList.contains('kam')){S.misto='mrizka'}else{S.misto='kolekce';S.runa='Kenaz';S.zM=0}}else S.misto='mrizka';break;
  case 'runa_':S.misto='kolekce';S.runa=b.dataset.n;S.zM=1;break;
  case 'jak':if(S.misto==='pomoc'){S.misto=S.predP||null}else{S.predP=S.misto;S.np=null;S.misto='pomoc'}break;
  case 'kapitola':S.np={g:i,i:0};break;case 'nez':S.np={g:-1};break;
  case 'strana':if(i<0)S.np=null;else if(i===99){if(S.zPtani){S.zPtani=0;S.misto=null}else S.np=null}else S.np.i=i;break;
  case 'ukaz':S.ptej=false;S.misto='pomoc';S.predP=null;S.np={g:S.tvar+1,i:0};S.zPtani=1;break;case 'vim':S.ptej=false;break;
  case 'rozumim':if(b.dataset.i==='veta')S.vic=true;else S.skryt=b.dataset.i;break;
  case 'nov':ST.pom=!!i;S.krok='rano';X.kresli(false);var w=Z.querySelector('.hw_');w.classList.add('zar');bok();return;
  case 'prihlas':prihlas();var tt=Z.querySelector('.tost');X.kresli(false);if(tt)Z.appendChild(tt);bok();return;
  case 'koupit':case 'kod':ST.kred+=5;X.kresli('bez');tost('In the app this opens '+(q==='kod'?'the field for the code':'the shop on the web')+'. Here you get 5 readings so you can go on.');bok();return;
  case 'kdo':ST.host=i===0;S.ucet=Math.max(0,i-1);if(i>1&&ST.kred<2)ST.kred=10;if(ST.host){S.cteno=false;if(S.misto==='seznam'||S.misto==='zaznam')S.misto='brana';if(!/^(uvod|rano|veta|tah|oblast)$/.test(S.krok)){S.krok='veta';S.zDne=true;S.vyklad=false}}else if(S.misto==='brana')S.misto='seznam';break;
  case 'kred':ST.kred=KRE[i];break;
  case 'dne':ST.tazeno=i>0;S.cteno=i===2&&!ST.host;ST.sfDne=S.cteno?0:null;ST.pom=false;denZ(X);S.pozdeji=i>0;X.kresli('bez');bok();return;
  case 'lng':ST.lng=i?'is':'en';break;case 'aa':ST.aa=!!i;break;case 'obl':ST.obl=!!i;break;
  case 'odznova':Object.assign(ST,{pom:false,tazeno:false,videl:{},vk:0,sfDne:null,pro:0});CTENO=[null,null,null];Object.assign(S,{krok:'uvod',misto:null,zDne:true,vyklad:false,tvar:0,cteno:false,vic:false,pozdeji:false,skryt:null,sf:null,zaplaceno:false,nt:{}});break}
 X.kresli(false);bok();if(q==='kdo'||q==='kred'||q==='lng'||q==='aa'||q==='obl')if(!b.closest('#bok'))panelP('<div class="mn">'+menuH()+'</div>','menu')},true);
/* ‹ BACK z obrazovek, které stroj nezná */
document.addEventListener('click',function(e){if(!e.target.closest('[data-j=zpet]')||!S.misto||S.oz!=null)return;if(S.misto==='pomoc'){e.stopImmediatePropagation();if(S.np)S.np=null;else S.misto=S.predP||null;if(S.zPtani){S.zPtani=0;S.misto=null}X.kresli('bez')}
 else if(S.misto==='kolekce'&&S.zM){e.stopImmediatePropagation();S.misto='mrizka';X.kresli('bez')}else if(S.misto==='zaznam'){e.stopImmediatePropagation();S.misto='seznam';X.kresli('bez')}},true);
X.kresli(false);bok();
window._n={X:X,ST:ST,S:S};
</script></body></html>'''
NAPD = NAP[:NAP.index('var KAM=')] + re.search(r'var KAM=\[.*?\];', NAP).group(0)
html = STRANKA
for a, b in (('__STYL__', STYL), ('__CSS29__', CSS29), ('__VT__', VT), ('__STROJ__', STROJ), ('__TELRS__', TELR), ('__NAP__', NAPD), ('__VYKL__', VYKL),
             ('__APP__', json.dumps({k: APP[k] for k in ('t', 'p', 'obdrzi')}, ensure_ascii=False)), ('__SLOVNIK__', json.dumps(SLOVNIK, ensure_ascii=False).replace('</', '<\\/'))):
    assert html.count(a) == 1, (a, html.count(a))
    html = html.replace(a, b)
SF['n']['g']['slozit']('2027-01-01-v4-na-zkousku.html', html)
CIL = os.path.join(TADY, '..', '2027-01-01-v4-na-zkousku.html')
html = io.open(CIL, encoding='utf-8').read().replace('KUKY', 'YOU')   # jméno z lišty vzoru do zkušebního odkazu nepatří
io.open(CIL, 'w', encoding='utf-8', newline='\n').write(html)
