# -*- coding: utf-8 -*-
# appka_nasad.py — balíček appky pro Cloudflare a jeho nasazení (CODE-tune 2026-12-22, BACKLOG „Plán infrastruktury“, krok 4).
#
# Proč z gitu a ne ze složky v2/: v pracovním stromě leží i soubory, které ven nesmějí (v2/tree-lab-crown-composer/_moje_cteni.js =
# ownerova čtení, v2/tree-snapshots/) a rozdělaná práce jiných session. Balíček = přesně to, co je v commitu, jako na GitHub Pages.
# Soubory z v2/ jdou do kořene (app.therunekeeper.com/runar-reader.html); appka má cesty relativní, hlídá verify_sw_shell.js (2026-12-22).
#   python -X utf8 scripts/appka_nasad.py            jen balíček do hosting/public/ (vypíše, co vynechal)
#   python -X utf8 scripts/appka_nasad.py --nanecisto  balíček + cf deploy --dry-run (nepotřebuje klíč)
#   python -X utf8 scripts/appka_nasad.py --nasadit    balíček + cf deploy; po každém pushi to dělá .github/workflows/appka-cloudflare.yml
#   python -X utf8 scripts/appka_nasad.py --over       balíček × to, co podává ADRESA, soubor po souboru (i spolu s --nasadit)
import concurrent.futures, glob, hashlib, io, os, shutil, subprocess, sys, tarfile, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = os.path.join(ROOT, 'hosting')
PUB = os.path.join(HOST, 'public')
VYNECHAT_SLOZKY = ('v2/assets/',)   # designové podklady (20 MB), appka je nečte (v2/assets/README.md)
VYNECHAT_PRIPONY = ('.md',)
ADRESA = 'https://app.therunekeeper.com/'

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
