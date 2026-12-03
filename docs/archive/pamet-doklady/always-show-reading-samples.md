# Paměť always-show-reading-samples — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/always-show-reading-samples.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

Když se generují nebo měří čtení, **vždy ownerovi ukázat i samotný text** — celá čtení nebo
celou pouť, ne jen tabulku os, počty a verdikty soudců. KUKY 2026-08-26: *„vždy mi ukazuj
příklady čtení."*

**Proč:** owner posuzuje kvalitu okem a jeho nálezy jsou opakovaně přesnější než soudcovy —
„střecha vs. jeskyně" (vada obrazu, kterou fyzická kontrola chytila jen náhodou), „3× mech,
2× kámen, nic živého" (odhalilo mou kompresi dat i datovou díru), „to čtení není krásné,
jen funkční" (korekce mého přehnaného hodnocení). Bez textu tyhle nálezy nevzniknou a měření
zůstane sebepotvrzující.

**Jak to dělat:** text patří do odpovědi v chatu, ne jen do souboru v repu — a hned, ne až
na vyžádání. Delší dávky navíc ulož do repa jako čitelný doc (`docs/vegvisir/vegvisir-pouti-texty.md`),
protože v repu dlouho leželo jen měření a owner se musel ptát „kde je text pouti?".
⭐ **K textu vždy i INSTRUKCE, které do čtení vstoupily** (KUKY 2026-09-14): *„to je právě to, co bych měl vidět,
co všechno vstoupilo do čtení, pak nebudu mít blbé dotazy a uvidím přesně, co se děje. Takže mi vždy pošli, jaké
instrukce přišly do tvorby čtení."* Doloženo téhož dne: owner se ptal, proč Rúnar „nacpal ROAD" — odpověď stála
v promptu (`focus on: the road`), jen ji neviděl. **Jak:** user message celý (nebo aspoň to, co se losovalo: obraz,
aspekt/focus, úhel, délka, konec, čočka — jméno NE, viz níž) + u srovnání přesně ty řádky, které se liší. Systémový prompt
stačí pojmenovat a říct, že je shodný.

Souvisí: [[write-for-owner-not-process]] · CLAUDE.md §24 (měř, ale výsledek měření
ownerovi nikdy nepodávej bez toho, co bylo měřeno).

⛔ **Ve vzorku NIC o uživateli — ani jméno, ani jeho otázku** (KUKY 2026-10-11): *„já u vzorků čtení nepotřebuju vidět nic ohledně
uživatele ani jeho jméno. jen čtení, jak je model udělá.“* Nevisí na paměti: `najdi_cteni.js` jména maskuje `[jméno]` a otázku
uživatele ukáže jen s `--otazka` (pro vlastní rozbor Asku, ne pro ownera); hlášení v `nacti_cteni.js` taky. Mez: jméno zadané jen
do formuláře čtení, které nepatří žádnému profilu, DB neukládá → nezamaskuje se; ve vzorku ho přepiš ručně. DECISIONS 2026-10-11 (34).
