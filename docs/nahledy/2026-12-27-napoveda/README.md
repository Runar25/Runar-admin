# Nápověda bez vyskakovacích oken — tři návrhy (rozhodnuto a postaveno)

Stránka `docs/nahledy/2026-12-27-napoveda.html`; skládá ji `napoveda_stranka.py` ze snímků skutečné appky, stavy obrazovek popisuje `stavy.js`.
Zadání (owner 2026-12-27, pokyn): *„chci 3 navrhy. ciste, bez asi tech zbytecnych vyskakovacich oken. s pis integrovane nenapadne, ale dostatecne sdelujici.“*

**Rozhodnuto 2026-12-27:** návrh 2 s větou na místě otazníku jako v návrhu 1, smí překrýt „(optional)“ (DECISIONS 2026-12-27 (4)). Míry níž jsou z návrhů, ne z hotové appky.

| návrh | jak | délka formuláře k BEGIN (dnes 899 px, šířka 390) |
|---|---|---|
| 1 věta vedle nadpisu (doporučeno) | pár slov místo „(optional) +“, nic se neotvírá, „?“ pryč | 903 |
| 2 otazník u nadpisu | „?“ místo „+“, nadpis se ťuknutím promění ve větu | 895 |
| 3 jeden otazník | vypínač nahoře vepíše věty pod nadpisy, i s HOW A READING WORKS | 833 vypnuto · 996 zapnuto |

Ve všech: rozbalení delšího textu (HOW A READING WORKS, BEFORE WE BEGIN, Ask) značí šipka jako v řádku RUNE READING, ne „+“.

## Co se při tom našlo
- Rady „?“ k runě a k Asku nikdo neuvidí: na obrazovce s textem je místo „?“ tlačítko „Aa“ (`_aaStav` v `v2/runar-pohyb.js`). Vyřeší každý z návrhů.
- Upozornění „nic o zdraví“ u THE SITUATION je dnes schované za „+“; pole vidí jen admin (DECISIONS 2026-10-16 (5)).

## Ke stavbě
- Věty návrhu 1 musí být krátké: na šířce 360 px se delší láme („how the reading ends“ už ano). Islandské napsat zvlášť, ne překladem, a změřit.
- `runar-helper.js` drží i svíčku (`rozsvit`) pro okno „Where to start“, ta zůstává. Návrh 3 mění i jeho větu „You will find this again under …“.
- Nota a svíčka: vysvětlení přesunout k přehrávači až při prvním poslechu.
- „+“ mají i pruh počtu čtení, účet v panelu a zakládací Norny: změnit naráz (`.xp-plus`).
