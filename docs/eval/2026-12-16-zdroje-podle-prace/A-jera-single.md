# Jera — single čtení (návrh k posouzení)

## Co uživatel uvidí v appce

Nad čtením (řádek nad čteními, `UI_TEXT.hero_quote`):
> The runes do not predict your fate.
> They show where to look.

Hlavička: kámen runy ᛃ (kresba `runeSvg`, s rámem) a vedle něj **JERA**

Čtení:

> The oven is open and the kitchen warm, but your eye stays on the crust, golden and crackling. Jera embodies right timing, which cannot be hurried and will not wait. Sooner, the middle would be dough; later, the edge would turn bitter. Something in your life may be that ready now, made of what went in unseen.

Myšlenka pod čtením (v appce s pírkem Huginna místo ✦; vidí ji každý přihlášený tarif s `reading_thought`, tj. i Rune Seeker):

> Notice what grows from what was tended, and from what was not.

## Z čeho čtení vzniklo (vstupy, jak by je dal dnešní builder)

Prompt jsem nesložil ručně: postavil jsem ho produkčními funkcemi (`buildReadingPromptSingle` + `_promptKonec('SINGLE', …)`) lokálně ve vm, bez volání API, se seedem losu 1 a dnešním datem (16. 12. = studená sezóna). Skript: `C:\Users\zkuku\AppData\Local\Temp\claude\f94609be55b8f08e\12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b\scratchpad\prompt_jera.js`.

| vstup | hodnota v tomto losu |
|---|---|
| formulář | prázdný: bez jména, oblasti, „co hledám“, záměru i vlastní otázky (nejčastější případ) |
| obraz (`RUNE_IMAGES`) | *You take the bread out of the oven at just the right moment, and the crust is golden.* (aspekt `right timing`, registr D) |
| úhel (`READING_ANGLES`) | *Open with one quick glance at the whole image, then let everything fall away but one.* |
| věta 2 (esence) | musí začínat „Jera embodies“ a říct stranu runy, kterou obraz drží, srozumitelně pro někoho, kdo runy nezná |
| délka (`LENGTH_BUDGETS`) | 4 krátké věty, 50–58 slov → čtení má 57 slov (18 · 12 · 12 · 15) |
| konec | most: stav, který *může* platit v životě člověka, bez rady; roste z otázky runy z Kolekce („what are you harvesting in your life now — and what did you sow long before…“) |
| myšlenka ✦ | jedna věta, nejvýš 12 slov (má 12), z 3. odstavce textu Jery v Kolekci („The reward does not come at once. What was tended may bear fruit; neglect shows too — not as punishment.“), obrácená k člověku jako otázka nebo tiché pozvání |

Detail, který obraz nejmenuje (pokyn „down to one detail the sentence does not name“): kůrka, která praská, když chladne.

## Kontrola proti pravidlům (moje, ne slepý soudce)
1. Bez tvrzení o člověku: jediná věta o životě je most („may be“), „your eye stays“ je uvnitř obrazu.
2. Bez rady: žádný pokyn; ✦ „Notice…“ je tiché pozvání, které `THOUGHT_LINE` výslovně dovoluje.
3. Napětí a cena (`kostra/runar.md`, silné čtení): věta 2 má dvě strany (nedá se urychlit × nepočká), věta 3 platí cenu za obě chyby (těsto × hořký okraj).
4. Bez času a délek (T09): „Sooner / later“ míří na okamžik v obraze, ne na minulost člověka; „long before“ z otázky runy jsem záměrně nepřevzal.
5. Technika (T11): trouba ve vzorech zakázaných slov není a obraz je v produkční bance.
6. ✦ nese obě strany odstavce (co se pečovalo i co ne), ne útěchu a ne obraz.
7. Hranice: text jsem napsal já podle produkčního promptu; produkční model (`SOL_MODEL`) ho nepsal a slepý čtenář ho nečetl. Islandskou verzi jsem nepsal (zadání bylo EN).

## Odkud jsem bral
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-character.js` — `buildReadingPromptSingle` a `RP_SINGLE.en` (skladba promptu), obrazy Jery v `RUNE_IMAGES` (vylosovaný chléb z trouby), `THOUGHT_LINE` / `THOUGHT_ODSTAVEC` (Jera bere 3. odstavec) a `_promptKonec`, systémový prompt (`buildSysPrompt`: druhá osoba, věty o jedné až dvou klauzích, zákaz klišé), `SFERY_RUN` / `SFERY_VETY` (ověřeno, že Jera v appce sféru nemá, jde tedy cestou v2).
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-utils.js` — losy úhlu, délky a tvaru konce (`READING_ANGLES`, `LENGTH_BUDGETS`, `_endingShape`, `_konecSOtazkouRuny`), spuštěné přes builder.
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-translations.js` — text Jery v Kolekci (`UI_TEXT.en.coll_rune.Jera`: zdroj ✦ a otázka runy pro konec) a řádek nad čtením (`hero_quote`).
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-runes.js` — klíčová slova Jery (harvest, cycle, patience, right timing, reward).
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-config.js` — `TIERS.*.reading_thought` (kdo myšlenku vidí).
- `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-reading.js` — co se zobrazí: hlavička s kamenem a jménem runy (`_paintReadingHeader`), myšlenka zvlášť pod čtením s pírkem (`_splitThought`, `_paintThought`).
- `C:\Users\zkuku\Downloads\Runar-admin\kostra\cteni-v2.md` — stavba single čtení dnešní appky (scéna × vztah × most, most jako možnost, délka).
- `C:\Users\zkuku\Downloads\Runar-admin\kostra\runar.md` — hlas, zákaz tvrzení o člověku a rady, silné čtení (napětí, dynamika, cena).
- `C:\Users\zkuku\Downloads\Runar-admin\kostra\pravidla-textu.json` — T09 (čas), T11 (technika), T02/T03.
- `C:\Users\zkuku\Downloads\Runar-admin\docs\eval\2026-11-26-v4-sfery\kostra-v4\single.md` a `...\knihovna\sfery-vrstvy.json` — přečteno pro srovnání (Jera má ve V4 sféru S1 „obrat, který ještě není vidět“), do textu jsem z V4 nic nepřevzal.

**Text je udělaný podle dnešní appky (v2): produkční prompt pro Jeru s vylosovaným obrazem, úhlem, délkou a koncem; z V4 jsem nebral nic, jen z karty `kostra/runar.md` požadavek na napětí a cenu, který v2 prompt výslovně nemá.**
