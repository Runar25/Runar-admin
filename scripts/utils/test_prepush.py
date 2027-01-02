# -*- coding: utf-8 -*-
# test_prepush.py — lifecycle test pre-push brány (hooks/pre-push.py) ve zkušebním repu: bare server + sdílený strom + druhý klon,
# falešný smoke.py, který během běhu udělá to, co dělají souběžné session (commit do sdílené větve, push, cizí práce na serveru).
# Vznikl 2026-11-28 (CODE-read, owner „8. ano“ přes CODE-tune) s úpravou „posun během smoke → hook pošle otestovaný commit sám“.
# Proti staré verzi hooku spadne 3 ze 6 případů (ověřeno týž den) — test tedy rozlišuje. Pouštěj po každé změně pre-push.py:
#   python -X utf8 scripts/utils/test_prepush.py
# Lokální přenos (ne HTTPS): HTTPS-specifické podstrčení jména větve nezkouší; to, že hook pošle sha, ne jméno, ano.
import os, shutil, subprocess, sys, tempfile
for _k in [k for k in os.environ if k.startswith('GIT_')]: del os.environ[_k]   # `git init` níž by psal do repa, ze kterého test někdo pustil (2027-01-02)
HOOK = os.environ.get('RUNAR_TEST_HOOK') or os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'hooks', 'pre-push.py')

def run(args, cwd, env=None, check=True):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding='utf-8', errors='replace', env=env)
    if check and r.returncode != 0:
        raise SystemExit('FAIL ' + ' '.join(args) + '\n' + r.stdout + r.stderr)
    return r

SMOKE = r'''import os, subprocess, sys, time
a = os.environ.get('TEST_AKCE', '')
shared = os.environ.get('TEST_SHARED', '')
if a == 'commit':
    open(os.path.join(shared, 'cizi.txt'), 'a').write('x')
    subprocess.run(['git', '-C', shared, 'add', 'cizi.txt'])
    subprocess.run(['git', '-C', shared, '-c', 'user.name=CODE-cizi', '-c', 'core.hooksPath=/dev/null', 'commit', '-qm', 'cizi commit'])
if a == 'ffserver':
    subprocess.run(['git', '-C', shared, '-c', 'core.hooksPath=/dev/null', 'push', '-q', 'origin', os.environ['TEST_SHA'] + ':refs/heads/main'])
if a == 'nonff':
    o = os.environ['TEST_OTHER']
    open(os.path.join(o, 'jinde.txt'), 'a').write('y')
    subprocess.run(['git', '-C', o, 'add', 'jinde.txt'])
    subprocess.run(['git', '-C', o, '-c', 'user.name=X', 'commit', '-qm', 'jinde'])
    subprocess.run(['git', '-C', o, '-c', 'core.hooksPath=/dev/null', 'push', '-q', 'origin', 'HEAD:refs/heads/main'])
if a == 'samotest':   # kontrola, která si zakládá vlastní zkušební repo
    import tempfile
    z = tempfile.mkdtemp(prefix='pp-zk-'); subprocess.run(['git', 'init', '-q', '--bare', z]); subprocess.run(['git', 'config', 'user.name', 'ZLE'], cwd=z)
if a == 'fail':
    print('  ❌ falešná vada'); sys.exit(1)
if a in ('visi', 'roura'):
    # vnuk zdědí rouru smoke (stdout=sys.stdout) a žije dál — jako Chrome nebo node pod kontrolou
    v = subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(300)'], stdout=sys.stdout, stderr=sys.stdout)
    open(os.environ['TEST_PIDFILE'], 'w').write(str(v.pid))
    print('  vnuk ' + str(v.pid), flush=True)
    if a == 'visi':
        time.sleep(300)
print('  ✅ smoke ok')
'''

def setup():
    d = tempfile.mkdtemp(prefix='pp-test-')
    bare, sh, oth = os.path.join(d, 'srv.git'), os.path.join(d, 'shared'), os.path.join(d, 'other')
    run(['git', 'init', '-q', '--bare', '-b', 'main', bare], d)
    run(['git', 'init', '-q', '-b', 'main', sh], d)
    os.makedirs(os.path.join(sh, 'hooks')); os.makedirs(os.path.join(sh, 'scripts'))
    shutil.copy(HOOK, os.path.join(sh, 'hooks', 'pre-push.py'))
    open(os.path.join(sh, '.git', 'hooks', 'pre-push'), 'w', newline='').write(
        '#!/bin/sh' + chr(10) + 'python -X utf8 "$(git rev-parse --show-toplevel)/hooks/pre-push.py"' + chr(10))
    open(os.path.join(sh, 'smoke.py'), 'w', encoding='utf-8').write(SMOKE)
    for s in ('verify_canonical_files.js', 'verify_memory_index.js'):
        open(os.path.join(sh, 'scripts', s), 'w').write('console.log("OK")')
    run(['git', 'add', '.'], sh)
    run(['git', '-c', 'user.name=T', '-c', 'user.email=t@t', 'commit', '-qm', 'zaklad'], sh)
    run(['git', 'remote', 'add', 'origin', bare], sh)
    run(['git', 'push', '-q', 'origin', 'main'], sh)
    run(['git', 'config', 'user.email', 't@t'], sh); run(['git', 'config', 'user.name', 'CODE-ja'], sh)
    run(['git', 'branch', '-u', 'origin/main'], sh)
    run(['git', 'clone', '-q', bare, oth], d)
    run(['git', 'config', 'user.email', 't@t'], oth)
    return d, bare, sh, oth

def commit(sh, name):
    open(os.path.join(sh, name), 'a').write('z')
    run(['git', 'add', name], sh); run(['git', '-c', 'core.hooksPath=/dev/null', 'commit', '-qm', name], sh)
    return run(['git', 'rev-parse', 'HEAD'], sh).stdout.strip()

def srv(bare):
    return run(['git', 'rev-parse', 'main'], bare).stdout.strip()

vysl = []
def pripad(nazev, akce, ocek_rc, ocek_srv, ocek_text, pred=None):
    d, bare, sh, oth = setup()
    s1 = commit(sh, 'moje.txt')
    env = dict(os.environ, TEST_AKCE=akce, TEST_SHARED=sh, TEST_OTHER=oth)
    if pred:
        env.update(pred(sh))
    r = run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    out = r.stdout + r.stderr
    s = srv(bare)
    ok_srv = {'s1': s == s1, 'beze_zmeny': s != s1}[ocek_srv]
    ok = (r.returncode == 0) == (ocek_rc == 0) and ok_srv and all(t in out for t in ocek_text)
    vysl.append(ok)
    print(('PASS ' if ok else 'FAIL ') + nazev + '  rc=%d server=%s' % (r.returncode, 's1' if s == s1 else s[:7]))
    if not ok:
        print(out)
    shutil.rmtree(d, ignore_errors=True)

pripad('bez posunu', '', 0, 's1', ['[pre-push] OK'])
def pripad_kopie():
    # 2027-01-02: push z vedlejší kopie (git worktree) přepsal nastavení skutečného repa
    d, bare, sh, oth = setup()
    kop = os.path.join(d, 'kopie'); run(['git', 'worktree', 'add', '-q', '-b', 'vedlejsi', kop], sh); commit(kop, 'nove.txt')   # bez nového commitu by hook smoke nepustil
    cti = lambda: open(os.path.join(sh, '.git', 'config'), encoding='utf-8').read()
    pred = cti(); r = run(['git', 'push', 'origin', 'vedlejsi'], kop, env=dict(os.environ, TEST_AKCE='samotest', TEST_SHARED=sh, TEST_OTHER=oth), check=False)
    ok = r.returncode == 0 and cti() == pred
    vysl.append(ok); print(('PASS ' if ok else 'FAIL ') + 'push z vedlejší kopie: samotest nepřepíše nastavení repa  rc=%d' % r.returncode)
    if not ok: print(r.stdout + r.stderr + cti())
    shutil.rmtree(d, ignore_errors=True)
pripad_kopie()
pripad('cizí commit během smoke', 'commit', 1, 's1', ['HOTOVO', 'NEOPAKUJ', 'CODE-cizi: cizi commit', 'už smoke prošel'])
def ff(sh):
    # moje.txt je S1; přidám S1b, server během smoke dostane S1 (předka) → ff posun
    s_a = run(['git', 'rev-parse', 'HEAD'], sh).stdout.strip()
    commit(sh, 'moje2.txt')
    return {'TEST_SHA': s_a}
# u ff: pushujeme S1b, server se během smoke posune na S1 → hook pošle S1b sám
d_ff = None
def pripad_ff():
    d, bare, sh, oth = setup()
    s_a = commit(sh, 'moje.txt'); s_b = commit(sh, 'moje2.txt')
    env = dict(os.environ, TEST_AKCE='ffserver', TEST_SHARED=sh, TEST_OTHER=oth, TEST_SHA=s_a)
    r = run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    out = r.stdout + r.stderr
    ok = srv(bare) == s_b and 'HOTOVO' in out and 'pushla jiná session' in out
    vysl.append(ok)
    print(('PASS ' if ok else 'FAIL ') + 'server se během smoke posunul dopředu (ff)  rc=%d' % r.returncode)
    if not ok:
        print(out)
    shutil.rmtree(d, ignore_errors=True)
pripad_ff()
pripad('server dostal cizí práci (non-ff)', 'nonff', 1, 'beze_zmeny', ['ZASTAVENO', 'git pull'])
pripad('smoke spadl → výpis commitů', 'fail', 1, 'beze_zmeny', ['CO SPADLO', 'CODE-ja: moje.txt'])
# opakovaný push po HOTOVO s cizím commitem: cizí commit se otestuje (smoke běží) a odejde
def pripad_opak():
    d, bare, sh, oth = setup()
    commit(sh, 'moje.txt')
    env = dict(os.environ, TEST_AKCE='commit', TEST_SHARED=sh, TEST_OTHER=oth)
    run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    env['TEST_AKCE'] = ''
    r = run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    head = run(['git', 'rev-parse', 'HEAD'], sh).stdout.strip()
    ok = r.returncode == 0 and srv(bare) == head and 'smoke ok' in (r.stdout + r.stderr)
    vysl.append(ok)
    print(('PASS ' if ok else 'FAIL ') + 'push cizího commitu potom: otestuje se a odejde  rc=%d' % r.returncode)
    if not ok:
        print(r.stdout + r.stderr)
    shutil.rmtree(d, ignore_errors=True)
pripad_opak()

# 2026-12-05 (CODE-read, owner „už nechci, aby se to opakovalo“): push visel 30+ min, zabitý hook nechal osiřelý smoke běžet dál.
import time as _t
def _zije(pid):
    q = subprocess.run(['tasklist', '/FI', 'PID eq %d' % pid, '/NH'], capture_output=True, text=True)
    return str(pid) in q.stdout
def _zabij(pid):
    subprocess.run(['taskkill', '/T', '/F', '/PID', str(pid)], capture_output=True)
def _vysledek(nazev, ok, r, extra=''):
    vysl.append(ok)
    print(('PASS ' if ok else 'FAIL ') + nazev + '  rc=%d%s' % (r.returncode, extra))
    if not ok:
        print(r.stdout + r.stderr)

def pripad_strop():
    d, bare, sh, oth = setup()
    commit(sh, 'moje.txt')
    pidf = os.path.join(d, 'vnuk.txt')
    env = dict(os.environ, TEST_AKCE='visi', TEST_SHARED=sh, TEST_OTHER=oth, TEST_PIDFILE=pidf, RUNAR_PREPUSH_LIMIT_S='12')
    t0 = _t.time()
    r = run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    dt = _t.time() - t0
    vnuk = int(open(pidf).read())
    zije = _zije(vnuk)
    zamek = os.path.exists(os.path.join(sh, '.git', 'runar-prepush-zamek.txt'))
    out = r.stdout + r.stderr
    ok = r.returncode != 0 and 'nedoběhl' in out and not zije and not zamek and dt < 90
    _vysledek('smoke visí → po stropu zabit i s vnukem, zámek puštěn', ok, r, ' %.0f s vnuk_zije=%s zamek=%s' % (dt, zije, zamek))
    _zabij(vnuk)
    shutil.rmtree(d, ignore_errors=True)

def pripad_roura():
    d, bare, sh, oth = setup()
    s1 = commit(sh, 'moje.txt')
    pidf = os.path.join(d, 'vnuk.txt')
    env = dict(os.environ, TEST_AKCE='roura', TEST_SHARED=sh, TEST_OTHER=oth, TEST_PIDFILE=pidf)
    t0 = _t.time()
    r = run(['git', 'push', 'origin', 'main'], sh, env=env, check=False)
    dt = _t.time() - t0
    ok = r.returncode == 0 and srv(bare) == s1 and dt < 90
    _vysledek('smoke skončil, rouru drží vnuk → push nečeká na vnuka', ok, r, ' %.0f s' % dt)
    try:
        _zabij(int(open(pidf).read()))
    except Exception:
        pass
    shutil.rmtree(d, ignore_errors=True)

def pripad_sirotek():
    d, bare, sh, oth = setup()
    s1 = commit(sh, 'moje.txt')
    # osiřelý smoke: proces se smoke.py v runar-prepush-* a mrtvý hook v zámku
    sd = os.path.join(d, 'runar-prepush-sirotek'); os.makedirs(sd)
    open(os.path.join(sd, 'smoke.py'), 'w').write('import time; time.sleep(300)')
    sirotek = subprocess.Popen([sys.executable, os.path.join(sd, 'smoke.py')])
    mrtvy = subprocess.Popen([sys.executable, '-c', 'pass']); mrtvy.wait()
    # cizí živý proces se stejným druhem pid v zámku nesmí padnout (zrecyklovaný pid) — hlídá _je_nas_smoke
    cizi = subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(300)'])
    open(os.path.join(sh, '.git', 'runar-prepush-zamek.txt'), 'w').write('%d abc1234 %d' % (mrtvy.pid, sirotek.pid))
    r = run(['git', 'push', 'origin', 'main'], sh, env=dict(os.environ, TEST_AKCE='', TEST_SHARED=sh, TEST_OTHER=oth), check=False)
    zije = _zije(sirotek.pid)
    ok1 = r.returncode == 0 and srv(bare) == s1 and 'osiřelý smoke' in (r.stdout + r.stderr) and not zije
    _vysledek('zámek po zabitém pushi → osiřelý smoke ukončen, push projde', ok1, r, ' sirotek_zije=%s' % zije)
    # druhé kolo: v zámku pid cizího procesu (není smoke.py v runar-prepush-*) → nesmí ho zabít
    commit(sh, 'moje3.txt')
    open(os.path.join(sh, '.git', 'runar-prepush-zamek.txt'), 'w').write('%d abc1234 %d' % (mrtvy.pid, cizi.pid))
    r = run(['git', 'push', 'origin', 'main'], sh, env=dict(os.environ, TEST_AKCE='', TEST_SHARED=sh, TEST_OTHER=oth), check=False)
    ok2 = r.returncode == 0 and _zije(cizi.pid)
    _vysledek('v zámku cizí proces (zrecyklovaný pid) → nezabit', ok2, r)
    for p in (sirotek, cizi):
        _zabij(p.pid)
    shutil.rmtree(d, ignore_errors=True)

pripad_strop()
pripad_roura()
pripad_sirotek()
print('%d/%d' % (sum(vysl), len(vysl)))
sys.exit(0 if all(vysl) else 1)
