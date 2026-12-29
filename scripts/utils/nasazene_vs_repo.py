# -*- coding: utf-8 -*-
# Nasazené edge funkce proti repu: stáhne kód každé funkce ze Supabase (do dočasné složky, repo se nemění) a porovná ho s HEAD.
#
# Proč (2026-10-14, CODE-read, owner „pokračuj“ v kontrole): po každém nasazení si to session ověřovaly ručně („stažená v81 = repo“,
# DECISIONS 2026-10-11 (32), (52)…), ale celé to nikdo neprošel — funkce nasazená z rozdělaného stromu, nebo commit, který nikdo nenasadil,
# žije v produkci jinak, než říká repo, a nic to neukáže. Tohle je ta jedna cesta ke všem.
# Hlásí: ROZDÍL (soubor v produkci ≠ HEAD — nasazeno z necommitnuté práce, nebo commit nenasazený) · JEN V PRODUKCI · JEN V REPU (funkce
# v repu, která nasazená není). Konce řádků se nepočítají. Síť → do smoke nepatří; pouštět po nasazení nebo při kontrole.
#   python -X utf8 scripts/utils/nasazene_vs_repo.py [funkce …]
#   python -X utf8 scripts/utils/nasazene_vs_repo.py --provoz   porovná s origin/main (po git fetch) a zapíše ops_events deploy_drift
# --provoz (2026-10-22, DECISIONS 2026-10-22 (11) bod 3): z noční zálohy (scripts/utils/zaloha_db.js) — do 2026-12-20 jen v pondělí, teď každou noc, úloha deploy_drift
# v registru BEHY (supabase/functions/_shared/ops_souhrn.ts) — rozdíl nebo neozvání do 8 dní ohlásí hlídání provozu. Proti origin/main,
# ne HEAD: v produkci má být to, co je pushnuté; lokální HEAD sdíleného stromu může být pozadu i napřed.
import datetime, json, os, re, subprocess, sys, tempfile, shutil, time, urllib.request

R = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/')
REF = 'pmitxjvkeovijreepror'
PROVOZ = '--provoz' in sys.argv
STROM = 'origin/main' if PROVOZ else 'HEAD'
# CLI s plnou cestou (plánovač nemá scoop v PATH) — jako zaloha_db.js a is-greynir.py
SUPABASE = os.environ.get('RUNAR_SUPABASE') or ('supabase' if not PROVOZ else os.path.join(os.path.expanduser('~'), 'scoop', 'shims', 'supabase.exe'))


def head(rel):
    r = subprocess.run(['git', '-C', R, 'show', STROM + ':' + rel], capture_output=True)
    return r.stdout.replace(b'\r\n', b'\n') if r.returncode == 0 else None


# Appka (2026-12-28, owner „pokračuj v hledání dalších děr a oprav je“): nahrává ji GitHub denně ve 20:00 UTC. Když běh spadne, GitHub pošle
# e-mail; když ho vůbec nespustí (u plánovaných běhů se to stává), nepřijde nic a lidem zůstane stará verze. V produkci smí být novější verze
# než ta z posledních 20:00 (oprava s [ihned:]), starší nikdy. Číslo verze zvedá pre-commit u každé změny v2/.
def appka_vada(ziva, mela):
    if ziva is None or mela is None: return 'APPKA verze nezjištěna (živá %s, z gitu %s)' % (ziva, mela)
    return None if ziva >= mela else 'APPKA živá je v%d, ve 20:00 měla jít ven v%d — podívej se na běh „Appka na Cloudflare“ na GitHubu' % (ziva, mela)


def posledni_vecer(ted):
    v = ted.replace(hour=20, minute=0, second=0, microsecond=0)
    # 10 h na zpoždění běhu: 2026-12-28 přišel o 6 h 43 min později; s kratší rezervou by noční kontrola hlásila vadu, která se sama spraví
    while ted < v + datetime.timedelta(hours=10):
        v -= datetime.timedelta(days=1)
    return v


def verze(text):
    m = re.search(r"CACHE = 'runar-v(\d+)'", text or '')
    return int(m.group(1)) if m else None


def appka():
    v = posledni_vecer(datetime.datetime.now(datetime.timezone.utc))
    # reflog = kdy commit skutečně odešel na server; datum commitu může být o hodiny starší
    r = subprocess.run(['git', '-C', R, 'show', 'origin/main@{%s +0000}:v2/sw.js' % v.strftime('%Y-%m-%d %H:%M:%S')], capture_output=True, text=True, encoding='utf-8')
    ziva = None
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request('https://app.therunekeeper.com/sw.js', headers={'User-Agent': 'appka-nasad'}), timeout=20) as o:
                ziva = verze(o.read().decode('utf-8')); break
        except Exception:
            time.sleep(5)
    return appka_vada(ziva, verze(r.stdout)), ziva


def _test():
    D = lambda s: datetime.datetime.strptime(s, '%Y-%m-%d %H:%M')
    zle = [n for n, p in {
        've 21:00 ještě včerejší večer': posledni_vecer(D('2026-12-28 21:00')) == D('2026-12-27 20:00'),
        'v noci ještě předvčerejší (běh se smí zpozdit)': posledni_vecer(D('2026-12-29 03:35')) == D('2026-12-27 20:00'),
        'ráno už včerejší': posledni_vecer(D('2026-12-29 09:41')) == D('2026-12-28 20:00'),
        'starší verze je vada': 'v1006' in (appka_vada(1006, 1007) or ''),
        'stejná a novější ne': appka_vada(1007, 1007) is None and appka_vada(1008, 1007) is None,
        'nezjištěná není v pořádku': bool(appka_vada(None, 1007)) and bool(appka_vada(1007, None)),
        'číslo ze sw.js': verze(open(R + '/v2/sw.js', encoding='utf-8').read()) is not None}.items() if not p]
    print(('FAIL  nasazene_vs_repo --test: ' + ' · '.join(zle)) if zle else 'OK    nasazene_vs_repo --test: appka, kterou GitHub večer nenahrál, se pozná (7 případů)')
    return 1 if zle else 0


def main():
    if '--test' in sys.argv: return _test()
    if PROVOZ:
        subprocess.run(['git', '-C', R, 'fetch', '-q', 'origin'], capture_output=True)
    out = subprocess.run('"' + SUPABASE + '" functions list --project-ref ' + REF + ' -o json', shell=True, capture_output=True, text=True, encoding='utf-8')
    try:
        nasazene = {f['slug']: f for f in json.loads(out.stdout[out.stdout.index('['):] if '[' in out.stdout else '[]')}
    except Exception:
        try:
            nasazene = {f['slug']: f for f in json.loads(out.stdout).get('functions', [])}
        except Exception:
            print('FAIL  seznam funkcí ze Supabase nejde přečíst: ' + (out.stderr or out.stdout)[-200:])
            if PROVOZ:
                provoz({'ok': False, 'chyba': 'functions list failed'})
            return 2
    v_repu = sorted(d for d in os.listdir(R + '/supabase/functions') if not d.startswith('_') and os.path.isdir(R + '/supabase/functions/' + d))
    chtene = [a for a in sys.argv[1:] if not a.startswith('--')] or sorted(set(nasazene) | set(v_repu))
    tmp = tempfile.mkdtemp(prefix='nasazene-')
    nalezy, ok = [], []
    try:
        for fn in chtene:
            if fn not in nasazene:
                nalezy.append('JEN V REPU   ' + fn + ' — v repu je, nasazená není'); continue
            if fn not in v_repu:
                nalezy.append('JEN V PRODUKCI ' + fn + ' — nasazená, v repu chybí'); continue
            d = os.path.join(tmp, fn)
            os.makedirs(d, exist_ok=True)   # CLI chce existující --workdir (jinak NotFound: FileSystem.realPath)
            r = subprocess.run('"' + SUPABASE + '" functions download ' + fn + ' --project-ref ' + REF + ' --workdir "' + d + '"', shell=True,
                               capture_output=True, text=True, encoding='utf-8')
            koren = os.path.join(d, 'supabase', 'functions')
            if r.returncode != 0 or not os.path.isdir(koren):
                nalezy.append('NESTAŽENO   ' + fn + ' — ' + (r.stderr or r.stdout).strip()[-150:]); continue
            rozdily = []
            for kde, _, soubory in os.walk(koren):
                for s in soubory:
                    abs_ = os.path.join(kde, s)
                    rel = 'supabase/functions/' + os.path.relpath(abs_, koren).replace('\\', '/')
                    prod = open(abs_, 'rb').read().replace(b'\r\n', b'\n')
                    h = head(rel)
                    if h is None:
                        rozdily.append(rel + ' (v HEAD není)')
                    elif h != prod:
                        rozdily.append(rel)
            ver = nasazene[fn].get('version')
            if rozdily:
                nalezy.append('ROZDÍL      ' + fn + ' v' + str(ver) + ': ' + ', '.join(rozdily))
            else:
                ok.append(fn + ' v' + str(ver))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if PROVOZ or not [a for a in sys.argv[1:] if not a.startswith('--')]:
        vada, ziva = appka()
        if vada: nalezy.append(vada)
        else: print('appka: živá v%d, nejmíň to, co mělo jít ven naposledy ve 20:00' % ziva)
    for n in nalezy:
        print(n)
    if PROVOZ:
        jmena = sorted(set('app' if n.startswith('APPKA') else n.split()[1] for n in nalezy if len(n.split()) > 1))
        provoz({'ok': not nalezy, 'functions': len(ok), 'rozdily': jmena} if not nalezy
               else {'ok': False, 'rozdily': jmena, 'chyba': 'Deployed ≠ repo: ' + ', '.join(jmena)})
    print(('OK    ' if not nalezy else 'POZOR ') + 'nasazené = ' + STROM + ': ' + str(len(ok)) + ' funkcí' + (' (' + ', '.join(ok) + ')' if ok else '')
          + ('' if not nalezy else ' · ' + str(len(nalezy)) + ' nálezů výš'))
    return 1 if nalezy else 0


# Výsledek do ops_events (kind deploy_drift, úloha BEHY) — stejná cesta jako is-greynir.py.
def provoz(detail):
    sql = ("insert into public.ops_events (kind, detail) values ('deploy_drift', '" + json.dumps(detail, ensure_ascii=False).replace("'", "''") + "'::jsonb)")
    try:
        r = subprocess.run([SUPABASE, 'db', 'query', '--linked', sql, '--workdir', R, '--output-format', 'json'], capture_output=True, text=True,
                           encoding='utf-8', timeout=180, env=dict(os.environ, AI_AGENT=os.environ.get('AI_AGENT', 'runar-deploy-drift')))
        if r.returncode != 0:
            print('ops_events nezapsáno: ' + ((r.stderr or r.stdout or '')[:150]))
    except Exception as e:
        print('ops_events nezapsáno: %s' % e)


if __name__ == '__main__':
    sys.exit(main())
