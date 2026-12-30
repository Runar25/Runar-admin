# Výběr sféry, Zrcadlo, Lucerna 2 a deník — druhé kolo

Stránka `docs/nahledy/2026-12-30-sfery-a-lucerna2.html`, skládá ji `stranka.py` (telefon a styly z náhledu `2026-12-30-vyznam-runy`). Co platí, drží karta `kostra/rozhrani-v4.md`.

**Zadání, owner 2026-12-30, první kolo:** *„urcite muzeme zacit od textu a popripade grafiku doplnit“* · *„u sfery ktera uz byla taze driv je navrh rika read before. premium by mohlo mit presne datum“* ·
*„lucerna 2 je mindfullness a tak by mela vizualne vysputovat“* · k tarotu dřív: *„sfery … mi celkem hodne pripominaji tarot karty. Coz neni spatne.“*

**Odpověď ownera, druhé kolo (2026-12-30):**
- W-30: *„A,ale oznacena sfera zustane viditelna ostani se ztlumi. tlacitko Open the readinig bude pod sferama stlumene dokud se nejak sfera neoanci. let the rune decide by spravne a bude to tlacitko
  stejne jako mame jinde ted v produkci. pozor na to aby jsme zbytecne nevytvareli neco co uz mame. … B jako zaloha.“*
- W-31: *„mindfulness by melo byt ticho bez dekoraci. ale lucernu jako odstup bych nechat. animace musi byt lepsi, lucerna se pohne nez zacne odstupovat. … text jako 1. lucerna jako 2.“*
- W-32: věty musí projít testem: neukazovat obrazy, mít napětí, snést různé obrazy; pracuje na nich CODE-v4, tady jde jen o vzhled.
- přesné datum: *„ok“*
- Zrcadlo: *„je to zrdcadlo nebo druha strana runy … kdyz se runa natoci proti zrcadlu tak je to vlastne zrcadlova runa“*
- deník: *„bude uzivatel chcit si treba ukladat a videt jen lucernu 2? nekdo jiny treba kombinace. … jinak kde da poznamku se mu v deniku objevi podobne jako dnes?“*

**Z appky převzato, nic nového:** LET THE RUNES DECIDE (`.btn-random`, `random_btn`), plné zlaté tlačítko a jeho zamčená podoba (`.btn-full`, `.3`), ztlumení ostatních po výběru (`.vybrano`), světlo, které
běží a zpomaluje (`drawRandomRune`, kratší, protože sféry jsou tři), cena (`spread_cost`), WHAT STAYED WITH YOU, *One line is enough.*, SAVE, řádky, záložky a výběr v deníku. Nová jsou jen slova OPEN THE READING.

**Sféry:** druhé ťuknutí výběr zruší; bez výběru zůstává zlaté tlačítko zamčené. Vyřazeno: C (tarotová karta s kresbou, 68 kreseb), čtvrtá volba „The Whole Rune“, LET RÚNAR CHOOSE.
Zlaté tlačítko je poslední, stejně jako na obrazovce tahu.

**Lucerna 2:** lucerna z Lucerny 1 zůstane na svém místě, zhoupne se a teprve pak se vzdálí; světlo má jen své vlastní. Texty přicházejí po jednom, bez světýlek, plamene a čáry. Ťuknutí ukáže vše hned.

**Zrcadlo:** vybraná podoba (prázdný rub) a návrh, kde při otočení na okamžik prosvitne znak runy převráceně a zhasne dřív, než přijde text. Proč jen na okamžik: převrácená runa se jinde čte jako
obrácená a Rúnar obrácené runy nepoužívá (D 2026-12-29 (1)). U souměrných run (Gebo, Isa, Ingwaz, Dagaz) převrácení vidět není.

**Deník:** Zrcadlo a Lucerna pod čtením, pak poznámka. Do dnešního výběru přibyly dvě volby, The Mirror a The Lantern: seznam pak u každého čtení ukáže jen tu jednu větu.

**Změřeno** v prohlížeči (telefon 360 × 720, EN): A se vejde celé bez posouvání s datem i s *read before*; text Lucerny 2 se nekryje s lucernou ani s poznámkou; prosvitnutí zhasne, než je text čitelný;
‹ BACK vrací z Lucerny, Zrcadla i záznamu; 0 chyb v konzoli. Neměřeno: islandština, největší písmo, skutečný telefon.
