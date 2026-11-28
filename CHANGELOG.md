# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## [2026-11-28] - Initiële setup
### Toegevoegd
- Template-repository `agency-starter-4layers` aangemaakt als neutrale private template (zonder klantspecifieke data).
- `AGENTS.md` en `STATUS.md` toegevoegd; in de template staat nog geen variant `LIVE` (de 1-Live-regel is van kracht).

### Sync-status naar varianten
- [ ] Variant A (Edge / Astro)
- [ ] Variant B (WordPress)
- [ ] Variant C (Next.js / App)

## [2026-11-28] - Starter-bestanden voor varianten
### Toegevoegd
- `variant-a-edge/README.md` met uitleg over de Edge/Astro/HTML5-variant en koppeling met `basis-0/tokens/tokens.css` en `basis-0/content/pages.json`.
- `variant-b-wordpress/README.md` met uitleg over de WordPress + CrocoBuilder-variant en werkafspraak voor synchronisatie via staging.
- `variant-c-app/README.md` met uitleg over de Next.js/App-variant en overdracht van tokens/content uit `basis-0/`.

## [2026-11-28] - Preview-governance, neutraliteit en governance aangescherpt
### Gewijzigd
- `AGENTS.md`: governance aangescherpt met behoud van de 1-Live-regel (maximaal 1 variant `LIVE`; bij een wissel eerst `STATUS.md` bijwerken en de oude variant direct op `STANDBY`). Nieuwe Stap 5 (preview- en publicatiecheck) en regels 5-7: publieke pagina's tonen nooit ruwe bron-, meta- of debug-JSON; preview/staging altijd `noindex`; template blijft neutraal zonder klantspecifieke testdata.
- `STATUS.md`: neutraal gemaakt — placeholders in plaats van een vooraf ingestelde `LIVE`-variant en geen klantspecifieke syncdata.
- `basis-0/content/pages.json` en `basis-0/tokens/tokens.json`: `meta`-blok gemarkeerd met `"visibility": "internal"` zodat het nooit op publieke pagina's wordt gerenderd; domeinplaceholder neutraal gemaakt.
- `basis-0/content/README.md` (nieuw): renderregels voor varianten — alleen publieke content renderen, debug-JSON uitsluitend via `?debug=1` op `noindex`-staging in een ingeklapt `<details>`-blok onderaan.
- `variant-a-edge/README.md`, `variant-b-wordpress/README.md`, `variant-c-app/README.md`: preview- en debugregels toegevoegd (geen bron-/debug-JSON op publieke pagina's, preview `noindex`); `variant-b` is in de template niet langer standaard `LIVE`.

### Sync-status naar varianten
- [x] Preview-/debugregels gedocumenteerd in de README's van Variant A, B en C (documentatie-sync)

## [2026-11-28] - Preview-/debugregel Variant B gelijkgetrokken met A en C
### Gewijzigd
- `variant-b-wordpress/README.md`: debugregel expliciet gemaakt — debug-info (bijv. via `?debug=1`) alleen op `noindex`-staging in een ingeklapt `<details>`-blok onderaan de pagina, nooit prominent, nooit op live. Aansluiting bij de bronregel in `basis-0/content/README.md` en de README's van Variant A en C.

### Sync-status naar varianten
- [x] Preview-/debugregel in Variant B gelijkgetrokken met Variant A en C (documentatie-sync)
