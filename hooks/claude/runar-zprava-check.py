# -*- coding: utf-8 -*-
# ── Verzováno v repu: hooks/claude/runar-zprava-check.py (od 2026-10-14, owner „2. ano, udělej to“, DECISIONS 2026-10-14 (2)). V ~/.claude zůstal jen
# ── jednořádkový odkaz, nastavení Claude Code se nezměnilo. Měň TENHLE soubor a commituj ho; data hooku dál bydlí v ~/.claude.
# Stop hook (volá ho ~/.claude/tree-guard.sh stop): kontrola ZÁVĚREČNÉ zprávy ownerovi. Dvě pravidla, která do 2026-10-07 visela
# na paměti session a padala „pořád dokola“ — KUKY 2026-10-07: „nikdy nic nechci, aby záviselo na tvé paměti!!“
#
# 1) ČÍSLOVÁNÍ: „všechny tvoje podněty jsou psány jako holý text bez označení. 1, 2… takže reaguju holým textem… tohle je pořád dokola!“
#    Zpráva nesmí mít odrážky na nejvyšší úrovni (odrážky jen UVNITŘ očíslovaného bodu) ani otázku ownerovi bez čísla.
# 2) NÁVRH BEZ DOHLEDÁNÍ: „teď mi hlásíš spoustu starých věcí… jak to, že nevíš, co jsme už dělali?“ — 2026-10-07 jsem znovu navrhl
#    „podobu oblasti jen jednou“, kterou owner 3. 10. zamítl (RUNAR_DECISIONS 2026-10-03 (4)). Zpráva s návrhem nebo otázkou na
#    rozhodnutí projde, jen když v témže tahu (od poslední ownerovy zprávy) běžel `node scripts/utils/uz_vime.js <pojmy>`.
# 3) HLÁŠENÍ BEZ ZÁPISU (2026-10-07): „prostě si piš po načtení reportů, co jsme udělali, protože já se pak nechci zabývat tím, že vytáhneš
#    něco 14 dní starého.“ Session, která hlášení načetla (`nacti_cteni.js`), tah neukončí, dokud každé nemá zápis (--hotovo / --backlog);
#    seznam vede nacti_cteni.js v ~/.claude/runar-hlaseni-k-zapisu.json. Jiné session tím blokované nejsou.
# 4) NEOVĚŘENÉ TVRZENÍ (2026-10-11): „kritika musí být vyřešena. proto se necháváš kontrolovat, aby se ti nestávalo.“ Týž den dvakrát
#    tvrzení o kódu/souboru bez ověření: „nejspíš vektorová předloha“ (favicon.svg byl obal kolem PNG — CODE-tune změřil) a „server z
#    tree_state skládá prompt“ (stálo za vypnutým přepínačem). Věta se slovem nejspíš/pravděpodobně/zřejmě, která mluví o kódu nebo
#    souboru, projde jen s „neověřeno“/„nevím“; citace v „…“ se nepočítají. Sebejisté nepravdivé tvrzení stroj nechytí — to zůstává na
#    ověření (otevřít soubor, najít volajícího, zkontrolovat přepínač).
#
# 5) PŘÍKAZY OWNEROVI (2026-10-13): „proč mi posíláš ty funkce, co já s tím?“ — ownerovi jsem ke kontrole poslal `node …` a `git log | grep`
#    (spadly mu: jiná složka, PowerShell bez grep). Pravidlo stálo v paměti od 2026-08-18 (working-style „Ownerovi se neposílají příkazy“)
#    a padlo potřetí. Blok kódu s příkazem node/git/python/npm/npx ve zprávě projde, jen když zpráva říká, proč ho owner musí spustit
#    SÁM („musíš spustit sám“, „spusť to ty“). Bloky ```sql (SQL v Supabase smí jen owner) se nepočítají.
# 6) SCHOVANÁ OTÁZKA (2026-10-14): „pokud máš na mě dvě otázky, tak to napiš jako otázky. pokud je to nějak schované v textu, tak to
#    můžu přehlédnout.“ Ve zprávě stálo „tvé odpovědi čekají i dvě otázky k islandštině…“ — bez jediné položené otázky; pravidlo 1 chytá
#    jen otazník bez čísla. Zpráva, která říká, že na ownera čeká otázka, odpověď nebo rozhodnutí, projde, jen když aspoň jednu otázku
#    POLOŽÍ: řádek s číslem (nebo odsazený pod číslem) a otazníkem. Citace v „…“ se nepočítají. I v krátké odpovědi.
# 7) OVĚŘITELNÉ „NEOVĚŘENO“ (2026-11-28, CODE-read): ownerovi jsem napsal „jestli dnes ukládáme z losu slovo významu … jsem neověřoval“ —
#    šlo to ověřit za pár minut (kód + dotaz do DB). Owner: „proč mi píšeš něco, co můžeš ověřit, že jsi to neověřoval? … ověřit je věc, co
#    máš udělat automaticky“ a „pokud to nemáš vynucené, nic tě nedonutí to číst“ (DECISIONS 2026-11-28 (2)). Pravidlo 4 dosud „neověřeno“
#    samo nabízelo jako únik. Věta s neověřeno/nevím, jestli/nekontroloval, která mluví o kódu, souboru nebo datech, projde jen s DŮVODEM,
#    proč ověřit nejde (nejde/nelze ověřit, nemám přístup, až po nasazení, naostro, chování modelu, rozhodne owner …). Citace se nepočítají.
# Zastaví jen jednou za sebou (stop_hook_active) — přepsaná zpráva už projde. Chyba čtení = nic neblokuje.
import json, os, re, sys

def text_bloku(c):
    if isinstance(c, str):
        return c
    if isinstance(c, list):
        return '\n'.join(x.get('text', '') for x in c if isinstance(x, dict) and x.get('type') == 'text')
    return ''

def je_ownerova(rec):
    if rec.get('type') != 'user' or rec.get('isMeta') or rec.get('isCompactSummary'):
        return False
    if (rec.get('origin') or {}).get('kind') == 'peer':   # zpráva jiné session (2026-12-17)
        return False
    c = (rec.get('message') or {}).get('content')
    if isinstance(c, list) and any(isinstance(x, dict) and x.get('type') == 'tool_result' for x in c):
        return False
    t = text_bloku(c).strip()
    if not t:
        # Jen obrázek bez textu je taky ownerova zpráva (2026-12-22: tři screenshoty z GoDaddy se nepočítaly, kontrola brala za jeden
        # tah i starší zprávy a třikrát zastavila session za vadu, která už byla opravená).
        return isinstance(c, list) and any(isinstance(x, dict) and x.get('type') == 'image' for x in c)
    # Zpráva JINÉ session není ownerova (2026-12-17, kniha selhání 2026-12-17-223538). Většina nese isMeta + origin.kind „peer“, ale ta,
    # kterou session dostane jako začátek tahu, má jen text „Another Claude session sent a message:\n<cross-session-message …>“ (změřeno
    # v přepisu: 74× peer, 1× bez označení). Ta se brala za ownerovu, jmenovala „Runar-V4“ a výjimka CIZÍ PRÁCE („owner se na ni ptal“)
    # kontrolu vypnula. Owner: „už přestaň přeposílat zprávy, že nějaká session něco udělala … tohle jsem už říkal“.
    return not re.match(r'^(<task-notification>|\[SYSTEM|<system-reminder>|This session is being continued|<command-|Caveat:'
                        r'|<cross-session-message|Another Claude session sent a message)', t)

# 2026-12-06 (owner 11:11 „proč mi pořád píšeš jednu zprávu dvakrát??? … napíšeš ji jednou a je to!!!!!!!“): hook běží až PO odeslání;
# do té doby chtěl „zprávu přepiš“ a session poslala celou zprávu podruhé. Teď chce jen doplněk, který vadu opraví.
DOPLNEK = 'Owner tvou zprávu UŽ VIDÍ — NEPOSÍLEJ ji znovu celou (owner 2026-12-06: „proč mi pořád píšeš jednu zprávu dvakrát??? … napíšeš ji jednou a je to!“). Napiš jen krátký doplněk, který vadu opraví (chybějící otázku s číslem, opravenou větu, celou cestu) — nic dalšího neopakuj. Vada: '


# Čte jen KONEC přepisu: po blocích od konce, dokud nenajde poslední ownerovu zprávu (2026-12-17, kniha selhání 2026-12-17-223538).
# Do té doby se parsoval celý soubor; přepis dlouhé session měl 838 MB a čtení trvalo 10,4 s, tree-guard.sh dává kontrole `timeout 8`
# → proces zabit, prázdný výstup = „v pořádku“ a VŠECHNY kontroly zpráv v dlouhých session tiše neběžely (§19.2). Řádek, který nejde
# přečíst (useknutý zápis), se přeskočí — dřív jeden shodil celou kontrolu.
BLOK = 4 * 1024 * 1024


def konec_prepisu(tp):
    try:
        f = open(tp, 'rb')
    except Exception:
        return None
    with f:
        f.seek(0, 2)
        pos = f.tell()
        buf = b''
        zaznamy = []
        while pos > 0:
            krok = min(BLOK, pos)
            pos -= krok
            f.seek(pos)
            buf = f.read(krok) + buf
            casti = buf.split(b'\n')
            buf = casti[0] if pos > 0 else b''   # první kus může být useknutý řádek → přečte se s dalším blokem
            nove = []
            for l in (casti[1:] if pos > 0 else casti):
                if not l.strip():
                    continue
                try:
                    nove.append(json.loads(l.decode('utf-8', 'replace')))
                except Exception:
                    continue
            zaznamy = nove + zaznamy
            if any(je_ownerova(r) for r in nove):
                break
        return zaznamy


# 2026-12-25 (krok 1 nápravy, owner „ano, vypni to na týden“): při méně textu se zobrazená zpráva nevrací; vada se uloží a runar-oznameni.py ji
# jednou připomene na začátku dalšího tahu. Délka: první dvě vady, od každé jen začátek.
def ohlas(d, vady):
    try:
        from _mene_textu import mene_textu
        mene = mene_textu()
    except Exception:
        mene = False
    if not mene:
        print(json.dumps({'decision': 'block', 'reason': DOPLNEK + ' · '.join(vady)}, ensure_ascii=False))
        return
    sid = str(d.get('session_id') or '').replace('/', '_').replace('\\', '_')
    if not sid:
        return
    slozka = os.environ.get('RUNAR_LANE_DIR') or os.path.expanduser('~/.claude/runar-lane')
    try:
        os.makedirs(slozka, exist_ok=True)
        with open(os.path.join(slozka, sid + '.vady'), 'w', encoding='utf-8') as f:
            f.write(' · '.join(v if len(v) <= 230 else v[:229] + '…' for v in vady[:2]) + (' · a další ' + str(len(vady) - 2) if len(vady) > 2 else ''))
    except Exception:
        pass


def main():
    try:
        d = json.load(sys.stdin)
    except Exception:
        return
    if d.get('stop_hook_active'):
        return
    tp = d.get('transcript_path') or ''
    zaznamy = konec_prepisu(tp)
    if zaznamy is None:
        return
    # od poslední ownerovy zprávy
    start = 0
    for i, r in enumerate(zaznamy):
        if je_ownerova(r):
            start = i
    tah = zaznamy[start + 1:]
    # závěrečná zpráva = text asistenta po posledním volání nástroje
    posledni_nastroj = -1
    for i, r in enumerate(tah):
        c = (r.get('message') or {}).get('content')
        if r.get('type') == 'assistant' and isinstance(c, list) and any(isinstance(x, dict) and x.get('type') == 'tool_use' for x in c):
            posledni_nastroj = i
    zprava = '\n'.join(text_bloku((r.get('message') or {}).get('content')) for r in tah[posledni_nastroj + 1:] if r.get('type') == 'assistant').strip()
    vady = []
    # 3) hlášení načtená v TÉHLE session bez zápisu — platí bez ohledu na délku zprávy
    try:
        with open(os.path.expanduser('~/.claude/runar-hlaseni-k-zapisu.json'), encoding='utf-8') as f:
            k_zapisu = json.load(f) or {}
    except Exception:
        k_zapisu = {}
    # 2026-10-10 (upozornil CODE-read): soubor je sdílený pro všechny session. Záznam od 2026-10-10 nese `session` (CLAUDE_CODE_SESSION_ID
    # z nacti_cteni.js = session_id tady) → zastaví se JEN session, která hlášení načetla. Záznam bez `session` (starší) jde dál po
    # staru, ale „načetla“ = opravdu SPUSTILA `node …nacti_cteni.js`, ne jakýkoli příkaz s tím jménem (grep/sed nad souborem zastavil
    # i session, která hlášení nikdy nenačetla).
    sid = d.get('session_id') or ''
    cizi = {k: v for k, v in k_zapisu.items() if v.get('session') and v.get('session') != sid}
    for k in cizi:
        k_zapisu.pop(k, None)
    if k_zapisu:
        import datetime
        def cas(t):
            try:
                return datetime.datetime.fromisoformat(str(t).replace('Z', '')[:19])
            except Exception:
                return None
        nacetla = any(v.get('session') == sid for v in k_zapisu.values())
        bez_session = [v for v in k_zapisu.values() if not v.get('session')]
        casy = [cas(v.get('nacteno')) for v in bez_session]
        nejstarsi = min([c for c in casy if c] or [None]) if any(casy) else None
        spusteni = re.compile(r'(^|[\s;&|(])node\s+(\S*[\\/])?nacti_cteni\.js(\s|$)')
        for r in (zaznamy if bez_session and not nacetla else []):
            c = (r.get('message') or {}).get('content')
            if r.get('type') == 'assistant' and isinstance(c, list):
                for x in c:
                    if isinstance(x, dict) and x.get('type') == 'tool_use':
                        cmd = str((x.get('input') or {}).get('command') or '')
                        if spusteni.search(cmd) and '--hotovo' not in cmd and '--backlog' not in cmd:
                            t = cas(r.get('timestamp'))
                            # bez časů (staré přepisy, testy) se počítá každé načtení; jinak jen to, ze kterého seznam vznikl
                            if nejstarsi is None or t is None or t >= nejstarsi - datetime.timedelta(minutes=5):
                                nacetla = True
        # 2026-12-01: závazek „soudce:VDxx“ (nacti_cteni.js — soudce vad nad novými čtením) má vlastní pokyn, ne „--hotovo“
        soudci = {k: v for k, v in k_zapisu.items() if k.startswith('soudce:')}
        if nacetla and soudci:
            vady.append('SOUDCE NESPUŠTĚN: ' + ', '.join(str(v.get('soudce')) + ' (sada ' + str(v.get('sada')) + ')' for v in soudci.values())
                        + ' — pusť podagenta se zadáním docs/kostra/soudci/<VDxx>.md na tu sadu, pak node scripts/nacti_cteni.js --soudce <VDxx> <výstup>.')
            for k in soudci:
                k_zapisu.pop(k, None)
        if nacetla and k_zapisu:
            vady.append('HLÁŠENÍ BEZ ZÁPISU: ' + str(len(k_zapisu)) + ' načtených hlášení nemá zapsáno, co se s nimi stalo ('
                        + ', '.join(k[:8] + ' „' + str(v.get('zprava', ''))[:40] + '“' for k, v in list(k_zapisu.items())[:4])
                        + '). Ke každému: node scripts/nacti_cteni.js --hotovo <id8> "<co se udělalo>", nebo --backlog <id8> "<položka>" '
                        '(i „čeká na ownera: …“). Owner se ke starým hlášením nechce vracet (CLAUDE.md §29).')
    # 4) NEOVĚŘENÉ TVRZENÍ — i v krátké odpovědi, proto před hranicí 400 znaků (2026-10-11).
    bez_citaci = re.sub(r'„[^“]*“|"[^"\n]*"', ' ', re.sub(r'```.*?```', '', zprava, flags=re.S))
    for veta in re.split(r'(?<=[.!?])\s+|\n', bez_citaci):
        if re.search(r'\b(nejspíš|pravděpodobně|zřejmě)\b', veta, re.I) \
           and re.search(r'\.(js|py|md|svg|html|ts|json|css)\b|\b(soubor|kód|funkc|server|skript|hook|tabulk|sloup|přepínač)', veta, re.I) \
           and not re.search(r'neověř|nevím', veta, re.I):
            vady.append('NEOVĚŘENÉ TVRZENÍ: „' + veta.strip()[:90] + '“ — tvrzení o kódu/souboru s „nejspíš/pravděpodobně“. Ověř (otevři soubor, '
                        'najdi volajícího, zkontroluj přepínač, dotaz do DB jen čtením). „Neověřeno“ jen s důvodem, proč ověřit nejde (CLAUDE.md §24).')
            break
    # 7) OVĚŘITELNÉ „NEOVĚŘENO“ — i v krátké odpovědi (2026-11-28)
    NEOVER = re.compile(r'neověř|nevím,? jestli|nevím,? zda|nekontroloval|nezjišťoval|nezjistil jsem', re.I)
    OVERITELNE = re.compile(r'\.(js|py|md|svg|html|ts|json|css|sql)\b|\b(soubor|kód|funkc|server|skript|hook|tabulk|sloup|databáz|DB\b|'
                            r'uklád|uložen|záznam|commit|prompt_|appk|nasazen)', re.I)
    DUVOD = re.compile(r'nejde (to )?ověřit|nelze (to )?ověřit|nedá se (to )?ověřit|ověřit nejde|nemám přístup|nevidím do|bez přístupu|až po nasazení|'
                       r'naostro|přihlášen|chování model|model (to )?(udělá|napíše|zachová)|rozhodne owner|rozhodneš|tvoje rozhodnutí|budouc|'
                       r'mimo (repo|Supabase)|až (poběží|pustíme|test)|bez API', re.I)
    for veta in re.split(r'(?<=[.!?])\s+|\n', bez_citaci):
        if NEOVER.search(veta) and OVERITELNE.search(veta) and not DUVOD.search(veta):
            vady.append('OVĚŘITELNÉ NEOVĚŘENO: „' + veta.strip()[:90] + '“ — jde-li to ověřit (kód, soubor, dotaz do DB jen čtením, skript), '
                        'OVĚŘ a napiš výsledek, bez ptaní. „Neověřeno“ jen s důvodem, proč to nejde (owner 2026-11-28: „ověřit je věc, co máš '
                        'udělat automaticky a nezdržovat mě tím“).')
            break
    # 8) CELÁ CESTA (2026-12-03, CODE-tune; memory cela-cesta-k-souboru, owner 2026-11-28 „Napiš mi tu ten soubor, ať ho můžu jednoduše
    #    najít a kopírovat.“): soubor ve zprávě ownerovi celou cestou od disku. Pravidlo se od 2026-11-01 do žádné session nedostalo
    #    (scripts/utils/pamet_ctenost.py) → stroj. Bloky kódu (``` ```) se nepočítají — to je text pro jiný nástroj, ne pro ownera.
    bez_bloku = re.sub(r'```.*?```', '', zprava, flags=re.S)
    REL = re.compile(r'(?<![\w:\\/.~-])((?:[\w.-]+[\\/])+[\w.-]+\.(?:md|json|jsonl|html|txt|csv|tsv|py|js|mjs|ts|sql|png|jpg))(?![\w])')
    rel = REL.findall(bez_bloku)
    if rel:
        vady.append('CELÁ CESTA: „' + rel[0] + '“ — soubor ve zprávě ownerovi piš celou cestou od disku (C:\\Users\\zkuku\\Downloads\\Runar-admin\\…), '
                    'u každého souboru zvlášť (memory cela-cesta-k-souboru).')
    # 9) SQL ODKAZEM (2026-12-03; memory paste-sql-explicitly, owner 2026-07-14 „jako minule nevím co je“): SQL se vkládá celé, ne odkazem.
    if re.search(r'\bSQL\b', bez_bloku) and re.search(r'jako (minule|posledně|předtím|včera)|stejn\w* SQL', bez_bloku, re.I):
        vady.append('SQL ODKAZEM: zpráva posílá ownera k SQL „jako minule“ — vlož celé SQL do bloku ```sql``` a nad něj, kam patří '
                    '(memory paste-sql-explicitly).')
    # 10) EXTRÉMNÍ VÝSLEDEK (2026-12-03; memory sanity-check-measurements): 0/N, N/N nebo 100 % u měření bez zmínky, že se měření
    #     ověřilo protipříkladem / obrácenou pákou / útokem — takový výsledek bývá chyba měřáku.
    if re.search(r'(?<![\d,.])(0\s*(/|z|ze)\s*\d{2,}|(\d{2,})\s*(/|z|ze)\s*\3|100\s*%)(?![\d,])', bez_bloku) \
       and re.search(r'měř|měření|soud[ce]|nález|výsled', bez_bloku, re.I) \
       and not re.search(r'protipříklad|pák|obrácen|mutac|útok|spadl|chycen|FAIL|kontrol\w* (ho|to|ji) chyt', bez_bloku, re.I):
        vady.append('EXTRÉMNÍ VÝSLEDEK: zpráva hlásí 0/N, N/N nebo 100 % u měření bez ověření měřáku — napřed protipříklad nebo obrácená páka, '
                    'pak hlas, a napiš, čím jsi to ověřil (memory sanity-check-measurements).')
    # 5) PŘÍKAZY OWNEROVI — i v krátké odpovědi (2026-10-13)
    for blok in re.findall(r'```([a-zA-Z]*)\n(.*?)```', zprava, flags=re.S):
        if blok[0].lower() == 'sql':
            continue
        if re.search(r'^\s*(node|git|python3?|py|npm|npx|deno|supabase)\b', blok[1], re.M) \
           and not re.search(r'(musíš|musí[šs]?)\s[^.\n]{0,40}(spustit|pustit)\s+sám|spusť (to|ho) ty|pusť (to|ho) ty', zprava, re.I):
            vady.append('PŘÍKAZY OWNEROVI: zpráva mu dává ke spuštění „' + blok[1].strip().split(chr(10))[0][:60] + '“. Owner příkazy nespouští — '
                        'pusť to sám a ukaž výsledek nebo soubor:řádek (CLAUDE.md §30, „Zpráva ownerovi“). Musí-li to opravdu '
                        'spustit on, napiš proč („musíš spustit sám, protože …“).')
            break
    # 6) SCHOVANÁ OTÁZKA — i v krátké odpovědi (2026-10-14)
    bez_cit6 = re.sub(r'„[^“]*“|"[^"\n]*"', ' ', re.sub(r'```.*?```', '', zprava, flags=re.S))
    # Jen obraty mířené na ownera: „odpověď“ a „čeká“ samy znamenají i odpověď API a čekání kódu (2 plané poplachy ze 40 zpráv).
    CEKA = re.compile(r'(tvé|tvou|tvoje|tvého)\s+(odpověd\w*|rozhodnutí|ano)\W+(?:\w+\W+){0,6}?(ček\w*|zůstáv\w*|visí)\b'
                      r'|(ček\w*|zůstáv\w*|visí)\W+(?:\w+\W+){0,6}?(tvé|tvou|tvoje|tvého)\s+(odpověd\w*|rozhodnutí|ano)\b'
                      r'|ček\w*\s+na\s+(tebe|tvé|tvou|tvoje|tvůj|ownera)\b'
                      r'|otázk\w*\W+(?:\w+\W+){0,6}?(ček\w*|zůstáv\w*|visí)\b|(ček\w*|visí)\W+(?:\w+\W+){0,6}?otázk\w*', re.I)
    # Otázka se musí položit V TOM BODU, který čekající věc zmiňuje (první verze pustila „5. … čekají i dvě otázky…“, protože bod 4
    # nesl jinou otázku — přesně to owner přehlédl). Úvod a nadpisy nad body: stačí otázka kdekoli v číslovaném bodu.
    body = re.split(r'\n(?=\d+[.)]\s)', '\n' + bez_cit6)
    polozena = any('?' in l and re.match(r'^\s*(\d+[.)]\s|\s+([-*•]|\d+[.)])\s)', l) for l in bez_cit6.split('\n'))
    for bod in body:
        ceka = CEKA.search(bod)
        if ceka and ('?' not in bod if re.match(r'\d+[.)]\s', bod) else not polozena):
            vady.append('SCHOVANÁ OTÁZKA: „' + ceka.group(0)[:60] + '“ — zpráva říká, že na ownera něco čeká, ale v tom bodu otázku nepoloží. '
                        'Polož každou zvlášť: „N. <otázka>?“ s vlastním číslem (owner 2026-10-14: „schované v textu můžu přehlédnout“).')
            break
    # 10) CIZÍ PRÁCE (2026-12-06, owner: „proč mi píšeš, co někdo někde udělal, já na to dostanu novou zprávu, která vytlačuje to, co je
    #     důležité … chaos!!!! u každé session ne jen tady“; kniha selhání 2026-12-06-110630): ownerovi jen vlastní výsledek. Zpráva, která
    #     jmenuje jinou session nebo její práci, neodejde — leda se na ni owner ve své poslední zprávě sám ptal (jmenoval ji).
    SESSIONY = r'\b(CODE-read|CODE-tune|CODE-tree|CODE-web|Runar-read|Runar-tune|Runar-V4|Rúnar V4|session V4|labu? V4|lab V4|Cowork|jiná session|jiné session|jinou session|druhá session|druhé session|druhou session|předávk\w*|předal[ai]? jsem)\b'
    owner_text = text_bloku((zaznamy[start].get('message') or {}).get('content')) if zaznamy else ''
    # 2026-12-21: vlastní lane není cizí práce („…\docs\stav\CODE-tune.md“ ve zprávě CODE-tune). Lane session z karty (~/.claude/runar-lane/<sid>.txt).
    try:
        vlastni = open(os.path.join(os.environ.get('RUNAR_LANE_DIR') or os.path.expanduser('~/.claude/runar-lane'), (d.get('session_id') or '') + '.txt'),
                       encoding='utf-8').read().strip()
    except Exception:
        vlastni = ''
    cizi_zminka = next((m for m in re.finditer(SESSIONY, bez_bloku, re.I) if not vlastni or m.group(0).lower() != vlastni.lower()), None)
    # 2026-12-20 (owner: „ostatni session pracuji na vylepseni systemu. predej jim to. najdi kdo!“ — výjimka se nezapnula, protože nejmenoval
    #  žádnou session jménem): owner se ptá, KDO co dělá, nebo chce věc předat → odpověď smí jmenovat, komu šla.
    OWNER_PTA = r'\bcode[- ]?(web|read|tune|tree|v4)\b|\b(ostatní|ostatni|jiné|jine|druhé|druhe)\s+session|\bpředej\w*|\bpredej\w*|\bnajdi,?\s+kdo\b|\bkdo\s+(to\s+)?(bude\s+|by\s+)?(dělá|dela|dělat|delat|má|ma|vede|vést|vest|řeší|resi|řešit|resit)\b'
    if cizi_zminka and not re.search(SESSIONY, owner_text or '', re.I) and not re.search(OWNER_PTA, owner_text or '', re.I):
        vady.append('CIZÍ PRÁCE: zpráva ownerovi zmiňuje „' + cizi_zminka.group(0) + '“ — co udělala jiná session, ownerovi nepiš (ona '
                    'mu napíše sama); piš jen svůj výsledek. Předávka jiné session patří do send_message, ne do zprávy ownerovi '
                    '(owner 2026-12-06: „proč mi píšeš, co někdo někde udělal … chaos“).')
    # 12) UKÁZKA BEZ „PODLE“ (2026-12-16, owner H172: „ano i v2, ale musí to být označené a mně to musí být řečeno — dělám podle v2, nebo V4,
    #     nebo jsem vzal něco z v2 a tady to z V4“; H175: „nemá to štítek“). Zpráva, která ownerovi ukazuje text (čtení, Zrcadlo, výklad, obraz
    #     — anglická ukázka v citaci „> …“ nebo v uvozovkách o 15+ slovech), projde jen s řádkem „Podle: V4 / v2 / smíšené (co odkud)“.
    #     Hranice: stroj pozná anglickou ukázku podle délky a běžných slov, ne podle smyslu; krátké citace (≤ 14 slov) nehlídá.
    def je_ukazka(s):
        slova = re.findall(r"[A-Za-z']+", s)
        bezna = sum(1 for w in slova if w.lower() in ('the', 'a', 'an', 'and', 'of', 'is', 'it', 'in', 'to', 'that', 'what', 'not'))
        return len(slova) >= 15 and bezna >= 3
    ukazky = [m.group(1) for m in re.finditer(r'^\s*>\s?(.+)$', bez_bloku, re.M)] + re.findall(r'[„"]([^“"]{60,})[“"]', bez_bloku)
    if any(je_ukazka(u) for u in ukazky) and not re.search(r'(?im)^\W*(\d+[.)]\s*)?\**(podle|label)\**\s*:', zprava):
        vady.append('UKÁZKA BEZ „PODLE“: zpráva ukazuje text čtení nebo jeho část, ale nemá řádek „Label: …“ ze štítku balíčku (nebo „Podle: V4 / v2 / smíšené (co odkud)“) — owner se '
                    'to má vždycky dozvědět (H172, H175). Doplň ten jeden řádek, celou zprávu neposílej znovu.')
    # 11) DEFINICE (2026-12-13, CODE-read): ownerovi odešlo „Rune Seeker má 3 z 8 oblastí“ a „✦ je od 3. 12. ze všech výkladů pryč“ — obojí
    #     odporovalo platnému stavu (kód, novější DECISIONS). Owner: „všechny tyhle špatné informace mají být eliminovány“ · „myšlenka je ve
    #     všech čteních už dlouho“. verify_definice.js hlídá kánon, ale chyba žila ve ZPRÁVĚ (§19.3: kontrola na ploše, kde bug žije).
    #     Proto tytéž vzory `nesmi` ze scripts/utils/pojmy.json běží i tady; řádek, který větu popírá, projde (jako ve verify_definice).
    # Kořen: RUNAR_ROOT (zkouška v kopii) → repo nad hooks/claude → pevná cesta. Data nejdou přečíst = viditelná vada, ne tiché zelené (§19.2).
    koreny = [os.environ.get('RUNAR_ROOT') or '', os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
              'C:/Users/zkuku/Downloads/Runar-admin']
    definice = None
    for kor in koreny:
        try:
            with open(os.path.join(kor, 'scripts', 'utils', 'pojmy.json'), encoding='utf-8') as f:
                definice = json.load(f).get('definice') or []
            break
        except Exception:
            continue
    if not definice:
        vady.append('DEFINICE: scripts/utils/pojmy.json nejde přečíst nebo nemá definice — kontrola rozporů ve zprávě neběží. Oprav data.')
        definice = []
    NEG = re.compile(r'(^|[^\w])(ne|není|nejsou|nebude|nebudou|nikdy|bez|žádn\w*|not|never|no|isn\'t)([^\w]|$)', re.I)
    for dfn in definice:
        for vz in dfn.get('nesmi') or []:
            try:
                rx = re.compile(vz.replace('\\p{L}', '[^\\W\\d_]'), re.I)
            except re.error:
                continue
            for radek in bez_citaci.split('\n'):
                if rx.search(radek) and not NEG.search(radek) and 'definice:' not in radek:
                    vady.append('DEFINICE: „' + radek.strip()[:90] + '“ odporuje platné definici „' + str(dfn.get('nazev')) + '“ (vlastní ji '
                                + str(dfn.get('vlastnik')) + ', blok <!-- definice:' + str(dfn.get('id')) + ' -->). Přečti ji a větu oprav.')
                    break
    if len(zprava) < 400:
        if vady:
            ohlas(d, vady)
        return
    bez_kodu = re.sub(r'```.*?```', '', zprava, flags=re.S)
    radky = bez_kodu.split('\n')
    odrazky = [l for l in radky if re.match(r'^[-*•]\s+\S', l)]
    if len(odrazky) >= 2:
        vady.append('ČÍSLOVÁNÍ: ' + str(len(odrazky)) + ' odrážek na nejvyšší úrovni (např. „' + odrazky[0][:60] + '“). Každý bod hlášení má '
                    'číslo 1, 2, 3… průběžně přes celou zprávu; odrážky jen odsazené uvnitř bodu (memory write-for-owner-not-process).')
    otazky = [l for l in radky if l.strip().endswith('?') and not re.match(r'^\s*(\d+[.)]|[-*•>]|\*?„|")', l) and not l.startswith(' ')]
    if otazky and len(zprava) >= 700:
        vady.append('ČÍSLOVÁNÍ: otázka ownerovi bez čísla („' + otazky[0].strip()[:70] + '“). Otázky a návrhy mají vlastní čísla.')
    if re.search(r'\bnávrh|\bnavrhuj|\bnavrhnu|\bMám\b[^\n?]{0,140}\?', bez_kodu, re.I):
        prikazy = []
        for r in tah:
            c = (r.get('message') or {}).get('content')
            if r.get('type') == 'assistant' and isinstance(c, list):
                for x in c:
                    if isinstance(x, dict) and x.get('type') == 'tool_use':
                        prikazy.append(json.dumps(x.get('input', {}), ensure_ascii=False))
        if not any('uz_vime.js' in p for p in prikazy):
            vady.append('NÁVRH BEZ DOHLEDÁNÍ: zpráva ownerovi něco navrhuje nebo se ptá na rozhodnutí, ale v tomhle tahu neběžel '
                        '`node scripts/utils/uz_vime.js <pojmy>`. Dohledej, jestli to už není hotové, zamítnuté nebo zapsané '
                        '(RUNAR_DECISIONS, RUNAR_BACKLOG, EVAL_LOG, hlášení v DB) — hotové a zamítnuté znovu nenavrhuj, zapsané jen připomeň s odkazem.')
    if vady:
        ohlas(d, vady)

main()
