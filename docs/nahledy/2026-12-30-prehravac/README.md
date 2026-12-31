# Přehrávač hlasu: čtyři podoby — v záloze (owner 2026-12-31 vybral světlo na zlatém proužku, `../2026-12-30-prouzek-a-hladina/README.md`)

Náhled: [`../2026-12-30-prehravac.html`](../2026-12-30-prehravac.html) · sestavení `python -X utf8 docs/nahledy/2026-12-30-prehravac/stranka.py`

**Proč:** svíčka vpravo od textu dnes posouvá text o 25 px vlevo od runy. Owner 2026-12-30: ležící svíčku nad textem ne, *„svicku chci vedle textu“* (W-45);
pak *„jak by to vypadalo kdyby byla vedle runy? … muzeme ji vysunout ze strany? … zmenit svicku? … uplne jiny prehravac ale zajimavy coz svicka je …
dej mi alespon 3 varianty.“*

| podoba | co je dobré | kde má meze |
|---|---|---|
| 1 svíčka vedle runy | text na celou šířku, svíčka zůstává | krátká svíčka; v Kolekci stojí na obou stranách sousední kameny; návod a úvod runu nemají |
| 2 svíčka se vysune ze strany | funguje všude, svíčka zůstává vysoká | text je o 40 px užší než celá šířka |
| 3 rozsvítí se runa | nic nového na obrazovce; ve výkladu je vidět, o které runě Rúnar mluví (hlášení 7a9be37d) | jen kde je runa; posun v nahrávce je hrubý; ťuknutí na runu jinak otevírá její význam, takže za hlasu by neplatilo |
| 4 plamínek na zlatém proužku | funguje všude, text na celou šířku, stejný proužek jako v deníku, Zrcadle a Lucerně 2 | leží nad textem jako odmítnutá ležící svíčka, jen je z ní linka |

Svíčka v 1 a 2 je skutečný kód `v2/runar-svicka.js`. Zvuk v náhledu není, běží jen hodiny. Změřeno na šířce 360 a 320 px u jedné runy, Norns a Horseshoe: osa textu 0 px od runy, nota ani svíčka nikde nepřekrývá kámen ani text (nejmenší mezera 12 px).

**Doporučení:** 2 všude, ve výkladu k ní světlo v runě ze 3.

 Na skutečném telefonu nezkoušeno.
