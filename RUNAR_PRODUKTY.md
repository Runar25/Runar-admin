# RUNAR_PRODUKTY.md — fyzické produkty: sada run, Rúnakort jako karta, balíčky, ekosystém
# Vlastní: fyzické produkty a jejich most do appky. Ceny čtení, tiery, náklady a marže → RUNAR_PRICING.md; hodnoty → v2/runar-config.js.
# Changelog: 2026-11-19 přesunuto doslova z RUNAR_PRICING.md (délka docu, smoke ㉝; odklad: „business + fyzické produkty v jednom“), CODE-tune.

## Bundle Strategy — Physical Products + Rúnar

### Philosophy
Physical rune set → free credit inside → Rúnar user.
Acquisition cost: volné čtení při registraci — číslo stojí jen v `RUNAR_PRICING.md`, „Cost per Reading“ (§20). Marketing cost: effectively zero.

### Physical products (in development — Sigrun)
- Rune set: 25 Elder Futhark stones, pouch, design by Sigrun
- Format: premium gift product
- Inside: 1 free credit card with QR code → direct entry to Rúnar

### Distribution channels (under consideration)
- Souvenir shops across Iceland
- Tourist markets (Akureyri cruise ships — seasonal)
- Online (Sigrun's existing channels)
- Agndofa markets (twice/year)

---

## Rune Card — Physical to Digital Bridge

### Format
Gift card format with QR code on the front.
Contains: 1 free reading credit, activated on registration.

### User flow
```
Rune Card (physical, inside rune set pouch)
        ↓
QR code → Rúnar landing page (visitor state)
        ↓
"You have 1 free reading — register to claim it"
        ↓
Email registration → becomes Rune Seeker + 1 credit applied
        ↓
Rúnar introduces himself — guides into the world of runes
        ↓
Founding ritual available → tree begins to grow
        ↓
Wants more → Standard subscription
```

### What exists already
- Unique code system: ✅ built
- Email registration + visitor flow: ✅ built (may need adjustment)
- Credit system: ✅ built

### What needs adjustment
- Landing page: needs context for physical product user
  ("You arrived with runes in hand" — not generic onboarding)
- Rúnar's first reading: optional special intro acknowledging
  the user came via physical runes

---

## Physical Products & Bundle

### Agndofa Ceremonial Cacao (100g)
- Prodejní cena: 2.500 ISK
- Výrobní náklady: ~700 ISK
- Marže: ~72%
- Produkt: 100% pure Ecuadorian cacao, single origin
- Stránka: agndofa.is/products/agndofa-ceremonial-cacao

### Runové kameny (v přípravě — Sigrun design)
- 25 Elder Futhark kamenů v sáčku
- Design: Sigrun
- Výrobní náklady: neznáme — zatím ve fázi návrhu
- Prodejní cena: TBD po kalkulaci výroby

### Rune Card
- Gift card formát + QR kód
- Obsahuje: 1 free credit → vstup do Rúnara
- Výrobní náklady: minimální tisk + ~17 ISK digital
- Součást každého fyzického produktu

---

## Bundle — Ceremonial Kit

### Základní bundle (runové kameny + Rune Card)
- 25 runových kamenů (Sigrun design)
- Rune Card: 1 free reading
- Cena: TBD (závisí na výrobních nákladech kamenů)

### Ceremonial bundle (runové kameny + cacao + Rune Card)
- 25 runových kamenů
- 100g Agndofa ceremonial cacao (~700 ISK náklady)
- Rune Card: 1 free reading + 1 kredit navíc
- Kartička s QR na Stundin rituál (agndofa.is/pages/stundin)
- Cena: TBD — cílová marže 70–75%
- Orientační cena: náklady × 3–4 po kalkulaci kamenů

### Bundle pricing logika
- Bundle levnější než součet položek zvlášť
- Ale příběh + packaging + Rúnar přidává hodnotu
- Dárkové balíčky v IS wellness segmentu: 8.000–15.000 ISK

---

## Ekosystém

```
Fyzický produkt (kameny / cacao bundle)
        ↓
Rune Card → Rúnar appka (1 free reading)
        ↓
Stundin rituál na Agndofa (agndofa.is/pages/stundin)
— Rúnarův hlas ve videu již existuje ✅
— Návod na přípravu cacao již existuje ✅
        ↓
Strom života začíná růst → retention
        ↓
Kredity jsou drahé → Standard subscription je volba
        ↓
Premium = ceremonial mód (Rúnar ví že piješ kakao)
```

---


---

## PWA vs Native App (z RUNAR_PRICING.md 2026-12-19, doslova)

### Platby v appkách z obchodů — ⚠️ předpoklad z 2026-06-09 pro Island neplatí (CODE-web 2026-10-13, DECISIONS 2026-10-13 (3))
Neplatí „Island je EEA → Apple musí umožnit external purchase link (DMA), žádný App Store cut“. Ověřeno u Applu:
platební volby EU platí pro islandský obchod **jen pro hudební streamovací appky**; jinde odkaz ani tlačítko na nákup mimo IAP
nesmí (výjimka jen obchod USA). DMA navíc v EHP zatím převzaté není. Pravidla 3.1.1: odemknout funkci kódem/QR vlastním
mechanismem nesmí; 3.1.3(b): co si člověk koupil na webu, smí v appce používat, jen když se to dá koupit i přes IAP.
→ Rúnakort a předplatné v iOS appce = IAP (provize 15 % v Small Business Programu do 1 M USD), nebo appka bez nákupu.
Google Play (od 2026-06-30, EHP): poplatek za službu 10 % (i předplatné) + 5 % za Play Billing; při odkazu na web jen 10 % —
zda program platí i pro Island, Google nevypisuje (neověřeno). Rozhoduje owner.
**Bez provize (rešerše CODE-web 2026-10-18, owner „nechce se mi jim nic platit“):** Google Play výslovně dovoluje appku
„consumption-only“ — v appce se nic nekupuje a nic na nákup neodkazuje, uživatel jen používá, co koupil jinde (Play Console Help,
Understanding Google Play’s Payments policy) → 0 % provize; registrace 25 $ jednou zůstává (od 2026/27 ji Google chce i u APK mimo Play).
Apple obdobnou výjimku pro Rúnara nemá (3.1.3(f) jen VoIP, cloud, e-mail, hosting; 3.1.3(b) chce IAP) → na iPhonu bez provize
i bez 99 $/rok jen PWA (Safari → Add to Home Screen; push od iOS 16.4, jen po přidání na plochu).
Zdroje: developer.apple.com/app-store/review/guidelines (3.1.1, 3.1.3, 4.2) · developer.apple.com/support/communication-and-promotion-of-offers-on-the-app-store-in-the-eu · developer.apple.com/app-store/small-business-program ·
android-developers.googleblog.com/2026/06/play-expanded-billing.html

### Skutečné náklady nativní appky
| Položka | Cena | Frekvence |
|---------|------|-----------|
| Apple Developer Program | $99/rok | Roční |
| Google Play Developer | $25 | Jednorázově |
| Provize obchodu | Apple IAP 15 % (Small Business) · Google 10–15 % | viz sekce výš |
| Capacitor development | 2–4 týdny práce | Jednorázově |
| App update maintenance | ~1–2× ročně | iOS/Android OS updates |

### Kdy přejít z PWA na nativní
Island má ~65–70 % iOS. Remindery (pondělní drip, Yggdrasil okno) jdou emailem — push notifikace nejsou driver.

**Jediný skutečný důvod: App Store discovery.**
Islanďané hledají appky v App Store. Rúnar tam teď není. To je akviziční problém, ne retenční.
→ Jít do App Store dřív než později. Nečekat na user count threshold.

### Technická cesta: Capacitor
Rúnar je HTML + CSS + vanilla JS — Capacitor to zabalí do nativní shell bez přepisování kódu.
Web verze (PWA) zůstane jako primary — fyzický product funnel (QR → browser) funguje dál.
Nativní appka = App Store presence + lepší onboarding na iOS.

### Fyzický product funnel a PWA
QR kód na Rune Card vede přímo do browseru → okamžitý vstup do Rúnaru bez App Store.
Nativní appka tento funnel nenaruší — web verze zůstává paralelně.
