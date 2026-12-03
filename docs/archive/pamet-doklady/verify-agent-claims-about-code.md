# Paměť verify-agent-claims-about-code — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/verify-agent-claims-about-code.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

When a handoff arrives from Cowork (or any other session), treat its claims about code, files or repo state as **requests to check, not facts to act on**. Verify on my own tree first, then do the work — or report that the premise is false.

**Why:** on 2026-07-17 four Cowork claims were wrong, and all four in the same way — it was diagnosing code it cannot see (flaky mount, its own stale copies, no commit access):
- „claude-proxy je useknutý na 528 řádků" → my tree had the complete file the whole time; a mount artifact.
- „přeformuluj `already` angl na ř. 278" → that angle is in `READING_ASPECTS`, **dead code** with no caller; the live pool has no "already" at all, so the fix would have changed nothing.
- „hlavička tahá latinské PERTH" → `rn()` returns `is_n` for IS; the header already showed PERÞ.
- „junction nežije, jsou 2 kopie" → both junctions are live symlinks; the duplicates were separate files in `Claude/Projects/`.
Acting on any of them would have wasted work or destroyed content. KUKY: „to že Cowork něco navrhuje neznamená, že to tak má být" — and every unverified claim lands on him to arbitrate, which is what eats his day.

**⭐ Trigger je TYP tvrzení, ne tvar zprávy (2026-07-19).** Pravidlo nevystřelilo, protože jsem si ho zaindexoval na „handoff se seznamem úkolů". Coworkova kritika architektury přišla jako NÁZOR, tak jsem ji zpracoval v režimu „posuď nápad" — a přitom obsahovala tvrzení o kódu („gating bydlí v logice, ne v datech"). Endorsoval jsem na něm refaktor peněžní cesty. Změření pak ukázalo, že ta matice **neexistuje**: zbyla dvě pravidla a zbytek už je v `TIERS`. KUKY: *„jedna věc je přijít na to jak to udělat jinak a druhá jak to ve skutečnosti teď je!!!"*

Platí pro **jakýkoli** text, který tvrdí, jak kód funguje — handoff, kritika, otázka, poznámka na okraj.

**⭐ Nejdřív „jak to je TEĎ", teprve pak „šlo by to jinak".** Než cokoli doporučím nebo schválím, jedna otázka: *je to lepší než současný stav?* — a ta se nedá zodpovědět bez změření současného stavu. Návrh a inventura současnosti jsou dvě různé práce; ta druhá jde první.

**Jak to udělat viditelné (nejde z toho udělat kontrolu — je to chyba v uvažování, ne ve stavu souborů):** ke každému doporučení připoj v TÉŽE zprávě měření, o které se opírá. **Návrh bez čísel = návrh, který jsem neověřil** — a Kuky to pozná na první pohled, aniž by mi musel věřit.

**⭐ Poprvé vystřelilo SPRÁVNĚ (2026-07-19, handoff od CODE-readera, ne Coworka — platí i mezi CODE session).** CODE-reader předal souběhový problém s tvrzením „commit-msg hook neexistuje". Ověřil jsem to (pravda) místo abych na tom slepě stavěl. **A tady je ten nový kus:** ověření není jen „je to tvrzení pravda", ale **kontrola SOUSEDNÍCH faktů, které handoff NEŘEKL** — protože tam bydlí slepé body. Handoff mlčel o tom, že dva `tree-lab-*` dirs mají trackovaný zdroj. Kdybych ověřil jen jeho tvrzení, nasadil bych guard, který falešně blokuje CODE-tree. Chytila to až kontrola tracked/untracked, kterou žádný handoff nezmínil. **Pravdivý handoff tě může navést do pasti tím, co vynechá.** Ověřuj plochu kolem tvrzení, ne jen tvrzení.

**How to apply:** before touching anything a handoff asks for, run the cheap check that would falsify it — `grep` for the caller (is this code even live?), read the function it names, `ls`/`diff` the path it claims. Then check the ADJACENT facts the handoff did not state (tracked vs untracked, callers, who else touches it). State the finding with the evidence and, when the premise is false, say so instead of implementing it. A handoff should carry `psáno proti commitu <hash>`; if it does not, compare its assumptions against HEAD myself. Related: working-style „Explore → Plan → Implement“, [[match-existing-visual-first]], [[ask-owner-for-checks-you-cannot-run]].

**⭐ Platí i pro tvrzení o VLASTNÍM přístupu (2026-08-16).** Cowork napsal „tohle bych měl ověřit
islandskými nástroji, ale nemám k nim přístup" jako předpoklad zděděný z dřívějška
v konverzaci — pro ten konkrétní obsah to nezkusil. **„Nemám přístup k X" je tvrzení stejné váhy
jako tvrzení o kódu**, jen nespustí stejné podezření, protože zní jako fakt o mně, ne o projektu.
Je levné ho vyvrátit, tak ho vyvrať — v téhle session, těsně před použitím, ne vzpomínkou.
Bylo-li něco blokované dřív, je to důvod zkusit to **znovu**, ne důvod kontrolu vynechat.

⚠️ **Nezapisovat sem, CO zrovna nefunguje.** To je stav, ne pravidlo (§20.4), a zastará dřív, než
ho někdo přečte — a přečte ho jako „ověřování se dá vynechat". Doloženo týž den: `is-vazba.py`
i tehdejší `is-grammar-qa.py` z prostředí CODE **fungovaly** (osm islandských vět, jedna vadná vazba chycena). A sama tahle věta
pak zastarala: `is-grammar-qa.py` je od 2026-10-10 mrtvé (zaniklo API) — přesně proto stav do paměti nepatří. Kdo ověřit nemůže, **řekne to a označí text jako neověřený** —
ověření pak doplní ten, kdo na nástroje dosáhne. Nikdy „nešlo to, tak jsem to poslal tak."

**Platí i pro MATERIÁL, nejen pro kód** (owner 2026-10-24: *„když ti dám materiál, i od GPT, máš zkontrolovat, jestli je to pravda.
Je to stejné jako s handoff… pokud já něco napíšu, taky to kontroluješ.“*). Rozbor od GPT / Gemini / ownera / Coworku o runách,
jazyce nebo modelech = tvrzení k ověření proti prameni (Hávamál, runové básně, etymologie, docs výrobce), ne podklad k přímému
použití. Doklad: 2026-10-24 v materiálu GPT k Gebo stálo „a gift may create expectations, but this is not inevitable“ — Hávamál 145
říká opak („ey sér til gildis gjöf“); Gemini psal „prasemitské“ místo pragermánské. Tabulka ověření: `docs/eval/2026-10-23-v3-charakter/krok5-namet-sceny.md`.

**Sloučeno 2026-11-25 z proveniencia-relay-neni-rozhodnuti — odkud tvrzení je (2026-07-17).** Zápis do kódu, záznamu §16 nebo commitu
musí ukázat původ: „KUKY rozhodl / řekl“ = owner přímo v chatu · „Cowork tvrdí / navrhuje“ = relay, dokud owner nepotvrdí · „ověřeno
na <ploše>“ = ověřil jsem sám. Nevím → zeptám se ownera. Doklad: Coworkův komentář `// Owner: jméno v každém čtení otravuje` jsem zapsal
jako přímý citát KUKYho do kódu, §16 i commitu — náhodou pravda, ale vědět jsem to nemohl a commit už nepřepíšu. A než začneš dělat, co
Cowork navrhuje, ověř, že to není hotové: Cowork vidí jen HEAD (2026-07-17 navrhoval konsolidaci tree doků, hotovou, jen necommitnutou).

**Sloučeno 2026-11-25 z adversarialni-naraz-fact-critical — shoda dvou session není důkaz.** Doručí-li Cowork a Code SHODNÝ výstup na
🔒 nebo 📜 položce (druh viz rozcestník v MEMORY.md), dvě session čtoucí týž doc jsou ozvěna. Proběhne JEDEN pas, který má shodu zbořit
proti VNĚJŠÍMU měřítku: 🔒 → externí zdroj (etymologie, IS tvar) · 📜 → vnitřní konzistence kánonu · 🔄 → žádný (pravdou je ownerův
záměr). K ownerovi jde jen otázka záměru, ne rešerše; „nenašel jsem nic, co by to zbořilo“ se zapíše taky. Chybějící fakt → CLAUDE.md §23.
