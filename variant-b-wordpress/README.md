# Variant B: WordPress + CrocoBuilder

**Status:** `STANDBY` in de template — de `LIVE`-variant wordt pas in het klantproject aangewezen via `STATUS.md` (maximaal 1 variant live)

## Overzicht
Deze variant gebruikte **WordPress** met **CrocoBuilder** (of Elementor + Crocoblock) voor een dynamische, CMS-gebaseerde opzet. De opmaak en content zijn gekoppeld aan de centrale bron in `basis-0/`.

## Werkwijze
1. **Bron eerst:** Alle wijzigingen (tokens, teksten, structuur) worden **eerst** vastgelegd in `basis-0/`.
2. **Sync naar staging:** Pas de WordPress-omgeving (thema, templates, secties) alleen aan op een **staging/kopie** (bijv. `staging.klantnaam.nl`).
3. **Testen:** Controleer op staging: desktop/mobiel layout, links, formulieren en console-fouten.
4. **Live-wissel:**
   - Werk `STATUS.md` bij (`LIVE` vs. `STANDBY`) — er mag maximaal één variant `LIVE` staan.
   - Zorg dat DNS/Cloudflare naar de juiste WordPress-omgeving wijst.
   - Zet alle andere varianten direct op `STANDBY`.

## Preview & debug (publieke pagina's)
- Staging (`https://staging.klantnaam.nl`, placeholder) altijd `noindex, nofollow` via `X-Robots-Tag` of meta-robots.
- Geen ruwe bron-, meta- of debug-JSON in templates of zichtbare pagina's. Debug-info (bijv. via `?debug=1`) alleen op staging, `noindex`, in een ingeklapt `<details>`-blok onderaan de pagina — nooit prominent, nooit op live. Zie `basis-0/content/README.md`.

## Gebruikte bronnen uit Basis 0
- **Tokens:** `basis-0/tokens/tokens.css` (CSS custom properties) of een WordPress-compatibele vertaling (bijv. via **Custom CSS** of een theme-file).
- **Content:** `basis-0/content/pages.json` (als referentie voor teksten en structuur).

## Hosting
- **Live:** `https://www.klantnaam.nl` (WordPress + CrocoBuilder)
- **Staging:** `https://staging.klantnaam.nl` (voor testen)
