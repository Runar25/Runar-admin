# Proč se to sype a co nás nejvíc brzdí (CODE-v4, 2026-12-24)

**Stav labu:** uzavřen — návrh řešení přešel do [nápravy](../2026-12-19-kontrola-systemu/naprava.md); tady zůstává měření. Hooky, CLAUDE.md a kontroly vlastní CODE-tune; tenhle lab jen měří a navrhuje.
**Zadání (owner 2026-12-24, doslova):** *„odpovez si na otazku, najdi reseni. slaba a silna mista, precti si co zjistil GPT, porovnej je. silna a slaba
mista a navrhni jeste lepsi reseni. zjisti co nas nevice brzi a navrhni reseni. mas udealt pordobnou, hloubokovou analyzu!!!“*
**Otázka, kterou owner položil GPT** (https://chatgpt.com/share/6b2ced5a-78d0-83eb-b30e-ec0a3cfe5773): *„Můj projekt je rozešel po velmi velkém počtu
souborů … z toho vzniklo monstrum … Agenti ztraci data. Nepamatuji si pravidla … neví jak co zapsali … po druhé zprávě uz jdou jiným směrem … Jak z téhle pasti ven?“*
**Předchůdce:** [kontrola systému 2026-12-19](../2026-12-19-kontrola-systemu/README.md) (CODE-read); její kroky se zavedly 20. 12.

## 1. Moje odpověď (napsaná před přečtením odpovědi GPT)
Past je kruh, který se sám krmí: chyba → nové pravidlo, kontrola nebo text do session → session čte víc → častěji se zhušťuje a zapomíná → další
chyba. Kořen: „platí“ může zapsat stroj bez ownerova ano, a nic se neruší. Řešení: nic nepřidávat, dokud se neubere; platné je jen to, k čemu owner řekl
ano, a těch vět je tak málo, že je přečte; automatický text ubrat u zdroje; staré do archivu; předání nese i způsob práce a schválený vzor.

## 2. Měření
Nástroje: jednorázové skripty nad gitem a přepisy (`~/.claude/projects/C--Users-zkuku/*.jsonl`, jen čtení, duplicity podle uuid).

**Růst repa** (stav ke konci měsíce):
| měsíc | souborů | z toho .md | MB v .md | kontrol `verify_*` |
|---|---|---|---|---|
| 2026-06 | 73 | 13 | 0,14 | 0 |
| 2026-08 | 358 | 139 | 2,21 | 29 |
| 2026-10 | 1715 | 318 | 5,51 | 97 |
| 2026-12 | 2721 | 695 | 10,15 | 115 |

**Kam šly commity** (podíl v %): květen produkt (`v2/`, `web/`, `supabase/`) 80 · srpen 26 · listopad 21 · **prosinec 10**; prosinec dál: obsah run a karet 26,
laby 22, **jen systém o práci 41**.

**Co stojí kolem jedné ownerovy zprávy:**
| období | kroků (medián) | minut (medián / horní čtvrtina) | automatický text na zprávu (znaky) | zhuštění na 100 zpráv |
|---|---|---|---|---|
| srpen | 5 | 5 / 9 | 3 500 | 2,4 |
| listopad | 14 | 6 / 15 | 2 900 | 12 |
| 1.–19. 12. | 18 | 6 / 15 | 11 200 | 11 |
| od 20. 12. | 22 | 9 / 24 | 23 800 (bez přesunutých připomínek asi 17 000) | **23** |

**Z čeho je automatický text** (na zprávu, 1.–19. → od 20. 12.): přidáno ke zprávě (paměti, `uz_vime`, runy) 4 400 → 7 100 · karta session 3 500 → 4 400 ·
zprávy agentů a jiných session 3 300 → 3 800 · připomínky pravidel u nástrojů ≈0 → 7 500 (dřív šly jako zastavení, tedy jinou cestou — přímo se
srovnat nedá) · výtky na konci tahu 200 → 440.
**Z 561 prosincových přídavků „ke zprávě ownera“ se 250 (45 %) spustilo po zprávě agenta, jiné session nebo stroje, ne po ownerově.**

**Obsah:** z 230 řádků vedených jako platné stojí na ownerových jasných slovech 120 ([inventura](../2026-12-24-inventura-v4/README.md)).

**Meze:** souběh, ne důkaz příčiny. Od 20. 12. je jen 128 zpráv a spadá do nich audit se čtyřmi agenty; mezitím se měnil i model. Zhuštění bylo
v listopadu a 1.–19. 12. stejné, ač textu bylo čtyřikrát víc, takže text není jediná příčina (dál práce nástrojů a délka čtených souborů).

## 3. GPT
| silná místa | slabá místa |
|---|---|
| míchá se historie, návrhy a rozhodnutí — souhlasí s inventurou | čtyři vrstvy (platné · specifikace · rozpracované · archiv) už máme od 13.–15. 12. (karta · registr · lab · archiv) a nepomohly |
| neřešit dalším dokumentem o dokumentech | registr rozhodnutí se sedmi údaji na položku a další kontroly = víc psaní a víc textu |
| agent nesmí sám rozhodnout, co platí; rozpor předloží | kolik textu session čte a jak často zapomíná, neřeší (jen krátký CLAUDE.md); hooky naopak přidává |
| napřed inventura, nic nemazat | neřeší, jak owner schvaluje: stovky řádků anglicky nepřečte |
| owner jediná autorita | jeden hlavní agent nad stavem — owner to 23. 12. odmítl (V-38, V-39) |

Na jeho otázku: máme obojí, dokumenty i funkční appku s databází a testy; na appku teď jde desetina commitů.

## 4. Co nás brzdí nejvíc
1. **Nikde není krátké „co platí“, které owner přečte.** Platné je rozlité v kartách, pravidlech, labech a zápisech; polovina z něj není čistě jeho.
   Session si z toho skládá pravdu sama, pokaždé jinak.
2. **Session čte čím dál víc strojového textu:** na jednu ownerovu zprávu z 3 000 znaků v listopadu na 11 000 a pak aspoň 17 000; skoro polovina přídavků se spouští po zprávách strojů.
3. **Jen se přidává:** za chybu pravidlo, kontrola, lab; nic neodchází.

## 5. Řešení
1. **List „Platí“ od nuly, ne opravou 230 řádků.** Pro jedno téma nejvýš asi deset vět; do listu jde jen to, na co owner teď řekne ano (česky ve zprávě,
   v listu EN + IS a jeho slova). Staré karty jdou po tématech do archivu jako zásoba, nic se nemaže. Začít jedním čtením jedné runy (Kenaz).
2. **Zkouška listu:** čerstvá session dostane jen list a schválený vzor a napíše jednu ukázku. Nepozná-li ji owner jako naši, v listu něco chybí.
   Teprve po úspěšné zkoušce jde staré téma do archivu.
3. **Ubrat strojový text** (CODE-tune): nic nepřidávat ke zprávám strojů a jiných session; připomínky u nástrojů jen jednou za session; karta session
   po zhuštění jen ownerova poslední slova a další krok; rozbory run nepřipojovat samy. Cíl: pod listopadových 3 000 znaků na zprávu.
4. **Dokud není 1 a 3 hotové, nic nového:** žádné nové pravidlo, kontrola, hook ani lab.
5. **Za týden změřit** tři čísla z oddílu 2 (automatický text, zhuštění, podíl produktu) těmiž skripty.

**Slabá místa:** co owner řekl dřív a list to nemá, přestane platit, dokud to nezmíní (najde se v archivu) · list stojí jeho čas: deset ano/ne na téma ·
ubraná připomínka může vrátit starou chybu — vrátí se jen ta, která se opravdu zopakuje.
**Jde to ještě lépe?** Ano, pořadím: napřed bod 3 (nestojí ownera nic a pomůže hned), pak list pro Kenaz. Dál už jen měřením; další vrstva
pravidel nebo hlídací session by zopakovala kruh z oddílu 1.

## 6. Po ownerově odpovědi (2026-12-24)
**Owner:** *„7. proto jsme navrhovali kostru v4. tak aby tam byla hyrarchie co je posledni a co plati. 1. tak to je sai hodne spatne! jak z toho ven?
chci nejlepsi mozne reserni ke vsem bodum! code read pracuje na nestihleni a uprave memory.md, working style. atd. muzes si to nacist.“*

Návrh listu od nuly (oddíl 5 bod 1) **stahuji**: vedle kostry by vznikl druhý seznam. Hierarchie v kostře je (registr → karta → lab), ale má tři díry.

### 6.1 Proč hierarchie nezabrala
| díra | doklad | oprava |
|---|---|---|
| značku „platí“ si dává sama session, která píše: kontrola chce jen, aby řádek citoval bod, který **ona** nazvala rozhodnutím nebo směrem | `verify_kostra_v4.js` (typy rozhodnutí · pokyn · směr); z 241 výroků jsme 17 vedli jinak; v citacích 61 platných je otazník; ze 74 řádků karet, které nejsou čistě jeho, prošlo kontrolou 69 | ✅ jen po jeho „ano“ na tu přesnou větu (v registru věta i „ano“); bez toho 🔶 návrh |
| jeho poslední slovo je v pořadí až poslední: „produkce → karta → nejnovější záznam“ | `kostra/KOSTRA.md` „When two records disagree“, CLAUDE.md §20 | dvě otázky zvlášť: jak to **má být** → jeho poslední potvrzené slovo, pak karta; jak to **teď funguje** → kód |
| nový řádek se přidá vedle starého | 20 rozporů v [inventuře](../2026-12-24-inventura-v4/README.md) | nový řádek říká, který nahrazuje; starý z karty pryč (zůstane v registru a gitu) |

**Přechod:** 74 řádků karet V4 přeznačit na 🔶 (nic se nemaže, vratné); 82 zůstane ✅ prozatím. Potvrzovat po tématech, asi 10 vět, až se na tématu pracuje.
Stejný princip navrhuje CODE-read pro pravidla práce (R-47, věta 8) — jedno pravidlo pro obojí, ne dvě.

### 6.2 Strojový text (bod 1)
Od 20. 12. přidávají hooky asi 18 000 znaků na jednu ownerovu zprávu (148 zpráv). Paměťová pravidla se z 86 % a souhrny run z 92 % přidávají ke zprávám strojů.
| úprava (CODE-tune) | ubere na zprávu |
|---|---|
| nic nepřidávat ke zprávám agentů, jiných session a úloh na pozadí | 4 300 |
| připomínka u nástroje jen odkaz, jednou za session, neopakovat po zhuštění | 5 700 |
| karta po zhuštění: ownerova poslední slova a další krok, do 2 500 znaků | 2 700 |
| souhrn runy jedním řádkem | 200 |
| **zbyde** | **asi 5 000** |
Odhad z délek v přepisech, ne z provedené úpravy. Kruh: po zhuštění se pravidla ukazují znovu → víc textu → další zhuštění.

### 6.3 Ostatní body
- **Práce mimo appku (bod 2):** na systému se pracuje, jen když o to owner požádá; co session cestou najde, zapíše jedním řádkem a řeší to týdenní údržba (owner 24. 12. *„jednou tydne“*).
- **Proč minulá náprava nepomohla (bod 3):** najednou se změnilo víc věcí a výsledek se neměřil. Vždy jedna změna s číslem, které má pohnout; za týden změřit; nepohne-li, vrátit.
- **Slabá místa (bod 7):** starší výrok nevypadne (řádek zůstane jako 🔶 a při práci na tématu se ukáže s citací) · ownerův čas jen u tématu, na kterém se pracuje, odpověď čísly · vrátí-li se po ubrání připomínky stará chyba, vrátí se jen ta jedna.
- **Zkouška (zůstává):** po potvrzení tématu napíše čerstvá session ukázku jen z karty a schváleného vzoru.
**Jde to ještě lépe?** Stroj umí ověřit, že ownerovo „ano“ v konverzaci opravdu padlo (`citace_ownera.py` hledá v přepisech); úsudek, co jeho otázka znamená, pak nepotřebuje nikdo.
