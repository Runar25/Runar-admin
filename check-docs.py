#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# check-docs.py — linter ŽIVÉ dokumentace. Sourozenec check-is.py, stejný model:
# jeden seznam známých mrtvých tvrzení, nová retirovaná věc = jeden řádek navíc.
#
# PROČ: 2026-07-18 našel audit 97 rozporů nad ~12 fakty, každý na 4-7 místech.
# Owner opravoval tutéž věc (Yggdrasil) POPÁTÉ — opraví se tři výskyty, čtvrtý
# přežije a příští session si ho přečte jako pravdu. Pravidlo, které musí hlídat
# člověk, dřív nebo později spadne na ownera → tady je z něj kontrola.
#
# CO TO NEUMÍ: posoudit význam prózy. Pozná řetězec, ne rozpor. „founding ritual
# free" proti kódu, který odečítá kredity, je gramaticky v pořádku a projde.
# Na sémantiku je jediná obrana zápis rozhodnutí do RUNAR_DECISIONS.md.
#
#   python -X utf8 check-docs.py

import io, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))

# Živé doky = ty, kterými se někdo řídí. Historii a archiv NEHLÍDÁME:
#  · RUNAR_DECISIONS.md = append-only log, MUSÍ citovat i to, co dřív platilo
#  · snapshots/ = záznam ke svému datu, tehdy to byla pravda
#  · docs/archive/ = odloženo schválně
#  · _cowork_snap/ = gitignored snapshot repa pro Cowork; přepíše se při dalším snapu,
#    takže „oprava" v něm nemá kde přežít — a nikdo se jím neřídí
# docs/findings = doslovny zaznam nalezu (generuje findings_to_backlog.js): nalez
# o mrtvem pojmu ten pojem musi pojmenovat, jinak se neda napsat.
# .claude/worktrees = PRACOVNI KOPIE REPA jine session (git worktree, gitignorovano).
# 2026-08-17 tam jedna session mela worktree a kontrola v nem cetla `docs/archive/` jako ZIVE
# doky -> 112 nalezu a ZABLOKOVANY push VSEM. Vyjimky nize se porovnavaji od korene repa,
# takze 'docs/archive' se na '.claude/worktrees/<jmeno>/docs/archive' netrefi. Cizi kopie
# se nekontroluje vubec: opravovat se ma original, ne necí odbocka.
# 'dverg-tarot' (2026-10-21, DECISIONS 2026-10-21 (2)): samostatný produkt mimo Rúnara — „Rune Keeper“ je tam postava, ne tier;
# Rúnarovy pojmy se na něj nevztahují.
SKIP_DIRS  = ('docs/archive', 'docs/findings', 'memory/snapshots', '_cowork_snap',
              'node_modules', '.git', '.claude/worktrees', 'dverg-tarot')
# 2026-11-28 (CODE-tune): inbox, zdroje, náhledy, soukromé a „Claude outputs“ z jednoho seznamu scripts/utils/mimo_doc_kontrol.json (§18)
import json as _json
SKIP_DIRS += tuple(x.rstrip('/') for x in _json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scripts', 'utils', 'mimo_doc_kontrol.json'), encoding='utf-8'))['slozky'])   # 2026-11-14 (CODE-read, owner „tak ty problémy vyřešte“): podklady od Coworku mimo git = intake jako
                                  # docs/inbox, ne živý doc; tři citace v handoffech 69/70 držely smoke ve sdíleném stromě červený
SKIP_FILES = ('RUNAR_DECISIONS.md', 'check-docs.py')

# (regex, proč je to špatně, slova která výskyt OMLUVÍ na témž řádku)
# `unless` je tu schválně: doc SMÍ o mrtvém pojmu mluvit jako o mrtvém
# („applyISCorrections je VYPNUTÝ"). Bez toho by kontrola trestala právě ty věty,
# které problém pojmenovávají — a autoři by se naučili je nepsat.
RULES = [
    (r'Rune Keeper',
     'retirovaný název tieru (2026-07-07). Dnes: Rune Seeker / Rune Walker / Rune Wanderer',
     ('retir', 'RETIR', 'zrušen', 'už NENÍ', 'NENÍ Keeper', 'uvolněn',
      'Rúnar the', 'Keeper = jen Rúnar', 'průvodce')),   # Rúnar SÁM Keeper je — tier ne
    (r'\brune stones?\b|\brúnastein',
     'retirovaný slovník: jednotka je „rune reading", ne „rune stone"',
     ('retir', 'RETIR', 'zrušen', 'dříve', 'poetic', 'Rúnarův hlas')),
    (r'Perthro|Othala|Berkano\b',
     'špatné jméno runy — v kódu je Perth / Othila / Berkana',
     ('ne Perthro', 'ne Othala', 'ne Berkano', '≠')),
    (r'Dec 14|14\.–28\.|14-28|14–28',
     'Yggdrasil NEMÁ bránu na datum (KUKY 2026-07-18, popáté). Slunovrat = síla, ne přístup',
     ('síla', 'sílu', 'weight', 'váha', 'váhu', 'NEMÁ', 'žádná brána', 'not a gate',
      'ne brána', 'odstraněn', 'zrušen', 'KDYKOLIV')),
    (r'1/3/5/7/9',
     'starý kreditní model (1 runa = 1 kredit). Dnes per typ čtení = SPREAD_COSTS',
     ('NEPLATÍ', 'starý', 'Dřívější', 'nepoužívá')),
    (r'applyISCorrections|CORRECTIONS_POSTPROCESS',
     'post-processor ODSTRANĚN 2026-08-09 (vypnutý od 10. 7.) — v kódu už neexistuje',
     ('VYPNUT', 'vypnut', 'disabled', 'ŽÁDNÁ', 'není', 'odstraněn', 'ODSTRANĚN',
      'neexistuje', 'NEEXISTUJE', 'removed')),
    (r'_moodContext',
     'v kódu neexistuje (grep = 0). Živý je _intentionContext',
     ('neexistuje', 'smazán', 'mrtv')),
    # 2026-08-17: `_moodContext` v seznamu BYL, ale holé `MOODS` a pole v parts[] ne —
    # a přežily právě ty dva tvary, devět týdnů, v CLAUDE.md „Reading systém".
    # Záznam 2026-06-14 měl `Affected doc(s): CLAUDE.md` a ten doc se neopravil.
    # ⚠️ ZADNE  v tomhle vzoru. Kdyz sem 2026-08-17 psal patch skript escape,
    # skoncil v souboru DOSLOVNY backspace (0x08) — regex pak hledal „backspace MOODS
    # backspace" a nesedl nikdy. Ve vypisu to vypadalo spravne, protoze terminal
    # backspace skryje. `MOODS` je celokapitalkovy identifikator, hranici nepotrebuje.
    (r'MOODS|seeking/mood|mood/intention',
     'mood odstraněn z produkce 2026-06-14 (RUNAR_DECISIONS). MOODS v kódu neexistuje, '
     'žádný builder to pole nečte. Živý je intention.',
     ('odstraně', 'ODSTRANĚ', 'retir', 'zrušen', 'neexistuje', 'mrtv', 'NEPLATÍ')),
    (r'scripts/utils/(smoke|check-is|show_corrections)',
     'špatná cesta — tyhle nástroje jsou v KOŘENI repa',
     ('ne v', 'NENÍ')),
    (r'RUNAR_TREE_LAB\.md|RUNAR_DOC_SYNC\.md',
     'soubor je v docs/archive/ — jako živý doc neexistuje',
     ('archiv', 'ARCHIV', 'neexistuje', 'HISTORIE')),
    (r'\bStripe\b',
     'Stripe se nikde nepoužívá (platby = Shopify)',
     ('not Stripe', 'ne Stripe', 'is not used', 'nepoužívá')),
    # 2026-10-11 (CODE-read, kolo 2 / 23): pokyny „pusť is-grammar-qa.py“ přežily zánik API (2026-10-10) v EVAL_LOGu i BACKLOGu.
    # Hlídá se jen PŘÍKAZ ke spuštění — zapsaná měření „is-grammar-qa 0 nálezů“ jsou historie ke svému dni a smí zůstat.
    (r'python[^\n`]*is-grammar-qa\.py',
     'is-grammar-qa je mrtvé od 2026-10-10 (API zaniklo) — kontroly IS a jejich pořadí: CLAUDE.md §2',
     ('Do 2026-10-10', 'do 2026-10-10', 'mrtv', 'MRTV')),
    (r'enforcement.{0,24}TODO|TODO.{0,24}enforcement',
     'měsíční cap běží a je vynucovaný od 2026-07-16',
     ('už NENÍ', 'běží')),
]
RULES = [(re.compile(p), why, un) for p, why, un in RULES]

def live_docs():
    for dirpath, dirnames, filenames in os.walk(ROOT):
        rel = os.path.relpath(dirpath, ROOT).replace('\\', '/')
        if any(rel == d or rel.startswith(d + '/') for d in SKIP_DIRS):
            dirnames[:] = []
            continue
        dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules')]
        for fn in filenames:
            if fn.endswith('.md') and fn not in SKIP_FILES:
                yield os.path.join(dirpath, fn)

hard = []
for path in sorted(live_docs()):
    rel = os.path.relpath(path, ROOT).replace('\\', '/')
    try:
        lines = io.open(path, encoding='utf-8').read().split('\n')
    except Exception as e:
        hard.append('%s — nelze přečíst: %s' % (rel, e))
        continue
    for i, line in enumerate(lines, 1):
        if 'check-docs:ok' in line:
            continue
        for rx, why, unless in RULES:
            m = rx.search(line)
            if not m:
                continue
            if any(u in line for u in unless):
                continue
            hit = '%s:%d  „%s"\n        %s' % (rel, i, m.group(0), why)
            hard.append(hit)

print('check-docs.py — živá dokumentace')
if hard:
    print('\n  ❌ NALEZENO %d mrtvých tvrzení v živých docích:\n' % len(hard))
    for h in hard:
        print('  · %s' % h)
    print('\n  Oprav je, nebo — je-li výskyt schválně (cituješ mrtvý pojem jako mrtvý) —')
    print('  přidej na řádek značku  check-docs:ok')
    sys.exit(1)

print('  ✅ OK: žádné známé mrtvé tvrzení v živých docích.')
sys.exit(0)
