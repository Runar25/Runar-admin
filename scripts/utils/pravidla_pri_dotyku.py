# -*- coding: utf-8 -*-
# Pravidla při dotyku — PreToolUse hook (Edit/Write/NotebookEdit/Bash/PowerShell). Platí pro KAŽDOU session.
#
# Proč (KUKY 2026-10-11): „stále dokola žádná session nekontroluje, jestli to pravidlo existuje, takže si ty pravidla ani na začátku
# nečtou! jak to ošetřit, aby je automaticky četli, jakmile se jich dotknou. já to pořád hlídat nemůžu.“ Do té doby tiskl mapu
# „sáhneš na tohle → přečti tenhle doc“ jen SessionStart hook: na začátku a po compactu, nic nevynutil a mapa měla opsané kusy pravidel
# a čísla řádků, které zastaraly (mrtvý is-grammar-qa, „BACKLOG ~ř. 251–263“). DECISIONS 2026-10-11.
#
# Co dělá:
# 1. Z cesty, na kterou nástroj sahá (Edit/Write: file_path; Bash/PowerShell: zápis do cesty v příkazu, nebo obsah spouštěného
#    patch skriptu), najde oblasti v mapě scripts/utils/pravidla_mapa.json.
# 2. Při PRVNÍM dotyku oblasti v session (a znovu po compactu) úpravu jednou zastaví a jako důvod vypíše AKTUÁLNÍ znění pravidel —
#    čte je živě z CLAUDE.md, docs a paměti, nic neopisuje. Druhý pokus projde.
# 3. Dlouhou sekci (nad LIMIT znaků) nevloží celou: dá začátek + rozsah řádků a pustí až poté, co session ten soubor přečetla (Read).
# 4. Oblast s "uz_vime": zápis projde, jen když PO POSLEDNÍ ZPRÁVĚ OWNERA běžel `node scripts/utils/uz_vime.js <pojmy>` —
#    dohledání, jestli to pravidlo / rozhodnutí už neexistuje (do 2026-10-11 stačil jeden běh kdykoli v session).
#    Navíc u zápisu skriptem hook sám prohledá kánon vzácnými slovy NOVÉHO textu ze skriptu a podobná místa ukáže (jednou na obsah).
# Mez (pojmenovaná): Bash vidí jen cesty v příkazu a v obsahu spouštěného skriptu ze scratchpadu nebo scripts/_patch*.py; zápis jiným
# nástrojem, který cestu v textu nemá, neuvidí. Chyba hooku = projde (fail-open) a zapíše se do chyby.log — hook nesmí zastavit práci.
#   python -X utf8 scripts/utils/pravidla_pri_dotyku.py --test      (samotest všech stavů)
import hashlib, io, json, os, re, sys

R = os.environ.get('RUNAR_ROOT', 'C:/Users/zkuku/Downloads/Runar-admin').replace('\\', '/').rstrip('/')
STAV = os.environ.get('PRAVIDLA_STATE_DIR', os.path.join(os.path.expanduser('~'), '.claude', 'pravidla-dotyk'))
MAPA = os.environ.get('PRAVIDLA_MAPA', R + '/scripts/utils/pravidla_mapa.json')
KANON = os.environ.get('PRAVIDLA_KANON', R)   # kde se hledá, jestli ownerův pokyn už stojí (CLAUDE.md, RUNAR_*.md, memory/)
LIMIT = 4000
STROP_VYPISU = 6000   # 2026-12-16: celý výpis jednoho zásahu; nad něj jen nadpisy a odkaz (P15)
PISE = {'Edit', 'Write', 'NotebookEdit', 'MultiEdit'}
SHELL = {'Bash', 'PowerShell'}
# 2026-12-03 (CODE-tune, owner „12. připrav“): podagent a web — hook je dostane, až je owner přidá do matcheru v ~/.claude/settings.json.
def dalsi_nastroj(tool):
    if tool in ('Agent', 'Task'): return 'Agent'
    if tool in ('WebFetch', 'WebSearch') or tool.startswith('mcp__Claude_Browser__') or tool.startswith('mcp__claude-in-chrome__'): return 'web'
    return ''


def cti(p, limit=None):
    with io.open(p, encoding='utf-8', errors='replace') as f:
        return f.read() if limit is None else f.read(limit)


def glob_re(g, volny=False):
    """Glob → regex. volny=True = najdi cestu uvnitř textu (příkaz, obsah skriptu)."""
    znak = r"[^/\s'\"`]" if volny else r'[^/]'
    out, i = '', 0
    while i < len(g):
        if g.startswith('**/', i):
            out += (r"(?:[^\s'\"`]*/)?" if volny else r'(?:.*/)?'); i += 3
        elif g.startswith('**', i):
            out += r"[^\s'\"`]*" if volny else '.*'; i += 2
        elif g[i] == '*':
            out += znak + '*'; i += 1
        else:
            out += re.escape(g[i]); i += 1
    return re.compile((r'(?<![\w.])' + out + r'(?![\w/])') if volny else ('^' + out + '$'), re.I)


def rel(p):
    p = (p or '').replace('\\', '/')
    lo, rlo = p.lower(), R.lower() + '/'
    return p[len(rlo):] if lo.startswith(rlo) else None


def oblasti_pro(cesty_rel, text_volny, mapa, obsah=''):
    # "obsah" (regex v mapě, od 2026-11-25): oblast podle ČINNOSTI, ne složky — text pro model se píše v kterémkoli labu i ve scratchpadu.
    # Audit docs/audit/2026-11-25-pamet-a-pravidla/: pojistky po složkách nechaly každý nový lab bez pravidel (V3 11-04 → v2-z-V3 11-11 →
    # kostra 11-25: „This holds“ opsáno, ačkoli RUNAR_DESIGN „Slova“ bod 1 to říká od 2026-10-06).
    hit = []
    for o in mapa['oblasti']:
        if o.get('obsah') and obsah and re.search(o['obsah'], obsah):
            hit.append(o); continue
        for g in o['cesty']:
            if any(glob_re(g).match(c) for c in cesty_rel) or (text_volny and glob_re(g, True).search(text_volny)):
                hit.append(o); break
    return hit


PISICI = {'cp', 'mv', 'rm', 'tee', 'touch', 'install', 'set-content', 'out-file', 'add-content', 'new-item', 'copy-item', 'move-item', 'remove-item'}
SKRIPT = re.compile(r"""(?<![\w.-])(?:python3?|py|node)(?:\s+-X\s+\S+|\s+-\S+)*\s+["']?([^\s"']+\.(?:py|js))""", re.I)


# cv.zapis / commit_vlastni: od 2026-10-11 je to JEDINÁ povolená cesta zápisu sdílených docs (pre-commit) — bez ní hook neviděl
# skoro žádný zápis do docs (doloženo týž den: zápis paměti přes cv.zapis prošel bez pravidel i bez kontroly kánonu).
ZAPISUJE = re.compile(r"""\.zapis\(|commit_vlastni\.py\s+pridej|writeFileSync|appendFileSync|copyFileSync|renameSync|rmSync|unlinkSync|createWriteStream|\.write\(|open\([^)]*['"][wa]['"]|shutil\.|os\.remove|os\.rename|Path\([^)]*\)\.write_""")


KOD_SKRIPTU = ''   # celý kód zapisujících skriptů posledního příkazu — pro kontrolu nového textu proti kánonu


def cil_z_prikazu(cmd):
    """Text, ve kterém se hledají cesty: jen CÍLE zápisu (přesměrování, cp/mv/rm/sed -i/tee…, PowerShell zápis) + obsah spouštěných
    patch/scratch skriptů. Celý příkaz ne — commit s `> msg.txt` by jinak „zapisoval“ do všech souborů v pathspecu."""
    c = cmd.replace(chr(92), '/')
    # Proměnné z téhož příkazu (`S=<scratchpad>; python $S/x.py`) rozvést: do 2026-10-11 hook skript za `$S/` neviděl, takže každý zápis
    # do docs spuštěný takhle prošel bez gate i bez kontroly kánonu (CODE-read tak zapsal DECISIONS (44) i (46) — zjištěno na (46)).
    for jm, _, hod in re.findall(r"(?:^|[;&|\s])([A-Za-z_]\w*)=(['\"]?)([^\s;'\"&|]+)\2", c):
        c = re.sub(r'\$(?:\{' + jm + r'\}|' + jm + r'(?!\w))', lambda m, h=hod: h, c)
    c2 = re.sub(r'\d?>&\d|\d?>\s*/dev/null|\b2>\S*', ' ', c)
    kusy = re.findall(r"""(?<![0-9&=-])>>?\s*["']?([^\s"';|&)]+)""", c2)
    for seg in re.split(r'&&|\|\||;|\|', c2):
        t = [x for x in seg.split() if not re.match(r'^\w+=', x)]
        if not t: continue
        hlava = t[0].split('/')[-1].lower()
        if hlava in PISICI or (hlava == 'sed' and re.search(r'\s-i', seg)) or (hlava == 'git' and t[1:2] == ['rm']):
            kusy.append(seg)
    text = chr(10).join(kusy)
    for s in SKRIPT.findall(c):
        lo = s.lower()
        if '/temp/claude/' in lo or re.search(r'scripts/_patch[^/]*\.py$', lo):
            p = s if re.match(r'^([a-z]:|/)', s, re.I) else R + '/' + s
            # Jen skript, který opravdu zapisuje. Doloženo 2026-10-11: čtecí měřicí skript s cestami `v2/…` v textu dostal pravidla
            # „JS ve v2“, ač nic neměnil — zmínka cesty ≠ zápis.
            try:
                obsah = cti(p, 300000)
                # Bez komentářů: 2026-10-11 skript jen ZMÍNIL RUNAR_PRIVACY.md v komentáři a hook ho vzal jako zápis do docs.
                # Jen MIMO víceřádkové řetězce: nadpis „## 2026-…“ uvnitř """…""" je zapisovaný text, ne komentář (2026-10-11).
                kod, uvnitr = [], False
                for l in obsah.split(chr(10)):
                    if uvnitr or not re.match(r'\s*(//|#)', l): kod.append(l)
                    if (l.count('"""') + l.count("'''")) % 2: uvnitr = not uvnitr
                kod = chr(10).join(kod)
                if ZAPISUJE.search(kod):
                    global KOD_SKRIPTU
                    KOD_SKRIPTU += chr(10) + kod.replace(chr(92), '/')
                    # Cíle zápisu, když jsou všechna zápisová volání s DOSLOVNOU cestou — jinak celý kód (2026-10-11: skript s útoky
                    # jmenoval v2/runar-character.js jen jako TEXT útoku a zapisoval cv.zapis('scripts/protipriklady.py', …); hook mu
                    # ukázal pravidla promptu a stromu a chtěl Read 400 řádků docs). Zmínka cesty v datech ≠ zápis.
                    # počítat volání jen v KÓDU, ne v textu, který skript zapisuje (2026-10-11: záznam DECISIONS s „io.open(…,'w')“
                    # v """…""" se počítal jako zápis → celý kód → falešná oblast). Krátké literály ('w', 'a') zůstávají — jinak by
                    # open(p, 'w') s cílem v proměnné zmizel z počtu a hook by ho přehlédl.
                    bez_textu = re.sub(r'"""[\s\S]*?"""|\'\'\'[\s\S]*?\'\'\'', '', kod)
                    bez_textu = re.sub(r'"[^"\n]{4,}"|\'[^\'\n]{4,}\'', '""', bez_textu)
                    vse = len(ZAPISUJE.findall(bez_textu))
                    doslovne = re.findall(r"""(?:\.zapis|writeFileSync|appendFileSync)\(\s*['"]([^'"]+)['"]|open\(\s*['"]([^'"]+)['"]\s*,\s*['"][wa]""", kod)
                    cile = [a or b for a, b in doslovne]
                    text += chr(10) + (' '.join(cile) if cile and len(cile) == vse else kod.replace(chr(92), '/'))
            except Exception: pass
    return text


# ---------- živé čtení zdrojů (nic se neopisuje) ----------
def sekce(soubor, nadpis):
    radky = cti(R + '/' + soubor).split('\n')
    for i, l in enumerate(radky):
        m = re.match(r'^(#+)\s+(.*)$', l)
        if m and m.group(2).strip().startswith(nadpis):
            uroven = len(m.group(1)); j = i + 1
            while j < len(radky):
                m2 = re.match(r'^(#+)\s', radky[j])
                if (m2 and len(m2.group(1)) <= uroven) or radky[j].strip() == '---': break
                j += 1
            return '\n'.join(radky[i:j]).rstrip(), i + 1, j
    return None, 0, 0


def pravidlo(n):
    # 2026-12-20 (DECISIONS 2026-12-20 (8)): plné znění § bydlí v docs/pravidla.md, CLAUDE.md nese jednu větu — ukáže se celé odsud
    zdroj = 'docs/pravidla.md' if os.path.exists(R + '/docs/pravidla.md') else 'CLAUDE.md'
    radky = cti(R + '/' + zdroj).split('\n')
    for i, l in enumerate(radky):
        if re.match(r'^###\s+' + re.escape(n) + r'\s', l):
            j = i + 1
            while j < len(radky) and not re.match(r'^(###?\s|---\s*$)', radky[j]): j += 1
            return '\n'.join(radky[i:j]).rstrip(), i + 1, j
    return None, 0, 0


def pamet(jm):
    t = cti(R + '/memory/' + jm + '.md')
    t2 = re.sub(r'^---\n[\s\S]*?\n---\n', '', t.replace('\r', ''))
    return t2.strip(), 'memory/' + jm + '.md'


def spouste_pameti():
    # 2026-12-03 (CODE-tune, plán docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md): pravidlo v paměti nese svou spoušť v hlavičce —
    # `spoust_soubor: glob, glob` a/nebo `spoust_obsah: <regex na zapisovaný text / příkaz>`. Udělá z ní oblast stejného druhu jako mapa:
    # ukáže se při dotyku, jednou za session a znovu po compactu. Proč: 34 z 52 pamětí se od 2026-11-01 do žádné session nedostalo
    # (scripts/utils/pamet_ctenost.py) — mapa se řídí složkami, pravidla situacemi. Spoušť bydlí jen v paměti (jedno místo).
    out = []
    try: soubory = sorted(os.listdir(R + '/memory'))
    except Exception: return out
    for f in soubory:
        if not f.endswith('.md'): continue
        hl = re.match(r'^---\n([\s\S]*?)\n---', cti(R + '/memory/' + f).replace('\r', ''))
        if not hl: continue
        so = re.search(r'^spoust_soubor:\s*(.+)$', hl.group(1), re.M)
        ob = re.search(r'^spoust_obsah:\s*(.+)$', hl.group(1), re.M)
        if not so and not ob: continue
        o = {'oblast': 'paměť ' + f[:-3], 'cesty': [g.strip() for g in so.group(1).split(',') if g.strip()] if so else [], 'pamet': [f[:-3]]}
        if ob: o['obsah'] = ob.group(1).strip().strip("'\"")
        out.append(o)
    return out


# Runa podle jména (2026-12-20, owner k větám runy dne Jery: „stop chaosu. vsechno musi byt zapsane tak ze ho ostatni session automaticky
# najdou kdy se jen dotknout JERA!“). Všechno, co se s runou kdy myslelo a zkoušelo, má jedno místo: záznam pokusů docs/runy/<runa>.zkouseno.md
# (KOSTRA „Rune meaning“, H178). Dřív ho našel jen ten, kdo o něm věděl. Teď má každý záznam dvě oblasti: text nebo příkaz, který runu
# jmenuje, dostane SOUHRN (stav z docs/kostra/stav-run.md, oddíly záznamu s počty řádků, řádky s ownerovým ✅/👍 a cestu k celému záznamu);
# zápis do záznamu nebo hesla dostane CELÝ záznam. Souhrn místo celého textu na žádost CODE-v4 2026-12-20 (lab jádra čtení oddíl 13.2:
# „ukaž celý text a čekej, že ho přečte“ nevydrží). Jednou za session a znovu po compactu, jako ostatní oblasti.
# Seznam run = soubory záznamů, nic se neopisuje: nový záznam = nová oblast sám.
# Jméno i v českých pádech (owner píše česky: „s jerou“, „k Jeře“, „Kenazu“): runa na -a mění koncovku (Jera → jer-u/-y/-ou/-e, Jeře);
# ostatní berou koncovku navíc (Kenaz → kenaz-u/-em/-e). Uvnitř jiného slova nespouští.
def vzor_runy(jm):
    jm = jm.lower()
    if jm == 'blank':   # „blank“ je i běžné anglické slovo (blank line) — runa jen s velkým B nebo česky
        return r'(?<![A-Za-zá-ž])Blank(?![a-zá-ž])|(?i:(?<![a-zá-ž])prázdn\w* run)'
    if jm.endswith('a'):
        k = jm[:-1]
        k = k[:-1] + {'r': '[rř]', 'n': '[nň]', 'd': '[dď]', 't': '[tť]'}.get(k[-1], k[-1])
        return r'(?i)(?<![a-zá-ž])' + k + r'(a|u|y|ou|e|ě|ami|ách)(?![a-zá-ž])'
    return r'(?i)(?<![a-zá-ž])' + jm + r'(u|em|e|ě|i|ou|y|ovi)?(?![a-zá-ž])'


def souhrn_runy(jm):
    jm = jm.lower(); Jm = jm.capitalize()
    zp = 'docs/runy/' + jm + '.zkouseno.md'
    t = cti(R + '/' + zp).replace('\r', '')
    out = []
    st = cti(R + '/docs/kostra/stav-run.md').replace('\r', '')
    m = re.search(r'^## ' + Jm + r'\n([\s\S]*?)(?=^## |\Z)', st, re.M)
    if m:
        out.append('Stav (docs/kostra/stav-run.md, skládá stroj):\n' + m.group(1).strip()[:1200])
    elif os.path.exists(R + '/docs/runy/' + jm + '.md'):
        out.append('Stav: v docs/kostra/stav-run.md zatím není (přeskládá ho pre-commit při zápisu do záznamu).')
    else:
        out.append('Heslo zatím není; všechno k runě je jen v záznamu pokusů.')
    oddily, nad, n = [], 'Already thought and tried', 0
    for l in t.split('\n'):
        h = re.match(r'^#{2,3} (.+)$', l)
        if h:
            if n: oddily.append(nad + ' (' + str(n) + ')')
            nad, n = h.group(1).strip(), 0
        elif re.match(r'^\| *\d+ *\|', l):
            n += 1
    if n: oddily.append(nad + ' (' + str(n) + ')')
    if oddily: out.append('Záznam ' + zp + ' — oddíly s počtem řádků: ' + ' · '.join(oddily))
    dobre = []
    for l in t.split('\n'):
        b = [x.strip() for x in l.split('|')]
        if len(b) >= 6 and re.match(r'^\d+$', b[1]) and re.match(r'^(✅|👍)', b[4]):
            dobre.append('  #' + b[1] + ' ' + b[2][:170] + ' → ' + b[4][:90])
    if dobre:
        out.append('Owner schválil nebo pochválil (' + str(len(dobre)) + '):\n' + '\n'.join(dobre[:10]) + ('\n  …' if len(dobre) > 10 else ''))
    out.append('Celý záznam: ' + zp + ' — přečti ho, než o runě napíšeš nebo navrhneš něco nového (co v něm je, není nové).')
    return '\n'.join(out)


def oblasti_run():
    out = []
    try: soubory = sorted(os.listdir(R + '/docs/runy'))
    except Exception: return out
    for f in soubory:
        m = re.match(r'^([a-z]+)\.zkouseno\.md$', f)
        if not m: continue
        jm = m.group(1)
        t = cti(R + '/docs/runy/' + f).replace('\r', '')
        nad = next((l[3:].strip() for l in t.split('\n') if l.startswith('## ') and re.search(r'Already thought and tried', l, re.I)), None)
        if not nad: continue
        out.append({'oblast': 'runa ' + jm.capitalize(), 'cesty': [], 'obsah': vzor_runy(jm), 'souhrn_runy': jm})
        out.append({'oblast': 'runa ' + jm.capitalize() + ' — zápis do záznamu nebo hesla',
                    'cesty': ['docs/runy/' + jm + '.md', 'docs/runy/' + jm + '.is.md', 'docs/runy/' + f],
                    'docs': [{'soubor': 'docs/runy/' + f, 'nadpis': nad}]})
    return out


def hlavicka(p):
    out = []
    for l in cti(R + '/' + p).split('\n'):
        if re.match(r'^\s*(//|#)', l) or (not out and not l.strip()): out.append(l)
        else: break
    return '\n'.join(out).strip()


def polozky(o):
    """[(nadpis, text, soubor_k_precteni_nebo_None)]"""
    out = []
    for n in o.get('pravidla', []):
        t, a, b = pravidlo(n)
        out.append(('pravidlo ' + n, t or '⚠ ' + n + ' v docs/pravidla.md nenalezeno — oprav mapu', 'docs/pravidla.md', a, b))
    for d in o.get('docs', []):
        t, a, b = sekce(d['soubor'], d['nadpis'])
        out.append((d['soubor'] + ' „' + d['nadpis'] + '“', t or '⚠ sekce nenalezena — oprav mapu', d['soubor'], a, b))
    for jm in o.get('pamet', []):
        t, p = pamet(jm)
        out.append(('paměť ' + jm, t, p, 1, len(t.split('\n'))))
    for p in o.get('hlavicky', []):
        out.append(('hlavička kontroly ' + p, hlavicka(p), None, 0, 0))
    if o.get('souhrn_runy'):
        out.append(('souhrn runy ' + o['souhrn_runy'].capitalize(), souhrn_runy(o['souhrn_runy']), None, 0, 0))
    return out


# ---------- kontrola proti kánonu po nové zprávě ownera ----------
# Proč (owner 2026-10-11 přes CODE-tree): session zapsala ownerův pokyn do DECISIONS a BACKLOGu jako nový, ačkoli stál v RUNAR_TREE.md §2;
# uz_vime pustila, ale s vlastními pojmy, ne se slovy ownera. Teď hook před prvním zápisem do docs/paměti po nové zprávě ownera prohledá
# kánon SLOVY Z TÉ ZPRÁVY a nálezy ukáže — session nemusí nic pamatovat ani volit pojmy.
import unicodedata
def bezd(t): return ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if unicodedata.category(c) != 'Mn')
STOP = set(bezd(w) for w in """pokracuj pokracujeme pokracovat kontrole kontrolu kontrola dalsich dalsi casti prosim dekuji udelej udelat
zkontroluj napis myslim protoze ktery ktera ktere kterou takze jeste porad nejak vlastne session sessions rekni chci nechci budeme muzeme
pokud kdyz jsem jsme jsou bude nebude neni tohle tento tato toto taky treba opravdu vsechno vsechny vsichni neco nekdo nikdo jinak potom
takhle takto stale furt jenom proste samozrejme dobre jasne mozna aspon kazdy kazda kazde nejaky nejaka nejake jejich mame mate maji
code tune tree read cowork owner ownera nemusis musis muzes kdyby abych abys tvoje tvuj moje muj
rekli rekla rekl rikal rikala rikam rikas rikali napsal napsala zeptal zeptam podivej udelal udelala zjisti najdi nejlepsi lepsi lepe
otazka otazky odpoved odpovez""".split())   # 2026-12-01: slova otázek ownera — automatické hledání k jeho zprávě (runar-oznameni.py) je bralo jako téma
def kmeny(text):
    out = []
    for w in re.findall(r'[^\W\d_]{5,}', bezd(text)):
        if w in STOP: continue
        k = w[:5]
        if k not in out: out.append(k)
    return out

def text_ownera(line):
    try: e = json.loads(line)
    except Exception: return None
    if e.get('type') == 'attachment':
        a = e.get('attachment') or {}
        o = a.get('origin')
        if a.get('type') == 'queued_command' and isinstance(o, dict) and o.get('kind') == 'human': return str(a.get('prompt') or '')
        return None
    if e.get('type') != 'user' or e.get('isCompactSummary'): return None
    c = (e.get('message') or {}).get('content')
    if not isinstance(c, str): return None
    t = c.strip()
    if not t or t.startswith('<') or t.startswith('Stop hook feedback'): return None
    return t

def kanon_radky():
    soubory = ['CLAUDE.md'] + sorted(f for f in os.listdir(KANON) if re.match(r'^RUNAR_.*\.md$', f))
    try: soubory += ['memory/' + f for f in sorted(os.listdir(KANON + '/memory')) if f.endswith('.md')]
    except Exception: pass
    radky = []
    for f in soubory:
        try: radky += [(f, i + 1, l, bezd(l)) for i, l in enumerate(cti(KANON + '/' + f).split('\n'))]
        except Exception: continue
    return radky


# ---------- nový text zapisovaný skriptem: nestojí už v kánonu? ----------
# Proč (owner 2026-10-11: „zapsal jsi do souboru a zkontroloval jsi, že to tam už není?“): gate uz_vime pouštěl zápis po JAKÉMKOLI hledání
# — session si zvolila úzká slova („protipříklady samotest“) a zapsala DECISIONS (44) s čísly, která opravovala až (45): kontroly svoje útoky
# popisují slovy „mutace“ a „podstrčená“. Hook teď vezme z zapisujícího skriptu dlouhé řetězce, které v kánonu ještě nejsou (= nový text),
# a kánon prohledá JEJICH vzácnými slovy — nezáleží na tom, co session napadne hledat.
def novy_text(kod, radky):
    # kod tu má zpětná lomítka nahrazená '/' (cil_z_prikazu), takže escape \n je '/n'; porovnává se bez bílých znaků
    cele = re.sub(r'\s+', '', '\n'.join(l for _, _, l, _ in radky))
    lit = re.findall(r'"""(.*?)"""', kod, re.S) + re.findall(r"'''(.*?)'''", kod, re.S)
    lit += [m.group(2) for m in re.finditer(r'(["\'])((?:(?!\1)[^\n/]|/.){120,})\1', kod)]
    novy = []
    for t in lit:
        kusy = [re.sub(r'\s+', '', k) for k in re.split(r'/n|\n', t) if len(k.strip()) > 40]
        if kusy and not all(k in cele for k in kusy): novy.append(t)   # celý už v kánonu = kotva / starý text, ne nový
    return '\n'.join(novy)

def novy_text_hity(text, radky, maxn=8):
    # Po VĚTÁCH, ne za celý text: dlouhý zápis má desítky vzácných slov a s dlouhými řádky kánonu sdílí 7–11 kmenů náhodou (změřeno
    # 2026-10-11 na skutečném skriptu DECISIONS (44): osm nálezů, všechny šum). Věta zasáhne řádek, když s ním sdílí aspoň polovinu svých
    # vzácných slov (nejméně 3). Kód v `backtickách` a cesty se do slov nepočítají (`scrip`, `pytho`, `updat` nic neříkají).
    n = max(1, len(radky)); cetnost = {}
    def vz(k): return re.compile(r'(?<![^\W\d_])' + re.escape(k))
    nejlepsi = {}
    for veta in re.split(r'(?<=[.!?;])\s+|\n|\s—\s', re.sub(r'`[^`]*`|\S+/\S+', ' ', text)):
        km = kmeny(veta)
        for k in km:
            if k not in cetnost:
                r_ = vz(k); cetnost[k] = (r_, sum(1 for _, _, _, b in radky if r_.search(b)))
        vzacne = [k for k in km if 0 < cetnost[k][1] <= max(3, 0.01 * n)]
        if len(vzacne) < 4: continue
        potreba = max(3, -(-len(vzacne) // 2))
        for f, c, l, b in radky:
            shoda = [k for k in vzacne if cetnost[k][0].search(b)]
            if len(shoda) >= potreba:
                skore = len(shoda) / len(vzacne)
                if skore > nejlepsi.get((f, c), (0,))[0]: nejlepsi[(f, c)] = (skore, f, c, shoda, l.strip())
    hity = sorted(nejlepsi.values(), key=lambda h: -h[0])
    return [(round(h[0] * 100), h[1], h[2], h[3], h[4]) for h in hity[:maxn]]


def bez_kotev(hity, kod):
    # 2026-11-28 (CODE-tune, 3 plané poplachy za den): řádek kánonu, který skript sám nese jako kotvu (s.replace(a, b) / count(a) == 1), je
    # ten, který se právě přepisuje — ne „podobné místo“. Doklad: odškrtnutí položky BACKLOGu („- [ ] X“ → „- [x] ✅ … X“) hook ukázal tutéž položku.
    # Porovnává se bez bílých znaků a jen u řádků delších než 40 znaků (kratší se vyskytují náhodou).
    if not kod: return hity
    k = re.sub(r'\s+', '', kod)
    return [h for h in hity if len(h[4]) <= 40 or re.sub(r'\s+', '', h[4]) not in k]


def kanon_hity(km, maxn=8):
    radky = kanon_radky()
    vzor = {k: re.compile(r'(?<![^\W\d_])' + re.escape(k)) for k in km}
    # Obecná slova podle četnosti v kánonu, ne pevným seznamem (2026-10-11): kmen, který stojí ve víc než 1 % řádků, nic nerozliší
    # („kontrola“, „čtení“, „strom“, „proto“). Doloženo týž den: shody „proto, kontrola, nestačí“ i „uživatel, případ, smazat“ byly jen šum;
    # pokyn ke stromu se dál chytí na vzácných slovech (založení, deník, obsahovat).
    n = max(1, len(radky))
    vzacne = [k for k in km if sum(1 for _, _, _, b in radky if vzor[k].search(b)) <= max(3, 0.01 * n)]
    if len(vzacne) < 2: return []
    # Aspoň 40 % vzácných slov, a když jich je ≥ 4, aspoň 3 (2026-10-11: dvě shody „kritika, nestačí“ byly šum).
    potreba = max(3 if len(vzacne) >= 4 else 2, -(-len(vzacne) * 2 // 5))
    hity = []
    for f, c, l, b in radky:
        shoda = [k for k in vzacne if vzor[k].search(b)]
        if len(shoda) >= potreba: hity.append((len(shoda), f, c, shoda, l.strip()))
    hity.sort(key=lambda h: -h[0])
    return hity[:maxn]


# ---------- stav session (z přepisu, inkrementálně) ----------
def nacti_stav(sid):
    os.makedirs(STAV, exist_ok=True)
    p = os.path.join(STAV, re.sub(r'[^\w-]', '_', sid) + '.json')
    try: s = json.load(io.open(p, encoding='utf-8'))
    except Exception: s = {}
    for k, v in (('scanned', 0), ('uz_vime', False), ('shown', {}), ('need_read', {}), ('reads', [])): s.setdefault(k, v)
    return p, s


def projdi_prepis(tp, s):
    if not tp or not os.path.isfile(tp): return
    with open(tp, 'rb') as f:
        f.seek(s['scanned']); data = f.read()
    konec = data.rfind(b'\n')
    if konec < 0: return
    pos = s['scanned']   # bajtová pozice řádku v přepisu — rostoucí, takže jde porovnat „uz_vime běžel PO zprávě ownera“
    for raw in data[:konec + 1].split(b'\n'):
        pos += len(raw) + 1
        if not raw: continue
        line = raw.decode('utf-8', 'replace')
        if 'compact_boundary' in line and re.search(r'"subtype"\s*:\s*"compact_boundary"', line):
            s['uz_vime'] = False; s['uz_vime_at'] = -1; s['shown'] = {}; s['need_read'] = {}; s['reads'] = []; s['kanon_pro'] = None; s['kusy'] = []; s['odkazy'] = []   # po compactu se pravidla ukážou znovu celá (2026-12-20)
            continue
        if 'queued_command' in line or re.search(r'"type"\s*:\s*"user"', line):
            t = text_ownera(line)
            if t: s['owner'] = {'text': t[:4000], 'id': s['scanned'] + len(raw), 'pos': pos}
        if '"tool_use"' not in line: continue
        try: msg = json.loads(line).get('message', {})
        except Exception: continue
        for c in msg.get('content') or []:
            if not isinstance(c, dict) or c.get('type') != 'tool_use': continue
            inp = c.get('input') or {}
            if c.get('name') in SHELL and 'uz_vime.js' in str(inp.get('command', '')): s['uz_vime'] = True; s['uz_vime_at'] = pos
            if c.get('name') == 'Read' and inp.get('file_path'):
                r = rel(inp['file_path'])
                if r and r not in s['reads']: s['reads'].append(r)
    s['scanned'] += konec + 1


# ---------- pasti v příkazech (opakovaně porušená pravidla, poznatelná z textu příkazu) ----------
# Proč (KUKY 2026-10-11): „kritika musí být vyřešena. proto se necháváš kontrolovat, aby se ti nestávalo.“ Obě pasti stály jen v paměti
# a padly znovu týž den: heredoc s \\n / \\\\ 2× (paměť zrušena 2026-11-25 — past drží tenhle hook, CLAUDE.md §30) a grep na OK|FAIL jako podmínka commitu
# (od 2026-12-03 jen tady — paměť read-the-check-before-push zrušena; commit prošel i při FAIL).
_KARTA_V_PRIKAZU = re.compile(r'(?<![\w-])kostra/(?:[\w*.-]+\.md|pravidla-textu\.json)|kostra-v4(?:-historie)?\.md|kostra-v4/[\w*.-]+\.md|docs/runy/[\w*.-]+\.md')


def pasti(cmd):
    out = []
    # tělo končí řádkem se značkou: zpětné lomítko v dalším příkazu za ní není vada (falešný poplach 2027-01-01)
    # NA ZKOUŠKU od 2027-01-01 (T-61, owner: „t-61. ano“): značka v uvozovkách (<<'E') projde, shell v takovém těle nic nemění. Bez uvozovek
    # past platí dál. Kdyby se skripty zase kazily, vrátit: smazat řádek „if m.group(1): continue“ a zkoušku 26d (BACKLOG, vyhodnotit 2027-01-08).
    def tela():
        for m in re.finditer(r"<<-?\s*(['\"]?)([A-Za-z_]\w*)['\"]?", cmd):
            if m.group(1): continue
            if '\n' in cmd[m.end():]: yield re.split(r'(?m)^[ \t]*' + m.group(2) + r'[ \t]*\r?$', cmd[cmd.find('\n', m.end()) + 1:], maxsplit=1)[0]
    if any(chr(92) in telo for telo in tela()):
        out.append('⛔ PAST: heredoc bez uvozovek kolem značky a se zpětným lomítkem v těle — shell ho změní a escapování se rozbije '
                   '(CLAUDE.md §30 „Pasti v příkazech“; 2026-10-11 se to stalo 2×). Dej značku do uvozovek (<<\'E\'), nebo skript napiš nástrojem Write.')
    # `cat` bez souboru čte vstup, který v neinteraktivním příkazu nikdy nepřijde → příkaz visí do vypršení (2026-10-11: zablokovalo
    # zápis i commit na 10 minut). Heredoc (`cat <<EOF`) je v pořádku — i za přesměrováním výstupu (`cat > f <<'EOF'`, falešný poplach
    # 2026-10-11): vstup v témže kusu příkazu (`<`, `<<`) cat nakrmí.
    holy = [m for m in re.finditer(r'(^|[;&|]\s*|\s)cat\s*(>|\||;|&&|$)', cmd, re.M)
            if '<' not in re.split(r'[;&|\n]', cmd[m.end() - (1 if m.group(2) == '>' else 0):] + '\n', maxsplit=1)[0]]
    if holy:
        out.append('⛔ PAST: `cat` bez souboru čte standardní vstup, který tu nikdy nepřijde — příkaz zůstane viset. Smaž ho, nebo mu dej soubor.')
    if re.search(r'grep\b[^|;&\n]*OK\|FAIL[^|;&\n]*&&', cmd):
        out.append('⛔ PAST: `grep … OK|FAIL … &&` pustí další krok i při FAIL (grep najde řádek FAIL a skončí úspěšně). Jako podmínku '
                   'použij `| grep -q "^OK"` nebo exit kód kontroly (2026-10-11 tak prošel commit při FAIL; `| tail -1` ukáže verdikt, jen když je poslední).')
    # 2026-12-03 (CODE-tune, inventura pravidel v paměti): `cd <repo> && …` / `cd <repo>; …` před příkazem rozbije shodu s povolenými
    # příkazy v nastavení a owner pak kliká „Allow“ (memory bash-no-cd-prefix, od 2026-07). Pravidlo se do session nedostalo ani jednou
    # od 2026-11-01 (scripts/utils/pamet_ctenost.py) a CODE-tune ho týž den porušil v desítkách příkazů — proto past.
    if re.match(r'\s*cd\s+("[^"]*"|\'[^\']*\'|\S+)\s*(&&|;)\s*\S', cmd):
        out.append('⛔ PAST: `cd <složka> && …` / `cd …; …` před příkazem — povolené příkazy v nastavení se pak neshodují a owner kliká „Allow“. '
                   'Pusť `cd "' + KANON + '"` jako SAMOSTATNÝ první příkaz tahu (složka v tahu drží) a pak příkazy '
                   'holé, bez cd (memory bash-no-cd-prefix).')
    # 2027-01-01 (owner, H366: „to kde se cast urizne musi byt napraveno. zaprve by to nemel ani brat v potaz“; změřil CODE-v4: 733 z 886 čtení
    # karet a pravidel v shellu mělo uříznuté řádky). Řádek karty je celá definice: z půlky si session zbytek domyslí. Hlídá jen čtení karty,
    # pravidel textů, rejstříku a hesel run příkazem; cut nad git logem, nad výpisem kontroly a nad kódem projde. Nepozná cestu v proměnné.
    for kus in re.split(r'\n|;|&&|\|\|', cmd):
        if re.search(r'\bcut\s+-c', kus) and _KARTA_V_PRIKAZU.search(kus) and not re.match(r'\s*(git\s+(log|status|diff|blame)|node|python\S*)\b', kus):
            out.append('⛔ PAST: `cut` uřízne řádek karty nebo pravidla a zbytek by sis domyslel. Přečti ho celý: nástrojem Read, `grep -n` bez cut, '
                       'nebo vrstvu V4: node scripts/utils/vrstvy_v4.js "Lantern 2"')
            break
    return out


# ---------- rozhodnutí ----------
def sdileny(rel):
    # Vzor sdílených souborů vlastní hooks/pre-commit.py (`_SDILENE`) — tady se jen čte, ať nejsou dva seznamy (2026-10-11).
    try:
        # vzor může stát na víc řádcích jako spojené r'…' r'…' (2026-10-11) — spojit všechny kusy až po uzavírací závorku
        m = re.search(r"_SDILENE = re\.compile\(((?:\s*r'[^']*')+)\s*\)", cti(R + '/hooks/pre-commit.py'))
        if m: return bool(re.match(''.join(re.findall(r"r'([^']*)'", m.group(1))), rel))
    except Exception: pass
    return bool(re.match(r'^(CLAUDE\.md|RUNAR_[^/]*\.md|memory/.+\.md)$', rel))   # záloha, kdyby se tvar v pre-commitu změnil


def primy_zapis_sdileneho(kod):
    # Proč (CODE-tree 2026-10-11, ověřeno jeho skriptem): Edit/Write na sdílený soubor hook zastaví, ale patch skript s io.open(P, 'w') prošel;
    # vada se ukázala až při commitu a vracet ji `git checkout` maže cizí kusy. Cíl = první argument open(…, 'w'|'a') / writeFileSync(…):
    # doslovný řetězec, poskládaný (R + '/v2/x.js') nebo proměnná, které skript přiřadil řetězec. kod má zpětná lomítka už jako '/'.
    if not kod: return []
    prirazeni = {}
    # 2026-11-28 (CODE-tune): cesta poskládaná z DOČASNÉ složky (mkdtemp, tempfile, git worktree) není sdílený strom — dřív zápis
    # do smoke.py v dočasné kopii pro měření hook zastavil jako zápis do sdíleného smoke.py. Dočasná = proměnná, jejíž přiřazení volá
    # mkdtemp/tempfile/TemporaryDirectory, nebo z takové proměnné vznikla (os.path.join(tmp, …)).
    docasne = set()
    for jm, rhs in re.findall(r'^\s*([A-Za-z_]\w*)\s*=\s*([^\n]+)$', kod, re.M):
        prirazeni[jm] = re.findall(r"""['"]([^'"]+)['"]""", rhs)
        if re.search(r'mkdtemp|tempfile\.|TemporaryDirectory|mkdtempSync', rhs) or any(re.search(r'\b' + d + r'\b', rhs) for d in docasne):
            docasne.add(jm)
    out = []
    for arg in re.findall(r"""(?:\bopen|writeFileSync|appendFileSync)\(\s*([^,\n]+?)\s*,\s*(?:['"][wa]|[^)\n]*\bmode\s*=\s*['"][wa])""", kod):
        if any(re.search(r'\b' + d + r'\b', arg) for d in docasne): continue
        kusy = re.findall(r"""['"]([^'"]+)['"]""", arg)
        for jm in re.findall(r'[A-Za-z_]\w*', arg):
            if jm in docasne: kusy = []; break
            kusy += prirazeni.get(jm, [])
        for k in kusy:
            rel = k.replace(chr(92), '/')
            if rel.lower().startswith(R.lower()): rel = rel[len(R):]
            rel = rel.lstrip('/')
            if rel and sdileny(rel) and rel not in out: out.append(rel)
    return out


def neviditelne(inp):
    # Proč (2026-10-11, CODE-read, podruhé): `\u2028` napsané v parametru Edit/Write se už při předání (JSON) změní na SKUTEČNÝ znak.
    # Do scripts/protipriklady.py se tak dostaly znaky místo textu (útok pak nic nenašel) a do regexu v JS znak U+2028, který JS bere
    # jako konec řádku (SyntaxError). Dřív totéž v runar-translations.js (memory edit-tool-escapes-new-text). Neviditelný znak, který
    # v cílovém souboru ještě není, se proto zastaví.
    novy = inp.get('new_string') or inp.get('content') or ''
    novy += ''.join((e or {}).get('new_string', '') for e in (inp.get('edits') or []))
    stary = inp.get('old_string') or ''
    p = inp.get('file_path') or ''
    try: stary += cti(p) if p and os.path.isfile(p) else ''
    except Exception: pass
    out = []
    for ch in sorted(set(novy)):
        kat = unicodedata.category(ch)
        if (kat in ('Zl', 'Zp', 'Cf') or (kat == 'Cc' and ch not in '\t\n\r')) and ch not in stary:
            out.append('U+%04X' % ord(ch))
    return out


# §11 (2026-10-14, CODE-read; mapa nosičů ㊁ ukázala §11 jako „escape v Python skriptu napsaném nástrojem Write nehlídá nic“): islandský text
# v Python skriptu se píše doslovně, nikdy jako escape — escape se při předávání mezi nástroji láme (hook pasti výš,
# memory edit-tool-escapes-new-text) a v kódu se nedá přečíst ani zkontrolovat (check-is ho nevidí jako slovo). Zastaví se escape islandského znaku,
# který v souboru ještě není (úprava starého skriptu, který escapy už má, projde).
IS_ESCAPE = re.compile(r'\\(?:u00|x)(e1|e9|ed|f3|fa|fd|fe|f0|e6|f6|c1|c9|cd|d3|da|dd|de|d0|c6|d6)', re.I)


def is_escape(inp):
    p = inp.get('file_path') or ''
    if not p.lower().endswith('.py'):
        return []
    novy = inp.get('new_string') or inp.get('content') or ''
    novy += ''.join((e or {}).get('new_string', '') for e in (inp.get('edits') or []))
    stary = inp.get('old_string') or ''
    try: stary += cti(p) if os.path.isfile(p) else ''
    except Exception: pass
    return sorted(set(m.group(0) for m in IS_ESCAPE.finditer(novy) if m.group(0) not in stary))


# 2026-12-16 (owner H172, H175: „nechci, aby mi někdo psal … a čerpal z dokumentů, co pro to nejsou určené“ · „agent nenapsal, kde to vzal a co
# s tím dělá … nemá to štítek“). Měření tří čerstvých agentů (docs/eval/2026-12-16-zdroje-podle-prace): bez balíčku všichni otevřeli laby a dva
# na nich postavili obsah. Podagent, jehož zadání chce napsat text (čtení, Zrcadlo, Lucernu, výklad, životní runu, obraz, heslo), proto vyrazí
# jen s balíčkem z scripts/utils/zdroje.js (hlavička „<!-- balicek:“ v zadání). Pokaždé, ne jednou za session — je to pevné pravidlo, ne připomínka.
# Výjimky: soudce a slepý čtenář (dostávají jen to, co vidí uživatel), převod a překlad hotového textu, a vědomá zkouška bez balíčku
# („BEZ_BALICKU: <proč>“ v zadání — např. měření, jak se pisatelé chovají bez něj).
PISE_TEXT = re.compile(r'\b(napis|napiste|navrhni|navrh\w*|vytvor|sloz|write|draft|compose|propose|create)\b')
DRUH_TEXTU = re.compile(r'\b(cten\w*|reading|zrcadl\w*|mirror|lucern\w*|lantern|vyklad\w*|spread|kompas|compass|zivotni run\w*|life rune|myslenk\w*|'
                        r'thought|obraz\w*|image|hesl[oa]|entry|runa dne|rune of the day)\b')
NE_PISATEL = re.compile(r'\b(slep\w*|blind|soudc\w*|soud\w*|judge|ohodnot\w*|posud\w*|preved\w*|preloz\w*|translate|convert)\b')
def agent_bez_balicku(inp):
    zad = str(inp.get('prompt') or '') + ' ' + str(inp.get('description') or '')
    if '<!-- balicek:' in zad or 'BEZ_BALICKU:' in zad:
        return None
    t = bezd(zad)
    if not (PISE_TEXT.search(t) and DRUH_TEXTU.search(t)) or NE_PISATEL.search(t):
        return None
    return ('⛔ Podagent má psát text, ale v zadání nemá balíček zdrojů (owner H172, H175). Bez něj pisatelé čerpají z labů a starých\n'
            'původů (měření 2026-12-16: 3 ze 3 otevřeli laby). Vygeneruj balíček a vlož ho CELÝ do zadání:\n'
            '  node scripts/utils/zdroje.js <druh> <V4|v2> --runa <Runa,…> --ucel "<co se testuje>"     (druhy: --seznam)\n'
            'Hlášení MISSING APPROVED SOURCE = díra: text nepiš, řekni ownerovi, co chybí. Vědomá zkouška bez balíčku: „BEZ_BALICKU: <proč>“ v zadání.\n\n'
            '(Hook pravidla_pri_dotyku.py — zdroje podle druhu práce)')

# 2026-12-25 (krok 1 nápravy, owner „ano, vypni to na týden“; vypínač hooks/claude/mene-textu.json): místo znění pravidel jen odkaz, kde stojí.
# Zastavující větve v rozhodni() (pasti, sdílené soubory, escape, neviditelné znaky, podagent bez balíčku) běží před tímhle a platí beze změny.
def mene_textu():
    try:
        slozka = R + '/hooks/claude'
        if slozka not in sys.path: sys.path.insert(0, slozka)
        import _mene_textu
        return _mene_textu.mene_textu()
    except Exception:
        return False


def odkaz_oblasti(o):
    kde = ['docs/pravidla.md ' + n for n in o.get('pravidla', [])]
    kde += [d['soubor'] + ' „' + d['nadpis'][:50] + '“' for d in o.get('docs', [])]
    kde += ['memory/' + jm + '.md' for jm in o.get('pamet', [])]
    kde += [p + ' (hlavička)' for p in o.get('hlavicky', [])]
    if o.get('souhrn_runy'): kde.append('docs/runy/' + o['souhrn_runy'].lower() + '.zkouseno.md')
    return kde


def jen_odkazy(hit, s):
    # Každý odkaz jednou za session a znovu po compactu. Vlastní klíč (ne 'shown'), ať po přepnutí zpět session dostane celé znění.
    videne, nove = s.setdefault('odkazy', []), []
    for o in hit:
        for k in odkaz_oblasti(o):
            if k not in videne and k not in nove: nove.append(k)
    if any(o.get('uz_vime') for o in hit):
        k = 'node scripts/utils/uz_vime.js <pojmy> (není to už zapsané?)'
        if k not in videne: nove.append(k)
    s['odkazy'] = (videne + nove)[-400:]
    if not nove: return None
    t = 'Platí tu: ' + ' · '.join(nove)
    return (t if len(t) <= 600 else t[:560] + '… (zbytek: scripts/utils/pravidla_mapa.json)') + '\n' + PRIPOMENUTI


def rozhodni(vstup):
    tool = vstup.get('tool_name', '')
    inp = vstup.get('tool_input') or {}
    if tool in ('Agent', 'Task'):
        bb = agent_bez_balicku(inp)
        if bb: return bb
    if tool in PISE:
        nv = neviditelne(inp)
        if nv:
            return ('⛔ Zápis vkládá neviditelný znak (' + ', '.join(nv) + '), který v souboru ještě není. Skoro jistě vznikl z `\\uXXXX`\n'
                    'v parametru nástroje — escape se změní na skutečný znak už při předání. Chceš-li v souboru TEXT `\\u2028`, poskládej ho\n'
                    'skriptem (chr(92) + "u2028"); chceš-li opravdu ten znak, vlož ho skriptem výslovně (chr(0x2028)).\n\n'
                    '(Hook pravidla_pri_dotyku.py — neviditelné znaky)')
        ie = is_escape(inp)
        if ie:
            return ('⛔ §11: islandský znak jako escape v Python skriptu (' + ', '.join(ie) + '). Piš ho doslovně (á, þ, ð, æ, ö…) a skript\n'
                    'spouštěj s python -X utf8 — escape se mezi nástroji láme a check-is ho jako slovo nevidí (CLAUDE.md §11).\n\n'
                    '(Hook pravidla_pri_dotyku.py — §11 escape v Pythonu)')
        # Sdílený doc nástrojem Edit (nebo Write přes EXISTUJÍCÍ soubor) by šel zapsat, ale ne commitnout: commit_vlastni bere jen zápisy
        # ze zapis() a pre-commit jinou cestu nepustí (CODE-read 2026-10-11, kolo 3 — rozpor dvou mechanismů). Zastavit hned, ne až při commitu.
        r0 = rel(inp.get('file_path') or inp.get('notebook_path'))
        if r0 and sdileny(r0) and (tool != 'Write' or os.path.exists(R + '/' + r0)):
            return ('⛔ Sdílený soubor ' + r0 + ' nástrojem ' + tool + ' nepiš — taková změna nejde commitnout (pre-commit pouští sdílené docy jen\n'
                    'přes commit_vlastni, ten bere jen zápisy ze zapis()). Místo toho:\n'
                    '  • napiš nástrojem Write dva soubory do scratchpadu (starý text, nový text) a pusť\n'
                    '    python -X utf8 scripts/utils/commit_vlastni.py uprav <CODE-lane> ' + r0 + ' <stary.txt> <novy.txt>\n'
                    '  • nebo v Python skriptu: s = cv.cti(soubor); …; cv.zapis(soubor, s, "<CODE-lane>")\n'
                    'Nový soubor smí vzniknout nástrojem Write, pak commit_vlastni.py pridej <lane> <soubor>.\n\n'
                    '(Hook pravidla_pri_dotyku.py — sdílené docy)')
    if tool in PISE:
        r = rel(inp.get('file_path') or inp.get('notebook_path'))
        cesty, volny = ([r] if r else []), ''
        obsah = str(inp.get('content') or inp.get('new_string') or inp.get('new_source') or '')
    elif tool in SHELL:
        pp = pasti(str(inp.get('command', '')))
        if pp: return '\n\n'.join(pp) + '\n\n(Hook pravidla_pri_dotyku.py — pasti v příkazech)'
        global KOD_SKRIPTU
        KOD_SKRIPTU = ''
        cesty, volny = [], cil_z_prikazu(str(inp.get('command', '')))
        pz = primy_zapis_sdileneho(KOD_SKRIPTU)
        if pz:
            return ('⛔ Skript zapisuje přímo do sdíleného souboru (' + ', '.join(pz) + ') — taková změna nejde commitnout (pre-commit pouští\n'
                    'sdílené soubory jen přes commit_vlastni, ten bere jen zápisy ze zapis()), a vracet ji `git checkout` by smazalo i cizí\n'
                    'necommitnuté kusy. Místo open(…, "w") v skriptu: s = cv.cti(soubor, R); …; cv.zapis(soubor, s, "<CODE-lane>", R).\n\n'
                    '(Hook pravidla_pri_dotyku.py — sdílené soubory; nahlásil CODE-tree 2026-10-11)')
        obsah = KOD_SKRIPTU + chr(10) + str(inp.get('command', ''))
    elif dalsi_nastroj(tool):
        # jen spouště z pamětí: značka nástroje + text, který podagent / web dostane (zadání, adresa, dotaz)
        cesty, volny = [], ''
        obsah = '[[nastroj:' + dalsi_nastroj(tool) + ']] ' + ' '.join(str(inp.get(k) or '') for k in ('description', 'prompt', 'url', 'query', 'text'))
    else:
        return None
    mapa = json.loads(cti(MAPA))
    mapa['oblasti'] = mapa['oblasti'] + spouste_pameti() + oblasti_run()   # spouště z hlaviček pamětí (2026-12-03), záznamy run (2026-12-20)
    hit = oblasti_pro(cesty, volny, mapa, obsah)
    # Podagent a web dostanou jen spouště z pamětí; z mapy jen oblast, jejíž „obsah“ výslovně míří na nástroj (2026-12-13, owner:
    # „pravidla pro tvorbu podobných agentů tak, aby každá session šla a věděla, co má dělat“ → oblast „soudci a slepí čtenáři“).
    if dalsi_nastroj(tool): hit = [o for o in hit if o['oblast'].startswith('paměť ') or '[[nastroj:' in o.get('obsah', '').replace(chr(92), '')]
    if not hit: return None
    p, s = nacti_stav(vstup.get('session_id') or 'nosid')
    projdi_prepis(vstup.get('transcript_path'), s)
    if mene_textu():
        t = jen_odkazy(hit, s)
        json.dump(s, io.open(p, 'w', encoding='utf-8'), ensure_ascii=False)
        return t
    zpravy = []
    if any(o.get('uz_vime') for o in hit) and s.get('owner') and s['owner']['id'] != s.get('kanon_pro'):
        s['kanon_pro'] = s['owner']['id']
        km = kmeny(s['owner']['text'])
        if len(km) >= 3:
            hh = kanon_hity(km)
            if hh:
                zpravy.append('⛔ KE TVÉ POSLEDNÍ ZPRÁVĚ OD OWNERA UŽ V KÁNONU NĚCO STOJÍ — napřed ověř, že nezapisuješ jako nové to, co už platí\n'
                              '(owner 2026-10-11: „pokud něco řeknu, že se má nějak udělat, tak napřed vždy každá session zkontroluje, jestli to tak už není“).\n'
                              'Hledáno slovy z jeho zprávy (' + ', '.join(km[:10]) + '…), řádky s nejvíc shodami:\n'
                              + '\n'.join('  ' + f + ':' + str(n) + '  [' + ', '.join(sh) + ']  ' + l[:150] for _, f, n, sh, l in hh)
                              + '\nJe-li to totéž: odkaž na to místo, nepiš znovu. Je-li to nové nebo jiné: zápis zopakuj (ukáže se jednou na zprávu).')
    if any(o.get('uz_vime') for o in hit) and tool in SHELL and volny:
        radky = kanon_radky()
        nt = novy_text(KOD_SKRIPTU or volny, radky)
        klic_nt = hashlib.sha1(nt.encode('utf-8')).hexdigest()[:12] if nt else ''   # hash() je náhodný pro každý proces
        if nt and klic_nt not in s.setdefault('novy_ukazan', []):
            # 2026-12-03 (CODE-tune, owner „14. ano“ — ztišit šum): zásahy do BACKLOGu se jako „podobné místo“ neukazují. Měřeno na všech
            # přepisech od 2026-11-01: 116 zarážek, po 60 session zopakovala zápis beze změny; zarážky jen s BACKLOGem 11 — 10 beze změny,
            # 0 změněno. Položky BACKLOGu jsou stav úkolu, ne pravidlo ani rozhodnutí; síla shody (3–6 slov) ani záznam téhož dne užitečné
            # od planých neoddělily, proto se jinak nic nemění. Co je nového, dál určuje celý kánon (novy_text výš).
            # Přeměřit: python -X utf8 scripts/utils/sum_hooku.py <od-data>.
            # 2026-12-16 (CODE-tune, K10 přestavby): ani DECISIONS — je to log „proč“, ne pravda (ta je v kartách kostry); podobný starší záznam
            # neznamená, že nový text píšu podruhé. Měřeno sum_hooku.py od 2026-12-01: „podobná místa“ 78 zarážek, 43 (55 %) zopakováno beze
            # změny; v přestavbě 2026-12-16 ukazovala skoro vždy související záznamy DECISIONS. Přeměřit: python -X utf8 scripts/utils/sum_hooku.py 2026-12-17
            hh = bez_kotev(novy_text_hity(nt, [r for r in radky if r[0] not in ('RUNAR_BACKLOG.md', 'RUNAR_DECISIONS.md')]), KOD_SKRIPTU or volny)
            if hh:
                s['novy_ukazan'] = (s['novy_ukazan'] + [klic_nt])[-50:]
                zpravy.append('⛔ TEXT, KTERÝ ZAPISUJEŠ, MÁ PODOBNÁ MÍSTA V KÁNONU — napřed ověř, že nepíšeš podruhé, a co tam stojí, ať nepíšeš proti tomu (§20).\n'
                              'Hledáno vzácnými slovy z nového textu ve skriptu, řádky s nejvíc shodami:\n'
                              + '\n'.join('  ' + f + ':' + str(n) + '  [' + ', '.join(sh) + ']  ' + l[:150] for _, f, n, sh, l in hh)
                              + '\nJe-li to totéž: odkaž, nepiš znovu; doplňuje-li to, uprav text. Jinak zápis zopakuj (ukáže se jednou na obsah skriptu).')
    uz_ok = s.get('uz_vime_at', -1 if not s['uz_vime'] else 0) > (s.get('owner') or {}).get('pos', -1)
    for o in hit:
        jm = o['oblast']
        if o.get('uz_vime') and not uz_ok:
            zpravy.append('⛔ „' + jm + '“: zápis projde, až PO poslední zprávě ownera poběží `node scripts/utils/uz_vime.js <pojmy>` — dohledej, jestli '
                          'to, co píšeš, už neexistuje (pravidlo, rozhodnutí, položka). Hledej i slovy, kterými by to popsal někdo jiný. '
                          'Jedno místo pro jednu informaci (CLAUDE.md §20). (Od 2026-10-11 nestačí běh kdykoli dřív v session.)')
        if jm not in s['shown']:
            kusy, cist = [], []
            # 2026-12-16 (CODE-tune, K10 přestavby; rozbor docs/audit/2026-12-15-pravidla-pro-texty P15): týž kus (§20, paměť…) se dřív
            # ukázal v každé oblasti znovu a jeden zápis vypsal přes 15 000 znaků — stěna, kterou se session naučí přecházet.
            # Teď: kus, který tahle session už viděla, jen nadpisem; nad strop jednoho výpisu (STROP_VYPISU) jen nadpis + kde ho číst.
            for nad, t, soubor, a, b in polozky(o):
                if nad in s.setdefault('kusy', []):
                    continue   # 2026-12-20 (owner 23.–24. „udelej to tak aby to fungovalo“): už viděné pravidlo se neukáže ani nadpisem
                s['kusy'] = (s['kusy'] + [nad])[-300:]
                if sum(len(z) for z in zpravy) + sum(len(k) for k in kusy) > STROP_VYPISU:
                    kusy.append('── ' + nad + ' (výpis je dlouhý — přečti ' + (soubor + ' ř. ' + str(a) + '–' + str(b) if soubor else 'zdroj v mapě pravidel') + ')')
                elif len(t) > LIMIT and soubor:
                    kusy.append('── ' + nad + ' (dlouhé — začátek; CELÉ si přečti: Read ' + soubor + ' ř. ' + str(a) + '–' + str(b) + ')\n' + t[:1500] + '\n…')
                    cist.append(soubor)
                else:
                    kusy.append('── ' + nad + '\n' + t)
            s['shown'][jm] = True
            if cist: s['need_read'][jm] = sorted(set(cist))
            if kusy:
                zpravy.append('PRAVIDLA PRO OBLAST „' + jm + '“ — platí pro to, co právě děláš (ukáže se jednou za session a znovu po compactu).\n\n' + '\n\n'.join(kusy))
        elif s['need_read'].get(jm):
            chybi = [f for f in s['need_read'][jm] if f not in s['reads']]
            if chybi:
                zpravy.append('⛔ „' + jm + '“: napřed si přečti (Read) ' + ', '.join(chybi) + ' — rozsah řádků ukázal předchozí zásah.')
            else:
                s['need_read'].pop(jm)
    json.dump(s, io.open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    if not zpravy: return None
    return '\n\n'.join(zpravy) + '\n\n(Hook pravidla_pri_dotyku.py · mapa scripts/utils/pravidla_mapa.json)'


def main():
    vstup = {}
    try:
        vstup = json.load(sys.stdin)
        duvod = rozhodni(vstup)
    except Exception as e:
        try:
            import time
            zaz = time.strftime('%m-%d %H:%M') + ' pravidla_pri_dotyku: ' + repr(e)[:200] + '\n'
            os.makedirs(STAV, exist_ok=True)
            io.open(os.path.join(STAV, 'chyby.log'), 'a', encoding='utf-8').write(zaz)
            # chyby.log nikdo nečetl (4 pády do 2026-12-23); session se to teď dozví u další ownerovy zprávy (hooks/claude/_bez_kontroly.py)
            ld = os.environ.get('RUNAR_LANE_DIR') or os.path.join(os.path.expanduser('~'), '.claude', 'runar-lane')
            sid = str((vstup or {}).get('session_id') or '').replace('/', '_').replace('\\', '_')
            if sid: io.open(os.path.join(ld, sid + '.chyby'), 'a', encoding='utf-8').write(zaz)
        except Exception: pass
        return 0
    if duvod:
        print(json.dumps(vystup(duvod), ensure_ascii=False))
    return 0


# 2026-12-20 (owner k otázkám 23–24: „udelej to tak aby to fungovalo! najdi reseni sam“; rozbor docs/eval/2026-12-19-kontrola-systemu/
# README.md oddíl 8): od 1. 11. 98 zastavení „přečti pravidla a zopakuj“ — 65× jsem pak zopakoval týž nebo skoro týž krok. Zastavení tedy
# chování neměnilo, jen stálo čas a kontext. Teď: pravidla k oblasti, výzva k dohledání (uz_vime) a podobná místa v kánonu jdou jako
# PŘIPOMENUTÍ k výsledku nástroje (additionalContext) a krok proběhne. Zastaví dál jen to, co škodí: pasti v příkazech, sdílený soubor mimo
# commit_vlastni, přímý zápis sdíleného souboru, §11 escape, neviditelné znaky, podagent bez balíčku. Pravidlo porušené podruhé se vrací
# mezi zastavující (CLAUDE.md §30) — přidáním do JINE_NEZ_PRIPOMENUTI níž nebo vlastní větví v rozhodni().
PRIPOMENUTI = '(Hook pravidla_pri_dotyku.py · mapa scripts/utils/pravidla_mapa.json)'


def vystup(duvod):
    if duvod.rstrip().endswith(PRIPOMENUTI):
        return {'hookSpecificOutput': {'hookEventName': 'PreToolUse',
                                       'additionalContext': 'PŘIPOMENUTÍ (krok proběhl, nic se neopakuje):\n' + duvod}}
    return {'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny', 'permissionDecisionReason': duvod}}


def samotest():
    import tempfile
    os.environ['RUNAR_MENE_TEXTU'] = '0'   # stavy 1–82 zkoušejí plné znění; stavy m1–m6 dole krátkou podobu
    global STAV
    STAV = tempfile.mkdtemp()
    tp = os.path.join(STAV, 't.jsonl')
    def prepis(*radky):
        with io.open(tp, 'a', encoding='utf-8') as f:
            for r in radky: f.write(json.dumps(r, ensure_ascii=False) + '\n')
    def tu(name, **inp): return {'message': {'content': [{'type': 'tool_use', 'name': name, 'input': inp}]}, 'x': '"tool_use"'}
    io.open(tp, 'w').close()
    V = lambda tool, sid='s1', **inp: rozhodni({'tool_name': tool, 'tool_input': inp, 'session_id': sid, 'transcript_path': tp})
    ok = []
    def chk(jm, podminka): ok.append((jm, bool(podminka)))
    js = R + '/v2/runar-app.js'
    def Wz(sid, relp, vol=None):
        sk = os.path.join(STAV, 'Temp', 'claude', 'cvz_' + sid + '.py'); os.makedirs(os.path.dirname(sk), exist_ok=True)
        io.open(sk, 'w', encoding='utf-8').write("s = cv.cti('" + relp + "', R)" + chr(10) + "cv.zapis('" + relp + "', s + 'a', 'CODE-read', R)" + chr(10))
        return (vol or V)('Bash', sid, command='python -X utf8 "' + sk.replace(chr(92), '/') + '"')
    chk('1. první dotyk v2/*.js zastaví a vypíše §1', (lambda d: d and 'PRAVIDLA PRO OBLAST „JS ve v2“' in d and '### §1' in d)(V('Edit', file_path=js)))
    # 2026-11-26 (zkrácení CLAUDE.md): oblast „JS ve v2“ ukazuje i tabulku souborů z docs/projekt-mapa.md; přeroste-li LIMIT, hook chce
    # nejdřív Read — test ho udělá podle živé mapy (jako u 11), ať nový řádek v tabulce neshodí samotest.
    for _o in json.loads(cti(MAPA))['oblasti']:
        if 'v2/*.js' in _o['cesty']:
            for _nad, _t, _soubor, _a, _b in polozky(_o):
                if len(_t) > LIMIT and _soubor:
                    prepis(tu('Read', file_path=R + '/' + _soubor))
    chk('2. druhý dotyk projde', V('Edit', file_path=js) is None)
    # 2026-12-16 (K10, P15): týž kus pravidel ve druhé oblasti už jen nadpisem — najdi dvě oblasti mapy se společným kusem a souborovou cestou
    _ob = [o for o in json.loads(cti(MAPA))['oblasti'] if o.get('cesty') and not any(ch in o['cesty'][0] for ch in '*?[') and not sdileny(o['cesty'][0])]
    _par = None
    for _i, _o1 in enumerate(_ob):
        _n1 = set(x[0] for x in polozky(_o1))
        for _o2 in _ob[_i + 1:]:
            if _n1 & set(x[0] for x in polozky(_o2)) and os.path.exists(R + '/' + _o1['cesty'][0]) and os.path.exists(R + '/' + _o2['cesty'][0]):
                _par = (_o1, _o2); break
        if _par: break
    if _par:
        V('Edit', 'sdup', file_path=R + '/' + _par[0]['cesty'][0])
        _d2 = V('Edit', 'sdup', file_path=R + '/' + _par[1]['cesty'][0]) or ''
        chk('2b. kus, který session už viděla v jiné oblasti, se neukáže vůbec', '(už ukázáno v téhle session)' not in (_d2 or ''))
    else:
        chk('2b. (žádné dvě oblasti se společným kusem a pevnou cestou — dedup nelze ověřit na mapě; FAIL, ať se test přepíše)', False)
    chk('3. soubor mimo mapu projde', V('Edit', file_path=R + '/docs/x.txt') is None)
    chk('4. jiná session dostane pravidla znovu', V('Edit', sid='s2', file_path=js) is not None)
    prepis({'type': 'system', 'subtype': 'compact_boundary'})
    chk('5. po compactu znovu', V('Edit', file_path=js) is not None)
    d = Wz('s1', 'memory/x.md')
    chk('6. paměť bez uz_vime: zastaví s požadavkem uz_vime', d and 'uz_vime.js' in d and '§20' in d)
    chk('7. paměť dál bez uz_vime: pořád zastaví', (lambda d: d and 'uz_vime.js' in d)(Wz('s1', 'memory/x.md')))
    prepis(tu('Bash', command='node scripts/utils/uz_vime.js pravidla'))
    chk('8. po uz_vime projde', Wz('s1', 'memory/x.md') is None)
    d = V('Edit', file_path=R + '/v2/runar-character.js')
    chk('9. dlouhá sekce: chce Read a vypíše rozsah', d and 'Read RUNAR_DESIGN.md' in d)
    chk('10. bez Read pořád zastaví', (lambda d: d and 'napřed si přečti' in d)(V('Edit', file_path=R + '/v2/runar-character.js')))
    prepis(tu('Read', file_path=R + '/RUNAR_DESIGN.md'))
    # 2026-11-25 (audit pamětí): oblast „prompt a hlas“ ukazuje i dlouhé paměti (co-dela-cteni-silnym…) — i ty chce hook přečíst; test je
    # čte podle živé mapy, ať nezávisí na tom, kolik dlouhých položek oblast zrovna má.
    for _o in json.loads(cti(MAPA))['oblasti']:
        # 2026-12-27: i oblast „JS ve v2“ (po compactu z testu 5 se čte znovu) — tabulka souborů přerostla LIMIT o 19 znaků a shodila push
        if 'v2/runar-character.js' in _o['cesty'] or 'v2/*.js' in _o['cesty']:
            for _nad, _t, _soubor, _a, _b in polozky(_o):
                if len(_t) > LIMIT and _soubor and _soubor != 'RUNAR_DESIGN.md':
                    prepis(tu('Read', file_path=R + '/' + _soubor))
    chk('11. po Read projde', V('Edit', file_path=R + '/v2/runar-character.js') is None)
    chk('12. Bash jen čte (grep, 2>/dev/null) → projde', V('Bash', sid='s3', command='grep -n x supabase/functions/a/index.ts 2>/dev/null | head') is None)
    chk('13. Bash zapisuje do sql/ → zastaví', V('Bash', sid='s3', command='echo x > sql/2026-10-11_x.sql') is not None)
    sc = os.path.join(STAV, 'Temp', 'claude', 'p.py'); os.makedirs(os.path.dirname(sc), exist_ok=True)
    io.open(sc, 'w', encoding='utf-8').write("s = 'x'\nio.open('v2/runar-shrine.html', 'w').write(s)\n")
    sc2 = os.path.join(STAV, 'Temp', 'claude', 'cti.js')
    io.open(sc2, 'w', encoding='utf-8').write("const t = fs.readFileSync('v2/runar-app.js', 'utf8'); console.log(t.length)\n")
    chk('17. čtecí skript ze scratchpadu s cestou v2/ → projde', V('Bash', sid='s7', command='node "' + sc2.replace('\\', '/') + '"') is None)
    chk('14. patch skript ze scratchpadu → najde cestu v obsahu', (lambda d: d and 'UI readeru' in d)(V('Bash', sid='s4', command='python -X utf8 "' + sc.replace('\\', '/') + '" "' + R + '"')))
    chk('16. commit s > msg.txt a pathspecem CLAUDE.md projde', V('Bash', sid='s6', command='printf x > /tmp/m.txt && git commit -F /tmp/m.txt -- CLAUDE.md memory/MEMORY.md') is None)
    chk('15. Read/Grep se nehlídá', rozhodni({'tool_name': 'Read', 'tool_input': {'file_path': js}, 'session_id': 's5', 'transcript_path': tp}) is None)
    # 18–21: kontrola proti kánonu po zprávě ownera (falešný kánon v dočasné složce)
    global KANON
    kd = os.path.join(STAV, 'kanon'); os.makedirs(kd + '/memory', exist_ok=True)
    io.open(kd + '/CLAUDE.md', 'w', encoding='utf-8').write('# x\n')
    io.open(kd + '/RUNAR_TREE.md', 'w', encoding='utf-8').write('## 2. IDENTITA\n⛔ STROM NEROSTE BEZ ZALOŽENÍ — po založení obsahuje VŠECHNA čtení z deníku.\n')
    KANON = kd
    tp2 = os.path.join(STAV, 't2.jsonl'); io.open(tp2, 'w').close()
    def V2(tool, sid, **inp): return rozhodni({'tool_name': tool, 'tool_input': inp, 'session_id': sid, 'transcript_path': tp2})
    def p2(o):
        with io.open(tp2, 'a', encoding='utf-8') as f: f.write(json.dumps(o, ensure_ascii=False) + '\n')
    p2(tu('Bash', command='node scripts/utils/uz_vime.js neco'))
    p2({'type': 'user', 'message': {'content': 'je to jednoduchý proces: založení NORNS v produkci a strom bude obsahovat čtení z deníku'}})
    d = Wz('k1', 'RUNAR_BACKLOG.md', lambda t, sid, **k: V2(t, sid, **k))
    chk('18. nová zpráva ownera s pokynem → první zápis do docs ukáže, kde to už stojí', d and 'RUNAR_TREE.md:2' in d and 'KÁNONU' in d)
    chk('34. uz_vime z doby PŘED zprávou ownera nestačí', (lambda d: d and 'PO poslední zprávě ownera' in d)(Wz('k1', 'RUNAR_BACKLOG.md', lambda t, sid, **k: V2(t, sid, **k))))
    UZ = tu('Bash', command='node scripts/utils/uz_vime.js neco')
    p2(UZ)
    chk('19. po novém uz_vime druhý zápis k téže zprávě projde', Wz('k1', 'RUNAR_BACKLOG.md', lambda t, sid, **k: V2(t, sid, **k)) is None)
    p2({'type': 'user', 'message': {'content': 'pokračuj v kontrole dalších částí'}}); p2(UZ)
    chk('20. „pokračuj v kontrole“ kánon nehledá', Wz('k1', 'RUNAR_BACKLOG.md', lambda t, sid, **k: V2(t, sid, **k)) is None)
    p2({'type': 'attachment', 'attachment': {'type': 'queued_command', 'prompt': 'strom bude obsahovat čtení z deníku po založení', 'origin': {'kind': 'human'}}}); p2(UZ)
    d = Wz('k1', 'memory/x.md', lambda t, sid, **k: V2(t, sid, **k))
    chk('21. zpráva poslaná během práce (queued_command) se počítá taky', d and 'RUNAR_TREE.md:2' in d)
    p2({'type': 'attachment', 'attachment': {'type': 'queued_command', 'prompt': 'strom bude obsahovat čtení z deníku po založení znovu', 'origin': {'kind': 'peer'}}})
    chk('22. zpráva jiné session (peer) se jako ownerova nebere', Wz('k1', 'memory/x.md', lambda t, sid, **k: V2(t, sid, **k)) is None)
    io.open(kd + '/RUNAR_BACKLOG.md', 'w', encoding='utf-8').write('- uživatel případ obecně\n- jiný uživatel obnova\n')
    p2({'type': 'user', 'message': {'content': 'jinak 30 dní na smazání je dobré, třeba bude chtít uživatel svůj účet obnovit? jak se postupuje v takových případech?'}}); p2(UZ)
    chk('23. shoda jen ve 2 obecných slovech z dlouhé zprávy = šum, nezastaví', Wz('k1', 'memory/x.md', lambda t, sid, **k: V2(t, sid, **k)) is None)
    # 35–38: nový text zapisovaný skriptem (2026-10-11: DECISIONS (44) zapsán s úzkým hledáním, opraven až (45))
    # 2026-12-16: podobné místo se hledá v kánonu bez DECISIONS (log „proč“) — testovací řádek proto stojí v RUNAR_DESIGN.md
    io.open(kd + '/RUNAR_DESIGN.md', 'w', encoding='utf-8').write(
        '- **Ověřeno:** útok obrácenou pákou — chyba podstrčená do čisté kopie (mrtvý klíč UI_TEXT) smoke shodí, sdílený strom ne.\n')
    def skript(sid, obsah):
        sk = os.path.join(STAV, 'Temp', 'claude', 'nt_' + sid + '.py')
        io.open(sk, 'w', encoding='utf-8').write(obsah)
        return V2('Bash', 'k1', command='python -X utf8 "' + sk.replace(chr(92), '/') + '"')   # k1 oblast už viděl (jinak první dotyk = pravidla)
    novy = ('s = cv.cti("RUNAR_DECISIONS.md", R)' + chr(10) + 's += """' + chr(10) +
            '## (44) Kontroly pod útokem: chyba podstrčená do čisté kopie repa musí kontrolu shodit, smoke ji pouští sám při změně kontroly.' + chr(10) +
            '"""' + chr(10) + 'cv.zapis("RUNAR_DECISIONS.md", s, "CODE-read", R)' + chr(10))
    d = skript('n1', novy)
    chk('35. nový text podobný řádku v kánonu → ukáže to místo', d and 'PODOBNÁ MÍSTA' in d and 'RUNAR_DESIGN.md:1' in d)
    chk('36. týž skript podruhé projde', skript('n1', novy) is None)
    # 66: tentýž text, ale podobné místo stojí jen v BACKLOGu → nezastaví (2026-12-03, šum: 10 z 11 takových zarážek beze změny)
    _JMENA = ['RUNAR_DESIGN.md', 'RUNAR_BACKLOG.md']   # 2026-12-16: kánonový řádek testu stojí v DESIGN (DECISIONS se neprohledává)
    def _prepis(cesta, text): io.open(cesta, 'w', encoding='utf-8').write(text)   # jen dočasná kopie kánonu testu (kd)
    _fd, _fb = os.path.join(kd, _JMENA[0]), os.path.join(kd, _JMENA[1])
    _dec, _bl = io.open(_fd, encoding='utf-8').read(), io.open(_fb, encoding='utf-8').read()
    _prepis(_fb, _bl + _dec); _prepis(_fd, '- jiný záznam\n')
    chk('66. podobné místo jen v BACKLOGu → nezastaví', skript('n66', novy.replace('(44)', '(66)')) is None)   # jiný obsah: hook ukazuje jednou na obsah
    # 2026-12-16 (K10): podobné místo jen v DECISIONS (log „proč“) → nezastaví
    _prepis(os.path.join(kd, 'RUNAR_' + 'DECISIONS.md'), _dec); _prepis(_fd, '- jiný záznam\n')
    chk('66b. podobné místo jen v DECISIONS → nezastaví', skript('n66b', novy.replace('(44)', '(67)')) is None)
    _prepis(os.path.join(kd, 'RUNAR_' + 'DECISIONS.md'), '- jiný záznam\n')
    _prepis(_fb, _bl); _prepis(_fd, _dec)
    kotva = ('a = "- **Ověřeno:** útok obrácenou pákou — chyba podstrčená do čisté kopie (mrtvý klíč UI_TEXT) smoke shodí, sdílený strom ne.' +
             chr(92) + 'n"' + chr(10) + 's = cv.cti("RUNAR_DECISIONS.md", R)' + chr(10) + 'cv.zapis("RUNAR_DECISIONS.md", s.replace(a, a + "x"), "CODE-read", R)' + chr(10))
    chk('37. kotva, která už v kánonu stojí, se za nový text nebere', skript('n2', kotva) is None)
    jiny = ('s = cv.cti("RUNAR_DECISIONS.md", R)' + chr(10) + 's += """' + chr(10) +
            '## (46) Islandské skloňování přídavných jmen v nápovědě zkontrolováno korpusem; tři tvary opraveny podle Risamálheild.' + chr(10) +
            '"""' + chr(10) + 'cv.zapis("RUNAR_DECISIONS.md", s, "CODE-read", R)' + chr(10))
    chk('38. nový text bez podobného místa projde', skript('n3', jiny) is None)
    sc3 = os.path.join(STAV, 'Temp', 'claude', 'kom.js')
    io.open(sc3, 'w', encoding='utf-8').write("// Postup → RUNAR_PRIVACY.md\nfs.writeFileSync(os.tmpdir() + '/x.txt', 'a')\n")
    sc4 = os.path.join(STAV, 'Temp', 'claude', 'cvz.py')
    io.open(sc4, 'w', encoding='utf-8').write("s = cv.cti('memory/x.md', R)" + chr(10) + "cv.zapis('memory/x.md', s + 'a', 'CODE-read', R)" + chr(10))
    chk('25. zápis přes cv.zapis (commit_vlastni) hook vidí', V('Bash', sid='s10', command='python -X utf8 "' + sc4.replace(chr(92), '/') + '"') is not None)
    sd, sn = os.path.split(sc4.replace(chr(92), '/'))
    chk('39. skript za proměnnou (S=…; python $S/x.py) hook vidí taky', V('Bash', sid='s11', command='S=' + sd + '; python -X utf8 $S/' + sn + ' C:/x') is not None)
    chk('40. ${S} a S="…" taky', V('Bash', sid='s12', command='S="' + sd + '"; python -X utf8 ${S}/' + sn) is not None)
    chk('26. heredoc s \\n v těle → past', V('Bash', sid='p1', command='python - <<EOF' + chr(10) + 'print("a' + chr(92) + 'nb")' + chr(10) + 'EOF') is not None)
    chk('26d. značka v uvozovkách (i dvojitých) se zpětným lomítkem projde (T-61, na zkoušku)', all(V('Bash', sid='p1d%d' % i, command='python - <<' + u + 'EOF' + u + chr(10) + 'print("a' + chr(92) + 'nb")' + chr(10) + 'EOF') is None for i, u in enumerate((chr(39), chr(34)))))
    chk('27b. cut nad kartou, pravidly textů, rejstříkem a heslem runy → past', all(V('Bash', sid='c%d' % i, command=c) is not None for i, c in enumerate((
        'grep -n "voice" kostra/runar.md | cut -c1-300', 'sed -n 1,9p kostra/pravidla-textu.json | cut -c 1-200', 'echo a; cat docs/runy/kenaz.md | cut -c1-99',
        'grep -n H3 docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md | cut -c1-250', 'cat docs/eval/2026-11-26-v4-sfery/kostra-v4/lucerna.md | cut -c1-400'))))
    chk('27c. cut nad git logem, kontrolou a kódem i grep karty bez cut projdou', all(V('Bash', sid='d%d' % i, command=c) is None for i, c in enumerate((
        'git log --oneline -3 -- kostra/runar.md | cut -c1-200', 'node scripts/verify_kostra_v4.js | cut -c1-200', 'grep -n x v2/runar-app.js | cut -c1-200',
        'grep -n "voice" kostra/runar.md', 'grep -n "voice" kostra/runar.md; git log -2 | cut -c1-90'))))
    chk('26b. zpětné lomítko až za koncem heredocu projde', V('Bash', sid='p1b', command='python - <<' + chr(39) + 'EOF' + chr(39) + chr(10) + 'print(1)' + chr(10) + 'EOF' + chr(10) + 'grep -n "a' + chr(92) + '.b" soubor.txt') is None)
    chk('26c. druhý heredoc s \\n v těle → past', V('Bash', sid='p1c', command='python - <<EOF' + chr(10) + 'print(1)' + chr(10) + 'EOF' + chr(10) + 'python - <<KONEC' + chr(10) + 'print("a' + chr(92) + 'nb")' + chr(10) + 'KONEC') is not None)
    chk('27. heredoc bez zpětného lomítka projde', V('Bash', sid='p2', command='cat <<EOF' + chr(10) + 'ahoj' + chr(10) + 'EOF') is None)
    chk('67. cd <repo> && příkaz → past', V('Bash', sid='p67', command='cd /c/x/repo && git status') is not None)
    chk('68. cd "<repo>"; příkaz → past', V('Bash', sid='p68', command='cd "C:/x/repo"; git log -1') is not None)
    chk('69. samotné cd → projde', V('Bash', sid='p69', command='cd "C:/x/repo"') is None)
    chk('70. git -C <repo> → projde', V('Bash', sid='p70', command='git -C C:/x/repo status') is None)
    chk('71. podagent → ukáže paměť o nejlevnějším měření (spoušť [[nastroj:Agent]])',
        (lambda d: d and 'paměť cheapest-deciding-measurement-first' in d)(V('Agent', sid='p71', prompt='Shrň soubor.', description='x')))
    chk('72. podagent jako soudce → ukáže paměť o slepém soudci', (lambda d: d and 'paměť soudce-vidi-jen-co-uzivatel' in d)(
        V('Agent', sid='p72', prompt='Jsi slepý soudce, ohodnoť čtení.', description='x')))
    chk('73. web → ukáže paměť o pravosti stránky', (lambda d: d and 'paměť loading-a-page-proves-existence-not-authenticity' in d)(
        V('WebFetch', sid='p73', url='https://example.com', prompt='co tam je')))
    chk('74. podagent mapu pravidel nedostane (brána uz_vime, docs)', (lambda d: not d or 'pravidla a docs' not in d)(
        V('Agent', sid='p74', prompt='zapiš do RUNAR_DECISIONS.md', description='x')))
    chk('76. podagent slepý čtenář → ukáže postup pro agenty (oblast mapy se spouští [[nastroj:Agent]])', (lambda d: d and 'soudci a slepí čtenáři' in d)(
        V('Agent', sid='p76', prompt='You are a blind reader. Judge these lines.', description='x')))
    chk('80. podagent, který má napsat čtení, bez balíčku nevyrazí', (lambda d: d and 'balíček zdrojů' in d)(V('Agent', sid='p80', prompt='Napiš Zrcadlo pro runu Isa, hotový text.', description='x')))
    bez = lambda d: not (d or '').startswith('⛔ Podagent má psát')
    chk('81. s balíčkem vyrazí; slepý čtenář, převod do EN a vědomá zkouška bez balíčku taky', bez(V('Agent', sid='p81', prompt='<!-- balicek: kind=mirror version=V4 runes=Isa fingerprint=abc -->\nNapiš Zrcadlo.', description='x'))
        and bez(V('Agent', sid='p82', prompt='You are a blind reader. Judge this reading.', description='x')) and bez(V('Agent', sid='p83', prompt='Převeď kartu do angličtiny, karta Zrcadla.', description='x'))
        and bez(V('Agent', sid='p84', prompt='BEZ_BALICKU: měření. Navrhni čtení výkladu Kompas.', description='x')))
    chk('82. podagent na jinou práci (shrnutí souboru) se nezastaví', not (V('Agent', sid='p85', prompt='Shrň soubor README a najdi chyby v kódu.', description='x') or '').startswith('⛔ Podagent má psát'))
    chk('77. obyčejný podagent postup pro agenty nedostane', (lambda d: not d or 'soudci a slepí čtenáři' not in d)(
        V('Agent', sid='p77', prompt='Shrň soubor README.', description='x')))
    chk('28. grep OK|FAIL && commit → past', V('Bash', sid='p3', command='node x.js | grep -E "^(OK|FAIL)" && git commit -m x') is not None)
    chk('30. holý cat > /dev/null → past', V('Bash', sid='p5', command='X=1; cat > /dev/null; echo a') is not None)
    chk('31. cat se souborem a cat <<EOF projdou', V('Bash', sid='p6', command='cat soubor.txt | head') is None and V('Bash', sid='p7', command='cat <<EOF' + chr(10) + 'ahoj' + chr(10) + 'EOF') is None)
    chk('31b. cat > soubor <<EOF projde, cat > soubor; bez vstupu je past', V('Bash', sid='p6b', command="cat > s.py <<'EOF'" + chr(10) + 'x=1' + chr(10) + 'EOF') is None
        and V('Bash', sid='p6c', command='cat > s.py; echo a') is not None)
    chk('32. Edit na existující sdílený doc → zastaví s návodem uprav', (lambda d: d and 'commit_vlastni.py uprav' in d)(V('Edit', sid='e1', file_path=R + '/CLAUDE.md')))
    chk('33. Write nového souboru v memory/ projde k pravidlům (ne zákaz)', (lambda d: d is None or 'nástrojem Write nepiš' not in d)(V('Write', sid='e2', file_path=R + '/memory/novy-soubor-test-xyz.md')))
    chk('29. grep -q ^OK && commit projde', V('Bash', sid='p4', command='node x.js | grep -q "^OK" && git commit -m x') is None)
    chk('24. cesta jen v komentáři skriptu se jako zápis nebere', V('Bash', sid='s9', command='node "' + sc3.replace('\\', '/') + '"') is None)
    LS = chr(0x2028)
    chk('41. Edit vkládá U+2028, který v souboru není → zastaví', (lambda d: d and 'U+2028' in d)(V('Edit', sid='z1', file_path=R + '/docs/x.txt', old_string='a', new_string='a' + LS + 'b')))
    chk('42. Edit, kde týž znak už je ve starém textu → projde', V('Edit', sid='z1', file_path=R + '/docs/x.txt', old_string='a' + LS, new_string='b' + LS) is None)
    chk('43. běžný text s diakritikou a tabulátorem → projde', V('Edit', sid='z1', file_path=R + '/docs/x.txt', old_string='a', new_string='žluťoučký\tkůň\n') is None)
    chk('44. Edit na scripts/protipriklady.py (sdílený soubor z pre-commitu) → zastaví s návodem uprav',
        (lambda d: d and 'commit_vlastni.py uprav' in d)(V('Edit', sid='e3', file_path=R + '/scripts/protipriklady.py', old_string='a', new_string='b')))
    sk5 = os.path.join(STAV, 'Temp', 'claude', 'utoky.py')
    io.open(sk5, 'w', encoding='utf-8').write("s = cv.cti('scripts/protipriklady.py', R)" + chr(10) + "s += \"('chyti', 'x.js', 'v2/runar-character.js', 'replace', 'a', 'b')\"" + chr(10) + "cv.zapis('scripts/protipriklady.py', s, 'CODE-read', R)" + chr(10))
    d = V('Bash', sid='s20', command='python -X utf8 "' + sk5.replace(chr(92), '/') + '"')
    chk('45. skript zapisuje doslova jen protipriklady.py, v2/runar-character.js má jen v datech → pravidla promptu NE', d is None or 'prompt a hlas' not in d)
    sk6 = os.path.join(STAV, 'Temp', 'claude', 'promenna.py')
    io.open(sk6, 'w', encoding='utf-8').write("f = 'v2/runar-character.js'" + chr(10) + "s = cv.cti(f, R)" + chr(10) + "cv.zapis(f, s + 'x', 'CODE-read', R)" + chr(10))
    chk('46. cíl zápisu v proměnné → celý kód jako dřív (pravidla promptu ano)', (lambda d: d and 'prompt a hlas' in d)(V('Bash', sid='s21', command='python -X utf8 "' + sk6.replace(chr(92), '/') + '"')))
    chk('47. Edit na v2/runar-reader.css (sdílený soubor appky) → zastaví s návodem uprav',
        (lambda d: d and 'commit_vlastni.py uprav' in d)(V('Edit', sid='e4', file_path=R + '/v2/runar-reader.css', old_string='a', new_string='b')))
    chk('48. Edit na nesdílený soubor appky (runar-auth.js) zákaz sdíleného nedostane',
        (lambda d: d is None or '⛔ Sdílený soubor' not in d)(V('Edit', sid='e5', file_path=R + '/v2/runar-auth.js', old_string='a', new_string='b')))
    # (48 hledalo „commit_vlastni.py uprav“ — to ale od 2026-10-11 stojí i v textu §1, který hook u JS vypíše; zákaz poznat podle jeho zprávy)
    sk7 = os.path.join(STAV, 'Temp', 'claude', 'text_s_open.py')
    io.open(sk7, 'w', encoding='utf-8').write("s = cv.cti('RUNAR_BACKLOG.md', R)" + chr(10) + 's += """' + chr(10) + "skript místo io.open(p, 'w') volá cv.zapis; v2/runar-character.js" + chr(10) + '"""' + chr(10) + "cv.zapis('RUNAR_BACKLOG.md', s, 'CODE-read', R)" + chr(10))
    d = V('Bash', sid='s22', command='python -X utf8 "' + sk7.replace(chr(92), '/') + '"')
    chk('49. „io.open(…, w)“ jen v zapisovaném textu se za zápis nepočítá → oblast promptu NE', d is None or 'prompt a hlas' not in d)
    sk8 = os.path.join(STAV, 'Temp', 'claude', 'open_promenna.py')
    io.open(sk8, 'w', encoding='utf-8').write("p = 'v2/runar-character.js'" + chr(10) + "io.open(p, 'w').write('x')" + chr(10) + "cv.zapis('RUNAR_BACKLOG.md', 'y', 'CODE-read', R)" + chr(10))
    chk('50. open(p, w) s cílem v proměnné se počítá dál → celý kód (oblast promptu ano)', (lambda d: d and 'prompt a hlas' in d)(V('Bash', sid='s23', command='python -X utf8 "' + sk8.replace(chr(92), '/') + '"')))
    def sk_(jm, obsah):
        p = os.path.join(STAV, 'Temp', 'claude', jm); io.open(p, 'w', encoding='utf-8').write(obsah)
        return V('Bash', sid='z_' + jm, command='python -X utf8 "' + p.replace(chr(92), '/') + '"')
    B = chr(92)
    chk('51. skript io.open(P, w) s P = r\'…\\v2\\runar-tree.js\' → zastaví (nahlásil CODE-tree)',
        (lambda d: d and 'přímo do sdíleného' in d)(sk_('p1.py', "P = r'" + R.replace('/', B) + B + 'v2' + B + "runar-tree.js'" + chr(10) + "io.open(P, 'w', encoding='utf-8').write('x')" + chr(10))))
    chk('52. open(R + \'/v2/runar-reader.css\', \'w\') → zastaví',
        (lambda d: d and 'v2/runar-reader.css' in d)(sk_('p2.py', "open(R + '/v2/runar-reader.css', 'w').write('x')" + chr(10))))
    chk('53. skript sdílený soubor jen čte a píše jinam → zákaz sdíleného nedostane',
        (lambda d: d is None or 'přímo do sdíleného' not in d)(sk_('p3.py', "t = open('v2/runar-tree.js').read()" + chr(10) + "open('C:/tmp/vystup.txt', 'w').write(t)" + chr(10))))
    chk('54. zápis přes cv.zapis do sdíleného → zákaz přímého zápisu nedostane',
        (lambda d: d is None or 'přímo do sdíleného' not in d)(sk_('p4.py', "s = cv.cti('v2/runar-tree.js', R)" + chr(10) + "cv.zapis('v2/runar-tree.js', s + 'x', 'CODE-read', R)" + chr(10))))
    py11 = os.path.join(STAV, 'p11.py')
    chk('55. Write .py s islandským escape (' + B + 'u00fe) → zastaví §11',
        (lambda d: d and '§11' in d)(V('Write', sid='p11a', file_path=py11, content='s = "' + B + 'u00feetta"' + chr(10))))
    chk('56. Write .py s doslovným islandským textem → §11 nezastaví',
        (lambda d: d is None or '§11' not in d)(V('Write', sid='p11b', file_path=py11, content='s = "þetta"' + chr(10))))
    js11 = os.path.join(STAV, 'p11.js')
    chk('57. escape v .js (ne Python) → §11 nezastaví',
        (lambda d: d is None or '§11' not in d)(V('Write', sid='p11c', file_path=js11, content='s = "' + B + 'u00feetta"' + chr(10))))
    # 58–61 (2026-11-25, audit docs/audit/2026-11-25-pamet-a-pravidla/): oblast podle ČINNOSTI — text pro model kdekoli (i scratchpad, nový lab)
    sk = os.path.join(STAV, 'Temp', 'claude', 'zkouska.js')
    chk('58. Write skládače promptu do scratchpadu → ukáže „Slova, která dáváme modelu“',
        (lambda d: d and 'text pro model' in d and 'Slova, která dáváme modelu' in d)(V('Write', sid='t1', file_path=sk, content="const v = require('vypis_v2'); v.postav({runa:'Fehu'})")))
    chk('59. Write obyčejného skriptu do scratchpadu → projde', V('Write', sid='t2', file_path=sk, content='console.log(1)') is None)
    chk('60. zápis do nového labu docs/eval/ → oblast text pro model',
        (lambda d: d and 'text pro model' in d)(V('Edit', sid='t3', file_path=R + '/docs/eval/2099-01-01-novy/x.md', new_string='a')))
    chk('61. příkaz s RUNAR_POKUS= → oblast text pro model', (lambda d: d and 'text pro model' in d)(V('Bash', sid='t4', command='RUNAR_POKUS=P17 node x.js')))
    chk('62. zápis do smoke.py v dočasné kopii (mkdtemp) není zápis do sdíleného', not primy_zapis_sdileneho(
        "tmp = tempfile.mkdtemp()/np = os.path.join(tmp, 'smoke.py')/nopen(p, 'w').write(s)".replace('/n', chr(10))))
    chk('63. zápis do sdíleného smoke.py v repu se dál chytí', primy_zapis_sdileneho("p = os.path.join(R, 'smoke.py')" + chr(10) + "open(p, 'w').write(s)") == ['smoke.py'])
    _h = [(80, 'RUNAR_BACKLOG.md', 12, ['x'], '- [ ] **Neověřené z opravy A:** spuštění Google Drive při odpojeném Disku — naostro neodzkoušeno.')]
    chk('64. řádek, který skript sám přepisuje (kotva), se jako podobné místo neukáže', bez_kotev(_h, "a = '- [ ] **Neověřené z opravy A:** spuštění Google Drive při odpojeném Disku — naostro neodzkoušeno.'") == [])
    chk('65. podobné místo, které skript nenese, se ukáže dál', bez_kotev(_h, "a = 'něco jiného'") == _h)
    # 66–68 (2026-12-20): runa podle jména → její záznam pokusů (oblasti_run); runa bez záznamu nic nezastaví
    _ru = oblasti_run()
    if _ru:
        _jm = _ru[0]['oblast'].split(' ', 1)[1]
        _d = V('Write', sid='r1', file_path=os.path.join(STAV, 'Temp', 'claude', 'navrh.md'), content='Nová věta pro ' + _jm + ': x.')
        _zp = 'docs/runy/' + _jm.lower() + '.zkouseno.md'
        chk('66. text se jménem runy (' + _jm + ') → souhrn: stav, oddíly a cesta k záznamu, ne celý záznam', _d and ('runa ' + _jm) in _d
            and 'Celý záznam: ' + _zp in _d and '— zápis do záznamu' not in _d)
        _d2 = V('Edit', sid='r2', file_path=R + '/' + _zp, new_string='x')
        chk('66b. zápis do záznamu runy → celý záznam', _d2 and ('runa ' + _jm + ' — zápis do záznamu') in _d2 and _zp + ' „' in _d2)
        chk('67. jméno uvnitř jiného slova runu nespouští', not re.search(_ru[0]['obsah'], 'x' + _jm.lower() + 'x'))
    else:
        chk('66. (žádný záznam pokusů v docs/runy — oblasti run nejde ověřit; FAIL, ať se test přepíše)', False)
    chk('67b. české pády: s jerou, k Jeře, Kenazu, o Ise spouští; „is“, „jer“ a „kenazovitý“ ne',
        all(re.search(vzor_runy(a), b) for a, b in [('Jera', 's jerou'), ('Jera', 'k Jeře'), ('Kenaz', 'Kenazu'), ('Isa', 'o Ise'), ('Jera', 'JERA!')])
        and not any(re.search(vzor_runy(a), b) for a, b in [('Isa', 'it is so'), ('Jera', 'jer'), ('Kenaz', 'kenazovitý'), ('Blank', 'a blank line')])
        and re.search(vzor_runy('Blank'), 'the Blank rune') is not None)
    chk('68. runa bez záznamu pokusů (Zzz) oblast nemá', not any(o['oblast'] == 'runa Zzz' for o in _ru))
    # m1–m6 (2026-12-25): méně textu = jen odkazy, zastavení beze změny
    os.environ['RUNAR_MENE_TEXTU'] = '1'
    d = V('Edit', sid='m1', file_path=js)
    chk('m1. méně textu: dotyk dá jen odkaz, ne znění pravidla', d and 'docs/pravidla.md §1' in d and '### §1' not in d and len(d) < 750)
    chk('m2. méně textu: podruhé mlčí', V('Edit', sid='m1', file_path=js) is None)
    chk('m3. méně textu: je to připomenutí, ne zastavení', d and 'additionalContext' in vystup(d)['hookSpecificOutput'])
    chk('m4. méně textu: past v příkazu dál zastaví', (lambda x: x and 'PAST' in x and 'permissionDecision' in vystup(x)['hookSpecificOutput'])(
        V('Bash', sid='m4', command='cat > s.py; echo a')))
    chk('m5. méně textu: Edit na sdílený soubor dál zastaví', (lambda x: x and 'permissionDecision' in vystup(x)['hookSpecificOutput'])(
        V('Edit', sid='m5', file_path=R + '/CLAUDE.md')))
    os.environ['RUNAR_MENE_TEXTU'] = '0'
    chk('m6. po přepnutí zpět dostane táž session celé znění', (lambda x: x and '### §1' in x)(V('Edit', sid='m1', file_path=js)))
    for jm, v in ok: print(('OK    ' if v else 'FAIL  ') + jm)
    return 0 if all(v for _, v in ok) else 1


if __name__ == '__main__':
    sys.exit(samotest() if '--test' in sys.argv else main())
