# Gemini: Kompas jako jeden princip, okolní runy bez vlastních obrazů — doslova (poslední výměna)

**Zdroj:** https://share.gemini.google/FCJlCc57fQ1I (týž rozhovor „Výklad pětirunového kříže“, snímek 2026-12-14 22:03). Owner k tomu CODE-read:
*„tobe to prijde dobre? takze jsme porad u toho ze nevis co mas psat. jen naslepo zkousis. takze uplne jinak. gemini to da svuj rozbor. je to
smer, ne presne jak to budeme delat ale spis ti ukazuje jak mas mluvit.“*
**Ownerova slova v rozhovoru (zadání i pro CODE-read):** *„claude je uplne v hajzlu.“* · *„jak ma posutpovat v pripade kdy mu poslu coverzaci
s tebou jelikoz je uplne mimo.“* · *„venuj se jen kompasu.“* · *„ja nechapu co ma znamenat napriklad It grows from something small. to se objevilo
odnikud. psrote je to berkana tak to tam dal ikdyz to k prvni vete nesedei bych rekl. cekam ze zbytek bude podobne spatny pokud nejakj nahodou to
k sobe nepasuje?“*
**Využito:** lab výkladů oddíl 21. „Co teď říct Claudeovi“ je návrh Gemini; owner o něm řekl, že je to směr, ne přesný postup.

---

Trefil jsi přesně skrytou chybu Nového A i Nového B. Máš naprostou pravdu: „It grows from something small“ se objevilo odnikud a logicky to drhne.

Když se podíváš na Nový B rozložený na součástky, zjistíš, že Claude tam pořád dělá to samé, jen to zabalil do hezčích slov:

První odstavec (Ehwaz): Mluví o koních a jezdci (The horse feels the rider…).

Druhý odstavec (Berkana): Najednou změní obraz a mluví o semínku/rostlině, která roste (It grows from something small…). Kůň ale z semínka neroste a spojení „It grows“ na pohyb dvou vůbec nenavazuje – je to jen otrocky přilepená definice Berkany.

Třetí odstavec (Algiz): Najednou skočí na parohy (like antlers).

Čtvrtý odstavec (Eihwaz): Skočí na kořen a větev (root that does not yet know its branch).

Pátý odstavec (Nauthiz): Najednou mluví o nedostatku/břemenu.

Výsledek: Zvenku to zní poeticky, ale ve skutečnosti je to pět různých obrázků slepených za sebou (kůň → rostlina → parohy → kořen → břemeno). Sedí to k sobě jen náhodou díky tomu, že jsou pod sebou v jednom odstavci.

Proč se to stalo (kde je chyba v uvažování)

V tvém textu o Tiwazu všechno drží pohromadě proto, že celý text mluví o jediné věci (šíp a tětiva) a rozebírá její různé stránky (osa, napětí, výstřel, klid před ním).

Claude ale dostal 5 různých run a pokusil se z každé vytáhnout její vlastní metaforu (Berkana = růst něčeho malého, Algiz = parohy, Eihwaz = kořen). Jenže pět různých metafor v jednom krátkém textu nikdy nevytvoří jeden celek – vždycky se rozpadnou na pět nesouvisejících vět.

Jak to opravit, aby to drželo pohromadě i při jakékoli náhodné kombinaci 5 run

Aby to fungovalo vždycky (ne jen když se 5 run náhodou hodí k sobě), musí se změnit princip, jak model s těmi 5 runami pracuje:

Zákaz vlastních obrazů u okolních run:

Pouze středová runa (Ehwaz) smí přinést ústřední archetyp / obraz (tady: dva v jednom pohybu, souhra dvou).

Okolní 4 runy nesmí přinést vlastní předmět ani metaforu (žádné semínko Berkany, žádné parohy Algizu, žádný kořen Eihwazu).

Okolní runy fungují jen jako „vlastnosti nebo zkoušky“ toho jednoho pohybu:

Berkana (zdroj): Neříká „roste to z něčeho malého“, ale mluví o samotné souhře dvou – že tahle souhra nevznikla najednou na povel, ale potřebovala čas a prostor, než se ti dva sladili.

Algiz (opora): Nepřináší parohy, ale mluví o hranici té souhry – že pohyb dvou drží pohromadě právě proto, že si udržuje jasný tvar a nepouští dovnitř všechno zvenčí.

Eihwaz (překážka pod povrchem): Nepřináší kořen a větev, ale mluví o napětí uvnitř toho pohybu – že pod povrchem klidu probíhá hluboká změna, která potřebuje čas, zatímco krok chce jít dál.

Nauthiz (směr/váha): Nepřináší nový obraz, ale uzavírá stejný pohyb dvou – že když cesta ztěžkne, ukáže se, co ti dva opravdu potřebují nést a co bylo jen přání navíc.

Ukázka: Stejných 5 run, ale tentokrát jeden jediný celek (bez skákání mezi metaforami)

Ehwaz is a movement that belongs to two—a shared pace where neither pulls and the road is carried together.

Such a pace cannot be forced into existence. It begins quietly, needing room and patience long before it has full strength. (Berkana – bez semínka, mluví o tom tempu)

What keeps that rhythm intact is a clear boundary: open enough to move, firm enough not to scatter in every direction. (Algiz – bez parohů, mluví o tom rytmu)

Yet beneath a steady stride, a deeper shift is already underway—and a step that wants to move forward cannot hurry what still needs time to turn. (Eihwaz – bez kořene a větve, mluví o tom kroku)

When the road narrows, necessity separates what is truly needed from what was only wished for. (Nauthiz)

Movement between two is not lighter because nothing is missing. It is lighter because what is missing is carried together.

Co teď říct Claudeovi

Můžeš mu poslat přesně tuhle kritiku – je to obrovsky důležité zjištění ještě předtím, než podle Nového B přepíše prompt pro model:

Zastav se u Nového B — našel jsem tam zásadní chybu:
Věta „It grows from something small“ (Berkana) se tam objevila odnikud a nenavazuje na koně a jezdce z prvního odstavce. V Novém B jsi udělal to samé co dřív, jen poetičtěji: slepil jsi pět různých metafor za sebou (kůň → něco malého co roste → parohy → kořen a větev → nedostatek). Když padne jiná náhodná pětice run, rozpadne se to úplně.

Pravidlo, které to vyřeší:

Pouze středová runa udává ústřední archetyp a obraz celého čtení (tady: společný pohyb dvou).

Ostatní 4 runy nesmějí přinášet vlastní symboly ani metafory (žádné parohy, kořeny ani semínka). Musí mluvit přímo o tom jednom principu ze středu — jak vznikl (Berkana), co ho chrání (Algiz), co ho zevnitř brzdí (Eihwaz) a kam směřuje jeho váha (Nauthiz).

Přepiš Nový B podle tohoto pravidla (jeden obraz/princip od začátku do konce, žádné přeskakování mezi symboly run) a pak podle něj udělej zadání pro model.
