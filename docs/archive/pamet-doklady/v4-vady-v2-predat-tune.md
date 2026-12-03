# Paměť v4-vady-v2-predat-tune — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/v4-vady-v2-predat-tune.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

Vady, které v labu V4 najdu a které dělá i produkční v2 (útěcha u těžké runy s koncem „dvě možnosti“, Gebo jako obchod, formule
z bloku obrazu, vymyšlená fakta z obrazu …), se **v labu V4 neopravují** — předají se session Runar-tune (CODE-tune), která je nahlásí,
prověří a opraví ve v2.

**Why:** owner 2026-12-01: *„spoustu neduhů, co nacházíme teď a dělá je produkce v2, musí být nahlášeno, prověřeno a opraveno ve v2.
například hagalaz s dvěma konci a další specifika pro runy … předej to Tune, ať to neřešíme tady.“* Lab je pro V4; v2 vlastní Tune.

**How to apply:**
- U každého nálezu labu se zeptej: dělá to i v2 (stejné znění v produkčním kódu, stejná runa)? Ano → zpráva Runar-tune (SendMessage),
  číslovaně, s doklady (soubor labu, čísla) a s tím, co je ověřené na produkčních čteních (`scripts/utils/najdi_cteni.js --model sol`)
  a co ne — pisatel-subagent není sol.
- V labu jen hlídat, aby se vada nepřenesla do V4; neopravovat v2 kód (v2/ je mimo lane CODE-read).
- Ownerovi v závěru zprávy jednou větou, co šlo Tune.
- První předání 2026-12-01 (6 bodů: těžký konec „dvě možnosti“, Gebo „trade“, „one step on“ v bloku obrazu, fakta z obrazu,
  „This may be“, formule konce J).
Souvisí: [[v4-otevrene-otazky-8a]] · [[ask-owner-for-checks-you-cannot-run]].
