# -*- coding: utf-8 -*-
# appka_nasad.py — balíček appky pro Cloudflare a jeho nasazení (CODE-tune 2026-12-22, BACKLOG „Plán infrastruktury“, krok 4).
#
# Proč z gitu a ne ze složky v2/: v pracovním stromě leží i soubory, které ven nesmějí (v2/tree-lab-crown-composer/_moje_cteni.js =
# ownerova čtení, v2/tree-snapshots/) a rozdělaná práce jiných session. Balíček = přesně to, co je v commitu, jako na GitHub Pages.
# Soubory z v2/ jdou do kořene (app.therunekeeper.com/runar-reader.html); appka má cesty relativní, hlídá verify_sw_shell.js (2026-12-22).
#   python -X utf8 scripts/appka_nasad.py            jen balíček do hosting/public/ (vypíše, co vynechal)
#   python -X utf8 scripts/appka_nasad.py --nasadit  balíček + cf deploy
import glob, hashlib, io, os, shutil, subprocess, sys, tarfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = os.path.join(ROOT, 'hosting')
PUB = os.path.join(HOST, 'public')
VYNECHAT_SLOZKY = ('v2/assets/',)   # designové podklady (20 MB), appka je nečte (v2/assets/README.md)
VYNECHAT_PRIPONY = ('.md',)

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
        sys.exit('appka_nasad: balíček se neshoduje s gitem, nenasazuji: ' + (', '.join(jine) or 'žádný soubor'))
    shutil.copyfile(os.path.join(HOST, '_headers'), os.path.join(PUB, '_headers'))
    print('balíček z %s: %d souborů v %s; vynecháno %d: %s' % (commit, n, PUB, len(vynechano), ', '.join(vynechano)))
    if '--nasadit' in sys.argv:
        cf = shutil.which('cf')
        if not cf:
            sys.exit('appka_nasad: příkaz cf není nainstalovaný (npm install --global cf)')
        # Přihlášení `cf` založené z desktopové appky Claude leží v její oddělené AppData; proces spuštěný z Pythonu ho tam nevidí a cf
        # hlásí „No authentication token found“, i když `cf auth whoami` z Bashe projde (2026-12-22, dvakrát). Cestu mu řekneme.
        env = dict(os.environ)
        if not env.get('CLOUDFLARE_API_TOKEN') and not env.get('XDG_CONFIG_HOME'):
            for d in glob.glob(os.path.join(env.get('LOCALAPPDATA', ''), 'Packages', 'Claude_*', 'LocalCache', 'Roaming', 'xdg.config')):
                if os.path.isfile(os.path.join(d, 'cloudflare', 'config', 'default.json')):
                    env['XDG_CONFIG_HOME'] = d
        sys.stdout.flush()
        sys.exit(subprocess.run([cf, 'deploy', '--message', 'Runar-admin ' + commit], cwd=HOST, env=env).returncode)

if __name__ == '__main__':
    main()
