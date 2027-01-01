---
name: push-jednou-na-ukol
description: Commity úkolu pushni jednou na konci tahu, push pusť na pozadí a pracuj dál; po „✅ HOTOVO … Push NEOPAKUJ“ push neopakuj
metadata:
  type: feedback
spoust_obsah: git push
---

Víc commitů jednoho úkolu pushni **jedním** pushem na konci, ne po každém commitu. Push pouštěj **na pozadí** (Bash `run_in_background`)
a mezitím pokračuj v práci; verdikt přečti, až doběhne. Ověřená věc se ohlásí až po verdiktu pushe.

**Why:** owner 2026-11-28 *„zjisti, proč commit a push trvají neskutečně dlouho, celý proces“* → rozbor: commit ~4 s, ale každý push =
celý smoke v čisté kopii (tehdy 95–145 s); CODE-tune ten den pushnul ~8× = 8× smoke. Owner na návrh „jeden push na hotový úkol + nečekat
na push“: *„10. ano“*. Pravidlo „push ihned“ (CLAUDE.md §7, §17) platí dál — push odchází v témže tahu, jen jednou za úkol, ne za commit.

**How to apply:**
- Úkol z několika commitů (oprava + BACKLOG + DECISIONS): commituj průběžně, `git push` jednou po posledním, na pozadí.
- **Nahrávej přes `python -X utf8 scripts/utils/nahraj.py`** (na pozadí; od 2027-01-01): rychlé kontroly, push se smoke (asi 6 min)
  a potom čekání na zkoušky kontrol na GitHubu (`utoky_github.py --stav`). „NAHRÁNO“ = je to na serveru; co na GitHubu nesedí, oprav hned, po dni zastaví další push. Běží z kopie commitu, takže mezitím jde psát i commitovat. Holý `git push` vrací chybu, i když nahrál.
- Hlášení pre-push „✅ HOTOVO … Push NEOPAKUJ“ (DECISIONS 2026-11-28 (4)): push je hotový, druhý by testoval cizí commit — neopakuj.
- „nic nového k odeslání“ = moje commity odnesl push jiné session; ověř `git branch -r --contains <sha>` a jdi dál.
- **Appka jde ven jednou denně večer po 20:00 UTC, GitHub ji umí zdržet i do rána; vynechaný večer nahrají záložní plány** (owner 2026-12-27, T-28; `.github/workflows/appka-cloudflare.yml`), ne po pushi: ownerovi řekni „večer“, ne „je to venku“.
  Jen vážná chyba (přihlášení, čtení, ztráta dat, peníze) hned, značkou `[ihned: důvod]` ve zprávě commitu. Dávka nesmí být extrémně velká: pre-push počítá verze.
- Nasazení edge funkce dál jen z pushnutého stavu (working-style „Explore → Plan → Implement“).
Souvisí: [[parallel-code-sessions-collision]].
