# Pravidla: jeden domov a spoušť ve chvíli činu — plán (CODE-tune, 2026-12-03)

**Zadání:** owner 2026-12-03 *„nedodržíš, co máš v paměti. Neplatí jen pro tuhle událost, ale pro všechno! Jak to napravit?“* (lab V4,
předáno CODE-tune) a *„jak dobře jsou všechna pravidla, paměť a další pomocné soubory organizované? čekám tam chaos.“* → *„13. ano“*
(připravit plán sloučení do jednoho domova spolu se spoušťmi pravidel z paměti). Stav měření: `RUNAR_DECISIONS.md` 2026-12-03 (5).
Tenhle soubor vlastní jen plán; po schválení se z něj stane postup a výsledky půjdou do DECISIONS.

## Proč (změřeno)
- Pravidla, podle kterých se jedná, bydlí nejméně na sedmi místech: CLAUDE.md (196 ř.), `memory/working-style.md` (180), 52 feedback
  pamětí (1 696), `docs/pravidla-duvody.md` (421), `docs/postup-obraz.md` (93), `docs/kostra/KOSTRA.md` (383), RUNAR_DESIGN „Slova, která
  dáváme modelu“ — dohromady přes 3 000 řádků. Žádná session je ve chvíli práce nemá na očích.
- Z 52 pamětí je 18 v mapě pravidel (ukáže je hook při prvním dotyku souboru), 4 jmenuje kód a 30 nedrží nic. Mapa se řídí SOUBORY;
  těch 30 se týká SITUACÍ (ownerova věta do kostry, zpráva jiné session, měření 0/N, nasazení).
- Audit 2026-11-26: ze 116 stížností „máš to zapsané“ 52× pravidlo zapsané, ale ve chvíli práce neukázané; 14× ukázané a přejité.
- Šum: kontrola „podobná místa“ 116 zarážek, 60 beze změny (`scripts/utils/sum_hooku.py`) — přebytek zarážek učí session přecházet.

## Cílový tvar — každé pravidlo na jednom místě, s jedním nosičem
| druh | domov | co tam smí být |
|---|---|---|
| platí vždy | `CLAUDE.md` (strop 200 ř.) | příkaz + past, odkaz na důvod |
| platí v situaci | jedna feedback paměť | pravidlo, *Why*, *How to apply* + **spoušť** ve frontmatteru |
| postup jednoho řemesla | `docs/postup-*.md` | kroky; pravidla jen odkazem na paměť / § |
| důvody, doklady, historie | `docs/pravidla-duvody.md`, DECISIONS | nikdy pravidlo, jen proč |

**Spoušť** (frontmatter paměti, jediné místo): `soubor:` glob · `text:` regex v tom, co session zapisuje nebo posílá (Edit/Write, patch
skript, závěrečná zpráva) · `udalost:` (zpráva jiné session, načtené hlášení, pokus přes API, nasazení) · nebo `nevynutitelne: proč`.
Hook (`pravidla_pri_dotyku.py`) čte spouště živě z pamětí a pravidlo ukáže pokaždé, když spoušť nastane (jednou na obsah), ne jen
při prvním dotyku za session. Seznamy `pamet` v `pravidla_mapa.json` zmizí — nahradí je spouště (pravidlo 2026-11-26: nosič nahrazuje,
nepřidává). `verify_nosice.js` se rozšíří na paměť: feedback bez spouště nebo bez věty „nevynutitelné, protože…“ neprojde smoke.

## Kroky
0. **Měření napřed (bez API):** kniha selhání + 116 případů auditu 2026-11-26 — u kolika by navržená spoušť nastala ve chvíli chyby.
   Rozhoduje, jestli se stavba vyplatí; pod ~50 % zachycených tříd „zapsáno-neukázáno“ se plán vrací k ownerovi.
1. **Inventura:** každé pravidlo ze sedmi domovů do jedné tabulky — co říká, kde všude stojí, cílový domov, návrh spouště. Duplicity
   a pravidla, která přebilo novější rozhodnutí, se označí. Tabulka ownerovi před přesuny.
2. **Spouště:** frontmatter + čtení v hooku + rozšíření `verify_nosice.js`; útoky do `protipriklady.py`.
3. **Přesuny:** working-style rozdělit (pravidla → paměť se spouští / CLAUDE.md, zbytek „kde ukládat soubory“ jako odkaz), duplicity pryč,
   postupy jen odkazují. Každý přesun = malý commit, doc-links a délky zelené.
4. **Zarážka pro ownerovy citace** (pravidlo `ownerovo-slovo-neni-spec`, porušeno 4×): zápis ownerovy citace do kánonu nese, čím věta je
   (rozhodnutí / směr / otázka / pochybnost / příklad); otázka ani pochybnost nestojí jako „Rozhodl“. Vzor `scripts/verify_kostra_v4.js`.
   Rozsah (všude, nebo jen kostry) rozhodne owner.
5. **Účinnost:** po dvou týdnech kniha selhání (stejná třída se nesmí vrátit) a `sum_hooku.py` (podíl zarážek beze změny nesmí stoupnout).

## Hranice
Hook vidí jen to, co session zapisuje a posílá, ne její úvahu. Pravidla úsudku umí ukázat ve správnou chvíli; vynutit jen ta se stopou
v textu (krok 4). Měření v kroku 0 je zpětné — tvrdí, kdy by spoušť nastala, ne že by session pak jednala jinak.
