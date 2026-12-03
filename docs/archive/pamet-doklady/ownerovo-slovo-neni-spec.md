# Paměť ownerovo-slovo-neni-spec — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/ownerovo-slovo-neni-spec.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

**KUKY 2026-09-12: „vyčerpávající je fráze. Jsi schopný ji popsat, co znamená? Asi ne — takže se máš
spíš zeptat na tvrdá data, čísla! Já napíšu vyčerpávající, ale to vychází z konverzace. To
neznamená, že to máš použít, pokud ti to vůbec neříká, co to znamená."**

Owner v řeči používá běžná slova — *vyčerpávající · delší · silnější · pestřejší*. **To je směr,
ne specifikace.** Když takové slovo přepíšu do docu jako zadání, vznikne požadavek, podle kterého
se nedá nic vyrobit ani změřit — a příští session ho čte jako rozhodnuté.

**Doloženo:** „vyčerpávající" jsem od něj převzal a nosil ho v `RUNAR_BACKLOG.md` napříč několika
zápisy o Vegvísiru, včetně vlastního návrhu „vyčerpávající = rameno jako celek". Neuměl jsem
říct, co to slovo znamená — a stavěl jsem na něm. Jakmile jsem se zeptal na číslo, dostal jsem
**90 slov** a celá ta konstrukce (víc odstavců, rameno-jako-celek) byla zbytečná.

**Jak to aplikovat:** než ownerovo hodnotící slovo zapíšeš, zkus ho **převést na číslo nebo na
pozorovatelný jev** (kolik slov · kolik odstavců · co v textu být MÁ a co NESMÍ). Když to nejde,
**zeptej se na to číslo** — jednou, konkrétně. Do docu patří to číslo; jeho slovo nanejvýš
jako citace, proč to číslo vzniklo. Souvisí: CLAUDE.md §24 · CLAUDE.md §23.

**Druhý případ (2026-09-27, Vegvísir):** owner k testům řekl *„a budou jen anglicky"* a já to zapsal do DECISIONS jako
rozhodnutí o jazyce produktu. Myslel jazyk, ve kterém TEĎ pracuje: *„vegvísir nebude jen anglicky, já ho teď jako všechno
dělám anglicky. Ty ho budeš dělat i IS."* Věta o pracovním postupu ≠ produktové rozhodnutí — u čehokoli, co by ubralo IS
(primární jazyk, §2), se zeptej, než to zapíšeš jako rozhodnutí.

**Sloučeno 2026-11-25 z ownerovo-hodnoceni-zapis-smysl — ownerův verdikt zapiš srozumitelně.** Když owner posoudí text, zapiš do docu
**co posoudil, verdikt a proč** vlastní větou (věc + ✔/✘ + důvod), ne jeho doslovná slova z chatu (owner 2026-10-27: *„zapisuješ tam moje
slova místo toho, abys to zapsal tak, jak se to dá pochopit!“*). Jeho **příklad ukazuje směr, ne konečné kritérium** (*„to je právě jen ten
příklad, abys věděl, kde dál máš hledat“*): napiš, jaký obecnější rys nese, a doplň další doklady z kánonu. V chatu mu jeho stará slova
nevracej jako zdůvodnění (owner 2026-11-23) — řekni věc vlastní větou; citaci jen tam, kde rozhoduje spor o to, co řekl.

**Počtvrté (2026-12-03, lab V4) → stroj.** Do kostry V4 jsem zapsal ownerovu pochybnost („3. věta teď už nevím, co má dělat“) jako obsah a
jeho otázky nahlas o emoci (předané jinou session jako „směr“) jako pravidlo, které porušovalo jádro (tvrzení o člověku, přepis ověřeného
obrazu). „Ověřil“ jsem jen to, že citace v přepisu existuje — ne čím věta je, ani jestli sedí s jádrem a novějším zdrojem. Owner: *„jak to,
že jsi to jen zapsal bez ověření? … Všechno, co dostaneš od někoho, musíš zkontrolovat. I ode mě.“* **Jak to aplikovat:** u každé převzaté
věty (owner, jiná session, Gemini) napřed urči typ — rozhodnutí · směr · otázka · pochybnost · přemýšlení · příklad · hodnocení — a ověř ji
proti jádru, novějším bodům a měření; do pravidel jde jen rozhodnutí a směr. Ověřená citace ≠ ověřený obsah. Hlídá stroj pro kostru V4:
`node scripts/verify_kostra_v4.js` + `docs/eval/2026-11-26-v4-sfery/kostra-v4-zdroje.json` (pre-commit).
