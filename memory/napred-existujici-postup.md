---
name: napred-existujici-postup
description: Než postavím měření nebo otázku pro soudce, najdu existující postup (u obrazů docs/postup-obraz.md oddíl 3) a jdu podle něj — vlastní otázka „napětí = akce“ četla kánon špatně
metadata:
  type: feedback
spoust_obsah: (?i)soudce|judge|brana_build
---

Než postavím měření, třídění nebo otázku pro soudce, **najdu, jestli na to už postup existuje, a jdu podle něj**. U obrazů je to
`docs/postup-obraz.md` (2.2 kdo koná = mechanismus runy, 3.1 kontrola tvaru, 3.2 škrtací zkouška, 3.4 slepá kontrola ve dvou krocích),
k tomu jádro (J5 útěcha u těžkých run).

**Why:** 2026-11-28 (T0b, třídění obrazů v2) jsem soudcům napsal vlastní otázku „napětí nese děj = akce, změna“. Postup přitom říká
*„U Isy je tím dějem zastavení“*, má vlastní kontroly a „windless snowfall“ dokonce jako vzor vady. Moji soudci ho pustili jako dobrý,
útěchu u Hagalazu nehodnotili vůbec. Chybu našel Gemini, owner: *„co ti říká jeho hodnocení … proč to hodnotí tímto směrem a ty to
nevidíš? … konfrontuj to!“*

**How to apply:** před každým měřením `node scripts/utils/uz_vime.js "<co měřím>"` a `docs/postup-*.md`; když postup existuje, kroky
z něj vyjmenuj v zadání testu a teprve pak přidej, co postup nemá. Výsledek kontroluj proti vzorům vad, které postup uvádí.
Souvisí: [[cela-cesta-k-souboru]].
