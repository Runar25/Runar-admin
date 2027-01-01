#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# smoke.py — Rúnar Smoke Test
# Spustit před každým commitem. Trvá ~5 vteřin.
# Použití: python -X utf8 smoke.py
# Exit 0 = vše OK, Exit 1 = něco selhalo

import subprocess, sys, os, re

BASE = os.environ.get('RUNAR_ROOT', r'C:\Users\zkuku\Downloads\Runar-admin') + r'\v2'
ROOT = os.environ.get('RUNAR_ROOT', r'C:\Users\zkuku\Downloads\Runar-admin') + r''

JS_FILES = [
    'runar-config.js',
    'runar-translations.js',
    'runar-character.js',
    'runar-utils.js',
    'runar-journal.js',
    'runar-tree.js',
    'runar-auth.js',
    'runar-reading.js',
    'runar-app.js',
]

# Soubory kde §10 platí — žádné hardcoded user-visible strings
LOGIC_FILES = [
    'runar-auth.js',
    'runar-reading.js',
    'runar-app.js',
    'runar-tree.js',
    'runar-journal.js',
]

fail_count = 0
ok_count   = 0

def check(label, passed, detail=''):
    global ok_count, fail_count
    marker = '✅' if passed else '❌'
    print(f'  {marker} {label}')
    if detail:
        for line in detail.strip().split('\n'):
            if line.strip():
                print(f'       {line}')
    if passed:
        ok_count += 1
    else:
        fail_count += 1

# Předspuštění pomalých kontrol (CODE-read 2026-10-13; owner „proč ty commity trvají tak dlouho?“ → „ok udělej“): smoke trval 159 s
# a ㊽ čitelnost (29 s) s ㊺ Where to start (28 s) — každá s vlastním prohlížečem bez okna — byly nejpomalejší. ㊺ čeká hlavně na appku
# (okno naskočí 1,8 s po načtení, stránka se načte osmkrát), zkrátit ji nejde bez ztráty testu. Proto se obě pustí HNED na začátku na
# pozadí (každá má vlastní server na volném portu a vlastní profil prohlížeče) a na svém místě se jen vyzvedne výsledek. Výstup jde do
# dočasného souboru, ne do roury — plná roura by kontrolu zastavila.
import tempfile
# Kontrola, která skončí bez chyby a nic nevypíše, neproběhla (2026-12-28): do té doby by ji ~48 míst níž uznalo jako zelenou, protože se
# dívají jen na návratový kód. Našlo se to na samotestu fronty prohlížečů, který node pod smoke potichu přeskočil.
def _mluvi(r, argv):
    if r.returncode == 0 and r.stdout is not None and not ((r.stdout or '') + (r.stderr or '')).strip():
        co = ' '.join(os.path.basename(str(a)) for a in argv[1:] if not str(a).startswith('-X') and a != 'utf8')
        return subprocess.CompletedProcess(r.args, 97, 'FAIL  ' + co + ': skončil bez chyby, ale nic nevypsal — kontrola nejspíš vůbec neproběhla', '')
    return r
def _run(argv, **kw):
    return _mluvi(subprocess.run(argv, **kw), argv)
# Nejvýš 2 kontroly s prohlížečem naráz na celém počítači (2026-12-28, owner „omez ty prohlizece hned“): bez stropu jich smoke spustil až
# 15 skoro zároveň, k tomu sady jiných session; notebook nestíhal a hooky vypršely. Důvod a hranice → hlavička prohlizec_fronta.js.
# Limit útoku se zvedá o nejdelší čekání ve frontě (240 + 600 s), jinak by se čekající kontrola počítala jako „visí“.
os.environ['NODE_OPTIONS'] = (os.environ.get('NODE_OPTIONS', '') + ' --require "' +
                              os.path.join(ROOT, 'scripts', 'utils', 'prohlizec_fronta.js').replace('\\', '/') + '"').strip()
os.environ.setdefault('RUNAR_PROTI_LIMIT_S', '840')
if _run([sys.executable, '-c', ''], capture_output=True, text=True).returncode != 97 or _run([sys.executable, '-c', 'print(1)'], capture_output=True, text=True).returncode:
    check('kontrola bez výpisu se nesmí počítat jako zelená (_run ve smoke.py)', False)
_PREDEM = {}
def predem(skript):
    out = tempfile.TemporaryFile(mode='w+', encoding='utf-8')
    _PREDEM[skript] = (subprocess.Popen(['node', os.path.join(ROOT, 'scripts', skript)], stdout=out, stderr=subprocess.STDOUT,
                                        encoding='utf-8'), out)
# Co spadne v souběhu, pustí se ještě jednou samo, až doběhne všechno, co smoke pustil naráz; platí až druhý výsledek (2026-12-30). Pod zátěží
# nenaběhl prohlížeč do 10 s a gitu v hooku nestačilo 6 s: tři pushe po sobě zastavily kontroly, které samy prošly. Skutečná vada spadne
# podruhé taky; první pád se vypíše, ať je vidět, co kolísá.
def _znovu(r, argv):
    if r.returncode == 0:
        return r
    for _p, _o in list(_PREDEM.values()):
        _p.wait()
    for _b in list(_BUDOUCI.values()):
        _b.result()
    r2 = _run(argv, capture_output=True, text=True, encoding='utf-8')
    if r2.returncode == 0:
        prvni = [l.strip() for l in ((r.stdout or '') + (r.stderr or '')).split('\n') if 'FAIL' in l or 'Error' in l][:1]
        print('  ↻ v souběhu spadla, sama prošla: ' + (prvni[0][:200] if prvni else 'bez výpisu'))
    return r2
def vysledek(skript):
    if skript not in _PREDEM:
        return _run(['node', os.path.join(ROOT, 'scripts', skript)], capture_output=True, text=True, encoding='utf-8')
    proc, out = _PREDEM.pop(skript)
    proc.wait()
    out.seek(0)
    text = out.read()
    out.close()
    return _znovu(_mluvi(subprocess.CompletedProcess(proc.args, proc.returncode, text, ''), proc.args), proc.args)
# 2026-10-13 (téhož dne, owner „pokračuj v kontrole“): po prvních dvou trvalo smoke 72 s a nejdražší zbylo dalších pět kontrol s prohlížečem
# (základ produkce 12 s, založení stromu 8,5 s, verze v hlášení 7 s, hlas v appce 5 s, místa větví 5 s). Žádná nepíše do sdílených
# souborů a každá si bere volný port a vlastní dočasný profil — proto jdou na pozadí taky.
# 2026-11-28 (CODE-tune, owner „6. ano“ po rozboru „proč push trvá tak dlouho“): + ㊔ verify_telefon.js — nejdelší kontrola (50 s), běžela
# sama až na konci, ač má taky vlastní port i profil; na pozadí smoke 145 s → 112 s, telefon zelený (měřeno v čisté kopii, 1 běh každé verze).
for _s in ('verify_vstupy.js', 'verify_hodiny.js', 'verify_klavesnice.js', 'verify_dve_zarizeni.js', 'verify_citelnost.js', 'verify_wts.js', 'verify_zaklad_produkce.js', 'verify_zalozeni_stromu.js', 'verify_verze_hlaseni.js', 'verify_hlas_appka.js', 'verify_tree_mista.js', 'verify_telefon.js', 'verify_prihlaseni_drzi.js', 'verify_pohyb.js', 'verify_denik.js', 'verify_zpet.js', 'verify_odchod_uctu.js', 'verify_cesty_cteni.js', 'verify_administrace.js', 'verify_vyznam_runy.js', 'verify_neztratit.js', 'verify_svicka.js', 'verify_tlacitko_runy.js', 'verify_na_sirku.js', 'verify_cekani.js', 'verify_jine_zobrazeni.js'):
    predem(_s)
# 2026-11-28 (CODE-tune, owner „7. ano“): ㊄ verify_hooky_claude.py — běh i --test (každý ~9 s, ~30 spuštění hooků) jedou ve vlákně na pozadí
# od začátku smoke. ZA SEBOU, ne souběžně: oba používají tutéž testovací session (markery ~/.claude/tree-guard/verify-hooky-test*).
# Žádná jiná kontrola tu session nepoužívá. Výsledky si ㊄ vyzvedne níž (_HOOKY_VLAKNO.join).
import threading
_HOOKY = {}
def _hooky_pozadi():
    for _k, _arg in (('beh', []), ('test', ['--test'])):
        _HOOKY[_k] = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_hooky_claude.py')] + _arg,
                                    capture_output=True, text=True, encoding='utf-8')
_HOOKY_VLAKNO = threading.Thread(target=_hooky_pozadi, daemon=True)
_HOOKY_VLAKNO.start()
# SOUBĚŽNÝ SMOKE (2026-11-28, CODE-tune, owner „8. ano“ k rozboru „proč push trvá tak dlouho“): kontroly běžely jedna po druhé, ač počítač
# má 16 jader a skoro všechny jen čtou. Každá kontrola s PEVNÝM příkazem (node/python + skript + případně --test) se teď pustí hned tady
# v poolu vláken a sekce níž si výsledek jen vyzvedne přes _beh() — stejné argumenty, stejné zachytávání výstupu (stdout a stderr zvlášť),
# pořadí výpisu i vyhodnocení beze změny. Za sebou (přímé subprocess.run níž) zůstávají: útoky na kontroly (protipriklady.py), samotest
# commit_vlastni a útok rychlých kontrol (vlastní kopie repa přes git worktree) a hooky (vlákno výš, sdílená testovací session).
# Audit 2026-11-28: žádná z kontrol v poolu nezapisuje do sdíleného souboru (jen vlastní dočasné soubory podle pid / mkdtemp; registr
# pravidel promptu zapisuje jen s --zapis, cache kontroly DECISIONS přes rename). Nová kontrola, která zapisuje do sdíleného místa nebo
# potřebuje výsledek jiné kontroly → přidej ji do ZA_SEBOU v patchi, tedy pusť ji přímo subprocess.run, ne přes _beh.
# Počet vláken 6: spolu s 8 kontrolami v prohlížeči (predem) a vláknem hooků nepřetíží stroj (kontroly s časovým limitem by padaly).
from concurrent.futures import ThreadPoolExecutor
_POOL = ThreadPoolExecutor(max_workers=6)
_BUDOUCI = {}
def _klic(argv, kw):
    return (tuple(argv), tuple(sorted(kw.items())))
def _pred(argv, **kw):
    _BUDOUCI[_klic(argv, kw)] = _POOL.submit(_run, argv, **kw)
def _beh(argv, **kw):
    b = _BUDOUCI.pop(_klic(argv, kw), None)
    return b.result() if b is not None else _run(argv, **kw)
_pred(['node', os.path.join(ROOT, 'golden_contracts.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_compose_mirror.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_contract_wiring.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_monthly_limits.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_write_surface.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_memory_index.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_canonical_files.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_tree_signals.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_decisions_followthrough.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_doc_links.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_doc_values.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_db_write_checked.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_escape_marks.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_spread_prices.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_owned_before_tier.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_founding_flag.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_inbox_freshness.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ulozeni.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ulozeni.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'utils', 'rejstrik_ownera.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_internal_tags.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_prelaunch_open.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_open_reports.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_fresh_dates.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_new_duplicates.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'utils', 'test_spine.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_levers.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_commit_identity.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_rules_registry.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_doc_length.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_shared_tree.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_image_motifs.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_image_register.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ask_hints.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_pill_lang.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_liferune_states.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_image_aspect_key.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_question_injection.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_icelandic_calendar.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_sw_shell.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ending_angle.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_decisions_numbers.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_admin_emails.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_admin_emails.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_tier_features.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'utils', 'test_lever_maps.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_journal_glyphs.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_reading_cost.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_coll_shape.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ask_teaser.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_thought.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_image_area.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_tree_prod_sync.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_hlas_ke_cteni.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_datum_ui.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_datum_ui.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_en_natvrdo.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_en_natvrdo.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_fronta_ucet.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_parametr.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_model_labels.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_readings_db.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_image_pin.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'monitor_ozveny.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_lang_ternary.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_lang_ternary.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_ui.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_ui.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_code_doc_refs.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_code_doc_refs.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ui_text_used.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ui_text_used.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_opt_out.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_opt_out.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_runar_root.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_runar_root.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_rune_glyphs.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_rune_glyphs.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_is_kontrola_jedno_misto.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_is_kontrola_jedno_misto.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_page_copies.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_page_copies.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_edge_imports.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_edge_imports.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_pravidla_mapa.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_nosice.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_nosice.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_zakazy_cesty.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_zakazy_cesty.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_payback_pricing.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_payback_pricing.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_kostra_v4.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_kostra_v4.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_el_historie.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ceny_server.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ops_souhrn.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_necinne_ucty.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_web_push.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_soubory_claude.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_soubory_claude.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_mazani.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_mazani.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'utils', 'sedmz.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'utils', 'prohlizec_fronta.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'utils', 'uklid_temp.py'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_komponenty.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_komponenty.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_skladani.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_stin.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_mapa_ochran.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_server_podvrh.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_nic_pred_prihlasenim.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_play_bez_nakupu.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_web_appka_jmena.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_web_appka_jmena.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_bez_storage.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_anatomie_promptu.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_onclick_funkce.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_web_hlavicky.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_web_hlavicky.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ritual_hlas.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_ritual_hlas.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_hlas_rezie.js')], capture_output=True, text=True, encoding='utf-8')
_pred([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_web_runy.py')], capture_output=True, text=True, encoding='utf-8')
_pred([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_samotesty.py')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_nedefinovane.js')], capture_output=True, text=True, encoding='utf-8')
_pred(['node', os.path.join(ROOT, 'scripts', 'verify_nedefinovane.js'), '--test'], capture_output=True, text=True, encoding='utf-8')

print()
print('══════════════════════════════════════════')
print('  RÚNAR SMOKE TEST')
print('══════════════════════════════════════════')

# ── 1. JS syntax ────────────────────────────────────────────
print('\n① JS SYNTAX (node --check)')
syntax_errors = []
for fname in JS_FILES:
    fpath = os.path.join(BASE, fname)
    if not os.path.exists(fpath):
        syntax_errors.append(f'{fname}: soubor nenalezen')
        continue
    r = subprocess.run(['node', '--check', fpath],
                       capture_output=True, text=True)
    if r.returncode != 0:
        msg = (r.stderr or r.stdout).strip()
        # Zkrať na první řádek chyby
        first_line = msg.split('\n')[0] if msg else 'neznámá chyba'
        syntax_errors.append(f'{fname}: {first_line}')

check(
    'Syntax všech JS souborů OK' if not syntax_errors
    else f'Syntax error v {len(syntax_errors)} souboru',
    not syntax_errors,
    '\n'.join(syntax_errors)
)

# ── 2. Hardcoded strings (§10) ─────────────────────────────
print('\n② HARDCODED STRINGS (§10)')
# Hledej: 'VELKÁ SLOVA S MEZERAMI' nebo "..." v logic files
# IGNORUJ: řádky s t(, tp(, vn(, vl() | komentáře | prázdné
CAPS_PATTERN = re.compile(r"""(?<![:\w])['"]([A-Z][A-Z ]{3,}[A-Z])['"]""")
IGNORE_VALS  = {
    'STANDARD', 'PREMIUM', 'FREE TRIAL', 'RUNE SEEKER',
    'RUNE WALKER', 'RUNE KEEPER', 'THE GATHERING',
    'TROJICE', 'NORNS', 'KRIZ', 'HORSESHOE', 'YGGDRASIL',
    'SINGLE',   # 2026-09-30: klíč druhu čtení pro myšlenku ✦ (_THOUGHT_SOURCE, runar-character.js), ne text pro uživatele — jako NORNS/KRIZ výš
    'RUNE CARD', 'GET A RUNE CARD',
    'VISITOR', 'GESTUR', 'VEGFARANDI',
    'EN', 'IS', 'OK', 'HTML', 'CSS', 'DB', 'URL', 'JS',
}
violations = []
for fname in LOGIC_FILES:
    fpath = os.path.join(BASE, fname)
    if not os.path.exists(fpath):
        continue
    with open(fpath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    for i, line in enumerate(lines, 1):
        stripped = line.strip()
        # Přeskoč komentáře
        if stripped.startswith('//') or stripped.startswith('*'):
            continue
        # Přeskoč řádky které volají t()/tp()/vn()/vl()
        if any(x in line for x in ["t('", 'tp(', 'vn(', 'vl(']):
            continue
        m = CAPS_PATTERN.search(line)
        if m:
            val = m.group(1)
            if val in IGNORE_VALS:
                continue
            violations.append(f'{fname}:{i}  "{val}"')

check(
    'Žádné hardcoded strings nalezeny' if not violations
    else f'{len(violations)} potenciálních §10 porušení',
    not violations,
    '\n'.join(violations[:15]) + ('\n     ... (zkráceno)' if len(violations) > 15 else '')
)

# ── 3. IS texty ─────────────────────────────────────────────
print('\n③ IS TEXTY (check-is.py)')
r = _run(
    [sys.executable, '-X', 'utf8', os.path.join(ROOT, 'check-is.py')],
    capture_output=True, text=True, encoding='utf-8'
)
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
# Zobraz první řádek (OK: ... nebo FOUND N ...)
summary = output.split('\n')[0] if output else ''
check(
    summary if passed else (summary or 'IS problémy nalezeny'),
    passed,
    '' if passed else '\n'.join(output.split('\n')[1:])
)

# ── 4. Překlady ─────────────────────────────────────────────
print('\n④ PŘEKLADY (check-translations.py)')
r = _run(
    [sys.executable, '-X', 'utf8', os.path.join(ROOT, 'check-translations.py')],
    capture_output=True, text=True, encoding='utf-8'
)
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
lines  = [l for l in output.split('\n') if l.strip()]
# Zobraz info řádky (počty)
for l in lines:
    if l.startswith('  ') or l.startswith('check-'):
        print(f'       {l.strip()}')
# Najdi poslední řádek (OK nebo chyba)
summary = lines[-1].strip() if lines else ''
check(summary if summary else ('Překlady OK' if passed else 'Chybí IS překlady'), passed)

# ── 5. SW verze ─────────────────────────────────────────────
print('\n⑤ SW VERZE')
sw_path = os.path.join(BASE, 'sw.js')
try:
    with open(sw_path, 'r', encoding='utf-8') as f:
        sw_content = f.read()
    comment_m = re.search(r'Service Worker.*?v(\d+)', sw_content)
    cache_m   = re.search(r"CACHE\s*=\s*'runar-v(\d+)'", sw_content)
    v_comment = comment_m.group(1) if comment_m else '?'
    v_cache   = cache_m.group(1)   if cache_m   else '?'
    consistent = (v_comment == v_cache)
    check(
        f'SW v{v_cache} (komentář + cache shodné)' if consistent
        else f'SW nekonzistentní: komentář=v{v_comment}, cache=v{v_cache}',
        consistent
    )
except FileNotFoundError:
    check('sw.js nenalezen', False)

# ── 6. Corrections contract (seed-and-assert, real path) ───
print('\n⑥ CORRECTIONS CONTRACT (golden_contracts.js)')
r = _beh(['node', os.path.join(ROOT, 'golden_contracts.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
check(output.split('\n')[0] if output else 'contract ran', passed,
      '' if passed else output)

# ── 7. Compose mirror (proxy composeReading == client _parseSegments) ───
print('\n⑦ COMPOSE MIRROR (verify_compose_mirror.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_compose_mirror.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
last = output.split('\n')[-1] if output else 'mirror ran'
check(last if passed else 'compose mirror MISMATCH — update proxy composeReading', passed,
      '' if passed else output)

# ── 8. Reading contract wiring (single + all 4 spreads, both langs) ───
print('\n⑧ CONTRACT WIRING (verify_contract_wiring.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_contract_wiring.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
last = output.split('\n')[-1] if output else 'contract check ran'
check(last if passed else 'contract NEDORAZIL do všech builderů', passed,
      '' if passed else output)

# ── 9. Monthly cap: config == proxy (§18 — the copy must not drift) ───
print('\n⑨ MONTHLY CAP (verify_monthly_limits.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_monthly_limits.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
last = output.split('\n')[-1] if output else 'cap check ran'
check(last if passed else 'cap v configu != cap vynucovaný proxy', passed,
      '' if passed else output)

# ── 10. Write surface: co smí uživatel zapsat (§19 — the seam, not the file) ──
print('\n⑩ WRITE SURFACE (verify_write_surface.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_write_surface.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'write surface check ran'
check(first if passed else 'klient vs granty se rozešly (tichá 403 nebo díra)', passed,
      '' if passed else output)

# ── 11. Memory index: odkazy vedou někam + nic neverzovaného (§17) ───
print('\n⑪ MEMORY INDEX (verify_memory_index.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_memory_index.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'memory index check ran'
check(first if passed else 'rozbitý odkaz nebo neverzovaný soubor v memory/', passed,
      '' if passed else output)

# ⑫ — táž vada jako ⑪, o patro výš: kanonický doc, co není v gitu, neexistuje
# (clean checkout ho nemá, Cowork přes `git show HEAD:` ho nevidí). 2026-07-17: RUNAR_TREE.md
# ležel untracked 13 dní a Cowork navrhoval udělat konsolidaci, která už byla hotová.
print('\n⑫ KANONICKÉ SOUBORY (verify_canonical_files.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_canonical_files.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'canonical files check ran'
check(first if passed else 'kanonický doc nebo SQL migrace NENÍ v gitu — §17', passed,
      '' if passed else output)

# ⑬ — signál z DB musí DOJET do stromu. 2026-07-18: osa B (area → strana) byla pro každý
# spread mrtvá — klient ukládá area='spread' (marker) + oblast do `aol`, strom četl jen `area`.
# Data v DB ležela, strom je zahodil. Nic nespadlo → kontrola na výsledku, ne na tvaru kódu.
print('\n⑬ TREE SIGNÁLY (verify_tree_signals.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_tree_signals.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'tree signals check ran'
check(first if passed else 'signál z DB nedojel do stromu (tichá ztráta umístění)', passed,
      '' if passed else output)

# ⑭ — sourozenec ③ check-is.py, o patro výš: mrtvá tvrzení v ŽIVÉ dokumentaci.
# 2026-07-18: audit našel 97 rozporů nad ~12 fakty (4-7 míst každý). Owner opravoval
# Yggdrasil POPÁTÉ — a i po cíleném auditu zbylo 5 dalších míst, která našla až tahle
# kontrola. Pozná řetězec, ne význam: „founding ritual free" proti kódu neodhalí.
print('\n⑭ ŽIVÁ DOKUMENTACE (check-docs.py)')
r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'check-docs.py')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
lines = [l for l in output.split('\n') if l.strip()]
summary = lines[-1].strip() if lines else 'doc lint ran'
check(summary if passed else 'mrtvé tvrzení v živém docu (retirovaný pojem / neplatné pravidlo)',
      passed, '' if passed else output)

# ⑮ — kontrola na MECHANISMUS, ne na obsah. Ostatni kontroly chytaji nasledky
# rozsypane dokumentace; tahle chyta pricinu: nesplneny radek `Affected doc(s)`
# v RUNAR_DECISIONS.md. Prace se udela, rozhodnuti zapise, doc zustane spatne —
# presne tak vzniklo 97 rozporu nalezenych 2026-07-18. Zpetne nevymaha.
print('\n⑮ §16 OUTPUT B (verify_decisions_followthrough.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_decisions_followthrough.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
outl = [l for l in output.split('\n') if l.strip()]
for l in outl:
    if l.startswith(chr(8505)) or l.startswith('     '):
        print('       ' + l.strip())
summary = outl[-1].strip() if outl else 'followthrough ran'
check(summary if passed else 'rozhodnuti slibilo opravu docu, ktera se nestala', passed,
      '' if passed else output)

# ⑯ — odkaz do prázdna pošle čtenáře hledat náhradu, a ta se najde v zastaralé kopii.
# 2026-07-18: RUNAR_DOC_SYNC.md (nikdy neexistoval), RUNAR_TREE_LAB.md vedený jako živý  # doc-links:ok 2026-10-10 záměrně: historie (kontrola ㉺)
# (byl v archivu), scripts/utils/ cesty (nástroje jsou v kořeni). Rozšíření ⑪ na celý repo.
print('\n⑯ DOC ODKAZY (verify_doc_links.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_doc_links.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
outl = [l for l in output.split('\n') if l.strip()]
for l in outl:
    if l.startswith(chr(8505)) or l.startswith('     '):
        print('       ' + l.strip())
summary = outl[-1].strip() if outl else 'verify_doc_links.js ran'
check(summary if passed else 'odkaz do prazdna — doc posila ctenare na neexistujici soubor', passed,
      '' if passed else output)

# ⑰ — na rozdíl od ⑭ nezná seznam mrtvých pojmů; čte AKTUÁLNÍ config a odvozuje, co
# je platné. Chytí i přejmenování, které ještě nikoho nenapadlo: „Rune Keeper" propadne
# ne proto, že je na seznamu, ale proto, že v TIERS není. Čísla hlásí jen žlutě.
print('\n⑰ DOC HODNOTY (verify_doc_values.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_doc_values.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
outl = [l for l in output.split('\n') if l.strip()]
for l in outl:
    if l.startswith(chr(8505)) or l.startswith('     '):
        print('       ' + l.strip())
summary = outl[-1].strip() if outl else 'verify_doc_values.js ran'
check(summary if passed else 'jmeno tieru, ktere v configu neni (§20 — hodnoty se neopisuji)', passed,
      '' if passed else output)

# ── DB zápisy: každý musí pozorovat svůj výsledek (§19) ──────────────
print('\n⑱ DB ZÁPISY (verify_db_write_checked.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_db_write_checked.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'db write check ran'
check(first if passed else 'DB zápis, který tiše selže (supabase-js nevyhazuje)', passed,
      '' if passed else output)

# ── Escape značky: každá musí nést důvod + datum (§19.2) ─────────────
print('\n' + chr(0x2472) + ' ESCAPE ZNAČKY (verify_escape_marks.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_escape_marks.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'escape mark check ran'
check(first if passed else 'escape značka umlčuje kontrolu bez zdůvodnění', passed,
      '' if passed else output)

# ── Ceny spreadů: jeden vlastník (SPREAD_COSTS) ──────────────────────
# ⑰ uměla jen jména tierů; cena byla na TŘECH místech (SPREAD_COSTS, jeho vlastní
# kopie v SPREAD_CONFIG, tabulka v RUNAR_PRICING) a nic je neporovnávalo. Tak vznikl
# „founding ritual free": doc sliboval jedno, kód dělal druhé.
print('\n' + chr(0x2473) + ' CENY SPREADŮ (verify_spread_prices.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_spread_prices.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'spread price check ran'
check(first if passed else 'cena spreadu se rozešla se SPREAD_COSTS (§20 — hodnoty se neopisují)', passed,
      '' if passed else output)

# ── Vlastnictví se testuje PŘED tierem ───────────────────────────────
# Owner 2026-07-19: životní runa se vygenerovala, zobrazila a při dalším překreslení
# tabu zmizela. Příčina bylo POŘADÍ — větev podle tieru se vracela dřív, než se kód
# zeptal, jestli hotové čtení existuje. Nic nespadlo, obsah prostě zmizel.
print(chr(0x3251) + ' VLASTNICTVÍ PŘED TIEREM (verify_owned_before_tier.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_owned_before_tier.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'owned-before-tier check ran'
check(first if passed else 'hotové čtení schované za kontrolou tieru', passed,
      '' if passed else output)

# ── Rozpoznání zakládání čte vlastnost, kterou volající posílá ───────
# 2026-07-19: `_isFounding` cetlo `o.mode`, ktere v predavanem objektu neexistuje
# (posila se `kind`). Vyraz byl vzdy false -> zalozeni stromu se nespustilo ani
# jednou, uzivatel misto nej dostal placene Norny. JS na to neupozorni: cteni
# neexistujici vlastnosti je undefined, ne chyba.
print(chr(0x3252) + ' PRIZNAK ZAKLADANI (verify_founding_flag.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_founding_flag.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'founding flag check ran'
check(first if passed else 'zalozeni cte vlastnost, kterou nikdo neposila', passed,
      '' if passed else output)

# ── Inbox: brána od 2026-12-05 (owner „jestli je to problém, tak se má řešit“) ────────────────────
# docs/inbox/ je mimo doc-kontroly (chaos OK). Do 2026-12-05 jen žluté ⚠ — handoffy ležely 46 dní bez následku. Teď soubor po lhůtě
# bez otevřené položky BACKLOGu, která ho drží, zastaví push (verify_inbox_freshness.js).
print('\n' + chr(0x3253) + ' INBOX FRESHNESS (verify_inbox_freshness.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_inbox_freshness.js')],
                   capture_output=True, text=True, encoding='utf-8')
output = (r.stdout + r.stderr).strip()
outl = [l for l in output.split('\n') if l.strip()]
check(outl[0].strip() if outl else 'inbox check ran', r.returncode == 0, '' if r.returncode == 0 else output)

# ㊝ Ukládání dokumentů (CODE-tune 2026-11-28, owner „já to hledat nebudu … vytvoř systém … vy si nic nepamatujete“): zdroj zvenku má
# hlavičku, nový lab README, soukromé složky jsou v .gitignore (repo je veřejné), do inboxu nic nového. K tomu samotest rejstříku
# ownerových slov (scripts/utils/rejstrik_ownera.js — z něj hledá uz_vime vrstvu „tvoje slova“).
print('\n' + chr(0x329D) + ' UKLÁDÁNÍ DOKUMENTŮ A REJSTŘÍK (verify_ulozeni.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ulozeni.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ulozeni.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
r3 = _beh(['node', os.path.join(ROOT, 'scripts', 'utils', 'rejstrik_ownera.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0 and r3.returncode == 0
radky = [l for l in (r3.stdout + r2.stdout + r.stdout + r.stderr + r2.stderr + r3.stderr).strip().split('\n') if l.strip()]
check(radky[-1].strip() if radky else 'kontrola ukládání proběhla', passed, '\n'.join(l for l in radky if 'FAIL' in l) if not passed else '')

# ── Interní tagy: provenience [kánon]/[Agndofa] nesmí prosáknout do user-facing ──
# 2026-07-30: Yggdrasil bytosti přišly do RUNAR_DESIGN.md s tagy [kánon]/[Agndofa] (katalog od 2026-10-24 v RUNAR_MYTOLOGIE.md).
# Ty jsou INTERNÍ — nesmí do UI/promptu/HTML, jinak je uživatel uvidí ve čtení.
# (KUKY: „aby se Agndofa nikde nezobrazovala. je to jen interní poznámka.")
print('\n' + chr(0x3254) + ' INTERNÍ TAGY (verify_internal_tags.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_internal_tags.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'internal-tags check ran'
check(first if passed else 'interní tag [kánon]/[Agndofa] v user-facing ploše', passed,
      '' if passed else output)

# ── 25. Otevřené věci před spuštěním ────────────────────────
# Nález, který se NEZAPSAL, žádná kontrola nechytí (verify_decisions_followthrough
# hlídá jen zapsaná rozhodnutí). Jakmile ale zapsaný je, může ho tohle držet na očích.
# Nehlásí chybu záměrně: ve vývoji jsou tyhle věci legitimně otevřené a padající
# smoke by se první den vypnul.
print('\n' + chr(0x3255) + ' PŘED SPUŠTĚNÍM (verify_prelaunch_open.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_prelaunch_open.js')],
                   capture_output=True, text=True, encoding='utf-8')
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'pre-launch check ran'
rest = '\n'.join(output.split('\n')[1:])
check(first, True, rest)

# ── 26. Nahlášená fráze pořád ve zdroji ─────────────────────
# KUKY 2026-08-16: „report se zpracuje, jen když na to upozorním. jde to udělat jinak?"
# Jde: `bug_reports.flagged_text` se porovná se zdrojem `v2/`. Shoda = nahlášená vada,
# která tam pořád je. Doloženo: „ríður vindinum" nahlášeno rodilým mluvčím 2026-08-02
# a v promptu zůstalo 14 dní, protože z reportu nevedla cesta zpátky do kódu.
# Nehlásí chybu — otevřený report je legitimní stav; padající smoke by se vypnul.
print('\n' + chr(0x3256) + ' NAHLÁŠENÉ FRÁZE (verify_open_reports.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_open_reports.js')],
                   capture_output=True, text=True, encoding='utf-8')
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'open-reports check ran'
check(first, True, '\n'.join(output.split('\n')[1:]))

# ── 27. Datovaný záznam z dneška musí nést dnešek ───────────
# KUKY 2026-08-17: „celý den jsem trávil tím, že jsem tě to zase učil."  Jedna z příčin je
# měřitelná: 19 záznamů zapsaných 17. 8. neslo datum 16. 8. — opsal jsem ho z kontextu
# vlitého po compactu místo abych ho zjistil. Rozhodčí pravidlo „vyhrává NOVĚJŠÍ datovaný
# záznam" tím tiše obrací. BLOKUJE (na rozdíl od ㉕/㉖): připomínka na tohle dnes selhala
# devatenáctkrát, blok je jediné, co v tomhle projektu prokazatelně mění chování.
print('\n' + chr(0x3257) + ' DATUM ZÁZNAMŮ (verify_fresh_dates.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_fresh_dates.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'fresh-dates check ran'
check(first, passed, '' if passed else '\n'.join(output.split('\n')[1:]))

# ── 28. Tvrzení, které v kánonu už stojí ────────────────────
# „Drift a duplikáty jsou nejhorší" (KUKY, opakovaně) — a §20 to zakazuje od 2026-07-18.
# Přesto jsem 2026-08-17 vložil tvrzení „Claude drží snapshots/ čerstvý" do working-style.md
# PODRUHÉ, přímo do pravidla o tom. Blokuje jen NOVÉ opakování; starší vypisuje jako ℹ,
# aby se nezametla (§19.2), ale smoke neshazuje — jinak by se kontrola první den vypnula.
print('\n' + chr(0x3258) + ' DRUHÁ KOPIE TVRZENÍ (verify_new_duplicates.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_new_duplicates.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
first = output.split('\n')[0] if output else 'duplicates check ran'
check(first, passed, '\n'.join(output.split('\n')[1:]))

# ── 29. Invarianty páteře přežijí vlastní postavu ───────────
# `test_spine.js` existoval od 2026-08-14 a testuje celý životní cyklus pole vlastní postavy
# (chybí / prázdné / vyplněné). Běžel ale JEN ručně — tedy podle toho, jestli si na něj někdo
# vzpomene. 2026-08-17 se ukázalo, oč jde: shrine si nastavoval `{...DEF_CHAR}` a islandský
# prompt tím přišel o gramatiku. Tenhle test to sám nechytil, protože nikdo nespustil.
print('\n' + chr(0x3259) + ' PÁTEŘ vs VLASTNÍ POSTAVA (test_spine.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'utils', 'test_spine.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
last = [l for l in output.split('\n') if l.strip()]
check(last[-1].strip() if last else 'spine test ran', passed, '' if passed else output)

# ── 30. Dojde každá per-čtení páka na každou cestu? ─────────
# Audit promptu 2026-08-17/18 našel čtyři vady a ANI JEDNA nebyla ve znění — všechny byly
# v zapojení: ÁVARP mělo 6 ze 7 islandských cest (u životní runy si model rod čtenáře volil
# sám), úhel má 1 ze 7, shrine přebil celý jazyk. Všechno našel člověk čtením.
# Kontrola drží MAPU (co kam dochází + proč ne, s datem) a hlásí ZMĚNU proti ní.
print('\n' + chr(0x325A) + ' PÁKY PROMPTU vs CESTY (verify_prompt_levers.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_levers.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
check(radky[-1].strip() if radky else 'lever check ran', passed, '' if passed else output)

# ── 31. Pozná git log, která session commit napsala? ────────
# 2026-08-18: CLAUDE.md tvrdilo „jediné, co rozliší autora, je commit prefix". Pak přibyla
# třetí CODE session, začala commitovat pod [tune] jako CODE-tune, a ta věta tiše přestala
# platit — nevšiml si toho nikdo, protože to nic nehlídalo. Owner: „jak tohle hlídat?"
# Kořen nebyl prefix, ale společný podpis; kontrola proto sleduje JMÉNO autora.
# SAMOAKTIVAČNÍ: dokud se všechny tři lane nepodepíšou, jen hlásí (blokovat je za pravidlo,
# o kterém nevědí, by bylo nefér); jakmile se podepíšou všechny, přepne se sama na blokující.
print('\n' + chr(0x325B) + ' IDENTITA SESSION V COMMITU (verify_commit_identity.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_commit_identity.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = next((l for l in radky if not l.startswith('  ')), radky[-1] if radky else 'identity check ran')
check(prvni.strip(), passed, '\n'.join(l for l in radky if l != prvni))

print('\n' + chr(0x325C) + ' REGISTR PRAVIDEL PROMPTU (verify_prompt_rules_registry.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_rules_registry.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[0] if radky else 'registr pravidel probehl'
check(prvni.strip(), passed, '\n'.join(radky[1:]))

print('\n' + chr(0x325D) + ' DÉLKA ŽIVÝCH DOCŮ (verify_doc_length.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_doc_length.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[0] if radky else 'kontrola delky probehla'
check(prvni.strip(), passed, '\n'.join(radky[1:]))

print('\n' + chr(0x325E) + ' STAV SDÍLENÉHO STROMU (verify_shared_tree.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_shared_tree.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[0] if radky else 'kontrola sdileneho stromu probehla'
check(prvni.strip(), passed, '\n'.join(radky[1:]))

print('\n' + chr(0x325F) + ' MOTIVY OBRAZU (verify_image_motifs.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_image_motifs.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[0] if radky else 'kontrola motivu probehla'
check(prvni.strip(), passed, '\n'.join(radky[1:]))

print('\n' + chr(0x3260) + ' REGISTER OBRAZU (verify_image_register.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_image_register.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[0] if radky else 'kontrola registru probehla'
check(prvni.strip(), passed, '\n'.join(radky[1:]))

# Nápověda v Ask se od 2026-09-10 STAVÍ z toho, co je ve čtení (jedna runa / spread /
# je-li životní runa / ptal se člověk na něco) — konstantní seznam nabízel i to, co pro
# dané čtení neplatí. Tvrzení „je kontextová" musí být dokázané, ne napsané (§24).
print('\n' + chr(0x3261) + ' NÁPOVĚDA V ASK (verify_ask_hints.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ask_hints.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola napovedy probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Pilulky (oblast/cesta/záměr) si ukládají lokalizovaný POPISEK, ne index — po přepnutí
# jazyka se volba tvářila jako zrušená, ale dál tekla do promptu ve staré řeči
# („Svið: Career & Creativity“). Ani jedna polovina toho nespadla — proto kontrola
# na VÝSLEDKU, ne na tvaru kódu (§19).
print('\n' + chr(0x3262) + ' PILULKY PŘEŽIJÍ PŘEPNUTÍ JAZYKA (verify_pill_lang.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_pill_lang.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola pilulek probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Záložka životní runy je od 2026-09-11 pro VŠECHNY, i nepřihlášené. Do té doby tam byla
# slepá ulička: návštěvník vyplnil datum, zmáčkl „REVEAL MY LIFE RUNE" a vrátila se mu
# tatáž brána. Kontrola drží i druhou křehkou věc — nabídka za kredity se návštěvníkovi
# skrývá stylem na prvku, takže se přihlášenému musí VRÁTIT.
print('\n' + chr(0x3263) + ' ŽIVOTNÍ RUNA PRO VŠECHNY (verify_liferune_states.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_liferune_states.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola zivotni runy probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Aspekt obrazu jde do TÉŽE řádky promptu jako klíč runy (`focus:` / `áhersla:`). Když se
# rozejdou, dostane model dvě verze téže stránky runy — tak vznikl Perthův „focus: hidden
# things" a z něj „the thing whose meaning waits sealed". Pravidlo dosud hlídala jen paměť.
print('\n' + chr(0x3264) + ' ASPEKT OBRAZU vs KLÍČ RUNY (verify_image_aspect_key.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_image_aspect_key.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola aspektu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]))

# Otázka od uživatele je text, ne instrukce. Do 2026-09-12 uvozovka v otázce ukončila úsek
# v instrukci single čtení a zbytek stál v promptu volně (ověřeno protlačením). Kontrola hlídá
# všech šest cest, kudy otázka teče, a že normální otázka projde beze změny.
print('\n' + chr(0x3265) + ' OTÁZKA NEPŘEPÍŠE INSTRUKCI (verify_question_injection.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_question_injection.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola otazky probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Měsíc narození v životní runě = starý islandský kalendář, ne gregoriánský měsíc. Do 2026-09-12
# dostal owner (4. 7.) „Heyannir"; správně Sólmánuður. Kontrola projde 1900–2100 proti oknům
# z pramenů (Almanak HÍ) a protlačí výsledek produkčním builderem až do promptu.
print('\n' + chr(0x3266) + ' MĚSÍC NAROZENÍ = ISLANDSKÝ KALENDÁŘ (verify_icelandic_calendar.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_icelandic_calendar.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola kalendare probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# SW precache musí nést všechno, co reader načítá, a instalovat s obchvatem HTTP cache.
# 2026-09-14: cache runar-v398 nesla starý popup (7 souborů mimo precache + addAll přes HTTP cache).
print('\n' + chr(0x3267) + ' SW PRECACHE ÚPLNÁ A ČERSTVÁ (verify_sw_shell.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_sw_shell.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola precache probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Úhel [6] (seeker v obraze) se nesmí vylosovat s koncem open[1] (kde seeker stojí v obraze)
# — týž tah dvakrát (handoff CODE-read 2026-09-18, bod C). Kontrola losem, ne tvarem kódu.
print('\n' + chr(0x3268) + ' ÚHEL × KONEC SE NEPOTKAJÍ (verify_ending_angle.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ending_angle.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola vylouceni probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Číslo za datem v RUNAR_DECISIONS.md je jednoznačný klíč. Pravidlo v hlavičce docu nestačilo:
# 2026-09-23 vznikly za den tři kolize ((6)/(7), (12), (15)) a odkazy ukazovaly na různé záznamy.
print('\n' + chr(0x3269) + ' ČÍSLA V DECISIONS JEDNOZNAČNÁ (verify_decisions_numbers.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_decisions_numbers.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola cisel probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')
# 2026-12-16 (CODE-tune): RUNAR_DECISIONS.md drží 7 dní, starší záznamy přesouvá scripts/utils/rozhodnuti.py do archivu.
# Samotest: přesun a zpětné spojení dají původní pořadí i obsah; druhé spuštění nic nemění.
r = _beh([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'utils', 'rozhodnuti.py'), '--test'],
         capture_output=True, text=True, encoding='utf-8')
check((r.stdout.strip().split('\n') or ['archivace rozhodnutí'])[-1].strip(), r.returncode == 0, r.stderr[-300:] if r.returncode else '')

# Seznam adminů je natvrdo v configu klienta i v každé admin edge funkci (ty config načíst nemůžou).
# 2026-09-23 přibyla sedmá kopie (gpt-review, zrušen 2026-10-09) — shodu dřív nehlídalo nic.
print('\n' + chr(0x326A) + ' SEZNAM ADMINŮ VŠUDE STEJNÝ (verify_admin_emails.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_admin_emails.js')],
                   capture_output=True, text=True, encoding='utf-8')
# 2026-10-22: + samotest databázové části (stavy před a po sql/2026-10-22_admin_jedno_misto.sql) — produkce se mezi nimi přepnout nedá
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_admin_emails.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola adminu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Výpis featur tierů (panel účtu + nápověda) se od 2026-09-26 SKLÁDÁ z nastavení (TIER_FEATURES v runar-config.js).
# KUKY: „abychom to pořád nemuseli dělat manuálně“ — ruční kopie zastaraly (Yggdrasil jako výhoda Premium, Ask chyběl).
print('\n' + chr(0x326B) + ' FEATURY TIERŮ Z NASTAVENÍ (verify_tier_features.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_tier_features.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola featur tieru probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Mapy pák (AREAS → _domainContext, SEEKS → _registerContext) jsou indexované POŘADÍM: přeskládaný seznam dá každému čtení
# cizí instrukci a nic nespadne. Test existoval od 2026-08-16, ale ve smoke nebyl a od 2026-09-08 tiše padal (kotva SEEKS
# = jméno rejstříku, které se tehdy záměrně odebralo). 2026-09-26 kotva = význam věty a test zapojen (BACKLOG, úklid).
print('\n' + chr(0x326C) + ' MAPY PÁK PODLE POŘADÍ (utils/test_lever_maps.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'utils', 'test_lever_maps.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola map pak probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# §5 v deníku: runy spreadu ze short_text se vykreslí jako kameny z runeSvg, ne jako znaky písma (a Blank nikdy „○“).
# Do 2026-09-27 to deník dělal textem a nic to nehlídalo (KUKY „jeď bod 4, deník spready glyfy“).
print('\n' + chr(0x326D) + ' DENÍK: RUNY SPREADU JAKO KAMENY (verify_journal_glyphs.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_journal_glyphs.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola deniku probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Cena čtení: jeden výpočet (MODEL_PRICES v config + readingCostUsd v utils) pro deník, report i stats.js; admin ji vidí u každého
# čtení i Asku, běžný uživatel ne (KUKY 2026-09-29 „ať přesně vidíme každé čtení“).
print('\n' + chr(0x326E) + ' CENA ČTENÍ (verify_reading_cost.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_reading_cost.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola ceny probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Texty Kolekce: popis tvaru vedle glyfu + 4 odstavce textu runy — protlačené produkční openCollDetail v obou jazycích
# (KUKY 2026-09-30 bod 5: „dáme popis do rune collection přesně vedle toho velkého glyfu“). Klíč v datech nestačí (§19.3).
print('\n' + chr(0x326F) + ' TEXTY KOLEKCE (verify_coll_shape.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_coll_shape.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola textu kolekce probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Zamčený Ask + pády jmen tarifů v IS větách (KUKY 2026-09-30: „Standard má druhou, kterou Premium odemyká“; IS „með Vegfarandi“
# = 1. pád po předložce, is-grammar-qa to nevidí). Stavy tarifů protlačené produkčními funkcemi.
print('\n' + chr(0x3270) + ' ZAMCENY ASK A PADY TARIFU (verify_ask_teaser.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ask_teaser.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola zamceneho Asku probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Myšlenka ✦ na konec čtení (KUKY 2026-09-30 „nasaď to“, „myšlenka je bez hlasu“): tarif, druh čtení, zdrojová runa, oddělení
# od textu čtení (a tím od hlasu) — produkční funkce z runar-reading.js a runar-character.js.
print('\n' + chr(0x3271) + ' MYSLENKA NA KONEC CTENI (verify_thought.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_thought.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola myslenky probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Obraz podle oblasti (KUKY 2026-10-03 „obraz vybírat podle oblasti, jeď“): zvolená oblast vyřadí obrazy, které patří jen do
# jiných oblastí (11. sloupec RUNE_IMAGES) — výsledek produkční cestou (single i Norny), EN i IS štítek, bez oblasti beze změny.
print('\n' + chr(0x3272) + ' OBRAZ PODLE OBLASTI (verify_image_area.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_image_area.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola obrazu podle oblasti probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Strom (lab, CODE-tree 2026-10-03): kazda vetev z jineho mista + nic neklikatelneho + nejvys 15 pramenu. KUKY: "nechci, aby
# vyrustaly dve nebo vice vetvi ze stejneho mista — tohle resim od samoho zacatku" · "na strome nema byt nic, co sam uzivatel
# nevytvoril". Pred opravou 19 dvojic ramen pod 10 px a 55 neklikatelnych tahu; hlidal to jen owner okem.
print('\n' + chr(0x3273) + ' STROM (lab): MISTA VETVI, KLIKATELNOST, INSPEKCE (verify_tree_mista.js)')
r = vysledek('verify_tree_mista.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mist vetvi probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊶ 2026-10-11 (CODE-tree, port stromu do aplikace): strom v aplikaci = kód labu (build_tree_production.py bere skript labu doslova).
# Změna labu bez nového výstupu by produkci tiše nechala na staré verzi — owner by na svých čteních viděl jiný strom než v labu.
print('\n' + chr(0x32B6) + ' STROM V APLIKACI = LAB (verify_tree_prod_sync.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_tree_prod_sync.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola stromu v aplikaci probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊷ 2026-10-11 (CODE-tree; owner: „neukážou se runy. je potřeba, abys to celé prošel, že to funguje“): rituál založení stromu klik po
# kliku skutečnou appkou — tah zakládacích Noren byl bez run a nic to nehlásilo. Proxy i DB podvržené jen v prohlížeči testu.
print('\n' + chr(0x32B7) + ' ZALOŽENÍ STROMU KLIK PO KLIKU (verify_zalozeni_stromu.js)')
r = vysledek('verify_zalozeni_stromu.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola zalozeni probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊸ 2026-10-11 (CODE-tune; owner: „jo varianta 7 … ok udělej“): hlas patří ke čtení — jednou ke každému čtení, hlídá ho server a uložený
# hlas se v deníku pouští znovu. Do té doby proxy přečetla jakýkoli text a „jedno čtení = jeden hlas“ hlídalo jen tlačítko (DECISIONS 2026-10-11 (61)).
print('\n' + chr(0x32B8) + ' HLAS PATŘÍ KE ČTENÍ (verify_hlas_ke_cteni.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_hlas_ke_cteni.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlasu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊹ 2026-10-11 (CODE-tune): hlas v appce klik po kliku — co appka pošle serveru hlasu (uložené čtení id, neuložené podpis, jazyk na
# obrazovce, deník, menu). Vazba hlasu na čtení se 2026-08-03 vracela do hodiny, protože ji nikdo neproklikal (DECISIONS 2026-08-03 „#2b VRÁCENO“).
print('\n' + chr(0x32B9) + ' HLAS V APPCE KLIK PO KLIKU (verify_hlas_appka.js)')
r = vysledek('verify_hlas_appka.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlasu v appce probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊺ 2026-10-11 (CODE-tune; owner: „pop up… poprvé… viditelně se tam musí nějakým hezkým efektem zasunout, zajet“): okno „Where to start“
# skutečnou appkou — jednou, EN i IS, let do „How a reading works“ na telefonu i počítači, tlačítko do Kolekce, bez animací. První verze
# let neměla (popisek uprostřed obrazovky = tam, kde stojí okno), proto se let MĚŘÍ. DECISIONS 2026-10-11 (65).
print('\n' + chr(0x32BA) + ' OKNO WHERE TO START (verify_wts.js)')
r = vysledek('verify_wts.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola okna where to start probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊻ 2026-10-11 (CODE-tune; nalezl CODE-tree, owner „jeď ty tři chyby“): datum v deníku a ve stromě islandsky i v prohlížeči bez
# islandských dat — Chrome na Windows je nemá a deník psal „May 21, 2026“. Jeden pomocník datumUI (runar-utils.js); kontrola tvrdí
# výsledek produkčním deníkem a stromem, zdroj (jinde 'is-IS' nesmí) a skutečný Chrome bez okna. DECISIONS 2026-10-11 (67).
print('\n' + chr(0x32BB) + ' DATUM V JAZYCE UŽIVATELE (verify_datum_ui.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_datum_ui.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_datum_ui.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola data probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊼ 2026-10-11 (CODE-tune; owner „jeď ty tři chyby“, BACKLOG 2026-10-09): hlášení nese verzi kódu, který v okně BĚŽÍ (v2/runar-verze.js,
# píše ho hooks/pre-commit.py), a nasazenou, když se liší — hlášení 24c6c548 neslo nasazenou v564, okno jelo na starém JS. Skutečný
# service worker ve čtyřech stavech. DECISIONS 2026-10-11 (68).
print('\n' + chr(0x32BC) + ' VERZE V HLÁŠENÍ (verify_verze_hlaseni.js)')
r = vysledek('verify_verze_hlaseni.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola verze v hlaseni probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊽ 2026-10-11 (CODE-tune; nález CODE-read, owner „ano, udělej ty tři chyby“): co člověk na obrazovce opravdu přečte — upozornění
# „not professional advice“ mělo 2,41 : 1 (--muted přes průhlednost ≈ --dim, které §5 na text zakazuje) a nic to nehlídalo. Skutečný
# prohlížeč: reader jako návštěvník, nápověda, zásady, EN i IS; každý viditelný text aspoň 3 : 1, slabší než 4,5 jen vypíše.
print('\n' + chr(0x32BD) + ' ČITELNOST (verify_citelnost.js)')
r = vysledek('verify_citelnost.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola citelnosti probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊾ 2026-10-11 (CODE-tune; návrh CODE-read, owner „ano, udělej ty tři chyby“): anglický text natvrdo v JS readeru, který jde do stránky —
# okno „SPEAK AGAIN IN …?“ a „Voice error: …“ psaly anglicky i v islandské appce a ㉹ ani ㉸ je neviděly. Ráčna, výjimky prázdné.
print('\n' + chr(0x32BE) + ' ANGLICKÝ TEXT NATVRDO V JS READERU (verify_en_natvrdo.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_en_natvrdo.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_en_natvrdo.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola anglickeho textu natvrdo probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊿ 2026-10-12 (CODE-tune): fronta neuložených čtení a Asků patří účtu, který ji vytvořil. Do té doby _flushPending poslal všechno
# pod právě přihlášeným účtem (resave ukládá podle JWT) — na sdíleném zařízení by se cizí čtení zapsalo do deníku. DECISIONS 2026-10-12 (4).
print('\n' + chr(0x32BF) + ' FRONTA NEULOŽENÝCH ČTENÍ PATŘÍ ÚČTU (verify_fronta_ucet.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_fronta_ucet.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola fronty neulozenych cteni probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊀ 2026-10-12 (CODE-tune): prompt závisí jen na jazyku z parametru buildru, ne na globálním lang (rk/rn/rnPrompt/rworld četly globál —
# spready s jiným globálem měly smíchané jazyky, 16 ze 40 otisků golden). ㊿ byl poslední kroužek v řadě ㊱–㊿; pokračuje se ㊀ (0x3280).
print('\n' + chr(0x3280) + ' PROMPT JEN Z JAZYKA BUILDRU (verify_jazyk_parametr.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_parametr.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola jazyka z parametru probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㉴ Štítek modelu v UI = model v edge funkci (CODE-tune 2026-10-05). KUKY (report 2026-10-05 07:40): „Pokud jsi změnil model
# na sol6.1, proč jsi to taky neupravil… Tady v readeru. Což znamená, že nevíš, kde co je.“ Proxy běžela na gpt-6.1-sol, přepínač
# admina hlásil „GPT-6 sol“ — dvě místa (edge funkce × překlady), která nikdo nehlídal.
print('\n' + chr(0x3274) + ' STITEK MODELU = MODEL V PROXY (verify_model_labels.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_model_labels.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola stitku modelu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉵ Databáze čtení v shrine (CODE-tune 2026-10-05, KUKY: „vyberu runu a obraz a uvidím všechna čtení toho obrazu“). Smyšlená
# čtení (repo je veřejné): obraz EN+IS = jeden řádek přehledu, výběr obrazu, poznámky a ✦ Keep, filtry. Mutace párování IS → FAIL.
print('\n' + chr(0x3275) + ' DATABAZE CTENI V SHRINE (verify_readings_db.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_readings_db.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola databaze cteni probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉶ Výběr obrazu pro admina (CODE-tune 2026-10-06, KUKY „přidej výběr obrazu pro admina“): admin vybere runě obraz (a význam)
# a ten drží i mimo sezónu a oblast, single i spread; sáček obrazů runy se nečerpá; ne-admin volbu nemá; prompt_draws nese pin.
print('\n' + chr(0x3276) + ' VYBER OBRAZU PRO ADMINA (verify_image_pin.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_image_pin.js')],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola vyberu obrazu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉷ Monitor ozvěn (CODE-tune 2026-10-06, KUKY „potřebuju, aby se to vyhodnocovalo… zapisovat do tabulky“): co z promptu se vrací
# doslova ve výstupu. Smoke pouští jen samotest na smyšlených čteních (bez databáze) — monitor musí známé ozvěny poznat.
print('\n' + chr(0x3277) + ' MONITOR OZVEN (monitor_ozveny.js --test)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'monitor_ozveny.js'), '--test'],
                   capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola monitoru ozven probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉸ Text natvrdo podle jazyka (CODE-read 2026-10-09, kontrola architektury — DECISIONS 2026-10-09 (15)): §10 zakazuje text
# v logice, ale `lang === 'is' ? '…' : '…'` kontrola ② nevidí a v2/ jich měl 44 (první počet 57 bral i výběr jazyka).
# Ráčna: počet na soubor nesmí stoupnout.
print('\n' + chr(0x3278) + ' TEXT NATVRDO PODLE JAZYKA (verify_lang_ternary.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_lang_ternary.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_lang_ternary.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola textu natvrdo probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉹ Jazyk komunikace (CODE-tune 2026-10-10, KUKY „komunikace všude veřejně a pro adminy bude IS a EN… tohle už nechci řešit“,
# CLAUDE.md §31): v textu pro uživatele, admina nebo model není čeština. Při zavedení našla české admin záložky shrine
# a českou glosu kořene Óðinn v promptu rozboru jména.
print('\n' + chr(0x3279) + ' JAZYK KOMUNIKACE (verify_jazyk_ui.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_ui.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_jazyk_ui.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola jazyka komunikace probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# 2026-12-16 (CODE-tune): pravidla pro každý text Rúnara jako data (kostra/pravidla-textu.json) — owner 2026-12-15 po textu Isy
# „Two sisters … nine years ago“: „tohle bylo už dávno řečeno, že nikdy!“. Data + zkušební sada odmítnutých vět + hesla run.
print('\n PRAVIDLA PRO TEXTY (verify_pravidla_textu.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_pravidla_textu.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_pravidla_textu.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'pravidla pro texty').strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# 2026-12-25 (CODE-v4, owner „Ano, postav“): kostra V4 — platný řádek karty jen s ownerovým „ano“ (scripts/utils/ano.py). Kontrola kostry do
# té doby ve smoke neběžela sama, jen přes útoky v protipříkladech, a ty pouští jen útoky na změněné soubory.
print('\n KOSTRA V4 (verify_kostra_v4.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_kostra_v4.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_kostra_v4.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kostra V4').strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# 2026-12-16 (CODE-tune, owner H172: „chci, aby bylo jen jedno místo, které ukazuje na to, co je pravda … nechci, aby čerpal z dokumentů,
# co pro to nejsou určené“): balíček zdrojů (scripts/utils/zdroje.js) z tabulky v kostra/KOSTRA.md — zdroje existují, ✅ v heslech nese ownera.
print('\n BALÍČEK ZDROJŮ (verify_zdroje.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_zdroje.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_zdroje.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'balíček zdrojů').strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# 2026-12-20 (CODE-v4, owner H201: „kenaz je rozdělaný, a ty nevíš, v jaké je fázi, pokud ti neřeknu“): stav run se skládá strojem ze
# záznamů pokusů, hesel a appky (scripts/utils/stav_runy.js → docs/kostra/stav-run.md); přesložený musí být po každém zápisu, jinak by tiše
# ukazoval starou fázi a staré otázky na ownera.
print('\n STAV RUN (verify_stav_run.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_stav_run.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_stav_run.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'stav run').strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# ㉺ Odkazy z kódu na dokumenty (CODE-read 2026-10-10, kontrola architektury — owner „jak jsi našel README… pozor na to“):
# ⑯ hlídá odkazy jen v dokumentech; hlavička runar-reporter.js odkazovala na spec, který nikdy neexistoval, a nic to nechytilo.
print('\n' + chr(0x327A) + ' ODKAZY Z KÓDU NA DOKUMENTY (verify_code_doc_refs.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_code_doc_refs.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_code_doc_refs.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola odkazu z kodu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉽ Mrtvé klíče UI_TEXT (CODE-read 2026-10-10, kontrola architektury): check-translations hlídá jen shodu EN×IS, ne to, jestli
# klíč někdo čte. Při zavedení 35 mrtvých v obou jazycích (editor charakteru, starý formulář, „3 readings“…) — ráčna podle jmen.
print('\n' + chr(0x327D) + ' MRTVÉ KLÍČE UI_TEXT (verify_ui_text_used.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ui_text_used.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ui_text_used.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mrtvych klicu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉾ Odhlášení z analýzy (CODE-read 2026-10-10, kontrola architektury část 31): zásady slibují, že čtení odhlášených se do
# analýzy nedostanou; 11 skriptů četlo readings napřímo a filtr nemělo. Čtení pro analýzu jdou přes scripts/utils/cteni_analyza.sql.
print('\n' + chr(0x327E) + ' ODHLÁŠENÍ Z ANALÝZY VE SKRIPTECH (verify_opt_out.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_opt_out.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_opt_out.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola odhlaseni z analyzy probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉿ Kořen repa z RUNAR_ROOT (CODE-read 2026-10-10, BACKLOG část 37): pre-push pouští smoke v čisté kopii pushovaného commitu;
# skript s pevnou cestou k repu by tam tiše kontroloval sdílený strom (s cizí rozdělanou prací) a oprava by byla jen na oko.
print('\n' + chr(0x327F) + ' KOŘEN REPA Z RUNAR_ROOT (verify_runar_root.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_runar_root.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_runar_root.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola korene repa probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉻ Runy písmem (CODE-tune 2026-10-10, KUKY bod 11 „nahradit našimi glyfy“; §5): klíče UI_TEXT s runou na začátku jen přes
# setRuneText a stránky readeru bez run písmem (kromě ᚱ). Při zavedení našla i ᛜ na stránce soukromí, kterou nikdo nehlásil.
print('\n' + chr(0x327B) + ' RUNY PÍSMEM (verify_rune_glyphs.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_rune_glyphs.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_rune_glyphs.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola run pismem probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㉼ Základ produkce (CODE-tune 2026-10-10, KUKY „nikdy do produkce nebudeš sahat tak, že z ní odstraníš to, co je její základ…
# tohle si budeš kontrolovat“; CLAUDE.md §32): skutečný prohlížeč bez okna, appka jako návštěvník i simulovaný přihlášený, všechny
# stavy. Na commitu 2a3f03b našla 10 vad (Norny skryté, Rúnarova fotka po návratu do Spá) — tam, kde je owner našel v produkci.
print('\n' + chr(0x327C) + ' ZÁKLAD PRODUKCE (verify_zaklad_produkce.js)')
r = vysledek('verify_zaklad_produkce.js')   # předspuštěno na začátku (viz „Předspuštění pomalých kontrol“)
passed = r.returncode == 0
output = (r.stdout + r.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola zakladu produkce probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊱ Kontrola IS na jednom místě (CODE-tune 2026-10-11, KUKY „proč je těch míst několik? má být jedno. pro všechno, to má být
# jednodušší na opravu po nějaké změně“): výčet nástrojů kontroly IS a jejich pořadí smí stát jen v CLAUDE.md §2, jinde odkaz.
# Při zavedení našla 7 kopií mimo §2 (paměti, katalog nástrojů, Prófsteinn, komentář v check-is) — po zániku Yfirlestur zastaraly.
print('\n' + chr(0x32B1) + ' KONTROLA IS NA JEDNOM MÍSTĚ (verify_is_kontrola_jedno_misto.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_is_kontrola_jedno_misto.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_is_kontrola_jedno_misto.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola IS na jednom miste probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊲ Kopie textů stránek (CODE-read 2026-10-11, kolo 2 / 8; zapojil CODE-tune na ownerovo „6. ano“): nápověda a zásady drží
# angličtinu dvakrát — statické HTML (záloha, než naběhne JS) a slovník v JS. Pravidlo „měnit obojí“ stálo jen v komentáři (§30);
# při zavedení našla nadpis „Online purchase“ rozešlý od 2026-05-20 (sjednocen v témže commitu).
print('\n' + chr(0x32B2) + ' KOPIE TEXTŮ STRÁNEK (verify_page_copies.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_page_copies.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_page_copies.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola kopii textu stranek probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊳ Importy edge funkcí s přesnou verzí (CODE-tune 2026-10-11, nález CODE-read kolo 2 / 9; owner „8. připrav a pak nasaď“): všech 10
# funkcí bralo plovoucí `esm.sh/@supabase/supabase-js@2` — každé nasazení jiná knihovna a cizí CDN v cestě. Připnuto na npm: x.y.z.
print('\n' + chr(0x32B3) + ' IMPORTY EDGE FUNKCÍ S PŘESNOU VERZÍ (verify_edge_imports.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_edge_imports.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_edge_imports.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola importu edge funkci probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊴ Pravidla při dotyku (CODE-read 2026-10-11; KUKY „žádná session nekontroluje, jestli to pravidlo existuje… ať je automaticky čtou,
# jakmile se jich dotknou“): mapa scripts/utils/pravidla_mapa.json nesmí ukazovat do prázdna (sloučené §, přejmenovaný nadpis, mrtvá
# paměť) a hook pravidla_pri_dotyku.py musí projít samotestem. DECISIONS 2026-10-11 (17).
print('\n' + chr(0x32B4) + ' PRAVIDLA PŘI DOTYKU — MAPA A HOOK (verify_pravidla_mapa.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_pravidla_mapa.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mapy pravidel probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊵ 2026-10-11 (CODE-read, kolo 3 kontroly): kontroly samy pod útokem — podstrčená chyba v čisté kopii musí kontrolu shodit.
# Běží jen útoky na kontroly změněné od posledního úspěchu (cache ve společném .git), jinak ~1 s. Proč → hlavička nástroje.
print('\n' + chr(0x32B5) + ' PROTIPŘÍKLADY — KONTROLY POD ÚTOKEM (scripts/protipriklady.py)')
# Cíle všech útoků (verify_cile_utoku.py, 2026-12-30): i těch, jejichž výsledek je v cache a nepouštějí se
r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_cile_utoku.py')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split(chr(10)) if l.strip()]
check((radky[-1] if radky else 'cile utoku probehly').strip(), r.returncode == 0, chr(10).join(radky[:-1]) if r.returncode != 0 else '')
# 2026-12-28 (CODE-tune): když už něco selhalo, push stejně neprojde a útok na vadném stromě nemá smysl → pustí je až opravený běh.
# Dřív takový push zkoušel útoky dál a držel frontu odesílání všem.
if fail_count:
    print('  ⏭  útoky nepuštěny: %d kontrol výš selhalo — oprav je, útoky pustí další běh' % fail_count)
else:
    r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'protipriklady.py')],
                       capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    prvni = radky[-1] if radky else 'protipriklady probehly'
    check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊁ Mapa nosičů (CODE-read 2026-10-13, BACKLOG „Mapa nosičů“ z 2026-08-21): ke každému pravidlu §N v CLAUDE.md stojí v MAPA skriptu,
# která kontrola, hook nebo nástroj ho drží, nebo „nevynutitelné + proč“. Padá na nové § bez řádku, řádek pro zrušené §, nosič, který
# neexistuje nebo ho smoke nepouští. Pravidla o bumpu a o délce doců byla jen próza a obě se porušila — pravidlo bez nosiče je přání.
print('\n' + chr(0x3281) + ' MAPA NOSIČŮ PRAVIDEL (verify_nosice.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_nosice.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_nosice.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mapy nosicu probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊂ Zákazy a cesty (CODE-read 2026-10-13, owner „co s tím? … pokračuj v kontrole“ nad mapou nosičů ㊁): části pravidel, které nedržela
# žádná kontrola — ᚱ bez ozdob a neskrytý reader-content (§5), jméno nikdy z e-mailu (§12), každý výklad ve všech pěti funkcích (§13).
print('\n' + chr(0x3282) + ' ZÁKAZY A CESTY §5 §12 §13 (verify_zakazy_cesty.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_zakazy_cesty.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_zakazy_cesty.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola zakazu a cest probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊃ Kalkulačka návratnosti (CODE-read 2026-10-13; owner „payback nemá být odkaz na claude… nevadí, pokud to bude webovka“): záložka
# PAYBACK ve shrine čte čísla z tabulek RUNAR_PRICING.md. Kontrola pustí týž parser na doc — tabulky jdou přečíst a položky dají „Celkem“.
print('\n' + chr(0x3283) + ' KALKULAČKA NÁVRATNOSTI ČTE RUNAR_PRICING (verify_payback_pricing.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_payback_pricing.js')],
                   capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_payback_pricing.js'), '--test'],
                    capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola kalkulacky navratnosti probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊄ Hooky Claude Code (CODE-read 2026-10-14; po přesunu do repa, DECISIONS 2026-10-14 (2)): hlídač API, kontrola zpráv ownerovi, kontext
# po startu, tree-guard a záloha přepisu dostanou známý vstup a musí dát očekávaný výsledek. Spadlý hook nic nezastaví — Claude Code chybu
# hooku jen zaloguje —, takže rozbití by se jinak projevilo až tím, že hlídání přestane hlídat.
print('\n' + chr(0x3284) + ' HOOKY CLAUDE CODE (verify_hooky_claude.py)')
_HOOKY_VLAKNO.join()   # běh i samotest jely na pozadí od začátku smoke (vlákno nahoře u predem)
r = _znovu(_HOOKY['beh'], [sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_hooky_claude.py')])
r2 = _znovu(_HOOKY['test'], [sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_hooky_claude.py'), '--test'])
passed = r.returncode == 0 and r2.returncode == 0
output = (r2.stdout + r.stdout + r.stderr + r2.stderr).strip()
radky = [l for l in output.split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hooku probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Commit vlastních kusů (commit_vlastni.py --test, CODE-read 2026-11-26): samotest v dočasném repu (cizí změny venku, překryv, dvě
# session v jedné lane …). Do 2026-11-26 ho nepouštělo nic — dvě session pod CODE-read sdílely záznam a commit jedné vzal práci druhé.
print('\n' + chr(0x329C) + ' COMMIT VLASTNÍCH KUSŮ (commit_vlastni.py --test)')
r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'utils', 'commit_vlastni.py'), '--test'],
                   capture_output=True, text=True, encoding='utf-8')
_cv = [l for l in (r.stdout + r.stderr).split('\n') if l.strip()]
_sh = [l.strip().lstrip('✅ ') for l in _cv if '--test:' in l]
check((_sh[0] if r.returncode == 0 and _sh else 'commit_vlastni samotest SELHAL'), r.returncode == 0, '\n'.join(_cv[-8:]) if r.returncode else '')

# ㊅ Mazání z historie ElevenLabs (CODE-tune 2026-10-14): zásady slibují smazání hlasu z historie ElevenLabs hned po vygenerování
# (DECISIONS 2026-10-13 (6)); první skutečný hlas po nasazení tam zůstal — hledalo se jen podle přesného textu a ~5 s. Kontrola protlačí
# skutečný kód úklidu (smazHistorii) podvrženými odpověďmi ElevenLabs a ověří, kterou položku smaže a co zaloguje.
print('\n' + chr(0x3285) + ' MAZÁNÍ Z HISTORIE ELEVENLABS (verify_el_historie.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_el_historie.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mazani historie ElevenLabs probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊆ Rychlé kontroly při commitu (CODE-tune 2026-10-14, domluveno s CODE-read): pre-commit pouští rychlé textové kontroly a zastaví jen
# vadu na staged souboru (strom je sdílený). Rozbité rozhodování by pouštělo vlastní chyby, nebo blokovalo všechny kvůli cizí práci.
print('\n' + chr(0x3286) + ' RYCHLÉ KONTROLY PŘI COMMITU (verify_rychle_kontroly.py)')
r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_rychle_kontroly.py')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola rychlych kontrol probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊇ Serverový ceník modelů (CODE-tune 2026-10-14, DECISIONS 2026-10-14 (13)): ranní souhrn provozu počítá cenu čtení na serveru —
# _shared/ceny_modelu.ts je generované z MODEL_PRICES a readingCostUsd ve v2/; změna jen ve v2/ by souhrn tiše počítala staré ceny.
print('\n' + chr(0x3287) + ' CENÍK MODELŮ NA SERVERU (verify_ceny_server.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ceny_server.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola ceniku probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊈ Hlídání provozu (CODE-tune 2026-10-14, DECISIONS 2026-10-14 (13)): prahy, e-mail jen při změně stavu a ranní souhrn protlačené
# známými daty — upozornění, které nepřijde, je horší než žádné; to, které chodí pořád, se přestane číst.
print('\n' + chr(0x3288) + ' HLÍDÁNÍ PROVOZU (verify_ops_souhrn.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ops_souhrn.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlidani provozu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# Opuštěné účty (CODE-tune 2026-11-01, DECISIONS 2026-11-01 (3)): lhůty upozornění a smazání, ochrany a e-mail na známých datech —
# účty staré 3 roky v provozu dlouho nebudou, chyba by se ukázala až smazáním něčího účtu.
print('\n' + 'OPUŠTĚNÉ ÚČTY (verify_necinne_ucty.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_necinne_ucty.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip() and 'ExperimentalWarning' not in l and 'trace-warnings' not in l]
posl = [l for l in radky if l.startswith(('OK', 'FAIL'))]
check((posl[-1] if posl else 'opuštěné účty: bez verdiktu').strip(), r.returncode == 0 and bool(posl) and posl[-1].startswith('OK'), '\n'.join(radky))

# Upozornění na runu dne (CODE-tune 2026-11-18, DECISIONS 2026-11-18 (1)): podpis VAPID ověřený veřejným klíčem a brána push služeb
# v kódu i v CHECK tabulky — funkce se tu spustit nedá a chybný podpis by se ukázal jen tím, že ráno nikomu nic nepřijde.
print('\n' + 'UPOZORNĚNÍ NA RUNU DNE (verify_web_push.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_web_push.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip() and 'ExperimentalWarning' not in l and 'trace-warnings' not in l]
posl = [l for l in radky if l.startswith(('OK', 'FAIL'))]
check((posl[-1] if posl else 'web push: bez verdiktu').strip(), r.returncode == 0 and bool(posl) and posl[-1].startswith('OK'), '\n'.join(radky))

# ㊉ Mapa souborů (CODE-read 2026-10-15, kolo 4): každý v2/runar-* v „Soubory a jejich zodpovědnost“, nic navíc — chyběly
# v ní dva moduly shrine od dvou session a nic to nehlídalo. Od 2026-11-26 bydlí v docs/projekt-mapa.md (CLAUDE.md jen odkaz).
print('\n' + chr(0x3289) + ' MAPA SOUBORŮ APPKY (verify_soubory_claude.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_soubory_claude.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_soubory_claude.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mapy souboru probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊊ Automatická mazání (CODE-tune 2026-10-16, owner: „chci vždy potvrzení že úloha po 6 měsících proběhla kde a co smazala. musíme mít
# kontroly! to platí pro všechna podobné příkazy.“): každé mazání v registru MAZANI, jeho kód zapisuje „purge“, ops-watch ho hlídá.
print('\n' + chr(0x328A) + ' AUTOMATICKÁ MAZÁNÍ (verify_mazani.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_mazani.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_mazani.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola automatickych mazani probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# Heslo záloh jen vstupem 7z, nikdy v příkazové řádce (CODE-web 2026-12-27, owner W-20: „ano, uprav zálohování a heslo nech stejné“).
r = _beh(['node', os.path.join(ROOT, 'scripts', 'utils', 'sedmz.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check('heslo záloh jde do 7z vstupem a archiv bez něj otevřít nejde (sedmz.js --test)', r.returncode == 0,
      '\n'.join(l for l in radky if not l.startswith('OK')) or 'samotest nic nevypsal')
# Fronta prohlížečů (2026-12-28): strop opravdu platí, zabitá kontrola místo pustí a čekání nezastaví push.
r = _beh(['node', os.path.join(ROOT, 'scripts', 'utils', 'prohlizec_fronta.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check('nejvýš 2 kontroly s prohlížečem naráz (prohlizec_fronta.js --test)', r.returncode == 0 and bool(radky),
      '\n'.join(l for l in radky if not l.startswith('OK')))
# Úklid dočasné složky smí vzít jen naše staré zbytky (2026-12-28): maže trvale, proto se zkouší i to, co zůstat musí.
r = _beh([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'utils', 'uklid_temp.py'), '--test'], capture_output=True, text=True, encoding='utf-8')
check('úklid dočasné složky bere jen naše staré zbytky (uklid_temp.py --test)', r.returncode == 0,
      '\n'.join(l for l in (r.stdout + r.stderr).split('\n') if l.strip() and not l.startswith('OK')))

# ㊋ Soupis komponent (CODE-tune 2026-10-20, owner: „musíš to mít někde speciálně napsané, abys to dodržoval? Tak to udělej.“):
# nová třída v runar-reader.css použije komponentu ze soupisu (hlavička verify_komponenty.js) nebo má důvod; zaoblení 0; barvy tokeny.
print('\n' + chr(0x328B) + ' SOUPIS KOMPONENT (verify_komponenty.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_komponenty.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_komponenty.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
passed = r.returncode == 0 and r2.returncode == 0
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola soupisu komponent probehla'
check(prvni.strip(), passed, '\n'.join(radky[:-1]) if not passed else '')

# ㊌ Skládání promptu pro server (CODE-tune 2026-10-21, krok 1 plánu infrastruktury „prompt na server“, owner „ok začni“): balíček
# supabase/functions/_shared/prompt_skladani.mjs je aktuální a dává bajtově stejný prompt jako prohlížeč (40 golden vzorků).
print('\n' + chr(0x328C) + ' SKLÁDÁNÍ PROMPTU NA SERVERU (verify_prompt_skladani.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_skladani.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola skladani promptu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊍ Stín skládání promptu (CODE-tune 2026-10-21, „prompt na server“ F2): co appka v prohlížeči zapíše (`stin`), z toho server složí
# tentýž systém i prompt (skutečná appka v Chrome bez okna, 22 vzorků EN+IS) — jinak by F3 tiše změnilo čtení.
print('\n' + chr(0x328D) + ' STÍN SKLÁDÁNÍ PROMPTU (verify_prompt_stin.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_prompt_stin.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola stinu promptu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊎ Mapa ochran edge funkcí (CODE-read 2026-10-21, zadání ownera přes CODE-tune: „místa, kde můžou být chyby a nebyly kontrolované“):
# mutace ukázala, že vypnutí ochrany (i `if (!userId) return 401`) nepozná žádná kontrola. Každá ochrana, funkce a mode claude-proxy
# musí stát v mapě s popisem; změněná nebo nezapsaná ochrana = FAIL.
print('\n' + chr(0x328E) + ' MAPA OCHRAN EDGE FUNKCÍ (verify_mapa_ochran.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_mapa_ochran.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola mapy ochran probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊏ Nic před přihlášením (CODE-read 2026-10-21): stín promptu se dostal před `if (!userId)` (4e966cc) a nic to nechytilo. Před bránou
# identity žádný zápis, model, fetch ani práce na pozadí.
print('\n' + chr(0x328F) + ' NIC PŘED PŘIHLÁŠENÍM (verify_nic_pred_prihlasenim.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_nic_pred_prihlasenim.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola pred prihlasenim probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊐ Google Play bez nákupu (CODE-read 2026-10-21, owner „2. ano, postav to“, návrh CODE-web): appka z Play (?src=play) nesmí mít odkaz
# ani tlačítko na stránku, odkud se dá zaplatit (consumption-only, DECISIONS 2026-10-19 (4)). Skutečný prohlížeč, JOURNEY_URL podvržené.
print('\n' + chr(0x3290) + ' GOOGLE PLAY BEZ NÁKUPU (verify_play_bez_nakupu.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_play_bez_nakupu.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola Google Play probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊑ Web × appka — jména (CODE-read 2026-10-21, owner „5. ano, postav to“, návrh CODE-web): web načítá živé soubory appky do téhož prostoru
# jmen; dvojí deklarace (const v appce × var ve webu) dnes shodila /heim/, /ferdin/, /kort/ na ~10 min. Hlídá i funkce, které web volá.
print('\n' + chr(0x3291) + ' WEB × APPKA — JMÉNA (verify_web_appka_jmena.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_web_appka_jmena.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_web_appka_jmena.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola jmen web × appka probehla'
check(prvni.strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# ㊒ Bez Supabase Storage (CODE-read 2026-10-22, DECISIONS 2026-10-22 (6)): portrét ze Storage přetáhl egress Supabase Free (11,4 / 5 GB).
# Statické soubory appky a webu patří do repa; adresa „/storage/v1/object/public/“ v kódu = FAIL.
print('\n' + chr(0x3292) + ' BEZ SUPABASE STORAGE (verify_bez_storage.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_bez_storage.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola storage probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊓ Anatomie promptu (CODE-tune 2026-10-22, owner: „vědět přesně, z čeho se skládá čtení“): každý řádek promptu patří označenému kusu
# (_kus) — jinak by anatomie, recept čtení i skladač ve shrine tiše vynechaly, co model dostal.
print('\n' + chr(0x3293) + ' ANATOMIE PROMPTU (verify_anatomie_promptu.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_anatomie_promptu.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola anatomie probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊔ Appka na telefonu (CODE-read 2026-10-22, owner „5. 1 a 2, udělej to“): 375 px s dotykem, návštěvník i přihlášený — nic nepřečuhuje
# přes okraj, stránka se neposouvá do strany. Kontroly dosud jely jen v okně počítače; owner appku používá hlavně na telefonu.
print('\n' + chr(0x3294) + ' APPKA NA TELEFONU (verify_telefon.js)')
r = vysledek('verify_telefon.js')   # spuštěno předem na pozadí (predem nahoře)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola telefonu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㋀ Pohyb do stran, nabídka u šipky, „Aa“ (CODE-tune 2026-12-26, DECISIONS 2026-12-26 (2)): jediná cesta po appce; skutečné dotyky na 360 px
# a klávesy na počítači. Hotové čtení musí přežít odchod a posun se nesmí spustit na posuvníku, v poli ani od okraje telefonu.
print('\n' + chr(0x32C0) + ' POHYB DO STRAN A NABÍDKA (verify_pohyb.js)')
r = vysledek('verify_pohyb.js')   # spuštěno předem na pozadí
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola pohybu do stran probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㋁ Deník (CODE-tune 2026-12-26, DECISIONS 2026-12-26 (4)): čtení a runa dne v jednom seznamu, na telefonu otevřený záznam místo seznamu. Potichu
# by se rozbila rozepsaná poznámka, návrat na totéž místo, limit Rune Seekera nebo cizí deník po změně účtu.
print('\n' + chr(0x32C1) + ' DENÍK (verify_denik.js)')
r = vysledek('verify_denik.js')   # spuštěno předem na pozadí
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola deníku probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㋂ ‹ BACK a krok zpět telefonu (CODE-tune 2026-12-27, DECISIONS 2026-12-26 (7), 2026-12-27 (1)): bez nich člověk uvízne v runě, zpět telefonu ho
# vyhodí z appky, nebo přijde o čtení, od kterého odešel, zatímco se psalo; hlídá i stejné kameny a text nápovědy.
print('\n' + chr(0x32C2) + ' ‹ BACK A KROK ZPĚT (verify_zpet.js)')
r = vysledek('verify_zpet.js')   # spuštěno předem na pozadí
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola kroku zpet probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊕ Funkce z inline handlerů (CODE-read 2026-10-22, ověření (11) bod 1): každé jméno volané z onclick/onchange… v readeru a v šablonách
# jeho skriptů v běžící appce existuje. Přejmenovaná funkce = mrtvé tlačítko; lapač chyb appky chybu z HTML handleru neodeslal.
print('\n' + chr(0x3295) + ' FUNKCE Z INLINE HANDLERŮ (verify_onclick_funkce.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_onclick_funkce.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola inline handleru probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊖ Hlavičky webu (CODE-web 2026-10-27, owner: „na co jsi ještě nepřišel, protože jsi to neskontroloval?“): každá stránka therunekeeper.com
# má ikony, veřejná i náhled při sdílení (og), popisy z UI_TEXT, místní odkazy vedou na soubory, 404.html a favicon.ico existují.
# Rozdílný popis od UI_TEXT je jen žluté ⚠ (text mění tune, srovná ho příští nasazení webu) — vypíše se i při úspěchu (§19.2).
print('\n' + chr(0x3296) + ' HLAVIČKY WEBU (verify_web_hlavicky.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_web_hlavicky.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_web_hlavicky.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
for _l in r.stdout.splitlines():
    if _l.startswith('⚠'):
        print('  ' + _l)
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlavicek webu probehla'
check(prvni.strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# ㊗ Hlas rituálu (CODE-tune 2026-10-28, owner: varianta F = hlas rituálu): nahrávka u appky (v2/audio/) je namluvená z dnešního
# ritual_text — otisk textu v RUNAR_RITUAL_HLAS. Změněný text bez nové nahrávky by zněl starým textem a nikdo by to nepoznal.
print('\n' + chr(0x3297) + ' HLAS RITUÁLU (verify_ritual_hlas.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ritual_hlas.js')], capture_output=True, text=True, encoding='utf-8')
r2 = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_ritual_hlas.js'), '--test'], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r2.stdout + r.stdout + r.stderr + r2.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlasu ritualu probehla'
check(prvni.strip(), r.returncode == 0 and r2.returncode == 0, '\n'.join(radky[:-1]) if (r.returncode or r2.returncode) else '')

# ㊘ Hlas výkladu (CODE-tune 2026-10-29, owner: „R3 zní dobře pro výklad“): do ElevenLabs jde text, do kterého model výkladu vložil
# intonační značky (_shared/voice_direction.ts). Pojistka: text bez značek = čtení slovo od slova, jinak hlas bez značek — Rúnar nesmí
# nahlas říct, co ve čtení nestojí. Modul se importuje a pouští na podstrčených odpovědích modelu (model se nevolá).
print('\n' + chr(0x3298) + ' HLAS VÝKLADU (verify_hlas_rezie.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_hlas_rezie.js')], capture_output=True, text=True, encoding='utf-8')
for _l in r.stdout.splitlines():
    if _l.startswith('⚠'):
        print('  ' + _l)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola hlasu vykladu probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊙ Stránky run na webu (CODE-web 2026-11-02, owner „design je dobrý. zkusíme to“, DECISIONS 2026-11-02 (7)): web/site/runir/ a
# web/site/en/runes/ generuje scripts/web_runy.py z dat appky. Ruční úprava stránky nebo změna generátoru bez přegenerování = FAIL;
# změněný text v appce = jen ⚠ (text mění tune, web nasazuje web — scripts/web_nasad.py stránky před nasazením přegeneruje sám).
print('\n' + chr(0x3299) + ' STRÁNKY RUN NA WEBU (verify_web_runy.py)')
r = _beh([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_web_runy.py')], capture_output=True, text=True, encoding='utf-8')
for _l in r.stdout.splitlines():
    if _l.startswith('⚠'):
        print('  ' + _l)
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[-1] if radky else 'kontrola stranek run probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-11-23 (CODE-tune, údržba): nedefinované jméno v appce — za měsíc třikrát „X is not defined“ až u uživatele
# (tlacitkoNavstevnika, _loadingMotto, loadEl). Parser acorn z Node, deklarace ze všech v2/*.js a HTML.
print('\n' + chr(0x329A) + ' NEDEFINOVANÁ JMÉNA V APPCE (verify_nedefinovane.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_nedefinovane.js')],
                   capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
prvni = radky[0] if radky else 'kontrola nedefinovanych jmen probehla'
check(prvni.strip(), r.returncode == 0, '\n'.join(radky[1:]) if r.returncode != 0 else '')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_nedefinovane.js'), '--test'],
                   capture_output=True, text=True, encoding='utf-8')
check(((r.stdout + r.stderr).strip().split('\n') or [''])[-1].strip() or 'samotest nedefinovanych jmen', r.returncode == 0)

# 2026-11-23 (CODE-tune, údržba): runa dne a odběr upozornění se ukládaly týden bez řádku v zásadách soukromí; nová tabulka
# v sql/ musí mít řádek v RUNAR_PRIVACY.md, nebo důvod, proč osobní údaj nenese.
print('\n' + chr(0x329B) + ' TABULKY V ZÁSADÁCH SOUKROMÍ (verify_privacy_tabulky.js)')
for _arg in ([], ['--test']):
    r = _run(['node', os.path.join(ROOT, 'scripts', 'verify_privacy_tabulky.js')] + _arg,
                       capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    check((radky[0] if radky else 'kontrola tabulek v zasadach probehla').strip(), r.returncode == 0, '\n'.join(radky[1:]) if r.returncode != 0 else '')

# 2026-12-13 (CODE-read, owner bod 8: „v jiném je to zapsané zase jinak a pokaždé použiješ jinou definici … udělej na to kontrolu“):
# pojem má JEDNU definici (blok u vlastníka, scripts/utils/pojmy.json → definice) a jiná definice v kánonu, paměti, kódu ani na webu nestojí.
print('\n' + chr(0x329E) + ' JEDNA DEFINICE NA POJEM (verify_definice.js)')
for _arg in ([], ['--test']):
    r = _run(['node', os.path.join(ROOT, 'scripts', 'verify_definice.js')] + _arg,
                       capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    check((radky[-1] if radky else 'kontrola definic probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-17 (CODE-tune, hlášení 8a780beb, owner „1. ano, oprav to a nasaď“): čekající kód přežije nové načtení — všechny stavy
# (odeslání, načtení, špatný a prošlý kód, čekání, zpět, přihlášení, prošlý po startu) produkčními funkcemi z runar-auth.js.
print('\n' + chr(0x329F) + ' PŘIHLÁŠENÍ KÓDEM (verify_prihlaseni_kodem.js)')
for _arg in ([], ['--test']):
    r = _run(['node', os.path.join(ROOT, 'scripts', 'verify_prihlaseni_kodem.js')] + _arg,
                       capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    check((radky[-1] if radky else 'kontrola prihlaseni kodem probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-19 (CODE-tune, owner „ano, zapni ukládání časů“, hlášení 7a9be37d): výklad zlatí čtenou část podle časů slov hlasu
# (elevenlabs-proxy /with-timestamps → _shared/voice_casy.ts → _vtZacatky) — skutečná odpověď ElevenLabs EN+IS, nesoulad → odhad.
print('\n' + chr(0x32A0) + ' ČASY HLASU (verify_casy_hlasu.js)')
for _arg in ([], ['--test']):
    r = _run(['node', os.path.join(ROOT, 'scripts', 'verify_casy_hlasu.js')] + _arg,
                       capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    check((radky[-1] if radky else 'kontrola casu hlasu probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ㊡ Vlastník souboru a stav lane (CODE-read 2026-12-20, DECISIONS 2026-12-20 (5)): mapa scripts/utils/lane_mapa.json (cesty existují,
# žádná dvakrát) a soubory docs/stav/<lane>.md (oddíly, strop, trvalá čísla otázek). Chybějící nebo starý stav je jen žlutý.
print('\n' + chr(0x32A1) + ' VLASTNÍK SOUBORU A STAV LANE (verify_lane.py)')
r = _run([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_lane.py')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola lane probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-20 (CODE-tune, owner „pust se do toho“ k T-3; DECISIONS 2026-12-20 (10)): přehled otevřených položek BACKLOGu skládaný strojem
# (scripts/utils/backlog_prehled.js → docs/stav/backlog-prehled.md) musí sedět s BACKLOGem — přeskládá ho pre-commit; samotest rozboru položek.
print('\n' + chr(0x32A2) + ' PŘEHLED BACKLOGU (verify_backlog_prehled.js)')
r = _run(['node', os.path.join(ROOT, 'scripts', 'verify_backlog_prehled.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'prehled backlogu probehl').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-25 (CODE-tune, owner „kdy se znova otevru runara v apce tak si me nepamatuje“ a úvodní obrazovka T-17): přihlášení v telefonu drží
# při pomalém i odmítajícím serveru, úvodní obrazovka 1–3 s bez posunu, chyby appky z kořene adresy se hlásí.
print('\n' + chr(0x32A3) + ' PŘIHLÁŠENÍ DRŽÍ, ÚVODNÍ OBRAZOVKA (verify_prihlaseni_drzi.js)')
r = vysledek('verify_prihlaseni_drzi.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola prihlaseni drzi probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-27 (CODE-tune, owner T-19 „ano“): podvržené požadavky přihlášeného člověka na skutečném kódu claude-proxy a redeem-code. Mapa ochran
# hlídá, že ochrany stojí; tohle, že nejdou obejít (čtyři cesty kolem nich se 2026-12-27 našly).
print('\n' + chr(0x32A4) + ' PODVRŽENÉ POŽADAVKY NA SERVER (verify_server_podvrh.js)')
r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_server_podvrh.js')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'podvrzene pozadavky probehly').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-28 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“): 24 samotestů nikdo nepouštěl (záloha konverzací, mazání osobních
# údajů, heslo databáze). Kontrola si je najde sama, ručně se sem nic nepřidává.
print('\n' + chr(0x32A5) + ' SAMOTESTY, KTERÉ JINAK NIKDO NEPOUŠTÍ (verify_samotesty.py)')
r = _beh([sys.executable, '-X', 'utf8', os.path.join(ROOT, 'scripts', 'verify_samotesty.py')], capture_output=True, text=True, encoding='utf-8')
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'samotesty probehly').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-28 (CODE-tune): repo je veřejné; klíč nebo heslo v něm = FAIL. Commit ho zastaví hned (hooks/pre-commit.py), tohle je druhá brána.
print('\n' + chr(0x32A6) + ' ŽÁDNÝ TAJNÝ KLÍČ V REPU (verify_tajemstvi.js)')
for _arg in ([], ['--test']):
    r = _beh(['node', os.path.join(ROOT, 'scripts', 'verify_tajemstvi.js')] + _arg, capture_output=True, text=True, encoding='utf-8')
    radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
    check((radky[-1] if radky else 'kontrola tajnych klicu probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-29 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“): odhlášení platí i bez odpovědi serveru, upozornění na runu dne se
# od účtu odpojí, runa dne a karta s QR se dostanou, kam patří.
print('\n' + chr(0x32A7) + ' ODCHOD ÚČTU A KARTA S QR (verify_odchod_uctu.js)')
r = vysledek('verify_odchod_uctu.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola odchodu uctu probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-30 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“): zpět, jiný jazyk, odchod a dvojí klepnutí uprostřed čtení.
print('\n' + chr(0x32A8) + ' CESTY KOLEM ČTENÍ (verify_cesty_cteni.js)')
r = vysledek('verify_cesty_cteni.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola cest kolem cteni probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-30 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“): hlas a text pod jménem jiné runy, oprava uložená jen v prohlížeči,
# půlka dávky dárkových kódů, PAYBACK bez ceníku.
print('\n' + chr(0x32A9) + ' ADMINISTRACE (verify_administrace.js)')
r = vysledek('verify_administrace.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola administrace probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-30 (CODE-tune, owner „at to mame vsude stejne“, „nemelo by to pretekat“; DECISIONS 2026-12-30 (6)): jedna podoba významu runy na všech
# místech a slova, která se vedle kamene vejdou u každé runy, v obou jazycích a při každé velikosti písma.
print('\n' + chr(0x32AA) + ' VÝZNAM RUNY (verify_vyznam_runy.js)')
r = vysledek('verify_vyznam_runy.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola vyznamu runy probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-30 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“; DECISIONS 2026-12-30 (10)): co člověk zadal, napsal nebo zapnul, mu
# zůstane (životní runa, poznámka, upozornění, oslovení), a když něco nejde, dozví se to.
print('\n' + chr(0x32AB) + ' CO ČLOVĚK ZADAL, MU ZŮSTANE (verify_neztratit.js)')
r = vysledek('verify_neztratit.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola neztratit probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-31 (CODE-tune, owner „světlo i do dnešní appky“; DECISIONS 2026-12-31 (1)): svíčka vedle textu nesahá pod něj.
print('\n' + chr(0x32AC) + ' PŘEHRÁVAČ NAD TEXTEM A NA JEHO OSE (verify_svicka.js)')
r = vysledek('verify_svicka.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola svicky probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2027-01-01 (CODE-tune, owner „ano, udělej čekání všude jako v náhledu“; DECISIONS 2027-01-01 (7)): při čekání stojí tažený kámen se světlem.
print('\n' + chr(0x32B3) + ' ČEKÁNÍ NA TEXT A LOS RUNY DNE (verify_cekani.js)')
r = vysledek('verify_cekani.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola cekani probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2027-01-01 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“; DECISIONS 2027-01-01 (11)): větší písmo telefonu, vysoký kontrast, tisk, překladač.
print('\n' + chr(0x32C3) + ' VĚTŠÍ PÍSMO, KONTRAST, TISK A PŘEKLADAČ (verify_jine_zobrazeni.js)')
r = vysledek('verify_jine_zobrazeni.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola jineho zobrazeni probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-30 (CODE-tune, owner „nez si uzivatel necha runu dne vylozit a pak ma zmizet do druheho dne“; DECISIONS 2026-12-30 (12)).
print('\n' + chr(0x32AD) + ' TLAČÍTKO RUNY DNE JEN DO VYTAŽENÍ (verify_tlacitko_runy.js)')
r = vysledek('verify_tlacitko_runy.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola tlacitka runy dne probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-31 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“; DECISIONS 2026-12-31 (4)): telefon na šířku a vypršelé přihlášení
# mimo čtení. Obojí do té doby žádná kontrola neviděla.
print('\n' + chr(0x32AE) + ' TELEFON NA ŠÍŘKU, VYPRŠELÉ PŘIHLÁŠENÍ (verify_na_sirku.js)')
r = vysledek('verify_na_sirku.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola telefonu na sirku probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-31 (CODE-tune, owner „pokračuj v hledání dalších děr a oprav je“; DECISIONS 2026-12-31 (5)): co přijde do appky zvenku — poškozené údaje
# v telefonu, neúplné řádky z databáze a kód opsaný z karty. Neznámý jazyk do té doby appku vůbec nespustil a nic to nevidělo.
print('\n' + chr(0x32AF) + ' POŠKOZENÉ ÚDAJE A OPSANÝ KÓD (verify_vstupy.js)')
r = vysledek('verify_vstupy.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola vstupu probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2026-12-31 (CODE-tune; DECISIONS 2026-12-31 (6)): jeden účet na dvou zařízeních — poznámka z telefonu se uložením na počítači přepsala, appka po
# návratu neznala kredity přidané jinde.
print('\n' + chr(0x32B0) + ' JEDEN ÚČET NA DVOU ZAŘÍZENÍCH (verify_dve_zarizeni.js)')
r = vysledek('verify_dve_zarizeni.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola dvou zarizeni probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2027-01-01 (CODE-tune; DECISIONS 2027-01-01 (2)): klávesnice a čtečka obrazovky — Tab procházel zavřenou nabídkou i stránkou pod oknem,
# křížky a popisky formuláře neměly jméno.
print('\n' + chr(0x32B1) + ' KLÁVESNICE A ČTEČKA OBRAZOVKY (verify_klavesnice.js)')
r = vysledek('verify_klavesnice.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola klavesnice probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# 2027-01-01 (CODE-tune; DECISIONS 2027-01-01 (3)): telefon se špatnými hodinami obnovoval přihlášení pořád dokola a hledal runu jiného dne.
print('\n' + chr(0x32B2) + ' ŠPATNÉ HODINY V TELEFONU (verify_hodiny.js)')
r = vysledek('verify_hodiny.js')   # předspuštěno na začátku
radky = [l for l in (r.stdout + r.stderr).strip().split('\n') if l.strip()]
check((radky[-1] if radky else 'kontrola hodin probehla').strip(), r.returncode == 0, '\n'.join(radky[:-1]) if r.returncode != 0 else '')

# ── Výsledek ─────────────────────────────────────────────────
print()
print('══════════════════════════════════════════')
if fail_count == 0:
    print(f'  ✅  SMOKE TEST PROŠEL  —  {ok_count}/{ok_count + fail_count} kontrol OK')
else:
    print(f'  ❌  SMOKE TEST SELHAL  —  {fail_count} problém(ů), {ok_count} OK')
print('══════════════════════════════════════════')
print()

# ── §16 DOC SYNC reminder (NEblokující — jen připomínka, neovlivňuje exit) ──
try:
    _staged = subprocess.run(['git', 'diff', '--cached', '--name-only'],
                             cwd=ROOT, capture_output=True, text=True)
    _files = [l.strip() for l in _staged.stdout.splitlines() if l.strip()]
    _js_changed  = any(f.endswith('.js') for f in _files)
    _dec_staged  = any('RUNAR_DECISIONS.md' in f for f in _files)
    if _js_changed and not _dec_staged:
        print('  ℹ  §16: staged JS beze změny RUNAR_DECISIONS.md')
        print('       Pokud se změnilo CHOVÁNÍ/rozhodnutí → přidej záznam. Refactor/CSS ignoruj.')
        print()
except Exception:
    pass  # git nedostupný / žádné staged soubory → připomínku tiše přeskoč

sys.exit(0 if fail_count == 0 else 1)
