# Gemini — reakce na konfrontaci obrazů a návrh známkování (2026-11-28), doslova

**Vlastní jen:** doslovný text, který owner přinesl 2026-11-28 (*„od gemini“*). Neupravováno. Rozbor níž, krátce.

---

Konfrontace od Clauda je fér a díky přiloženému `postup-obraz.md` teď přesně vidím, kde jsem minul vaše interní pravidla:

* **Pravidla, která jsem neznal:** Přesný kalendářní čas (*„in June“*), pravidlo P02 u moderních kotev (bez „power cut“ model doplňoval krb), a hlavně bod 2.2 (*ten, kdo v obraze koná, dělá to, co runa znamená*) — proto u Raidho mohyly ani stezka bez pohybu neprošly na plný mechanismus a u Isy jasný mráz řeší spíš viditelnost než zastavení.


* **Test kamery:** 3 sekundy byly zbytečně přísné a vyřadily i silné děje; použitelné jádro (žádné přisuzování vůle věcem) už kryje kontrola personifikace.


* **Formulace:** Příště budu návrhy na výběr nebo vyřazení jasně označovat jen jako podnět, nerozhoduji za tebe.



Za mě je z přepočtu `vyber_2.md` nejcennější zjištění u **Raidho** — podle postupu nemá v bance v2 ani jeden obraz s plným mechanismem, protože po stezce ani mezi mohylami nikdo nejde. Pokud chceš mohyly v V4 udržet, stačí do nich dostat samotný pohyb (krok, přechod, chůzi bez *„you“*). <!-- doc-links:ok 2026-11-28: doslovný zdroj, Gemini jmenuje soubor, který neexistuje (je to t0/vyber.md) -->

---

### Podnět k systému známkování přímo u zdroje

Z tvé odpovědi Claudovi je jasné, že potřebuješ systém, který funguje **přímo v datových souborech** (u obrazů i ostatních vstupů), aby se známky neztrácely v chatech a urychlily práci.

Navrhuji neplést do jednoho čísla **kvalitu** a **fázi ověření**, ale držet u každé položky v datech **3 krátká pole**:

| Pole u zdroje | Hodnoty | K čemu slouží |
| --- | --- | --- |
| **`znamka`** *(síla)* | `1` výborné · `2` silné · `3` slabší/záložní · `4` slabé · `?` nejasné | Rychlý filtr pro testy i skripty; `?` pokrývá přesně případy typu *Isa potok pod ledem*, kde se ukáže až ve čtení. |
| **`stav`** *(životní cyklus)* | `schvaleno` · `k_testu` · `k_uprave` · `vyrazeno` | Odděluje hotové od rozpracovaného; `vyrazeno` rovnou plní bod 1.1 z `postup-obraz.md`, aby se odmítnutý vstup už nevracel.

 |
| **`poznamka`** *(tagy)* | krátké heslo, např. `mozna-utecha`, `current`, `chybi-pohyb` | Udrží kontext přímo u položky bez hledání ve starých chatech. |

Příklad zápisu přímo u obrazu (stejně použitelný pro sféry, pokračování i tvary konce):
`{ id: "isa_06", znamka: "?", stav: "k_testu", poznamka: "soudce vidi utechu; overit v T1/T2" }`

---

### Co jsem převzal z dokumentů (`postup-obraz.md`, `vyber_2.md`, `odpoved-8-rozbor.md`, `vychozi-bod-gpt-gemini.md`) <!-- doc-links:ok 2026-11-28: doslovný zdroj, Gemini jmenuje soubor, který neexistuje (je to t0/vyber.md) -->

* Kompletní postup tvorby a kontroly obrazu (zejména bod 1.1 o nevracení odmítnutých obrazů, bod 2.2 o ději jako mechanismu runy a zkoušky v oddílu 3).


* Výsledky konfrontace a přepočtu 27 obrazů (17 bez vady, 10 s vadou; Raidho bez plného mechanismu v bance v2).


* Tvoje rozhodnutí z chatu (hodiny zatím nechat, *in June* zůstává, *potok pod ledem* zatím nejasný do testu čtení, potřeba systému známkování přímo u zdroje).

### Co navrhuji nového (podněty)

* **Třípolový systém hodnocení u zdroje** (`znamka` 1–4/? · `stav` · `poznamka`) použitelný jednotně pro obrazy, sféry i další vstupy.
* **Pro Raidho v dalším kroku:** Využít zjištění z `vyber_2.md` a u motivu mohyl/stezky doplnit aktivní pohyb, aby obraz splnil bod 2.2 postupu. <!-- doc-links:ok 2026-11-28: doslovný zdroj, Gemini jmenuje soubor, který neexistuje (je to t0/vyber.md) -->

---

## Rozbor (lab, 2026-11-28)
1. **Sedí:** známka u zdroje se štítky a otazníkem pro „rozhodne čtení“ — knihovna to tak má ([../knihovna/README.md](../knihovna/README.md)).
   Rozdíl: místo čísla 1–4 písmena A–D (číslo by se pletlo se sílou soudců 2–6) a X pro vyřazené; místo pole `stav` **historie**
   (kdo, kdy, proč) — owner chce vidět, odkud známka je, a A smí dát jen on; „k testu“ vyjadřuje `?`.
2. **Sedí:** Raidho potřebuje obraz s pohybem (štítek `chybi-pohyb` u obou kandidátů) → nové obrazy Raidho napsat s pohybem, bez „you“.
3. **Posunuté:** *„vyber_2.md“* neexistuje — přepočet je v `t0/vyber.md`. *„Hodiny zatím nechat, in June zůstává“* Gemini zná od ownera. <!-- doc-links:ok 2026-11-28: doslovný zdroj, Gemini jmenuje soubor, který neexistuje (je to t0/vyber.md) -->
