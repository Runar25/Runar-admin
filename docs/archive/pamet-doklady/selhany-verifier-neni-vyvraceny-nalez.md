# Paměť selhany-verifier-neni-vyvraceny-nalez — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/selhany-verifier-neni-vyvraceny-nalez.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

Ve workflow vrací `agent()` **null** i když agent spadne (limit, API chyba) — ne jen když nic
nenašel. Následné `.filter(Boolean)` proto zahodí **dvě různé věci pod jednou nálepkou**:
nález, který refuter vyvrátil, a nález, který nikdo neposoudil.

**Doloženo 2026-09-22** (audit banky obrazů Rúnar): sweep našel 39 nálezů, ale limit uťal
20 refuterů. Výsledek workflow vypadal jako „přežily 4" — a zbylých 20 v něm nebylo vidět
vůbec. Bez dopočtu z `journal.jsonl` by se to četlo jako „banka je hotová".

**Jak to dělat:**
- V posledním kroku **spočítej** `nalezeno` vs `s verdiktem` vs `bez verdiktu` a vrať všechna tři.
- Selhané agenty čti z `journal.jsonl` (mapuj `agentId` → `label` z řádků `type:"started"`;
  `type:"result"` nese hodnotu) — tool result sám selhání jmenuje, ale ne který nález ztratil.
- Neověřené **vypiš jmenovitě** do `RUNAR_BACKLOG.md` a řekni ownerovi „neposouzené kandidáty",
  ne „čisté". Ticho o useknutém ověření je horší než červená.

Táž rodina jako past „grep … OK|FAIL … &&“ v hooku (pipe do grepu zahodí exit kód) a
[[sanity-check-measurements]] (čisté číslo = red flag): **zahozený signál se tváří jako dobrá
zpráva.** Souvisí s [[break-your-own-work-before-reporting]] — útok na vlastní práci platí
i na nástroj, kterým útočím (CLAUDE.md §25 B).
