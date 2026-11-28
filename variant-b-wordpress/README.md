# Variant B: WordPress + CrocoBuilder

**Status:** `LIVE` (actief op het hoofddomein volgens `STATUS.md`)

## Overzicht
Deze variant gebruikte **WordPress** met **CrocoBuilder** (of Elementor + Crocoblock) voor een dynamische, CMS-gebaseerde opzet. De opmaak en content zijn gekoppeld aan de centrale bron in `basis-0/`.

## Werkwijze
1. **Bron eerst:** Alle wijzigingen (tokens, teksten, structuur) worden **eerst** vastgelegd in `basis-0/`.
2. **Sync naar staging:** Pas de WordPress-omgeving (thema, templates, secties) alleen aan op een **staging/kopie** (bijv. `staging.klantnaam.nl`).
3. **Testen:** Controleer op staging: desktop/mobiel layout, links, formulieren en console-fouten.
4. **Live-wissel:**
   - Werk `STATUS.md` bij (zet `Variant B` op `LIVE` als dat nog niet zo is).
   - Zorg dat DNS/Cloudflare naar de juiste WordPress-omgeving wijst.
   - Zet andere varianten op `STANDBY`.

## Gebruikte bronnen uit Basis 0
- **Tokens:** `basis-0/tokens/tokens.css` (CSS custom properties) of een WordPress-compatibele vertaling (bijv. via **Custom CSS** of een theme-file).
- **Content:** `basis-0/content/pages.json` (als referentie voor teksten en structuur).

## Hosting
- **Live:** `https://www.klantnaam.nl` (WordPress + CrocoBuilder)
- **Staging:** `https://staging.klantnaam.nl` (voor testen)
