# -*- coding: utf-8 -*-
# nahraj.py — nahraje hotové commity na server: rychlé kontroly → útoky na změněné kontroly → push. Skončí první chybou a řekne proč.
#
# Proč (CODE-tune 2027-01-01, owner „projdi ty ukoly ktere ti spadly, nedokoncili se … jak to? co zmenit?“): od 2026-12-30 skončilo 17 úloh na
# pozadí jako „failed“. Pět z nich přitom nahrálo (pre-push pošle otestovaný commit sám a původní push schválně vrátí chybu), sedm stála jedna
# zkouška, o které se vědělo až po doběhnutí všech ostatních (34 minut až 3 hodiny), a vadu v zápisu našel smoke až po nich.
#  · Výsledek = je commit na serveru? Návratový kód `git push` se nebere.
#  · Napřed kontroly bez prohlížeče (půl minuty), pak útoky: nejdřív na kontroly změněné v těchhle commitech, tam vada bývá.
#  · Po první chybě se další dávka nepustí; rozběhnuté doběhnou (jejich výsledky se uloží) a chyba je vypsaná hned.
#  · Všechno běží z kopie daného commitu: ve sdíleném stromě jde mezitím psát i commitovat.
# Smoke v pre-push zůstává celý a rozhoduje; tohle jen řadí práci před ním. Každý běh se zapíše do .git/runar-nahrani.jsonl.
#   python -X utf8 scripts/utils/nahraj.py              nahraje HEAD (pouštět na pozadí)
#   python -X utf8 scripts/utils/nahraj.py --historie   posledních 20 běhů: výsledek, doba, důvod
#   python -X utf8 scripts/utils/nahraj.py --test       samotest (smoke přes verify_rychle_kontroly.py)
import importlib.util, json, os, re, shutil, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))).replace('\\', '/')
ENV = {k: v for k, v in os.environ.items() if not k.startswith('GIT_') and k != 'RUNAR_ROOT'}
PROHLIZEC = re.compile(r'chrome|appka_situace|prohlizec', re.I)
NAVIC = [['node', 'scripts/utils/backlog_prehled.js'],   # smoke ho pouští, jméno verify_ nemá; 2026-12-31 zastavil push
         [sys.executable, '-X', 'utf8', 'scripts/verify_cile_utoku.py']]


def git(koren, *a, **kw):
    return subprocess.run(['git', '-C', koren] + list(a), capture_output=True, text=True, encoding='utf-8', errors='replace', env=ENV, **kw)


def pis(*a): print(*a, flush=True)


def rozvrh(utoky, zmenene, davka):
    """utoky = [(číslo, kontrola)] → dávky čísel po kontrolách; kontroly změněné v nahrávaných commitech první."""
    poradi = sorted(utoky, key=lambda u: (u[1] not in zmenene, u[1], u[0]))
    return [[i for i, _ in poradi[j:j + davka]] for j in range(0, len(poradi), davka)]


def pust_davky(davky, pust, naraz):
    """Pouští dávky souběžně; po první chybě už žádnou další nezačne. Vrátí (chyby, kolik dávek se pustilo)."""
    stop, chyby, pusteno, zamek = threading.Event(), [], [], threading.Lock()
    def jedna(x):
        n, d = x
        if n < naraz: time.sleep(n * 1.5 if pust is utoky_v_kopii else 0)   # git worktree add ne ve stejnou chvíli
        if stop.is_set(): return
        with zamek: pusteno.append(n)
        zle = pust(d)
        if zle:
            stop.set()
            with zamek: chyby.extend(zle)
            for z in zle: pis(z[:600])
    with ThreadPoolExecutor(naraz) as ex: list(ex.map(jedna, enumerate(davky)))
    return chyby, len(pusteno)


KOPIE, ZBYVA = '', None   # ZBYVA(čísla) = která ještě nikdo nepustil (jiná session zkouší tytéž útoky při svém pushi)


def utoky_v_kopii(d):
    d = ZBYVA(d) if ZBYVA else d
    if not d: return []
    r = subprocess.run([sys.executable, '-X', 'utf8', KOPIE + '/scripts/protipriklady.py', '--davka=' + ','.join(map(str, d))],
                       capture_output=True, text=True, encoding='utf-8', errors='replace', env=ENV)
    zle = [l for l in r.stdout.split('\n') if l.startswith('FAIL') and not l.startswith('FAIL  protipříklady:')]
    if r.returncode and not zle: zle = ['FAIL  dávka útoků %s spadla: %s' % (d, (r.stderr or r.stdout).strip()[-300:])]
    return zle


def rychle(W, zaklad):
    """Kontroly ze smoke, které nepotřebují prohlížeč. Strop = nevíme, rozhodne smoke."""
    jm = sorted(set(re.findall(r'verify_[a-z0-9_]+\.js', open(W + '/smoke.py', encoding='utf-8').read())))
    jm = [x for x in jm if os.path.exists(W + '/scripts/' + x) and not PROHLIZEC.search(open(W + '/scripts/' + x, encoding='utf-8').read())]
    def b(p):
        try:
            r = subprocess.run(p, cwd=W, env=dict(ENV, RUNAR_ROOT=W, RUNAR_BASE=zaklad), capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=120)
        except subprocess.TimeoutExpired:
            return ''
        radky = [l.strip() for l in (r.stdout + r.stderr).split('\n') if l.strip()]
        return '' if r.returncode == 0 else 'FAIL  %s: %s' % (p[-1], ' | '.join([l for l in radky if 'FAIL' in l][:3] or radky[-2:]))
    with ThreadPoolExecutor(4) as ex: v = list(ex.map(b, [['node', 'scripts/' + x] for x in jm] + NAVIC))
    return [x for x in v if x], len(v)


def na_serveru(koren, cil):
    """True / False; None = server se nepodařilo přečíst."""
    if git(koren, 'fetch', '-q', 'origin').returncode: return None
    return git(koren, 'merge-base', '--is-ancestor', cil, 'origin/main').returncode == 0


def push(koren, cil):
    """Vrátí (je na serveru, důvod, výpis). Rozhoduje server, ne návratový kód."""
    r = git(koren, 'push', 'origin', cil + ':refs/heads/main')
    vypis = (r.stdout or '') + (r.stderr or '')
    je = na_serveru(koren, cil)
    if je: return True, '', vypis
    radky = [l.strip() for l in vypis.split('\n') if l.strip()]
    duvod = [l for l in radky if '❌' in l or 'ZASTAVENO' in l or 'rejected' in l or l.startswith('fatal')]
    return je, ' | '.join(dict.fromkeys(duvod[:4] or radky[-3:])), vypis


def zapis(radek):
    spol = git(ROOT, 'rev-parse', '--path-format=absolute', '--git-common-dir').stdout.strip()
    with open(spol + '/runar-nahrani.jsonl', 'a', encoding='utf-8') as f: f.write(json.dumps(radek, ensure_ascii=False) + '\n')


def historie():
    spol = git(ROOT, 'rev-parse', '--path-format=absolute', '--git-common-dir').stdout.strip()
    try: radky = open(spol + '/runar-nahrani.jsonl', encoding='utf-8').read().splitlines()[-20:]
    except OSError: radky = []
    for r in map(json.loads, radky):
        pis(r['kdy'], r['commit'][:7], 'nahráno' if r['ok'] else 'NENAHRÁNO (' + r['krok'] + ')', str(r['min']) + ' min', r['duvod'][:200])
    if not radky: pis('zatím žádný běh')
    return 0


def nahraj():
    global KOPIE, ZBYVA
    t0 = time.time(); cil = git(ROOT, 'rev-parse', 'HEAD').stdout.strip()
    def konec(ok, krok, duvod=''):
        m = round((time.time() - t0) / 60, 1)
        zapis({'kdy': time.strftime('%Y-%m-%d %H:%M'), 'commit': cil, 'ok': ok, 'krok': krok, 'min': m, 'duvod': duvod[:600]})
        pis(('✅ NAHRÁNO: commit %s je na serveru' if ok else '❌ NENAHRÁNO: commit %s, zastavilo se na kroku „' + krok + '“') % cil[:7] + ' · %s min' % m)
        if duvod: pis('   ' + duvod[:900])
        return 0 if ok else 1
    je = na_serveru(ROOT, cil)
    if je: return konec(True, 'server', 'nebylo co nahrávat')
    zaklad = git(ROOT, 'merge-base', cil, 'origin/main').stdout.strip()
    if git(ROOT, 'merge-base', '--is-ancestor', 'origin/main', cil).returncode:
        return konec(False, 'server', 'na serveru je práce, která tu chybí: git pull a znovu')
    rodic = tempfile.mkdtemp(prefix='runar-nahraj-').replace('\\', '/'); W = KOPIE = rodic + '/w'
    try:
        w = git(ROOT, 'worktree', 'add', '--detach', '-q', W, cil)
        if w.returncode: return konec(False, 'kopie', w.stderr.strip()[-300:])
        zle, n = rychle(W, zaklad)
        pis('rychlé kontroly: %d, chyb %d · %d s' % (n, len(zle), time.time() - t0))
        if zle: return konec(False, 'rychlé kontroly', ' ‖ '.join(zle))
        spec = importlib.util.spec_from_file_location('protipriklady', W + '/scripts/protipriklady.py')
        P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
        # Týž otisk jako v main() protipriklady.py. Kdyby se rozešly, pustí se jen útoky navíc; co se smí přeskočit, rozhoduje až smoke v pre-push.
        ja = re.sub(rb'\nPRIPADY = \[.*?\n\]\n', b'\nPRIPADY = []\n', P.cti_bin(W + '/scripts/protipriklady.py'), count=1, flags=re.S)
        def zbyva(cisla):
            try: cache = json.load(open(P.CACHE, encoding='utf-8'))
            except (OSError, ValueError): cache = {}
            return [i for i in cisla if cache.get(P.klic(P.PRIPADY[i], ja)) != 'ok']
        ZBYVA = zbyva
        utoky = [(i, P.PRIPADY[i][1]) for i in zbyva(range(len(P.PRIPADY)))]
        zmenene = {os.path.basename(x) for x in git(ROOT, 'diff', '--name-only', zaklad, cil, '--', 'scripts').stdout.split()}
        davky = rozvrh(utoky, zmenene, P.DAVKA)
        pis('útoky: %d ve %d dávkách' % (len(utoky), len(davky)))
        t1 = time.time(); zle, kolik = pust_davky(davky, utoky_v_kopii, P.NARAZ)
        pis('útoky: pustilo se %d dávek z %d · %d min' % (kolik, len(davky), (time.time() - t1) / 60))
        if zle: return konec(False, 'útoky', ' ‖ '.join(zle))
    finally:
        git(ROOT, 'worktree', 'remove', '--force', W)
        shutil.rmtree(rodic, ignore_errors=True)
        git(ROOT, 'worktree', 'prune')
    ok, duvod, vypis = push(ROOT, cil)
    if ok is None: duvod = 'server teď nejde přečíst, nevím, jestli tam commit je: ' + duvod
    return konec(bool(ok), 'push', duvod)


def _samotest():
    zle = []
    def chci(co, je): zle.append(co) if not je else None
    u = [(0, 'verify_a.js'), (1, 'verify_b.js'), (2, 'verify_a.js'), (3, 'verify_c.js')]
    chci('změněná kontrola jde první', rozvrh(u, {'verify_c.js'}, 2) == [[3, 0], [2, 1]])
    def pust(d): return ['podstrčená vada'] if d == [1] else []
    chyby, n = pust_davky([[i] for i in range(9)], pust, 1)
    chci('po první chybě se další dávka nepustí', chyby == ['podstrčená vada'] and n == 2)
    chyby, n = pust_davky([[0], [2], [3]], pust, 2)
    chci('bez chyby proběhne všechno', not chyby and n == 3)
    # Zkušební server a brána, která se chová jako pre-push: (a) pošle commit sama a vrátí chybu, (b) opravdu zastaví.
    d = tempfile.mkdtemp(prefix='nahraj-test-').replace('\\', '/')
    try:
        g = lambda *a: git(d + '/k', '-c', 'user.name=t', '-c', 'user.email=t@local', *a)
        subprocess.run(['git', 'init', '-q', '--bare', '-b', 'main', d + '/s'], env=ENV, capture_output=True)
        subprocess.run(['git', 'init', '-q', '-b', 'main', d + '/k'], env=ENV, capture_output=True)
        g('remote', 'add', 'origin', d + '/s'); g('config', 'core.hooksPath', d + '/k/.git/hooks')
        g('commit', '-q', '--allow-empty', '-m', '1'); g('push', '-q', 'origin', 'main')
        hook = d + '/k/.git/hooks/pre-push'; os.makedirs(os.path.dirname(hook), exist_ok=True)
        def brana(telo):
            with open(hook, 'w', encoding='utf-8', newline='\n') as f: f.write('#!/bin/sh\n' + telo + '\nexit 1\n')
            os.chmod(hook, 0o755)
            g('commit', '-q', '--allow-empty', '-m', 'dalsi')
            return push(d + '/k', g('rev-parse', 'HEAD').stdout.strip())
        a = brana('git push -q --no-verify origin HEAD:main')
        chci('commit na serveru = nahráno, i když push vrátil chybu: %r' % (a,), a[0] is True)
        b = brana('echo "  ❌ zkouska nesedi"')
        chci('zastavený push = nenahráno s důvodem: %r' % (b,), b[0] is False and 'zkouska nesedi' in b[1])
    finally:
        shutil.rmtree(d, ignore_errors=True)
    for z in zle: pis('FAIL  nahraj.py: ' + z)
    if not zle: pis('OK    nahraj.py: pořadí, zastavení první chybou a výsledek podle serveru')
    return 1 if zle else 0


if __name__ == '__main__':
    if sys.argv[1:] == ['--test']: sys.exit(_samotest())
    if sys.argv[1:] == ['--historie']: sys.exit(historie())
    if sys.argv[1:]: pis('nahraj.py umí: (nic) · --historie · --test'); sys.exit(2)
    sys.exit(nahraj())
