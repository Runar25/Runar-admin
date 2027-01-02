# -*- coding: utf-8 -*-
# utoky_github.py — zkoušení kontrol (scripts/protipriklady.py) na strojích GitHubu, po nahrání; tady se vybírá, co pustit, a čte výsledek.
#
# Proč (CODE-tune 2027-01-01, owner „co se deje v pozadi? proc to tak trva. jak to urzchlyt?“ a k T-62 „přesuň zkoušení kontrol až za nahrání“):
# z 39 minut nahrávání bylo 32 zkoušení kontrol na ownerově počítači, po dvou prohlížečích. Zkouší se tím kontroly, ne appka; appku před
# nahráním dál hlídá celý smoke. Repo je veřejné, stroje GitHubu jsou pro něj zdarma a běží jich až 20 naráz. Po převodu repa na soukromé
# (BACKLOG) je zdarma 2 000 minut měsíčně a stroj s Windows se počítá dvakrát: tehdy to přepočítat, nebo pouštět zkoušky zase tady.
#  · Pouští se útoky, u kterých se od posledního dokončeného běhu změnila kontrola, cílový soubor, útok sám nebo nástroj (totéž pravidlo jako
#    klic() v protipriklady.py); jednou denně v noci všechny, i ty, jejichž kontrola stojí na souboru, který klíč nevidí.
#  · Kontroly, které v tom běhu nesedely, se pustí znovu s každým dalším nahráním, dokud neprojdou. Do 2027-01-01 večer platil za základ jen
#    zelený běh: jedna nestálá zkouška pak pouštěla všech 742 i po změně jediného dokumentu. Nejde-li z běhu poznat, co nesedělo, základ to není.
#  · JEN_DOMA: kontroly, které potřebují něco z tohohle počítače; pustí je nahraj.py po nahrání.
#  · Kdo nahrává přes nahraj.py, dočká se výsledku tam. Ostatním ho řekne smoke; nález starší než DLUH_H hodin nahrávání zastaví.
# Zásady: stroj dostane jen veřejný obsah repa a žádný klíč. Výsledek se čte z veřejného API (60 dotazů za hodinu pro celý počítač, první běh
# je vyčerpal): proto jeden souhrn všech strojů (--souhrn) a řídké dotazy.
#   python -X utf8 scripts/utils/utoky_github.py --stav            poslední běhy a co nesedí
#   python -X utf8 scripts/utils/utoky_github.py --cekej <sha>     počká na běh, ve kterém commit je (nahraj.py)
#   python -X utf8 scripts/utils/utoky_github.py --dluh            pro smoke
#   python -X utf8 scripts/utils/utoky_github.py --prohlizece      poslední běh appky v jádru Safari a ve Firefoxu (týdenní úklid; nahrávání nezastavuje)
#   python -X utf8 scripts/utils/utoky_github.py --vyber | --pust 1,2,3 | --souhrn     jen na GitHubu (.github/workflows/zkousky-kontrol.yml)
#   python -X utf8 scripts/utils/utoky_github.py --test            samotest (smoke přes verify_rychle_kontroly.py)
# Kdyby GitHub nešel: python -X utf8 scripts/protipriklady.py pustí změněné útoky tady jako dřív.
import datetime, hashlib, http.client, importlib.util, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))).replace('\\', '/')
ENV = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}
API = 'https://api.github.com/repos/runar25/Runar-admin/actions/'
BEH = 'zkousky-kontrol.yml'
BEH_PROHL = 'jine-prohlizece.yml'   # appka v jádru Safari a ve Firefoxu (T-59, 2027-01-02)
STROJU, NARAZ = 16, 2        # z 20 strojů účtu zbývají 4 na vydání appky
PROHLIZEC = re.compile(r'chrome|appka_situace|prohlizec', re.I)
VAHA_P, VAHA_B, VAHA_START = 25, 2, 45   # s: útok s prohlížečem, bez něj, první běh kontroly na čisté kopii
DLUH_H = 24
SDILENE = os.path.join(tempfile.gettempdir(), 'runar-zkousky-behy.json')
KLICE = ('id', 'head_sha', 'event', 'status', 'conclusion', 'created_at', 'updated_at', 'html_url')
JEN_DOMA = {'verify_samotesty.py': 'pouští i GreynirCorrect (islandština), který je jen tady',
            'verify_doc_links.js': 'docy smí odkazovat i na soubory, které v gitu schválně nejsou (nastavení, rozdělané skripty)'}


def git(*a, **kw):
    return subprocess.run(['git', '-C', ROOT] + list(a), capture_output=True, text=True, encoding='utf-8', errors='replace', env=ENV, **kw)


def pis(*a): print(*a, flush=True)


def api(cesta):
    hl = {'User-Agent': 'runar-zkousky', 'Accept': 'application/vnd.github+json'}
    if os.environ.get('GITHUB_TOKEN'): hl['Authorization'] = 'Bearer ' + os.environ['GITHUB_TOKEN']   # na GitHubu: jen čtení tohoto repa
    for pokus in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(cesta if cesta.startswith('https') else API + cesta, headers=hl), timeout=30) as r:
                return json.loads(r.read().decode('utf-8'))
        except http.client.IncompleteRead as e:   # odpověď se cestou utrhla (2027-01-02: --stav skončil výpisem chyby); jako výpadek sítě ji znají volající
            if pokus == 2: raise urllib.error.URLError('odpověď GitHubu se utrhla') from e
            time.sleep(2)


def behy(stari=170, co=BEH):
    """Poslední běhy. Tady se odpověď sdílí mezi všemi čekajícími (soubor v Temp): 2027-01-02 čekalo víc nahrávání naráz a 60 dotazů za hodinu došlo."""
    kam = SDILENE if co == BEH else SDILENE + '.' + co
    if not os.environ.get('GITHUB_TOKEN'):
        try:
            if 0 <= time.time() - os.path.getmtime(kam) < stari:
                with open(kam, encoding='utf-8') as f: return json.load(f)
        except (OSError, ValueError): pass
    b = api('workflows/%s/runs?branch=main&per_page=30' % co)['workflow_runs']
    if not os.environ.get('GITHUB_TOKEN'):
        try:
            tmp = kam + '.' + str(os.getpid())
            with open(tmp, 'w', encoding='utf-8') as f: json.dump([{k: x[k] for k in KLICE} for x in b], f)
            os.replace(tmp, kam)   # celý soubor naráz, čte ho i někdo jiný
        except OSError: pass
    return b


# ── výběr (na GitHubu) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
def nacti(text):
    """PRIPADY z textu protipriklady.py (používá jména jako APP, proto se modul opravdu načte) a otisk nástroje bez seznamu."""
    d = tempfile.mkdtemp(prefix='utoky-'); p = d + '/protipriklady_x.py'
    with open(p, 'w', encoding='utf-8', newline='\n') as f: f.write(text)
    spec = importlib.util.spec_from_file_location('protipriklady_x' + str(time.time_ns()), p)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    ja = hashlib.sha256(re.sub(r'\nPRIPADY = \[.*?\n\]\n', '\nPRIPADY = []\n', text, count=1, flags=re.S).encode('utf-8')).hexdigest()
    return [tuple(x) for x in m.PRIPADY], ja


def strom(rev):
    r = git('ls-tree', '-r', '-z', rev)
    return {x.split('\t', 1)[1]: x.split()[2] for x in r.stdout.split('\0') if '\t' in x} if r.returncode == 0 else None


def zmenene(nove, ja, soubory, stare, ja_s, soubory_s):
    """Čísla útoků, které se od základu změnily. Základ bez údajů = všechny."""
    if not soubory_s or ja != ja_s: return list(range(len(nove)))
    znam = set(stare)
    jiny = lambda f: soubory.get(f) != soubory_s.get(f)
    return [i for i, p in enumerate(nove) if p not in znam or jiny('scripts/' + p[1]) or jiny(p[2])]


# Vteřin na jeden útok změřeno na strojích GitHubu (2027-01-01, běh 53207009356): bez toho měl jeden stroj práci na 2 minuty a jiný přes 18.
TEZKE = {'verify_neztratit.js': 80, 'verify_cekani.js': 75, 'verify_telefon.js': 55, 'verify_citelnost.js': 55, 'verify_pohyb.js': 45}


def rozdel(utoky, prohlizec, stroju):
    """[(číslo, kontrola)] → skupiny pro stroje. Útoky na tutéž kontrolu drží u sebe (první běh na čisté kopii je jen jednou), velkou kontrolu rozdělí."""
    vaha = lambda k: TEZKE[k] if k in TEZKE else VAHA_P if prohlizec(k) else VAHA_B
    start = lambda k: TEZKE[k] if k in TEZKE else VAHA_START if prohlizec(k) else VAHA_B
    podle = {}
    for i, k in utoky: podle.setdefault(k, []).append(i)
    cil = max(180, sum(start(k) + len(v) * vaha(k) for k, v in podle.items()) / max(1, stroju) * 1.1)
    kusy = []
    for k, v in podle.items():
        po = max(1, int((cil - start(k)) // vaha(k)))
        kusy += [(start(k) + len(v[j:j + po]) * vaha(k), v[j:j + po]) for j in range(0, len(v), po)]
    stroje = [[0, []] for _ in range(min(stroju, max(1, len(kusy))))]
    for w, v in sorted(kusy, key=lambda x: -x[0]):
        s = min(stroje, key=lambda x: x[0]); s[0] += w; s[1] += v
    return [s[1] for s in stroje if s[1]]


def nesedly(radky):
    """Jména kontrol z chyb běhu; None = aspoň jedna chyba jméno nemá (stroj bez výsledku), běh nemůže být základ."""
    m = [re.match(r'FAIL  (verify_[a-z0-9_]+\.(?:js|py))', r) for r in radky]
    return {x.group(1) for x in m} if m and all(m) else None


def najdi_zaklad(b, predek, chyby_behu):
    """(commit, kontroly k opakování) nejnovějšího dokončeného běhu, který jde použít; (None, set()) = pustit všechny."""
    for x in b:
        if x['status'] != 'completed' or x['conclusion'] not in ('success', 'failure') or not predek(x['head_sha']): continue
        if x['conclusion'] == 'success': return x['head_sha'], set()
        n = nesedly(chyby_behu(x))
        if n: return x['head_sha'], n
    return None, set()


def vyber():
    cti = lambda rev: git('show', rev + ':scripts/protipriklady.py').stdout
    nove, ja = nacti(cti('HEAD')); zaklad, znovu = None, set()
    if os.environ.get('UDALOST') == 'push':
        try:
            zaklad, znovu = najdi_zaklad(behy(), lambda h: git('merge-base', '--is-ancestor', h, 'HEAD').returncode == 0, chyby)
        except (OSError, ValueError, KeyError) as e:
            pis('::notice::základ nezjištěn (%s), pouštím všechny' % e)
    stare, ja_s, soubory_s = [], '', None
    if zaklad:
        stare, ja_s = nacti(cti(zaklad)); soubory_s = strom(zaklad)
    co = sorted(set(zmenene(nove, ja, strom('HEAD'), stare, ja_s, soubory_s)) | {i for i, p in enumerate(nove) if p[1] in znovu})
    def prohlizec(k):
        with open(ROOT + '/scripts/' + k, encoding='utf-8') as f: return bool(PROHLIZEC.search(f.read()))
    co = [i for i in co if nove[i][1] not in JEN_DOMA]
    skupiny = rozdel([(i, nove[i][1]) for i in co], prohlizec, STROJU)
    pis('::notice::zkoušky kontrol: %d z %d útoků na %d strojích, základ %s%s' % (len(co), len(nove), len(skupiny), (zaklad or 'žádný')[:7], ', znovu ' + ', '.join(sorted(znovu)) if znovu else ''))
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as f:
        f.write('pocet=%d\nskupiny=%s\n' % (len(co), json.dumps([{'n': n + 1, 'utoky': ','.join(map(str, s))} for n, s in enumerate(skupiny)])))
    return 0


def pust(seznam):
    """Jeden stroj: NARAZ dávek vedle sebe, po kontrolách. Chybějící výsledek je taky chyba."""
    sys.path.insert(0, ROOT + '/scripts')
    import protipriklady as P
    cisla = [int(x) for x in seznam.split(',')]
    davky = rozdel([(i, P.PRIPADY[i][1]) for i in cisla], lambda k: bool(PROHLIZEC.search(open(ROOT + '/scripts/' + k, encoding='utf-8').read())), NARAZ)
    def davka(c):
        r = subprocess.run([sys.executable, '-X', 'utf8', ROOT + '/scripts/protipriklady.py', '--davka=' + ','.join(map(str, c))],
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        pis(r.stdout, r.stderr[-2000:]); return zhodnot(c, r.stdout, r.returncode, r.stderr)
    def jedna(x):
        time.sleep(x[0] * 2)   # git worktree add ne ve stejnou chvíli
        t = time.time(); return x[1], davka(x[1]), time.time() - t
    with ThreadPoolExecutor(NARAZ) as ex: v = list(ex.map(jedna, enumerate(davky)))
    # Cizí stroj je jednou rychlejší, jednou pomalejší (první běh: probliknutí tlačítka zkouška nestihla zahlédnout). Co nesedělo, zkusí se ještě
    # jednou o samotě; teprve druhá chyba platí. Kolik se jich opravilo samo, je v hlášce.
    zle, podruhe = [], 0
    for c, chyb, _ in v:
        if not chyb: continue
        kont = {m.group(1) for m in (re.match(r'FAIL  (verify_[a-z0-9_]+\.(?:js|py))', z) for z in chyb) if m}
        znovu = [i for i in c if P.PRIPADY[i][1] in kont] or c
        z2 = davka(znovu); zle += z2; podruhe += len(chyb) - min(len(chyb), len(z2))
    chyba_ven(zle)
    pis('::notice::%d útoků, chyb %d, na druhý pokus %d · %s' % (len(cisla), len(zle), podruhe, ' + '.join('%d s' % s for _, _, s in v)))
    return 1 if zle else 0


def chyba_ven(zle):
    """Všechno jednou hláškou: GitHub ukáže z jednoho kroku nejvýš deset."""
    if zle: pis('::error::' + '\n'.join(slouc(zle)).replace('%', '%25').replace('\r', '').replace('\n', '%0A'))


def slouc(zle):
    ven = {}
    for z in zle: ven[z[:900]] = ven.get(z[:900], 0) + 1
    return [z + (' (%d útoků)' % n if n > 1 else '') for z, n in ven.items()]


def hlasky(job):
    return [x['message'] for x in api(job['check_run_url'] + '/annotations') if x['annotation_level'] == 'failure']


def souhrn():
    """Poslední krok běhu: chyby všech strojů do jedné hlášky, kterou si počítače přečtou jedním dotazem."""
    ven = []
    for j in api('runs/%s/jobs?per_page=100' % os.environ['GITHUB_RUN_ID'])['jobs']:
        if not j['name'].startswith('stroj') or j['conclusion'] == 'success': continue
        moje = [l for m in hlasky(j) for l in m.split('\n') if l.startswith('FAIL')]
        ven += moje or ['FAIL  %s skončil bez výsledku (%s)' % (j['name'], j['conclusion'])]
    chyba_ven(ven); return 1 if ven else 0


def zhodnot(cisla, vypis, kod, chyba=''):
    radky = vypis.split('\n')
    ok = [l for l in radky if l.startswith('  ok ')]
    zle = [l for l in radky if l.startswith('FAIL') and not l.startswith('FAIL  protipříklady:')]
    if len(ok) + len(zle) != len(cisla) or (kod == 0) != (not zle):
        zle.append('FAIL  dávka %s: %d výsledků z %d, exit %s — %s' % (cisla[:5], len(ok) + len(zle), len(cisla), kod, (chyba or vypis).strip()[-300:].replace('\n', ' ')))
    return zle


# ── výsledek (tady) ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def chyby(beh):
    prac = [j for j in api('runs/%d/jobs?per_page=100' % beh['id'])['jobs'] if j['conclusion'] not in ('success', 'skipped', None)]
    s = next((j for j in prac if j['name'] == 'souhrn'), None)
    return [l for m in hlasky(s) for l in m.split('\n') if l.startswith('FAIL')] if s else [j['name'] + ': ' + j['conclusion'] for j in prac]


def stari_dluhu(b, ted):
    """Hodiny od prvního červeného běhu po posledním zeleném; None = poslední dokončený běh nesedí jen kvůli ničemu (zelený, zrušený, žádný)."""
    hotove = [x for x in b if x['status'] == 'completed' and x['conclusion'] in ('success', 'failure', 'timed_out', 'startup_failure')]
    if not hotove or hotove[0]['conclusion'] == 'success': return None
    cervene = []
    for x in hotove:
        if x['conclusion'] == 'success': break
        cervene.append(x)
    kdy = datetime.datetime.strptime(cervene[-1]['created_at'], '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc)
    return (ted - kdy).total_seconds() / 3600


def prohlizece(stari=170):
    """(řádek, chyby) posledního doběhlého běhu appky v jiných prohlížečích; zrušený se přeskočí."""
    hotove = [x for x in behy(stari, BEH_PROHL) if x['status'] == 'completed' and x['conclusion'] not in ('cancelled', 'skipped')]
    if not hotove: return '❔ appka v Safari a Firefoxu: na GitHubu ještě nedoběhla', []
    x = hotove[0]
    if x['conclusion'] == 'success': return 'OK    appka v Safari a Firefoxu: %s, %s prošla' % (x['created_at'][:10], x['head_sha'][:7]), []
    zle = [l for j in api('runs/%d/jobs?per_page=100' % x['id'])['jobs'] if j['conclusion'] not in ('success', 'skipped', None)
           for l in [j['name'] + ' (' + str(j['conclusion']) + ')'] + [r for m in hlasky(j) for r in m.split('\n') if r.startswith('FAIL')]]
    return '⚠ appka v Safari a Firefoxu nesedí: %s · %s' % (x['head_sha'][:7], x['html_url']), zle


def prohlizece_ven():
    try: radek, zle = prohlizece()
    except (OSError, ValueError, KeyError) as e: pis('❔ appka v Safari a Firefoxu: GitHub teď neodpoví (%s)' % str(e)[:80]); return 3
    for z in zle: pis('   ' + z[:900])
    pis(radek); return 1 if zle else 0


def dluh():
    """Řádek pro smoke. Nedostupný GitHub nahrávání nezastaví (§24: nevím není chyba)."""
    try:
        b = behy(900); h = stari_dluhu(b, datetime.datetime.now(datetime.timezone.utc))
        try: p = prohlizece(900); p = '' if p[0].startswith('OK') else ' · ' + p[0]
        except (OSError, ValueError, KeyError): p = ''
        if h is None: pis('OK    zkoušky kontrol na GitHubu: nic nevyřešeného' + p); return 0
        posledni = next(x for x in b if x['status'] == 'completed' and x['conclusion'] not in ('success', 'cancelled', 'skipped'))
        for z in chyby(posledni)[:8]: pis('  ' + z[:400])
        pis(('FAIL' if h > DLUH_H else 'OK  ') + '  zkoušky kontrol na GitHubu: nesedí %d h (zastavuje po %d h) — oprav kontrolu nebo útok v scripts/protipriklady.py · %s' % (h, DLUH_H, posledni['html_url']))
        return 1 if h > DLUH_H else 0
    except (OSError, ValueError, KeyError) as e:
        pis('OK    zkoušky kontrol na GitHubu: teď nejde zjistit (%s)' % str(e)[:80]); return 0


def cekej(sha, minut=60, start=15, kazdych=180):
    """0 = prošly, 1 = nesedí, 3 = nevím (běh nezačal, GitHub nejde)."""
    t0 = time.time(); videl = False
    while time.time() - t0 < minut * 60:
        try:
            # běh s tímhle commitem nebo novějším, který ho v sobě má; zrušený nahradil ten novější
            kand = [x for x in reversed(behy()) if x['conclusion'] != 'cancelled' and x['event'] == 'push' and obsahuje(x['head_sha'], sha)]
            if kand:
                videl = True; b = next((x for x in kand if x['status'] == 'completed'), None)
                if b:
                    zle = [] if b['conclusion'] == 'success' else chyby(b) or [str(b['conclusion'])]
                    for z in zle: pis('   ' + z[:900])
                    pis(('❌ ZKOUŠKY KONTROL NESEDÍ: %d · ' % len(zle) if zle else '✅ ZKOUŠKY KONTROL PROŠLY · ') + '%d min · %s' % ((time.time() - t0) / 60, b['html_url']))
                    return 1 if zle else 0
        except (OSError, ValueError, KeyError): pass   # výpadek sítě nebo vyčerpané dotazy: zkusit za chvíli
        if not videl and time.time() - t0 > start * 60: break
        time.sleep(kazdych)
    pis('❔ ZKOUŠKY KONTROL: %s. Stav: utoky_github.py --stav; tady je pustí scripts/protipriklady.py' % ('nedoběhly do %d min' % minut if videl else 'GitHub je nespustil'))
    return 3


def obsahuje(head, sha):
    if head == sha: return True
    if git('cat-file', '-e', head + '^{commit}').returncode: git('fetch', '-q', 'origin')
    return git('merge-base', '--is-ancestor', sha, head).returncode == 0


def stav():
    try: b = behy()
    except (OSError, ValueError, KeyError) as e:
        pis('❔ GitHub teď neodpoví (%s). Bez přihlášení pustí 60 dotazů za hodinu z celého počítače; zkus to později.' % str(e)[:80]); return 3
    for x in b[:10]:
        d = lambda k: datetime.datetime.strptime(x[k], '%Y-%m-%dT%H:%M:%SZ')
        pis(x['created_at'][:16].replace('T', ' '), x['head_sha'][:7], x['event'], x['conclusion'] or x['status'], '%d min' % ((d('updated_at') - d('created_at')).total_seconds() / 60))
    if b and b[0]['conclusion'] == 'failure':
        for z in chyby(b[0]): pis('   ' + z[:900])
    return 0


def samotest():
    zle = []
    def chci(co, je): zle.append(co) if not je else None
    A, B, C = ('chyti', 'a.js', 'v2/x', 'replace', '1', '2'), ('chyti', 'b.js', 'v2/y', 'replace', '1', '2'), ('chyti', 'b.js', 'v2/x', 'append', '', '2')
    s = {'scripts/a.js': '1', 'scripts/b.js': '1', 'v2/x': '1', 'v2/y': '1'}
    z = lambda nove, ted, ja='n': zmenene(nove, ja, ted, [A, B, C], 'n', s)
    chci('beze změny nic', z([A, B, C], dict(s)) == [])
    chci('změněný soubor appky pustí své útoky', z([A, B, C], dict(s, **{'v2/x': '2'})) == [0, 2])
    chci('změněná kontrola pustí své útoky', z([A, B, C], dict(s, **{'scripts/b.js': '2'})) == [1, 2])
    chci('nový útok', z([A, B, C, A[:5] + ('3',)], dict(s)) == [3])
    chci('změněný nástroj pustí všechny', z([A, B, C], dict(s), 'jiny') == [0, 1, 2])
    chci('bez základu všechny', zmenene([A, B], 'n', s, [], '', None) == [0, 1])
    u = [(i, 'p%d.js' % (i % 7) if i < 200 else 'r.js') for i in range(300)]
    g = rozdel(u, lambda k: k != 'r.js', 16)
    chci('každý útok právě na jednom stroji', sorted(i for x in g for i in x) == list(range(300)) and len(g) <= 16)
    chci('žádné útoky = žádný stroj', rozdel([], lambda k: True, 16) == [])
    chci('dávka bez výsledku je chyba', len(zhodnot([1, 2], '  ok   x\n', 0)) == 1 and zhodnot([1], '  ok   x\n', 0) == [] and len(zhodnot([1], 'FAIL  y\n', 1)) == 1)
    ted = datetime.datetime(2027, 1, 3, tzinfo=datetime.timezone.utc)
    b = lambda c, kdy, st='completed': {'status': st, 'conclusion': c, 'created_at': kdy + 'T00:00:00Z'}
    f = lambda c, sha: dict(b(c, '2027-01-02'), head_sha=sha)
    L = {'c1': ['FAIL  verify_x.js: už na čisté kopii'], 'c2': ['FAIL  stroj 3 skončil bez výsledku (failure)'], 'c3': []}
    zk = lambda behu: najdi_zaklad(behu, lambda h: h != 'cizi', lambda x: L[x['head_sha']])
    chci('červený běh je základ a jeho kontroly se opakují', zk([f('cancelled', 'z'), f('failure', 'c1'), f('success', 'z1')]) == ('c1', {'verify_x.js'}))
    chci('červený běh bez jmen kontrol se přeskočí', zk([f('failure', 'c2'), f('failure', 'c3'), f('success', 'z1')]) == ('z1', set()) and zk([f('failure', 'c2')]) == (None, set()))
    chci('cizí větev není základ', zk([f('success', 'cizi')]) == (None, set()))
    global SDILENE, api
    puv, dotazu = (SDILENE, api), []
    SDILENE = tempfile.mkdtemp(prefix='utoky-') + '/b.json'
    api = lambda c: dotazu.append(c) or {'workflow_runs': [dict.fromkeys(KLICE, 1)]}
    klic = os.environ.pop('GITHUB_TOKEN', None)
    prvni, druhy = behy(), behy(); os.utime(SDILENE, (1, 1)); behy()
    SDILENE, api = puv
    if klic: os.environ['GITHUB_TOKEN'] = klic
    puv2 = api, globals()['behy'], globals()['hlasky']
    globals()['behy'] = lambda stari, co: [dict(f('cancelled', 'x'), id=1, html_url='u'), dict(f('failure', 'abcdefgh'), id=2, html_url='u')]
    globals()['hlasky'] = lambda j: ['FAIL  webkit verify_x.js\nvýpis']
    api = lambda c: {'jobs': [{'name': 'webkit', 'conclusion': 'failure'}, {'name': 'firefox', 'conclusion': 'success'}]}
    chci('appka v jiném prohlížeči: zrušený běh se přeskočí, chyba se vypíše', prohlizece() == ('⚠ appka v Safari a Firefoxu nesedí: abcdefg · u', ['webkit (failure)', 'FAIL  webkit verify_x.js']))
    api, globals()['behy'], globals()['hlasky'] = puv2
    chci('čekající sdílejí odpověď, stará se nebere', prvni == druhy and len(dotazu) == 2)
    chci('stejná chyba jednou s počtem', slouc(['FAIL a', 'FAIL a', 'FAIL b']) == ['FAIL a (2 útoků)', 'FAIL b'])
    chci('zelený poslední běh = bez dluhu', stari_dluhu([b('success', '2027-01-02'), b('failure', '2027-01-01')], ted) is None)
    chci('dluh se počítá od prvního červeného', stari_dluhu([b(None, '2027-01-03', 'in_progress'), b('failure', '2027-01-02'), b('failure', '2027-01-01'), b('success', '2026-12-31')], ted) == 48)
    for x in zle: pis('FAIL  utoky_github.py: ' + x)
    if not zle: pis('OK    utoky_github.py: výběr změněných útoků, rozdělení na stroje, chybějící výsledek a dluh')
    return 1 if zle else 0


if __name__ == '__main__':
    a = sys.argv[1:]
    if a == ['--prohlizece']: sys.exit(prohlizece_ven())
    if a == ['--test']: sys.exit(samotest())
    if a == ['--vyber']: sys.exit(vyber())
    if a == ['--dluh']: sys.exit(dluh())
    if a == ['--souhrn']: sys.exit(souhrn())
    if a == ['--stav']: sys.exit(stav())
    if len(a) == 2 and a[0] == '--pust': sys.exit(pust(a[1]))
    if len(a) == 2 and a[0] == '--cekej': sys.exit(cekej(git('rev-parse', a[1]).stdout.strip()))
    pis('utoky_github.py umí: --stav · --cekej <sha> · --dluh · --prohlizece · --vyber · --pust 1,2 · --souhrn · --test'); sys.exit(2)
