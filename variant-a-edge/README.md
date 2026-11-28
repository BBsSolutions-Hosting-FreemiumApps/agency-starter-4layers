# Variant A: Edge / Astro / HTML5

**Status:** `STANDBY` (tenzij anders vermeld in `STATUS.md`)

## Overzicht
Deze variant gebruikte **Astro** of pure **HTML5/CSS/JS** voor een statische, light-weight opzet. De opmaak en structuur zijn gebaseerd op de centrale bron in `basis-0/`.

## Gebruikte bronnen uit Basis 0
- **Tokens:** `basis-0/tokens/tokens.css` (CSS custom properties voor kleuren, fonts, spacing, etc.)
- **Content:** `basis-0/content/pages.json` (structuur en teksten voor alle pagina's)

## Werkwijze
1. **Synchronisatie:** Haal altijd de nieuwste versie van `tokens.css` en `pages.json` op voordat je wijzigingen doorvoert.
2. **Lokale ontwikkeling:** Draai Astro of een statische server (bijv. `npx astro dev` of `npx serve`).
3. **Testen:** Controleer op desktop/mobiel: layout, links, formulieren en console-fouten.
4. **Deploy:** Na goedkeuring wordt de build gepusht naar `https://a-klantnaam.pages.dev` (Cloudflare Pages).

## Standaardopzet
- **Framework:** Astro (statisch) of pure HTML5/CSS/JS
- **Stijlen:** Gebaseerd op `tokens.css` (geen hardcoded waarden)
- **Content:** Dynamisch gegenereerd uit `pages.json`
- **Hosting:** Cloudflare Pages (Edge)
