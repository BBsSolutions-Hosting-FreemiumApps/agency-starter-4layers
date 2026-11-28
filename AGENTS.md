# Agency Workflow: 1 Basis + 3 Varianten (1 Live)

Werk bij elk project volgens onderstaande vaste structuur en synchronisatieregels. Wijzig nooit zomaar meerdere versies door elkaar zonder de bron (Basis 0) bij te werken.

## 1. Projectstructuur (4 lagen, maximaal 1 live)
- **Basis 0 (Bron — Nooit direct live):** Centrale ontwerp- en contentbron (Figma-tokens in `tokens.json` / `tokens.css`, kernteksten, structuur en `STATUS.md`).
- **Variant A (Edge / Statisch):** Pure HTML5/CSS/JS of Astro (zonder onnodige client-side JS).
- **Variant B (CMS):** WordPress (CrocoBuilder of Elementor + Crocoblock).
- **Variant C (App / Alternatief CMS):** Next.js of alternatieve headless CMS-opzet (bijv. Sanity + Astro).

**Live-regel:** Er is altijd **maximaal één** variant (A, B of C) actief op het live hoofddomein. De overige varianten draaien uitsluitend op staging/preview-omgevingen of branches en staan op `STANDBY`.

---

## 2. Verplichte werkwijze bij elke taak

### Stap 1: Controleer eerst `STATUS.md`
Lees vóór elke wijziging welke variant momenteel `LIVE` is en welke op `STANDBY` staan. Pas nooit ongevraagd de live-omgeving aan zonder duidelijke opdracht.

### Stap 2: Wijzig altijd eerst in Basis 0
- Gaat het om design tokens (kleuren, fonts, spacing), structuur of algemene teksten? Pas dit **eerst** aan in **Basis 0**.
- Voeg één korte regel toe aan `CHANGELOG.md` met datum, wat er is gewijzigd en waarom.

### Stap 3: Synchroniseer gericht naar de gevraagde variant(en)
- **Code-varianten (A en C):** Werk `tokens.css` / `tokens.json` en gedeelde componenten bij in de bijbehorende map of Git-branch (`variant-a`, `variant-c`). Houd HTML semantisch en CSS gebaseerd op gedeelde variabelen.
- **WordPress-variant (B):** Pas alleen de betrokken globale stijlen, templates of secties aan op staging/kopie (via CrocoBuilder / Elementor / MCP-workflow met goedkeuring vooraf). Bouw nooit onnodig de hele site opnieuw op.

### Stap 4: Test op staging vóór live-wissel
- Controleer na elke sync: desktop/mobiel layout, links, formulieren en console/build-fouten op de staging-URL.
- Bij een verzoek om van live-variant te wisselen: werk `STATUS.md` bij (`LIVE` vs. `STANDBY`) en geef een korte checklist voor de DNS/routing-wissel.

---

## 3. Strikte regels voor de AI-agent
1. **Één bron van waarheid:** Behandel Basis 0 altijd als leidend; voorkom losse hardcoded waarden in varianten als daar een token voor bestaat.
2. **Geen stille hotfixes:** Wordt er toch een snelle fix in een variant gedaan, meld dit direct en zet de aanpassing terug in Basis 0 + `CHANGELOG.md`.
3. **Geen onnodig dubbelwerk:** Werk standby-varianten alleen bij wanneer daarom gevraagd wordt of wanneer een geplande sync plaatsvindt.
4. **Duidelijke rapportage:** Sluit elke wijziging af met:
   - Welke laag is aangepast (`Basis 0`, `Variant A`, `B` of `C`)
   - Welke bestanden/onderdelen zijn gewijzigd
   - Of de `LIVE`-variant nog synchroon loopt met `Basis 0`
