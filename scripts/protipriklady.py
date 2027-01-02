# -*- coding: utf-8 -*-
# protipriklady.py — útok na kontroly: do čisté kopie repa (git worktree) podstrčí skutečnou chybu a ověří, že kontrola SPADNE.
#
# Proč (2026-10-11, CODE-read, kolo 3 kontroly architektury): ve smoke je 61 kontrol a samotest (--test) má jen 11. Kontrola, která
# prošla jen tím, kvůli čemu vznikla, není ověřená (CLAUDE.md §25 B). Naostro: 18 podstrčených chyb → 16 chyceno, ale dvě kontroly
# zápisů do DB propustily tutéž vadu v jiném tvaru (alias `_db = sb`, from("user_profiles"), update(p)) — opraveno týž den.
# A protože kontrolu může kdokoli později upravit (rozšířit regex, přepsat), útoky se pouštějí znovu SAMY: po nahrání GitHub (utoky_github.py) spustí ty případy,
# u kterých se od posledního úspěchu změnila kontrola, cílový soubor, případ nebo tenhle nástroj (cache .git/runar-protipriklady.json).
#
# Typy případů:  chyti    = kontrola MUSÍ spadnout (exit ≠ 0)
#                obchazka = tatáž vada v jiném tvaru; musí spadnout taky (případ vznikl ze slepoty, která byla opravena)
#                nesmi    = správný kód; kontrola NESMÍ spadnout (hlídá falešně červenou po rozšíření kontroly)
# Podstrčení:    append (text na konec) · replace (přesný text, právě 1×) · regex (právě 1 shoda) · create (nový soubor)
#                commit_append (text na konec a commit toho souboru v kopii — pro kontroly, které vidí jen commitnuté řádky, ⑮)
# Sdílený strom se nemění; do worktree se nakopírují kontroly z pracovního stromu (ať jde ověřit i necommitnutou opravu kontroly).
#
#   python -X utf8 scripts/protipriklady.py            jen změněné případy (tady; po každém nahrání je pouští GitHub, scripts/utils/utoky_github.py)
#   python -X utf8 scripts/protipriklady.py --pokryti  nic nepouští: má každá kontrola ze smoke aspoň jeden útok? (smoke ㊵)
#   python -X utf8 scripts/protipriklady.py --vse      všechny
#   python -X utf8 scripts/protipriklady.py verify_x.js   jen případy té kontroly
# Podstrčení se neprojevilo (cílový text se změnil) → FAIL s pokynem: uprav případ tady, ne kontrolu.
# Soubor je SDÍLENÝ (píšou do něj všechny session): zapisuj přes commit_vlastni (cv.zapis / `commit_vlastni.py uprav`), commit
# `commit_vlastni.py commit`; pathspec commit a nástroj Edit zastaví hooky (DECISIONS 2026-10-11 (58)).
# Text útoku skládej z kousků (`'…xyz' + '.md'`), když nese vzor, který některá kontrola hledá i v scripts/ — jinak smoke chytí tenhle
# soubor (2026-10-11: odkaz na neexistující doc, pevná cesta k repu a výčet nástrojů IS v případech kola 3 / 4g zastavily push).
import hashlib, io, json, os, re, shutil, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\', '/')
# git bez proměnných, které nastaví hook (GIT_INDEX_FILE, GIT_DIR…): jinak by příkazy v kopii sahaly na index hlavního stromu.
# Fronta prohlížečů i mimo smoke (2026-12-28, owner 2026-12-27 „omez ty prohlizece hned“): útoky puštěné ručně ji obcházely, prohlížečů běželo
# víc než dva a po dopoledním běhu zbylo v %TEMP% přes 40 profilů, které už nejdou smazat. Ze smoke sem proměnná přijde hotová.
if 'prohlizec_fronta.js' not in os.environ.get('NODE_OPTIONS', ''):
    os.environ['NODE_OPTIONS'] = (os.environ.get('NODE_OPTIONS', '') + ' --require "' + ROOT.replace(chr(92), '/') + '/scripts/utils/prohlizec_fronta.js"').strip()
    os.environ.setdefault('RUNAR_PROTI_LIMIT_S', '840')   # čekání ve frontě není zaseknutá kontrola
ENV = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}
# Cache ve SPOLEČNÉM .git: pre-push pouští smoke v dočasném worktree, kde je .git soubor — cache v něm by nepřežila ani jeden push.
_spol = subprocess.run(['git', '-C', ROOT, 'rev-parse', '--path-format=absolute', '--git-common-dir'],
                       capture_output=True, text=True, env=ENV).stdout.strip()
CACHE = os.environ.get('RUNAR_PROTI_CACHE') or (_spol or ROOT + '/.git').replace('\\', '/') + '/runar-protipriklady.json'
# Víc než DAVKA útoků se rozdělí do dávek a NARAZ dávek běží souběžně, každá ve své kopii (2026-12-28, CODE-tune, owner „optimalizace celeho
# systemu“): 20 útoků na jednu pomalou kontrolu běželo za sebou čtvrt hodiny a drželo frontu odesílání všem session.
DAVKA, NARAZ = 5, 4
# Výstup kontroly, která propustila útok typu chyti (2026-10-12): bez něj „exit 0“ neřekne, co kontrola viděla (souběh, jiná stránka…).
PROPUSTENE = (_spol or ROOT + '/.git').replace('\\', '/') + '/runar-protipriklady-propustene'
POSLEDNI_VYSTUP = ''
APP = 'v2/runar-app.js'

PRIPADY = [
 # ㊉ mapa souborů (CODE-read 2026-10-15): nový modul appky bez řádku v mapě → musí spadnout; od 2026-11-26 mapa v docs/projekt-mapa.md —
 # řádek z ní zmizí (soubor v v2/ zůstal) → musí spadnout
 ('chyti', 'verify_soubory_claude.js', 'v2/runar-protipriklad-modul.js', 'create', '', '// modul bez řádku v mapě\n'),
 ('chyti', 'verify_soubory_claude.js', 'docs/projekt-mapa.md', 'replace', 'runar-payback-admin.js — shrine', 'payback-x.js — shrine'),
 # ㉽ landing (CODE-read 2026-10-14, kolo 4): web/site čte klíč, který v UI_TEXT není (přejmenování v appce) → prázdné místo na webu
 ('chyti', 'verify_ui_text_used.js', 'web/site/index.html', 'replace', 'data-k="hero_eyebrow"', 'data-k="hero_eyebrow_v2"'),
 # ㉽ od 2026-10-21 (CODE-web) čte i podstránky webu (/ferdin/, /heim/, /kort/) a jejich U.klíč / tp('klíč'): podstránka čte klíč, který v appce není
 ('chyti', 'verify_ui_text_used.js', 'web/site/ferdin/index.html', 'replace', 'U.journey_gift', 'U.journey_giftZ'),
 # ㊇ ceník na serveru (CODE-tune 2026-10-14): cena změněná jen ve v2/ — zrcadlo nepřegenerované
 ('chyti', 'verify_ceny_server.js', 'v2/runar-config.js', 'replace', "    'gpt-6-sol':  [2, 0.2, 10],", "    'gpt-6-sol':  [3, 0.2, 10],"),
 # ㊊ automatická mazání (CODE-tune 2026-10-16, owner „musíme mít kontroly! to platí pro všechna podobné příkazy“): edge funkce mimo registr
 # MAZANI začne mazat přes API (send-line; „create“ novou složku funkce neumí) · nový pg_cron maže přímo bez funkce, která zapíše
 # potvrzení → obojí musí spadnout. Vzory po kouskách.
 ('chyti', 'verify_mazani.js', 'supabase/functions/send-line/index.ts', 'replace', '"Access-Control-Allow-Methods": "POST, OPTIONS",',
  '"Access-Control-Allow-Methods": "POST, OPTIONS", _x: fetch(u, { method: "DEL' + 'ETE" }),'),
 ('chyti', 'verify_mazani.js', 'sql/2099-12-31_protipriklad.sql', 'create', '',
  "select cron.schedule('protipriklad', '0 1 * * *', $$del" + "ete from public.bug_reports where false$$);\n"),
 # upozornění na runu dne (CODE-tune 2026-11-18): brána push služeb v kódu pustí port · CHECK v SQL bez lomítka za hostem pustí
 # podvrženou doménu (fcm.googleapis.com.evil…) · podpis s jiným hashem neověří veřejný klíč → všechno musí spadnout
 ('chyti', 'verify_web_push.js', 'supabase/functions/_shared/web_push.ts', 'replace', ' && !u.port && ', ' && '),
 ('chyti', 'verify_web_push.js', 'supabase/functions/_shared/web_push.ts', 'replace', 'Math.min(naraz, polozky.length)', '1'),   # telefony po jednom, konec fronty nedostane nic
 ('chyti', 'verify_web_push.js', 'sql/2026-11-18_push_odbery.sql', 'replace', 'web\\.push\\.apple\\.com)/', 'web\\.push\\.apple\\.com)'),
 ('chyti', 'verify_web_push.js', 'supabase/functions/_shared/web_push.ts', 'replace', '{ name: "ECDSA", hash: "SHA-256" }, klic', '{ name: "ECDSA", hash: "SHA-384" }, klic'),
 # ㊈ hlídání provozu (CODE-tune 2026-10-14): práh selhání modelu desetkrát vyšší — upozornění by nepřišlo
 ('chyti', 'verify_ops_souhrn.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', '  chybModeluZaHodinu: 3,', '  chybModeluZaHodinu: 30,'),
 # ㊈ krátké e-maily (CODE-tune 2026-10-14, owner „maily nesmí zabírat moc místa“): nad tělem znovu řádek se stavem — e-mail o řádek delší
 ('chyti', 'verify_ops_souhrn.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', '  const text = nahore.join(', '  const text = stav + "\\n" + nahore.join('),
 # ㊈ záloha jedním řádkem (CODE-tune 2026-10-15): druhý řádek „No database backup has reported yet“ i u otevřeného problému
 ('chyti', 'verify_ops_souhrn.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', ' && d.otevrene.backup !== "problem")', ')'),
 # ㊆ útok na skutečných výstupech (CODE-read 2026-10-14): kontrola vypisuje cestu bez „supabase/functions/“ (díra z prvního útoku) → ㊆ musí padnout
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/verify_edge_imports.js', 'replace', "const rel = 'supabase/functions/' + d.name + '/' + f;", "const rel = d.name + '/' + f;"),
 # ㊆ rychlé kontroly při commitu (CODE-tune 2026-10-14): vada na staged souboru commit nezastaví · cizí vada commit zastaví
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/utils/rychle_kontroly.py', 'replace', '            (blok if je_staged(c, st) else cizi).append((k, l.strip()))', '            cizi.append((k, l.strip()))'),
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/utils/rychle_kontroly.py', 'replace', '            (blok if je_staged(c, st) else cizi).append((k, l.strip()))', '            blok.append((k, l.strip()))'),
 # ㊆ nahrávání na server (CODE-tune 2027-01-01): výsledek podle návratového kódu místo podle serveru · po první chybě jede dál
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/utils/nahraj.py', 'replace', '    je = na_serveru(koren, cil)\n    if je: return True', '    je = r.returncode == 0\n    if je: return True'),
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/utils/utoky_github.py', 'replace', " or jiny('scripts/' + p[1]) or jiny(p[2])", ''),   # změněná kontrola by se nezkoušela
 ('chyti', 'verify_rychle_kontroly.py', 'scripts/utils/utoky_github.py', 'replace', 'if len(ok) + len(zle) != len(cisla) or', 'if'),   # dávka bez výsledku by prošla
 # ㊄ pravidlo 6 kontroly zpráv (CODE-tune 2026-10-14): schovaná otázka projde, když je podmínka vypnutá
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-zprava-check.py', 'replace', '        ceka = CEKA.search(bod)', '        ceka = None'),
 # ㊄ pravidlo 7 kontroly zpráv (CODE-read 2026-11-28): ověřitelné „neověřeno“ projde, když kontrola přestane poznat data
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-zprava-check.py', 'replace', "r'uklád|uložen|záznam|", "r'xukládx|"),
 # past §11 v pravidla_pri_dotyku (CODE-read 2026-10-14): vzor islandského escape přestane sedět → samotest hooku (㊴) musí padnout
 ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_pri_dotyku.py', 'replace', '(?:u00|x)(e1|e9|', '(?:u00q|xq)(e1|e9|'),
 # ㊅ mazání z historie ElevenLabs (CODE-tune 2026-10-14): úklid bez hledání podle request_id — 14. 10. tak hlas v historii zůstal
 ('chyti', 'verify_el_historie.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace',
  'const podleId = reqId ? pol.find((h) => h?.request_id === reqId) : undefined;', 'const podleId = undefined;'),
 # ㊄ hooky Claude Code (CODE-read 2026-10-14): kontrola zpráv přestane poznat příkaz; hlídač API přestane poznat OpenAI
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-zprava-check.py', 'replace', '(node|git|python3?|', '(nodex|gitx|python3x?|'),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-api-guard.py', 'replace', r"API = re.compile(r'api\.openai\.com|", r"API = re.compile(r'"),
 # ⑮ §16 output B (CODE-read 2026-10-13): commitnuté rozhodnutí slíbí opravu docu, který se po něm nepohnul (neexistuje)
 ('chyti', 'verify_decisions_followthrough.js', 'RUNAR_DECISIONS.md', 'commit_append', '',
  '\n## 2026-10-13 (99) — protipříklad\n\n- Affected doc(s): `docs/protipriklad-' + 'xyz.' + 'md` — v témže commitu.\n'),
 # ⑮ nosič a typ ownerovy věty (CODE-tune 2026-12-03, DECISIONS 2026-12-03 (7)): záznam od 2026-12-04 bez řádku Nosič · otázka jako rozhodnutí
 ('chyti', 'verify_decisions_followthrough.js', 'RUNAR_DECISIONS.md', 'append', '',
  '\n## 2099-01-01 (1) — protipříklad bez nosiče\n\n- **Rozhodl:** owner (pokyn) *„udělej to“*\n- Affected doc(s): žádný.\n'),
 ('chyti', 'verify_decisions_followthrough.js', 'RUNAR_DECISIONS.md', 'append', '',
  '\n## 2099-01-01 (2) — protipříklad otázka jako rozhodnutí\n\n- **Rozhodl:** owner (rozhodnutí) *„není to jinak?“*\n- **Nosič:** žádný — test\n'),
 # ㊃ kalkulačka návratnosti (CODE-read 2026-10-13): položka nákladů změněná bez součtu
 ('chyti', 'verify_payback_pricing.js', 'RUNAR_PRICING.md', 'replace', '| Supabase | 0 ✔ | 25 |', '| Supabase | 0 ✔ | 45 |'),
 # ㊂ zákazy a cesty (CODE-read 2026-10-13): po jednom útoku na každou část
 ('chyti', 'verify_zakazy_cesty.js', 'v2/runar-reader.html', 'replace', '<div class="name-card-rune" data-znacka></div>', '<div class="name-card-rune">◌ <span data-znacka></span> ◌</div>'),   # 2026-11-02: značka je kresba (data-znacka); do té doby ᚱ písmem v okně instalace
 ('chyti', 'verify_zakazy_cesty.js', 'v2/runar-auth.js', 'regex', r"(banner\.style\.display      = 'block';\r?\n    content\.style\.display     = )'block'", r"\g<1>'none'"),
 ('chyti', 'verify_zakazy_cesty.js', 'v2/runar-app.js', 'append', '', "\nfunction _jmenoX(u) { return u.email.split('" + "@')[0]; }\n"),
 ('chyti', 'verify_zakazy_cesty.js', 'v2/runar-reading.js', 'replace', "} else if (_spreadMode === 'horseshoe') {", "} else if (_spreadMode === 'horseshoe_x') {"),
 # ㊁ mapa nosičů (CODE-read 2026-10-13): nové pravidlo bez nosiče; nosič, který smoke přestal pouštět (nadpis i volání; ㉹ — ne
 # předspuštěná kontrola, ta má jméno i v seznamu predem)
 ('chyti', 'verify_nosice.js', 'CLAUDE.md', 'append', '', '\n### §' + '99 — pravidlo bez nosiče\nText.\n'),
 # 2026-11-26: sloučená § žijí jen v řádku „Sloučené:“ indexu — přesměrování v něm (mapa říká jinak) → musí spadnout
 ('chyti', 'verify_nosice.js', 'CLAUDE.md', 'replace', '§27→§25', '§27→§21'),
 ('chyti', 'verify_nosice.js', 'smoke.py', 'regex',
  r"(JAZYK KOMUNIKACE \(verify_)jazyk_ui(\.js\)'\)\r?\nr = _beh\(\['node', os\.path\.join\(ROOT, 'scripts', 'verify_)jazyk_ui(\.js'\)\],\r?\n[^\n]*\r?\nr2 = _beh\(\['node', os\.path\.join\(ROOT, 'scripts', 'verify_)jazyk_ui", r'\g<1>x\g<2>x\g<3>x'),   # 2026-11-28: sekce volá _beh (souběžný smoke); seznam _pred(…) jméno nese dál — nosiče ho ignorují
 # kolo 3 / 4a (2026-10-11)
 ('chyti', 'verify_doc_links.js', 'RUNAR_DESIGN.md', 'append', '', '\n\nOdkaz do prázdna: `docs/neexistuje-xyz.md`\n'),
 ('chyti', 'verify_escape_marks.js', 'RUNAR_DESIGN.md', 'append', '', '\n\nřádek s holou značkou <!-- doc-links:ok -->\n'),
 ('chyti', 'verify_admin_emails.js', 'supabase/functions/_shared/admini.ts', 'regex', r'"[\w.+-]+@agndofa\.is"', '"jiny@agndofa.is"'),   # 2026-10-22: seznam jen v _shared
 ('obchazka', 'verify_admin_emails.js', 'supabase/functions/list-reports/index.ts', 'replace', 'import { ADMIN_EMAILS } from "../_shared/admini.ts";', 'const ADMIN_EMAILS = ["kukula@agndofa.is", "info@agndofa.is"];'),   # vlastní kopie místo importu
 ('chyti', 'verify_memory_index.js', 'memory/MEMORY.md', 'append', '', '\n- [neexistuje-xyz.md](neexistuje-xyz.md) — podstrčený odkaz\n'),
 ('chyti', 'verify_decisions_numbers.js', 'RUNAR_DECISIONS.md', 'append', '', '\n## 2026-10-11 (1) — podstrčené zdvojené číslo\n\n- test\n'),
 ('chyti', 'verify_spread_prices.js', 'v2/runar-config.js', 'regex', r'(yggdrasil:\s*\{\s*free:\s*null,\s*credits:\s*)\d+', r'\g<1>97'),
 ('chyti', 'verify_sw_shell.js', 'v2/sw.js', 'regex', r"  '\./runar-helper\.js',\r?\n", ''),
 # pevná cesta = na app.therunekeeper.com by se worker nenainstaloval (2026-12-22, CODE-tune)
 ('chyti', 'verify_sw_shell.js', 'v2/sw.js', 'replace', "  './runar-helper.js',", "  '/Runar-admin/" + "v2/runar-helper.js',"),
 ('chyti', 'verify_sw_shell.js', 'v2/manifest.json', 'replace', '"scope": "./"', '"scope": "/Runar-admin/' + 'v2/"'),
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/claude-proxy/index.ts', 'regex', r'(standard\s*:\s*)\d+', r'\g<1>9999'),
 # brzda kreditů ElevenLabs ve smoke ⑨ (2026-10-11, CODE-tune, DECISIONS 2026-10-11 (48))
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '    if (!brzda.pustit) {', '    if (false) {'),
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/_shared/voice_usage.ts', 'replace', '  const hladina = lim - EL_DOBITI_KREDITY;', '  const hladina = lim;'),
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/elevenlabs-static/index.ts', 'replace', '    const brzda = brzdaHlasu(kvota, kredityHlasu(resolvedModel, text.length))', '    const brzda = { pustit: true, spotreba: null, hladina: null, novych: 0 }'),
 ('chyti', 'verify_monthly_limits.js', 'scripts/utils/stats.js', 'regex', r"('eleven_v4_turbo': )0\.04", r"\g<1>0.08"),   # 2026-10-29: sazba modelu, kterým hlas mluví (do té doby v3)
 # kolo 3 / 4b (2026-10-11)
 ('chyti', 'verify_internal_tags.js', 'v2/runar-translations.js', 'append', '', '\n// [kánon] podstrčený interní tag\n'),
 ('chyti', 'verify_doc_values.js', 'RUNAR_PRIVACY.md', 'append', '', '\nTier Rune Master dostane víc čtení.\n'),
 ('chyti', 'verify_db_write_checked.js', APP, 'append', '', "\nfunction _protiA(){ sb.from('readings').update({ x: 1 }).eq('id', 1); }\n"),
 ('obchazka', 'verify_db_write_checked.js', APP, 'append', '', "\nvar _db = sb;\nfunction _protiB(){ _db.from('readings').update({ x: 1 }).eq('id', 1); }\n"),
 ('nesmi', 'verify_db_write_checked.js', APP, 'append', '', "\nasync function _protiF(){ const { error } = await sb.from('readings').update({ x: 1 }).eq('id', 1); if (error) console.warn(error); }\n"),
 ('chyti', 'verify_write_surface.js', APP, 'append', '', "\nfunction _protiC(uid){ return sb.from('user_profiles').update({ credits_balance: 999 }).eq('id', uid); }\n"),
 ('obchazka', 'verify_write_surface.js', APP, 'append', '', "\nfunction _protiD(uid){ var p = { credits_balance: 999 }; return sb.from('user_profiles').update(p).eq('id', uid); }\n"),
 ('obchazka', 'verify_write_surface.js', APP, 'append', '', "\nfunction _protiE(uid){ return sb.from(\"user_profiles\").update({ credits_balance: 999 }).eq('id', uid); }\n"),
 # 2026-12-05: položka BACKLOGu odškrtnutá bez data opravy a kontroly musí commit zastavit; s oběma daty projde.
 ('chyti', 'verify_backlog_data.js', 'RUNAR_BACKLOG.md', 'regex', r'(?m)^- \[ \] (\*\*Video o appce)', r'- [x] ✅ \1'),
 ('nesmi', 'verify_backlog_data.js', 'RUNAR_BACKLOG.md', 'regex', r'(?m)^- \[ \] (\*\*Video o appce)',
  r'- [x] ✅ *(opraveno 2099-01-01 proti · ověřeno 2099-01-01 proti)* \1'),
 # 2026-12-05: SECURITY DEFINER funkce, která čte current_user (autor v knize kreditů byl vždy postgres) — nová migrace musí spadnout;
 # táž funkce přepnutá pozdější migrací na INVOKER (jako brána životní runy 2026-11-02) projít musí.
 ('chyti', 'verify_write_surface.js', 'sql/2099-12-30_proti_definer.sql', 'create', '',
  'create or replace function public.ledger_user_profiles() returns trigger\nlanguage plpgsql security definer set search_path = pg_catalog, public as $$\n'
  'begin insert into public.credit_ledger(user_id, asset, delta, actor) values (new.id, \'free\', 1, ' + 'current' + '_user); return new; end $$;\n'),
 ('nesmi', 'verify_write_surface.js', 'sql/2099-12-30_proti_invoker.sql', 'create', '',
  'create or replace function public.proti_strazce() returns trigger\nlanguage plpgsql security definer as $$ begin if ' + 'current' + '_user = \'authenticated\' then return null; end if; return new; end $$;\n'
  'alter function public.proti_strazce() security invoker;\n'),
 ('chyti', 'verify_model_labels.js', 'supabase/functions/claude-proxy/index.ts', 'regex', r'(const MODELS = \["claude-[a-z]+-)\d+', r'\g<1>77'),
 ('chyti', 'verify_canonical_files.js', 'RUNAR_PROTI.md', 'create', '', '# podstrčený neverzovaný kanonický doc\n'),
 # spoušť paměti zpátky v mapě (CODE-tune 2026-12-03, převod mapy do hlaviček): mapa s klíčem pamet musí registr nosičů shodit
 ('chyti', 'verify_nosice.js', 'scripts/utils/pravidla_mapa.json', 'replace', '"oblast": "config",', '"oblast": "config", "pamet": ["bash-no-cd-prefix"],'),
 # paměť bez nosiče (CODE-tune 2026-12-03, plán „jeden domov“): feedback paměť bez spouště, mapy i `nosic:` musí registr nosičů shodit
 ('chyti', 'verify_nosice.js', 'memory/protipriklad-bez-nosice.md', 'create', '',
  '---\nname: protipriklad-bez-nosice\ndescription: x\nmetadata:\n  type: feedback\n---\n\nPravidlo bez nosiče.\n'),
 ('nesmi', 'verify_canonical_files.js', 'RUNAR_PROTI_CERSTVY.md', 'create_cerstvy', '', '# právě rozepsaný doc (rozdělaná práce)\n'),
 ('chyti', 'verify_doc_length.js', 'RUNAR_PRIVACY.md', 'append', '', ''.join('\nřádek %d navíc' % i for i in range(300))),
 # 2026-10-21 (DECISIONS 2026-10-21 (4)): CLAUDE.md — historie a strop v bajtech; odkaz na záznam s datem historie není
 ('chyti', 'verify_doc_length.js', 'CLAUDE.md', 'replace', '# Přečíst na začátku KAŽDÉ session.', '# do 2026-01-01 tu st' + 'álo jinak.'),   # záměna, ne přidání: jinak ho chytí strop a pravidlo nikdo nezkouší
 ('chyti', 'verify_doc_length.js', 'CLAUDE.md', 'append', '', '\nPravidlo: ' + 'x' * 10000 + '\n'),
 # 2026-12-20 (CODE-tune, DECISIONS 2026-12-20 (8)): rozpočet vždy načteného textu — nabobtnalý index paměti musí padnout, i když CLAUDE.md drží
 ('chyti', 'verify_doc_length.js', 'memory/MEMORY.md', 'append', '', '\n- [x](x.md) — ' + 'y' * 3000 + '\n'),   # 2026-11-26: CLAUDE.md ~23 KB, 6000 už strop nepřelezlo
 ('chyti', 'verify_doc_length.js', 'CLAUDE.md', 'append', '', ''.join('\nřádek pravidla %d' % i for i in range(100))),   # 2026-11-26: strop 200 řádků; 2026-12-20 25 → 100 (CLAUDE.md má po zkrácení ~104 řádků)
 ('chyti', 'verify_doc_length.js', 'CLAUDE.md', 'replace', '# Přečíst na začátku KAŽDÉ session.', '# Jak řekl KUKY 2026' + '-01-01.'),
 ('nesmi', 'verify_doc_length.js', 'CLAUDE.md', 'replace', '# Přečíst na začátku KAŽDÉ session.', '# Důvod → DECISIONS 2026-10-21 (4).'),   # záměna, ne přidání: u stropu by spadl strop
 # kolo 3 / 4c (2026-10-11): jednorázové mutace z hlaviček kontrol převedené na opakované útoky (oprava (45))
 ('chyti', 'verify_image_pin.js', 'v2/runar-reading.js', 'replace', 'IMG_PIN = admin ? _imgPinMapa() : null;', 'IMG_PIN = _imgPinMapa();'),
 # zvolený obraz začne čerpat sáček (pin se uplatňuje dvakrát — `cand = [pin.row]` i `hit = pin.row`; mutace jen `cand` chování nemění)
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'var hit = pin ? pin.row : null;', 'var hit = null;'),
 # 2026-12-23 (stálá čtení Kenazu, v5.60, H238): jen EN a jen bez otázky tazatele — stálé čtení i islandsky, i s otázkou musí spadnout
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', "  if (lang !== 'en' || hasQ || !drawn || !_imgPlan) return null;", "  if (hasQ || !drawn || !_imgPlan) return null;"),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', "  if (lang !== 'en' || hasQ || !drawn || !_imgPlan) return null;", "  if (lang !== 'en' || !drawn || !_imgPlan) return null;"),
 # jméno runy zpátky ve větě 2 (H351) · druhá verze věty 2 nikdy nepadne · věc z obrazu v ✦ (klec slovníku) · ✦ stálého čtení nedojde
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', "v2: ['Much effort can go into", "v2: ['Kenaz shows how much effort can go into"),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'x.v2[i % x.v2.length]', 'x.v2[0]'),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'What everyone enjoys is easily left to someone else.', 'A fire everyone enjoys is easily left to someone else.'),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', '_vetyMysl(r, lng) || _sfera(r)', '_sfera(r)'),
 # 2026-12-07: sváteční obraz bez ročního stropu · bez okna
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', '  if (!_svatekOkno(jm)) return false;', '  if (_svatekOkno(jm)) return true; else return false;'),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'return !!s && n >= s.od && n <= s.do;', 'return !!s;'),
 # 2026-12-08: obraz po slunovratu už před ním · štítek bez pořadí obrazu
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'solstice: { od: 1222,', 'solstice: { od: 1214,'),
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', "(i === -1 ? '' : '.' + (i + 1))", "''"),
 # 2026-12-04 (V4 skládačka): obraz se štítkem mimo SFERY_RUN jede bez řízení — náhrada za S1 musí spadnout
 ('chyti', 'verify_image_pin.js', 'v2/runar-character.js', 'replace', 'SFERY_RUN[p[0]] && SFERY_RUN[p[0]][p[1]]) || null;', 'SFERY_RUN[p[0]] && (SFERY_RUN[p[0]][p[1]] || SFERY_RUN[p[0]].S1)) || null;'),
 ('chyti', 'verify_image_aspect_key.js', 'v2/runar-runes.js', 'replace',
  "k:    'water, flow, intuition, the unconscious, emotion, memory, dreams',",
  "k:    'water, flow, intuition, the unconscious, emotion, memory, dreams, tides',"),
 # poslední varianta esenčního rámce Opusu přestane padat (rozpočet délky má jen 1 variantu — tam by mutace nic nezměnila)
 ('chyti', 'verify_ending_angle.js', 'v2/runar-utils.js', 'regex',
  r"(var pool = lang === 'is' \? ESSENCE_FRAMES_IS : ESSENCE_FRAMES;\r?\n\s*return pool\[Math\.floor\(Math\.random\(\) \* )pool\.length", r'\g<1>(pool.length - 1)'),
 ('chyti', 'verify_ask_teaser.js', 'v2/runar-utils.js', 'replace', "return (pad && T['label_is_' + pad]) || T.label_is;", 'return T.label_is;'),
 # ㉰ závoj zamčeného Asku (CODE-tune 2026-11-01, náhled teaserů body 1–2): ASK zase mlčí (závoj se neukáže) · věta závoje v 1. pádě
 ('chyti', 'verify_ask_teaser.js', 'v2/runar-reading.js', 'replace', '  if (_askCount >= _askLimit()) { if (q) _askZavoj(q); return; }', '  if (_askCount >= _askLimit()) return;'),
 ('chyti', 'verify_ask_teaser.js', 'v2/runar-reading.js', 'replace', "  else text = tp('ask_zavoj', { tier: tierLabel(vt, lang, 'dat') });", "  else text = tp('ask_zavoj', { tier: tierLabel(vt, lang) });"),
 # kolo 3 / 4d (2026-10-11): kontroly, které hlídají, že něco CHYBÍ (propustí-li, nikdo si nevšimne)
 ('chyti', 'verify_question_injection.js', 'v2/runar-character.js', 'replace', """.replace(/"/g, "'")""", ''),
 ('chyti', 'verify_question_injection.js', 'v2/runar-character.js', 'replace', r".replace(/[\r\n\t\u2028\u2029]+/g, ' ')", ''),
 ('obchazka', 'verify_question_injection.js', 'v2/runar-character.js', 'replace', r"/[\r\n\t\u2028\u2029]+/g", r"/[\r\n\t]+/g"),
 ('chyti', 'verify_journal_glyphs.js', 'v2/runar-journal.js', 'replace',
  "runaKamenHtml(r, { seg: i,", "(function (x) { return x.g; })(r, { seg: i,"),
 ('chyti', 'verify_tier_features.js', 'v2/runar-config.js', 'replace', 'if (v !== null && v !== undefined) out.push(', 'out.push('),
 ('chyti', 'verify_new_duplicates.js', 'RUNAR_PRIVACY.md', 'append', '', '\n**Bydlí v jiném docu → odkaz, ne převyprávění.**\n'),
 # 2026-12-05: ℹ → brána. Opis kapacity tieru v docu musí shodit ⑰; inbox: handoffy z 2026-10-18 bez položky BACKLOGu, která je drží;
 # aspekt↔klíč: neověřený pár víc významů (dřív „zkontroluj okem“).
 ('chyti', 'verify_doc_values.js', 'RUNAR_PRIVACY.md', 'append', '', '\nStandard má 50 čtení měsíčně.\n'),
 ('chyti', 'verify_inbox_freshness.js', 'RUNAR_BACKLOG.md', 'regex', r'docs/inbox/rune-cards/generator', 'docs/jinde/generator'),
 ('chyti', 'verify_image_aspect_key.js', 'scripts/verify_image_aspect_key.js', 'replace', "'Fehu|wealth|auður', ", ''),
 ('chyti', 'verify_fresh_dates.js', 'RUNAR_DECISIONS.md', 'append', '', '\n## 2026-10-01 (99) — podstrčený záznam se starým datem\n\n- test\n'),
 # 2026-10-15 (CODE-read): pevná revize a4cc4b6 místo HEAD~40 — když posledních 40 commitů sw.js neměnilo (samé docs/skripty), byla
 # podstrčená verze stejná jako HEAD a útok padal na „podstrčení se neprojevilo“. Verze jsou monotónní, a4cc4b6 se od HEAD liší napořád.
 ('chyti', 'verify_shared_tree.js', 'v2/sw.js', 'stage', 'a4cc4b6', ''),
 ('chyti', 'verify_shared_tree.js', 'v2/runar-verze.js', 'stage', 'a4cc4b6', ''),
# 2026-12-02: balík promptu — starší obsah v indexu, strom = HEAD (mina po pathspec commitu, 3× 2026-12-01/02)
('chyti', 'verify_shared_tree.js', 'supabase/functions/_shared/prompt_skladani.mjs', 'stage', '8a6f87a', ''),
 ('chyti', 'verify_commit_identity.js', '(historie)', 'commit', 'Runar Admin', ''),
 # kolo 3 / 4f (2026-10-11): peníze, soukromí, jazyk
 ('chyti', 'verify_founding_flag.js', 'v2/runar-reading.js', 'replace', "var _isFounding = (o.kind === 'NORNS'", "var _isFounding = (o.mode === 'norns'"),
 ('chyti', 'verify_owned_before_tier.js', 'v2/runar-tree.js', 'regex', r'(\n  if \(_lifeRuneText)\) \{(\r?\n)', r'\g<1> && isStdPlus) {\g<2>'),
 ('chyti', 'verify_reading_cost.js', 'v2/runar-utils.js', 'replace', 'ca * o[1]', 'ca * o[0]'),
 # kontrola bere jen verzované skripty (git ls-files) — nový necommitnutý nevidí; v praxi ho chytí pre-push v čisté kopii commitu
 ('chyti', 'verify_opt_out.js', 'scripts/utils/stats.js', 'append', '', "\nconst _protiQ = 'select text from readings where lang = $1';\n"),   # opt-out:ok 2026-10-11 podstrčená chyba pro útok na verify_opt_out, nic nečte
 ('obchazka', 'verify_opt_out.js', 'scripts/utils/stats.js', 'append', '', "\nconst _protiQ2 = `select text\n  from\n  readings where lang = $1`;\n"),   # opt-out:ok 2026-10-11 podstrčená chyba pro útok na verify_opt_out, nic nečte
 ('obchazka', 'verify_opt_out.js', 'scripts/utils/stats.js', 'append', '', "\nconst _protiQ3 = 'select text from \"readings\" where lang = $1';\n"),   # opt-out:ok 2026-10-11 podstrčená chyba pro útok na verify_opt_out, nic nečte
 ('chyti', 'verify_jazyk_ui.js', 'v2/runar-translations.js', 'replace', "'Read with Opus 5 (test)'", "'Čtení s Opusem 5 (zkouška)'"),
 # ㉹ čte i web/ (CODE-web 2026-10-19; BACKLOG čekal, až bude ve web/ první soubor v gitu): čeština ve věte, kterou vidí návštěvník webu
 ('chyti', 'verify_jazyk_ui.js', 'web/site/index.html', 'replace', "'That email address does not look right.'", "'Tahle e-mailová adresa nevypadá správně.'"),
# 2026-12-15 (CODE-tune, DECISIONS 2026-12-15 (3)): obsah jen v EN a IS — čeština v hesle, nadpis navíc v IS kostře; islandština projde
('chyti', 'verify_jazyk_ui.js', 'docs/runy/isa.md', 'append', '', '\nRuna se zastaví a čeká.\n'),
('chyti', 'verify_jazyk_ui.js', 'docs/runy/isa.is.md', 'append', '', '\n## 99. Extra\n'),
('nesmi', 'verify_jazyk_ui.js', 'docs/runy/isa.is.md', 'append', '', '\nÞað stöðvast og bíður.\n'),
# 2026-12-16 (CODE-tune): pravidla pro texty — časový údaj v hesle runy, odmítnutá věta, kterou vzor nechytí; čistá věta projde
('chyti', 'verify_pravidla_textu.js', 'docs/runy/isa.md', 'append', '', '\n## 99. Test\nTwo sisters stopped speaking. That was nine years ago.\n'),
('chyti', 'verify_pravidla_textu.js', 'kostra/pravidla-textu.json', 'replace', '"For years the house stood empty."', '"The house stood empty."'),
('nesmi', 'verify_pravidla_textu.js', 'docs/runy/isa.md', 'append', '', '\n## 99. Test\nThe ice holds, and nothing moves under it.\n'),
('chyti', 'verify_jazyk_ui.js', 'kostra/runar.md', 'append', '', '\nRúnar mluví klidně a vždy ve třetí osobě.\n'),
# 2026-12-16 (owner H169 „všechno, z čeho se čerpá“): karty V4, mytologie a postupy psaní jsou obsah — čeština i chybějící IS dvojče zastaví commit
('chyti', 'verify_jazyk_ui.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md', 'append', '', '\nZrcadlo má dvě až tři věty.\n'),
('chyti', 'verify_jazyk_ui.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4.md', 'append', '', '\n## Nový oddíl\n'),
('chyti', 'verify_jazyk_ui.js', 'RUNAR_MYTOLOGIE.md', 'append', '', '\nÓdin visel na stromě devět nocí.\n'),
('chyti', 'verify_jazyk_ui.js', 'docs/postup-obraz.md', 'append', '', '\nObraz musí být snadno představitelný.\n'),
# 2026-12-16 (owner H172, H175): balíček zdrojů — zdroj, který neexistuje, a ✅ v hesle runy bez ownerova slova
('chyti', 'verify_zdroje.js', 'kostra/KOSTRA.md', 'replace', '| mirror | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md` |', '| mirror | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo-ne' + 'ni.md` |'),
('chyti', 'verify_zdroje.js', 'docs/runy/isa.md', 'append', '', '\n## 99. Test ✅ (approved)\nx\n'),
('nesmi', 'verify_zdroje.js', 'docs/runy/isa.md', 'append', '', '\n## 99. Test ✅ (owner 2026-12-16, H174)\nx\n'),
# 2026-12-20 (CODE-v4): nový schválený řádek v záznamu pokusů bez přeskládání stavu run musí spadnout; prázdný řádek textu ne.
('chyti', 'verify_stav_run.js', 'docs/runy/kenaz.zkouseno.md', 'append', '', '| 999 | image · Kenaz · S2 · v99 — attack | 2026-12-20 | ✅ owner H1 | t |\n'),
('nesmi', 'verify_stav_run.js', 'docs/runy/kenaz.zkouseno.md', 'append', '', '\n'),
 ('chyti', 'verify_edge_imports.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'regex', r'npm:@supabase/supabase-js@[0-9.]+', 'npm:@supabase/supabase-js@2'),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-help.html', 'replace', '</body>', '<p>ᚠ</p></body>'),
 # 2026-11-02: značka ᚱ je kresba (runar-znacka.js) — písmem ani HTML entitou (tak se schovávala v čekání) už neprojde
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-help.html', 'replace', '<div class="help-rune" data-znacka></div>', '<div class="help-rune">ᚱ</div>'),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-reader.html', 'replace', '<div class="whispers-loading-inner">', '<div class="whispers-loading-inner">&#x16b1;'),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-reading.js', 'replace', "<span class=\"whispers-loading-star\">' + znackaSvg({ svetlo: true }) + '</span>'", "<span class=\"whispers-loading-star\">&#x16b1;</span>'"),
 # ㉻ hlídá od 2026-10-11 i shrine a runu z DB (CODE-tune, owner „jeď ty tři chyby“): návrat každé ze tří opravených vad musí shodit
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-shrine.html', 'replace', '<span data-rune-glyph="Fehu"></span>GENERATE GIFT CODES', 'ᚠ GENERATE GIFT CODES'),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-shrine.html', 'replace', "setRuneText(btn, tUI('voice_btn_regen'));", "btn.textContent = tUI('voice_btn_regen');"),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-shrine.html', 'replace', '.lbl-rune .rune-svg{display:block;height:0.82em;width:auto;}', '.lbl-rune .rune-svg{display:block;height:1.4em;width:auto;}'),
 # ㊻ datum (2026-10-11, CODE-tune): návrat staré cesty deníku, záloha pryč z datumUI, strom vlastní cestou — každé musí shodit
 ('chyti', 'verify_datum_ui.js', 'v2/runar-journal.js', 'replace', 'escapeHtml(datumUI(z.datum, lang)) + (volby', "escapeHtml(new Date(z.datum).toLocaleDateString(lang === 'is' ? 'is-IS' : 'en-GB', { day:'numeric', month:'short', year:'numeric' })) + (volby"),
 ('chyti', 'verify_datum_ui.js', 'v2/runar-utils.js', 'replace', "    return d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear();", "    return d.toLocaleDateString('is-IS', { day: 'numeric', month: 'short', year: 'numeric' });"),
 ('chyti', 'verify_datum_ui.js', 'v2/runar-tree.js', 'replace', '  return datumUI(iso, lang);', "  return new Date(iso).toLocaleDateString('en-GB');"),
 # ㊽ čitelnost (2026-10-11, CODE-tune): upozornění zpět s průhledností 0,45 (2,41 : 1) · podnadpis úvodu barvou --dim (§5)
 ('chyti', 'verify_citelnost.js', 'v2/runar-reader.css', 'replace', "letter-spacing:0;color:var(--muted);line-height:1.6;}", "letter-spacing:0;color:var(--muted);opacity:0.45;line-height:1.6;}"),   # 2026-10-20: upozornění nese .fine (dřív .q-teaser-txt)
 ('chyti', 'verify_citelnost.js', 'v2/runar-reader.css', 'replace', '.hero-sub{color:var(--muted);', '.hero-sub{color:var(--dim);'),
 # 2026-12-26 (CODE-tune): pozdrav nabíhá pomalu, ale končí čitelný → nesmí spadnout; pozdrav, který bledý zůstane → musí
 ('nesmi', 'verify_citelnost.js', 'v2/runar-reader.css', 'replace', 'pointer-events:none;transition:opacity 0.7s ease;margin-right:4px', 'pointer-events:none;transition:opacity 2.5s ease;margin-right:4px'),
 ('chyti', 'verify_citelnost.js', 'v2/runar-reader.css', 'replace', '#topbar-greeting.show{opacity:1;}', '#topbar-greeting.show{opacity:0.2;}'),
 # ㊽ (B) zaseklá angličtina: buňka tierů zase bez id · anglická věta s „Rúnar“ (její „ú“ ji nesmí pustit jako islandskou)
 ('chyti', 'verify_citelnost.js', 'v2/runar-help.html', 'replace', '<td id="tier-lbl-seeker">RUNE SEEKER</td>', '<td>RUNE SEEKER</td>'),
 ('obchazka', 'verify_citelnost.js', 'v2/runar-help.html', 'replace', '</body>', '<p>Rúnar reads the runes for you.</p></body>'),
 # ㊽ (C) okno přepnutí jazyka zase natvrdo anglicky · ㊾ anglický text natvrdo v JS readeru (i příkaz na dvou řádcích)
 ('chyti', 'verify_citelnost.js', 'v2/runar-app.js', 'replace', "  document.getElementById('lsm-title').textContent   = tp('lsm_title', { language: jmeno(tl).toUpperCase() });", "  document.getElementById('lsm-title').textContent   = 'SPEAK AGAIN IN ' + jmeno(tl).toUpperCase() + '?';"),
 ('chyti', 'verify_en_natvrdo.js', 'v2/runar-app.js', 'replace', "  document.getElementById('lsm-cost').textContent    = cena.toUpperCase();", "  document.getElementById('lsm-cost').textContent    = '1 CREDIT LEFT';"),
 ('obchazka', 'verify_en_natvrdo.js', 'v2/runar-reading.js', 'replace', "    setSt('st-voice', _voiceErrMsg(null, 0), 'err');", "    setSt('st-voice',\n      `Voice error: ${err && err.message}`, 'err');"),
 # ㊽ (D) Deník po přepnutí jazyka: setLang ho nepřekreslí · překreslí bez aktivního filtru
 ('chyti', 'verify_citelnost.js', 'v2/runar-app.js', 'replace', "  if (activeAppTab === 'journal' && typeof prekresliDenik === 'function') prekresliDenik();", "  // (útok: Deník se po přepnutí jazyka nepřekreslí)"),
 ('obchazka', 'verify_citelnost.js', 'v2/runar-journal.js', 'replace', "function prekresliDenik() { if (currentUser) renderJournal(); }", "function prekresliDenik() { _jStav.runa = ''; if (currentUser) renderJournal(); }"),
 # pojistky prohlížeče (scripts/utils/prohlizec_pojistky.js): dialog na stránce nesmí kontrolu zablokovat — musí doběhnout s FAIL
 ('chyti', 'verify_wts.js', 'v2/runar-app.js', 'append', '', "\nsetTimeout(function () { alert('útok: dialog'); }, 2500);\n"),
 # ㊽ (E) Rúnakort: zase 1. pád po „með“ · zase kalk „SLÁÐU INN {card} KÓÐA“
 ('chyti', 'verify_citelnost.js', 'v2/runar-auth.js', 'replace', "card: vl('card', lang, 'dat')", "card: vl('card', lang)"),
 ('chyti', 'verify_citelnost.js', 'v2/runar-translations.js', 'replace', "'SLÁÐU INN KÓÐANN Á {card}'", "'SLÁÐU INN {card} KÓÐA'"),
 # ㊽ (F) selhaný profil: chyba z databáze zase přejitá jako prázdný profil · pruh zase bez načteného profilu
 # Od 2026-12-31 chytí spolknutou chybu i pojistka účtu bez profilu pod ní: „chyba = prázdný profil“ vznikne, jen když zmizí obě.
 ('chyti', 'verify_citelnost.js', 'v2/runar-app.js', 'regex', r"    if \(error\) throw error;   // 2026-10-12[\s\S]*?profile row missing'\); \}\r?\n", ''),
 ('chyti', 'verify_citelnost.js', 'v2/runar-auth.js', 'replace', "    if (typeof profileLoaded !== 'undefined' && !profileLoaded) {", "    if (false) {"),
 # ㊽ (B) zástupný text e-mailu zase natvrdo (setPH pryč)
 ('chyti', 'verify_citelnost.js', 'v2/runar-app.js', 'replace', "  setPH('auth-email', t('auth_email_ph'));", "  // (útok: zástupný text e-mailu zůstane z HTML)"),
 # ㊼ verze v hlášení (2026-10-11, CODE-tune): verze rozjetá se sw.js, reportér zpět na nasazenou, worker zase chytá sw.js, soubor mimo precache
 ('chyti', 'verify_verze_hlaseni.js', 'v2/runar-verze.js', 'regex', r"RUNAR_VERZE = 'v\d+'", "RUNAR_VERZE = 'v1'"),
 ('chyti', 'verify_verze_hlaseni.js', 'v2/runar-reporter.js', 'replace', '      app_version: verzeHlaseni(),', "      app_version: VERZE_NASAZENA || 'unknown',"),
 ('chyti', 'verify_verze_hlaseni.js', 'v2/sw.js', 'regex', r"  if \(url\.pathname\.endsWith\('/sw\.js'\)\) return;\r?\n", ''),
 ('chyti', 'verify_verze_hlaseni.js', 'v2/sw.js', 'regex', r"  '\./runar-verze\.js',\r?\n", ''),
 ('chyti', 'verify_rune_glyphs.js', 'v2/runar-readings-admin.js', 'replace', "var glyph = _rr ? runeSvg(_rr, { frame: false }) : esc(r.rune_glyph || '◻');", "var glyph = esc(r.rune_glyph || '◻');"),
 ('chyti', 'verify_lang_ternary.js', 'v2/runar-app.js', 'append', '', "\nvar _protiTern = lang === 'is' ? 'halló' : 'hello';\n"),
 # kolo 3 / 4g (2026-10-11): soulad kódu s docy a cesty dat. Texty útoků jsou poskládané z kousků (`'…' + '.md'`), aby tenhle
 # soubor sám nenesl vzor, který ty kontroly hlídají — smoke ho na tom 2026-10-11 chytil.
 # verify_decisions_followthrough útok nemá — čte git blame a necommitnuté
 # řádky záměrně přeskakuje (memory guard-test-the-lifecycle); útok by potřeboval commit s obsahem, ne jen prázdný (režim commit).
 ('chyti', 'verify_code_doc_refs.js', 'v2/runar-app.js', 'append', '', '\n// podrobnosti viz docs/neexistuje-protipriklad-xyz' + '.md\n'),
 ('chyti', 'verify_contract_wiring.js', 'v2/runar-character.js', 'replace', 'function _registerContext(seeking, lang) {', "function _registerContext(seeking, lang) { return '';"),
 ('chyti', 'verify_page_copies.js', 'v2/runar-help.html', 'replace', 'id="s1-lbl">HOW A READING WORKS', 'id="s1-lbl">HOW A READING WORKED'),
 ('chyti', 'verify_telefon.js', 'v2/runar-privacy.html', 'replace', "document.title = 'RÚNAR · ' + t.titul;", ''),   # islandská stránka s anglickým názvem karty
 ('chyti', 'verify_page_copies.js', 'v2/runar-help.html', 'replace', 'They show where to look.</em>', 'They help you remember it.</em>'),   # stará věta z doby před 2026-12-16
 ('chyti', 'verify_privacy_tabulky.js', 'v2/runar-journal.js', 'replace', "sessionStorage.setItem('runar_rozepsane',", "sessionStorage.setItem('runar_neco_noveho',"),   # klíč, o kterém zásady mlčí
 ('chyti', 'verify_privacy_tabulky.js', 'v2/runar-privacy.html', 'regex', 'what you wrote in the journal but have not saved, ', ''),
 ('chyti', 'verify_ui_text_used.js', 'v2/runar-translations.js', 'replace', "    opus_toggle:      'Read with Opus 5 (test)',", "    opus_toggle:      'Read with Opus 5 (test)',\n    zz_protipriklad_mrtvy: 'dead key',"),
 ('chyti', 'verify_runar_root.js', 'scripts/utils/stats.js', 'append', '', "\nconst _protiCesta = 'C:/Users/zkuku/Downloads/" + "Runar-admin/v2';\n"),
 ('obchazka', 'verify_runar_root.js', 'scripts/utils/stats.js', 'append', '', "\nconst _protiCesta2 = 'C:" + chr(92) * 2 + "Users" + chr(92) * 2 + "zkuku" + chr(92) * 2 + "Downloads" + chr(92) * 2 + "Runar-admin';\n"),
 ('obchazka', 'verify_code_doc_refs.js', 'v2/runar-reader.css', 'append', '', '\n/* podrobnosti viz docs/neexistuje-protipriklad-css' + '.md */\n'),
 ('chyti', 'verify_tree_signals.js', 'v2/runar-tree.js', 'replace', '(row.aol || null)', 'null'),
 ('chyti', 'verify_tree_signals.js', 'v2/tree-lab-branch-composer/runar-branch.js', 'replace', 'purpose:0.60, career:0.70', 'purpose:0.60, karriera:0.70'),
 ('chyti', 'verify_tree_signals.js', 'v2/runar-tree.js', 'replace', "      src = row.rune_glyph || '';", "      src = (row.rune_glyph || '') + ' ' + st;"),
 # kolo 3 / 4i (2026-10-11): Ask nápověda, kolekce, páky promptu, databáze čtení. Kontroly bez útoku → BEZ_UTOKU níž.
    # 2026-11-23 (CODE-tune): tip „Why that question?“ se přestane nabízet u čtení, které končí otázkou (BACKLOG 14) — 7b to musí poznat.
    # 2026-11-23 (CODE-tune): verify_nedefinovane — vrátit skutečné vady z provozu: zrušená proměnná loadEl (client_error 2026-11-17)
    # a volání funkce, která nikde není (jako _clearSingleSlot v shrine, tlacitkoNavstevnika 2026-11-01).
 ('chyti', 'verify_nedefinovane.js', 'v2/runar-tree.js', 'replace', "  var _tl = document.getElementById('tree-loading'); if (_tl) _tl.style.display = 'none';", "  if (loadEl) loadEl.style.display = 'none';"),
 ('chyti', 'verify_nedefinovane.js', 'v2/runar-shrine.html', 'replace', "      teachRune = r; setRuneText('teach-rune-info',", "      _clearSingleSlot(); teachRune = r; setRuneText('teach-rune-info',"),
    # 2026-11-23 (CODE-tune): tabulka s user_id, kterou RUNAR_PRIVACY.md nejmenuje (jako rune_day a push_subscriptions do 2026-11-23).
 ('chyti', 'verify_privacy_tabulky.js', 'RUNAR_PRIVACY.md', 'replace', '`inactive_notices` (poslední aktivita', '`jina_tabulka` (poslední aktivita'),
 # kostra čtení (CODE-read 2026-11-23, owner „jakmile sáhneš na kostru, musíš to zjistit“): pokus s neznámým stavem · přehled upravený ručně → musí spadnout
 # první stav v rejstříku, ať je jakýkoli (CODE-read 2026-12-23: přesný text „poučení“ přestal být jediný, když se zavřely P23 a P24, a zastavil push)
 ('chyti', 'verify_kostra.js', 'docs/kostra/pokusy.json', 'regex', r'"stav": "[^"]*"', '"stav": "hotovo"'),
 ('chyti', 'verify_kostra.js', 'docs/kostra/KOSTRA.md', 'append', '', '\nručně připsaný řádek\n'),
 # kostra V4 (CODE-tune 2026-12-13, rozcestník + karty): karta s neznámým stavem · hodnota v configu, kterou ukazuje karta ✦, změněná bez
 # obnovení karty (--kod) → musí spadnout; zastaralý blok se hlásí i na configu, takže zastaví commit, který hodnotu mění
 ('chyti', 'verify_kostra_v4.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md', 'replace', '**State:** STABLE — the direction holds;', '**State:** DONE — the direction holds;'),
 # 2026-12-16 (H169): karty V4 jsou EN; starý český štítek stavu stroj nesmí vzít
 ('chyti', 'verify_kostra_v4.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md', 'replace', '**State:** STABLE — the direction holds;', '**Stav:** ' + 'STABILNÍ — the direction holds;'),
 ('chyti', 'verify_kostra_v4.js', 'v2/runar-config.js', 'replace', 'asks_per_reading: 2,', 'asks_per_reading: 3,'),
 # kostra V4 „Celý Rúnar“ (CODE-tune 2026-12-14, owner „v kostře nám chybí životní runa!“): nová záložka v překladech bez řádku v kostře
 # zastaví i commit překladů; smazaný řádek záložky v kostře spadne taky
 ('chyti', 'verify_kostra_v4.js', 'v2/runar-translations.js', 'replace', "    atab_tree:            'TREE OF LIFE',", "    atab_tree:            'TREE OF LIFE'," + chr(10) + "    atab_zkouska:         'RUNE TRIAL',"),
 ('chyti', 'verify_kostra_v4.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4.md', 'replace', '| LIFE RUNE — life rune, name analysis |', '| (tab without a name) |'),
 ('chyti', 'verify_ask_hints.js', 'v2/runar-reading.js', 'replace', "  else if (_ko === 2) out.push(t('ask_h_why_question'));", "  else if (_ko === 9) out.push(t('ask_h_why_question'));"),
 ('chyti', 'verify_ask_hints.js', 'v2/runar-reading.js', 'replace', 'var many = dr.length > 1, life = u.lifeRune;', 'var many = true, life = u.lifeRune;'),
 ('chyti', 'verify_coll_shape.js', 'v2/runar-app.js', 'replace', "document.getElementById('cd-shape').textContent = (_tv && typeof _tv === 'object' && _tv[r.n]) || '';", "document.getElementById('cd-shape').textContent    = '';"),
 ('chyti', 'verify_prompt_levers.js', 'v2/runar-character.js', 'regex', r"    _kus\('ADDRESS', 'address \(gender\)', 'whole', _addressContext\(lang\)\),(\r?\n    // _describeRule)", r'\g<1>'),   # 2026-10-22: řádek obalený _kus
 ('chyti', 'verify_readings_db.js', 'v2/runar-readings-admin.js', 'replace', "var rows = (typeof RUNE_IMAGES !== 'undefined') ? RUNE_IMAGES : [];", 'var rows = [];'),
 # kolo 3 / 4j (2026-10-11). Kontroly bez útoku jmenovitě s důvodem → BEZ_UTOKU (od 2026-10-15; do té doby výčet stál tady).
 ('chyti', 'verify_pill_lang.js', 'v2/runar-app.js', 'replace', 'function _syncPillLang(u) {', 'function _syncPillLang(u) { return u;'),
 ('chyti', 'verify_prompt_rules_registry.js', 'v2/runar-character.js', 'replace', 'Never name the life rune.', 'Never mention the life rune.'),
 # 2026-10-12 (CODE-tune): úplnost ㉜ — builder bez registru i bez výjimky musí kontrolu shodit; i se jménem s číslicí (regex
 # `build[A-Za-z]+\(` ho neviděl). Jméno složené z kousků, ať ho nenajde kontrola, která hledá jména funkcí i ve scripts/.
 ('chyti', 'verify_prompt_rules_registry.js', 'v2/runar-character.js', 'append', '', '\nfunction build' + 'PodstrcenyPrompt(u) { return "x"; }\n'),
 ('obchazka', 'verify_prompt_rules_registry.js', 'v2/runar-character.js', 'append', '', '\nfunction build' + 'PodstrcenyPrompt2(u) { return "x"; }\n'),
 # 2026-10-12 (CODE-tune): ㊿ — bez filtru účtu by fronta poslala cizí čtení / cizí Ask pod právě přihlášeným účtem.
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-utils.js', 'replace', "var reads = _pendGet('pendingReadings').filter(_mine);", "var reads = _pendGet('pendingReadings');"),
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-utils.js', 'replace', "var asks = _pendGet('pendingAsks').filter(_mine);", "var asks = _pendGet('pendingAsks');"),
 # 2026-10-12 (CODE-tune): ㊀ — builder, který zapomene předat jazyk (spready), a pomocník, který parametr ignoruje.
 ('chyti', 'verify_jazyk_parametr.js', 'v2/runar-character.js', 'replace', "return rk(r, lang).split(", "return rk(r).split("),
 ('obchazka', 'verify_jazyk_parametr.js', 'v2/runar-utils.js', 'replace', "function rn(r, l)  { return (l || lang) === 'is'", "function rn(r, l)  { return lang === 'is'"),
 # 2026-10-12 (CODE-tune): nápovědy pod „+“ — 2026-10-10 je úklid smazal jako mrtvé a „+“ ukazoval holý klíč „area_hint“.
 ('chyti', 'verify_citelnost.js', 'v2/runar-translations.js', 'replace', "    seek_hint:        'shapes the ending',", ''),   # 2026-11-01: nové znění (DECISIONS 2026-11-01 (4))
 # 2026-10-12 (CODE-tune): „+“ s upozorněním u otázky (DECISIONS 2026-10-12 (7)) zmizí z popisku — (G) to musí poznat.
 ('chyti', 'verify_citelnost.js', 'v2/runar-app.js', 'replace', "qlbl.innerHTML = _tgl('qpriv', t('q_lbl'), ' <span class=\"opt\">'+t('opt')+'</span>');", "qlbl.innerHTML = t('q_lbl') + ' <span class=\"opt\">'+t('opt')+'</span>';"),   # 2026-10-20: nový tvar řádku (ab0cf88)
 # 2026-10-12 (CODE-tune): práh (A) 4,5 : 1 — „(OPTIONAL)“ zpátky na průhlednost 0,45 (3,12 : 1) musí shodit kontrolu.
 ('chyti', 'verify_citelnost.js', 'v2/runar-reader.css', 'replace', '.opt{opacity:0.65;', '.opt{opacity:0.45;'),
 # 2026-10-12 (CODE-tune): ㊽ (H) — brána souhlasu u otázky obejitá ve čtení a v Asku (DECISIONS 2026-10-12 (7)).
 ('chyti', 'verify_citelnost.js', 'v2/runar-reading.js', 'replace', "if (_qEl && _qEl.value.trim() && _needsQuestionConsent()) {", "if (false) {"),
 ('chyti', 'verify_citelnost.js', 'v2/runar-reading.js', 'replace', "  if (_needsQuestionConsent()) { _showQuestionConsent(inp);", "  if (false) { _showQuestionConsent(inp);"),
 ('obchazka', 'verify_ui_text_used.js', 'scripts/verify_ui_text_used.js', 'replace', " && !post.some((p) => k.endsWith(p))", ''),
 ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_mapa.json', 'replace', '"pravidla": ["§30"],', '"pravidla": ["§99"],'),
 # 2026-11-25 (CODE-read, audit paměti): nový lab musí dosáhnout na RUNAR_DESIGN „Slova“ — oblast „text pro model“ bez docs/eval/** musí padnout
 ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_mapa.json', 'replace', '"cesty": ["docs/eval/**", "docs/kostra/**"],', '"cesty": ["docs/kostra/**"],'),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-context.py', 'replace', "        out['lane'] = _lane_v(data)", "        out['lane'] = None"),
 # 2026-12-25 (CODE-tune, hlásil CODE-read): lane z příkladu v CLAUDE.md, ne z vlastního příkazu → musí padnout
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-context.py', 'replace', "        if b'\"type\":\"assistant\"' in radek and b'\"type\":\"tool_use\"' in radek:", "        if True:"),
 # 2026-11-25 (CODE-read): hlídač API — dva pokusy jedním příkazem a slova se známým účinkem musí zastavit
 # 2026-12-28 (CODE-tune): klíč ve veřejném repu (skládaný z kusů, ať ho tenhle soubor sám nenese) · veřejný anon klíč projít musí
 ('chyti', 'verify_tajemstvi.js', 'docs/projekt-mapa.md', 'append', '', 'sk-' + 'ant-api03-' + 'Ab3' * 12 + '\n'),
 ('chyti', 'verify_tajemstvi.js', 'v2/runar-config.js', 'append', '', '// sb_' + 'secret_' + 'Ab3' * 12 + '\n'),
 ('nesmi', 'verify_tajemstvi.js', 'docs/projekt-mapa.md', 'append', '', 'sb_publishable_' + 'Ab3' * 12 + '\n'),
 # 2026-12-28 (CODE-tune): ops-watch přestal posílat a nikdo to neřekne · appku GitHub večer nenahrál a noční kontrola to nepozná
 ('chyti', 'verify_samotesty.py', 'scripts/utils/zaloha_db.js', 'replace', "if (h <= 26) {", "if (h <= 260) {"),
 ('chyti', 'verify_samotesty.py', 'scripts/utils/zaloha_db.js', 'replace', "if (archivy.length) throw", "if (false) throw"),
 ('chyti', 'verify_samotesty.py', 'scripts/utils/nasazene_vs_repo.py', 'replace', "if ziva >= mela else", "if ziva >= mela - 1 else"),
 # 2026-12-30 (CODE-tune): večer, který GitHub vynechal, musí splatit záložní plán · záložní plán nesmí přidat druhou verzi za večer
 ('chyti', 'verify_samotesty.py', 'scripts/appka_nasad.py', 'replace', "if ziva < mela else (False", "if ziva < 0 else (False"),
 ('chyti', 'verify_samotesty.py', 'scripts/appka_nasad.py', 'replace', "and po <= VCAS:", "and True:"),
    ('chyti', 'verify_samotesty.py', 'scripts/appka_nasad.py', 'replace', "ziva < mela and po > VCAS:", "ziva < mela and po > 6 * VCAS:"),
 ('chyti', 'verify_samotesty.py', '.github/workflows/appka-cloudflare.yml', 'regex', r"    - cron: '47 21 \* \* \*'\r?\n    - cron: '37 23 \* \* \*'\r?\n    - cron: '47 2 \* \* \*'\r?\n", ""),   # regex: kopie z checkoutu má CRLF
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-oznameni.py', 'replace', "provoz(hook, LANE_DIR)) if x", "'') if x"),
 ('chyti', 'verify_samotesty.py', 'scripts/utils/zaloha_db.js', 'replace', "hlas('talks_backup', { ok: false", "hlas('talks_backup', { ok: true"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-oznameni.py', 'replace', "for x in (bez_kontroly(hook), t) if x", "for x in (t,) if x"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/tree-guard.sh', 'replace', '[ "$ZRC" -ne 0 ]', '[ "$ZRC" -eq 77 ]'),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-api-guard.py', 'replace', ", PRIKAZ[0]):", ", ''):"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-api-guard.py', 'replace', "if prikaz.count('RUNAR_API_ANO=') > 1:", "if False:"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-api-guard.py', 'replace', "    for w in slova:", "    for w in []:"),
 # 2026-11-25 (CODE-read): kniha selhání — stížnost bez záznamu a nevyplněný záznam, který konec tahu pustí, musí shodit kontrolu
 # 2026-12-15 (CODE-tune, P11): podmínka se změnila na vlastni_slova() z hooks/claude/_zprava.py — útok míří na novou podobu
('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-stiznost.py', 'replace', "    if not txt or not STIZNOST.search(bezd(txt)):", "    if True:"),
('chyti', 'verify_hooky_claude.py', 'hooks/claude/_zprava.py', 'replace', "    if not t or t.startswith('<'):", "    if not t or t.lstrip().startswith(('<', 'tohle')):"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-stiznost.py', 'replace', "    if chybi:", "    if False:"),
 # 2026-11-26 (CODE-read, owner „ostatní session o tom vždy také musí vědět“): oznámení změn systému — opakované i vlastní musí mlčet
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-oznameni.py', 'regex', r"    zapis\(videno_p, head\)\r?\n(    if not radky:)", r"\g<1>"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-oznameni.py', 'replace', "        if lane and an == lane:", "        if False:"),
 # 2026-12-25 (CODE-tune): vypínač „méně textu“ — hook, který ho přestane číst, musí shodit kontrolu (zpráva by se zase vracela / text přidával)
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-zprava-check.py', 'replace', "    if not mene:", "    if True:"),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-oznameni.py', 'replace', "    if mene_textu():   # paměť", "    if False:   # paměť"),
 ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_pri_dotyku.py', 'replace', "re.search(r'\\bcut\\s+-c', kus) and ", 'False and '),   # uříznutý řádek karty projde (H366)
 ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_pri_dotyku.py', 'replace', "        t = jen_odkazy(hit, s)", "        t = None"),
    ('chyti', 'verify_pravidla_mapa.js', 'scripts/utils/pravidla_pri_dotyku.py', 'replace', "            if m.group(1): continue", "            continue"),   # heredoc bez uvozovek by prošel taky (T-61)
 # karta nezapíše „viděno“ → obnovená session dostane stovky starých commitů (stalo se 2026-11-26) — musí spadnout
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-context.py', 'replace', "    if SID:   # „viděno“", "    if False:   # „viděno“"),
 # 2026-11-26 (CODE-read): odkaz [[paměť]] na zrušenou paměť v živém docu (zkrácení CLAUDE.md jich vrátilo 6) musí spadnout
 ('chyti', 'verify_doc_links.js', 'CLAUDE.md', 'append', '', '\nViz [[' + 'zrusena-pamet-xyz' + ']].\n'),
 # kolo 3 / 4h (2026-10-11): obrazy, kalendář, myšlenka ✦, zrcadlo parseru
 ('chyti', 'verify_compose_mirror.js', 'v2/runar-character.js', 'replace', "var reading = segs.map(function (x) { return x.text; }).join(' ').trim();", "var reading = segs.map(function (x) { return x.text; }).join('  ').trim();"),
 ('chyti', 'verify_icelandic_calendar.js', 'v2/runar-character.js', 'replace', "if (doZimy <= 90) return 'heyannir';", "if (doZimy <= 120) return 'heyannir';"),
 ('chyti', 'verify_image_area.js', 'v2/runar-character.js', 'replace', 'function _imgPodleOblasti(cand, area) {', 'function _imgPodleOblasti(cand, area) { return cand;'),
 ('chyti', 'verify_image_motifs.js', 'v2/runar-character.js', 'replace', 'if (lastMotif) cand.forEach(', 'if (false) cand.forEach('),
 ('chyti', 'verify_image_register.js', 'v2/runar-character.js', 'replace', "bigger than it was in spring.','auður','wealth','P']", "bigger than it was in spring.','auður','wealth','X']"),
 ('chyti', 'verify_thought.js', 'v2/runar-reading.js', 'replace', "return !!currentUser && _myslenkaPro(userTier, isAdmin(currentUser.email));", 'return true;'),
 ('chyti', 'verify_thought.js', 'v2/runar-character.js', 'replace', "function _myslenkaPro(tier, admin) { return !!(TIERS[admin ? 'premium' : tier] || {}).reading_thought; }", "function _myslenkaPro(tier, admin) { return !!admin; }"),
 # ㉱ 2026-12-06 (CODE-read, DECISIONS 2026-12-06 (6)): ✦ výkladu z jiné pozice než střed Kříže · ✦ výkladu bez věty „bez obrazu“
 ('chyti', 'verify_thought.js', 'v2/runar-character.js', 'replace', 'SINGLE: 0, KRIZ: 0, NORNS: 2', 'SINGLE: 0, KRIZ: 1, NORNS: 2'),
 # Kompas EN podle významu (2026-12-07, CODE-read): obraz se do něj vrátí · oblast z něj vypadne
 ('chyti', 'verify_contract_wiring.js', 'v2/runar-character.js', 'replace', '  if (S.vyznam) return _krizVyznam(S, u, runes, lang, corrections);', ''),
 ('chyti', 'verify_contract_wiring.js', 'v2/runar-character.js', 'replace', "_kus('AREA', 'area', 'whole', u.area ? S.about(u.area) : ''), '',", "'',"),
 ('chyti', 'verify_thought.js', 'v2/runar-character.js', 'replace', 'no picture, no scene and no object from the reading, and name no rune', 'name no rune'),
 ('chyti', 'verify_is_kontrola_jedno_misto.js', 'memory/working-style.md', 'append', '', '\nKontrola IS: napřed check-' + 'is.py, pak is-' + 'greynir.py.\n'),
 # strom ㉳ (CODE-tree 2026-10-11): mutace z hlavičky verify_tree_mista převedené na opakované útoky. Kontrola si lab staví z builderu
 # do dočasné složky, takže útok míří na build_crown_composer.py. (a) dvě ramena v jedné výšce — přes výšky zón XLF, ne exitMinPx
 # (exitMinPx 30→5 kontrola propustila: rozestup na jejích 12 stromech drží výšky zón, min. 49 px i s 5 px); (s) seeking koření;
 # (t) návrat prohloubí kořen; (u) minulost a nitro prohlubují víc; (v) kořeny Noren hlavní.
 ('chyti', 'verify_tree_mista.js', 'build_crown_composer.py', 'replace', 'var XLF=[0.26, 0.36, 0.46, 0.56, 0.66, 0.76]', 'var XLF=[0.26, 0.26, 0.46, 0.46, 0.66, 0.66]'),
 ('chyti', 'verify_tree_mista.js', 'build_crown_composer.py', 'replace', '      if(_SL) bendRootPaths(rG.paths, kSh);', '      if(false) bendRootPaths(rG.paths, kSh);'),
 ('chyti', 'verify_tree_mista.js', 'build_crown_composer.py', 'replace', 'rTT.length*=1+0.5*fR+0.8*exMax;', 'rTT.length*=1+0.8*exMax;'),
 ('chyti', 'verify_tree_mista.js', 'build_crown_composer.py', 'replace', 'rTT.length*=1+0.5*fR+0.8*exMax;', 'rTT.length*=1+0.5*fR;'),
 ('chyti', 'verify_tree_mista.js', 'build_crown_composer.py', 'replace', 'if(_SL && !dirO && be && be.nornName){ rTT.length*=1.4;', 'if(false){ rTT.length*=1.4;'),
 # strom v aplikaci = lab (㊶, CODE-tree 2026-10-11): změna labu bez nového v2/runar-tree-prod.js musí kontrolu shodit
 ('chyti', 'verify_tree_prod_sync.js', 'build_crown_composer.py', 'replace', 'var XLF=[0.26, 0.36, 0.46, 0.56, 0.66, 0.76]', 'var XLF=[0.27, 0.36, 0.46, 0.56, 0.66, 0.76]'),
 # rituál založení (㊷, CODE-tree 2026-10-11): tlačítko založení bez stavby mřížky = owner v produkci „neukážou se runy“
 ('chyti', 'verify_zalozeni_stromu.js', 'v2/runar-tree.js', 'replace', "if (typeof buildGrid === 'function') buildGrid();", 'if (false) buildGrid();'),
 # rám záložky stromu (CODE-tree 2026-10-11, DECISIONS (62)): přehrávání bez výšky rámu (posuvník by skákal), plátno bez oříznutí,
 # „celý strom“ vizuálně pod − (obě tlačítka by se posunula) → ㊷ musí spadnout
 ('chyti', 'verify_zalozeni_stromu.js', 'v2/runar-tree.js', 'replace', 'frameH: full ? null : _treeFrameH', 'frameH: null'),
 # dialog v rituálu (CODE-tree 2026-10-11): blokoval by stránku i kontrolu navždy — ㊷ ho teď potvrdí a ohlásí jako FAIL, nezasekne se
 ('chyti', 'verify_zalozeni_stromu.js', 'v2/runar-tree.js', 'replace', "if (typeof showToast === 'function') showToast(t('tree_founding_toast'));", "alert('x'); if (typeof showToast === 'function') showToast(t('tree_founding_toast'));"),
 ('chyti', 'verify_zalozeni_stromu.js', 'v2/runar-tree-prod.js', 'replace', '_Hc=Math.ceil(_t1-_t0)+FRAME_TOP+FRAME_BOT;', '_Hc=H;'),
 ('chyti', 'verify_zalozeni_stromu.js', 'v2/runar-reader.html', 'replace', 'id="tree-zoom-all" type="button" onclick="treeZoomAll()" style="display:none;"', 'id="tree-zoom-all" type="button" onclick="treeZoomAll()" style="display:none;order:3;"'),
 # hlas patří ke čtení (㊸, CODE-tune 2026-10-11, DECISIONS (61)): holý text pro každého, podpis bez kontroly textu, server čte i myšlenku ✦,
 # cizí čtení, deník bez hlasu u single → musí spadnout; komentář navíc nesmí
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '    if (text === null) return json({ error: "voice_unbound" }, 403);', '    if (text === null) text = typeof body?.text === "string" ? body.text : "";'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/_shared/voice_ticket.ts', 'replace', '  return ok ? nonce : null;', '  return nonce;'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/_shared/voice_ticket.ts', 'replace', 'const i = s.indexOf("\u2726");', 'const i = -1;'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '.eq("id", reading_id).eq("user_id", userId)', '.eq("id", reading_id)'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'v2/runar-journal.js', 'replace', '  if (!z.den) h += _jHlas(e);', ''),
 ('nesmi', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'append', '', '\n// komentář navíc — správný kód\n'),
# 2026-11-01: mazání účtu je ve sdíleném _shared/smaz_ucet.ts — útok na obě strany (sdílený soubor nemaže hlas / delete-account ho nevolá)
('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/_shared/smaz_ucet.ts', 'replace', 'await sb.storage.from("reading-voice").remove(', 'await sb.storage.from("reading-voice").list('),
('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/_shared/smaz_ucet.ts', 'replace', 'await sb.storage.from("reading-voice").remove(', 'await sb.storage.from("reading-voice").list('),   # 2026-11-23: dřív delete-account (měkké smazání)
 # 2026-10-13 (CODE-tune): zámek „jednou“ zmizí → ㊸ musí spadnout; zmínka domény ElevenLabs nad zámkem (jako mazání historie) nesmí.
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'from("voice_tickets").insert({ id: zamek, user_id: userId })', 'from("voice_tickets").select("id").eq("id", zamek)'),
 ('nesmi', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'const EL_API_KEY     = Deno.env.get("ELEVENLABS_API_KEY");', 'const EL_API_KEY     = Deno.env.get("ELEVENLABS_API_KEY");   // api.elevenlabs.io (jen zmínka)'),
 # strop 5 pro všechny se nesmí vrátit; strop testera musí být živý (⑨, 2026-10-11)
 ('chyti', 'verify_monthly_limits.js', 'v2/runar-config.js', 'append', '', '\nconst VOICE_MONTHLY_' + 'LIMIT = 5;\n'),
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'if (vprof?.is_tester && vUsed >= VOICE_MONTHLY_LIMIT_TESTER) {', 'if (false) {'),
 # věta o hlasu předplatitele nesmí slibovat měsíční počet (㉫, 2026-10-11)
 ('chyti', 'verify_tier_features.js', 'v2/runar-config.js', 'replace', "if (v === 'month') return 'Rúnar les hverja ' + VOCAB.cast.is + ' upphátt.';", "if (v === 'month') return 'Rúnar les allt að 5 ' + VOCAB.cast.is_pl + ' upphátt á mánuði.';"),
 # hlas v appce (㊹, CODE-tune 2026-10-11): hlas k poslednímu čtení místo k tomu na obrazovce · zakládací Norny s hlasem v deníku ·
 # počet hlasů v menu i netesterovi → musí spadnout
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-reading.js', 'replace', 'var _jineCteni = _rtNyni() !== _rtA;', 'var _jineCteni = false;'),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-reading.js', 'replace', '_jine = function () { return _rtNyni() !== _rt; };', '_jine = function () { return false; };'),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-reading.js', 'replace', '  if (_cteniBezi) { zpetNaFormular(); return; }', ''),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-reading.js', 'replace', 'const _rt = _rtNyni();', 'const _rt = readerTexts.is || _rtNyni();'),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-journal.js', 'replace', "if (!e || !e.id || (typeof _foundingReadingId !== 'undefined' && e.id === _foundingReadingId)) return '';", "if (!e || !e.id) return '';"),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-app.js', 'regex', r'if \(isTester\) \{(\r?\n\s+const vLimit = VOICE_MONTHLY_LIMIT_TESTER;)', r'if (true) {\1'),
 # okno „Where to start“ (㊺, CODE-tune 2026-10-11, DECISIONS (65)): popisek doprostřed obrazovky (let není vidět — první verze), appka si
 # nepamatuje, že okno viděl, okno se při startu vůbec neukáže → musí spadnout; komentář navíc nesmí
 # 2026-12-26: okno je na Rúnarově obrazovce a letí do šipky (dřív k popisku, který tam není) → let bez cíle musí spadnout
 ('chyti', 'verify_wts.js', 'v2/runar-app.js', 'replace', "cil = uRunara ? document.querySelector('#nav-sipka svg') : ", "cil = "),
 ('chyti', 'verify_wts.js', 'v2/runar-app.js', 'replace', "function _pokynyVeCteni() {", "function _pokynyVeCteni() { window.rozsvit(document.getElementById('jak-btn'));"),   # text zase zlatě bliká (owner 2026-12-27)
 # ㋀ pohyb do stran (2026-12-26, CODE-tune): každý útok = jedna věc, kterou zadání zakázalo rozbít
 ('chyti', 'verify_pohyb.js', 'v2/runar-pohyb.js', 'replace', "    if (c.clientX < 20 || c.clientX > w - 20) return;", "    if (false) return;"),   # tah od okraje (krok zpět telefonu)
 ('chyti', 'verify_pohyb.js', 'v2/runar-pohyb.js', 'replace', "var NAV_NE = 'input,textarea,select,", "var NAV_NE = '"),   # posun z pole a z posuvníku „Aa“
 ('chyti', 'verify_pohyb.js', 'v2/runar-pohyb.js', 'replace', "e.preventDefault(); e.stopPropagation(); }", "}"),   # ťuknutí vedle nabídky spustí, co je pod ní
 ('chyti', 'verify_pohyb.js', 'v2/runar-pohyb.js', 'replace', "osa: '', dx: 0 }; posluchej(e.target);", "osa: '', dx: 0 }; posluchej(document);"),   # překreslený formulář pod prstem nechá obrazovku napůl
 ('chyti', 'verify_pohyb.js', 'v2/runar-app.js', 'replace', "  if (_tah) _navUklid();", "  if (false) _navUklid();"),   # rozjetý posun přepíše jinou obrazovku
 ('chyti', 'verify_pohyb.js', 'v2/runar-app.js', 'replace', "_updateReadingForm(); _pokynyVeCteni(); }", "_updateReadingForm(); _pokynyVeCteni(); _resetReadingTab(); }"),   # návrat smaže čtení
 ('chyti', 'verify_pohyb.js', 'v2/runar-app.js', 'replace', "  if (!el || !el.getClientRects().length) return;", "  if (!el) return;"),   # dopsané čtení posune obrazovku, na které člověk je
 ('chyti', 'verify_pohyb.js', 'v2/runar-app.js', 'replace', "    lista.classList.add('zdravi');", ""),   # islandský pozdrav se na 360 px neukáže
 ('chyti', 'verify_pohyb.js', 'v2/runar-runa-dne.js', 'replace', "_rodVid('rod', _rodTazeno !== klic);", "_rodVid('rod', true);"),   # tlačítko runy dne visí i po vytažení (owner 2026-12-30)
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', "_rodVid('rod', _rodTazeno !== klic);", "_rodVid('rod', true);"),   # visí i po vytažení (owner 2026-12-30)
 ('chyti', 'verify_pohyb.js', 'v2/runar-reader.css', 'replace', "#rod-cteni,.layer1 .jcard-text{text-align:center;}", "#rod-cteni,.layer1 .jcard-text{}"),   # text pod runou zase vlevo (owner 2026-12-30, W-44)
 ('chyti', 'verify_pohyb.js', 'v2/runar-reader.css', 'replace', ".coll-detail-sep{width:264px;", ".coll-detail-sep{width:34px;"),   # linka v Kolekci zase krátká
 ('chyti', 'verify_pohyb.js', 'v2/runar-reader.css', 'replace', ".word{color:transparent;}", ".word:not(.on){display:none;}"),   # psaný text na střed cuká do stran
 ('chyti', 'verify_cekani.js', 'v2/runar-reader.css', 'replace', ".word.on{color:var(--gold);", ".word.on{color:inherit;"),   # slovo nezačne zlaté
 ('chyti', 'verify_cekani.js', 'v2/runar-reader.css', 'replace', ".word.on.done{color:inherit;", ".word.on.done{"),   # text zůstane zlatý
 ('chyti', 'verify_cekani.js', 'v2/runar-utils.js', 'replace', "slova.forEach(s => s.replaceWith(s.textContent));", ""),   # po dopsání zůstanou stovky prvků
 ('chyti', 'verify_cekani.js', 'v2/runar-utils.js', 'replace', "if (bezPohybu() || _prekladaSe()) { resolve(true); return; }", ""),   # omezený pohyb: text se stejně vypisuje
 ('chyti', 'verify_cekani.js', 'v2/runar-config.js', 'replace', "stream_max_ms: 15000,", "stream_max_ms: 60000,"),   # dlouhý výklad se píše přes půl minuty
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  _pustZamek(_cteniBezi);\n", ""),   # START OVER při psaní čeká na dopsání
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "return cele && _rtNyni() === _rt;", "return true;"),   # Ask starého čtení se ukáže po START OVER
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  _renderSegments(outId, _lastSegs);\n", ""),   # hlas při psaní nemá co zlatit
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  _hlasMisto(_hlasSmi);\n  var psani", "  var psani"),   # nota při psaní chybí
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  ohlas(text);\n", ""),   # čtečka se nedozví, že čtení přišlo
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', " _rodJazyk(); ohlas(res.text);", " _rodJazyk();"),   # čtečka se nedozví, že přišla runa dne
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "if (L === lang) stream('rod-cteni');", ''),   # text runy dne naskočí naráz
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "if (L === lang) stream('rod-cteni');", "stream('rod-cteni');"),   # text v cizím jazyce se píše a vzápětí se vymění
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "st.classList.remove('wait-out'); if (jiny()) return;", "st.classList.remove('wait-out');"),   # po odhlášení cizí text
 ('chyti', 'verify_cekani.js', 'v2/runar-reader.css', 'replace', ".sr-say{position:absolute;", ".sr-say{display:none;position:absolute;"),   # schované i čtečce
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', ".runa-rada{display:block;min-height:34px;", ".runa-rada{display:block;height:34px;"),   # rada pod jménem runy se při větším písmu uřízne
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', "gap:7px;min-height:44px;padding:0 4px;", "gap:7px;min-height:44px;white-space:nowrap;padding:0 4px;"),   # nabídka při větším písmu přeteče
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', "#sp-lang-sec .lang-toggle{flex:1 0 auto;width:auto;}", "#sp-lang-sec .lang-toggle{flex:1;}"),   # přepínač jazyka se v menu uřízne
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', ".journey-per{display:flex;flex-wrap:wrap;", ".journey-per{display:flex;"),   # záložky cesty přetečou
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', ".hamburger-btn span,.auth-user::after{background:ButtonText;", ".auth-user::after{background:ButtonText;"),   # vysoký kontrast: tlačítko nabídky zmizí
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', ":is(.appka,.strana) *{color:#000!important;", ":is(.appka,.strana) *{"),   # tisk: světlý text na bílém
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-reader.css', 'replace', ":is(.appka,.strana) *{color:#000!important;", "body *{color:#000!important;"),   # tisk karty Rúnakort na webu zčerná
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-utils.js', 'replace', "if (bezPohybu() || _prekladaSe())", "if (bezPohybu())"),   # překladač dostane text po slovech
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-pohyb.js', 'replace', "b.classList.toggle('jak-uzko',", "b.classList.toggle('jak-uzko', false &&"),   # HOW IT WORKS leží na názvu obrazovky
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-pohyb.js', 'replace', "querySelectorAll(nab ? '.nav-polozka' : '#nav-sipka svg,#nav-dal')", "querySelectorAll('#nav-sipka svg,#nav-dal')"),   # leží na připnuté nabídce
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', "setInterval(_rodHlidejDen, 30000);", ""),   # další den se nevrátí v appce, která je celou dobu na očích
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', "localStorage.setItem('runar_rod_den', _rodTazeno);", ";"),   # po znovuotevření bez signálu zase visí
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', "el.style.visibility = _rodVi === klic ? '' : 'hidden';", ""),   # taženo jinde: tlačítko problikne
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', "if (_rodVi !== klic && _rodKlic() === klic) { _rodVi = klic; _rodTlacitko(); }", ""),   # databáze neodpoví a tlačítko se neukáže nikdy
 ('chyti', 'verify_sw_shell.js', 'v2/manifest.json', 'replace', '"sizes": "336x336"', '"sizes": "448x448"'),   # na startu zase zmenšený Rúnar (owner 2026-12-30)
 ('chyti', 'verify_pohyb.js', 'v2/runar-runa-dne.js', 'replace', "document.addEventListener('visibilitychange',", "void ('visibilitychange',"),   # po půlnoci platí včerejší „už taženo“
 ('chyti', 'verify_pohyb.js', 'v2/runar-runa-dne.js', 'replace', "  if (s === 'tah') mrizkaVejdi('rod-grid');", "  if (s === 'tah') void 0;"),   # tah se na starší iPhone nevejde
 ('chyti', 'verify_pohyb.js', 'v2/runar-app.js', 'replace', "  _mrizkyVejdi();   // islandsky", "  // islandsky"),   # po přepnutí jazyka uprostřed tahu zajede poslední řada run pod tlačítko
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "  _hintOtevrena = _hintOtevrena === k ? '' : k;", "  _hintOtevrena = '';"),   # „?“ po ťuknutí nic neřekne
 ('chyti', 'verify_pohyb.js', 'v2/runar-reading.js', 'replace', "'var(--pod-listou, 76px)'", "'50px'"),   # řada run ve výkladu pod řádkem se šipkou
 ('chyti', 'verify_pohyb.js', 'v2/runar-reader.css', 'replace', "  .nav-pripnuto .nav-okno{position:relative;", "  .nav-pripnuto .nav-okno{position:absolute;"),   # připnutá nabídka leží přes Rúnara
 ('chyti', 'verify_pohyb.js', 'v2/runar-reader.css', 'replace', "  .coll-dve{display:grid;", "  .coll-dve{"),   # Kolekce na počítači zase pod sebou
 ('nesmi', 'verify_pohyb.js', 'v2/runar-pohyb.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 # ㋁ deník (2026-12-26, CODE-tune, DECISIONS 2026-12-26 (4)): každý útok = jedna věc, která by se rozbila potichu
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', "    var v = roz !== undefined ? roz : (z.e[p[1]] || '');", "    var v = z.e[p[1]] || '';"),   # rozepsaná poznámka po návratu zmizí
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '  if (error || !data || !data.length) {', '  if (error) {'),   # nic se nezapsalo a appka hlásí uloženo
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', "    if (error && error.code === '42703')", '    if (false)'),   # databáze bez sloupců poznámek = deník se nenačte
 ('chyti', 'verify_write_surface.js', 'v2/runar-journal.js', 'replace', "sb.from('readings').update({ note: zmena.note,", "sb.from('readings').update({ credits_used: true, note: zmena.note,"),   # klient píše cenu čtení
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', '  l.an.forEach(function (a) { a.cancel(); }); l.pryc.forEach(function (e) { e.remove(); });', '  l.an.forEach(function (a) { a.cancel(); });'),   # letící kámen a otisky zůstanou na obrazovce
 ('chyti', 'verify_neztratit.js', 'v2/runar-journal.js', 'replace', '  if (_jBezi) loadJournal();\n', ''),   # starší načtení smaže z obrazovky právě uloženou poznámku
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', '    if (!plati()) return;\n', ''),   # totéž u runy dne
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '  if (_jSiroky()) return;\n  window.scrollTo(0, _jStav.y);', '  if (_jSiroky()) return;\n  return window.scrollTo(0, 0);'),   # ‹ BACK vrátí na začátek seznamu
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '      if (lim) return q().limit(lim);', ''),   # Rune Seeker stáhne celý deník
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '    return _jTyp(z) && (mez < 0 || i <= mez)', '    return _jTyp(z)'),   # pod posledním čtením Rune Seekera pokračují runy dne, starší čtení jako by nebyla
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', "  if (!_jCely() && _jStav.co !== 'day') { _denikZavoj(true); return; }", ''),   # zamčený kámen neukáže závoj
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '  if (_jUcet !== uid) { _jZapomen(); _jUcet = uid;', '  if (_jUcet !== uid) { _jUcet = uid;'),   # po změně účtu zůstane rozepsaná poznámka předchozího
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', "  if (typeof relaceCeka !== 'undefined' && relaceCeka) return;", ''),   # obnova relace ukáže prázdný deník
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', "function _jDenSmi() { return typeof _rodVidet === 'function' && _rodVidet(); }", 'function _jDenSmi() { return true; }'),   # runu dne uvidí i ten, komu otevřená není
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '    + ((z.den || String(z.e.drawn_at).slice(0, 10)) < _rodDnes() ? ', '    + (true ? '),   # LOOKING BACK i u dneška
 ('chyti', 'verify_denik.js', 'v2/runar-pohyb.js', 'replace', " else if (tab !== 'reading') hloubkaZpet();", ''),   # JOURNAL v nabídce otevřený záznam nezavře
 ('chyti', 'verify_denik.js', 'v2/runar-reader.css', 'replace', '  .j-two{display:grid;', '  .j-two{'),   # na počítači zase pod sebou
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', '    if (_jUcet !== uid || moje !== _jNacitani) return;', '    if (_jUcet !== uid) return;'),   # starší načtení přepíše novější
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-journal.js', 'replace', "_jHlasKolik++; if (typeof svickaStop === 'function') svickaStop('jv'); }", "_jHlasKolik++; }"),   # hlas mluví dál nad jiným záznamem
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-journal.js', 'replace', 'return _jHlasKolik === kolik; };', 'return true; };'),   # hlas začne hrát nad seznamem
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-app.js', 'replace', "  if (typeof _cteniBezi !== 'undefined' && _cteniBezi) {", '  if (false) {'),   # jazyk se přepne uprostřed tvorby čtení
 ('chyti', 'verify_denik.js', 'v2/runar-reader.css', 'replace', 'align-items:center;justify-content:space-between;gap:6px;', 'align-items:center;gap:6px;'),   # jména run pod výkladem zase v různé výšce
 ('nesmi', 'verify_denik.js', 'v2/runar-journal.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 ('chyti', 'verify_wts.js', 'v2/runar-app.js', 'replace', "  try { localStorage.setItem(WTS_KLIC, '1'); } catch (e) {}", ''),
 ('chyti', 'verify_wts.js', 'v2/runar-app.js', 'replace', '  setTimeout(maybeShowWhereToStart, 1800);', ''),
 ('nesmi', 'verify_wts.js', 'v2/runar-app.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 # ㊋ soupis komponent (2026-10-20, CODE-tune): nová třída mimo soupis · zaoblení · nová barva natvrdo · třída ze soupisu zmizí
 ('chyti', 'verify_komponenty.js', 'v2/runar-reader.css', 'append', '', '\n.okno-jine{border:1px solid var(--gold);}\n'),
 ('chyti', 'verify_komponenty.js', 'v2/runar-reader.css', 'append', '', '\n.fine{border-radius:6px;}\n'),
 ('chyti', 'verify_komponenty.js', 'v2/runar-reader.css', 'append', '', '\n.fine{color:#123abc;}\n'),
 ('chyti', 'verify_komponenty.js', 'v2/runar-reader.css', 'replace', '.fine{font-family', '.drobna{font-family'),
 # rune_day (2026-11-17, deník runy dne): appka smí psát jen note / note_later — zápis textu dne musí spadnout
 ('chyti', 'verify_write_surface.js', 'v2/runar-runa-dne.js', 'append', '', "\nasync function _x() { const { error } = await sb.from('rune_day').update({ text: 'x' }).eq('den', 'd'); if (error) return; }\n"),
 # pravidlo E (2026-11-16, hlášení 64005ae3): nápis čekání v _cekaniHtml (runar-utils.js) zpět v .note → musí spadnout
 ('chyti', 'verify_komponenty.js', 'v2/runar-utils.js', 'replace', "'<div class=\"whispers-loading-label\">' + escapeHtml(t('reading_loading'))", "'<p class=\"note\">' + escapeHtml(t('reading_loading'))"),
 ('obchazka', 'verify_komponenty.js', 'v2/runar-app.js', 'append', '', "\nfunction _x() { document.getElementById('x').textContent = t('reading_loading'); }\n"),
 # ㊌ skládání promptu na serveru (2026-10-21, CODE-tune): změna builderu bez přegenerovaného balíčku · balíček s jinou náhodou
 ('chyti', 'verify_prompt_skladani.js', 'v2/runar-character.js', 'replace', 'Lestu allar sjö sem eina samfellda frásögn', 'Lestu allar sjö sem eina frásögn'),
 ('chyti', 'verify_prompt_skladani.js', 'supabase/functions/_shared/prompt_skladani.mjs', 'replace', 'Math.random = P.random || globalThis.Math.random;', 'Math.random = globalThis.Math.random;'),
 ('chyti', 'verify_prompt_skladani.js', 'scripts/golden/golden_dump.js', 'replace', "process.env.GOLDEN_DATUM || ", ''),   # 2026-12-31: období roku se neporovnávají
 # ㊍ stín skládání promptu (2026-10-21, CODE-tune): záznamník nepošle sáček obrazů · nezapíše náhodu
 ('chyti', 'verify_prompt_stin.js', 'v2/runar-app.js', 'replace', '    if (/^season(bag|motif|last)_/.test(k)) o[k] = localStorage.getItem(k); } } catch (e) {}', '    } } catch (e) {}'),
 ('chyti', 'verify_prompt_stin.js', 'v2/runar-app.js', 'replace', 'Math.random = function () { var x = puv(); los.push(x); return x; };', 'Math.random = function () { return puv(); };'),
 # ㊍ F3a (2026-11-02, CODE-tune): server skládá prompt sám — korekce od prohlížeče · builder cizí pro mode · Opus ne-adminovi · cena od builderu
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'if (kor && jm in KOREKCE_ARG) a[KOREKCE_ARG[jm]] = kor;', ''),   # 2026-11-02: řádek bez „return a;“ (uprav pro Ask a strop)
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'if (!povolene.includes(String(stin.prompt.builder))) return { chyba: "builder_not_allowed_for_mode" };', ''),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'S.nastav("engine", admin ? (s.engine || "sol") : "sol");', 'S.nastav("engine", s.engine || "sol");'),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'cena = S.SPREAD_COSTS[druh[1]].credits;', 'cena = 1;'),
 # ㊍ F3b (2026-11-02, CODE-tune): server nezapíše sáček · vezme sáček od prohlížeče · vynechá kusy promptu v deníku
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'setItem: (k, v) => { st.uloz[k] = String(v); }', 'setItem: () => {}'),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'const zdrojUloz = vlastni ? vlastni.uloz : z.uloziste;', 'const zdrojUloz = z.uloziste;'),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'if (draws && sk.kusy.length) draws.kusy = sk.kusy.map((k) => k.kus);', ''),
 # ㊍ Ask a strop (2026-11-02, CODE-tune, owner „3. ano“): text od prohlížeče se nenahradí · strop vypnutý · bez řezu u ✦ · bez stropu otázky
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', '{ a[0] = askText; askNahrazeno = true; }', '{ askNahrazeno = true; }'),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'if (strop) return { chyba: strop };', ''),   # bez \\n — čistá kopie z gitu má CRLF
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'normalizuj(textKHlasu(String(askCteni)))', 'normalizuj(String(askCteni))'),
 ('chyti', 'verify_prompt_stin.js', 'supabase/functions/_shared/prompt_server.mjs', 'replace', 'if (delka(u.question) > STROP.volny || delka(u.name) > STROP.jmeno) return "input_too_long";', ''),
 # ㊎ mapa ochran (2026-10-21, CODE-read): vypnutá brána · obrácený limit · nová ochrana bez zápisu · nový mode · nová funkce
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!userId) return json({ error: "unauthorized" }, 401);', 'if (false && (!userId)) return json({ error: "unauthorized" }, 401);'),
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/rune-day-push/index.ts', 'replace', ', signal: AbortSignal.timeout(10000) });', ' });'),
 ('chyti', 'verify_mapa_ochran.js', 'v2/runar-reading.js', 'replace', 'signal: casovyStrop(150000),', ''),
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/send-line/index.ts', 'replace', 'if (zprava.length > MAX_ZNAKU)', 'if (zprava.length < MAX_ZNAKU)'),
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/reset-tree/index.ts', 'replace', '    if (!prof?.is_tester) return', '    if (!user.email) return json({ error: "x" }, 403);\n    if (!prof?.is_tester) return'),
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!prompt && mode !== "resave"', 'if (mode === "free" + "bie") return json({ ok: 1 });\n    if (!prompt && mode !== "resave"'),
 ('chyti', 'verify_mapa_ochran.js', 'supabase/functions/proti-nova/index.ts', 'create', '', 'serve(async (req) => new Response("x"));\n'),
 # ㊏ nic před přihlášením: dnešní chyba (stín před bránou) · zápis před bránou · rate limit podle IP před bránou smí
 ('chyti', 'verify_nic_pred_prihlasenim.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!userId) return json({ error: "unauthorized" }, 401);', 'zapisStin({}); ' + 'if (!userId) return json({ error: "unauthorized" }, 401);'),   # 2026-11-02: stinPorovnej → zapisStin (F3a)
 ('chyti', 'verify_nic_pred_prihlasenim.js', 'supabase/functions/delete-account/index.ts', 'replace', '    if (authErr || !user) return json({ error: "Invalid session" }, 401);', '    await sb.from("bug_reports").insert({ x: 1 });\n    if (authErr || !user) return json({ error: "Invalid session" }, 401);'),
 ('nesmi', 'verify_nic_pred_prihlasenim.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!userId) return json({ error: "unauthorized" }, 401);', 'await sb().rpc("check_rate_limit", { p_key: "x" }); ' + 'if (!userId) return json({ error: "unauthorized" }, 401);'),
 # ㊐ Google Play bez nákupu (2026-10-21, CODE-read): značka AGNDOFA zase s odkazem · nápověda bez větve Play · okno cesty jako na webu
 ('chyti', 'verify_play_bez_nakupu.js', 'v2/runar-app.js', 'replace', "if (_ig) { _ig.style.display = (!_play && ", "if (_ig) { _ig.style.display = ("),   # 2026-10-28: Instagram v menu i v Play (dřív útok na značku RÚNAR → web; značka od 228c8f1c vede domů v appce)
 ('chyti', 'verify_play_bez_nakupu.js', 'v2/runar-help.html', 'regex', r'(<body[^>]*>)', r'\g<1><p><a href="https://agndofa.my' + 'shopify.com/">Shop</a></p>'),
 ('nesmi', 'verify_play_bez_nakupu.js', 'v2/runar-help.html', 'regex', r'(<body[^>]*>)', r'\g<1><p><a href="https://therunekeeper' + '.com/kort/">Rúnakort</a></p>'),
 ('chyti', 'verify_play_bez_nakupu.js', 'v2/runar-app.js', 'replace', "if (src === 'play') return 'play';", "if (src === 'play') return 'web';"),
('chyti', 'verify_ritual_hlas.js', 'v2/runar-translations.js', 'replace', 'and think about what is on your heart. When', 'and think about what is in your heart. When'),   # 2026-10-28: text rituálu změněný bez nové nahrávky
('chyti', 'verify_hlas_rezie.js', 'supabase/functions/_shared/voice_direction.ts', 'replace', '  return bezZnacek(znackovany) === bezZnacek(puvodni);', '  return true;'),   # 2026-10-29: pojistka značek vypnutá — model by smel změnit slovo
('chyti', 'verify_hlas_rezie.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'text: recText,', 'text,'),   # 2026-10-29: proxy pošle do ElevenLabs syrový text místo připraveného
 ('chyti', 'verify_play_bez_nakupu.js', 'v2/runar-help.html', 'regex', r'(<body[^>]*>)', r'\g<1><p><a href="https://www.insta' + 'gram.com/runartherunekeeper/">Instagram</a></p>'),   # 2026-10-27: Instagram = nepřímá cesta k nákupu
 # ㊑ web × appka (2026-10-21, CODE-read): dnešní chyba (web znovu deklaruje jméno z configu) · appka přejmenuje funkci, kterou web volá
 ('chyti', 'verify_web_appka_jmena.js', 'web/site/web.js', 'replace', "var RUNAR_APP_URL = ", "var RUNAR_HOME_URL = 'x';\nvar RUNAR_APP_URL = "),
 ('chyti', 'verify_web_appka_jmena.js', 'v2/runar-utils.js', 'replace', 'function kamenUctuSvg(', 'function kamenUctuSvgX('),
 # ㊖ hlavičky webu (2026-10-27, CODE-web): stránka bez ikony · veřejný landing bez og:image · rozbitý místní odkaz ·
 #   komentář s falešnou značkou a odkazem kontrolu nezastaví (čte stránku bez komentářů)
 ('chyti', 'verify_web_hlavicky.js', 'web/site/ferdin/index.html', 'replace', '<link rel="icon" ', '<link rel="x-icon" '),
 ('chyti', 'verify_web_hlavicky.js', 'web/site/index.html', 'replace', '<meta property="og:image" ', '<meta property="og:imageX" '),
 ('chyti', 'verify_web_hlavicky.js', 'web/site/heim/index.html', 'replace', 'href="../ferdin/"', 'href="../ferdinX/"'),
 ('nesmi', 'verify_web_hlavicky.js', 'web/site/kort/index.html', 'replace', '<title>', '<!-- <meta data-meta="neni_klic" content=""> <a href="nikam/"> -->\n<title>'),
 # ㊒ bez Supabase Storage (2026-10-22, CODE-read): portrét zpět ze Storage v appce · obrázek ze Storage ve webu
 ('chyti', 'verify_bez_storage.js', 'v2/runar-reader.html', 'regex', r'src="img/runar-portrait\.webp"', 'src="https://x.supabase.co/storage/v1/object/' + 'public/runar-images/Runar_portrait.png"'),
 ('chyti', 'verify_bez_storage.js', 'web/site/heim/index.html', 'regex', r'(<body[^>]*>)', r'\g<1><img src="https://x.supabase.co/storage/v1/object/' + 'public/a.png">'),
    # 2026-10-22 (CODE-tune): řádek builderu bez _kus — anatomie ho nesmí tiše vynechat (oblast v jedné runě)
    ('chyti', 'verify_anatomie_promptu.js', 'v2/runar-character.js', 'replace',
     "_kus('AREA', 'area + face draw', 'whole (where the image lands)', u.area ? _domainContext(u.area, lang, areaFace) : '')",
     "u.area ? _domainContext(u.area, lang, areaFace) : ''"),
 # ㊔ appka na telefonu (2026-10-22, CODE-read; ㊓ = anatomie promptu): tlačítko širší než telefon (dřív slepé: oříznutí v kartě + innerWidth po oddálení)
 ('chyti', 'verify_telefon.js', 'v2/runar-reader.css', 'append', '', '\n#begin-btn{min-width:520px}\n'),
 ('chyti', 'verify_telefon.js', 'v2/runar-privacy.html', 'replace', 'color:var(--white);width:32%;line-height:1.7;}', 'color:var(--white);white-space:nowrap;}'),   # tabulka zásad přetéká na počítači (2026-12-24)
 # přehrávač, světlo na proužku (CODE-tune 2026-12-31): posun nehne zvukem · posun v pauze · ťuknutí v klidu · po dohrání se nevrátí do klidu
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', '    S.p = nq; a.currentTime = Math.min(nq * dl, Math.max(0, dl - 0.05));', '    S.p = nq;'),
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "    ztlaceno = S.stav === 'klid';", "    ztlaceno = false;"),
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "  function naTah(e) { if (S.tah) posun(qZBodu(e)); }", "  function naTah(e) {}"),
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "  function naKonec() { stav('klid'); a.currentTime = 0; }", "  function naKonec() {}"),
 ('chyti', 'verify_telefon.js', 'v2/runar-app.js', 'replace', '  if (activeAppTab !== tab) svickaZtisVse();', '  if (false) svickaZtisVse();'),   # hlas mluví dál po přepnutí záložky
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', 'ztisOstatni(); zamcena();', 'ztisOstatni();'),   # zamčená obrazovka bez názvu a ovládání
 # runa na zamčené obrazovce (owner 2026-10-30 „6. ok“) · papír (owner 2026-10-30): ťuknutí vedle ho nestáhne · nota ho nerozvine
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "    var obr = runa ? _svickaObrazRuny(runa,", "    var obr = false ? _svickaObrazRuny(runa,"),
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', ' .navod-ote #br-btn{display:none;}', ''),   # hlášení zase přes šipku návodu
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.html', 'replace', ' id="navod-clona" onclick="navodZavri()"', ' id="navod-clona"'),   # ťuknutí vedle panel návodu nezavře
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "function navodSlovo() { if (navodOtevreny()) navodZavri(); else navodOtevri('guide'); }", "function navodSlovo() { navodOtevri('guide'); }"),   # slovo panel nezavře
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "    e.preventDefault(); e.stopPropagation(); navodZavri();\n", "    navodZavri();\n"),   # ťuknutí do lišty zároveň otevře nabídku
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "box.style.minHeight = v + 'px';", ""),   # šipky při listování uskakují
 ('chyti', 'verify_telefon.js', 'v2/runar-app.js', 'replace', "  if (k === 'ritual' && k !== _navod.zal) _kadidlo();", ""),   # kadidlo nekouří
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "    ztis: function () { if (!a.paused) a.pause(); },", "    ztis: function () { if (a.currentTime) a.pause(); },"),   # hlas začne mluvit až po odchodu
 ('chyti', 'verify_telefon.js', 'v2/runar-app.js', 'replace', "  if (k !== _navod.zal) svickaZtis(_NAVOD_HLAS[_navod.zal]);", ""),   # po přepnutí záložky hlas mluví dál
 # čekání na hlas: nota nedýchá · po příchodu hlasu nezačne
 ('chyti', 'verify_telefon.js', 'v2/runar-reader.css', 'replace', '.svp.tvori .svp-nota svg,.nota-misto.tvori .nota-cara svg{animation:notaCeka 1.5s ease-in-out infinite;}', ''),
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "navodOtevreny())) stav('klid'); else hraj();", "navodOtevreny())) stav('klid'); else stav('klid');"),   # hlas po příchodu nezačne
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "    if (S.zavreno || jiny", "    if (jiny"),   # křížek při čekání: hlas stejně začne
 ('chyti', 'verify_telefon.js', 'v2/runar-svicka.js', 'replace', "stav('klid'); a.pause(); if (a.currentTime)", "stav('klid'); if (a.currentTime)"),   # křížek hlas nezastaví
 # hlas návodu „How a reading works“ (owner 2026-10-30): nahrávka bez hostitele v appce · návod změněný bez nové nahrávky
 ('chyti', 'verify_telefon.js', 'v2/runar-app.js', 'replace', "{ prefix: 'nav', host: 'guide-voice',", "{ prefix: 'nav', host: 'guide-voice-x',"),
 ('chyti', 'verify_telefon.js', 'v2/runar-reader.css', 'replace', ".kadidlo{height:34px;", ".kadidlo{height:34px;text-align:left;"),   # kadidlo nestojí uprostřed nad textem
 ('chyti', 'verify_telefon.js', 'v2/runar-config.js', 'replace', 'strany: [0, 12.82, 25.06, 44.92, 63.64]', 'strany: [0, 12.82, 60.06, 61.92, 63.64]'),   # hlas neotočí stránku, kde má
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', '_histSrovnej(h || !!_oknoZpet());', '_histSrovnej(h);'),   # zpět v telefonu odejde ze čtení místo zavření panelu
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', 'if (q.d > l.offsetHeight * .32 ||', 'if (q.d > 20 ||'),   # panel zavře i drobné odsunutí
 # 2026-12-30 (CODE-tune): význam runy — jedna scéna všude, slova se vejdou
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-rune-popup.js', 'replace', '      if (m > 0.999) break;', '      break;'),   # písmo se nezmenší a slova přetečou
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reader.css', 'replace', 'font-size:calc(var(--read-size) * .94);line-height:1.4;', 'font-size:calc(var(--read-size) * .94);line-height:1.7;'),   # řádkování jiné, než s jakým počítá výpočet
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reader.css', 'replace', '.vyz-ote .rlbl-glyph{opacity:0;pointer-events:none;}', ''),   # ostatní kameny zůstanou pod slovy
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-pohyb.js', 'replace', '&& vyznamOtevreny()) return vyznamZavri;', '&& false) return vyznamZavri;'),   # ‹ BACK odejde ze čtení místo zavření významu
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reading.js', 'replace', "if (lbl.querySelector('.vyz-ote')) vyznamZavri(); ", ''),   # hlas běží a význam drží přes tvar
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-rune-popup.js', 'replace', "      document.body.classList.add('knows-rune');", ''),   # rada a světlo neskončí
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-journal.js', 'replace', "runaTemaHtml(z.runy[0]) + '</div>'", "runeSvg(z.runy[0]) + '</div>'"),   # v deníku na runu nejde ťuknout
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-rune-popup.js', 'replace', 'if (!svitilo) { slovo.classList.add(\'on\'); applyKwHl(slovo); }', ''),   # slovo životní runy nic nerozsvítí
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reader.css', 'replace', '.vt-kriz{grid-template-columns:repeat(3,var(--vt-c));grid-auto-rows:var(--vt-r);}', '.vt-kriz{grid-template-columns:repeat(3,var(--vt-c));grid-auto-rows:var(--vt-c);}'),   # kameny výkladu přes sebe
 ('chyti', 'verify_ritual_hlas.js', 'v2/runar-translations.js', 'replace', "'Segðu mér hvað þú leitar að. Þá veit ég hvernig ég á að tala.'", "'Segðu mér hvað þú leitar að. Þá veit ég hvernig ég tala.'"),
 # verify_onclick_funkce.js (CODE-read 2026-10-22): přejmenovaná funkce v onclick v HTML · v šabloně v JS · metoda po tečce není funkce appky
 ('chyti', 'verify_onclick_funkce.js', 'v2/runar-reader.html', 'replace', 'onclick="treeZoomAll()"', 'onclick="treeZoomVse()"'),
 ('chyti', 'verify_onclick_funkce.js', 'v2/runar-svicka.js', 'replace', 'onclick="svickaTuk(', 'onclick="svickaTukX('),
 ('nesmi', 'verify_onclick_funkce.js', 'v2/runar-reader.html', 'replace', 'onclick="treeZoomAll()"', 'onclick="event.stopPropagation(); treeZoomAll()"'),
 # ㊙ stránky run na webu (CODE-web 2026-11-02): ruční úprava vygenerované stránky · špatná adresa v sitemapě → FAIL; změněný text runy
 # v appce → jen ⚠, exit 0 (text mění tune, web nasazuje web — kontrola nesmí zastavit cizí push)
 ('chyti', 'verify_web_runy.py', 'web/site/runir/fehu/index.html', 'replace', '<h1 class="w-h1">FEHU</h1>', '<h1 class="w-h1">FEHU!</h1>'),
 ('chyti', 'verify_web_runy.py', 'web/site/runir/fehu/index.html', 'replace', '· zdroj ', '· zdroj 0'),   # ruční úprava na zastaralé stránce (2027-01-01 prošla jako ⚠)
 ('chyti', 'verify_web_runy.py', 'web/site/sitemap.xml', 'replace', '<loc>https://therunekeeper.com/runir/fehu/</loc>', '<loc>https://therunekeeper.com/runir/fehuX/</loc>'),
 ('nesmi', 'verify_web_runy.py', 'v2/runar-translations.js', 'replace', 'Fehu is value that moves.', 'Fehu is value that flows.'),
 # strukturovaná data úvodní stránky (CODE-web 2026-12-22): ruční úprava · blok zmizel → FAIL; jiný Instagram v configu → jen ⚠
 ('chyti', 'verify_web_runy.py', 'web/site/index.html', 'replace', '"name":"Agndofa ehf."', '"name":"Agndofa"'),
 ('chyti', 'verify_web_runy.py', 'web/site/index.html', 'replace', 'type="application/ld+json"', 'type="text/plain"'),
 ('nesmi', 'verify_web_runy.py', 'v2/runar-config.js', 'replace', 'instagram.com/runartherunekeeper/', 'instagram.com/runar.keeper/'),
 # ㊝ ukládání dokumentů (CODE-tune 2026-11-28): nový zdroj bez hlavičky · nový lab bez README · soukromá složka vypadla z .gitignore
 ('chyti', 'verify_ulozeni.js', 'docs/zdroje/2099-12-30-gpt-protipriklad.md', 'create', '', '# text od GPT bez hlavičky\n'),
 ('chyti', 'verify_ulozeni.js', 'docs/eval/2099-12-30-protipriklad/poznamky.md', 'create', '', '# lab bez README\n'),
 ('chyti', 'verify_ulozeni.js', '.gitignore', 'regex', r'(?m)^soukrome/\r?\n', ''),   # regex: v čisté kopii má .gitignore konce řádků CRLF
 ('nesmi', 'verify_ulozeni.js', 'docs/zdroje/2099-12-30-gemini-protipriklad.md', 'create', '', '# x\nZdroj: Gemini\nDatum: 2099-12-30\nVyužito: zatím nic\n'),
# 2026-12-16 (CODE-tune): nový dokument mimo povolená místa (kořenový RUNAR_*.md, nová složka v docs/); karta v rozcestníku projde
('chyti', 'verify_ulozeni.js', 'RUNAR_PROTIPRIKLAD_NOVY.md', 'create', '', '# nové téma vedle kostry\n'),
('chyti', 'verify_ulozeni.js', 'docs/spready-protipriklad/plan.md', 'create', '', '# plán mimo kostru\n'),
('nesmi', 'verify_ulozeni.js', 'docs/runy/protipriklad.md', 'create', '', '# Rune entry\n'),
 # ㊞ jedna definice na pojem (CODE-read 2026-12-13): jiná definice v kánonu, smazaný blok, druhý blok; popření projít musí
 ('chyti', 'verify_definice.js', 'RUNAR_POPISY_RUN.md', 'append', '', '\nRúnar dělá tradiční výklad run.\n'),
 # 2026-12-16 (CODE-tune): vlastník definice druh-cteni je karta kostra/runar.md (přestavba) — útok na smazaný blok míří tam
 ('chyti', 'verify_definice.js', 'kostra/runar.md', 'replace', '<!-- /defin' + 'ice -->', ''),
 ('chyti', 'verify_definice.js', 'memory/working-style.md', 'append', '', '\n<!-- defin' + 'ice:druh-cteni -->\n'),
 ('obchazka', 'verify_definice.js', 'web/site/index.html', 'append', '', '\n<p>An authentic rune reading.</p>\n'),
 ('nesmi', 'verify_definice.js', 'RUNAR_POPISY_RUN.md', 'append', '', '\nRúnar nedělá tradiční výklad run.\n'),
 # 2026-12-13 (CODE-read): omezení volného čtení vydávané za omezení tarifu (owner: „s kreditem ma vsechny oblasti“)
 ('chyti', 'verify_definice.js', 'RUNAR_SPREADY.md', 'append', '', '\nRune Seeker má na výběr jen 3 z 8 oblastí.\n'),
 # 2026-12-13 (CODE-read): ✦ ve výkladech vydávaná za odebranou podle starého záznamu (owner: „myslanka je ve vsech ctenich uz dlouho“)
 ('chyti', 'verify_definice.js', 'RUNAR_DESIGN.md', 'append', '', '\nMyšlenka ✦ je od 3. 12. ze všech výkladů pryč.\n'),
 # 2026-12-17 (CODE-read, H187): kontrola čte i karty V4 a zná definici „Who gets what“ — v rozcestníku V4 zůstalo po opravě H183 „✦ (Rune Seeker)“
 ('chyti', 'verify_definice.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md', 'append', '', '\nThe thought ✦ is for everyone, from Standard also the Mirror.\n'),
 ('nesmi', 'verify_definice.js', 'docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md', 'append', '', '\nFor Standard the Mirror never comes after ✦.\n'),
 # tatáž kontrola ve zprávě ownerovi (Stop-hook, pravidlo 11) — vypnutá musí padnout
 # 2026-12-17 (CODE-tune, 8a780beb): přihlášení jinou cestou musí čekající kód smazat — bez toho kontrola padne
 # přihlášení drží (CODE-tune 2026-12-25): účet až po odpovědi serveru · 429 zase smaže relaci · úvodní obrazovka hned pryč · chyby z kořene
 # adresy cizí → musí spadnout; komentář navíc nesmí
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-app.js', 'replace', '  currentUser = _ulozenyUcet();', '  currentUser = null;'),
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-app.js', 'replace', 'r.status === 429 || ', ''),
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-reader.html', 'replace', 'MAX = 9000', 'MAX = 0'),
 # 2026-12-25 (CODE-tune): účet z telefonu se nepoužije / po odhlášení zůstane / tlačítko runy dne zase čeká na server
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-app.js', 'replace', '  _ucetZTelefonu();', ''),
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-app.js', 'replace', '  try { localStorage.removeItem(UCET_KLIC); } catch (e) {}', ''),
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-runa-dne.js', 'replace', "if (!_rodVidet()) return _rodVid('rod', false);", "if (!_rodSmi()) return _rodVid('rod', false);"),
 ('chyti', 'verify_prihlaseni_drzi.js', 'v2/runar-client-errors.js', 'replace', 'if (u.origin !== location.origin) return null;', 'if (u.pathname.indexOf("/v2/") < 0) return null;'),
 ('nesmi', 'verify_prihlaseni_drzi.js', 'v2/runar-app.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 ('chyti', 'verify_sw_shell.js', 'v2/manifest.json', 'replace', 'icons/runar-ikona-512.png', 'icons/web-app-manifest-512x512.png'),
 ('chyti', 'verify_prihlaseni_kodem.js', 'v2/runar-auth.js', 'replace', "if (user) { _authCodeEmail = ''; _kodSmaz(); return; }", 'if (user) { return; }'),
 ('chyti', 'verify_hooky_claude.py', 'hooks/claude/runar-zprava-check.py', 'replace', 'if rx.search(radek) and not NEG.search(radek)', 'if False and rx.search(radek)'),
 # 2026-12-19 (CODE-tune): časy hlasu — appka nesmí vzít časy, když počet slov nesedí na čtení (zlato by skočilo ke špatné runě)
 ('chyti', 'verify_casy_hlasu.js', 'v2/runar-reading.js', 'replace', 'if (n === c.length) return', 'return'),
 # 2026-12-20 (CODE-read): vlastník souboru a stav lane — přejmenovaná cesta v mapě, soubor stavu bez oddílu, stav bez data
 ('chyti', 'verify_lane.py', 'scripts/utils/lane_mapa.json', 'replace', '"cesta": "RUNAR_SPREADY.md"', '"cesta": "RUNAR_SPREADY_X.md"'),
 ('chyti', 'verify_lane.py', 'docs/stav/CODE-read.md', 'replace', '## Pozor na', '## Jiné'),
 ('chyti', 'verify_lane.py', 'docs/stav/CODE-read.md', 'replace', '**Aktualizováno:**', '**Upraveno:**'),
 # 2026-12-20 (CODE-tune): nová položka v BACKLOGu bez přeskládaného přehledu musí padnout (backlog_prehled.js --over)
 ('chyti', 'verify_backlog_prehled.js', 'RUNAR_BACKLOG.md', 'append', '', '\n- [ ] **Nová položka bez přehledu** CODE-tune 2026-12-20\n'),
 # 2026-12-26 údržba: resave jen textu s podpisem serveru, brzda hlasu před placenou režií i po ní
 ('chyti', 'verify_monthly_limits.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '    if (stop2) return stop2;', ''),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!(await overServer(journal.podpis, userId, textUlozeni(journal, psano))))', 'if (!journal.podpis)'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/_shared/voice_ticket.ts', 'replace', 'return "runar-resave " + kam + " " + String(text ?? "");', 'return String(text ?? "");'),
 ('chyti', 'verify_hlas_ke_cteni.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '    const stop1 = await zastav(text.length);', '    const stop1 = null;'),
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-utils.js', 'replace', 'model_text: r.model_text, podpis: r.podpis }', 'model_text: r.model_text }'),
 # 2026-12-27 zkouška odolnosti: každý útok otevře jednu z cest, které tehdy vedly kolem ochran serveru
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'sv = { chyba: "compose_failed" }; ', ''),
 # 2026-12-31 (H351): text runy dne od modelu by šel k člověku i s popisem runy
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'text = cast.text;', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', '.or(\'life_rune_text.is.null,life_rune_text.eq.""\')', '.is("life_rune_text", null)'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (uz) return json({ text', 'if (false) return json({ text'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'const journal = stropDeniku(journalVstup);', 'const journal = journalVstup;'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', 'if (!ucetSmi)', 'if (false)'),
 # 2026-12-29: souběh rituálů a Asků, pád serveru, prázdná odpověď v účtu, selhaný hlas; ztracená odpověď v appce; deník přes tisíc čtení
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!isRuneDay) { const stuj = await vezmiZamek(); if (stuj) return stuj; }', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (mode === "ask") { const stuj = await vezmiZamek(); if (stuj) return stuj; }', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (kdo) logOps("model_error", { stage: "exception"', 'if (false) logOps("model_error", { stage: "exception"'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (sol && !sol.text && sol.usage) await', 'if (false) await'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '    if (vrat) try {', '    if (false) try {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'hlasChyba("elevenlabs", elRes.status);', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', '.eq("used_at", gift.used_at).select();', '.select();'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', 'if (gift.used_by !== userId || !(kdy > KNIHA_OD)) return "used";', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', '  if (Date.now() - kdy < BEH_MS) return "running";', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/client-error/index.ts', 'replace', '  "https://app.therunekeeper.com",', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/_shared/stranky.ts', 'replace', '    data.push(...r.data);', '    data.push(...r.data); return { data, error: null };'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/inactive-accounts/index.ts', 'replace', 'if (z || rozhodni(ucet, null, ted) !== "none") {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/inactive-accounts/index.ts', 'replace', 'if (cpErr || !cp) {', 'if (cpErr) {'),
 ('chyti', 'verify_ops_souhrn.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', '  chybHlasuZaHodinu: 2,', '  chybHlasuZaHodinu: 20,'),
 ('chyti', 'verify_ops_souhrn.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', '(h.chybZprav60 ?? 0) > 0 ?', 'false ?'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/send-line/index.ts', 'replace', '    }).catch((e) => {', '    }).then((x) => x, undefined && ((e: Error) => {}) || undefined); ((e: unknown) => {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/send-line/index.ts', 'replace', '  if (!poslano) {', '  if (false) {'),
 # 2026-12-29: nová verze appky (jeden celek, bez signálu, převzetí okna) a odchod účtu (odhlášení, upozornění, QR karta, runa dne)
 ('chyti', 'verify_sw_shell.js', 'v2/sw.js', 'replace', "  './runar-help.html',", ''),
 ('chyti', 'verify_sw_shell.js', 'hosting/src/index.ts', 'replace', 'cely.status === 404 && request.method', 'false && request.method'),   # překlep v adrese = prázdná stránka
 ('chyti', 'verify_sw_shell.js', 'hosting/src/index.ts', 'replace', ' && request.headers.get("Sec-Fetch-Mode") === "navigate"', ''),   # chybějící soubor by se tvářil jako stránka
 ('chyti', 'verify_sw_shell.js', 'v2/sw.js', 'replace', '.then(oknaNactena)', ''),
 ('chyti', 'verify_sw_shell.js', 'v2/sw.js', 'replace', '  setTimeout(hotovo, 5000);', ''),
 ('chyti', 'verify_verze_hlaseni.js', 'v2/sw.js', 'replace', 'JS_SHELL.includes(soubor)', "JS_SHELL.includes(soubor) && !soubor.endsWith('.html')"),   # HTML zase ze sítě
 ('chyti', 'verify_verze_hlaseni.js', 'v2/sw.js', 'replace', "url.pathname === koren ? new URL('runar-reader.html', self.registration.scope).href : e.request", 'e.request'),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-auth.js', 'replace', "  if (typeof _rodPushOdhlas === 'function') await _rodPushOdhlas();", ''),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-auth.js', 'replace', "sb.auth.signOut({ scope: 'local' })", "sb.auth.signOut()"),   # SIGN OUT odhlásí i ostatní zařízení
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-auth.js', 'replace', '  try { localStorage.removeItem(sb.auth.storageKey); } catch (e) {}', ''),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-auth.js', 'replace', "window.addEventListener('hashchange', _kortZAdresy);", ''),
 ('chyti', 'verify_cile_utoku.py', 'v2/runar-runa-dne.js', 'replace', '    if (jiny()) return;', '    if (jiny()) { return; }'),   # přepsaný řádek, na který míří útok
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-runa-dne.js', 'replace', '    if (jiny()) return;', ''),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-runa-dne.js', 'replace', "_rodUkaz(res.rune || r.n, res.text, L, den); if (L === lang) stream('rod-cteni'); _rodJazyk();", '_rodUkaz(res.rune || r.n, res.text, lang, den);'),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-runa-dne.js', 'replace', 'return muj || chyba ? true : null;', 'return true;'),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-app.js', 'replace', 'if (prevUser && currentUser && prevUser.id !== currentUser.id)', 'if (false)'),
 ('chyti', 'verify_odchod_uctu.js', 'v2/runar-tree.js', 'replace', '  _lifeRuneLang = L;', '  _lifeRuneLang = lang;'),
 ('nesmi', 'verify_odchod_uctu.js', 'v2/runar-auth.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 # 2026-12-30 (CODE-tune): výpadek databáze, ztracená odpověď, useknutý model a hlídač, který přestal běžet — každá oprava zvlášť zrušená
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', '.lte("at", new Date(kdy + BEH_MS).toISOString())', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', 'if (creditErr && !creditErr.code) {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', 'if (rlErr) {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/redeem-code/index.ts', 'replace', 'if (ucErr) {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (rlErr) {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', 'if (rlErr) {', 'if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/_shared/prihlaseni.ts', 'replace', 'return !!e && ', 'return false && '),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/send-line/index.ts', 'replace', 'if (!user && prihlaseniNejde(uErr))', 'if (false)'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/delete-account/index.ts', 'replace', 'await sb.from("push_subscriptions").delete().eq("user_id", user.id);', 'await Promise.resolve({ error: null as any });'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/_shared/smaz_ucet.ts', 'replace', '.update({ reading_id: null }).eq("user_id", id);', '.update({ reading_id: null }).eq("user_id", "");'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/list-readings/index.ts', 'replace', 'who[r.user_id] && !who[r.user_id].opt_out', '!who[r.user_id]?.opt_out'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/list-readings/index.ts', 'replace', 'if (pErr) return', 'if (false) return'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/list-reports/index.ts', 'replace', 'total: count ?? (data || []).length', 'total: (data || []).length'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/_shared/stranky.ts', 'replace', '    data.push(...r.data);', '    data.push(...r.data); return { data, error: null };'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (!user && prihlaseniNejde(uErr))', 'if (false)'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', '    if (profilNejde) {', '    if (false) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (error) { selhal("credit", error); return null; }', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (error) selhal("free", error);', ''),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'if (sol?.text && rozbitaOdpoved(sol.text)) {', 'if (false && sol) {'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'replace', 'const rozbita = !!text && rozbitaOdpoved(text);', 'const rozbita = false;'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/ops-watch/index.ts', 'replace', 'otevrene: stavy(h), kontrola,', 'otevrene: await nactiStavy(db), kontrola,'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/ops-watch/index.ts', 'replace', 'if (zbylo && o.el_history)', 'if (false)'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/ops-watch/index.ts', 'replace', 'upsert({ key: "check", state: "ok"', 'upsert({ key: "chek", state: "ok"'),
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/_shared/ops_souhrn.ts', 'replace', 'if (kontrolaStoji) potreba.push(', 'if (false) potreba.push('),
 ('chyti', 'verify_el_historie.js', 'supabase/functions/_shared/el_history.ts', 'replace', 'console.warn("EL history retry: " + (e as Error).message); zbyva++;', 'throw e;'),
 # 2026-12-30 (CODE-tune): administrace ukládá pod správné jméno a neúspěch přizná — každá oprava zvlášť zrušená
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', 'JSON.stringify({ text: teachText, lang: pro.lang })', 'JSON.stringify({ text: teachText, lang: lang })'),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', 'rune_name:  pro.rune.n,', 'rune_name:  teachRune.n,'),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', 'const teachBlob = await hlasBlob(data.audio_url);', 'const teachBlob = await fetch(data.audio_url).then(r => r.blob());'),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', '    teachVersion = null;   // další uložení si vezme další číslo', ''),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', "catch (e) { setSt('st-corr', 'Not saved: ' + (e.message || e) + ' — try again.', 'err'); return; }", "catch (e) { setSt('st-corr', tUI('st_saved'), 'ok'); }"),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', "const { error } = await sb.from('gift_codes').insert(rows);", "let error = null; for (let i = 0; i < rows.length && !error; i += 100) ({ error } = await sb.from('gift_codes').insert(rows.slice(i, i + 100)));"),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', "setSt('st-gc', error.code ? ", "setSt('st-gc', true ? "),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', '    if (!cast.length) break;', '    if (data.push(...cast) || true) break;'),
 ('chyti', 'verify_administrace.js', 'v2/runar-shrine.html', 'replace', 'margin-bottom:4px;">${escapeHtml(name)}</div>', 'margin-bottom:4px;">${name}</div>'),
 ('chyti', 'verify_administrace.js', 'v2/runar-readings-admin.js', 'replace', 'var muj = ++_dotaz;', 'var muj = _dotaz;'),
 ('chyti', 'verify_administrace.js', 'v2/runar-reports-admin.js', 'replace', 'if (data.total > n)', 'if (false)'),
 ('chyti', 'verify_administrace.js', 'v2/runar-payback-admin.js', 'replace', 'if (r.ok) return r.text();', 'if (r.ok || true) return r.text();'),
 # 2026-12-30 (CODE-tune): cesty kolem čtení ve skutečném prohlížeči — každá oprava zvlášť zrušená musí kontrolu shodit
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', "  if (_spreadMode !== 'single' && _chybiKredity()) _naJednuRunu();", ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', '    if (lang === novy) setLang(puvodni);', ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', '  _showAsk(); _askObnov(cached.log);', '  _showAsk();'),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', '(readerTexts[l] || !lacksCredits(SPREAD_COSTS.single.credits))', 'true'),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', '  svickaZtisVse();   // 2026-12-30: hlas čtení, které mizí, hrál dál nad prázdným formulářem (‹ BACK ho zastavoval)', ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-tree.js', 'replace', '  _lifeRuneBezi = currentUser.id;', ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', "  var mluv = document.getElementById('btn-speak'); if (mluv) mluv.disabled = true;", ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', '      if (_spreadPlny()) return;   // výklad má', '      // výklad má'),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', "    p.setAttribute('aria-pressed', String(label === current && !locked));", ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', "  if (tab === 'runeday') _rodNovyDen();", '  '),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reporter.js', 'replace', '    tl.disabled = posila = true;', ''),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', '  var _jine = function () { return _rtNyni() !== _rt; };', '  var _jine = function () { return false; };'),
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', "  _hlasMisto(_hlasSmi);", "  svickaZaznelo('cap');"),   # po návratu k jazyku hlas nejde pustit
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', "  if (_rt.hlas) {", "  if (false) {"),   # hlas, který dorazil po přepnutí jazyka, se po návratu žádá znovu
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-runa-dne.js', 'replace', "if (!a || _rodText.text !== text) return;", "if (!a) return;"),   # hlas runy dne přes text v druhém jazyce
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-auth.js', 'replace', "  if (typeof volbyPodleUctu === 'function') volbyPodleUctu();", '  '),   # po přihlášení zůstanou volby zamčené
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', '{ _visitorJoin(false); zpetNaFormular(); }', '{ }'),   # karta návštěvníka zůstane po přihlášení
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', 'Object.keys(readerTexts).length && _rtNyni().id) {', 'Object.keys(readerTexts).length) {'),   # přepnutí jazyka smaže zaplacené čtení pro někoho jiného
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', '    if (!chyba || _cteniStranou) return;', '    return;'),   # po chybě jsou vytažené runy pryč
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', 'currentUser && _rtNyni().short && (readerTexts[l]', 'currentUser && (readerTexts[l]'),   # okno mluvit znovu po čtení, které nevzniklo
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', "  document.querySelectorAll('#reader-grid .rb.on').forEach(function (b) { b.classList.remove('on');", "  [].forEach(function (b) { b.classList.remove('on');"),   # runa vybraná pro jiný druh výkladu zůstane zlatá
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', "  if (typeof _syncGridUsed === 'function') _syncGridUsed();", '  '),   # táž runa dvakrát ve výkladu po přepnutí jazyka
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'replace', 'return zbyva !== null && zbyva < c; }', 'return false; }'),   # předplatitel se o vyčerpaném měsíci dozví až po tahu
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', '_volbyKopie(_rtNyni().volby || readerUser || {})', '_volbyKopie(readerUser || {})'),   # Ask mluví o oblasti vybrané až po čtení
 ('chyti', 'verify_cesty_cteni.js', 'v2/runar-reading.js', 'replace', '(_rtQ.pokus && _rtQ.pokus.q === q) ? _rtQ.pokus.id : _uuid()', '_uuid()'),   # opakovaný Ask má nové číslo
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-app.js', 'replace', '  od = Date.now();   // čeká se', '  // čeká se'),   # návrat po půl minutě: jeden dotaz a konec
 ('nesmi', 'verify_cesty_cteni.js', 'v2/runar-app.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 ('chyti', 'verify_el_historie.js', 'supabase/functions/_shared/el_history.ts', 'replace', 'pol.find((p) => p?.request_id === req)', 'pol[0]'),
 ('chyti', 'verify_el_historie.js', 'supabase/functions/_shared/el_history.ts', 'replace', 'if (!r.ok) {', 'if (false) {'),
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-app.js', 'replace', "if (_odeslano && mode !== 'resave') {", 'if (false) {'),
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-utils.js', 'replace', 'if (!x.podpis || x.odmitnuto >= PEND_ODMITNUTI)', 'if (false)'),   # odmítnutá položka se posílá navždy
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-utils.js', 'replace', "else if (res && res.error === 'unsigned')", 'else if (res && res.error)'),   # výpadek zahodí neuložené čtení
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-app.js', 'replace', ".eq('id', id).eq('user_id', uid).maybeSingle();", ".eq('id', id).maybeSingle();"),
 ('chyti', 'verify_fronta_ucet.js', 'v2/runar-app.js', 'replace', 'return x && x.id === journal.ask_entry_id;', 'return x;'),
 ('chyti', 'verify_denik.js', 'v2/runar-journal.js', 'replace', 'if ((s.data || []).length < _J_STRANKA) return', 'if (true) return'),
 # 2026-12-27 (W-17, W-18, pozadí čtení): ztmavení, tlačítko u okraje, podklad čtení, podklad tvaru v klidu, „?“ bez účinku
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "g.classList.toggle('vybrano', ", "g.classList.toggle('vybrana', "),
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', '.lze-cist ~ #btn-speak{position:sticky;', '.lze-cist ~ #btn-speak{'),
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', '.layer1{margin-bottom:16px;}', '.layer1{background:#0a0e18;margin-bottom:16px;}'),
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', '.vt-lepi.vt-drzi{', '.vt-lepi{'),
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "cell.setAttribute('aria-disabled', 'true'); ", ''),   # zamčená runa bez stavu pro čtečku
 # 2026-12-30 (CODE-tune, T-46): tvar výkladu nahoře jen za hlasu, text po hlasu neuskočí, ťuknutí nesvítí ve skrytém čtení
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reader.css', 'replace', '.vt-lepi.vt-bezi{position:sticky;', '.vt-lepi{position:sticky;'),
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reading.js', 'replace', "_vtBezi(!a.paused);", "_vtBezi(true);"),
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reading.js', 'replace', '  if (a.paused && !a.currentTime) { _vtKonec(); return; }', '  if (a.paused && !a.currentTime) return;'),   # tvar výkladu po křížku zůstane zmenšený
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', ' && rodic.scrollTop > 2);', ');'),   # podklad v návodu svítí i bez rolování
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-reading.js', 'replace', 'window.scrollBy(0, l.offsetHeight - v0);', ''),
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-rune-popup.js', 'replace', 'function (s) { return s.getClientRects().length; }', 'function (s) { return true; }'),
 ('chyti', 'verify_vyznam_runy.js', 'v2/runar-utils.js', 'replace', 'p.hidden = !o;', ''),   # původ životní runy se neotevře
 # 2026-12-30: panel zavřený těsně po obnovení krokem zpět zrušil načtení nové verze (nactiZnovu)
 ('chyti', 'verify_neztratit.js', 'v2/runar-pohyb.js', 'replace', '  if (_hist.uklid || _hist.odchod) return;', '  if (_hist.uklid) return;'),
 # 2027-01-01: čekání na text s taženým kamenem a los runy dne (W-57, W-58)
 ('chyti', 'verify_cekani.js', 'v2/runar-utils.js', 'replace', '/^[a-z]$/i.test(k)', '/[a-z]/i.test(k)'),   # u pěti run jde světlo po vnitřní čáře rámu
 ('chyti', 'verify_cekani.js', 'v2/runar-utils.js', 'replace', "(o.ceka ? obehHtml(r) : ", "("),   # kámen bez světla
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  if (l && c) { l.after(c); c.style.display = 'block'; }", "  if (l && c) { l.before(c); c.style.display = 'block'; }"),   # čekání nad kamenem: s textem poskočí
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  if (_hdr) _hdr.ceka = false;\n", ''),   # text je tu a světlo dál obíhá
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', "  if (l) { l.innerHTML = ''; l.classList.remove('vt-lepi'); }", ''),   # text nepřišel a kámen zůstal
 ('chyti', 'verify_cekani.js', 'v2/runar-reading.js', 'replace', 'horseshoe: [0, 1, 2, 3, 4, 5, 6]', 'horseshoe: [0, 1, 2, 3, 4, 5, 5]'),   # jeden kámen světlo vynechá
 ('chyti', 'verify_cekani.js', 'v2/runar-app.js', 'replace', "function () { o.remove(); });", "function () {});"),   # světlo v mřížce zůstane
 ('chyti', 'verify_cekani.js', 'v2/runar-reader.css', 'replace', 'aspect-ratio:72/88;transform:scale(1.32);}   /* leží', 'aspect-ratio:72/88;}   /* leží'),   # světlo vedle zvětšeného kamene
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "return volne.length ? volne : kameny;", "return kameny;"),   # padne i nedávná runa
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "return _rodStav === 'tah' && !_rodBezi && kameny[0].isConnected;", "return kameny[0].isConnected;"),   # ťuknutí los nezruší
 ('chyti', 'verify_cekani.js', 'v2/runar-runa-dne.js', 'replace', "runaTemaHtml(_rodCteRunu, { ceka: true })", "runaTemaHtml(_rodCteRunu)"),   # přepnutí jazyka světlo zhasne
 ('chyti', 'verify_cekani.js', 'v2/runar-app.js', 'replace', "  if (bezPohybu()) cekej = [0];\n", ''),   # omezený pohyb: světla běží dál
 ('chyti', 'verify_cekani.js', 'v2/runar-znacka.js', 'replace', "(opts.svetlo ? ", "(false ? "),   # značka bez světla
 ('nesmi', 'verify_cekani.js', 'v2/runar-reader.css', 'replace', '.obeh path{stroke-dasharray:14 200;', '.obeh path{stroke-dasharray:18 200;'),   # délka světla je věc vzhledu
 # 2026-12-31: čára nad textem, na jeho ose, a za hlasu na očích
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', 'max-width:100%;height:50px;margin:0 auto;}', 'max-width:100%;height:50px;}'),   # mimo osu textu
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', 'function () { _notaBlikni(prefix); naNotu(); }', 'naNotu'),   # nota v pruhu po ťuknutí neblikne
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', "  _notaBlikni(prefix);\n", ''),   # nota pod runou po ťuknutí neblikne
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', "  m.classList.toggle('tvori', st.stav === 'tvori');\n", ''),   # nota pod runou při čekání stojí
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.blik .ob{animation:notaObtec', '.blik .ob{animation:notaSvetlo'),   # po vypnutí hlasu světlo notu neobteče
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.nota-misto[aria-pressed=true] svg{animation:notaDech', '.nota-misto.nikdy svg{animation:notaDech'),   # za hlasu dýchá jen nota v pruhu
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.svp.hotov .svp-nota svg{animation:notaBlik .8s ease-out 2;}', ''),   # iPhone hlas nepustí a nota neřekne „ťukni znovu“
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.svp-slova{margin:-9px 0 14px;', '.svp-slova{margin:-9px 0 -20px;'),   # slova v návodu přes text
 # 2026-12-31 (T-56): nota pod runou stojí pořád, přehrávač v pruhu z lišty
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'append', '', '\nhtml[style*="--pruh: 48px"] .nota-misto{visibility:hidden}\n'),   # nota za hlasu zmizí
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', 'height:62px;margin:-8px auto 14px;', 'height:62px;margin:-8px auto -20px;'),   # nota přes text
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.nota-ven .nota-pruh-in{transform:none;}', ''),   # pruh nevyjede
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.nota-pruh-in{height:48px;background:var(--bg);', '.nota-pruh-in{height:48px;'),   # pruh průsvitný
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.svp-cas{position:absolute;right:6px;top:18.5px;', '.svp-cas{position:absolute;right:6px;top:26px;'),   # čas pod čarou
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.appka .app{padding-top:calc(38px + var(--pruh,0px));}', '.appka .app{padding-top:38px;}'),   # pruh zakryje obsah místo posunu
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.html', 'replace', ' onclick="pruhZavri()"', ''),   # křížek nic nedělá
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', "window.scrollTo(0, Math.max(0, y + (ven ? PRUH_VYSKA : -PRUH_VYSKA)));", ";"),   # čtený řádek po dohrání uskočí
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', "    if (!S.tah && delka()) { S.p = Math.min(1, a.currentTime / delka()); kresli(); }", ""),   # světlo stojí
 ('chyti', 'verify_svicka.js', 'v2/runar-svicka.js', 'replace', " if (!a.error) blikni(); }", " }"),   # nepuštěný hlas po ťuknutí beze stopy
 ('chyti', 'verify_svicka.js', 'v2/runar-reader.css', 'replace', '.svp.jede .svp-nota{left:18px;}', ''),   # nota zůstane uprostřed čáry
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', '  if (_rodText.den !== _rodDnes()) return;', ''),   # jazyk po půlnoci spotřebuje dnešní tah
 ('chyti', 'verify_tlacitko_runy.js', 'v2/runar-runa-dne.js', 'replace', '  if (_rodText.den === _rodDnes()) _rodZnam(true);', '  _rodZnam(true);'),   # odpověď po půlnoci = dnes taženo
 # 2026-12-30 (DECISIONS 2026-12-30 (10)): co člověk zadal, mu zůstane a selhání se řekne
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', '  if (_datumUlozeno) return true;', '  return true;'),   # datum se neuloží před textem
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', '  var rune = _lifeRuneHotova() || (hasDob', '  var rune = (hasDob'),   # účet s textem bez data
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', "readerUser.d = drivD; readerUser.m = drivM; readerUser.y = drivY; showToast(t('err_save_failed')); return; }", "showToast(t('err_save_failed')); }"),   # neuložené datum pustí dál
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', "readerUser.d = drivD; readerUser.m = drivM; readerUser.y = drivY; showToast", "showToast"),   # neuložená změna přepíše platné datum
 ('chyti', 'verify_neztratit.js', 'v2/runar-adresa.js', 'replace', "  try { Object.defineProperty(window, jm,", "  try { Object.defineProperty({}, jm,"),   # zakázané ukládání zastaví start
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "  try { localStorage.setItem('runar_lang', l); } catch (e) {}", "  localStorage.setItem('runar_lang', l);"),   # plné úložiště shodí jazyk
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', "  _datumMenim = true;", ""),   # odkaz na změnu data nic neudělá
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', 'if (chyba) { showToast(chyba); updateTreeTab(); }', 'if (chyba) { showToast(chyba); }'),   # selhání bez tlačítka
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', 'if (_novyUcet() && tady && tady !== vDb)', 'if (false)'),   # výchozí oslovení přebije volbu
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '      _nameLoreText  = data.name_lore_text || null;', ''),   # hotový rozbor jména zmizí
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "  svickaStop('coll');   // rozehrávající", "  // rozehrávající"),   # hlas po ‹ BACK
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '    setTimeout(function () { stop.abort(); }, SB_STROP_MS);', ''),   # zaseknutá databáze bez hlášky
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '  if (!profileLoaded && !ucetZnam) {', '  if (false) {'),   # okno se jmény před profilem
 ('chyti', 'verify_neztratit.js', 'v2/runar-auth.js', 'replace', ": _authVypadek(res.error) ? t('auth_offline')", ''),   # výpadek = špatný kód
 ('chyti', 'verify_neztratit.js', 'v2/runar-svicka.js', 'replace', '    if (a.error) a.load();', ''),   # hlas po návratu signálu nehraje
 ('chyti', 'verify_neztratit.js', 'v2/runar-reporter.js', 'replace', 'tl.disabled = (ok || ulozeno) && !dalsi;', 'tl.disabled = false;'),   # hlášení dvakrát
 ('chyti', 'verify_neztratit.js', 'v2/runar-reporter.js', 'replace', "if (kod !== '23505' && /^2[23]/.test(kod))", "if (false)"),   # odmítnuté hlášení se tváří jako uložené
 ('chyti', 'verify_neztratit.js', 'v2/runar-reporter.js', 'replace', "if (!zachyceno) captureContext();", ""),   # klávesnice pošle text z jiné obrazovky
 ('chyti', 'verify_neztratit.js', 'v2/runar-journal.js', 'replace', 'if (novy[c] !== puvod(c)) ', ''),   # obě pole naráz
 ('chyti', 'verify_neztratit.js', 'v2/runar-journal.js', 'replace', '_jUcet = uid; _jRozNacti(uid);', '_jUcet = uid;'),   # rozepsané po obnovení
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', 'ci !== uid) { try { await sub.unsubscribe()', 'false) { try { await sub.unsubscribe()'),   # cizí upozornění
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', 'if (!sub && smi && ci === uid)', 'if (false)'),   # zaniklý odběr
 ('chyti', 'verify_neztratit.js', 'v2/sw.js', 'replace', '        if (await otevriVOkne(okno)) return okno.focus();', ''),   # upozornění načte appku znovu
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', "  if (!_rodMa && !_rodBezi) _rodNacteno = '';", ''),   # nový tah po ztracené odpovědi
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', ' || !_rodJazykZnam()) return;', ') return;'),   # přepis do startovního jazyka
 ('chyti', 'verify_neztratit.js', 'v2/runar-reader.css', 'replace', '.redeem-input{flex:1 1 200px;min-width:0;', '.redeem-input{flex:1 0 320px;'),   # pole na kód přeteče (od 2026-12-31 se řádek zalamuje)
 ('chyti', 'verify_neztratit.js', 'v2/runar-reader.css', 'replace', '@media(max-width:359px){.hint-tgl', '@media(max-width:300px){.hint-tgl'),   # věta na místě „?“ přeteče
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "    showToast(t('err_save_failed')); return;\n  }\n  profileName", "    showToast(t('err_save_failed'));\n  }\n  profileName"),   # po nezdaru se okno zavře a jméno zmizí
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "a.hash = 'lang=' + lang;", 'void 0;'),   # islandská appka otevře anglickou nápovědu
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '  _cekaniJazyk();', ''),   # čekání zůstane v původním jazyce
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '_poz.textContent = _pozdrav();', 'void 0;'),   # pozdrav zůstane v původním jazyce
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', '  _rodPopisky();', ''),   # jméno runy zůstane v původním jazyce
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "    if (!data) { await upsertProfile(); throw new Error('profile row missing'); }\n", ''),   # účet bez profilu se tváří jako prázdný
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', "(r && r.data && r.data.length ? null : new Error('no row'))", 'null'),   # nula řádků projde jako uložené datum
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', 'box-shadow:0 calc(14px + env(safe-area-inset-bottom)) 0 var(--bg),0 -8px 0 var(--bg);', ''),
 # 2026-12-27: hlas se zase převádí přes fetch(), který ostrá adresa zakazuje — v každé ze tří cest
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-reading.js', 'replace', 'await hlasBlob(data.audio_url)', 'await fetch(data.audio_url).then(r => r.blob())'),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-journal.js', 'replace', 'await hlasBlob(data.audio_url)', 'await fetch(data.audio_url).then(r => r.blob())'),
 ('chyti', 'verify_hlas_appka.js', 'v2/runar-runa-dne.js', 'replace', 'await hlasBlob(d.audio_url)', 'await fetch(d.audio_url).then(r => r.blob())'),
 ('nesmi', 'verify_server_podvrh.js', 'supabase/functions/claude-proxy/index.ts', 'append', '', '\n// komentář navíc — správný kód\n'),
 # telefon na šířku a vypršelé přihlášení mimo čtení (2026-12-31, DECISIONS 2026-12-31 (4))
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', '.appka .hero-mob-label,.appka .hero-quote.hero-quote-m{display:none;}', '.appka .hero-mob-label{display:none;}'),   # citát zase leží přes jméno
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', 'flex:1 1 0;min-width:0;margin-top:0;', 'margin-top:0;'),   # nejdelší věta roztáhne stránku přes displej
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', '  .hero-inner{flex:1 0 auto;width:100%;}', '  .hero-inner{flex:1 0 auto;}'),   # šířku fotky na tabletu určuje věta
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', '(max-width:999px) and (max-height:480px) and (orientation:landscape)', '(max-width:768px) and (max-height:480px) and (orientation:landscape)'),   # větší telefony se zase rolují
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', '.vt-lepi.vt-bezi:not(:has(.vt-norns)){position:relative;', '.vt-lepi.vt-bezi:not(:has(.vt-norns)){'),   # na šířku tvar zakryje text
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reader.css', 'replace', '@media(max-height:480px){.vt-lepi.vt-bezi', '@media(max-height:4800px){.vt-lepi.vt-bezi'),   # tvar nedrží ani na výšku (T-46)
 ('chyti', 'verify_na_sirku.js', 'v2/runar-reading.js', 'replace', '(drzi ? lbl.getBoundingClientRect().bottom : _podListou())', 'lbl.getBoundingClientRect().bottom'),   # čtená část skončí pod lištou
 ('chyti', 'verify_na_sirku.js', 'v2/runar-app.js', 'replace', '_prihlaseniVyprselo(401)) { closeLine(); return; }', '_prihlaseniVyprselo(401)) { return; }'),   # okno zprávy leží přes přihlášení
 ('chyti', 'verify_na_sirku.js', 'v2/runar-app.js', 'replace', '    if (res.status === 401 && _prihlaseniVyprselo(401)) { closeLine(); return; }\n', ''),   # zpráva: „zkus to za chvíli“ dokola
 ('chyti', 'verify_na_sirku.js', 'v2/runar-auth.js', 'replace', "t('delete_btn'); closeDeleteModal(); return; }", "t('delete_btn'); return; }"),   # okno smazání leží přes přihlášení
 ('chyti', 'verify_na_sirku.js', 'v2/runar-auth.js', 'replace', '      _prihlaseniVyprselo(res.status);', '      void 0;'),   # kód: přihlášení se neotevře
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', 'const bezGooglu = emailOn && _vCiziAppce();', 'const bezGooglu = false;'),   # Google nabídnutý uvnitř Instagramu (chyba 403)
 ('chyti', 'verify_vstupy.js', 'v2/runar-reader.css', 'replace', ' .btn-google[hidden],.auth-divider[hidden]{display:none;}', ''),   # tlačítko Google zůstane vidět, i když je skryté
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', 'return /FBAN|FBAV|', 'return /Mobile|FBAN|FBAV|'),   # Google zmizí i v běžném prohlížeči
 ('chyti', 'verify_vstupy.js', 'v2/runar-app.js', 'replace', "if (_jazykZnam(savedLang) && savedLang !== lang)", "if (savedLang && savedLang !== lang)"),   # neznámý jazyk v telefonu appku nespustí
 ('chyti', 'verify_vstupy.js', 'v2/runar-app.js', 'replace', "if (_jazykZnam(data.lang) && data.lang !== lang)", "if (data.lang && data.lang !== lang)"),   # neznámý jazyk z účtu shodí načtení profilu
 ('chyti', 'verify_vstupy.js', 'v2/runar-utils.js', 'replace', "return Array.isArray(a) ? a.filter(function (x) { return x && typeof x === 'object'; }) : [];", "return a;"),   # poškozená položka zastaví frontu
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', "const code  = _kodZPole(input?.value);", "const code  = input?.value.trim().toUpperCase();"),   # kód bez pomlček „neexistuje“
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', "  else if (e.target.id === 'redeem-input') { e.preventDefault(); redeemCode(); }\n", ''),   # Enter u kódu nic neudělá
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', "  if (btn.disabled) return;   // Enter podruhé", "  // Enter podruhé"),   # Enter dvakrát = dva pokusy
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', "      if (input.value) return;   // píše se další kód", "      // píše se další kód"),   # druhá karta: sekce zmizí pod rukama
 ('chyti', 'verify_vstupy.js', 'v2/runar-auth.js', 'replace', "if (input.value === code) input.value = '';", "input.value = '';"),   # pomalá síť: rozepsaný další kód smaže úspěch prvního
 ('chyti', 'verify_neztratit.js', 'v2/runar-journal.js', 'replace', 'if (puv && !_jStav.ote) window.scrollBy(', 'if (false) window.scrollBy('),   # velký deník: po poznámce se člověk vrátí jinam
 ('chyti', 'verify_neztratit.js', 'v2/runar-reader.css', 'replace', '{content-visibility:auto;', '{'),   # velký deník: rozměřuje se celý
 ('chyti', 'verify_neztratit.js', 'v2/runar-svicka.js', 'replace', "[a, 'error', naChybu], ", ''),   # Safari a Firefox: nota svítí, i když nahrávka nedorazila
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-auth.js', 'replace', "navigator.maxTouchPoints > 1); }", "navigator.maxTouchPoints > 99); }"),   # iPad bez instalace na plochu
 ('chyti', 'verify_jine_zobrazeni.js', 'v2/runar-app.js', 'replace', '(_SP_KRESBA[m[1]] || escapeHtml(m[1]))', 'escapeHtml(m[1])'),   # iPhone kreslí obálku v nabídce barevně
 ('chyti', 'verify_vstupy.js', 'v2/runar-reader.css', 'replace', '.appka{overflow-wrap:break-word;}', ''),   # vložený odkaz roztáhne stránku do strany
 ('chyti', 'verify_vstupy.js', 'v2/runar-utils.js', 'replace', ".replace(/&/g, '&amp;').replace(/</g, '&lt;')", ".replace(/&/g, '&amp;')"),   # text se vykoná jako kód
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "if (ta && ta.value.trim() === text) { ta.value = ''; closeLine(); }", "if (ta) ta.value = ''; closeLine();"),   # pomalá síť: text připsaný při odesílání zmizí
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', "if (!document.getElementById('line-modal').classList.contains('open')) showToast(t('line_err'));", ''),   # pomalá síť: nezdar se zavřeným oknem nikdo neřekne
 ('chyti', 'verify_neztratit.js', 'v2/runar-app.js', 'replace', '{ cb.disabled = true; try { await setAnalyticsOptOut(', '{ try { await setAnalyticsOptOut('),   # pomalá síť: volba o soukromí: appka a databáze se rozejdou
 ('chyti', 'verify_neztratit.js', 'v2/runar-runa-dne.js', 'replace', '{ el.disabled = true; if (el.checked)', '{ if (el.checked)'),   # pomalá síť: upozornění zůstanou zapnutá proti vůli
 ('chyti', 'verify_neztratit.js', 'v2/runar-auth.js', 'replace', "  if (document.getElementById('dam-confirm').disabled) return;", '  '),   # pomalá síť: odeslané smazání účtu se tváří jako zrušené
 ('chyti', 'verify_neztratit.js', 'v2/runar-auth.js', 'replace', '  if (Date.now() - (_authBezi[co] || 0) < 10000) return;\n', ''),   # pomalá síť: dvojí ťuknutí = dvě žádosti o kód
 ('chyti', 'verify_neztratit.js', 'v2/runar-tree.js', 'replace', 'tl.disabled = true;   // druhé ťuknutí', '// druhé ťuknutí'),   # pomalá síť: datum v appce a v databázi se rozejdou
 ('chyti', 'verify_neztratit.js', 'v2/runar-reporter.js', 'replace', "document.getElementById('br-send').disabled = posila;", "document.getElementById('br-send').disabled = false;"),   # pomalá síť: hlášení odejde dvakrát
 ('chyti', 'verify_neztratit.js', 'v2/runar-reporter.js', 'replace', 'var dalsi = pole.value !== psano;', 'var dalsi = false;'),   # pomalá síť: druhé rozepsané hlášení zmizí
 ('chyti', 'verify_vstupy.js', 'v2/runar-reader.css', 'replace', ".journey-pr,.redeem-input{font-size:var(--pole);}", ".journey-pr{font-size:var(--pole);}"),   # kód pod 16 px: iPhone přiblíží
 ('chyti', 'verify_vstupy.js', 'v2/runar-reporter.js', 'replace', "'font-size:16px;margin-top:4px}'", "'font-size:14px;margin-top:4px}'"),   # hlášení pod 16 px
 ('chyti', 'verify_vstupy.js', 'v2/runar-reader.css', 'replace', ".redeem-row{display:flex;flex-wrap:wrap;", ".redeem-row{display:flex;"),   # kód na úzkém telefonu není vidět celý
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-journal.js', 'replace', "if (!jinde || jinde === puvod(c) || jinde === muj) return;", "return;"),   # poznámka z telefonu se přepíše
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-journal.js', 'replace', "if (z) roz['z_' + co] = z.e[co] || '';", ""),   # rozepsané před novým načtením přepíše novější text
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-journal.js', 'replace', "!muj || jinde.indexOf(muj) >= 0 ? jinde", "!muj ? null : jinde.indexOf(muj) >= 0 ? jinde"),   # smazání starého textu smaže nový
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-journal.js', 'replace', "(el === document.activeElement && roz !== undefined)", "el === document.activeElement"),   # aktivní pole ukazuje starý text a příště ho zapíše
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-app.js', 'replace', "      userCredits     = data.credits_balance || 0;\n", ""),   # kredity přidané jinde appka nezná
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-app.js', 'replace', "Date.now() - _zustatekKdy > 60000", "true"),   # každý návrat se ptá databáze
 ('chyti', 'verify_dve_zarizeni.js', 'v2/runar-app.js', 'replace', "!== userTier) { fetchUserProfile(userId); return; }", "!== userTier) { return; }"),   # vyšší účet se neprojeví
 ('chyti', 'verify_klavesnice.js', 'v2/runar-app.js', 'replace', '    if (!!e.inert !== mimo) e.inert = mimo;\n', ''),   # stránka pod oknem a zavřená nabídka zůstanou na klávesnici
 ('chyti', 'verify_klavesnice.js', 'v2/runar-app.js', 'replace', "  else if (document.getElementById('side-panel').classList.contains('open')) closeSidePanel();\n", ''),   # Escape nabídku nezavře
 ('chyti', 'verify_klavesnice.js', 'v2/runar-app.js', 'replace', 'k.tabIndex = -1; k.focus({ preventScroll: true });', ''),   # zaostření zůstane pod oknem
 ('chyti', 'verify_klavesnice.js', 'v2/runar-app.js', 'replace', '|| byl.contains(a))) o.focus({ preventScroll: true });', '|| byl.contains(a))) return;'),   # po zavření se zaostření ztratí
 ('chyti', 'verify_klavesnice.js', 'v2/runar-app.js', 'replace', "document.querySelectorAll('.modal-close,.redeem-close,.side-panel-close')", "document.querySelectorAll('#navod-zavrit')"),   # křížky beze jména
 ('chyti', 'verify_klavesnice.js', 'v2/runar-utils.js', 'replace', " el.setAttribute('aria-pressed', String(!!on)); }", ' }'),   # čtečka neřekne, co je vybrané
 ('chyti', 'verify_klavesnice.js', 'v2/runar-utils.js', 'replace', 'return \'<svg aria-hidden="true" class="rune-svg \'', 'return \'<svg class="rune-svg \''),   # kresba runy jako obrázek beze jména
 ('chyti', 'verify_klavesnice.js', 'v2/runar-reader.html', 'replace', '<div class="flbl" id="area-lbl" data-i18n="area_lbl">AREA OF LIFE <span class="opt">(OPTIONAL)</span></div>', '<label class="flbl" id="area-lbl" data-i18n="area_lbl">AREA OF LIFE <span class="opt">(OPTIONAL)</span></label>'),   # popisek formuláře beze jména
 ('chyti', 'verify_hodiny.js', 'v2/runar-app.js', 'replace', '    j.expires_at = Math.floor(Date.now() / 1000) + j.expires_in;\n', ''),   # telefon napřed obnovuje přihlášení pořád dokola
 ('chyti', 'verify_hodiny.js', 'v2/runar-app.js', 'replace', '    if (s.expires_at - Date.now() / 1000 > s.expires_in + HODINY_MS / 1000) {', '    if (false) {'),   # přihlášení uložené se špatným časem platí dny
 ('chyti', 'verify_hodiny.js', 'v2/runar-runa-dne.js', 'replace', 'function _rodDnes() { return denServeru(); }', 'function _rodDnes() { return new Date().toISOString().slice(0, 10); }'),   # runa dne podle hodin telefonu
 ('chyti', 'verify_hodiny.js', 'v2/runar-app.js', 'replace', '    _posunHodin = Math.abs(d) > HODINY_MS ? d : 0;', '    _posunHodin = 0;'),   # rozdíl hodin se nepozná
 ('chyti', 'verify_hodiny.js', 'v2/runar-journal.js', 'replace', "datum: den + 'T12:00:00'", 'datum: den'),   # deník v Americe o den zpátky
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '            ztraceny = /not.?found/i.test(sErr?.message || "");\n', ''),   # smazaný soubor hlasu = navždy bez hlasu
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '            ztraceny = !zazErr && !zazneni?.length;', '            ztraceny = true;'),   # hlas, který zazněl a neuložil se, se zaplatí podruhé
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/elevenlabs-proxy/index.ts', 'replace', '} else if (Date.now() - Date.parse(uz.created_at) > ZAMEK_VISI_MS) {', '} else {'),   # zámek právě tvořeného hlasu se zruší, platí se dvakrát
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/waitlist-join/index.ts', 'replace', 'uz?.length ? json({ ok: true })', 'true ? json({ ok: true })'),   # pořadník: po výpadku falešné „potvrď e-mail“
 ('chyti', 'verify_server_podvrh.js', 'supabase/functions/waitlist-join/index.ts', 'replace', '  if (res.ok) {\n    await zapamatuj();\n', '  if (res.ok) {\n'),   # pořadník: kdo potvrzení dostal, vidí chybu
 # ㋂ ‹ BACK, krok zpět telefonu, jednotné runy (2026-12-27, CODE-tune, DECISIONS 2026-12-26 (7), 2026-12-27 (1)): každý útok = jedna věc, která by se rozbila potichu
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', '  window.scrollTo(0, _collY);', '  window.scrollTo(0, 0);'),   # ‹ BACK z runy vrátí na začátek mřížky
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', 'var runy = RUNES.filter(function (r) { return !_collZamcena(r); });', 'var runy = RUNES.slice();'),   # návštěvník se přes stojan dostane k zamčeným runám
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.html', 'replace', 'id="cd-rack" role="slider"', 'id="cd-rack"'),   # tah po kamenech přepne obrazovku
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "if (activeCollRune === r) _collPopis(r); telo", "telo"),   # po otočení zůstane text předchozí runy
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "h.style.minHeight = nej + 'px';", ""),   # text pod stojanem při otáčení skáče
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', "var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, k = _stojan;", "var d = 0, k = _stojan;"),   # šipky stojanem neotočí
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', 'function closeCollDetail() {', 'function closeCollDetail() { const loadCollAudio = () => {};'),   # hlas runy hraje dál nad mřížkou
 ('chyti', 'verify_zpet.js', 'v2/runar-app.js', 'replace', '  else { window.scrollTo(0, 0); hloubkaSrovnej();', '  else { hloubkaSrovnej();'),   # otevřená runa začíná uprostřed textu
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', 'return (o && OKNA_ZAVRI[o.id]) || null;', 'return null;'),   # zpět telefonu zavře runu pod oknem, okno zůstane
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', "history.pushState({ hloub: 1 }, ''); _hist.krok = true;", '_hist.krok = false;'),   # zpět telefonu z otevřené runy vyhodí z appky
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', '      history.back();', ''),   # po odchodu z runy zůstane krok navíc: zpět telefonu pak nic neudělá
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', "return _rodStav === 'tah' ? rodZpet : null;", 'return null;'),   # z tahu runy dne není cesta zpět
 ('chyti', 'verify_zpet.js', 'v2/runar-pohyb.js', 'replace', "(vid('reader-rune-card') || vid('reader-output'))", "vid('reader-rune-card')"),   # u hotového čtení ‹ BACK chybí
 ('chyti', 'verify_zpet.js', 'v2/runar-reading.js', 'replace', '  if (_cteniBezi) _cteniStranou = true;', '  if (false) {}'),   # odchod od čtení, které se píše, o zaplacený text připraví
 ('chyti', 'verify_zpet.js', 'v2/runar-reading.js', 'replace', '  if (_cteniBezi) { _vratCteni(); return; }', ''),   # BEGIN pustí druhé čtení přes první
 ('chyti', 'verify_zpet.js', 'v2/runar-runa-dne.js', 'replace', "  if (_rodStav === 'text') _rodNaStav('uvod');", "  _rodNaStav('uvod');"),   # překreslení účtu zahodí rozdělaný tah runy dne
 ('chyti', 'verify_zpet.js', 'v2/runar-runa-dne.js', 'replace', "function rodJazykMrizky() { if (_rodStav === 'tah') rodMrizka(); }", 'function rodJazykMrizky() {}'),   # jména run v tahu runy dne zůstanou ve starém jazyce
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', '.runa-tema .tema-kamen{display:block;width:104px;', '.runa-tema .tema-kamen{display:block;width:72px;'),   # kámen jako téma je zase jinak velký
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', '.modal-close{position:sticky;', '.modal-close{position:relative;'),   # křížek dlouhého okna odjede s textem
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', 'margin:-14px -14px 0 0;', 'margin:-14px -34px 0 0;'),   # okno jde posouvat do stran
 ('chyti', 'verify_zpet.js', 'v2/runar-reader.css', 'replace', 'margin:-14px -14px 0 0;', 'margin:-14px -14px -30px 0;'),   # křížek zakryje konec první věty
 ('chyti', 'verify_coll_shape.js', 'v2/runar-utils.js', 'replace', '  if (o.vyznamy && d.tr && rk(r)', '  if (false && rk(r)'),   # islandsky totéž slovo dvakrát pod sebou
 ('nesmi', 'verify_zpet.js', 'v2/runar-pohyb.js', 'append', '', '\n// komentář navíc — správný kód\n'),
 ('chyti', 'verify_ui_text_used.js', 'scripts/utils/web_runy_data.js', 'replace', "'coll_rune_lbl'", "'coll_rune_xx'"),   # klíč, který čte jen web, už nečte nikdo
 ('chyti', 'verify_coll_shape.js', 'v2/runar-app.js', 'replace', 'runaTemaHtml(r, { vyznamy: true, bezKamene: true })', 'runaTemaHtml(r, { bezKamene: true })'),   # v otevřené runě chybí významy
]


# Kontroly ve smoke, které útok mít nemůžou nebo si chybu podstrčí samy — JMENOVITĚ s důvodem (2026-10-15, CODE-read, kolo 4).
# Proč: §30 říká „nová kontrola = aspoň jeden útok v PRIPADY“, ale nic to nevynucovalo — výjimky stály jen v komentáři u kol 3/4i a 4j
# a kontrola přidaná bez útoku by prošla tiše. Teď: kontrola ve smoke.py, která není v PRIPADY ani tady → FAIL.
BEZ_UTOKU = {
    'verify_open_reports.js': 'čte hlášení z produkční DB — podstrčit by šlo jen zápisem do DB',
    'verify_prelaunch_open.js': 'jen vypisuje, nikdy nepadá',
    'verify_zaklad_produkce.js': 'chybu si podstrčí sama v každém běhu (samotest: skryté Norny, fotka, chyba JS)',
    'verify_liferune_states.js': 'chybu si podstrčí sama v každém běhu',
    'verify_necinne_ucty.js': 'chybu si podstrčí sama v každém běhu (ochrana kreditů, lhůta od upozornění, přihlášení v lhůtě) — 2026-11-01',
}


def pokryti(smoke_txt, pripady, bez, existuje):
    """Vrátí (chybi, navic): kontroly ze smoke bez útoku i výjimky · výjimky, které už útok mají nebo ve smoke nejsou."""
    vsmoke = sorted({m for m in re.findall(r'(verify_[a-z0-9_]+\.(?:js|py))', smoke_txt) if existuje(m)})
    s_utokem = {x[1] for x in pripady}
    chybi = [k for k in vsmoke if k not in s_utokem and k not in bez]
    navic = [k for k in bez if k in s_utokem or k not in vsmoke]
    return chybi, navic


def _samotest_pokryti():
    # Životní cyklus: kontrola s útokem · nová bez útoku · výjimka · výjimka, která útok dostala · výjimka zmizelá ze smoke ·
    # jméno ve smoke, ke kterému soubor neexistuje (komentář o smazané kontrole) — to se nepočítá.
    smoke = "run('verify_a.js') run('verify_b.py') run('verify_c.js') run('verify_d.js') # dřív verify_gone.js"
    pr = [('chyti', 'verify_a.js', 'x', 'append', '', ''), ('chyti', 'verify_d.js', 'x', 'append', '', '')]
    bez = {'verify_c.js': 'x', 'verify_d.js': 'x', 'verify_e.js': 'x'}
    chybi, navic = pokryti(smoke, pr, bez, lambda m: m != 'verify_gone.js')
    return chybi == ['verify_b.py'] and sorted(navic) == ['verify_d.js', 'verify_e.js']


def h(*casti):
    m = hashlib.sha256()
    for c in casti:
        m.update(c if isinstance(c, bytes) else str(c).encode('utf-8'))
        m.update(b'\0')
    return m.hexdigest()[:16]


def cti_bin(p):
    # bez \r: core.autocrlf=true dá v kopii z checkoutu CRLF a ve sdíleném stromě bývá LF — týž obsah, jiný klíč
    try:
        return open(p, 'rb').read().replace(b'\r\n', b'\n')
    except OSError:
        return b''


_HEADY = None
def v_head(rel):
    # cíl z HEAD, ne z pracovního stromu: útočí se na kopii HEAD a cizí rozdělaná práce by klíč měnila (2026-10-11: z worktree pre-push
    # se proto pustilo 12 útoků z 19, ač se nic nezměnilo)
    # 2026-10-13 (CODE-read, zrychlení smoke): všechny cíle najednou jedním `git cat-file --batch` — dřív `git show` pro každý ze 145 případů,
    # ~5,6 s i v běhu, kdy se žádný útok nespouští. Chybějící soubor = b'' jako dřív.
    global _HEADY
    if _HEADY is None:
        _HEADY = {}
        cile = sorted(set(x[2] for x in PRIPADY))
        r = subprocess.run(['git', '-C', ROOT, 'cat-file', '--batch'], input=''.join('HEAD:' + c + '\n' for c in cile).encode('utf-8'),
                           capture_output=True, env=ENV)
        buf, i = r.stdout, 0
        for c in cile:
            nl = buf.find(b'\n', i)
            if nl < 0:
                break
            hlava = buf[i:nl].decode('utf-8', 'replace').split(' ')
            i = nl + 1
            if len(hlava) == 3 and hlava[1] == 'blob':
                n = int(hlava[2])
                _HEADY[c] = buf[i:i + n].replace(b'\r\n', b'\n')
                i += n + 1
    return _HEADY.get(rel, b'')


def klic(pripad, ja):
    typ, sk, rel, mode, a, b = pripad
    return h(json.dumps(pripad, ensure_ascii=False), cti_bin(ROOT + '/scripts/' + sk), v_head(rel), ja)


def podstrc(W, rel, mode, a, b):
    p = W + '/' + rel
    # stage (2026-10-11): do INDEXU kopie dá verzi souboru z revize `a` (kontroly stavu sdíleného stromu čtou index, ne soubor)
    if mode == 'stage':
        g = lambda *x: subprocess.run(['git', '-C', W] + list(x), capture_output=True, text=True, env=ENV)
        stary, novy = g('rev-parse', a + ':' + rel).stdout.strip(), g('rev-parse', 'HEAD:' + rel).stdout.strip()
        if not stary or stary == novy:
            return 'verze z ' + a + ' chybí nebo je stejná jako v HEAD'
        return '' if g('update-index', '--cacheinfo', '100644,' + stary + ',' + rel).returncode == 0 else 'update-index selhal'
    # commit (2026-10-11): prázdný commit pod jménem `a` v kopii (kontroly historie čtou git log); úklid ho vrátí
    if mode == 'commit':
        r = subprocess.run(['git', '-C', W, '-c', 'user.name=' + a, '-c', 'user.email=protipriklad@local', 'commit', '-q', '--allow-empty',
                            '-m', 'protipříklad (scripts/protipriklady.py)'], capture_output=True, text=True, encoding='utf-8', env=ENV)
        return '' if r.returncode == 0 else 'commit selhal: ' + (r.stdout + r.stderr)[-120:]
    # commit_append (2026-10-13, CODE-read): text na konec souboru a commit jen toho souboru — ⑮ čte git blame, necommitnutý řádek
    # schválně přeskakuje (rozdělaná práce), takže bez commitu by na ni žádný útok nedosáhl. Úklid vrátí HEAD i soubor.
    if mode == 'commit_append':
        puvodni = io.open(p, encoding='utf-8', newline='').read()
        io.open(p, 'w', encoding='utf-8', newline='').write(puvodni + b)
        r = subprocess.run(['git', '-C', W, '-c', 'user.name=protipriklad', '-c', 'user.email=protipriklad@local', 'commit', '-q',
                            '-m', 'protipříklad (scripts/protipriklady.py)', '--', rel], capture_output=True, text=True, encoding='utf-8',
                           env=dict(ENV, RUNAR_SDILENE_OK='protipříklad v dočasné kopii repa (scripts/protipriklady.py, commit_append) — do historie nejde'))
        if r.returncode != 0:
            io.open(p, 'w', encoding='utf-8', newline='').write(puvodni)
            return 'commit selhal: ' + (r.stdout + r.stderr)[-120:]
        return ''
    # create = podstrčený ZAPOMENUTÝ soubor: datum o 3 dny zpět (2026-10-11: kontroly souborů mimo git berou čerstvý soubor mladší než
    # 2 h jako rozdělanou práci a jen varují); create_cerstvy = soubor právě vytvořený
    if mode in ('create', 'create_cerstvy'):
        if os.path.exists(p):
            return 'soubor už existuje'
        os.makedirs(os.path.dirname(p), exist_ok=True)   # 2026-10-21: nová edge funkce = nová složka s index.ts
        io.open(p, 'w', encoding='utf-8', newline='').write(b)
        if mode == 'create':
            stare = time.time() - 3 * 86400
            os.utime(p, (stare, stare))
        return ''
    s = io.open(p, encoding='utf-8', newline='').read()
    if '\r\n' in s:   # čistá kopie z gitu má CRLF, víceřádkový cíl útoku je zapsaný s LF (2026-12-31)
        a, b = (x if mode == 'regex' else x.replace('\r\n', '\n').replace('\n', '\r\n') for x in (a, b))
    if mode == 'append':
        t = s + b
    elif mode == 'replace':
        if s.count(a) != 1:
            return 'přesný text je tam %d× (čekám 1×)' % s.count(a)
        t = s.replace(a, b)
    else:
        n = len(re.findall(a, s))
        if n < 1:
            return 'regex nenašel nic'
        t = re.sub(a, b, s, count=1)
    if t == s:
        return 'text se nezměnil'
    io.open(p, 'w', encoding='utf-8', newline='').write(t)
    return ''


def vrat(W, rel, mode=''):
    if mode == 'commit':
        subprocess.run(['git', '-C', W, 'reset', '-q', '--soft', 'HEAD~1'], check=True, env=ENV)
        return
    if mode == 'commit_append':
        subprocess.run(['git', '-C', W, 'reset', '-q', '--mixed', 'HEAD~1'], check=True, env=ENV)   # index ← předchozí HEAD, soubor pak níž
    if mode == 'stage':
        subprocess.run(['git', '-C', W, 'reset', '-q', '--', rel], check=True, env=ENV)   # index ← HEAD
    r = subprocess.run(['git', '-C', W, 'ls-files', '--error-unmatch', '--', rel], capture_output=True, env=ENV)
    if r.returncode == 0:
        subprocess.run(['git', '-C', W, 'checkout', '-q', '--', rel], check=True, env=ENV)
    elif os.path.exists(W + '/' + rel):
        os.remove(W + '/' + rel)


# Limit na jeden běh kontroly (2026-10-11, nahlásil CODE-tune): útok na ㊷ nechal node bez výstupu 15 min a pre-push čekal napořád.
# Po vypršení se zabije CELÝ strom procesů (na Windows by jinak žil Chrome pod node) a beh vrátí kód None — vypršení se NIKDY nesmí
# počítat jako „chyceno“ (zabitý node = exit ≠ 0 by útok typu chyti tiše uznal a uložil do cache).
LIMIT_S = int(os.environ.get('RUNAR_PROTI_LIMIT_S', '240'))


def _zabij_strom(p):
    if os.name == 'nt':
        subprocess.run(['taskkill', '/T', '/F', '/PID', str(p.pid)], capture_output=True)
    else:
        try: os.killpg(p.pid, 9)
        except Exception: p.kill()


# Útok nemusí projet celou kontrolu (2026-12-31, owner „driv to nebylo.. proc ted?“): změna velké kontroly pustila 30 útoků po 27 s a pokaždé
# běželo všech 27 zkoušek, ač útok míří na jednu. ZKOUSKY pamatuje, která zkouška útok naposled chytila; příště běží jen ona a CELÁ kontrola
# teprve, když ho ona nechytí. Na čisté kopii musí táž zkouška projít. Celou kontrolu na čistém stromu pouští vždy smoke.
# hned=True: skonči prvním FAIL; smí se až po útoku na tutéž kontrolu, který doběhl celý a ukázal, že po FAIL končí s kódem ≠ 0.
ZKOUSKY = CACHE[:-5] + '-zkousky.json'


def zkouska_utoku(p):
    try:
        return json.load(open(ZKOUSKY, encoding='utf-8')).get(h(json.dumps(p, ensure_ascii=False)))
    except (OSError, ValueError):
        return None


def umi_jen(sk):
    return b'zkousky(ok)' in cti_bin(ROOT + '/scripts/' + sk)


# Uspaný počítač (2026-12-31): víko zavřené na dvě a půl hodiny a pět správných útoků z 140 spadlo — strop 840 s běžel i ve spánku a Chrome se
# mezitím odpojil; push se nekonal a útoky se pouštěly znovu. Čeká se po TLUK_S; trvá-li jeden tluk přes SPANEK_S, počítač spal: ten čas se do
# stropu nepočítá a kontrola se pustí znovu, protože výsledek ze spánku nic neříká (nejvýš dvakrát).
TLUK_S, SPANEK_S = 5, 60


def _cekej(p):
    """Výstup kontroly (None = přes strop) a jestli počítač mezitím spal."""
    bdel, spal = 0.0, False
    while True:
        t = time.time()
        try:
            out, _ = p.communicate(timeout=max(0.1, min(TLUK_S, LIMIT_S - bdel)))
            return out or '', spal or time.time() - t > SPANEK_S
        except subprocess.TimeoutExpired:
            d = time.time() - t
            if d > SPANEK_S: spal = True
            else: bdel += d
            if bdel >= LIMIT_S: return None, spal


def beh(W, sk, jen='', hned=False):
    for _ in range(3):
        v, spal = _beh1(W, sk, jen, hned)
        if not spal: break
    return v


def _beh1(W, sk, jen, hned):
    env = dict(ENV, RUNAR_ROOT=W, RUNAR_JEN=jen, RUNAR_PRVNI_FAIL='1' if hned else '')
    # 2026-10-14 (CODE-read): kontrola v Pythonu (㊄ verify_hooky_claude.py) se pouští Pythonem — do té doby vždy node a útok spadl na „už na
    # čisté kopii exit 1“ (node nerozumí .py).
    prikaz = [sys.executable, '-X', 'utf8'] if sk.endswith('.py') else ['node']
    p = subprocess.Popen(prikaz + [W + '/scripts/' + sk], cwd=W, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                         text=True, encoding='utf-8', **({} if os.name == 'nt' else {'start_new_session': True}))
    out, spal = _cekej(p)
    if out is None:
        _zabij_strom(p)
        try: p.communicate(timeout=10)
        except Exception: pass
        return (None, 'visí — bez výsledku po ' + str(LIMIT_S) + ' s, proces zabit'), spal
    global POSLEDNI_VYSTUP
    POSLEDNI_VYSTUP = out   # celý výstup posledního běhu — při propuštěném útoku se uloží (main)
    class _V: pass
    r = _V(); r.returncode = p.returncode
    neprazdne = [l.strip() for l in out.split('\n') if l.strip()]
    # řádek s důvodem: FAIL/CHYBA/✗, jinak poslední neprázdný (některé kontroly hlásí chybu jinak — fresh_dates, commit_identity)
    radek = next((l for l in neprazdne if re.match(r'(FAIL|CHYBA|✗)', l)), neprazdne[-1] if neprazdne and r.returncode else '')
    return (r.returncode, radek), spal


def uloz_cache(klice, CACHE=None, hodnota='ok'):
    CACHE = CACHE or globals()['CACHE']
    # 2026-12-28 (CODE-tune): zapisují se jen NOVÉ klíče a přidají se k tomu, co je na disku teď. Dřív každý běh přepsal soubor tím, co si
    # načetl na začátku: dva běhy naráz si výsledky mazaly (21 hotových útoků zmizelo) a další push je pouštěl znovu.
    # 2026-12-05 (CODE-read, owner „už nechci, aby se to opakovalo“): cache se dřív psala jen ve finally na konci běhu. Push, který
    # pouštěl ~15 útoků na ㊔ telefon (každý ~1 min), byl zabit — a další push je pouštěl všechny znovu. Pre-push teď smoke po stropu
    # (RUNAR_PREPUSH_LIMIT_S) zabíjí sám, takže hotové útoky se musí uložit hned, ať další push naváže. Zápis přes rename = nikdy půlka.
    zamek = CACHE + '.zamek'; konec = time.time() + 10
    while True:
        try:
            os.close(os.open(zamek, os.O_CREAT | os.O_EXCL)); break
        except OSError:   # i PermissionError: Windows ho vrátí, když druhý zámek právě maže
            try:
                if time.time() - os.path.getmtime(zamek) > 30: os.remove(zamek)   # zůstal po zabitém běhu
            except OSError: pass
            if time.time() > konec: return   # jen mezipaměť: nezapsaný útok se příště pustí znovu
            time.sleep(0.02)
    try:
        try:
            cache = json.load(open(CACHE, encoding='utf-8'))
        except (OSError, ValueError):
            cache = {}
        cache.update((k, hodnota) for k in klice)
        tmp = CACHE + '.%d.tmp' % os.getpid()
        with open(tmp, 'w', encoding='utf-8') as f:
            json.dump(cache, f, ensure_ascii=False, indent=0)
        os.replace(tmp, CACHE)
    except OSError:
        pass
    finally:
        try: os.remove(zamek)
        except OSError: pass


def _samotest_cache():
    global CACHE
    d = tempfile.mkdtemp(prefix='proti-cache-'); CACHE = d.replace('\\', '/') + '/c.json'
    t = [threading.Thread(target=lambda n=n: [uloz_cache(['%d-%d' % (n, i)]) for i in range(15)]) for n in range(4)]
    for x in t: x.start()
    for x in t: x.join()
    n = len(json.load(open(CACHE, encoding='utf-8'))); zbyl = os.listdir(d)
    shutil.rmtree(d, ignore_errors=True)
    ok = n == 60 and zbyl == ['c.json']
    print(('OK    ' if ok else 'FAIL  ') + 'protipříklady: čtyři souběžné zápisy výsledků, zůstalo %d ze 60, soubory %s' % (n, zbyl))
    return 0 if ok and _samotest_spanek() else 1


def _samotest_spanek():
    """Podvržené hodiny: spánek uprostřed běhu se do stropu nepočítá a běh se opakuje, skutečně zaseknutá kontrola strop dostane."""
    global _beh1
    class P:   # tluky = o kolik se při každém čekání pohnou hodiny; po posledním kontrola doběhne (konec=False: nedoběhne nikdy)
        def __init__(s, tluky, konec=True): s.t, s.konec = list(tluky), konec
        def communicate(s, timeout):
            if not s.t and s.konec: return 'OK', None
            hodiny[0] += s.t.pop(0) if s.t else timeout
            raise subprocess.TimeoutExpired('x', timeout)
    hodiny, cas, puvodni = [0.0], time.time, _beh1
    time.time = lambda: hodiny[0]
    try:
        klid, spanek, visi = _cekej(P([5, 5])), _cekej(P([5, 9000, 5])), _cekej(P([], False))
        behy = []
        _beh1 = lambda *a: (behy.append(1), ((0, 'po probuzení') if len(behy) > 1 else (None, 'visí'), len(behy) == 1))[1]
        znovu = beh('', '')
    finally:
        time.time, _beh1 = cas, puvodni
    ok = klid == ('OK', False) and spanek == ('OK', True) and visi == (None, False) and znovu == (0, 'po probuzení') and len(behy) == 2
    print(('OK    ' if ok else 'FAIL  ') + 'protipříklady: uspaný počítač není zaseknutá kontrola' + ('' if ok else ' — %r' % ([klid, spanek, visi, znovu, len(behy)],)))
    return ok


def souberne(ids):
    """Dávky souběžně, každá jako vlastní proces s vlastní kopií repa. Vrátí řádky FAIL; útok bez výsledku je taky FAIL."""
    ids = sorted(ids, key=lambda i: PRIPADY[i][1])
    davky = [ids[j:j + DAVKA] for j in range(0, len(ids), DAVKA)]
    def pust(x):
        n, d = x
        if n < NARAZ: time.sleep(n * 1.5)   # git worktree add ne ve stejnou chvíli
        r = subprocess.run([sys.executable, '-X', 'utf8', os.path.abspath(__file__), '--davka=' + ','.join(map(str, d))],
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        radky = r.stdout.split('\n')
        ok = [l for l in radky if l.startswith('  ok ')]
        zle = [l for l in radky if l.startswith('FAIL') and not l.startswith('FAIL  protipříklady:')]
        if len(ok) + len(zle) != len(d) or (r.returncode == 0) != (not zle):
            zle.append('FAIL  dávka útoků %s: %d výsledků z %d, exit %s — %s' % (sorted({PRIPADY[i][1] for i in d}), len(ok) + len(zle), len(d),
                                                                              r.returncode, (r.stderr or r.stdout).strip()[-300:]))
        print('\n'.join(ok), flush=True)
        return zle
    with ThreadPoolExecutor(NARAZ) as ex:
        return [l for v in ex.map(pust, enumerate(davky)) for l in v]


def _bezi(pid):
    try:
        if os.name == 'nt':
            r = subprocess.run(['tasklist', '/FI', 'PID eq ' + str(pid), '/NH'], capture_output=True, text=True)
            return str(pid) in r.stdout
        os.kill(pid, 0); return True
    except Exception:
        return False


def uklid_opustenych():
    # 2026-10-11: běh zabitý zvenku (CODE-tune zabil visící pre-push) nestihne finally — kopie proti-* zůstane na disku i v `git worktree
    # list` (prune ji nevezme, složka existuje). Smaže se, když její běh už neběží (pid.txt), nebo bez pid.txt po 2 h (starší běhy).
    out = subprocess.run(['git', '-C', ROOT, 'worktree', 'list', '--porcelain'], capture_output=True, text=True, env=ENV).stdout
    for l in out.split('\n'):
        if not l.startswith('worktree ') or '/proti-' not in l.replace('\\', '/'): continue
        w = l[9:].strip().replace('\\', '/'); rodic = os.path.dirname(w)
        try:
            pid = int(open(rodic + '/pid.txt').read().strip())
            mrtvy = not _bezi(pid)
        except (OSError, ValueError):
            mrtvy = (not os.path.exists(rodic)) or (time.time() - os.path.getmtime(rodic) > 7200)
        if mrtvy:
            subprocess.run(['git', '-C', ROOT, 'worktree', 'remove', '--force', w], capture_output=True, env=ENV)
            shutil.rmtree(rodic, ignore_errors=True)
            print('  úklid: opuštěná kopie ' + w)


def main():
    if '--test-cache' in sys.argv: return _samotest_cache()
    # 2026-12-28: `--help` nástroj neznal a místo nápovědy pustil všechny změněné útoky (minuty prohlížečů naprázdno)
    cizi = [x for x in sys.argv[1:] if x.startswith('--') and x not in ('--vse', '--pokryti') and not x.startswith('--davka=')]
    if cizi: print('protipriklady.py: neznámý přepínač ' + ' '.join(cizi) + '; umí: (nic) = změněné · --vse · verify_x.js · --test-cache'); return 2
    davka = next((x[8:] for x in sys.argv[1:] if x.startswith('--davka=')), None)
    argy = [x for x in sys.argv[1:] if not x.startswith('--')]
    vse = '--vse' in sys.argv
    # Otisk KÓDU nástroje bez seznamu PRIPADY (2026-10-11): s ním přidání jediného útoku kteroukoli session zneplatnilo cache všech
    # a další pre-push pouštěl všech ~100 útoků (push přes 10 min). Změnu případu pozná klíč sám — nese json případu.
    cely = cti_bin(os.path.abspath(__file__))
    ja = re.sub(rb'\nPRIPADY = \[.*?\n\]\n', b'\nPRIPADY = []\n', cely, count=1, flags=re.S)
    try:
        cache = json.load(open(CACHE, encoding='utf-8'))
    except (OSError, ValueError):
        cache = {}
    pokr = []
    if not _samotest_pokryti():
        pokr.append('FAIL  protipříklady: samotest ráčny pokrytí neprošel (pokryti() v scripts/protipriklady.py)')
    if not argy and davka is None:
        chybi, navic = pokryti(open(os.path.join(ROOT, 'smoke.py'), encoding='utf-8').read(), PRIPADY, BEZ_UTOKU,
                               lambda m: os.path.exists(os.path.join(ROOT, 'scripts', m)))
        for k in chybi:
            pokr.append('FAIL  %s je ve smoke bez útoku — přidej útok do PRIPADY, nebo ji s důvodem do BEZ_UTOKU (§30)' % k)
        if navic:
            print('ℹ  BEZ_UTOKU: už má útok nebo není ve smoke — vyškrtni: ' + ' · '.join(navic))
    if '--pokryti' in sys.argv:
        for c in pokr: print(c)
        print('FAIL  protipříklady: pokrytí kontrol útoky' if pokr else 'OK    protipříklady: každá kontrola má útok (%d útoků na %d kontrol), pouští je GitHub po nahrání' % (len(PRIPADY), len({p[1] for p in PRIPADY})))
        return 1 if pokr else 0
    vybrane = [p for p in PRIPADY if not argy or p[1] in argy]
    kspusteni = [p for p in vybrane if vse or argy or cache.get(klic(p, ja)) != 'ok']
    if davka is not None: kspusteni = [PRIPADY[int(i)] for i in davka.split(',')]
    if not kspusteni:
        if pokr:
            for c in pokr: print(c)
            print('FAIL  protipříklady: pokrytí kontrol útoky')
            return 1
        print('OK    protipříklady: %d útoků na %d kontrol, žádná kontrola se od posledního úspěchu nezměnila'
              % (len(PRIPADY), len({p[1] for p in PRIPADY})))
        return 0

    if davka is None:
        uklid_opustenych()
        subprocess.run(['git', '-C', ROOT, 'worktree', 'prune'], capture_output=True, env=ENV)
        if len(kspusteni) > DAVKA:
            return vysledek(pokr + souberne([i for i, p in enumerate(PRIPADY) if p in kspusteni]), len(kspusteni))
    W = tempfile.mkdtemp(prefix='proti-').replace('\\', '/') + '/w'
    open(os.path.dirname(W) + '/pid.txt', 'w').write(str(os.getpid()))   # podle něj pozná úklid příštího běhu, že tahle kopie žije
    subprocess.run(['git', '-C', ROOT, 'worktree', 'add', '--detach', '-q', W, 'HEAD'], check=True, env=ENV)
    chyby = []
    try:
        for f in os.listdir(ROOT + '/scripts'):
            if f.startswith('verify_') and f.endswith(('.js', '.py')):   # .py od 2026-10-15 — jinak útok na necommitnutou opravu .py kontroly běžel proti HEAD
                shutil.copyfile(ROOT + '/scripts/' + f, W + '/scripts/' + f)
        cista, dobehl = {}, set()
        for p in kspusteni:
            typ, sk, rel, mode, a, b = p
            moje = [zkouska_utoku(x) if x[0] != 'nesmi' and umi_jen(sk) else None for x in kspusteni if x[1] == sk]
            if sk not in cista:
                cista[sk] = beh(W, sk, '' if None in moje else ','.join(sorted(set(moje))))
                if None not in moje and cista[sk][0] == 3: cista[sk] = (0, '')   # omezený běh bez nálezu
            k0, r0 = cista[sk]
            if k0 is None:
                chyby.append('FAIL  %s: na čisté kopii %s — útok nemá smysl' % (sk, r0))
                continue
            if k0 != 0:
                chyby.append('FAIL  %s: už na čisté kopii exit %d (%s) — útok nemá smysl, nejdřív oprav strom' % (sk, k0, r0[:500]))
                continue
            proc = podstrc(W, rel, mode, a, b)
            if proc:
                chyby.append('FAIL  %s [%s]: podstrčení se neprojevilo (%s) — cílový text se změnil; uprav případ v scripts/protipriklady.py'
                             % (sk, rel, proc))
                if mode not in ('commit', 'commit_append'): vrat(W, rel, mode)   # nepovedený commit nic nevytvořil — reset by sebral skutečný HEAD kopie
                continue
            jen = (umi_jen(sk) and typ != 'nesmi' and zkouska_utoku(p)) or ''
            k1, r1 = beh(W, sk, jen, sk in dobehl)
            if jen and not (k1 == 1 and r1.startswith('FAIL') and '(' + jen + ')' in r1):
                k1, r1 = beh(W, sk)   # mířená zkouška nechytila → rozhodne celá kontrola
            if k1 and r1.startswith('FAIL'): dobehl.add(sk)
            vrat(W, rel, mode)
            if k1 is None:
                chyby.append('FAIL  %s [%s]: s podstrčenou chybou %s — nepočítá se jako chycený' % (sk, rel, r1))
                continue
            spravne = (k1 == 0) if typ == 'nesmi' else (k1 != 0)
            if spravne:
                uloz_cache([klic(p, ja)])
                pismeno = re.match(r'FAIL\s+\((\w)\)', r1 or '')
                if pismeno and umi_jen(sk): uloz_cache([h(json.dumps(p, ensure_ascii=False))], ZKOUSKY, pismeno.group(1))
                print('  ok   %-8s %s [%s]%s' % (typ, sk, rel, ('  | ' + r1[:90]) if r1 else ''))
            elif typ == 'nesmi':
                chyby.append('FAIL  %s [%s]: FALEŠNĚ ČERVENÁ na správném kódu (%s)' % (sk, rel, r1[:90]))
            else:
                os.makedirs(PROPUSTENE, exist_ok=True)
                soub = PROPUSTENE + '/' + time.strftime('%Y%m%d-%H%M%S') + '_' + re.sub(r'[^A-Za-z0-9_.-]', '_', sk + '_' + rel) + '.txt'
                with open(soub, 'w', encoding='utf-8') as f: f.write(POSLEDNI_VYSTUP)
                konec = ' | '.join([l.strip() for l in POSLEDNI_VYSTUP.split('\n') if l.strip()][-2:])[:160]
                chyby.append('FAIL  %s [%s]: kontrola PROPOUŠTÍ podstrčenou chybu (%s) — exit 0; konec výstupu: %s · celý: %s' % (sk, rel, typ, konec, soub))
    finally:
        subprocess.run(['git', '-C', ROOT, 'worktree', 'remove', '--force', W], capture_output=True, env=ENV)
        shutil.rmtree(os.path.dirname(W), ignore_errors=True)
    return vysledek(pokr + chyby, len(kspusteni))


def vysledek(chyby, spusteno):
    for c in chyby:
        print(c)
    if chyby:
        print('FAIL  protipříklady: %d z %d spuštěných útoků nesedí' % (len(chyby), spusteno))
        return 1
    print('OK    protipříklady: %d spuštěno (změněné kontroly), všechny sedí; celkem %d útoků na %d kontrol'
          % (spusteno, len(PRIPADY), len({p[1] for p in PRIPADY})))
    return 0


if __name__ == '__main__':
    sys.exit(main())
