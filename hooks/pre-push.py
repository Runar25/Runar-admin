#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# PRE-PUSH BRÁNA — smoke musí projít, než se práce stane viditelnou pro ostatní.
#
# PROČ pre-push a ne pre-commit: smoke běží desítky sekund a commity děláme malé a časté
# (§7 „jeden commit = jedna věc"). Tolik času na každý commit by lidi naučilo hook
# obcházet přes --no-verify, což je horší než žádný hook. Push je ten správný
# okamžik: tam práce opouští tenhle stroj a začne ji číst druhá lane.
#
# PROČ vůbec: do 2026-07-19 se smoke spouštěl RUČNĚ. Osmnáct kontrol chránilo kód
# jen tehdy, když si někdo vzpomněl — tedy pravidlo, které musí hlídat člověk,
# přesně to, co CLAUDE.md zakazuje („spadne to na ownera"). A už to selhalo:
# RUNAR_TREE_RENDER.md ležel 9 dní mimo git, ačkoli kontrola ⑫ na to existuje.
#
# 2026-10-10 (CODE-read, owner „3. ano, udělej to“, BACKLOG část 37): smoke běží v DOČASNÉ ČISTÉ KOPII pushovaného commitu
# (`git worktree add --detach`), ne nad sdíleným pracovním stromem. Do té doby rozdělaná práce kterékoli session blokovala push
# všem (dnes 3×: ㉸, ㉣, ㉳ — pokaždé chyba v kódu, který se vůbec nepushoval) a naopak push mohl projít jen díky necommitnuté
# opravě, která v pushi nebyla. Sdílený strom zůstává jeden (tohle NENÍ zamítnutý „worktree pro každou session“, DECISIONS
# 2026-07-19) — kopie žije jen po dobu hooku. Kontroly si kořen berou z RUNAR_ROOT. Dvě kontroly, které hledají soubory
# zapomenuté MIMO git (v čisté kopii z principu nejsou), běží navíc nad sdíleným stromem. Když kopie nejde vytvořit, hook
# pustí smoke postaru nad sdíleným stromem (a řekne to).
#
# Obejít se dá `git push --no-verify` — vědomě a viditelně, ne mlčky.
#
# 2026-10-14 (CODE-read, owner „pokračuj“ po incidentu 8c12069): přes HTTPS (GitHub) git předá pomocníkovi git-remote-https větev JMÉNEM
# a ten ji přeloží na commit až PO tomhle hooku. Vznikl-li commit během běhu smoke (sdílený strom, minuty), odejde na server neotestovaný
# — a lokální origin/main přitom tvrdí, že odešel ten otestovaný. Doloženo: 2026-10-13 pre-push CODE-read testoval 9681561 a server
# dostal 8c12069 (commit CODE-tune z 21:19, rozbitá ㊸) — reflog `origin/main` 9681561 „update by push“, o 96 s později fetch 8c12069;
# pokus přes git http-backend týž průběh zopakoval (bez HTTP, lokálním přenosem, ne — proto ho první pokus neukázal). Proto se na konci
# ověří, že každá pushovaná větev pořád ukazuje na commit, který prošel; když ne, push se zastaví. Zbývá okno mezi koncem hooku
# a odesláním (zlomek sekundy místo minut).
#
# 2026-10-30 (CODE-read, owner „5. oprav. jde to udělat ještě lépe? tak udělej“): sdílený strom = sdílená větev main. Když jiná session
# pushne během mých minut smoke, nese na server i moje commity a server pak můj push odmítne „cannot lock ref … expected <starý>“ —
# vypadá to jako chyba, i když je všechno nahoře (2026-10-30 2×: CODE-read × CODE-tune, b714eb1 a 7c3aebc). Proto hook ptá server
# (`git fetch`) NA ZAČÁTKU i PO smoke: (a) server už pushovaný commit má → řekne „už na serveru, není co pushovat“ a zastaví push dřív,
# než přijde matoucí odmítnutí; (b) server se během smoke pohnul jinam → řekne to a ať se pushne znovu. A aby opakovaný push nečekal
# znovu minuty na tentýž commit: smoke, který prošel, se zapíše (commit + základ); stejný commit se proti základu, který jen postoupil
# dopředu (starý základ je předkem nového), už znovu netestuje — obsah je týž a „co přibylo“ je podmnožina toho, co už prošlo.
# Selže-li dotaz na server (offline), hook jede postaru — dotaz push nikdy nezastaví sám od sebe.
#
# 2026-11-14 (CODE-read, owner „tak ty problémy vyřešte! udělej to tak, aby k nim už nemohlo dojít“): (1) JEDEN smoke naráz. Dvě session
# pushly přes sebe (CODE-tree 12:37, CODE-read 12:35) a oba smoke spadly, ač commit byl v pořádku — u CODE-tree doloženě na
# `TimeoutExpired` v ㊱ (hooky Claude Code), týž commit fa55742 o 20 min později sám prošel za 3 min. Proto zámek ve společném .git:
# druhý push počká, a když mu mezitím první odnese commity na server nebo týž commit otestuje, skončí bez dalšího smoke. Zámek starší
# než 30 min nebo po mrtvém procesu se přebírá. (2) CELÝ výpis smoke jde do souboru a vady (řádky s ❌) se vypíšou znovu úplně na konci
# — kdo si výstup pushe zkrátí (`| tail`), přišel o to, CO spadlo (CODE-read toho dne: „2 problémy“, ale které, už nešlo zjistit).
#
# 2026-11-28 (CODE-read, owner „8. ano“ přes CODE-tune: „zjisti, proč commit a push trvají neskutečně dlouho“): druhé kolo smoke.
# Když během ~2 min smoke jiná session commitne (sdílená větev main se posune) nebo pushne, hook dřív push zastavil a řekl „pusť znovu“
# — a druhý push pak testoval CELÝ smoke znovu, navíc nad cizím commitem, který mu nepatří (CODE-tune 2026-11-28: 2 ze 4 pushů dvě
# kola; V4 čekal minuty). Otestovaný commit přitom byl v pořádku. Proto hook teď pošle na server PŘESNĚ otestovaný commit sám
# (`git push <remote> <sha>:<větev>` — sha, ne jméno větve, takže HTTPS nemůže podstrčit novější commit; vnořený push projde touto
# branou a smoke přeskočí, protože commit je zapsaný jako prošlý). Nový cizí commit zůstane lokálně a odejde pushem toho, kdo ho udělal.
# Druhé kolo zůstává jen tam, kde je nutné: server má práci, kterou lokálně nemáš (non-fast-forward). A když smoke spadne, hook vypíše
# commity v pushi s autory — vadný commit jiné lane se pozná hned a neopravuje se za ni.
#
# 2026-12-05 (CODE-read, owner „jak to, že se to stalo! už nechci, aby se to opakovalo!“): push visel přes 30 min a čekaly na něj další
# session. Doloženo výpisem procesů (23:43): smoke 362176 (start 23:14) a jeho protipriklady.py (start 23:15) pořád běžely, ač jejich
# pre-push 355408 už byl mrtvý — protipříklady pouštěly znovu ~15 útoků na ㊔ telefon (každý ~1 min) po změně v2 souborů, smoke je
# drží v capture_output, takže 15+ min nepřišel ani řádek a push vypadal jako zaseknutý. Zabitý hook přitom nezabije své děti: osiřelý
# smoke dál žral procesor a zpomaloval další pushe. Proto: (1) STROP — smoke smí běžet nejvýš RUNAR_PREPUSH_LIMIT_S (20 min), pak se
# zabije CELÝ strom procesů (taskkill /T), zámek se pustí a hook řekne proč; protipříklady si hotové útoky ukládají průběžně, další
# push naváže. (2) ŽIVOT — bez výstupu 60 s hook vypíše, že smoke běží a jak dlouho, ať ho nikdo nezabíjí. (3) SIROTEK — zámek nese pid
# smoke; kdo přebírá zámek po mrtvém hooku, zabije i jeho osiřelý smoke (jen proces, jehož příkaz je smoke.py v runar-prepush-*).
# (4) ROURA — výstup se čte, dokud smoke běží, ne dokud se roura zavře: vnuk, který zdědil rouru a žije dál, push už nezdrží.
import atexit, os, shutil, subprocess, sys, tempfile, time

# 2027-01-02 (CODE-tune): push z vedlejší kopie (git worktree) předá hooku GIT_DIR skutečného repa a zdědí ho i smoke. Samotesty, které si
# zakládají zkušební repo (`git init --bare`, `git config user.name t`), tak přepsaly .git/config celého Rúnara: bare = true, podpis „t“, a žádná
# session nemohla commitnout. Repo si git najde ze složky sám. Zkouší test_prepush.py (push z vedlejší kopie).
for _k in ('GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE', 'GIT_PREFIX'): os.environ.pop(_k, None)

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PY = [sys.executable, '-X', 'utf8']
NAD_SDILENYM = ['verify_canonical_files.js', 'verify_memory_index.js']   # hledají neverzované soubory — mají smysl jen tady

def git(*a, **kw):
    return subprocess.run(['git', '-C', REPO] + list(a), capture_output=True, text=True, **kw)

REMOTE = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] else 'origin'   # git předá hooku jméno vzdáleného repa

def server_ma(vetve_):
    """Zeptá se serveru a vrátí (vše_nahoře, posun, ff). Pro každou pushovanou větev vezme sha VZDÁLENÉHO refu (`ls-remote`), chybí-li
    lokálně, stáhne ho (`fetch`). vše_nahoře = každý pushovaný commit je předkem toho, co je na serveru. posun = větve, kde server ukazuje
    jinam, než git čeká (remote sha ze stdin). ff = server je u všech předkem pushovaného commitu (push stačí zopakovat).
    Server nedostupný → (False, [], True): hook pak jede postaru, dotaz push nezastaví."""
    nahore, posun, ff = True, [], True
    for lok, sha, cekano, vzd in vetve_:
        try:
            l = git('ls-remote', REMOTE, vzd, timeout=60)
        except Exception:
            return False, [], True
        if l.returncode != 0:
            return False, [], True
        server = (l.stdout.split() or [''])[0]
        if server and git('cat-file', '-e', server + '^{commit}').returncode != 0:
            try:
                git('fetch', '-q', REMOTE, timeout=60)
            except Exception:
                pass
        znam = bool(server) and git('cat-file', '-e', server + '^{commit}').returncode == 0
        if not server or not znam or git('merge-base', '--is-ancestor', sha, server).returncode != 0:
            nahore = False
        if server and cekano and server != cekano:
            posun.append(vzd.replace('refs/heads/', '') + ': čekán ' + cekano[:7] + ', na serveru ' + server[:7])
        if server and (not znam or git('merge-base', '--is-ancestor', server, sha).returncode != 0):
            ff = False
    return bool(vetve_) and nahore, posun, ff

def uz_nahore(kdy):
    print('\n[pre-push] ✅ ' + kdy + ' už server tvoje commity má — nesl je push jiné session (sdílená větev). Není co pushovat.')
    print('  Řádek „error: failed to push some refs“ pod tímhle je jen git, který hlásí zastavený push — nic se neztratilo.')
    sys.exit(1)

PROSLO = os.path.join(git('rev-parse', '--git-common-dir').stdout.strip() or os.path.join(REPO, '.git'), 'runar-prepush-proslo.txt')
if not os.path.isabs(PROSLO):
    PROSLO = os.path.join(REPO, PROSLO)

ZAMEK = os.path.join(os.path.dirname(PROSLO), 'runar-prepush-zamek.txt')
LOG = os.path.join(os.path.dirname(PROSLO), 'runar-prepush-posledni.log')
LIMIT_S = int(os.environ.get('RUNAR_PREPUSH_LIMIT_S', '1200'))   # strop smoke (2026-12-05); běžně 2 min, s útoky na ㊔ až ~15 min
ZAMEK_STARY = LIMIT_S + 5 * 60   # s; živý hook nikdy nedrží zámek déle než strop smoke + rezerva

def zabij_strom(pid):
    if os.name == 'nt':
        try:
            subprocess.run(['taskkill', '/T', '/F', '/PID', str(pid)], capture_output=True, timeout=60)
        except subprocess.TimeoutExpired:
            pass   # 2026-12-29: po probuzení počítače taskkill nestihl minutu a hook spadl výpisem Pythonu místo vysvětlení
    else:
        try:
            os.killpg(pid, 9)
        except Exception:
            try:
                os.kill(pid, 9)
            except Exception:
                pass

def _je_nas_smoke(pid):
    """Je pid pořád NÁŠ smoke (příkaz smoke.py v runar-prepush-*)? Chrání před zabitím cizího procesu se zrecyklovaným pid."""
    try:
        if os.name == 'nt':
            q = subprocess.run(['powershell', '-NoProfile', '-Command',
                                '(Get-CimInstance Win32_Process -Filter "ProcessId=%d").CommandLine' % pid],
                               capture_output=True, text=True, timeout=60)
            cmd = q.stdout
        else:
            cmd = open('/proc/%d/cmdline' % pid).read()
        cmd = cmd.replace('\\', '/')
        return 'runar-prepush-' in cmd and 'smoke.py' in cmd
    except Exception:
        return False

def uklid_sirotka(obsah):
    """Zámek po mrtvém hooku: třetí pole = pid jeho smoke. Žije-li ještě a je to opravdu náš smoke, zabije se celý strom."""
    try:
        spid = int(obsah.split()[2])
    except Exception:
        return
    if _zije(spid) and _je_nas_smoke(spid):
        zabij_strom(spid)
        print('[pre-push] ukončen osiřelý smoke %d po zabitém pushi (běžel by dál naprázdno a zdržoval ostatní)' % spid)

def _zije(pid):
    try:
        q = subprocess.run(['tasklist', '/FI', 'PID eq %d' % pid, '/NH'], capture_output=True, text=True, timeout=20)
        return str(pid) in q.stdout
    except Exception:
        return True   # nejde zjistit (jiný systém) → rozhodne stáří zámku

def zamek_dopis_smoke(spid):
    try:
        z = open(ZAMEK, encoding='utf-8').read().split()
        if z and z[0] == str(os.getpid()):
            with open(ZAMEK, 'w', encoding='utf-8') as f:
                f.write('%s %s %d' % (z[0], z[1] if len(z) > 1 else '-', spid))
    except Exception:
        pass

def zamek_pust():
    try:
        if open(ZAMEK, encoding='utf-8').read().split()[0] == str(os.getpid()):
            os.remove(ZAMEK)
    except Exception:
        pass

def zamek_vezmi(popis):
    """Vezme zámek; vrátí True, když se na jinou session čekalo."""
    cekal = False
    while True:
        try:
            fd = os.open(ZAMEK, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            os.write(fd, ('%d %s' % (os.getpid(), popis)).encode('utf-8'))
            os.close(fd)
            atexit.register(zamek_pust)
            return cekal
        except FileExistsError:
            try:
                stari = time.time() - os.path.getmtime(ZAMEK)
            except OSError:
                continue   # právě zmizel
            try:
                obsah = open(ZAMEK, encoding='utf-8').read()
                pid = int(obsah.split()[0])
            except Exception:
                obsah, pid = '', 0
            if stari > ZAMEK_STARY or (pid and not _zije(pid)) or (not pid and stari > 60):
                uklid_sirotka(obsah)
                try:
                    os.remove(ZAMEK)
                except OSError:
                    pass
                continue
            if not cekal:
                print('[pre-push] smoke teď pouští jiná session (proces %d, %d s) — čekám, dva naráz se navzájem shazují…' % (pid, stari))
                sys.stdout.flush()
            cekal = True
            time.sleep(5)

def uz_proslo(cil_, zaklad_):
    try:
        p = open(PROSLO, encoding='utf-8').read().split()
    except Exception:
        return False
    return len(p) >= 1 and p[0] == cil_ and (len(p) < 2 or not p[1] or not zaklad_
                                             or git('merge-base', '--is-ancestor', p[1], zaklad_).returncode == 0)

def smoke_s_logem(cmd, cwd, env):
    """Pustí smoke, výstup tiskne i ukládá do LOG; vrátí (returncode, řádky s ❌). returncode None = smoke přerušen po LIMIT_S."""
    import queue, threading
    vady = []
    env = dict(env, PYTHONUNBUFFERED='1')
    with open(LOG, 'w', encoding='utf-8') as f:
        p = subprocess.Popen(cmd, cwd=cwd, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace',
                             **({} if os.name == 'nt' else {'start_new_session': True}))
        zamek_dopis_smoke(p.pid)
        fronta = queue.Queue()
        def cti():
            for l in p.stdout:
                fronta.put(l)
            fronta.put(None)
        threading.Thread(target=cti, daemon=True).start()
        start = posledni = minule = time.time()
        spal = 0.0   # uspaný počítač se do stropu nepočítá (2026-12-29: víko zavřené v polovině, po probuzení hook smoke zabil)
        konec_procesu = None
        while True:
            try:
                l = fronta.get(timeout=5)
            except queue.Empty:
                l = ''
            if l is None:
                break
            ted = time.time()
            if ted - minule > 60:   # smyčka jinak tiká nejvýš po 5 s
                spal += ted - minule
            minule = ted
            if l:
                posledni = ted
                sys.stdout.write(l)
                f.write(l)
                if '❌' in l:
                    vady.append(l.strip())
                continue
            if p.poll() is not None:
                konec_procesu = konec_procesu or ted
                if ted - konec_procesu > 10:
                    break   # smoke skončil, rouru drží jen zděděný vnuk — dál se nečeká
            elif ted - start - spal > LIMIT_S:
                zabij_strom(p.pid)
                zprava = ('\n[pre-push] ❌ smoke nedoběhl do %d min — přerušen i se všemi podprocesy. Hotové útoky protipříkladů zůstaly uložené, '
                          'další push naváže. Celý výpis: %s\n' % (LIMIT_S // 60, LOG.replace('\\', '/')))
                sys.stdout.write(zprava)
                f.write(zprava)
                vady.append('smoke nedoběhl do %d min (strop RUNAR_PREPUSH_LIMIT_S) — přerušen' % (LIMIT_S // 60))
                try:
                    p.wait(timeout=30)
                except Exception:
                    pass
                return None, vady
            elif ted - posledni >= 60:
                posledni = ted
                sys.stdout.write('[pre-push] smoke běží %d min (strop %d min) — nevisí, jen dlouho počítá (útoky na kontroly umí trvat minuty). '
                                 'Nezabíjej ho.\n' % ((ted - start - spal) // 60, LIMIT_S // 60))
            sys.stdout.flush()
        p.wait()
    sys.stdout.flush()
    return p.returncode, vady

# Co se pushuje: stdin nese „<local ref> <local sha> <remote ref> <remote sha>“; mazání větve má local sha samé nuly.
shas, zaklady, vetve = [], [], []
try:
    for line in sys.stdin.read().splitlines():
        p = line.split()
        if len(p) >= 2 and p[1].strip('0'):
            shas.append(p[1])
            vetve.append((p[0], p[1], p[3] if len(p) >= 4 and p[3].strip('0') else '', p[2] if len(p) >= 3 else p[0]))
            # (lokální ref, testovaný commit, co git čeká na serveru, vzdálený ref)
            if len(p) >= 4 and p[3].strip('0'):
                zaklady.append(p[3])
except Exception:
    pass
cil = shas[-1] if shas else git('rev-parse', 'HEAD').stdout.strip()
# Základ = co už má server (remote sha ze stdin); u nové větve merge-base s origin/main. Kontroly „co přibylo“ (verify_new_duplicates,
# verify_fresh_dates) srovnávají proti němu — proti HEAD by při pushi viděly prázdný rozdíl (commitnutá práce = HEAD). 2026-10-10:
# tím prošel 3× zdvojený odstavec v BACKLOGu. Když základ nejde zjistit, proměnná se nenastaví a kontroly běží postaru.
zaklad = zaklady[-1] if zaklady else git('merge-base', cil, 'origin/main').stdout.strip()
if zaklad and git('cat-file', '-e', zaklad + '^{commit}').returncode != 0:
    zaklad = ''

# Remote sha ve stdin = co git na serveru našel při startu pushe (ne zastaralá sledovací větev; lifecycle test 2026-10-30).
if not vetve:
    print('[pre-push] nic nového k odeslání (server ten commit už má, nebo jde jen o smazání větve) — smoke se nepouští.')
    sys.exit(0)
if vetve:
    _nahore, _posun, _ff = server_ma(vetve)
    if _nahore:
        uz_nahore('Ještě před kontrolou')
    if not _ff:
        print('\n[pre-push] ZASTAVENO ještě před kontrolou — na serveru je práce, kterou nemáš. `git pull`, pak push znovu.')
        sys.exit(1)
    if uz_proslo(cil, zaklad):
        print('[pre-push] commit ' + cil[:7] + ' už smoke prošel (základ jen postoupil dopředu) — znovu se netestuje.')
        print('[pre-push] OK')
        sys.exit(0)

def commity_v_pushi():
    """Commity zaklad..cil jako „hash autor: předmět“ (pro výpis, kdo co do pushe přinesl)."""
    rozsah = (zaklad + '..' + cil) if zaklad else ('-20', cil)
    a = ['log', '--format=%h %an: %s'] + ([rozsah] if isinstance(rozsah, str) else list(rozsah))
    return [l[:110] for l in git(*a).stdout.splitlines() if l.strip()]

def cizi_kod():
    """Změny kódu od víc autorů v jednom pushi: kdo pushuje, projde i cizí (owner 2026-12-30 „pred zapisem zkontroluj, ze to jina session
    udelala spravne. pokud je neco off, tak opravis“). Jen řekne, nic nezastavuje."""
    if not zaklad:
        return
    r = [l for l in git('log', '--format=%h %an: %s', zaklad + '..' + cil, '--', 'v2', 'supabase/functions', 'web', 'hooks').stdout.splitlines() if l.strip()]
    if len({l.split(' ', 1)[1].split(':')[0] for l in r}) < 2:
        return
    print('[pre-push] V pushi je kód od víc session — cizí změny projdi, co je vedle, oprav a řekni to autorovi (owner 2026-12-30):')
    for l in r[:12]:
        print('  ' + l[:110])

def verze_appky():
    """Kdy půjdou změny appky z tohohle pushe ven (2026-12-27, owner T-28): jednou denně ve 20:00 z GitHubu, vážná chyba hned. Jen řekne,
    nic nezastavuje. VELKA_DAVKA: běžný den mívá 3–5 verzí, 2026-12-26 jich bylo 11 a to už owner nechce („at toho zase neni extremne moc“)."""
    import datetime
    VELKA_DAVKA = 8
    if not zaklad or not git('diff', '--name-only', zaklad, cil, '--', 'v2', 'hosting').stdout.strip():
        return
    if '[ihned:' in git('log', '--format=%B', zaklad + '..' + cil).stdout:
        print('[pre-push] appka: commit má značku [ihned: …] → nová verze jde ven hned po pushi.')
        return
    ted = datetime.datetime.now(datetime.timezone.utc)
    od = ted.replace(hour=20, minute=0, second=0, microsecond=0)
    if od > ted:
        od -= datetime.timedelta(days=1)
    n = len(git('log', '--format=%h', '--since=' + od.isoformat(), cil, '--', 'v2/sw.js').stdout.split())
    kam = 'dnes' if ted.hour < 20 else 'zítra'
    print('[pre-push] appka: nová verze půjde ven %s večer po 20:00, GitHub ji umí zdržet i do rána (čeká jich %d). Vážná chyba (přihlášení, čtení, ztráta dat, peníze) = '
          '[ihned: důvod] ve zprávě commitu.' % (kam, n))
    if n > VELKA_DAVKA:
        print('[pre-push] ⚠ appka: dávka už je velká (%d verzí) — další změny vzhledu a chování nech na příští den (owner 2026-12-27).' % n)

def posli_otestovane(proc):
    """Pošle na server přesně otestované commity (sha, ne jméno větve); vrátí True, když to prošlo.
    Vnořený push jde přes tuhle bránu znovu — commit je zapsaný jako prošlý, smoke se nepustí. Jen jedna úroveň vnoření."""
    if os.environ.get('RUNAR_PREPUSH_VNORENY'):
        return False
    env = dict(os.environ, RUNAR_PREPUSH_VNORENY='1')
    print('\n[pre-push] ' + proc + ' — posílám otestovaný commit ' + cil[:7] + ' sám (přesně ten, který prošel)…')
    sys.stdout.flush()
    for _lok, sha, _cekano, vzd in vetve:
        try:
            q = git('push', REMOTE, sha + ':' + vzd, env=env, timeout=600)
        except Exception as e:
            print('  push selhal: ' + str(e))
            return False
        if q.returncode != 0:
            print('  push selhal:')
            print('\n'.join('     ' + l for l in ((q.stdout or '') + (q.stderr or '')).splitlines()[-8:]))
            return False
        for l in ((q.stdout or '') + (q.stderr or '')).splitlines():
            if l.startswith('[pre-push]'):
                print('  (vnořený push) ' + l[len('[pre-push] '):])
    return True

def zapsat_proslo():
    try:
        with open(PROSLO, 'w', encoding='utf-8') as f:
            f.write(cil + ' ' + (zaklad or ''))
    except Exception:
        pass   # zápis paměti nesmí push zastavit

def postaru(duvod):
    print('[pre-push] ' + duvod + ' — smoke nad sdíleným stromem (postaru).')
    r = subprocess.run(PY + [os.path.join(REPO, 'smoke.py')], cwd=REPO)
    if r.returncode != 0:
        print('\n[pre-push] ZABLOKOVÁNO — smoke neprošel. Oprav to, nebo `git push --no-verify`.')
        sys.exit(1)
    zapsat_proslo()
    print('[pre-push] OK')
    sys.exit(0)

# Úklid (2026-10-14, CODE-read, owner „2. ano, smaž to“ u zapomenuté kopie): spadlý nebo zabitý push nechá svou kopii v %TEMP% a v
# `git worktree list` — našla se jedna tři dny stará (z 2026-10-11, kdy ㊺ visel 48 min). Kopie starší než 2 h se smažou; živý push trvá minuty.
try:
    import time
    for radek in git('worktree', 'list', '--porcelain').stdout.splitlines():
        if radek.startswith('worktree ') and 'runar-prepush-' in radek:
            cesta = radek[len('worktree '):].strip()
            if os.path.isdir(cesta) and time.time() - os.path.getmtime(cesta) > 2 * 3600:
                git('worktree', 'remove', '--force', cesta)
                shutil.rmtree(cesta, ignore_errors=True)
                print('[pre-push] uklizena osiřelá kopie ' + os.path.basename(cesta))
    git('worktree', 'prune')
except Exception:
    pass   # úklid nesmí push zastavit

if zamek_vezmi(cil[:7]) and vetve:
    _nahore, _posun, _ff = server_ma(vetve)
    if _nahore:
        uz_nahore('Během čekání na kontrolu jiné session')
    if uz_proslo(cil, zaklad):
        print('[pre-push] commit ' + cil[:7] + ' mezitím prošel smoke jiné session — znovu se netestuje.')
        print('[pre-push] OK')
        sys.exit(0)

tmp = tempfile.mkdtemp(prefix='runar-prepush-')
w = git('worktree', 'add', '--detach', tmp, cil)
if w.returncode != 0:
    shutil.rmtree(tmp, ignore_errors=True)
    postaru('čistou kopii commitu se nepodařilo vytvořit (' + (w.stderr.strip().splitlines() or ['?'])[-1] + ')')
ok = True
try:
    print('[pre-push] smoke v čisté kopii commitu ' + cil[:7] + ' (cizí rozdělaná práce ve sdíleném stromě se nepočítá)…')
    env = dict(os.environ, RUNAR_ROOT=tmp.replace('\\', '/'))
    if zaklad:
        env['RUNAR_BASE'] = zaklad
        print('[pre-push] „co přibylo“ se měří proti ' + zaklad[:7] + ' (co už má server)')
    _rc, VADY = smoke_s_logem(PY + [os.path.join(tmp, 'smoke.py')], tmp, env)
    ok = _rc == 0
    cizi_kod()
    print('[pre-push] soubory zapomenuté mimo git (sdílený strom)…')
    for s in NAD_SDILENYM:
        try:
            q = subprocess.run(['node', os.path.join(REPO, 'scripts', s)], cwd=REPO, capture_output=True, text=True, encoding='utf-8', timeout=180)
        except subprocess.TimeoutExpired:
            q = subprocess.CompletedProcess([], 1, 'FAIL  ' + s + ' nedoběhl do 3 min — přerušen', '')
        posledni = [l for l in (q.stdout or '').splitlines() if l.strip()][-1:] or ['?']
        print('  ' + ('✅ ' if q.returncode == 0 else '❌ ') + posledni[0])
        if q.returncode != 0:
            ok = False
            print('\n'.join('     ' + l for l in (q.stdout or '').splitlines()[:-1]))
finally:
    git('worktree', 'remove', '--force', tmp)
    shutil.rmtree(tmp, ignore_errors=True)
    git('worktree', 'prune')
    zamek_pust()

if not ok:
    print('\n[pre-push] CO SPADLO (celý výpis: ' + LOG.replace('\\', '/') + '):')
    for v in (globals().get('VADY') or ['(žádný řádek s ❌ — čti celý výpis)']):
        print('  ' + v)
    _c = commity_v_pushi()
    if _c:
        print('\n[pre-push] V pushi jsou tyto commity (sdílená větev nese i cizí) — spadlo-li to na commitu jiné lane, oprav to a řekni jí to (owner 2026-12-30):')
        for l in _c[:15]:
            print('  ' + l)
    print('\n[pre-push] ZABLOKOVÁNO — smoke neprošel. Oprav to, nebo `git push --no-verify`.')
    sys.exit(1)
zapsat_proslo()   # commit prošel — platí i tehdy, když se mezitím posunula větev nebo server
verze_appky()
posunute, nove = [], []
for ref, sha, _cekano, _vzd in vetve:
    ted = git('rev-parse', '--verify', '-q', ref).stdout.strip()
    if ted and ted != sha:
        posunute.append(ref.replace('refs/heads/', '') + ': otestován ' + sha[:7] + ', teď ' + ted[:7])
        nove += [l[:110] for l in git('log', '--format=%h %an: %s', sha + '..' + ted).stdout.splitlines() if l.strip()]
_nahore, _posun, _ff = server_ma(vetve)
if _nahore:
    uz_nahore('Během kontroly')
if posunute or _posun:
    proc = ('během kontroly přibyl commit (' + '; '.join(posunute) + ')') if posunute else ''
    if _posun:
        proc += (' a ' if proc else '') + 'během kontroly pushla jiná session (' + '; '.join(_posun) + ')'
    if not _ff:
        print('\n[pre-push] ZASTAVENO — ' + proc + '.')
        print('  Na serveru je práce, kterou nemáš: `git pull`, pak push znovu (nový stav projde smoke znovu).')
        sys.exit(1)
    if posli_otestovane(proc):
        print('\n[pre-push] ✅ HOTOVO — otestovaný commit ' + cil[:7] + ' je na serveru. Push NEOPAKUJ.')
        if nove:
            print('  Commity, které přibyly během kontroly, zůstaly lokálně a odejdou pushem toho, kdo je udělal (je-li některý tvůj, pushni ho):')
            for l in nove[:10]:
                print('    ' + l)
        print('  Řádek „error: failed to push some refs“ pod tímhle je jen git, který hlásí zastavený původní push — přes HTTPS by poslal')
        print('  jméno větve, tedy i neotestovaný nový commit. Tvoje práce je nahoře.')
        sys.exit(1)
    print('\n[pre-push] ZABLOKOVÁNO — ' + proc + ' a otestovaný commit se nepodařilo poslat samostatně.')
    print('  Pusť push znovu' + (' — commit ' + cil[:7] + ' už prošel, a je-li pořád špičkou, smoke se přeskočí.' if not posunute else '.'))
    sys.exit(1)
print('[pre-push] OK')
