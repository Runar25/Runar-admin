---
name: fix-substance-not-shape
description: "U bezpečnostní/metering opravy oprav PODSTATU, ne tvar; ověř, že díra nejde obejít jinudy"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-08-03T22:00:01.303Z
spoust_soubor: supabase/functions/**, sql/**
---

U bezpečnostní nebo účtovací opravy oprav podstatu, ne tvar — a než ji ohlásíš, ověř, že díra nejde obejít jinudy.
- Zjisti, co kód opravdu dělá, než ho nazveš dírou; ptej se: jde týž výsledek získat jinou cestou (jiné pole, `constructor` → NaN, prázdná hodnota → záloha, jiný endpoint)?
- Účtování nejde stavět na tom, co klient deklaruje, dokud klient posílá i obsah (prompt) — server musí znát pravou hodnotu.
- Kde to jde, pusť nezávislé útočníky (max 3–5 agentů); ověřuj výsledek, ne že „to teď vrací 400“.
- Architektonická oprava (server staví prompt) je ownerovo rozhodnutí (§21), ne rychlá záplata.
Doklady a historie: docs/archive/pamet-doklady/fix-substance-not-shape.md
