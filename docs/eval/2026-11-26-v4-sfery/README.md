# Rúnar V4 — lab (od 2026-11-26)

**Tenhle soubor vlastní jen:** vstup do složky — co V4 je, kde co leží a co dál. **Platný stav V4 je v jednom souboru:
[kostra-v4.md](kostra-v4.md)** (runa dne, single čtení, spready, otevřené otázky). Lane: CODE-read, produkční kód nesahá
(owner 2026-11-26: *„může spadat pod read, ale jeho úkol bude pracovat na Rúnar V4“*). Rozhodnutí: `RUNAR_DECISIONS.md` 2026-11-26 (4)–(10).

## Co je V4
Owner 2026-11-26: *„úplně nový pohled na výklad od Rúnara. S V3 toho nebude mít možná až tak společného.“* V3 (k ledu od 2026-11-09,
`docs/eval/2026-10-23-v3-charakter/v3-k-ledu.md`) přestavovala prompt, ale model dál psal celé čtení. V4 mění, kdo text píše: předem napsaný
a ověřený obraz runy a sféry; model jen v Asku (zatím návrh). Vzniklo z rozhovoru ownera s Gemini.

## Kde co leží
| soubor | co vlastní |
|---|---|
| [kostra-v4.md](kostra-v4.md) | **jediná kostra V4** — co platí teď, podle částí systému; otevřené jen v oddílu 8 (přestavěno 2026-12-03) |
| [kostra-v4-historie.md](kostra-v4-historie.md) | původní kostra do 2026-12-03: ownerova slova doslova (H1–H55), jen záznam |
| [pruchod-chata.md](pruchod-chata.md) | jeden obraz (Gebo, chata v horách) celou cestou: musí mít sféra stejný obraz (jádro × povrch), co musí obraz splnit pro čtení, ukázková čtení |
| [system-obrazu.md](system-obrazu.md) | **jak vzniká obraz**: příčiny selhání, pojmy (vrstva, sféra, slovo, jeviště, obraz), postup, stroj, ukázka Hagalaz |
| [vychozi-bod-gpt-gemini.md](vychozi-bod-gpt-gemini.md) | společný výchozí bod pro GPT a Gemini — přepisuje se z kostry, ne naopak |
| [runa-dne.md](runa-dne.md) | pracovní záznam runy dne: rozhodnutí v pořadí, návrhy vět Kenaz a jejich kontrola |
| [emoce.md](emoce.md) | odkud je devítka emocí (naše P10 × Gemini) a proč takhle |
| [emoce-ve-cteni-resers.md](emoce-ve-cteni-resers.md) | kam emoce dosedá ve výkladu podle praxe a výzkumu (runy, tarot, astrologie, aplikace) |
| [zasady-pusobeni.md](zasady-pusobeni.md) | co owner řekl s Gemini o tom, jak má Rúnar na člověka působit, a co Gemini navrhl |
| [v4-v2-mapa.md](v4-v2-mapa.md) | co z V4 už máme ve v2 pod jiným jménem, co je opravdu nové |
| [knihovna/](knihovna/README.md) | **vstupy V4 se známkou u zdroje** (A–D, X, ?; historie kdo/kdy/proč); sféry a vrstvy run (`sfery-vrstvy.json`), návrhy obrazů (`obrazy-navrh.json`), odmítnuté v `stare/` |
| [plan-testu.md](plan-testu.md) | plán testů single čtení T0–T6: co rozhodnou, předpověď z v2, jak se měří |
| [pokracovani-obrazu.md](pokracovani-obrazu.md) | jeden obraz, víc pokračování (druhy věty 3), cesty definiční věty, co říká psychologie — návrhy k testu |
| [v2-v4-rozbor.md](v2-v4-rozbor.md) | hlubší srovnání v2 × V4 (vrstvy zadání, věty, emoce, třídění obrazů v2, postup lab → kód) s návrhy |
| [inventura-aspekty-sfery.md](inventura-aspekty-sfery.md) | které stránky run už má banka obrazů v2 (vodítko pro sféry; obrazy V4 jsou nové) |
| [konzultace/](konzultace/) | rozhovor s Gemini doslova a jeho rozbory — historie, ne platný stav |
| [skripty/](skripty/) | skript inventury (bez API) |
| [test-zameny/](test-zameny/README.md) | slepý test záměny sfér pěti run, 2026-11-27 — od 2026-11-28 jen údaj (záměna není vada) |

**Konzultace s Gemini (pořadí):** [zdroj-gemini-architektura.pdf](konzultace/zdroj-gemini-architektura.pdf) (výchozí rozhovor) →
[pro-gemini-1.md](konzultace/pro-gemini-1.md) (náš podklad) → [zdroj-gemini-odpoved-1.md](konzultace/zdroj-gemini-odpoved-1.md) →
[odpoved-1-rozbor.md](konzultace/odpoved-1-rozbor.md) → [zdroj-gemini-odpoved-2.md](konzultace/zdroj-gemini-odpoved-2.md) ·
runa dne: [zdroj-gemini-runa-dne-architektura.md](konzultace/zdroj-gemini-runa-dne-architektura.md) · kolo 3 na kostru (oddíl 9):
[zdroj-gemini-odpoved-3.md](konzultace/zdroj-gemini-odpoved-3.md) → [odpoved-3-rozbor.md](konzultace/odpoved-3-rozbor.md) · co je sféra
(owner × Gemini × GPT, 2026-11-27): [zdroj-gemini-kenaz-oblasti.txt](konzultace/zdroj-gemini-kenaz-oblasti.txt) (předchůdce) →
[zdroj-gemini-gpt-sfery.txt](konzultace/zdroj-gemini-gpt-sfery.txt) → [sfery-2026-11-27-rozbor.md](konzultace/sfery-2026-11-27-rozbor.md)
(kritika + návrh, jak V4 třídit) · na rozbor v2 × V4 (2026-11-28): [zdroj-gemini-odpoved-4.md](konzultace/zdroj-gemini-odpoved-4.md) →
[odpoved-4-rozbor.md](konzultace/odpoved-4-rozbor.md) · na pokračování obrazu a záměnu: [zdroj-gemini-odpoved-5.md](konzultace/zdroj-gemini-odpoved-5.md)
→ [odpoved-5-rozbor.md](konzultace/odpoved-5-rozbor.md) · na plán testů: [zdroj-gemini-odpoved-6.md](konzultace/zdroj-gemini-odpoved-6.md) →
[odpoved-6-rozbor.md](konzultace/odpoved-6-rozbor.md) · [zdroj-gemini-odpoved-7.md](konzultace/zdroj-gemini-odpoved-7.md) →
[odpoved-7-rozbor.md](konzultace/odpoved-7-rozbor.md) · konfrontace obrazů: [zdroj-gemini-odpoved-8.md](konzultace/zdroj-gemini-odpoved-8.md) →
[odpoved-8-rozbor.md](konzultace/odpoved-8-rozbor.md) · známkování: [zdroj-gemini-odpoved-9.md](konzultace/zdroj-gemini-odpoved-9.md) ·
k T1, T2 a „you“: [zdroj-gemini-odpoved-10.md](konzultace/zdroj-gemini-odpoved-10.md) → [odpoved-10-rozbor.md](konzultace/odpoved-10-rozbor.md) · reakce: [zdroj-gemini-odpoved-11.md](konzultace/zdroj-gemini-odpoved-11.md).

## Co dál (stav 2026-12-03)
1. Owner rozhodne otevřené věci — jediné místo je [kostra-v4.md](kostra-v4.md) oddíl 8 (dřív 8a); hlavně schválení sil a sfér Isa, Raidho,
   Gebo, Hagalaz (8.37).
2. Obrazy podle systému ([system-obrazu.md](system-obrazu.md) oddíl 7) pro schválené sféry: 1–3 na sféru, měřené proti ownerovým pochváleným
   obrazům ([knihovna/pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json)); ukázka Hagalaz hotová, citová váha u vlny malá.
3. Test dramaturgie čtyř vět (věty 3 a 4 neověřené — kostra oddíl 5).
4. Runa dne Kenaz: věty ve tvaru obraz + význam, třetí osoba, islandsky od začátku.
5. Ukázka sfér v Kolekci run — napřed ukázka, pak rozhodnutí (kostra H9).
6. Až bude single: spready.
