# -*- coding: utf-8 -*-
# uklid_temp.py — zbytky po našich skriptech v dočasné složce Windows (%TEMP%) a opuštěné kopie repa (git worktree).
#
# Proč (CODE-tune 2026-12-28, owner „koukal po dalších dírách a opravil je“): kontroly s prohlížečem mazaly profil dřív, než ho Chrome pustil,
# a chybu zahodily; od října zůstalo přes 14 000 profilů, přes 100 GB. Kontroly ze smoke po sobě od téhož dne uklízí fronta prohlížečů
# (prohlizec_fronta.js); tohle najde staré zbytky a ty po ručně puštěných kontrolách.
# Co je naše: předpony, které v repu opravdu stojí u mkdtemp (čtou se z kódu, žádný seznam tady), s koncovkou, jakou mkdtemp dává.
# K tomu složky scoped_dir<čísla> bez jediného souboru, které nechává Chrome. Nic mladšího než 24 hodin, nic jiného, na odkazy (junction) se nesahá.
# Co smazat nejde (2026-12-28: 833 z 28 144): profily od 19. 12., soubory v podsložce Default nejdou otevřít ani smazat, ačkoli práva sedí a žádný
# Chrome neběží (i po restartu). Je to ESET (Protections > Browser protection > Enhanced data protection):
# do dat prohlížeče pustí jen prohlížeč. Ověřeno týž den: jeho log bpplog.dat zapsal PowerShell ve vteřině pokusu o otevření, je v něm i node,
# python a cleanmgr; owner složku nesmazal ani v Průzkumníku jako správce. Neobcházet, ESET nevypínat, node ani python do jeho výjimek nedávat
# (každý skript by pak směl číst skutečná uložená hesla). Řešení = smazat profil hned po konci Chrome, to dělá fronta prohlížečů.
#   python -X utf8 scripts/utils/uklid_temp.py            jen vypíše, kolik čeho je (nic nemaže)
#   python -X utf8 scripts/utils/uklid_temp.py --smaz     smaže; trvale, bez koše
#   python -X utf8 scripts/utils/uklid_temp.py --test     samotest ve vlastní dočasné složce
import os, random, re, shutil, stat, subprocess, sys, tempfile, time, collections, glob
from concurrent.futures import ThreadPoolExecutor

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
STARE_S = 24 * 3600
KOPIE = ('runar-prepush-', 'proti-', 'rychle-utok-', 'mutace-')   # git worktree: ruší je git, ne rmtree


def predpony(koren=REPO):
    """Předpony z mkdtemp v kódu → {předpona: True když ji dává node (6 znaků), jinak python (8)}."""
    p = {}
    for vzor in ('*.py', 'scripts/*.py', 'scripts/*.js', 'scripts/utils/*.py', 'scripts/utils/*.js', 'hooks/*.py', 'hooks/claude/*.py'):
        for f in glob.glob(os.path.join(koren, vzor)):
            t = open(f, encoding='utf-8', errors='replace').read()
            for m in re.finditer(r"mkdtempSync\(path\.join\(os\.tmpdir\(\), '([A-Za-z][\w-]*[-_])'\)", t): p[(m.group(1), 6)] = 1
            for m in re.finditer(r"mkdtemp\(prefix='([A-Za-z][\w-]*[-_])'", t): p[(m.group(1), 8)] = 1
    return sorted(p)


def najdi(temp, pred, ted=None):
    """[(skupina, cesta)] složek k úklidu. Jen složky, starší než 24 h, přesná předpona a délka koncovky."""
    ted = ted or time.time(); ven = []
    vz = [(x, re.compile(re.escape(x) + (r'[A-Za-z0-9]{6}' if n == 6 else r'[a-z0-9_]{8}') + r'\Z')) for x, n in pred if x not in KOPIE]
    for e in os.scandir(temp):
        try:
            st = e.stat(follow_symlinks=False)
            if not e.is_dir(follow_symlinks=False) or getattr(st, 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT: continue
            if ted - st.st_mtime < STARE_S: continue
            sk = next((x for x, r in vz if r.match(e.name)), None)
            if not sk and re.match(r'scoped_dir\d+_\d+\Z', e.name) and not any(fs for _, _, fs in os.walk(e.path)): sk = 'scoped_dir (prázdné)'
            if sk: ven.append((sk, e.path))
        except OSError: continue
    return ven


def velikost(p):
    s = 0
    for d, _, fs in os.walk(p):
        for f in fs:
            try: s += os.lstat(os.path.join(d, f)).st_size
            except OSError: pass
    return s


def smaz(p):
    # Zkušební repa (vlastni_test_, pp-test-) mají objekty gitu jen pro čtení a Windows je odmítne smazat → sundat příznak a zkusit znovu.
    def znovu(f, c, e):
        os.chmod(c, stat.S_IWRITE); f(c)
    try: shutil.rmtree(p, onexc=znovu); return True
    except OSError: return False


def kopie():
    """Opuštěné kopie repa (git worktree) starší než 24 h."""
    r = subprocess.run(['git', '-C', REPO, 'worktree', 'list', '--porcelain'], capture_output=True, text=True, encoding='utf-8')
    ven = []
    for l in r.stdout.split('\n'):
        if not l.startswith('worktree '): continue
        c = l[9:].strip(); casti = c.replace('\\', '/').split('/')
        if any(x.startswith(KOPIE) for x in casti) and (not os.path.exists(c) or time.time() - os.path.getmtime(c) > STARE_S): ven.append(c)
    return ven


def main():
    temp = tempfile.gettempdir(); vse = najdi(temp, predpony()); wt = kopie(); sk = collections.defaultdict(list)
    for s, p in vse: sk[s].append(p)
    with ThreadPoolExecutor(8) as ex:   # velikost odhadem ze 40 složek na skupinu: všechny (přes milion souborů) se počítaly déle než 2 min
        def odhad(ps):
            vz = random.Random(1).sample(ps, min(40, len(ps))); return sum(ex.map(velikost, vz)) / len(vz) * len(ps)
        vel = {s: odhad(ps) if s != 'scoped_dir (prázdné)' else 0 for s, ps in sk.items()}
    for s in sorted(sk, key=lambda x: -vel[x]): print('  %-24s %6d složek  %7.2f GB' % (s, len(sk[s]), vel[s] / 1e9))
    print('  opuštěné kopie repa: %d' % len(wt))
    if '--smaz' not in sys.argv:
        print('OK    zbytky v %s: %d složek, asi %.0f GB (nic nesmazáno; smaže --smaz)' % (temp, len(vse), sum(vel.values()) / 1e9)); return 0
    with ThreadPoolExecutor(4) as ex: hot = list(ex.map(smaz, [p for _, p in vse]))
    for c in wt: subprocess.run(['git', '-C', REPO, 'worktree', 'remove', '--force', '--force', c], capture_output=True)
    subprocess.run(['git', '-C', REPO, 'worktree', 'prune'], capture_output=True)
    print('%s smazáno %d z %d složek (asi %.0f GB); co zůstalo, nejde smazat (běžící prohlížeč, nebo ochrana ESETu, viz hlavička)' % ('OK   ' if all(hot) else 'POZOR', sum(hot), len(hot), sum(vel.values()) / 1e9))
    return 0


def samotest():
    T = tempfile.mkdtemp(prefix='uklid-test-'); stare = time.time() - 3 * 86400; pred = [('tel-', 6), ('vlastni_', 8), ('proti-', 8)]; ok = True
    def d(jm, obsah=True, cas=stare):
        p = os.path.join(T, jm); os.makedirs(p)
        if obsah: open(os.path.join(p, 'x'), 'w').close()
        os.utime(p, (cas, cas)); return p
    ano = {d('tel-aB3dE6'), d('vlastni_ab12_x9z'), d('scoped_dir123_456', False)}
    for jm in ('tel-poznamky', 'tel-aB3dE67', 'telefon', 'moje fotky', 'proti-ab12cd34'): d(jm)
    d('scoped_dir123_457'); d('tel-Mlad01', cas=time.time())
    open(os.path.join(T, 'tel-soubo'), 'w').close()
    os.chmod(os.path.join(T, 'vlastni_ab12_x9z', 'x'), stat.S_IREAD)   # jako objekt gitu
    nas = {p for _, p in najdi(T, pred)}
    for co, v in (('najde jen naše staré složky (cizí jméno, delší koncovka, plný scoped_dir, mladá a soubor zůstanou)', nas == ano),
                  ('kopie repa nemaže rmtree', not any('proti-' in p for p in nas)),
                  ('předpony čte z kódu', ('tel-', 6) in predpony() and ('vlastni_', 8) in predpony()),
                  ('smazání zvládne i soubor jen pro čtení a nic jiného nevezme', all(smaz(p) for p in nas) and len(os.listdir(T)) == 8)):
        print(('OK    ' if v else 'FAIL  ') + co); ok = ok and v
    shutil.rmtree(T, ignore_errors=True)
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(samotest() if '--test' in sys.argv else main())
