# Gemini — odkud vychází myšlenka ✦ (i runa dne), doslova

**Vlastní jen:** text, který owner vložil 2026-12-05 jako odpověď Gemini na otázku labu 15 (*„Z čeho má myšlenka ✦ vycházet: z textu runy
v Kolekci, z principu sféry, nebo z obrazu?“*), se slovy *„potřebuju od tebe potvrdit, že to už chápeš!“*. **Zdroj:** zpráva ownera
v session 1eb06694. **Datum:** 2026-12-05. **Využito:** [../kruh-rozbor.md](../podklady/kruh-rozbor.md) oddíl 10, kostra-v4.md (H66–H70).
**Ověřeno proti kostře:** „každá runa má 3 různé sféry“ neplatí — runa má tolik sfér, kolik jí význam dovolí (kostra H3; Kenaz jich
v testu má osm, A–H). Ostatní sedí s ownerovými zprávami O6–O9 a odpověďmi 9, 15, 16, 17.

---

Tady je jasné, technicky přesné zadání, které můžeš rovnou poslat Claudovi do labu. Řeší jeho otázku tím, že oddělí zdroj významu od formy vyjádření.

Zadání pro Clauda: Odkud vychází myšlenka `✦` (i Runa dne)
Krátká odpověď: Myšlenka `✦` vychází z principu konkrétní sféry (nikoli obecně z celé runy v Kolekci a nikoli jen jako doslovný popis obrazu), přičemž si z obrazu bere stopu hmoty jako kotvu.

1. Přesná hierarchie (Co z čeho bere)

* Proč NE z obecného textu runy v Kolekci: Každá runa má 3 různé sféry (různé směry napětí). Kdyby myšlenka vycházela jen z obecného popisu runy v Kolekci, opakovala by stále stejné obecné pravdy a nepropojila by se s tím, co se právě odehrálo v konkrétním čtení ani s Runou dne.
* Proč NE jen z doslovného obrazu: Obraz (věty 1–4) ukazuje děj a tření v přítomné scéně (např. zrnko v botě). Kdyby myšlenka jen zopakovala obraz, byla by to duplicita 4. věty.
* Proč ANO z principu konkrétní sféry (s kotvou v hmotě):
   * Sféra určuje směr a životní postoj (jádro myšlenky): Myšlenka `✦` destiluje hlavní princip dané sféry do postoje, který člověka posouvá o krok dál (ne rozkaz k činu, ale posun v tom, jak se na věc dívá).
   * Obraz dodává hmotný slovník (tvar myšlenky): Aby myšlenka nezůstala abstraktním citátem z kalendáře, nese v sobě stopu hmoty z daného světa (cesta, údolí, led, proud, uhlíky, oheň).

2. Propojení s Runou dne (Jedna architektura pro obojí)
Tímto pravidlem se sjednocuje Myšlenka `✦` ve čtení i Runa dne:

1. Runa dne (statická banka v `sfery-vrstvy.json`): Ke každé sféře napíšeme 2–3 statické destiláty principu té sféry (EN + IS, Greynir OK). Když uživatel otevře Runu dne, dostane jednu takovou větu zadarmo.
2. Proklik do Single čtení: Záznam v databázi nese `sphere_id`. Po prokliku se otevře Single čtení téže sféry, takže uživatel v obraze (věty 1–4) uvidí přesně tu životní situaci, ze které ranní myšlenka vzešla.
3. Dynamická myšlenka `✦` na konci čtení: Model dostane jako zdroj princip sféry + kontext právě přečteného obrazu a vygeneruje zakončující myšlenku `✦` (do 12 slov). Vyjde tak ze stejného principu sféry jako Runa dne, ale přirozeně naváže na konkrétní obraz, který uživatel právě dočetl.

3. Pravidla pro psaní a generování myšlenky `✦`

* Úkol: Přenést princip sféry do postoje pro reálný život, který člověka posune dál (ne shrnout děj obrazu, neopakovat 4. větu).
* Tón: Rúnarův hlas — věcný, klidný, bez rozkazů („musíš“, „zkus“), bez cold readingu a u těžkých run bez útěchy.
* Kotva: Obsahuje konkrétní hmotný prvek (ne čistou abstrakci).
* Délka: Max. 12 slov u dynamické myšlenky `✦` ve čtení; 10–16 slov u statických destilátů pro Runu dne.
