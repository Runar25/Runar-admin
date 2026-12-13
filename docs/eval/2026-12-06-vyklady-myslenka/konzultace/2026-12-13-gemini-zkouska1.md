# Gemini k zkoušce 1 (Kompas, Most, Rozcestí) — doslova

**Zdroj:** owner vložil do chatu s CODE-read 2026-12-13 bez vlastního komentáře (text Gemini, ne ownerova slova).
**Datum:** 2026-12-13.
**Využito:** lab výkladů oddíl 18 — co z toho lab bere a co ne. „Odpovědi na Claudeovy otázky“ jsou Gemini, ne ownerovo rozhodnutí.

---

Tenhle výsledek ze zkoušky 1 je přesně ten důkaz z praxe, který jste potřebovali. Zkouška na šesti textech naprosto čistě odhalila, proč se texty slévají, a dává jasnou odpověď na obě Claudeovy otázky.

1. Proč Most a Kompas vyšly skoro stejně (a jak to souvisí s našimi předchozími zjištěními)
Když se podíváš na zkušební texty v oddílu 17, problém není v tom, že by „Most“ jako koncept nefungoval, ale v tom, jak byly oba texty zadané:

1. Stejný tvar (Kříž) + pevné jednořádkové zdroje (`KRIZ_VYZNAM`): Model dostal pro každou runu jednu větu a pokyn napsat plynulý odstavec. U Kompasu i Mostu tak jen poskládal stejných pět definic za sebou a změnil spojovací slova.
2. Rozcestí vyšlo nejlépe, protože má jinou osu (volba mezi dvěma směry): Tady se runy nemohly jen „sečíst“ do jednoho chumlu – musely se rozdělit na Cestu A vs. Cestu B, což model donutilo vytvořit skutečné napětí a silný závěr.
3. Skrytá chyba v závěrech („only as long as…“): Slepý čtenář výborně zachytil, že konstrukce typu „Two keep moving together only as long as neither pushes“ nebo „only when something else is released“ je jen zamaskovaná rada / podmínka (porušuje `4J3` – žádný pokyn).

2. Odpovědi na Claudeovy otázky
Otázka 1: Opravit Ehwaz už teď v produkčním Kompasu (zbavit se „or“)?

* Ano, rozhodně hned.
* Výraz „two pulling different ways, or a task handed over but never let go of“ je zjevná datová vada. Model v produkci pak buď vybere náhodnou půlku, nebo do textu opíše obě možnosti najednou, což zní zmateně a strojově (jak potvrdil i slepý čtenář ve dvou ze šesti textů).
* Přepsat Ehwaz na jeden čistý, obecnější princip překážky (např. nesoulad v pohybu / tahání každý jinam, kde jeden nepustí a druhý nezabere) zlepší produkční Kompas okamžitě, i bez čekání na zbytek V4.

Otázka 2: Rozšířit zdroj na víc vět pro každou runu/místo a zopakovat Kompas vs. Most ještě před Zrcadlem?

* Ano, přesně v tomto pořadí.
* Testovat teď Zrcadlo nad texty, které trpí „slovníkovým syndromem“ (každá runa má jen jednu pevnou větu na pozici), by zkreslilo výsledek – Zrcadlo by pak jen zachraňovalo plochý základ.
* Rozšířit `KRIZ_VYZNAM` na 2–3 různé formulace (úhly téže síly) pro každou runu a místo přímo naplňuje kostru V4 (bod H20: každá věta dostane vlastní vstup, aby dvě čtení téže runy nezněla stejně)[cite: 2].

3. Na co dát pozor při rozšiřování zdroje a opakování zkoušky (Kritický pohled)
Aby opakovaný test Kompas vs. Most přinesl skutečně čistý výsledek a nespadl do stejné pasti, pohlídejte při úpravě zadání tyto tři detaily:

1. *Zakázat v zadání podmínkové rady typu „only as long as / only when / never by“:*
   * Model je používá jako berličku pro závěrečnou větu (Landing), protože má zakázáno říct přímý rozkaz („Don't push“). Místo podmínky („jen když…“) musí závěr pojmenovat napětí nebo cenu, která v rozložení leží (stejně jako to vyšlo u Rozcestí B: „the new takes its shape less from the way itself than from what is let through the gate“).
2. Odlišit Most od Kompasu skutečným rozdělením stran (ne jen pořadím):
   * Důvod, proč Most a Kompas zněly stejně, je v tom, že v Mostu (T1 a T6) se levá a pravá strana nepostavily proti sobě jako dva samostatné póly, ale slily se do jednoho příběhu. V zadání Mostu musí být jasně oddělené: Pozice 1 = co nese první strana · Pozice 2 = co nese druhá strana · Pozice 3 (střed) = co leží mezi nimi.
3. Zákaz vymýšlení minulých událostí (`4J2`):
   * V T4 si autor domyslel příběh („now that room is shared with a second“), což čtenář hned vnímal jako tvrzení o své minulosti. Do zadání doplnit pojistku, že runa za (minulý vliv) popisuje sílu, která věc uvedla do pohybu, ne vymyšlenou událost z života čtenáře.

Shrnutí pro Claudea (stručně a jasně)

1. Ehwaz v produkci: Ano, opravit hned – vyhodit „or“ a sjednotit do jednoho čistého významu nesouladu/tření v pohybu.
2. Rozšíření zdroje a opakování zkoušky 1: Ano, nejprve rozšířit zdroj na 2–3 varianty formulací na runu/místo (včetně zákazu podmínkových rad „only when / only as long as“ v závěru) a zopakovat Kompas vs. Most na sadě B. Teprve když se ty dva druhy skutečně oddělí, má smysl jít na zkoušku Zrcadla.
