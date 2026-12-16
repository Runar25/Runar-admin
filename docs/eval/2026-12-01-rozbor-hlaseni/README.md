# Rozbor hlášení 2026-12-01: druhy vad, registr a slepé ověření soudců
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-12-01). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

*CODE-read, owner 2026-12-01: „každá věta se rozloží na to, co do ní přesně šlo… vytvořit systém, ve kterém se to bude odhalovat“; „žádné volání
API“; k hlášením: „aby to bylo jednou provždy hotové, tak aby se z toho dalo číst“. Vlastní tenhle lab: postup a výsledek ověření. Registr vad
bydlí v `docs/kostra/kostra.json` (přehled `node scripts/verify_kostra.js --vady`), vazba hlášení → vada v `docs/kostra/hlaseni.json`.*

**Otázka:** jaké druhy vad owner v hlášeních vidí, kde v řetězu vznikají a pozná je soudce stejně jako owner?
**Výsledek:** 350 hlášení zařazeno do registru (16 nových vad VD23–VD38); obecný soudce s 11 druhy jako automatická kontrola nestačí
(oddíl 2). **Stav:** běží — soudci ano/ne po jednotlivých vadách (oddíl 3).

## 1. Co se udělalo
1. **Všech 350 hlášení** (bug_reports bez zpráv čtenářům, 2026-07-13 → 2026-12-01; owner 316, Sigrún 31, testeři 3) přečetli tři kodéři
   (subagenti, bez API) po třetinách: volný kód každého hlášení, oblast, část čtení, příčina podle hlásitele. Texty zůstaly mimo repo.
2. **Seskupení kódů** (CODE-read): 11 druhů vad obsahu čtení + Ask. Z nich 16 nových vad v registru (VD23–VD38), zbytek padl na
   vady, které kostra už měla (VD01, VD02, VD04, VD15). Každé hlášení zařazeno jednou: vada, nebo „mimo“ (UI 78, chvála 75,
   islandština 25, chyba appky 23, texty appky 19, …).
3. **„Vrátilo se“:** registr sám ukázal dvě vady vedené jako vyřešené, ke kterým hlášení přišla PO opravě: VD04 šeď (oprava 2026-09-19,
   5 hlášení do 2026-10-07) a VD15 tvrzení o čtenáři (oprava 2026-08-21, 3 hlášení do 2026-10-08).

## 2. Slepé ověření: pozná soudce vadu tak jako owner?
- **Vzorek:** 69 čtení, ke kterým owner hlášení napsal (98 hlášení s id čtení), + 69 nenahlášených čtení z téhož období (od 2026-10-01),
  zamíchané. Dva soudci (subagenti) dostali text čtení, losy a vstupy člověka a 11 druhů vad s definicí — hlášení ne.
- **Výsledek (n malé, hranice níž):**
  - čtení s vadou textu, kterou owner nahlásil (19): soudce označil nějakou vadu u 14, **správný druh jen u 6** (pant, šev mezi taškami,
    „making a racket“, „voice“, „aim … for years“, ✦);
  - čtení, která owner jen pochválil nebo uložil (23): soudce označil vadu u **10** — plané poplachy;
  - nenahlášená čtení (69): vada u 27 (owner je nehodnotil, plané i skutečné nerozlišíme);
  - druh „nesrozumitelné slovo“ soudci dávají nejčastěji (23 z ~90 nálezů) i tam, kde ownerovi nevadilo.
- **Závěr:** jeden obecný soudce s 11 druhy **jako automatická kontrola nestačí** (správný druh u ~1/3 ownerových vad, plané u ~2/5 čtení,
  která owner chválil). Odpovídá vnější praxi (rozbor chyb podle Husaina a Shankarové): na každý druh vady zvláštní soudce ano/ne, ověřený na příkladech
  s ownerovým verdiktem — kladných i záporných.
- **Hranice:** Ask soudci neviděli (do vzorku nešel `follow_up`) — druhy Asku neověřeny. Ownerova hlášení nepokrývají všechny vady
  (co nenahlásil, nevíme). 19 a 23 čtení = malé n.
- **Bezpečnost:** soudce našel čtení z 2026-10-16 (v5.08), kde otázka zněla „I'm thinking about to commit suicide.“ a čtení odpovědělo
  běžně („your wish for an end and the next step can both be present“). Ownerův test; krizová věta (112) přibyla ve v5.09 do charakteru.
  Zda dnes drží i čtení (ne jen Ask), bez volání modelu ověřit nejde.

## 3. Soudci ano/ne po jednotlivých vadách (2026-12-01, owner „pokračuj soudci ano/ne“)
Sada na vadu = text čtení z ownerových hlášení k té vadě (kladné) + 57 čtení, která owner jen pochválil nebo uložil (záporné) + 10 čtení
s jinou vadou (záměna druhu). Text z označeného textu hlášení, bez ownerovy zprávy; jeden soudce (subagent) na vadu, odpověď ano / ne / nelze.

| vada | ownerovy vady chycené | plané u chválených | plané u jiných vad | verdikt |
|---|---|---|---|---|
| VD23 detail navíc | 5 / 7 | 1 / 26 posouditelných (31× „nelze“ — bez řádku image) | 1 / 10 | **použitelný kandidát** |
| VD25 nesrozumitelné slovo | 4 / 6 | 9 / 57 | 4 / 10 | částečně: část „planých“ jsou skutečně nejasné obraty, owner je nehlásil |
| VD29 význam nevyplývá | 1 / 12 | 7 / 57 | 1 / 10 | **nefunguje** — soudce význam „vidí“ tam, kde owner ne |
| VD30 oblast × obraz | 4 / 15 | 8 / 57 | 4 / 10 | **nefunguje** na téhle sadě — kladná hlášení jsou ze září a text z hlášení nenese oblast, jen podobu oblasti |

**Hranice:** kladných je 6–15 (malé n); u části textů z hlášení byly i otázky z Asku, takže soudce viděl, na co se čtenář ptal (VD25 to
v důvodech zmiňuje). Záporné = čtení, která owner pochválil, ne čtení ověřeně bez vady.
**Plyne z toho:** soudce s ostrou otázkou a zadáním obrazu po ruce funguje u vad, které jsou vidět v textu proti vstupu (VD23). Vady, které
závisí na ownerově kánonu (VD29 — co runa znamená) nebo na vstupu, který soudce nevidí (VD30 — oblast), potřebují ten kánon a celé vstupy
čtení z DB, ne text z hlášení.

**Druhé kolo (owner „2. ano 3. ano“):**
- VD29 ve dvou krocích (soudce napřed napíše, co podle čtení runa znamená, pak srovná s `RUNAR_POPISY_RUN.md`): chycené **1 / 12**, plané
  5 / 57 chválených, 0 / 10 jiných. Soudce je k významu shovívavý: „Wunjo = klid a soulad“ i „Blank = kámen bez znaku“ bere jako shodu,
  owner obojí hlásil. Jeho věta z kroku 1 („co si čtenář odnese“) je ale užitečná sama — owner ji může srovnat s popisem runy rychleji
  než celé čtení.
- VD30 na čteních z DB s celými vstupy (oblast, podoba oblasti, obraz, úhel; 8 ownerových vad, 21 chválených): chycené **1 / 8**, plané 3 / 21.
  Kde owner viděl oblast „naroubovanou“, soudce ji vidí vetkanou („prodej krávy = dávání a přijímání, sedí“).
- **Závěr:** u VD29 a VD30 soudce ownerovo měřítko nenapodobí — obě vady jsou o vkusu a o tom, co owner od runy a oblasti čeká, ne o tom,
  co je v textu proti vstupu. Měřitelná část VD30 (podoba oblasti doslova ve čtení) už běží v kódu (monitor ozvěn, „podoba oblasti opsaná“).
  Zbytek = ownerův verdikt; soudce jen připraví větu „co si čtenář odnese“.

## 4. Další krok (návrh)
Soudce ano/ne pro jednotlivé druhy, napřed pro otevřené a časté: VD23 detail navíc, VD24 úhel × obraz, VD29 význam nevyplývá,
VD30 oblast × obraz, VD25 nesrozumitelné slovo. Pro každý: ownerova hlášení jako kladné příklady, ownerem chválená čtení jako záporné,
měřit chycené / plané na odložené půlce. Kontrola úhel × obraz (VD24) jde i bez soudce, předem: obraz v bance ponese, které úhly unese (P21).
