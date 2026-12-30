# -*- coding: utf-8 -*-
# Lane: kdo vlastní který soubor a co která session právě dělá (CODE-read 2026-12-20, kontrola systému oddíl 8, kroky 2 a 3;
# owner „23.-24. udělej to tak aby to fungovalo! najdi řešení sám“). Rozhodnutí: RUNAR_DECISIONS.md 2026-12-20 (5).
#
# Proč: za týden 2026-12-13…20 upravovaly tytéž soubory dvě až tři session (kostra V4, hesla run, laby) a owner slyšel totéž
# od dvou session („točíme se v kruhu“). Vlastník souboru je teď v jedné mapě (lane_mapa.json) a commit cizí lane zastaví pre-commit.
# Stav session žije v docs/stav/<lane>.md — krátký, přepisuje se, má strop; otázky ownerovi mají trvalé číslo s předponou lane
# (R-1, V-3 …), takže owner ví, ke které otázce odpovídá, i když se zpráva ztratí.
#
#   python -X utf8 scripts/utils/lane.py vlastnik <cesta>…   kdo cestu vlastní
#   python -X utf8 scripts/utils/lane.py --prehled           co dělá každá lane a na co čeká od ownera (pro ownera i session)
#   python -X utf8 scripts/utils/lane.py --kontrola          mapa i soubory stavu v pořádku? (smoke); žluté = varování, nepadá
#   python -X utf8 scripts/utils/lane.py --novy CODE-x       založí docs/stav/CODE-x.md ze vzoru
#   python -X utf8 scripts/utils/lane.py --test              samotest
import datetime, io, json, os, re, subprocess, sys

REPO = os.environ.get('RUNAR_ROOT') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAPA = os.path.join(REPO, 'scripts', 'utils', 'lane_mapa.json')
STAV = os.path.join(REPO, 'docs', 'stav')
STROP_B = 4000          # bajtů na soubor stavu: přečte se na jeden pohled; víc patří do labu nebo karty
NADPISY = ['## Cíl', '## Další krok', '## Pozor na', '## Otázky ownerovi']
STARY_DNU = 2           # lane commitovala o víc dní později, než je datum stavu → žluté varování


def nacti(cesta=MAPA):
    return json.load(io.open(cesta, encoding='utf-8'))


def vlastnik(cesta, mapa=None):
    mapa = mapa or nacti()
    cesta = cesta.replace('\\', '/').lstrip('./')
    nej = None
    for r in mapa['vlastnici']:
        c = r['cesta']
        if cesta == c or (c.endswith('/') and cesta.startswith(c)):
            if nej is None or len(c) > len(nej['cesta']):
                nej = r
    return nej['lane'] if nej else None


def cizi(ja, soubory, mapa=None):
    """[(soubor, vlastník)] pro soubory, které commit lane `ja` nese a vlastní jiná lane. Neznámý autor (owner, Cowork) se nehlídá."""
    mapa = mapa or nacti()
    if ja not in mapa['lanes']:
        return []
    out = []
    for f in soubory:
        v = vlastnik(f, mapa)
        if v and v != ja:
            out.append((f, v))
    return out


def cizi_zapisy(lane, dni=3, mapa=None):
    """Commity jiných lane do cest, které vlastní `lane` (posledních `dni` dní) → [(hash, autor, předmět, [soubory])].
    Proč (owner 2026-12-20 „líbí se mi přes důvod, jinak bude neustále něco říkat druhé session a ta bude nedostupná nebo zahlcená“):
    výjimka s důvodem nevyžaduje zprávu — vlastník ji uvidí sám v kartě session, když se k práci vrátí."""
    mapa = mapa or nacti()
    cesty = [r['cesta'].rstrip('/') for r in mapa['vlastnici'] if r['lane'] == lane]
    if not cesty:
        return []
    try:
        out = subprocess.run(['git', 'log', '--since=%d.days' % dni, '--no-merges', '--name-only', '--format=@%h\t%an\t%s', '--'] + cesty,
                             cwd=REPO, capture_output=True, text=True, encoding='utf-8').stdout
    except Exception:
        return []
    res, cur = [], None
    for l in out.splitlines():
        if l.startswith('@'):
            h, a, s = (l[1:].split('\t') + ['', ''])[:3]
            cur = (h, a, s, []) if a != lane else None
            if cur:
                res.append(cur)
        elif l.strip() and cur and vlastnik(l.strip(), mapa) == lane:
            cur[3].append(l.strip())
    return [r for r in res if r[3]]


# ── soubor stavu ──
VZOR = '''# {lane} — stav
**Aktualizováno:** {dnes} · **Téma:** <jedna věta: co tahle session vede>
**Poslední číslo otázky:** {p}-0

## Cíl
- <k čemu teď pracuji a jak poznám, že je hotovo>

## Další krok
- <jedna věc, kterou udělám jako první>

## Pozor na
- <past, kterou z kódu nepoznáš; nic, pokud není>

## Otázky ownerovi
<!-- čeká: - **{p}-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->

## Zodpovězeno
'''


def precti_stav(lane):
    p = os.path.join(STAV, lane + '.md')
    if not os.path.exists(p):
        return None
    return io.open(p, encoding='utf-8').read()


def oddil(text, nadpis):
    m = re.search(r'^' + re.escape(nadpis) + r'.*?$(.*?)(?=^## |\Z)', text, re.M | re.S)
    return m.group(1).strip() if m else ''


def kontrola_stavu(lane, text, mapa, dnes=None, posledni_commit=None):
    """→ (chyby, varovani). Chyby shodí smoke, varování jen ukáže."""
    chyby, var = [], []
    if len(text.encode('utf-8')) > STROP_B:
        chyby.append('%s: %d B > strop %d B — zkrať (podrobnosti patří do labu nebo karty)' % (lane, len(text.encode('utf-8')), STROP_B))
    for n in NADPISY:
        if not re.search(r'^' + re.escape(n), text, re.M):
            chyby.append('%s: chybí oddíl „%s“' % (lane, n))
    m = re.search(r'\*\*Aktualizováno:\*\*\s*(\d{4}-\d{2}-\d{2})', text)
    if not m:
        chyby.append('%s: chybí řádek **Aktualizováno:** RRRR-MM-DD' % lane)
    pref = mapa['predpona_otazek'].get(lane, '?')
    ids = re.findall(r'\*\*([A-Z])-(\d+)\*\*', text)
    for p, _ in ids:
        if p != pref:
            chyby.append('%s: otázka s předponou %s- (tahle lane má %s-)' % (lane, p, pref))
    cisla = [int(c) for p, c in ids if p == pref]
    dup = sorted({c for c in cisla if cisla.count(c) > 1})
    if dup:
        chyby.append('%s: číslo otázky dvakrát: %s' % (lane, ', '.join('%s-%d' % (pref, c) for c in dup)))
    mp = re.search(r'\*\*Poslední číslo otázky:\*\*\s*([A-Z])-(\d+)', text)
    if not mp:
        chyby.append('%s: chybí řádek **Poslední číslo otázky:** %s-N (čísla se nikdy nepoužijí znovu)' % (lane, pref))
    elif cisla and max(cisla) > int(mp.group(2)):
        chyby.append('%s: otázka %s-%d je vyšší než „Poslední číslo otázky“ %s-%s — zvyš ho' % (lane, pref, max(cisla), pref, mp.group(2)))
    if m and posledni_commit:
        d = (datetime.date.fromisoformat(posledni_commit) - datetime.date.fromisoformat(m.group(1))).days
        if d > STARY_DNU:
            var.append('%s: stav z %s, lane commitovala %s — přepiš Další krok a Otázky' % (lane, m.group(1), posledni_commit))
    return chyby, var


def posledni_commit(lane):
    try:
        return subprocess.run(['git', 'log', '-1', '--no-merges', '--author=' + lane, '--date=short', '--format=%ad'],
                              cwd=REPO, capture_output=True, text=True).stdout.strip() or None
    except Exception:
        return None


def kontrola():
    mapa = nacti()
    chyby, var = [], []
    for r in mapa['vlastnici']:
        if r['lane'] not in mapa['lanes']:
            chyby.append('mapa: %s má neznámou lane %s' % (r['cesta'], r['lane']))
        if not os.path.exists(os.path.join(REPO, r['cesta'].rstrip('/'))):
            chyby.append('mapa: cesta %s neexistuje (přejmenovaná? oprav řádek)' % r['cesta'])
    cesty = [r['cesta'] for r in mapa['vlastnici']]
    for c in sorted({c for c in cesty if cesty.count(c) > 1}):
        chyby.append('mapa: cesta %s je tam dvakrát' % c)
    if os.path.isdir(STAV):
        for f in sorted(os.listdir(STAV)):
            if not f.endswith('.md'):
                continue
            lane = f[:-3]
            if lane not in mapa['lanes']:
                # Strojem skládaný přehled (první řádek „GENEROVANÉ“) není stav session; smí v docs/stav/ ležet
                # (CODE-tune backlog-prehled.md, 2026-12-20). Ručně psaný soubor bez jména lane dál stojí.
                with open(os.path.join(STAV, f), encoding='utf-8') as fh:
                    if 'GENEROVANÉ' in fh.readline():
                        continue
                chyby.append('docs/stav/%s: není jméno lane (%s)' % (f, ', '.join(mapa['lanes'])))
                continue
            c, v = kontrola_stavu(lane, precti_stav(lane), mapa, posledni_commit=posledni_commit(lane))
            chyby += c; var += v
    for lane in mapa['lanes']:
        pc = posledni_commit(lane)
        if pc and precti_stav(lane) is None and (datetime.date.today() - datetime.date.fromisoformat(pc)).days <= 7:
            var.append('%s commitovala %s, ale nemá docs/stav/%s.md — založ: lane.py --novy %s' % (lane, pc, lane, lane))
    return chyby, var


def prehled():
    mapa = nacti()
    out = []
    for lane in mapa['lanes']:
        t = precti_stav(lane)
        if t is None:
            out.append('■ %s — bez souboru stavu' % lane)
            continue
        hl = re.search(r'\*\*Aktualizováno:\*\*\s*(\S+).*?\*\*Téma:\*\*\s*(.+)', t)
        out.append('■ %s (%s) — %s' % (lane, hl.group(1) if hl else '?', hl.group(2).strip() if hl else '?'))
        for n in ('## Další krok', '## Otázky ownerovi'):
            o = re.sub(r'<!--.*?-->', '', oddil(t, n), flags=re.S).strip()
            out.append('  ' + n[3:] + ':' + ('\n    ' + o.replace('\n', '\n    ') if o else ' —'))
    return '\n'.join(out)


def samotest():
    mapa = nacti()
    ok = 0
    def ano(podm, co):
        nonlocal ok
        if not podm:
            print('FAIL ' + co); sys.exit(1)
        ok += 1
    ano(cizi('CODE-read', ['docs/runy/isa.md'], mapa) == [('docs/runy/isa.md', 'CODE-v4')], 'heslo runy od CODE-read je cizí')
    ano(cizi('CODE-v4', ['docs/runy/isa.md'], mapa) == [], 'heslo runy od CODE-v4 projde')
    ano(cizi('CODE-v4', ['a/b.md'], {'lanes': mapa['lanes'], 'vlastnici': [{'cesta': 'a/', 'lane': 'CODE-v4'}, {'cesta': 'a/b.md', 'lane': 'CODE-tune'}]}) == [('a/b.md', 'CODE-tune')], 'nejdelší cesta vyhrává')
    ano(cizi('CODE-read', ['docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md'], mapa) != [], 'karta V4 od CODE-read je cizí')
    ano(cizi('CODE-read', ['smoke.py', 'RUNAR_DECISIONS.md', 'v2/runar-character.js'], mapa) == [], 'společné soubory projdou')
    ano(cizi('Kuky', ['docs/runy/isa.md'], mapa) == [], 'neznámý autor se nehlídá')
    ano(vlastnik('docs/runyX.md', mapa) is None, 'předpona složky nechytí podobné jméno souboru')
    dobry = VZOR.format(lane='CODE-read', dnes='2026-12-20', p='R').replace('<!--', '- **R-1** (2026-12-20) Ano?\n<!--').replace('R-0', 'R-1')
    ano(kontrola_stavu('CODE-read', dobry, mapa) == ([], []), 'vzor s jednou otázkou projde')
    ano(kontrola_stavu('CODE-read', dobry.replace('R-1**', 'V-1**'), mapa)[0], 'cizí předpona otázky spadne')
    ano(kontrola_stavu('CODE-read', dobry + '- **R-1** (x) znovu?\n', mapa)[0], 'dvakrát stejné číslo spadne')
    ano(kontrola_stavu('CODE-read', dobry.replace('## Pozor na', '## Jiné'), mapa)[0], 'chybějící oddíl spadne')
    ano(kontrola_stavu('CODE-read', dobry + 'x' * STROP_B, mapa)[0], 'přes strop spadne')
    ano(kontrola_stavu('CODE-read', dobry.replace('**R-1** (2026', '**R-7** (2026'), mapa)[0], 'otázka nad posledním číslem spadne')
    ano(kontrola_stavu('CODE-read', dobry, mapa, posledni_commit='2026-12-25')[1], 'starý stav = žluté varování')
    print('samotest lane.py: %d/%d OK' % (ok, ok))


def main(a):
    if a[:1] == ['--test']:
        samotest(); return 0
    if a[:1] == ['--prehled']:
        print(prehled()); return 0
    if a[:1] == ['--novy'] and len(a) > 1:
        mapa = nacti()
        if a[1] not in mapa['lanes']:
            print('neznámá lane ' + a[1]); return 1
        p = os.path.join(STAV, a[1] + '.md')
        if os.path.exists(p):
            print('už existuje: ' + p); return 1
        os.makedirs(STAV, exist_ok=True)
        io.open(p, 'w', encoding='utf-8', newline='\n').write(
            VZOR.format(lane=a[1], dnes=datetime.date.today().isoformat(), p=mapa['predpona_otazek'][a[1]]))
        print('založeno: ' + p); return 0
    if a[:1] == ['--kontrola']:
        chyby, var = kontrola()
        for v in var:
            print('  ⚠ ' + v)
        for c in chyby:
            print('FAIL  ' + re.sub(r'^(CODE-\w+): ', r'docs/stav/\1.md: ', c))   # cesta na začátku: podle ní commit pozná, čí vada to je
        print('lane: %s (mapa %d cest, chyb %d, varování %d)' % ('FAIL' if chyby else 'OK', len(nacti()['vlastnici']), len(chyby), len(var)))
        return 1 if chyby else 0
    if a[:1] == ['vlastnik']:
        for c in a[1:]:
            print(c + ' → ' + (vlastnik(c) or 'společné'))
        return 0
    print(__doc__ or open(__file__, encoding='utf-8').read().split('import ')[0]); return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
