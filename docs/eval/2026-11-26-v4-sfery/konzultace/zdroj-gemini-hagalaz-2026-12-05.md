# Gemini — Hagalaz bez útěchy podle kostry (2026-12-05), doslova

**Vlastní jen:** text, který owner vložil 2026-12-05 se slovy *„hagalaz od gemini, podle kostry ne podle toho, jak se má tvořit obraz. což si
nejsem jistý, jestli ty sám jsi udělal.“* **Zdroj:** zpráva ownera v session 1eb06694. **Datum:** 2026-12-05. **Využito:**
[../kruh-rozbor.md](../podklady/kruh-rozbor.md) oddíl 16 (kontrola proti postupu obrazu a kostře).

---

Podle aktuální kostry (pravidla 4J1 zrcadlo/ne orákulum, 4J5 těžká runa nikdy neutěšuje a 4J8 slovníková definice/popis runy patří mimo čtení, zatímco samotné čtení jede ze sfér a vrstev) je příčina těch 17 z 19 selhání jasná: model bere doslovný konec z popisu runy („co po tom zůstane“) a sám na něj začne odpovídat.

Aby model přestal vymýšlet útěchu a zároveň se neztratil smysl Hagalazu (narušení → konec starého → nový stav), musí se to v kostře rozdělit do tří přesných míst:

1. Odříznout popis runy od generování čtení (Pravidlo 4J8)

* Model při psaní 4 vět nesmí dostávat do promptu obecný popis runy z Kolekce (kde stojí „a co po tom zůstane, když bouře přejde?“).
* Obecný popis runy zůstává jen v Kolekci / pod čtením jako statický text pro uživatele (tam ta otevřená otázka nikomu neškodí, protože ji model nedopisuje).
* Model při čtení pracuje výhradně se sférou, jejími vrstvami a obrazem (Oddíl 4 a 5 Kostry).

2. Jak mají vypadat samotné 4 věty Hagalazu (Bez doplňování útěchy)
V každé ze tří sfér Hagalazu (jak jsou navržené v `system-obrazu.md` a `obrazy-navrh.json`) drží věty jen čistou fyziku dopadu, bez slibu, že „něco nového vyroste“:

* S1 Narušení (Vlna na pláži):
   * Věty 1–3: Vlna doběhne dál než ostatní a vezme boty i deku; vnější síla se neptá, co bylo bezpečně uložené; ztráta přichází bez varování a bez viny.
   * Věta 4 (Hrot): Nezůstává u „co nového přijde“, ale míří na přítomný dopad — např. „Co se stane s plánem cesty ve chvíli, kdy to, na čem stál, zmizí jedním rázem?“
* S2 Po bouři (Pobřeží — břeh pryč, vrak odkrytý, skála stojí):
   * Věty 1–3: Bouře odnesla břeh, odkryla starý vrak a nechala stát jen holou skálu; to, co bylo skryté pod povrchem, je najednou vidět, a to slabé zmizelo.
   * Věta 4 (Hrot): Nepřidává žádnou naději na obnovu, jen konfrontuje holý stav po úderu — např. „Co zůstává stát na očích ve chvíli, kdy bouře smete všechno, co to dosud zakrývalo?“ (Tady je „co zůstává“ čistá fyzikální inventura skály a vraku, ne slib útěchy.)
* S3 Postaru to nejde (Skriða — sesuv vzal stezku, výstup začíná z vedlejšího údolí):
   * Věty 1–3: Sesuv smetl starou stezku a cesta musí začít z vedlejšího údolí; původní směr je uzavřený a snaha jít po staré trase nikam nevede.
   * Věta 4 (Hrot): Míří na cenu změny, ne na úlevu — např. „Kolik síly se ještě vydává na cestu, která už pod sutí neexistuje?“

3. Jak má vypadat Myšlenka ✦ (i Runa dne) u Hagalazu
Podle pravidla z Oddílu 5 má myšlenka `✦` posunout pohled člověka o krok dál, ale podléhá `4J5` (žádná útěcha):

* Zakázáno (útěcha / slib): „✦ Po každé bouři vyjde slunce a ukáže se nová cesta.“
* Správně podle kostry (střízlivý posun pohledu):
   * S1: „✦ What was never bolted down does not ask permission before it leaves.“
   * S2: „✦ When the storm strips the shore, only what carries its own weight remains.“
   * S3: „✦ When the old path is gone, energy goes into finding the next valley, not mourning the trail.“

Shrnutí pro zapsání do Kostry (uzavření bodu 29 v Oddílu 8)

1. Generátor čtení nedostává na vstupu popis runy z Kolekce (tím zmizí návodná otázka „a co po tom zůstane“, kterou model dopsal v 17 z 19 případů).
2. Sféry a obrazy Hagalazu popisují pouze dopad, obnažení a uzavření staré cesty — žádný výhled na „nový začátek“ nebo „úlevu“.
3. Otázka v popisu runy v Kolekci zůstává jen jako statický text pro čtenáře, nikdy jako zadání pro model.
