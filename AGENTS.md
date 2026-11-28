# Agency Workflow: 1 Basis + 3 Varianten (1 Live)

Werk bij elk project volgens onderstaande vaste structuur en synchronisatieregels. Wijzig nooit zomaar meerdere versies door elkaar zonder de bron (Basis 0) bij te werken.

## 1. Projectstructuur (4 lagen, maximaal 1 live)
- **Basis 0 (Bron — Nooit direct live):** Centrale ontwerp- en contentbron (Figma-tokens in `tokens.json` / `tokens.css`, kernteksten en renderregels in `content/README.md`, structuur en `STATUS.md`).
- **Variant A (Edge / Statisch):** Pure HTML5/CSS/JS of Astro (zonder onnodige client-side JS).
- **Variant B (CMS):** WordPress (CrocoBuilder of Elementor + Crocoblock).
- **Variant C (App / Alternatief CMS):** Next.js of alternatieve headless CMS-opzet (bijv. Sanity + Astro).

**Live-regel (harde regel):** Er is altijd **maximaal één** variant (A, B of C) `LIVE` op het live hoofddomein — nooit twee tegelijk. De overige varianten draaien uitsluitend op staging/preview-omgevingen of branches en staan op `STANDBY`. Bij een wissel: werk eerst `STATUS.md` bij, zet de oude `LIVE`-variant direct op `STANDBY`, en muteer pas daarna de DNS/routing.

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

### Stap 5: Preview- en publicatiecheck (bij elke deploy naar een publieke URL)
- Publieke previewpagina's tonen **nooit** ruwe bron-, meta- of debug-JSON prominent in de zichtbare pagina. Alleen de publieke content uit `basis-0/content/pages.json` (`navigation`, `cta`, `pages`) wordt gerenderd; het `meta`-blok (`"visibility": "internal"`) wordt nooit meegerenderd. Zie `basis-0/content/README.md`.
- Technische broninfo (debug-dumps, source-JSON) uitsluitend via een afgeschermde debugweergave (bijv. `?debug=1`), in een ingeklapt `<details>`-blok onderaan de pagina — nooit in de hoofdcontent en nooit op de live-omgeving.
- Elke staging/preview-URL krijgt `noindex, nofollow` (via `<meta name="robots">` of `X-Robots-Tag`), zodat bron- en debugpagina's niet indexeerbaar zijn.

---

## 3. Strikte regels voor de AI-agent
1. **Één bron van waarheid:** Behandel Basis 0 altijd als leidend; voorkom losse hardcoded waarden in varianten als daar een token voor bestaat.
2. **Geen stille hotfixes:** Wordt er toch een snelle fix in een variant gedaan, meld dit direct en zet de aanpassing terug in Basis 0 + `CHANGELOG.md`.
3. **Geen onnodig dubbelwerk:** Werk standby-varianten alleen bij wanneer daarom gevraagd wordt of wanneer een geplande sync plaatsvindt.
4. **Duidelijke rapportage:** Sluit elke wijziging af met:
   - Welke laag is aangepast (`Basis 0`, `Variant A`, `B` of `C`)
   - Welke bestanden/onderdelen zijn gewijzigd
   - Of de `LIVE`-variant nog synchroon loopt met `Basis 0`
   - Of publieke previewpagina's vrij zijn van ruwe bron-, meta- of debug-JSON
5. **Geen bron- of debuginfo op publieke pagina's:** Renderers (Variant A/C) gebruiken uitsluitend de publieke content uit `basis-0/content/pages.json`; het `meta`-blok (`"visibility": "internal"` in `pages.json` en `tokens.json`) wordt nooit gerenderd. Debug/source-dumps alleen via `?debug=1` op een `noindex`-stagingpagina, in een ingeklapt `<details>`-blok onderaan — nooit prominent, nooit op live.
6. **Preview = noindex:** Elke staging/preview-omgeving staat op `noindex, nofollow`. Controleer dit vóór elke deploy van een publieke preview-URL.
7. **Template blijft neutraal:** De starter-template bevat geen klantspecifieke testdata (geen echte klantnamen, domeinen, GitHub-organisaties of een vooraf ingestelde `LIVE`-variant). Placeholders zoals `[Klantnaam]` worden pas in de klantkopie ingevuld, nooit in de template zelf.
