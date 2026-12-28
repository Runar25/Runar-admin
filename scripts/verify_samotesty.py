# -*- coding: utf-8 -*-
# Samotest, který nikdo nepouští, nic nehlídá. Najde v repu všechny přepínače --test…, které nespouští žádný jiný soubor, a pustí je.
#
# Proč (CODE-tune 2026-12-28, owner „pokračuj v hledání dalších děr a oprav je“): 24 samotestů existovalo jen v hlavičce svého skriptu:
# šifrovaná záloha konverzací, mazání osobních údajů z konverzací, heslo databáze, lhůta mazání záloh, opakování zálohy při výpadku. Rozbitý
# skript by se poznal až v noci, kdy má něco zachránit. Seznam se nepíše ručně: nový samotest se sem dostane sám.
# Jak: přepínač = '--test…' / '--samotest…' v kódu skriptu; „pouští ho někdo“ = jiný soubor má jméno skriptu a za ním do 160 znaků přepínač.
# Projde jen kód 0 a neprázdný výpis. Hranice: samotest spuštěný ze seznamu dál než 160 znaků se pustí i tady (dvakrát, neškodí).
#   python -X utf8 scripts/verify_samotesty.py            · --vypis = jen seznam
import glob, io, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

ROOT = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')).replace('\\', '/')
JA = 'verify_samotesty.py'
PREPINAC = re.compile(r"""['"](--(?:samo)?test(?:-[\w-]+)?)['"]""")
# Ve smoke skript s prohlížečem nejdřív čeká ve frontě (prohlizec_fronta.js, nejvýš 600 s) a to není zaseknutí: 2026-12-28 tak neprošlo
# odeslání kvůli samotestu, který sám trvá 0,1 s.
LIMIT_S = 60 + (660 if 'prohlizec_fronta.js' in os.environ.get('NODE_OPTIONS', '') else 0)


def nepousti_nikdo(root=ROOT):
    """[(soubor, přepínač)] — samotesty, které nespouští žádný jiný soubor."""
    fs = [f.replace('\\', '/') for d in ('scripts/*.', 'scripts/utils/*.', 'hooks/*.', 'hooks/claude/*.') for e in ('py', 'js', 'mjs')
          for f in glob.glob(root + '/' + d + e) if os.path.basename(f) != JA]
    if os.path.isfile(root + '/smoke.py'): fs.append(root + '/smoke.py')
    T = {f: io.open(f, encoding='utf-8', errors='replace').read() for f in fs}
    ven = []
    for f in fs:
        if f.endswith('/smoke.py'): continue
        jm = os.path.basename(f)
        # jen přepínač, na který se skript ptá na vlastním vstupu; ne ten, kterým spouští jiný skript
        sw = {m.group(1) for r in T[f].split('\n') if re.search(r'argv|includes\(|cmd ===|a\[0\] ===', r) for m in PREPINAC.finditer(r)}
        for s in sorted(sw):
            vz = re.compile(re.escape(jm) + r'[^\n]{0,160}?' + re.escape(s) + r"['\"\s\]]")
            if not any(vz.search(t) for g, t in T.items() if g != f): ven.append((f, s))
    return ven


def pust(x):
    f, s = x; t0 = time.time()
    try:
        r = subprocess.run((['node'] if not f.endswith('.py') else [sys.executable, '-X', 'utf8']) + [f, s], cwd=ROOT, capture_output=True, text=True,
                           encoding='utf-8', errors='replace', timeout=LIMIT_S)
        out = [l for l in (r.stdout + r.stderr).split('\n') if l.strip()]
        return f, s, r.returncode == 0 and bool(out), (out or ['nic nevypsal'])[-1].strip(), time.time() - t0
    except subprocess.TimeoutExpired:
        return f, s, False, 'nedoběhl do %d s' % LIMIT_S, time.time() - t0


if __name__ == '__main__':
    vse = nepousti_nikdo()
    if '--vypis' in sys.argv:
        for f, s in vse: print(f[len(ROOT) + 1:], s)
        sys.exit(0)
    with ThreadPoolExecutor(5) as ex: vysl = list(ex.map(pust, vse))
    zle = [v for v in vysl if not v[2]]
    for f, s, _, co, _t in zle: print('FAIL  %s %s — %s' % (f[len(ROOT) + 1:], s, co[:300]))
    # Pojistka proti prázdnému průchodu: záloha konverzací samotest má a nikdo jiný ho nepouští.
    if not any(f.endswith('zaloha_konverzaci.js') for f, _ in vse):
        print('FAIL  hledání samotestů nenašlo zaloha_konverzaci.js — vzor nesedí, nebo ho už pouští něco jiného (pak změň pojistku)'); sys.exit(1)
    if zle: print('FAIL  samotesty, které jinak nikdo nepouští: %d z %d padá' % (len(zle), len(vysl))); sys.exit(1)
    print('OK    samotesty, které jinak nikdo nepouští: %d prošlo (nejdelší %.0f s)' % (len(vysl), max(v[4] for v in vysl)))
