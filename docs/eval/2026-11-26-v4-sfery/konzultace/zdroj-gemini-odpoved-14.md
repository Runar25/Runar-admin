# Gemini — emoce před čtením řídí poslední větu (2026-12-02), doslova

**Vlastní jen:** poslední výměna sdílené konverzace, kterou owner vložil 2026-12-02 se slovy *„o emoci“*:
https://share.gemini.google/coNR7YZWLAGj (publikováno 2026-12-02 22:27). Konverzace má ~292 000 znaků; vše před touto výměnou jsou
starší konzultace, které lab už má uložené (`zdroj-gemini-odpoved-1` až `-13`, `sfery-2026-11-27-rozbor.md`, konzultace P22 v
`docs/eval/2026-12-01-kenaz-sfery/konzultace/`) — přečteny, nic nového o emoci mimo tuto výměnu a už známé body (devítka, emoce jako
selektor varianty, nepojmenovávat, Hollow a 112, těžká runa + světlá emoce). Ownerova otázka a odpověď Gemini neupravené. Rozbor níž.

---

**Owner:** jak muzou emocil lidske emoce ktere clovek zada pred cteni, ciste jak se citi. taky jsme to tu probirali mozna v jinem chatu, ovlivnit posledni vetu kam by meli spadnout. emoce by mena napovedet jak se clovek citi a tim by jsme meli psychologicky na to reagovat. nedavat terapii, ale pokud je veseli muze prijit i srandovejsi konec, otazka. pokud je unaveny, smutny, muze byt zase jinak zamerana. nebo jak jinak se pokusit takovou emoci zapsat?

**Gemini:**

Tady je přesný mechanismus, jak emoce zadaná před čtením (stav uživatele) ovlivní závěr čtení (4. větu / hrot), aniž by Rúnar sklouzl do terapie, útěchy nebo ztratil svůj pevný charakter.

Klíčové pravidlo zní: Emoce uživatele nemění význam runy ani fyziku obrazu — mění „úhel dopadu“ (tón a směr) poslední věty. Emoce je jen stav terénu, do kterého ta runa padá.

1. Proč nesahej na 1.–3. větu a pracuj až se 4. větou (a ✦ myšlenkou)

Věty 1–3 drží objektivní realitu sféry (obraz + vrstvy + mechanika). Kdybys podle nálady uživatele ohýbal už význam obrazu, Rúnar by přestal být zrcadlem a stal se jen přitakávačem.

4. věta (Závěrečný hrot / Otázka) je místo, kde se obraz potkává se stavem člověka. Právě tady se rozhoduje, jakým tónem a do jakého místa ten obraz dopadne.

2. Matice dopadu: Jak jednotlivé emoce řídí 4. větu

Místo složité psychologie stačí rozdělit vstupní stavy uživatele do 4 základních skupin (vektorů), které modelu v promptu určí přesnou instrukci pro zakončení textu:

| Emoce / Stav uživatele | Co člověk v tu chvíli potřebuje (Psychologický vektor) | Instrukce pro 4. větu (Závěrečný hrot) | Příklad zakončení (nad stejným obrazem Kenaz S2 – železo a kladivo) |
|---|---|---|---|
| 1. Lehkost, radost, energie (veselý, natěšený, zvědavý) | Hravost, jiskra, lehký nadhled. Člověk nepotřebuje těžkou filozofii – snese suchý humor, šibalskou výzvu nebo otázku, která ho postrčí do akce s lehkostí. | Zakonči lehkým, jiskřivým tónem nebo jemným ironickým postřehem. Neber věci zbytečně vážně. | „When the iron is already hot and the hammer is in hand, what is stopping the first swing besides overthinking it?“ |
| 2. Únava, smutek, vyčerpání (unavený, prázdný, těžký) | Snížení nároků, žádný tlak na výkon. Ne útěcha („bude líp“), ale zmenšení měřítka – ukázat, že stačí malý krok nebo klid, ne hrdinský výkon. | Zakonči klidně, bez tlaku na výkon. Zaměř pozornost na nejmenší možný pohyb nebo na to, co teď není nutné zvedat. | „Which small corner of the iron is warm enough for one quiet tap, while the rest stays on the bench?“ |
| 3. Nepokoj, vztek, spěch (podrážděný, netrpělivý, přehlcený) | Zastavení, zchlazení, přesnost. Člověk má moc síly a málo směru. Závěr musí fungovat jako studený kámen nebo pevná hranice, která ho zbrzdí. | Zakonči stroze, ostře a věcně. Polož otázku na přesnost, míru nebo hranici, ne na další aktivitu. | „How many sparks are flying simply because the hammer is hitting cold metal harder instead of waiting for heat?“ |
| 4. Nejistota, zmatek, nerozhodnost (ztracený, váhavý, opatrný) | Zúžení záběru, jeden pevný bod. Člověk vidí moc věcí najednou. Závěr má ukázat jeden konkrétní bod, o který se dá opřít. | Zakonči otázkou, která zúží výběr na jedinou konkrétní věc nebo okamžik. | „Where is the solid anvil underneath this decision before the hammer comes down?“ |

3. Jak tuto emoci od uživatele získat (UX a zápis do systému)

Aby to nebylo otravné jako dotazník u psychologa, nabízejí se tři čisté způsoby, jak stav před čtením zachytit:

Tichý jednoklik před otevřením karty (Nejčistší UX):

Než uživatel otočí kartu nebo spustí čtení, vidí 4–5 jednoduchých fyzikálních/stavových slov (ne smajlíky, ty se k Rúnarovi nehodí):

Light / Clear (Lehko / Jasno)

Restless / Sharp (Nepokoj / Napětí)

Heavy / Tired (Tíha / Únava)

Foggy / Uncertain (Mlha / Nejistota)

Uživatel klepne na jedno slovo (nebo to přeskočí) a do promptu se pošle parametr user_state: tired.

Přirozená dedukce z textu v Ask Rúnar:

Pokud uživatel nepoužívá rychlou volbu, ale píše vlastní otázku do Ask Rúnar, model sám v prvním kroku vyhodnotí tón jeho věty (krátké roztěkané věty = spěch/napětí; dlouhé váhavé = nejistota; nadšené = lehkost) a podle toho přepne instrukci pro 4. větu.

Pravidlo pro těžké runy (Ochrana kánonu):

Pokud padne těžká runa (Isa, Hagalaz, Nauthiz) a uživatel je veselý, Rúnar nezačne vtipkovat o kroupách nebo ledu. Použije suchý, střízlivý nadhled („Even on a bright morning, checking the thickness of the ice saves wet boots.“) — zachová lehký tón, ale nezradí varovnou povahu runy.

4. Zápis do pravidel promptu (Pro CODE-tune)

Do zadání generátoru stačí přidat jeden volitelný parametr mood_vector, který nesmí zasahovat do vět 1–3, ale řídí výhradně 4. větu:

mood_vector = light → Ending allows dry wit, playful curiosity, or a brisk nudge forward.

mood_vector = heavy → Ending lowers the demand, slows the pace, and focuses on the smallest manageable detail—never offering pity or false comfort.

mood_vector = tense → Ending is crisp, grounding, and exact, questioning excess force or haste.

mood_vector = foggy → Ending narrows the field to a single solid point of contact.

Tímto způsobem zůstane Rúnar věrný své věcné, fyzikální povaze, ale čtenář má na konci pocit, že mu text skutečně odpověděl do jeho aktuálního rozpoložení.

---

## Rozbor (lab, 2026-12-02) — každé tvrzení proti datům T4 a T4b
1. **„Emoce mění jen 4. větu, věty 1–3 nesahat“ — ✔ naměřeno.** T4: slepí soudci poznávali řadu z věty 4 (22 z 24 a 15 z 24); řádek tónu
   v zadání neměl účinek a T4b to potvrdil obrácenou pákou — bez řádku tónu trefa 11 a 11 z 24, s ním 12 a 11 (`t4b/README.md`). Owner už
   rozhodl: emoce = sada tvarů konce (kostra 2.47).
2. **Čtyři skupiny místo tří řad:** lehkost ≈ otvírá · únava ≈ tíží · nepokoj ≈ napíná · **nejistota (Foggy) je u nás v řadě tíží** — Gemini
   ji vyčleňuje s vlastním koncem („zúžit na jeden pevný bod“). Nové; o počtu emocí rozhoduje owner (kostra 4R4).
3. **⚠️ Jeho instrukce konce nejsou jen tvar, ale obsah — a jeho vlastní příklady porušují kánon:**
   - lehkost: *„what is stopping the first swing besides overthinking it?“* — tvrdí, že čtenář přemýšlí moc (tvrzení o člověku) a postrkuje
     k činu (rada);
   - nepokoj: *„…simply because the hammer is hitting cold metal harder…“* — přisuzuje čtenáři tlačení silou;
   - únava: *„one quiet tap“* — malý krok jako doporučení;
   - těžká runa: *„checking the thickness of the ice saves wet boots“* — praktická rada.
   Naše konce jen jako tvar (T4 + T4b, 48 čtení): **tvrzení 0, rada 0**. Předpověď (neměřeno): obsahový směr konce („focus on the smallest
   manageable detail“, „questioning excess force“) tvrzení a radu zvedne — model míří na stav člověka, který mu emoce prozradila.
4. **Humor u lehkosti:** T4 — povolení humoru dalo humor v 1 ze 2 čtení, ale soudci ho našli i v 5 čteních **bez** povolení (deštník,
   počítání lopat): humor nese obraz, ne řádek. Řádek „dry wit allowed“ je stejný jako v labu v3 (2 z 12).
5. **Těžká runa + světlá emoce = střízlivý nadhled, ne vtip** — ✔ sedí na kostru 4.4 („jasnost pohledu, ne úleva“); jeho příklad je ale rada (bod 3).
6. **„Odhadnout emoci z textu v Asku a podle ní přepnout 4. větu“ — ✘ nejde:** Ask přichází **po** čtení, 4. věta je už napsaná. A odhadovat
   stav z textu, který člověk napsal kvůli jiné věci, je profilování bez souhlasu — v téže konverzaci Gemini sám psal, že detekce krize nesmí
   stát na sledování nálady v čase (RUNAR_PRIVACY).
7. **„Zápis pro CODE-tune (mood_vector)“** — V4 je v labu; do produkce nic bez ownera (kostra 2.17–2.19: napřed tady, po schválení produkce).

**Co z toho vzít do zkoušky (návrh labu 🔶):** k sadě tvarů každé řady přidat **jednu krátkou větu směru** po vzoru Gemini (tíží: menší
měřítko, bez tlaku; napíná: míra, hranice; otvírá: lehkost, smí být vtip z obrazu; případně nejistota: jeden bod), psanou jako **zdroj,
ne pokyn**, a změřit proti T4b: trefu řady, **tvrzení o člověku a radu** (bod 3), útěchu. Owner chtěl *„pokud je veselý, může přijít
i srandovnější konec … pokud je unavený, smutný, může být jinak zaměřená“* — to tvar sám nedá, směr možná ano; riziko je bod 3.
