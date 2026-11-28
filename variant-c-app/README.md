# Variant C: Next.js / App

**Status:** `STANDBY` (tenzij anders vermeld in `STATUS.md`)

## Overzicht
Deze variant gebruikte **Next.js** (of een alternatieve headless CMS-opzet zoals Sanity + Astro) voor een dynamische, app-achtige ervaring. De opmaak en content zijn gekoppeld aan de centrale bron in `basis-0/`.

## Gebruikte bronnen uit Basis 0
- **Tokens:** `basis-0/tokens/tokens.css` (CSS custom properties) of een Next.js-compatibele vertaling (bijv. via `globals.css` of een design-system module).
- **Content:** `basis-0/content/pages.json` (als databron voor dynamische pagina's).

## Werkwijze
1. **Synchronisatie:** Haal altijd de nieuwste versie van `tokens.css` en `pages.json` op voordat je wijzigingen doorvoert.
2. **Lokale ontwikkeling:** Draai Next.js (`npm run dev` of `next dev`).
3. **Testen:** Controleer op desktop/mobiel: layout, links, formulieren, console-fouten en build-fouten.
4. **Deploy:** Na goedkeuring wordt de app gepusht naar `https://app-klantnaam.vercel.app` (Vercel, placeholder) met `X-Robots-Tag: noindex, nofollow` op de preview-omgeving.

## Preview & debug (publieke pagina's)
- Render alleen `navigation`, `cta` en `pages` uit `basis-0/content/pages.json`; het `meta`-blok (`"visibility": "internal"`) wordt **nooit** meegerenderd. Zie `basis-0/content/README.md`.
- Geen ruwe bron-, meta- of debug-JSON in de zichtbare pagina (ook niet via API-routes in de page body). Debug-info (bijv. via `?debug=1`) alleen op staging, `noindex`, in een ingeklapt `<details>`-blok onderaan de pagina — nooit prominent, nooit op live.

## Standaardopzet
- **Framework:** Next.js (App Router)
- **Stijlen:** Gebaseerd op `tokens.css` (geimporteerd in `globals.css`)
- **Content:** Dynamisch gegenereerd uit `pages.json` (bijv. via API-routes of directe imports)
- **Hosting:** Vercel (Edge)
