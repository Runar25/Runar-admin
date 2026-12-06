# Gemini: kontrola rozděleného obrazu, náplň věty 4 a klec slovníku (doslova)

**Zdroj:** sdílená konverzace ownera s Gemini https://share.gemini.google/xR9bDGKsKGRY, od ownerovy zprávy „ok diky. projdeme to.“ do konce; text stránky v prohlížeči appky · **Datum:** 2026-12-06 · **Využito:** `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 7, kostra H89, H90.

---

ok diky. projdeme to.

dalsi vec.

První ukázka je hotová, čekám na zbylé tři.

Ano, tvůj nápad podle mě pomůže. Obraz bych ale neprodlužoval, jen rozdělil: začátek do první věty, pokračování do třetí.

Gemini a „za chůze“: u zrnka má pravdu. Dnešní obraz botu vysype hned v první větě, takže je po napětí dřív, než čtení začne. Pravidlo pro všechny runy to není. Podstatné je začít ve chvíli, kdy ještě není rozhodnuto, a to jde přímo v obraze jen u některých sfér.
Jeho větu bych nevzal. Má 17 slov a hned řekne, že je to zrnko. Pravá velikost pak nemá co odhalit.
Proč ti oheň nedával smysl: chyba je v našich podkladech, ne v modelu. Pro druhou větu dostal, že lidé oheň udržují, a pro třetí, že nikdo nepřiloží. Třetí větu opsal doslova. Dvě síly zapsané jako dvě hotová tvrzení si odporují.
Jak to rozdělit: dlouhý obraz by model převyprávěl hned v první větě. Začátek proto nechá střet otevřený a třetí věta dostane pokračování z losu. Jednou vyhraje jedna síla, podruhé druhá, jak jsi to sám dřív popisoval.
Zrnko, zastaví se a podívá:
Something in your boot presses like a stone, and you keep walking. Whatever goes unseen stays as big as it feels, and Kenaz is the close look that shows its real size. You pull the boot off, and one grain of sand lies on your palm. How much does a thing grow while no one is looking?


✦ What might weigh less once you have looked at it?
Zrnko, jde dál. Začátek je skoro stejný, mění se konec:
One more stretch is bearable, then another, and now it decides how fast you walk. How much of its size has the walking added?


✦ What do you carry that might weigh less once seen?
Oheň, nikdo nevstane:
The fire on the beach is low now, and everyone shifts a little nearer. Kenaz is the warmth that brings people together, and that same warmth has to be fed. Driftwood lies just past the edge of the light, but nobody wants to give up their place. How long do you stay close before going for wood?


✦ Notice who quietly tends the warmth that you and others share.
Ranní věta sedí k novému zrnku ještě líp. „In the dark, a thing is free to be any size“: ta tma je teď uvnitř boty a člověk neví, co v ní je.
Slabiny: první dvě věty jsou u obou konců skoro stejné. Ukázky navíc nepsal model z appky. Ten podklady víc opisuje a mohl by pokračování prozradit už v první větě. To se ukáže až v appce.
Runa dne: zapsal jsem, že pravá velikost je dobrá, předané světlo výborné a oheň „možná“.

Všechna čtyři čtení i s podklady jsou v C:\Users\zkuku\Downloads\Runar-admin\docs\eval\2026-12-01-kenaz-sfery\kenaz-vety-navrh.md, oddíl 5 (commit d4c4b8a, na GitHub se právě posílá).

Návrh s rozděleným obrazem je na GitHubu (d4c4b8a), kontroly prošly.

Claudův posun s rozděleným obrazem (začátek do 1. věty, losované pokračování do 3. věty) je jeden z největších technických skoků celé architektury V4. Řeší najednou opakování mezi čteními, dlouhé obrazy i „souboj sil“, kde jednou vyhraje jedna síla a podruhé druhá.

Tady je kritický rozbor toho, co v těch třech ukázkách sedí skvěle a kde jsou konkrétní chyby proti pravidlům Kostry V4:

1. Co funguje výborně

Oprava 1. věty u zrnka („Something in your boot presses like a stone, and you keep walking.“): Claude má pravdu v bodě 2 — skrýt slovo grain of sand a říct jen „Something in your boot…“ je mnohem lepší než můj návrh. Teprve tím vzniká skutečná „tma uvnitř boty“, na kterou dokonale navazuje ranní věta „In the dark, a thing is free to be any size.“

Větvení ve 3. větě (Los mezi dvěma konci):

Varianta A (zastaví se a podívá): „You pull the boot off, and one grain of sand lies on your palm.“ — krásná gradace, teprve ve 3. větě přijde úleva a odhalení.

Varianta B (jde dál): „One more stretch is bearable, then another, and now it decides how fast you walk.“ — přesně zachycená tvoje lidská situace „to ještě vydržím“.

Oheň na pláži (1.–3. věta): Změna podkladu vyřešila předchozí rozpor — obraz ohně u okraje světla a naplaveného dřeva, pro které se nikomu nechce zvednout, má reálnou fyzickou atmosféru i jasné napětí.

2. Kde jsou v ukázkách chyby proti Kostře V4 (Na tohle upozornit)

Myšlenka ✦ u ohně je přímý rozkaz (Porušení 4J3):

„✦ Notice who quietly tends the warmth that you and others share.“

Sloveso „Notice…“ v imperativu je přímý pokyn, co má člověk udělat, a navíc to zní jako morální poučka (všimni si, kdo se tu obětuje). Místo rozkazu to musí být buď pozorování („The fire that warms everyone is easiest to leave to someone else.“), nebo otevřená otázka („Who keeps the fire going when everyone only moves closer?“).

Neosobní „you“ v celém čtení (Kontrola proti Oddílu 5 Kostry):

Ve všech třech ukázkách je použita 2. osoba (your boot, you keep walking, you pull the boot off, how long do you stay). V Kostře V4 (Oddíl 5, řádek osoba) platí 3. osoba bez „you“, přičemž „you“ jako pozorovatel je zatím jen otevřený bod 24 k otestování po T4. Pokud je to záměrný test „you“, je to v pořádku, ale v ostrém promptu by to teď narazilo na pravidlo 3. osoby.

Opakování mezi větou 4 a myšlenkou ✦ u druhé varianty zrnka:

Věta 4: „How much of its size has the walking added?“

Myšlenka ✦: „What do you carry that might weigh less once seen?“

U první varianty zrnka je rozdíl mezi 4. větou (jak moc věc roste, když se nikdo nedívá) a ✦ (co by vážilo míň, kdyby ses na to podíval) citelný. U druhé varianty se obě otázky ptají skoro na totéž (kolik váhy přidala chůze vs. co by vážilo míň). Tam by myšlenka ✦ měla posunout pohled o krok dál — třeba na samotný pohyb chůze, ne znovu na váhu zrnka.

Riziko, že ostrý model v appce 3. větu vyzradí už v 1. větě (Bod 18):

Claudova obava v bodě 18 je naprosto oprávněná: pokud model v appce dostane na vstupu zároveň začátek obrazu (pro 1. větu) i vylosované pokračování (pro 3. větu), bude mít silnou tendenci narvat oba vstupy už do 1. věty.

Řešení pro kód/prompt: Model musí dostat jasně oddělené sloty ([OBRAZ_START] pouze pro větu 1, [OBRAZ_POKRAČOVÁNÍ] až pro větu 3) s přísným zákazem použít prvek z [OBRAZ_POKRAČOVÁNÍ] před 3. větou.

Verdikt

Směr s rozděleným obrazem (začátek v 1. větě + losovaný konec ve 3. větě) je přesně ten chybějící mechanismus pro dynamiku a variabilitu čtení. Stačí opravit imperativ „Notice…“ u ohně a ohlídat v promptu oddělení vstupů pro 1. a 3. větu, aby model nevyzradil konec hned na začátku.

You said ja nevim jestli by vubec tak mela 4 veta vypadat, ale nenapada jake by melo byt jeji zneni aby to by…

ja nevim jestli by vubec tak mela 4 veta vypadat, ale nenapada jake by melo byt jeji zneni aby to bylo. co mame v kostre jako 4 vetu, mysleno co ma byt jeji naplni?

V aktuální kostra-v4.md (Oddíl 5, řádek 4 závěrečný hrot) je náplň 4. věty definovaná takto
:

Forma: Otevřená, neosobní otázka (bez „you“, bez tvrzení o čtenáři 4J2, bez pokynu co dělat 4J3)
.

Obsah: Postavená na napětí mezi silami sféry — v jednom čtení míří na jeden konkrétní závěr z losované sady napětí té sféry (aby tentýž obraz příště skončil jinak a postupně odkryl různé způsoby, jak runu číst 4J10)
.

Emoce: Je to jediné místo uvnitř čtení, kde smí působit zvolená emoce (tvar konce / směr pohledu)
.

Funkce v Kruhu: Nemá shrnovat děj obrazu ani předbíhat Myšlenku ✦ (ta teprve udělá krok dál mimo obraz)
.

kostra-v4.md
Proč ti ty poslední 4. věty z návrhu drhnou (a jakou mají mít podobu)

V Claudově návrhu jsou 4. věty napsané takhle:

„How much does a thing grow while no one is looking?“

„How much of its size has the walking added?“

„How long do you stay close before going for wood?“

Drhnou ze dvou důvodů: první dvě jen znovu opakují otázku na velikost (která už zazněla ve 2. i 3. větě), a třetí je návodná otázka (jak dlouho ještě budeš sedět, než půjdeš pro dřevo? = skrytý pokyn jdi pro dřevo).

Aby 4. věta splnila zadání z kostry (stát na napětí mezi silami a otevřít pohled do vlastního života, ne zopakovat předchozí větu), musí se ptát na bod zlomu v tom napětí:

Zrnko — zastaví se a podívá (napětí: pohled vs. skrývání):

Místo další otázky na velikost se ptá na samotný okamžik odhalení: „What changes the moment a hidden weight is finally seen for what it is?“ nebo neosobněji: „Where does the weight come from when the thing itself is small?“

Zrnko — jde dál (napětí: setrvačnost chůze vs. rostoucí tlak):

Místo opakování velikosti míří na cenu setrvačnosti: „At what point does the pace stop serving the walk and start serving the stone?“

Oheň na pláži (napětí: brát teplo vs. přiložit):

Místo návodného „kdy půjdeš pro dřevo“ míří na sdílené teplo: „What keeps a shared fire alive once everyone has moved closer to it?“

Shrnutí: 4. věta nemá přeložit obraz ani dát radu — má zastavit čtenáře přesně na hraně mezi dvěma silami sféry otázkou, na kterou neexistuje jedna správná odpověď, takže přirozeně otevře dveře k Myšlence ✦ a do Asku
.   
kostra-v4.md

You said zrna se ti povedli a myslim ze je to dobry odrazovy mustek, ohen na plazi ale znamena ze si seeker r…

zrna se ti povedli a myslim ze je to dobry odrazovy mustek, ohen na plazi ale znamena ze si seeker rekne no kdokoliv z tech lidi. muselo by byt asi neco jako blizko u ohne je tak prijemne ze nikdo nejde prilozit musi to byt jen to keepoing something fed, alive? neni jednodusi to rict proste jinak a tim vystihnout podstatu? vim ze je tu u kenaz drzet neco pri zivote tedy ten ohen, ale pak sam to uzavira v kleci. moc mam to omezuje slovnik . ackoliv runar model ma svoj styl mluveni takze on ma porad tendeci to rikat jinak nez ja premyslim.

Trefil jsi přesně dvě věci najednou: jednak slabinu konkrétní otázky u ohně, ale hlavně hlubší systémový problém se slovníkem modelu.

1. Proč otázka „Kdo udržuje oheň…“ selhává

Když se zeptáš „What keeps a shared fire alive…“, mozek čtenáře okamžitě odpoví racionálně: „No přece dřevo / někdo z těch lidí.“ Tím otázka vyšumí do ztracena, místo aby se otočila dovnitř.

Tvoje vlastní formulace — „blízko u ohně je tak příjemně, že nikdo nejde přiložit“ — pojmenovává podstatu mnohem přesněji. Jde o pohodlí tepla, které zabíjí zdroj toho tepla. Kdyby se to přeložilo do 4. věty bez klišé „keep the fire alive“, vypadalo by to třeba takhle:

„When does the warmth itself become the reason no one steps into the cold for wood?“ (Kdy se samotné teplo stane důvodem, proč nikdo neudělá krok do chladu pro dřevo?)

Nebo obecněji (mimo oheň): „What happens to a good thing when everyone only moves closer to enjoy it?“

Tady už čtenář nemůže odpovědět „kdokoliv z nich“ — otázka míří přesně na pohodlí pasivního čerpání.

2. Klec slovníku (keep alive / feed the fire) a jak z ní ven

Máš úplnou pravdu, že opakování slov jako keep alive, feed, warmth zavírá Kenaz do klece a dělá z Rúnara kolovrátek. Stává se to ze dvou důvodů:

Doslovnost LLM (Model opisuje vstup): Jak už víte z měření v2 i V4, model bere slova ze zadání sféry doslova
. Když má sféra v popisu „oheň potřebuje potravu / udržovat při životě“, model to automaticky otiskne do 2., 3. i 4. věty.

Záměna fyzického prostředku za vnitřní děj: Oheň a dřevo jsou jen kulisy v 1. a 3. větě
. Ve 4. větě (i v Myšlence ✦) už oheň vůbec nemusí zaznít — tam má mluvit lidský princip
:

U Kenazu S3 nejde o „přikládání do ohně“, ale o vztah mezi čerpáním a péčí, nebo o pozornost, bez které věc vyhasne.

kostra-v4.md
3. Jak to v zadání pro model odemknout (Pravidlo pro 4. větu a ✦)

Aby model nemluvil „svým“ naučeným slovníkem pořád dokola, stačí do zadání pro 4. větu a ✦ přidat jednoduché lexikální oddělení:

Zákaz slov z kulisy obrazu: Ve 4. větě a v myšlence ✦ (u sféry péče o oheň) nepoužívat slova fire, wood, warmth, feed, keep alive.

Místo nich dát modelu směr lidského principu: Např. „pohodlí vs. úsilí“, „brát vs. vkládat“, „pozornost vs. samozřejmost“.

Výsledek pak přestane znít jako příručka táborníka a začne znít jako Rúnar:

Místo „How do you keep the fire alive?“ dostaneš:

„What fades the fastest once it is taken for granted?“ (Co vyhasne nejrychleji ve chvíli, kdy se to začne brát jako samozřejmost?)

Nebo u ✦: „✦ Nothing shared stays warm on its own.“

Tím se uvolní slovník a model přestane recyklovat slova z 1. věty.
