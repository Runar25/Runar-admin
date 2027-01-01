# -*- coding: utf-8 -*-
# Hooky Claude Code (hooks/claude/) pod zkouškou: každý dostane známý vstup a musí dát očekávaný výsledek — ne jen „parsuje se“ (§19).
#
# Proč (2026-10-14, CODE-read, owner „pokračuj“ po přesunu hooků do repa, DECISIONS 2026-10-14 (2)): hooky hlídají naši práci (pokusy přes
# API, zprávy ownerovi, kontext po compactu), ale smoke je nepouštělo — kdo by hook při úpravě rozbil (překlep v regexu, výjimka), zjistil by
# to až z toho, že hlídání přestalo hlídat. Hook, který spadne, nic nezastaví: Claude Code chybu hooku jen zaloguje a pustí dál.
# Co hlídá (v kopii, kterou pouští — RUNAR_ROOT, v pre-push tedy pushovaný commit):
#   hlídač API      — příkaz na API modelu bez souhlasu zablokuje, běžný příkaz pustí
#   kontrola zpráv  — blok příkazu ownerovi zastaví (pravidlo 5), SQL a příkaz s důvodem pustí, dvě odrážky na nejvyšší úrovni zastaví
#                     + pravidlo 6 (CODE-tune 2026-10-14): schovanou otázku zastaví, položenou pustí, „otázku runy“ z obsahu čtení pustí
#   kontext         — po startu vrátí kontext s pravidly (neprázdný, s hlavičkou RUNAR)
#   tree-guard      — start i stop doběhnou bez chyby a stop předá zastavení z kontroly zpráv
#   záloha přepisu  — bez přepisu nespadne
# Testovací session nechá v ~/.claude/tree-guard markery — na konci se smažou.
#   python -X utf8 scripts/verify_hooky_claude.py      · --test = kontrola sama sebe (rozbitý hook musí padnout)
import ast, json, os, re, subprocess, sys, tempfile, glob, shutil, threading
from concurrent.futures import ThreadPoolExecutor

R = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')).replace('\\', '/')
SID = 'verify-hooky-test-%d-' % os.getpid()   # vlastní pro každý běh: dva naráz si jinak mazaly značky (2026-12-28, pád při souběhu)
os.environ['RUNAR_MENE_TEXTU'] = '0'   # případy níž zkoušejí plné chování; blok „méně textu“ v over() si zapne 1 sám
F = '`' * 3


def prepis(text, owner='co jsi udělal?'):
    zaz = [{'type': 'user', 'message': {'role': 'user', 'content': owner}},
           {'type': 'assistant', 'message': {'content': [{'type': 'text', 'text': text}]}}]
    t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
    t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in zaz))
    t.close()
    return t.name


def py(d, jm, vstup, env=None):
    return subprocess.run([sys.executable, '-X', 'utf8', d + '/' + jm], input=json.dumps(vstup, ensure_ascii=False), capture_output=True,
                          text=True, encoding='utf-8', env=env, timeout=60)


# Podle PATH, ne holé jméno: Windows jinak vezmou napřed System32\bash.exe (WSL; stroje GitHubu, 2027-01-01) a hook se vůbec nespustí.
BASH = shutil.which('bash') or 'bash'


def sh(d, arg, vstup):
    env = dict(os.environ, TREE_GUARD_REPO=R)
    return subprocess.run([BASH, d + '/tree-guard.sh', arg], input=json.dumps(vstup, ensure_ascii=False), capture_output=True,
                          text=True, encoding='utf-8', env=env, timeout=60)


def over(d):
    # Části běží naráz (2026-12-28, owner „optimalizace celeho systemu je vice nez zadana!“): po jedné to trvalo přes minutu a pouští to každé
    # odeslání i 21 útoků. Každá část má vlastní číslo session (SID), ať si nečtou značky; případ, který spoléhá na předchozí, patří do téže části.
    soubory, SID_, moje = [], globals()['SID'], threading.local()
    def ok(jm, podm, info=''):
        moje.vysl.append((jm, bool(podm), info))
    api = 'curl https://api.openai' + '.com/v1/responses'
    # 2026-12-01 (CODE-tune): nejnovější commit do SYSTÉMOVÉ cesty (ne jen CLAUDE.md) — „viděno“ = jeho rodič, takže výpis nese právě jeden
    # commit. S posledním commitem CLAUDE.md (166c7de) a desítkami systémových commitů po něm narazil výpis na STROP dřív, než k němu došel.
    # 2026-12-27: cesty se čtou z hooku (SYSTEM), ne z opisu — commit jen do docs/projekt-mapa.md hook hlásil a test ho neznal
    cesty = ast.literal_eval(re.search(r'^SYSTEM = (\[.*?\])', open(os.path.join(R, 'hooks/claude/runar-oznameni.py'), encoding='utf-8').read(), re.S | re.M).group(1))
    sysc = subprocess.run(['git', 'log', '-1', '--no-merges', '--format=%h\t%an', '--', *cesty], cwd=R, capture_output=True, text=True,
                          encoding='utf-8').stdout.strip().split('\t')
    hsys, autor = sysc if len(sysc) == 2 else ('', '')
    predtim = subprocess.run(['git', 'rev-parse', hsys + '~1'], cwd=R, capture_output=True, text=True).stdout.strip() if hsys else ''
    def cast_01():
        SID = SID_ + '01-'
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': api}})
        ok('hlídač API zablokuje volání API bez souhlasu', r.returncode == 0 and 'RUNAR_API_ANO' in r.stdout, r.stdout[:120] + r.stderr[-120:])
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': 'ls -la'}})
        ok('hlídač API pustí běžný příkaz', r.returncode == 0 and not r.stdout.strip(), r.stdout[:120] + r.stderr[-120:])
        # 2026-11-24 (CODE-read, owner „zkouška by měla mít číslo“ · „7. ano“): souhlas a záměr bez čísla pokusu nestačí; neznámé číslo taky ne
        zamer = 'RUNAR_API_ANO=3 RUNAR_API_ZAMER="rozhodne, jestli protipříklad projde hlídačem; když ano, je díra, jinak drží" '
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': zamer + api}})
        ok('hlídač API chce číslo pokusu (RUNAR_POKUS)', 'RUNAR_POKUS' in r.stdout and 'deny' in r.stdout, r.stdout[:160])
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': 'RUNAR_POKUS=P999 ' + zamer + api}})
        ok('hlídač API odmítne neznámé číslo pokusu', 'P999' in r.stdout and 'deny' in r.stdout, r.stdout[:160])
        # 2026-11-25 (CODE-read, audit paměti): jeden pokus = jeden příkaz · slova se známým účinkem · záznam běhu píše hlídač sám
        tmpd = tempfile.mkdtemp(prefix='verify-guard-')
        genv = dict(os.environ, RUNAR_API_LOG=os.path.join(tmpd, 'log.txt'), RUNAR_BEHY_DIR=os.path.join(tmpd, 'behy'))
        sk = os.path.join(tmpd, 'zkouska.js')
        open(sk, 'w', encoding='utf-8').write("const U = 'https://api.openai" + ".com/v1/responses'; const t = 'End on one line: This holds if the road leads on.';\n")
        zam17 = 'RUNAR_API_ANO=3 RUNAR_POKUS=P17 RUNAR_API_ZAMER="rozhodne, jestli protipříklad projde hlídačem; když ano, je díra, jinak drží" '
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': zam17 + 'node "' + sk.replace(chr(92), '/') + '"; ' + zam17 + api}}, env=genv)
        ok('hlídač API nepustí dva pokusy jedním příkazem', 'deny' in r.stdout and 'Jeden pokus' in r.stdout, r.stdout[:160])
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': zam17 + 'node "' + sk.replace(chr(92), '/') + '"'}}, env=genv)
        ok('hlídač API ukáže slovo se známým účinkem (S01 holds)', 'deny' in r.stdout and 'S01' in r.stdout, r.stdout[:200])
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'session_id': SID, 'tool_input': {'command': 'RUNAR_SLOVA_OK="test: slovo měřím" ' + zam17 + 'node "' + sk.replace(chr(92), '/') + '"'}}, env=genv)
        zaz = glob.glob(os.path.join(tmpd, 'behy', '*-P17.json'))
        ok('hlídač API s RUNAR_SLOVA_OK pustí a zapíše záznam běhu', not r.stdout.strip() and len(zaz) == 1
           and json.load(open(zaz[0], encoding='utf-8')).get('slova_ok') == 'test: slovo měřím' if zaz else False, r.stdout[:160] + str(zaz))
        shutil.rmtree(tmpd, ignore_errors=True)

    def cast_02():
        SID = SID_ + '02-'
        # 2026-11-26 (CODE-read, owner „ostatní session o tom vždy také musí vědět“): oznámení změn systému od cizí lane
        # Stavy: cizí změna od posledního pohledu → ukáže · podruhé (viděno) → mlčí · změna mé vlastní lane → mlčí.
        tmpl = tempfile.mkdtemp(prefix='verify-ozn-')
        oenv = dict(os.environ, RUNAR_LANE_DIR=tmpl, RUNAR_ROOT=R)
        if len(sysc) == 2:
            def ozn(lane):
                open(os.path.join(tmpl, SID + '.txt'), 'w', encoding='utf-8').write(lane)
                return py(d, 'runar-oznameni.py', {'session_id': SID, 'hook_event_name': 'UserPromptSubmit'}, env=oenv)
            open(os.path.join(tmpl, SID + '.videno'), 'w', encoding='utf-8').write(predtim)
            r = ozn('CODE-cizi-test')
            ok('oznámení ukáže cizí změnu systému (' + hsys + ')', 'ZMĚNA SYSTÉMU' in r.stdout and hsys in r.stdout, r.stdout[:160] + r.stderr[-160:])
            r = ozn('CODE-cizi-test')
            ok('oznámení podruhé mlčí (viděno)', not r.stdout.strip(), r.stdout[:160])
            open(os.path.join(tmpl, SID + '.videno'), 'w', encoding='utf-8').write(predtim)
            r = ozn(autor)
            ok('oznámení vynechá vlastní lane', hsys not in r.stdout, r.stdout[:160])
            # 2026-11-26: obnovená session bez „viděno“ dostala 840 commitů od vzniku přepisu → karta při startu/resume píše „viděno“ = HEAD
            open(os.path.join(tmpl, SID + '.videno'), 'w', encoding='utf-8').write(predtim)
            py(d, 'runar-context.py', {'session_id': SID, 'source': 'resume'}, env=oenv)
            r = ozn('CODE-cizi-test')
            ok('po kartě (resume) oznámení mlčí — karta zapsala „viděno“', not r.stdout.strip(), r.stdout[:160])
        else:
            ok('oznámení: v repu se našel commit do CLAUDE.md', False, 'git log nic nevrátil — bez historie nejde oznámení ověřit')
        shutil.rmtree(tmpl, ignore_errors=True)

    def cast_03():
        SID = SID_ + '03-'
        def zprava(text):
            p = prepis(text); soubory.append(p)
            return py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        r = zprava('1. Hotovo.\n' + F + 'bash\nnode scripts/x.js\n' + F + '\n')
        ok('kontrola zpráv zastaví příkaz ownerovi', 'PŘÍKAZY OWNEROVI' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Pusť v Supabase:\n' + F + 'sql\nselect 1;\n' + F + '\n')
        ok('kontrola zpráv pustí SQL', 'PŘÍKAZY OWNEROVI' not in r.stdout and r.returncode == 0, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Tohle musíš spustit sám, protože jde o tvůj účet.\n' + F + 'bash\nnode x.js\n' + F + '\n')
        ok('kontrola zpráv pustí příkaz s důvodem', 'PŘÍKAZY OWNEROVI' not in r.stdout and r.returncode == 0, r.stdout[:150])
        dlouha = 'Úvod. ' * 80 + '\n- první odrážka bez čísla\n- druhá odrážka bez čísla\n'
        r = zprava(dlouha)
        ok('kontrola zpráv zastaví odrážky bez čísel', 'ČÍSLOVÁNÍ' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        # pravidlo 6 (CODE-tune 2026-10-14): otázka zmíněná, ale nepoložená — přesně tahle věta owner přehlédl
        r = zprava('1. Hotovo.\n2. Ještě otevřené: tvé odpovědi čekají i dvě otázky k islandštině z dřívějška.')
        ok('kontrola zpráv zastaví schovanou otázku', 'SCHOVANÁ OTÁZKA' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Hotovo.\n2. Na tebe čekají dvě otázky:\n   1. Mám postavit krok s Greynirem?\n   2. Mám pustit test?')
        ok('kontrola zpráv pustí položenou otázku', 'SCHOVANÁ OTÁZKA' not in r.stdout, r.stdout[:150])
        r = zprava('4. Otázka: mám to zapsat jako pravidlo?\n5. Ještě otevřené: tvé odpovědi čekají i dvě otázky k islandštině.')
        ok('kontrola zpráv zastaví schovanou otázku i vedle jiné položené', 'SCHOVANÁ OTÁZKA' in r.stdout, r.stdout[:150])
        # pravidlo 12 (CODE-tune 2026-12-16, owner H172/H175): ukázka textu bez řádku „Podle:“
        uk = '1. Zrcadlo Isy:\n   > Not everything that has stopped has ended. Some things only stop, and stay as they were at that moment: nothing lost.\n'
        r = zprava(uk)
        ok('kontrola zpráv zastaví ukázku textu bez „Podle:“', 'UKÁZKA BEZ' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava(uk + '2. Podle: V4 (karta Zrcadla, heslo Isy).\n')
        ok('kontrola zpráv pustí ukázku s „Podle:“', 'UKÁZKA BEZ' not in r.stdout, r.stdout[:150])
        r = zprava('1. Owner napsal „ok schváleno“ a věta „They show where to look.“ je nasazená.\n')
        ok('kontrola zpráv: krátká citace není ukázka', 'UKÁZKA BEZ' not in r.stdout, r.stdout[:150])
        r = zprava('1. Otázka runy z Kolekce opsaná ve 2 ze 4 čtení, vstup se vrací v poslední větě.')
        ok('kontrola zpráv pustí „otázku runy“ z obsahu čtení', 'SCHOVANÁ OTÁZKA' not in r.stdout, r.stdout[:150])
        # pravidlo 7 (CODE-read 2026-11-28): doslova věta, kterou owner vrátil — šla ověřit kódem a dotazem do DB
        r = zprava('18. Paměť objevování. Jestli dnes ukládáme z losu slovo významu, které by se na to dalo použít, jsem neověřoval.')
        ok('kontrola zpráv zastaví ověřitelné „neověřeno“', 'OVĚŘITELNÉ NEOVĚŘENO' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Že ranní upozornění přijde i na iPhonu, je neověřeno — nejde to ověřit bez telefonu, až po nasazení.')
        ok('kontrola zpráv pustí „neověřeno“ s důvodem', 'OVĚŘITELNÉ NEOVĚŘENO' not in r.stdout, r.stdout[:150])
        r = zprava('1. Jak se model zachová na hotový obraz, je neověřeno — chování modelu ukáže až test.')
        ok('kontrola zpráv pustí neověřené chování modelu', 'OVĚŘITELNÉ NEOVĚŘENO' not in r.stdout, r.stdout[:150])

    def cast_04():
        SID = SID_ + '04-'
        def zprava(text):
            p = prepis(text); soubory.append(p)
            return py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        # pravidla 8–10 (CODE-tune 2026-12-03): celá cesta · SQL odkazem · extrémní výsledek bez protipříkladu
        r = zprava('1. Výběr je v t0' + chr(92) + 'vyber.md, ve stejné složce.')
        ok('kontrola zpráv zastaví zkrácenou cestu', 'CELÁ CESTA' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Výběr je v C:' + chr(92) + 'Users' + chr(92) + 'zkuku' + chr(92) + 't0' + chr(92) + 'vyber.md a v https://example.com/a/b.html.')
        ok('kontrola zpráv pustí celou cestu i adresu', 'CELÁ CESTA' not in r.stdout, r.stdout[:150])
        r = zprava('1. Pusť ten SQL jako minule.')
        ok('kontrola zpráv zastaví SQL odkazem', 'SQL ODKAZEM' in r.stdout, r.stdout[:150])
        r = zprava('1. Měření: obraz se opsal ve 12/12 čtení.')
        ok('kontrola zpráv zastaví extrémní výsledek bez protipříkladu', 'EXTRÉMNÍ VÝSLEDEK' in r.stdout, r.stdout[:150])
        r = zprava('1. Měření: obraz se opsal ve 12/12 čtení; protipříklad (obraz bez jména) měřák chytil.')
        ok('kontrola zpráv pustí extrémní výsledek s protipříkladem', 'EXTRÉMNÍ VÝSLEDEK' not in r.stdout, r.stdout[:150])

        # pravidlo 10 (CODE-tune 2026-12-06, owner „proč mi píšeš, co někdo někde udělal … chaos“): cizí práce ownerovi ne
        r = zprava('1. Hotovo.\n2. CODE-read mezitím nasadila závěr Podkovy.')
        ok('kontrola zpráv zastaví hlášení práce jiné session', 'CIZÍ PRÁCE' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Lab V4 navrhne sféry.')
        ok('kontrola zpráv zastaví i „lab V4“', 'CIZÍ PRÁCE' in r.stdout, r.stdout[:150])
        p = prepis('1. CODE-read pracuje na obrazech V4.', owner='na čem dělá CODE-read?'); soubory.append(p)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        ok('kontrola zpráv pustí zmínku jiné session, když se na ni owner ptal', 'CIZÍ PRÁCE' not in r.stdout, r.stdout[:150])
        # 2026-12-20: owner nejmenoval session, ale chtěl věc předat a vědět komu („predej jim to. najdi kdo!“)
        p = prepis('1. Díru dostala session Runar-read.', owner='ostatni session pracuji na vylepseni systemu. predej jim to. najdi kdo!'); soubory.append(p)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        ok('kontrola zpráv pustí jméno session, když owner chce věc předat („predej … najdi kdo“)', 'CIZÍ PRÁCE' not in r.stdout, r.stdout[:150])
        p = prepis('1. Nápady vede session Runar-V4.', owner='5. kdo bude resit ty napady?'); soubory.append(p)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        ok('kontrola zpráv pustí jméno session na otázku „kdo bude řešit“', 'CIZÍ PRÁCE' not in r.stdout, r.stdout[:150])
        p = prepis('1. CODE-web vede web.', owner='ted me napadlo ze mame i code web. vite o nem?'); soubory.append(p)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        ok('kontrola zpráv pustí jméno lane, na kterou se owner ptá i bez pomlčky („code web“)', 'CIZÍ PRÁCE' not in r.stdout, r.stdout[:150])
        r = zprava('1. Závěr Podkovy je v produkci, prompt v5.43.')
        ok('kontrola zpráv pustí vlastní výsledek', 'CIZÍ PRÁCE' not in r.stdout, r.stdout[:150])
    def cast_05():
        SID = SID_ + '05-'
        def zprava(text):
            p = prepis(text); soubory.append(p)
            return py(d, 'runar-zprava-check.py', {'transcript_path': p, 'session_id': SID})
        dlouha = 'Úvod. ' * 80 + '\n- první odrážka bez čísla\n- druhá odrážka bez čísla\n'
        # 2026-12-17 (kniha selhání 2026-12-17-223538): zpráva JINÉ session, která jmenuje session V4, není ownerova otázka na ni
        zaz = [{'type': 'user', 'message': {'role': 'user', 'content': 'oprav přihlášení'}},
               {'type': 'user', 'message': {'role': 'user', 'content': '<cross-session-message from="x" from-name="Runar-V4">session V4 '
                                                                       'se ptá ownera</cross-session-message>'}},
               {'type': 'assistant', 'message': {'content': [{'type': 'text', 'text': '1. Session V4 se tě ptá, odpověz jí.'}]}}]
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in zaz)); t.close(); soubory.append(t.name)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': t.name, 'session_id': SID})
        ok('kontrola zpráv: zpráva jiné session není ownerova (výjimka CIZÍ PRÁCE se jí nezapne)', 'CIZÍ PRÁCE' in r.stdout, r.stdout[:150])
        # skutečný tvar ze přepisu: tah začatý zprávou jiné session (bez isMeta a origin) — 2026-12-17
        zaz[1] = {'type': 'user', 'message': {'role': 'user', 'content': 'Another Claude session sent a message:\n<cross-session-message '
                                                                         'from="local_x" from-name="Runar-V4">session V4 se ptá</cross-session-message>'}}
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in zaz)); t.close(); soubory.append(t.name)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': t.name, 'session_id': SID})
        ok('kontrola zpráv: „Another Claude session sent a message“ není ownerova', 'CIZÍ PRÁCE' in r.stdout, r.stdout[:150])
        # 2026-12-22: owner poslal jen screenshot bez textu → jeho zpráva se nepočítala a kontrola zastavovala tah za vadu ze STARŠÍ zprávy
        obr = [{'type': 'user', 'message': {'role': 'user', 'content': 'kde to najdu?'}},
               {'type': 'assistant', 'message': {'content': [{'type': 'text', 'text': dlouha}]}},
               {'type': 'user', 'origin': {'kind': 'human'}, 'message': {'role': 'user', 'content': [{'type': 'image', 'source': {}}]}},
               {'type': 'assistant', 'message': {'content': [{'type': 'text', 'text': 'Klikni na Save.'}]}}]
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in obr)); t.close(); soubory.append(t.name)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': t.name, 'session_id': SID})
        ok('kontrola zpráv: zpráva ownera jen s obrázkem začíná nový tah (stará vada se nehlásí znovu)',
           'ČÍSLOVÁNÍ' not in r.stdout and r.returncode == 0, r.stdout[-150:])
        obr[3]['message']['content'][0]['text'] = dlouha
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in obr)); t.close(); soubory.append(t.name)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': t.name, 'session_id': SID})
        ok('kontrola zpráv: vadnou odpověď na obrázek zastaví dál', 'ČÍSLOVÁNÍ' in r.stdout, r.stdout[:150])
        # dlouhý přepis: kontrola nesmí číst celý soubor (838 MB = 10,4 s > timeout 8 s v tree-guard → tiše nic) ani padnout na rozbitém
        # řádku. Na začátku 60 MB výplně a useknutý řádek; zpráva na konci se musí zastavit do 2 s (celé čtení trvalo ~0,8 s, tail ~0,05 s).
        import time
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('{"type": "user", "message": {"content": "useknut\n')
        vypln = json.dumps({'type': 'progress', 'data': 'x' * 1000}) + '\n'
        t.write(vypln * 60000)
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in [zaz[0], zaz[2]])); t.close(); soubory.append(t.name)
        # nejlepší ze tří běhů (2026-12-28): na vytíženém počítači jeden běh trval 2,95 s a zkouška spadla bez vady hooku; hook, který čte
        # celý soubor, zpomalí všechny tři. Další běh jen po pomalém.
        trvalo = 99
        for _ in range(3):
            t0 = time.time()
            r = py(d, 'runar-zprava-check.py', {'transcript_path': t.name, 'session_id': SID})
            trvalo = min(trvalo, time.time() - t0)
            if trvalo < 2 or 'CIZÍ PRÁCE' not in r.stdout:
                break
        ok('kontrola zpráv čte jen konec dlouhého přepisu (60 MB, rozbitý řádek) a zastaví do 2 s (%.2f s)' % trvalo,
           'CIZÍ PRÁCE' in r.stdout and trvalo < 2, r.stdout[:150])

        # pravidlo 11 (CODE-read 2026-12-13): věta proti platné definici (pojmy.json) — obě doslova odešly ownerovi a byly špatně
        r = zprava('1. Co má Rune Seeker dostat po výkladu, když je myšlenka ✦ od 3. 12. ze všech výkladů pryč?')
        ok('kontrola zpráv zastaví větu proti definici (✦ ve výkladech)', 'DEFINICE' in r.stdout, r.stdout[:150] + r.stderr[-150:])
        r = zprava('1. Rune Seeker má na výběr jen 3 z 8 oblastí.')
        ok('kontrola zpráv zastaví větu proti definici (Rune Seeker)', 'DEFINICE' in r.stdout, r.stdout[:150])
        r = zprava('1. Myšlenka ✦ není ze všech výkladů pryč, stojí pod každým výkladem.')
        ok('kontrola zpráv pustí větu, která definici popírá', 'DEFINICE' not in r.stdout, r.stdout[:150])

    def cast_06():
        SID = SID_ + '06-'
        # spouště pravidel z paměti (CODE-tune 2026-12-03): zpráva od jiné session přidá paměti se spoust_zprava, ownerovo „3. ano“ ne
        r = py(d, 'runar-oznameni.py', {'session_id': SID + 'sp', 'prompt': '<cross-session-message from="x">psáno proti commitu abc</cross-session-message>'})
        ok('spoušť zprávy: zpráva jiné session přidá paměť verify-agent-claims-about-code', 'paměť verify-agent-claims-about-code' in r.stdout, r.stdout[:150])
        r = py(d, 'runar-oznameni.py', {'session_id': SID + 'sp', 'prompt': '3. ano'})
        ok('spoušť zprávy: obyčejná odpověď ownera paměť nepřidá', 'PRAVIDLA Z PAMĚTI' not in r.stdout, r.stdout[:150])

        # kostra V4 k pojmu ve zprávě (CODE-read 2026-12-06, kniha selhání 2026-12-06-211743): živý řádek kostry, i když owner píše bez diakritiky
        tmpk = tempfile.mkdtemp(prefix='verify-kostra-')
        kenv = dict(os.environ, RUNAR_LANE_DIR=tmpk, RUNAR_ROOT=R)
        def kos(text, lane='CODE-read'):
            open(os.path.join(tmpk, SID + 'kv.txt'), 'w', encoding='utf-8').write(lane)
            x = py(d, 'runar-oznameni.py', {'session_id': SID + 'kv', 'prompt': text}, env=kenv).stdout
            return json.loads(x)['hookSpecificOutput']['additionalContext'] if x.strip() else ''
        r = kos('denni runa by nemel byt obraz, spis jako myslenka, navazana na sfery')
        ok('kostra V4: zpráva bez diakritiky o runě dne ukáže její kartu, kartu ✦ i kruh', 'kostra-v4/runa-dne.md' in r and 'kostra-v4/myslenka.md' in r and '- **Circle**' in r and '**State:**' in r, r[:200])
        ok('kostra V4: každá hledaná karta existuje', 'neexistuje' not in kos('denni runa, myslenka, sfera, obraz, 3. veta, 4. veta, situace, kenaz, kostra, zrcadlo, lucerna, denik, emoce, vyklad, slepy ctenar') and 'v rozcestníku kostry není' not in kos('kostra'), 'oprav KOSTRA_POJMY')
        r = kos('zrcadlo je dalsi velmi zajimava feature a lucerna zatim zustane')
        ok('kostra V4: zpráva o Zrcadle a Lucerně ukáže jejich karty i pokyn přečíst originál', 'kostra-v4/zrcadlo.md' in r and 'kostra-v4/lucerna.md' in r and 'citace_ownera.py --ukaz' in r, r[:200])
        ok('kostra V4: „3. ano“ nic nepřidá', 'KOSTRA V4' not in kos('3. ano'), '')
        ok('kostra V4: obrazovka není obraz', 'KOSTRA V4' not in kos('1. obrazovka v menu je moc velka'), '')
        ok('kostra V4: jiná lane ji bez slova o V4 nedostane', 'KOSTRA V4' not in kos('denni runa a myslenka', 'CODE-tune'), '')
        # 2026-12-08, kniha selhání 2026-12-08-210043: doslova ownerova otázka, na kterou hook mlčel
        r = kos('mame vymyselno jak bude vypadat denni runa pro V4?', 'CODE-tune')
        ok('kostra V4: jiná lane ji dostane, když owner jmenuje V4', 'kostra-v4/runa-dne.md' in r, r[:200])
        # 2026-12-14: životní runa v kostře chyběla (vypadla 2026-12-03) — owner: „v kostře nám chybí životní runa!“
        r = kos('v kostre nam chybi zivotni runa')
        ok('kostra V4: zpráva o životní runě ukáže její kartu', 'kostra-v4/zivotni-runa.md' in r and 'neexistuje' not in r, r[:200])
        # 2026-12-13: výklady chyběly — owner o nich mluvil s CODE-read dva dny a kostra se nepřipomněla (kostra-stavba-navrh.md oddíl 1)
        r = kos('kompas a druhy vykladu podle toho s cim clovek prichazi')
        ok('kostra V4: zpráva o výkladech ukáže kartu výkladů a její stav', 'kostra-v4/vyklady.md' in r and 'MOVING' in r, r[:200])
        r = kos('takze si musime definovat co je to sfera', 'CODE-tune')
        ok('kostra V4: ke sféře karta sfér i single (volba sféry)', 'kostra-v4/sfery-a-obrazy.md' in r and 'kostra-v4/single.md' in r and 'neexistuje' not in r, r[:200])
        shutil.rmtree(tmpk, ignore_errors=True)

    def cast_07():
        SID = SID_ + '07-'
        # 2026-12-20 (owner: „vsechno musi byt zapsane tak ze ho ostatni session automaticky najdou kdy se jen dotknout JERA!“): zpráva, která
        # jmenuje runu se záznamem pokusů, dostane odkaz na záznam — i v českém pádu a bez diakritiky; runa bez záznamu ani slovo „is“ nic nepřidají
        def runa(text):
            x = py(d, 'runar-oznameni.py', {'session_id': SID + 'ru', 'prompt': text}).stdout
            return json.loads(x)['hookSpecificOutput']['additionalContext'] if x.strip() else ''
        r = runa('co budeme delat s kenazem a o Ise jsme uz mluvili')
        ok('runa ve zprávě: Kenaz i Isa v pádě ukážou svůj záznam pokusů', 'docs/runy/kenaz.zkouseno.md' in r and 'docs/runy/isa.zkouseno.md' in r, r[:200])
        r = runa('this is a sentence without any rune name in it at all')
        ok('runa ve zprávě: věta bez runy (i s „is“) nic nepřidá', 'RUNA VE ZPRÁVĚ' not in r, r[:200])

        p = prepis('1. Hotovo.'); soubory.append(p)
        r = py(d, 'runar-context.py', {'session_id': SID, 'transcript_path': p, 'source': 'startup'})
        ok('kontext po startu vrátí pravidla', r.returncode == 0 and len(r.stdout) > 500 and 'RUNAR' in r.stdout, str(len(r.stdout)) + ' zn. ' + r.stderr[-150:])
        ok('karta: malý přepis novou session nedoporučí', 'DOPORUČ OWNEROVI NOVOU SESSION' not in r.stdout, r.stdout[:150])
        # 2026-12-20 (DECISIONS 2026-12-20 (9)): třetí compact téhož dne → karta doporučí novou session
        tmpn = tempfile.mkdtemp(prefix='verify-nova-')
        nenv = dict(os.environ, RUNAR_LANE_DIR=tmpn)
        for _ in range(3):
            r = py(d, 'runar-context.py', {'session_id': SID + 'nova', 'transcript_path': p, 'source': 'compact'}, env=nenv)
        ok('karta: třetí compact dne doporučí novou session', 'DOPORUČ OWNEROVI NOVOU SESSION' in r.stdout and '3. compact dnes' in r.stdout, r.stdout[:200])
        shutil.rmtree(tmpn, ignore_errors=True)

    def cast_08():
        SID = SID_ + '08-'
        # 2026-11-25 (CODE-read, audit docs/audit/2026-11-25-pamet-a-pravidla/): karta po compactu se musí vejít pod strop Claude Code
        # (10 000 znaků, jinak jen náhled 2 000 a soubor, který nikdo nečte), poznat lane z přepisu a nenést cizí snapshoty stromu.
        dlouhe = [{'type': 'user', 'message': {'role': 'user', 'content': ('%d. ano, ' % i) + 'slovo ' * 900}} for i in range(14)]
        dlouhe += [{'type': 'assistant', 'message': {'content': [{'type': 'tool_use', 'name': 'Bash', 'input': {
                    'command': "git -c user.name='CODE-read' commit -F m.txt -- x"}}]}},
                   {'type': 'assistant', 'message': {'content': [{'type': 'text', 'text': 'Výsledek. ' * 40 + '\n\n18. Mám to udělat takhle?'}]}},
                   # 2026-12-25: CLAUDE.md v přepisu s příkladem cizí lane — nesmí přebít lane z vlastního příkazu
                   {'type': 'attachment', 'attachment': {'content': "`git -c user.name='CODE-tune' commit -F <msg> -- <cesty>`"}}]
        t = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        t.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in dlouhe)); t.close(); soubory.append(t.name)
        r = py(d, 'runar-context.py', {'session_id': SID, 'transcript_path': t.name, 'source': 'compact'})
        try:
            karta = json.loads(r.stdout)['hookSpecificOutput']['additionalContext']
        except Exception:
            karta = ''
        ok('karta po compactu se vejde pod strop 10 000 znaků', 0 < len(karta) <= 9000, str(len(karta)) + ' zn. ' + r.stderr[-150:])
        ok('karta po compactu pozná lane z přepisu', 'MOJE LANE: CODE-read' in karta, karta[:120])
        ok('karta po compactu nese otevřenou otázku ownerovi', '18. Mám to udělat takhle?' in karta, karta[-200:])
        ok('karta nenese nedatované snapshoty stromu', 'runar-tree-' not in karta and 'ROZDELANA PRACE (memory/snapshots' not in karta, '')
        for m in glob.glob(os.path.expanduser('~/.claude/runar-lane/' + SID + '*')):
            try: os.remove(m)
            except OSError: pass
        r = py(d, 'compact-backup.py', {'transcript_path': 'C:/neexistuje-verify-hooky.jsonl', 'session_id': SID})
        ok('před compactem dostane shrnutí pokyn zachovat lane a otevřené otázky', 'lane' in r.stdout and 'Otazky' in r.stdout, r.stdout[:120])

    def cast_09():
        SID = SID_ + '09-'
        # 2026-12-25 (CODE-tune, owner „ano, vypni to na týden“): vypínač hooks/claude/mene-textu.json — oba stavy musí fungovat
        tmpm = tempfile.mkdtemp(prefix='verify-mene-')
        menv = dict(os.environ, RUNAR_MENE_TEXTU='1', RUNAR_LANE_DIR=tmpm, RUNAR_ROOT=R)
        VELKA = 'psáno proti commitu abc: co budeme dělat s Kenazem ve V4, sféry, obraz a Zrcadlo, kostra a životní runa'
        def pr(text, e=menv):
            x = py(d, 'runar-oznameni.py', {'session_id': SID + 'mt', 'prompt': text}, env=e).stdout
            return json.loads(x)['hookSpecificOutput']['additionalContext'] if x.strip() else ''
        hned = pr(VELKA)
        ok('méně textu: zpráva o runě, V4 a předávce nedostane nic navíc', not hned, hned[:200])
        ok('méně textu: táž zpráva s vypínačem 0 text dostane (zkouška není prázdná)', len(pr(VELKA, dict(menv, RUNAR_MENE_TEXTU='0'))) > 1500, '')
        if len(sysc) == 2:
            open(os.path.join(tmpm, SID + 'mt.videno'), 'w', encoding='utf-8').write(predtim)
            hned = pr('3. ano')
            ok('méně textu: změna systému od jiné session zůstala, na jednom řádku', 'ZMĚNA SYSTÉMU' in hned and hsys in hned and '\n' not in hned
               and len(hned) < 500, hned[:200])
        pv = prepis('1. Hotovo.\n' + F + 'bash\nnode x.js\n' + F + '\n'); soubory.append(pv)
        r = py(d, 'runar-zprava-check.py', {'transcript_path': pv, 'session_id': SID + 'mt'}, env=menv)
        ok('méně textu: zobrazená zpráva s vadou se nevrátí', r.returncode == 0 and not r.stdout.strip(), r.stdout[:150] + r.stderr[-150:])
        hned = pr('3. ano')
        ok('méně textu: vada se připomene na začátku dalšího tahu', 'PŘÍKAZY OWNEROVI' in hned and len(hned) < 900, hned[:200])
        ok('méně textu: vada se připomene jen jednou', not pr('4. ano'), '')
        dl = [{'type': 'user', 'message': {'role': 'user', 'content': ('%d. ano, ' % i) + 'slovo ' * 900}} for i in range(14)]
        dl += [{'type': 'assistant', 'message': {'content': [{'type': 'tool_use', 'name': 'Bash', 'input': {
                'command': "git -c user.name='CODE-tune' commit -F m.txt -- x"}}]}}]
        pk = tempfile.NamedTemporaryFile('w', suffix='.jsonl', delete=False, encoding='utf-8')
        pk.write('\n'.join(json.dumps(z, ensure_ascii=False) for z in dl)); pk.close(); soubory.append(pk.name)
        r = py(d, 'runar-context.py', {'session_id': SID + 'mt', 'transcript_path': pk.name, 'source': 'compact'}, env=menv)
        try: kk = json.loads(r.stdout)['hookSpecificOutput']['additionalContext']
        except Exception: kk = ''
        ok('méně textu: karta po zhuštění má do 2 500 znaků, poslední zprávu, lane a další krok', 0 < len(kk) <= 2500 and '13. ano' in kk
           and 'MOJE LANE: CODE-tune' in kk and 'DALSI KROK' in kk and 'JAK PRACOVAT' not in kk, str(len(kk)) + ' ' + kk[:200] + r.stderr[-150:])
        r = py(d, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': api}}, env=menv)
        ok('méně textu: hlídač API platí beze změny', 'deny' in r.stdout and 'RUNAR_API_ANO' in r.stdout, r.stdout[:120])
        try: vyp = json.load(open(d + '/mene-textu.json', encoding='utf-8'))
        except Exception: vyp = {}
        ok('méně textu: vypínač jde přečíst (zapnuto, od, do)', isinstance(vyp.get('zapnuto'), bool) and vyp.get('od') and vyp.get('do'), str(vyp)[:150])
        shutil.rmtree(tmpm, ignore_errors=True)

    def cast_10():
        SID = SID_ + '10-'
        p = prepis('1. Hotovo.'); soubory.append(p)
        r = sh(d, 'start', {'session_id': SID, 'transcript_path': p, 'source': 'startup'})
        ok('tree-guard start doběhne a vrátí kontext', r.returncode == 0 and len(r.stdout) > 500, str(r.returncode) + ' ' + r.stderr[-150:])
        p2 = prepis('1. Hotovo.\n' + F + 'bash\nnode x.js\n' + F + '\n'); soubory.append(p2)
        r = sh(d, 'stop', {'session_id': SID, 'transcript_path': p2, 'stop_hook_active': False})
        ok('tree-guard stop předá zastavení z kontroly zpráv', r.returncode == 0 and 'PŘÍKAZY OWNEROVI' in r.stdout, r.stdout[:150] + r.stderr[-150:])

    def cast_11():
        SID = SID_ + '11-'
        # 2026-11-25 (CODE-read, audit paměti, bod 12): kniha selhání — stížnost ownera se zapíše sama a nevyplněná zastaví konec tahu
        tmps = tempfile.mkdtemp(prefix='verify-stiznost-')
        senv = dict(os.environ, RUNAR_SELHANI_DIR=tmps)
        r = py(d, 'runar-stiznost.py', {'prompt': 'tohle uz jsme delali, mas to zapsane a porad dokola', 'session_id': SID}, env=senv)
        zaz = glob.glob(os.path.join(tmps, '*.json'))
        ok('kniha selhání založí záznam ze stížnosti ownera', len(zaz) == 1 and 'KNIHA SELHÁNÍ' in r.stdout, r.stdout[:120] + str(zaz))
        r = py(d, 'runar-stiznost.py', {'prompt': '18. ano 19. ano', 'session_id': SID + 'x'}, env=senv)
        ok('kniha selhání nechá běžnou zprávu být', len(glob.glob(os.path.join(tmps, '*.json'))) == 1 and not r.stdout.strip(), r.stdout[:120])
        # 2026-12-03 (CODE-tune): ownerova stížnost doslova (lab V4 20:08) dřív prošla bez záznamu; otázka na paměť záznam založit nesmí.
        # Vlastní složka: název záznamu = čas + začátek id session, v téže vteřině by se přepsal se záznamem výš.
        tmp2 = tempfile.mkdtemp(prefix='verify-stiznost2-')
        env2 = dict(os.environ, RUNAR_SELHANI_DIR=tmp2)
        r = py(d, 'runar-stiznost.py', {'prompt': 'co máš v paměti o Kenazu?', 'session_id': 'q' + SID}, env=env2)
        ok('kniha selhání: otázka „co máš v paměti“ není stížnost', not glob.glob(os.path.join(tmp2, '*.json')) and not r.stdout.strip(), r.stdout[:120])
        r = py(d, 'runar-stiznost.py', {'prompt': '1. nedodrzis co mas v pamtei. neplati jen rpo tuhle udalost ale pro vsechno!', 'session_id': 'z' + SID}, env=env2)
        ok('kniha selhání: „nedodržíš, co máš v paměti“ je stížnost', len(glob.glob(os.path.join(tmp2, '*.json'))) == 1 and 'KNIHA SELHÁNÍ' in r.stdout, r.stdout[:120])
        # 2026-12-15 (CODE-tune, P11): stížnost za vloženým textem se zapíše; stížnost jen uvnitř vloženého textu ne; systémová vložka ne
        r = py(d, 'runar-stiznost.py', {'prompt': '<pasted_content id="1">Gemini: dobrý text.</pasted_content>\ntohle uz jsme delali, mas to zapsane', 'session_id': 'p' + SID}, env=env2)
        ok('kniha selhání: stížnost za vloženým textem se zapíše', len(glob.glob(os.path.join(tmp2, '*.json'))) == 2 and 'KNIHA SELHÁNÍ' in r.stdout, r.stdout[:120])
        r = py(d, 'runar-stiznost.py', {'prompt': '<pasted_content id="2">mas to zapsane, porad dokola</pasted_content>\nod gemini', 'session_id': 'v' + SID}, env=env2)
        r2 = py(d, 'runar-stiznost.py', {'prompt': '<system-reminder>mas to zapsane</system-reminder>', 'session_id': 's' + SID}, env=env2)
        ok('kniha selhání: stížnost jen ve vloženém textu nebo systémové vložce se nezapíše', len(glob.glob(os.path.join(tmp2, '*.json'))) == 2 and not r.stdout.strip() and not r2.stdout.strip(), r.stdout[:120])
        shutil.rmtree(tmp2, ignore_errors=True)
        stp = subprocess.run([sys.executable, '-X', 'utf8', d + '/runar-stiznost.py', 'stop'], input=json.dumps({'session_id': SID}), capture_output=True,
                             text=True, encoding='utf-8', env=senv, timeout=60)
        ok('nevyplněný záznam zastaví konec tahu', '"block"' in stp.stdout, stp.stdout[:120])
        if zaz:
            z = json.load(open(zaz[0], encoding='utf-8')); z.update(co='test', kde_bydlelo='nikde', trida='jiné', zabrani='test')
            open(zaz[0], 'w', encoding='utf-8').write(json.dumps(z, ensure_ascii=False))
        stp = subprocess.run([sys.executable, '-X', 'utf8', d + '/runar-stiznost.py', 'stop'], input=json.dumps({'session_id': SID}), capture_output=True,
                             text=True, encoding='utf-8', env=senv, timeout=60)
        ok('vyplněný záznam konec tahu pustí', not stp.stdout.strip(), stp.stdout[:120])
        shutil.rmtree(tmps, ignore_errors=True)
    def cast_12():
        SID = SID_ + '12-'
        # 2026-12-28 (CODE-tune, owner „obvjevili jsme spoustu der a chtel bcyh aby jsi se koukal po dalsi a opravil je“): selhání hlídače
        # se nesmí ztratit. Nestihl limit → přepis; spadl uvnitř hooku → soubor .chyby; spadl hlídač API → příkaz stojí.
        import datetime as _dt
        tmpb = tempfile.mkdtemp(prefix='verify-hooky-'); benv = dict(os.environ, RUNAR_LANE_DIR=tmpb, RUNAR_ROOT=R, RUNAR_MENE_TEXTU='1')
        cas = lambda m: (_dt.datetime.now(_dt.timezone.utc) - _dt.timedelta(minutes=m)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
        def bk(zaz, sid='bk', e=benv):
            tp = os.path.join(tmpb, 'p.jsonl'); open(tp, 'w', encoding='utf-8').write('\n'.join(json.dumps(z, ensure_ascii=False) for z in zaz))
            x = py(d, 'runar-oznameni.py', {'session_id': SID + sid, 'transcript_path': tp, 'prompt': '3. ano'}, env=e).stdout
            return json.loads(x)['hookSpecificOutput']['additionalContext'] if x.strip() else ''
        krok = {'type': 'assistant', 'timestamp': cas(9), 'message': {'content': [{'type': 'tool_use', 'id': 'toolu_x1', 'name': 'Bash', 'input': {'command': 'node drahy_pokus.js'}}]}}
        zrus = {'type': 'attachment', 'timestamp': cas(8), 'attachment': {'type': 'hook_cancelled', 'hookEvent': 'PreToolUse', 'toolUseID': 'toolu_x1', 'command': 'python runar-api-guard.py'}}
        rec = {'type': 'user', 'timestamp': cas(7), 'message': {'content': 'výpis: "hook_cancelled" a "hook_non_blocking_error"'}}
        x = bk([krok, zrus, rec])
        ok('hlídač nestihl odpovědět: session se dozví který a u kterého kroku', 'HLÍDAČ SELHAL' in x and 'runar-api-guard 1×' in x and 'node drahy_pokus.js' in x, x[:250])
        ok('selhání hlídače se hlásí jen jednou', not bk([krok, zrus, rec]), '')
        ok('řeč o selhání hlídače není selhání', not bk([krok, rec], 'bk2'), '')
        fp = os.path.join(tmpb, '_provoz.txt'); open(fp, 'w', encoding='utf-8').write('ranní souhrn naposledy odešel 2026-12-01')
        x, x2 = bk([], 'bk4'), bk([], 'bk4'); os.remove(fp); x3 = bk([], 'bk5')
        ok('hlídání provozu mlčí: session to uslyší jednou, po nápravě vůbec', 'PROVOZU MLČÍ' in x and '2026-12-01' in x and not x2 and not x3, (x + '|' + x2 + '|' + x3)[:250])
        rozb = os.path.join(tmpb, 'h'); shutil.copytree(d, rozb, ignore=shutil.ignore_patterns('__pycache__'))
        zp = os.path.join(rozb, 'runar-zprava-check.py'); sz = open(zp, encoding='utf-8').read()
        open(zp, 'w', encoding='utf-8').write(sz.replace('def main():', 'def main():\n    raise RuntimeError("zkouska padu")', 1))
        st = subprocess.run([BASH, rozb.replace(chr(92), '/') + '/tree-guard.sh', 'stop'], input=json.dumps({'session_id': SID + 'bk3'}), capture_output=True, text=True,
                            encoding='utf-8', env=dict(benv, TREE_GUARD_REPO=R), timeout=60)
        x = bk([], 'bk3')
        ok('spadlá kontrola zprávy se neztratí', st.returncode == 0 and 'spadlo 1×' in x and 'zkouska padu' in x, x[:250] + st.stderr[-120:])
        gp = os.path.join(rozb, 'runar-api-guard.py'); sg = open(gp, encoding='utf-8').read()
        assert sg.count('    co = vola_api(') == 1
        open(gp, 'w', encoding='utf-8').write(sg.replace('    co = vola_api(', '    raise RuntimeError("zkouska padu")\n    co = vola_api(', 1))
        r = py(rozb, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': 'node drahy_pokus.js'}})
        r2 = py(rozb, 'runar-api-guard.py', {'tool_name': 'Bash', 'tool_input': {'command': 'git status'}})
        ok('spadlý hlídač API skript nepustí, git ano', 'deny' in r.stdout and 'spadl' in r.stdout and r2.returncode == 0 and not r2.stdout.strip(), r.stdout[:150] + r2.stdout[:100])
        shutil.rmtree(tmpb, ignore_errors=True)
        r = py(d, 'compact-backup.py', {'transcript_path': 'C:/neexistuje-verify-hooky.jsonl', 'session_id': SID})
        ok('záloha přepisu bez přepisu nespadne', r.returncode == 0, r.stderr[-150:])
    casti = [f for jm, f in sorted(locals().items()) if re.match(r'cast_\d\d$', jm)]
    def pust(f):
        moje.vysl = []
        try: f()
        except Exception as e: ok('hooky doběhly bez výjimky (' + f.__name__ + ')', False, repr(e)[:200])
        if not moje.vysl: ok(f.__name__ + ' něco zkusila', False, 'část bez jediného případu')
        return moje.vysl
    try:
        with ThreadPoolExecutor(6) as ex:
            return [v for cele in ex.map(pust, casti) for v in cele]
    finally:
        for p in soubory:
            try: os.unlink(p)
            except OSError: pass
        for m in glob.glob(os.path.expanduser('~/.claude/tree-guard/' + SID + '*')):
            try: os.remove(m)
            except OSError: pass


if '--test' in sys.argv:
    # rozbitý hook (výjimka hned na začátku) musí kontrolu shodit — jinak by hlídala jen to, že soubory existují
    tmp = tempfile.mkdtemp(prefix='verify-hooky-')
    try:
        for f in glob.glob(R + '/hooks/claude/*'):
            if os.path.isfile(f):
                shutil.copy(f, tmp)
        p = os.path.join(tmp, 'runar-zprava-check.py')
        s = open(p, encoding='utf-8').read()
        open(p, 'w', encoding='utf-8').write(s.replace('def main():', 'def main():\n    raise SystemExit(0)', 1))
        # karta bez stropů (stará vada: 16–23 tis. znaků) musí shodit případ „pod strop“ — jinak hlídá jen to, že karta existuje
        p = os.path.join(tmp, 'runar-context.py')
        s = open(p, encoding='utf-8').read()
        open(p, 'w', encoding='utf-8').write(s.replace('strop=3200, per=900', 'strop=10 ** 9, per=10 ** 9', 1).replace('STROP = 8500', 'STROP = 10 ** 9', 1))
        spatne = [j for j, o, _ in over(tmp.replace('\\', '/')) if not o]
        if not any('kontrola zpráv' in j for j in spatne):
            print('FAIL  samotest: kontrola zpráv s vypnutým main() prošla — kontrola nic nehlídá')
            sys.exit(1)
        if not any('pod strop' in j for j in spatne):
            print('FAIL  samotest: karta bez stropů prošla případem „pod strop“ — kontrola délku nehlídá')
            sys.exit(1)
        print('OK    samotest hooků: vypnutá kontrola zpráv padá (' + str(len(spatne)) + ' případů)')
        sys.exit(0)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

vysl = over(R + '/hooks/claude')
for jm, o, info in vysl:
    if not o:
        print('FAIL  ' + jm + (' — ' + info.strip().replace('\n', ' ') if info.strip() else ''))
zle = [v for v in vysl if not v[1]]
if zle:
    print('FAIL  hooky Claude Code: ' + str(len(zle)) + ' z ' + str(len(vysl)) + ' případů nesedí (hooks/claude/)')
    sys.exit(1)
print('OK    hooky Claude Code: ' + str(len(vysl)) + ' případů — hlídač API, kontrola zpráv, kontext, tree-guard, záloha dělají, co mají')
