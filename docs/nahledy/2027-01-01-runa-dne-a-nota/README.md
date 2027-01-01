# Runa dne a nota: jeden efekt noty, zlatá věta, kdo co uvidí, otázka runy v Kolekci

Náhled: [`../2027-01-01-runa-dne-a-nota.html`](../2027-01-01-runa-dne-a-nota.html) · sestavení `python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka.py`

**Stav:** část 1 (nota) vybraná, viz níž; části 2 až 4 předané CODE-v4 (owner 2027-01-01: *„tady delame spis design, web, apka. navrhy nechame na code v4“*), nic z nich neschválil.

**Owner 2027-01-01 (W-52):** *„ano, nota ať všude dýchá a a jeste ji svetlo obtekav klidu stojí. to obkresleni se mi libi. asi ho muzeme pouzit nekde jkjinde kde se bude hodit. for today jsem myslel, ze by bylo soucasti te cary jako mame mesic v journal. chtel bych drzet stejny styl vsude.“*
Druhý náhled: [`../2027-01-01-nota-a-nadpis-v-care.html`](../2027-01-01-nota-a-nadpis-v-care.html), `stranka2.py`.

| co | jak | stav |
|---|---|---|
| nota, ťuknutí | stáhne se, zvětší (až 1,34×) a rozsvítí, 0,7 s; světlo ji jednou obteče, 0,8 s | ✅ dech a světlo · 🔶 čísla |
| nota, hlas hraje | dýchá 1 až 1,15×, 2,8 s; světlo jde kolem dokola stejně dlouho | ✅ · 🔶 čísla |
| nota, čeká se na hlas | totéž rychleji (1,5 s) a tlumeně; světlo za notou (`svpDech`) pryč. Když iPhone hlas nepustí, dvojí bliknutí „ťukni znovu“ ukáže nota sama | 🔶 |
| nota v klidu, při pauze, při omezeném pohybu | stojí | ✅ klid · 🔶 ostatní |
| světlo | jedna dráha přes celou notu (`.ob` ve `stranka2.py`), ne tři zvlášť, jinak to vypadá jako blikání | 🔶 |
| nadpis nad oddělenou částí textu | stojí v zlaté čáře jako měsíc v deníku (`.j-month`), všude stejně | ✅ styl · slova a texty vede CODE-v4 |
| světlo po obrysu jinde | vybraný kámen při tahu (jednou), tažený kámen při čekání na text (dokola) | čeká na ownera, W-57 |

**Proč:** owner 2027-01-01 (k hlášením c2eccded, dc6fc4b8 a ke screenshotu runy dne Othila): *„vsude ma jit stejny efekt … muze mirne pulsoval. zvetsit se a zmensit se.“* ·
*„pro denni runu musi byt uzivatel registrovany, ale pro neregitronave by to chtelo udelat teaser v podobe cele deni runy jak bude vypadat kdyz se registruje“* ·
*„[zamyšlení na den] asi az od standard uctu“* · *„druha muze byt zlate. mezi nema zlata cara. mela by dostat nejaky nazev?“* ·
*„[otázka runy] muze byt nel stylove jinak a mozna i jina slova“*.

| část | možnosti | doporučení |
|---|---|---|
| 1 nota | A dnes v kódu (blikne) · B dech: ťuknutí stáhne a zvětší, za hlasu klidně dýchá, při čekání rychleji · C zvonek · D kruh na vodě · E světlo ji obkreslí | vybráno: B a k tomu světlo z E |
| 2 text | 1 dnes · 2 ownerův popis, slova beze změny · 3 zkrácené se jménem runy · 4 zkrácené jako otázka; nadpis FOR TODAY / TO CARRY TODAY / THOUGHT OF THE DAY / bez | 3, FOR TODAY |
| 3 kdo co uvidí | Visitor: celá ukázka z jiného dne, označená · Rune Seeker: první den celá, pak první část a začátek zlaté věty · Rune Walker a Wanderer: celá | jak nakresleno |
| 4 otázka runy | 1 dnes (zlatá kurzíva) · 2 nadpis TIWAZ ASKS, otázka světlá a rovná · 3 jen čára · 4 A QUESTION TO KEEP, zlatá zůstává | 2 |

**Změřeno 2027-01-01** na knihovně runy dne: všech 75 textů EN i 206 IS má přesně dva odstavce (možnost · dnešek), rozdělit jde tedy bez přepisování.
Druhá část EN má 13–35 slov, medián 21, a vždy začíná dneškem (*On a day like this*, *For today*, *This is a day*); nadpis ten začátek nahradí.
Jméno runy je v EN v první části u 14 textů a ve druhé u 4 ze 75.

**Na co u toho myslet:** placenou část musí zadržet server (appka dnes čte celý text z tabulky `rune_day`, skrytí na obrazovce by nestačilo) ·
věta *„costs nothing“* v úvodu runy dne (`rod_about`) by přestala platit pro zlatou větu · mění se H298 a W-24 (*runa dne zůstává zdarma*) · ve V4 má věta
runy dne přivést ke čtení (`runa-dne.md`), Rune Seekera k němu tedy vede první část.

Texty se zlatou zkrácenou větou, nadpisy a pozvánky jsou návrh, owner je neschválil. Islandské znění vznikne zvlášť.
