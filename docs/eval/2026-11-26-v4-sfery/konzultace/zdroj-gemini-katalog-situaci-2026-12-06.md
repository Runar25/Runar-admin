# Gemini: kontrola katalogu lidských situací (doslova)

**Zdroj:** Gemini, vložil owner do session V4 · **Datum:** 2026-12-06 · **Využito:** [../knihovna/lidske-situace.md](../knihovna/lidske-situace.md) oddíl 4.

---

Ano, přesně tak — ten katalog (`lidske-situace.md`) je přesně ten chybějící most mezi abstraktní runou a tím, aby se v čtení poznal dnešní člověk. Celkově nám to říká, že se Rúnar V4 přepíná z „popisování přírody“ na **překlad moderní psychologie a mezilidské dynamiky do jazyka severu**.

Zároveň je v tom katalogu vidět, proč některé řádky zatím drhnou:

1. **Dvě odlišné roviny v jednom pytli:** Zatímco tvé vstupy a část mých bodů jsou **čisté reakční smyčky** (*dva sedí mlčky na lavičce, domýšlí si místo otázky*), starší body od GPT z listopadu 2026 jsou často jen **statické stavy nebo obecné pravdy** (*„touha někam patřit“*, *„náhodné setkání, které změní život“*), z kterých nepostavíš živý děj.


2. **Bez napojení na sféry nedávají smysl:** Jakmile bude mít každá runa 3–4 sféry, každá lidská situace musí přesně sednout pod **jednu konkrétní sféru** (tak jak už to má Kenaz v oddílu 2) — protože právě ta situace určuje, na jaký lidský detail se má v 2. a 3. větě ukázat.


3. **Kde jsou nejpřesnější přesuny a přepisy v katalogu:**

| Původní situace / zařazení | Proč to nesedí | Kam přesunout / jak přepsat do dynamiky |
| --- | --- | --- |
| **„tvoření bez uznání“** *(Kenaz – nezařazené)* | Kenaz není o vnějším potlesku, ale o vnitřním ohni a tvaru.

 | Přesunout pod **Sowilo** (*touha být viděn*) nebo **Fehu** (*práce, která ztrácí hodnotu*), u Kenazu nahradit situací: *„rozpracuje deset věcí najednou a žádnou nedotáhne do tvaru“*.

 |
| **„člověk čeká na někoho, kdo nikdy přijít nechtěl“** *(Bez runy)* | V Kostře visí jako nezařazená; nese ale čistý střet iluze a reality.

 | Zařadit pod **Isa** (sféra *strnulost / odmítání pohybu*, kde člověk drží místo, i když se druhá strana nepohnula) nebo **Laguz** (*klidná hladina zakrývá proud, který jde pryč*).

 |
| **„příliš mnoho světla (všechno rozebere, až ztratí schopnost prožít)“** *(Kenaz)* | Skvělý stín Kenazu (*oslnění*), ale v katalogu nemá svou sféru.

 | Ponechat u **Kenaz** a postavit pro ni samostatnou sféru (vedle S1–S3) — přesně tohle je moderní fenomén „overthinking / analytická paralýza“, který dnešní lidé okamžitě znají.

 |
| **„čeká na lepší příležitost něco říct“** *(Ansuz)* | Je to stejný princip jako u Wunja (*čeká na lepší počasí*), jen v řeči.

 | Přepsat do aktivního napětí pro sféru **Nevyslovené slovo**: *„drží důležitou větu v kapse a čeká na ‚čistý stůl‘, až chvíle sama odejde“*.

 |
| **„tichý dluh / neschopnost přijmout pomoc“** *(Fehu i Gebo)* | Duplicita mezi Fehu a Gebo (obě mají almost totožné znění).

 | Z **Fehu** smazat (Fehu je o oběhu energie a hodnotě v pohybu) a nechat výhradně v **Gebo** (sféra *Přijmout*, kde je dar břemenem, dokud se nezaplatí).

 |
| **„přílišná ochrana, která omezuje svobodu“** *(Algiz)* vs. **„přehnaná péče“** *(Berkana)* | Často se pletou — hranice mezi obranou a péčí bývá v texteč neostrá.

 | U **Algiz** zpřesnit na *strach ze světa* (*„postaví tak vysokou zeď, že dovnitř neprojde ani pomoc“*), u **Berkana** na *dušení růstu* (*„nenechá druhou stranu udělat vlastní chybu“*).

 |

---

### Kam nás to celkově posouvá v architektuře V4

1. **Vzniká pevná datová trojice pro každou sféru:**
Jakmile tohle dotáhneme, každá sféra v `sfery-vrstvy.json` bude mít tři jasné vrstvy zadání:
* **Obraz (Věta 1):** Islandská příroda a vrstvy runy (fyzický děj).


* **Lidská situace (Věty 2–3):** Konkrétní moderní reakční smyčka z tohoto katalogu (aby se v tom člověk poznal bez mobilů a moderních rekvizit).


* **Princip sféry (Runa dne + ✦):** Posun o krok dál.




2. **Vyřeší to otevřený bod 40 (Ask Rúnar):**
V Kostře je zapsáno, že 32 ze 46 vět v Asku dnes jen opakuje čtení. Pokud **čtení (věty 1–4)** použije **jednu** lidskou situaci ze sféry a **Ask** sáhne po **druhé (alternativní)** situaci z téže sféry (nebo otočí minci na druhou možnost, kterou situace skrývá), Ask okamžitě přestane opakovat čtení a otevře nový úhel.


3. **Praktický další krok (držíme pravidlo H80 — nejdřív Kenaz):**
Doplnit do oddílu 2 katalogu chybějící lidské situace pro **sféry G (společný oheň)** a **H (předané světlo)** u Kenazu a vytvořit sféru pro **oslnění (příliš mnoho světla)**. Jakmile tohle bude sedět u Kenazu, máme ověřenou šablonu pro rozdělení zbylých 24 run. Chceš teď navrhnout přesné situace pro ty tři zbývající sféry Kenazu?
