# -*- coding: utf-8 -*-
# appka_nasad.py — balíček appky pro Cloudflare a jeho nasazení (CODE-tune 2026-12-22, BACKLOG „Plán infrastruktury“, krok 4).
#
# Proč z gitu a ne ze složky v2/: v pracovním stromě leží i soubory, které ven nesmějí (v2/tree-lab-crown-composer/_moje_cteni.js =
# ownerova čtení, v2/tree-snapshots/) a rozdělaná práce jiných session. Balíček = přesně to, co je v commitu, jako na GitHub Pages.
# Soubory z v2/ jdou do kořene (app.therunekeeper.com/runar-reader.html); appka má cesty relativní, hlídá verify_sw_shell.js (2026-12-22).
#   python -X utf8 scripts/appka_nasad.py            jen balíček do hosting/public/ (vypíše, co vynechal)
#   python -X utf8 scripts/appka_nasad.py --nanecisto  balíček + cf deploy --dry-run (nepotřebuje klíč)
#   python -X utf8 scripts/appka_nasad.py --nasadit    balíček + cf deploy; denně ve 20:00 to dělá .github/workflows/appka-cloudflare.yml
#   python -X utf8 scripts/appka_nasad.py --over       balíček × to, co podává ADRESA, soubor po souboru (i spolu s --nasadit)
#   python -X utf8 scripts/appka_nasad.py --rozhodni   má tenhle běh na GitHubu nahrávat? (ven=true/false) · --test = samotest rozhodnutí
import concurrent.futures, datetime, glob, hashlib, io, os, re, shutil, subprocess, sys, tarfile, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = os.path.join(ROOT, 'hosting')
PUB = os.path.join(HOST, 'public')
VYNECHAT_SLOZKY = ('v2/assets/',)   # designové podklady (20 MB), appka je nečte (v2/assets/README.md)
VYNECHAT_PRIPONY = ('.md',)
ADRESA = 'https://app.therunekeeper.com/'

# Kdy má verze jít ven (2026-12-30, owner „pokračuj v hledání dalších děr a oprav je“): večerní běh z 2026-12-29 GitHub nespustil vůbec a lidé
# zůstali na v1010, i když šest dalších verzí čekalo. Záložní plány ve workflow proto zkouší totéž znovu a nahrají jen DLUH: verzi, která měla jít
# ven v posledních 20:17 a venku není. Tím zůstává jedna verze za den (owner T-28) a zpožděný běh nepřidá druhou.
VECER = (20, 17)          # stejný čas jako první cron v .github/workflows/appka-cloudflare.yml (hlídá --test)
VCAS = datetime.timedelta(minutes=90)      # první plán, který přišel do téhle doby, nahrává vždy (spraví i neúplné nahrání z předchozího dne)
# Push smí dluh splatit, jakmile mine VCAS, a stačí jakýkoli push (2026-12-30 večer): do té doby až 8 h po večeru a jen push s appkou.
# GitHub nespustil plány dva večery po sobě (29. a 30. 12.; podruhé měl poruchu Actions), zato pushe spouštěl.

def posledni_vecer(ted):
    v = ted.replace(hour=VECER[0], minute=VECER[1], second=0, microsecond=0)
    return v if v <= ted else v - datetime.timedelta(days=1)

def ma_jit_ven(udalost, plan, ihned, ted, ziva, mela):
    """ziva = verze na adrese, mela = verze v gitu v posledních 20:17; None = nezjištěno."""
    if udalost == 'workflow_dispatch' or (udalost == 'push' and ihned):
        return True, 'na pokyn'
    po = ted - posledni_vecer(ted)
    if udalost == 'schedule':
        if plan == '%d %d * * *' % (VECER[1], VECER[0]) and po <= VCAS:
            return True, 'večerní verze'
        if ziva is None or mela is None:
            return True, 'verze nezjištěna (živá %s, z gitu %s), radši nahrát znovu' % (ziva, mela)
        return (True, 'dluh: živá v%d, večer měla jít v%d' % (ziva, mela)) if ziva < mela else (False, 'večerní verze v%d už venku je' % ziva)
    if ziva is not None and mela is not None and ziva < mela and po > VCAS:
        return True, 'dluh: živá v%d, večer měla jít v%d a žádný plánovaný běh nepřišel' % (ziva, mela)
    return False, 'počká na večer'

def cislo_verze(text):
    m = re.search(r"CACHE = 'runar-v(\d+)'", text or '')
    return int(m.group(1)) if m else None

def rozhodni():
    ted = datetime.datetime.now(datetime.timezone.utc)
    git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout
    sha = git('rev-list', '-1', '--before=' + posledni_vecer(ted).isoformat(), 'HEAD').strip()
    mela = cislo_verze(git('show', sha + ':v2/sw.js')) if sha else None
    ziva = None
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(ADRESA + 'sw.js', headers={'User-Agent': 'appka-nasad'}), timeout=20) as r:
                ziva = cislo_verze(r.read().decode('utf-8'))
            break
        except (urllib.error.URLError, OSError):
            time.sleep(5)
    e = os.environ
    ven, proc = ma_jit_ven(e.get('UDALOST', ''), e.get('PLAN', ''), e.get('IHNED') == 'true', ted, ziva, mela)
    print('%sappka: %s (%s)' % ('::notice::' if e.get('GITHUB_ACTIONS') else '', 'nahrávám' if ven else 'nenahrávám', proc))
    if e.get('GITHUB_OUTPUT'):
        with open(e['GITHUB_OUTPUT'], 'a', encoding='utf-8') as f:
            f.write('ven=%s\n' % ('true' if ven else 'false'))

def test():
    D = lambda s: datetime.datetime.strptime(s, '%Y-%m-%d %H:%M')
    P, Z = '17 20 * * *', '47 21 * * *'
    v = lambda *a: ma_jit_ven(*a)[0]
    with open(os.path.join(ROOT, '.github', 'workflows', 'appka-cloudflare.yml'), encoding='utf-8') as f:
        wf = f.read()
    plany = re.findall(r"- cron: '([^']+)'", wf)
    zle = [n for n, ok in {
        'večerní běh včas nahrává i stejnou verzi': v('schedule', P, False, D('2026-12-29 20:25'), 1017, 1017),
        'záložní plán splatí vynechaný večer': v('schedule', Z, False, D('2026-12-29 21:50'), 1010, 1017),
        'záložní plán po nahraném večeru nic': not v('schedule', Z, False, D('2026-12-29 21:50'), 1017, 1017),
        'zpožděný první plán nepřidá druhou verzi': not v('schedule', P, False, D('2026-12-30 02:43'), 1017, 1017),
        'nezjištěná verze se nahraje': v('schedule', Z, False, D('2026-12-29 21:50'), None, 1017) and v('schedule', Z, False, D('2026-12-29 21:50'), 1017, None),
        'push přes den čeká na večer': not v('push', '', False, D('2026-12-30 12:00'), 1017, 1017),
        'push večer nepředběhne plán': not v('push', '', False, D('2026-12-29 20:40'), 1010, 1017),
        'push po vynechaném plánu splatí dluh ještě týž večer': v('push', '', False, D('2026-12-29 22:00'), 1010, 1017),
        'push večer po nahrané verzi nic': not v('push', '', False, D('2026-12-29 22:00'), 1017, 1017),
        'push ráno po vynechaném večeru dluh splatí': v('push', '', False, D('2026-12-30 09:00'), 1010, 1017),
        'push s nezjištěnou verzí nenahrává': not v('push', '', False, D('2026-12-30 09:00'), None, 1017),
        'vážná chyba a ruční spuštění hned': v('push', '', True, D('2026-12-30 12:00'), 1017, 1017) and v('workflow_dispatch', '', False, D('2026-12-30 12:00'), 1017, 1017),
        'workflow má první plán ve VECER a aspoň dva záložní': plany[:1] == [P] and len(plany) >= 3,
        'dluh splatí jakýkoli push, nejen push s appkou': 'paths:' not in wf and '  push:' in wf,
        'workflow se ptá rozhodni a nahrává jen s ven': '--rozhodni' in wf and "needs.rozhodnout.outputs.ven == 'true'" in wf,
        'číslo verze ze sw.js': cislo_verze(open(os.path.join(ROOT, 'v2', 'sw.js'), encoding='utf-8').read()) is not None}.items() if not ok]
    print(('FAIL  appka_nasad --test: ' + ' · '.join(zle)) if zle else 'OK    appka_nasad --test: vynechaný večer se nahraje sám a jen jednou (16 případů)')
    return 1 if zle else 0

def konec(duvod):
    # Log běhu na GitHubu vidí jen přihlášený, hlášku „::error::“ každý (první ostrý běh 2026-12-23: appka nahraná, kontrola selhala, důvod nečitelný).
    if os.environ.get('GITHUB_ACTIONS'):
        print('::error::' + duvod.replace('\n', ' '))
    sys.exit('appka_nasad: ' + duvod)

def rozdil(nas, jejich):
    # Kus stránky od prvního rozdílu: Cloudflare umí HTML cestou přepsat, a to jen pro některé návštěvníky (2026-12-23: z Islandu shodné, z GitHubu ne).
    i = next((k for k, (x, y) in enumerate(zip(nas, jejich)) if x != y), min(len(nas), len(jejich)))
    kus = ' '.join(jejich[max(0, i - 40):i + 260].decode('utf-8', 'replace').split())
    return 'jiný obsah, %d B místo %d, od znaku %d: «%s»' % (len(jejich), len(nas), i, kus)

def over(kol=6, pauza=10):
    """Porovná každý soubor balíčku s adresou. „cf deploy“ s kódem 0 znamená jen přijato, ne že lidé dostanou nové soubory (§19);
    nová verze se po Cloudflare šíří pár vteřin, proto se neshodné zkoušejí znovu."""
    zbyva = [os.path.relpath(os.path.join(d, f), PUB).replace(os.sep, '/') for d, _, fs in os.walk(PUB) for f in fs if f != '_headers']
    celkem = len(zbyva)
    if not celkem:
        return ['žádný soubor v balíčku']
    def jiny(f):
        try:
            with urllib.request.urlopen(urllib.request.Request(ADRESA + f, headers={'User-Agent': 'appka-nasad'}), timeout=30) as r:
                data = r.read()
        except (urllib.error.URLError, OSError) as e:
            # cf-mitigated = odmítla nás ochrana Cloudflare, ne chybějící soubor
            stopka = (getattr(e, 'headers', None) or {}).get('cf-mitigated')
            return '%s (%s%s)' % (f, getattr(e, 'code', type(e).__name__), ', cf-mitigated: ' + stopka if stopka else '')
        with open(os.path.join(PUB, *f.split('/')), 'rb') as g:
            nas = g.read()
        return None if nas == data else '%s (%s)' % (f, rozdil(nas, data))
    for kolo in range(kol):
        with concurrent.futures.ThreadPoolExecutor(8) as ex:
            vady = [(f, v) for f, v in zip(zbyva, ex.map(jiny, zbyva)) if v]
        if not vady:
            print('ověřeno: %d z %d souborů na %s shodných s balíčkem' % (celkem, celkem, ADRESA))
            return []
        zbyva = [f for f, _ in vady]
        if kolo < kol - 1:
            time.sleep(pauza)
    return [v for _, v in vady]

def main():
    if '--test' in sys.argv:
        sys.exit(test())
    if '--rozhodni' in sys.argv:
        return rozhodni()
    commit = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()
    # autocrlf=false: na Windows jinak git archive přepíše konce řádků na CRLF a balíček by nebyl to, co je v gitu (změřeno 2026-12-22).
    tar = subprocess.run(['git', '-c', 'core.autocrlf=false', '-c', 'core.eol=lf', 'archive', '--format=tar', commit, 'v2'],
                         cwd=ROOT, capture_output=True, check=True).stdout
    if os.path.isdir(PUB):
        shutil.rmtree(PUB)
    otisky = {}
    for r in subprocess.run(['git', 'ls-tree', '-r', '-z', commit, 'v2'], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf-8').split('\0'):
        if r:
            otisky[r.split('\t', 1)[1]] = r.split('\t', 1)[0].split()[2]
    n, vynechano, jine = 0, [], []
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        for m in t.getmembers():
            if not m.isfile():
                continue
            if m.name.startswith(VYNECHAT_SLOZKY) or m.name.endswith(VYNECHAT_PRIPONY):
                vynechano.append(m.name)
                continue
            cil = os.path.join(PUB, *m.name.split('/')[1:])
            os.makedirs(os.path.dirname(cil), exist_ok=True)
            data = t.extractfile(m).read()
            if hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest() != otisky.get(m.name):
                jine.append(m.name)
            with open(cil, 'wb') as f:
                f.write(data)
            n += 1
    if jine or not n:
        konec('balíček se neshoduje s gitem, nenasazuji: ' + (', '.join(jine) or 'žádný soubor'))
    shutil.copyfile(os.path.join(HOST, '_headers'), os.path.join(PUB, '_headers'))
    print('balíček z %s: %d souborů v %s; vynecháno %d: %s' % (commit, n, PUB, len(vynechano), ', '.join(vynechano)))
    nanecisto = '--nanecisto' in sys.argv
    if nanecisto or '--nasadit' in sys.argv:
        # napřed cf z projektu (package-lock.json): na GitHubu žádné jiné není a všude tak běží táž verze
        cf = shutil.which('cf', path=os.path.join(HOST, 'node_modules', '.bin')) or shutil.which('cf')
        if not cf:
            konec('příkaz cf není nainstalovaný (npm ci v hosting/)')
        # Přihlášení `cf` založené z desktopové appky Claude leží v její oddělené AppData; proces spuštěný z Pythonu ho tam nevidí a cf
        # hlásí „No authentication token found“, i když `cf auth whoami` z Bashe projde (2026-12-22, dvakrát). Cestu mu řekneme.
        env = dict(os.environ)
        if not env.get('CLOUDFLARE_API_TOKEN') and not env.get('XDG_CONFIG_HOME'):
            for d in glob.glob(os.path.join(env.get('LOCALAPPDATA', ''), 'Packages', 'Claude_*', 'LocalCache', 'Roaming', 'xdg.config')):
                if os.path.isfile(os.path.join(d, 'cloudflare', 'config', 'default.json')):
                    env['XDG_CONFIG_HOME'] = d
        sys.stdout.flush()
        kod = subprocess.run([cf, 'deploy'] + (['--dry-run'] if nanecisto else ['--message', 'Runar-admin ' + commit]), cwd=HOST, env=env).returncode
        if kod:
            konec('cf deploy skončil s kódem %d' % kod)
    if '--over' in sys.argv:
        vady = over()
        if vady:
            konec('%s podává něco jiného než balíček, %d souborů: %s' % (ADRESA, len(vady), ', '.join(vady[:6])))

if __name__ == '__main__':
    main()
