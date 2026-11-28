# Content — Basis 0 (Bron)

`pages.json` is de bron van waarheid voor content en structuur. Varianten (A, B, C) renderen hieruit, met inachtneming van onderstaande renderregels.

## Publiek vs. intern
- **Publiek (wel renderen):** `navigation`, `cta` en `pages`.
- **Intern (nooit renderen):** het `meta`-blok (`"visibility": "internal"`). Dit bevat bron- en configuratie-info en mag nooit in de zichtbare pagina terechtkomen. Hetzelfde geldt voor het `meta`-blok in `tokens/tokens.json`.

## Regels voor publieke previewpagina's
1. Render nooit ruwe `pages.json` / `tokens.json`, `meta`-blokken of debug-JSON in de hoofdcontent van een publieke pagina.
2. Debug- of broninfo is alleen toegestaan via een afgeschermde debugweergave (bijv. `?debug=1`), in een ingeklapt `<details>`-blok onderaan de pagina — nooit prominent en nooit op de live-omgeving.
3. Elke staging/preview-URL krijgt `noindex, nofollow` (`<meta name="robots" content="noindex, nofollow">` of `X-Robots-Tag: noindex, nofollow`).
4. Houd de template neutraal: placeholders zoals `[Klantnaam]` en `[live-domein]` zijn bedoeld voor de klantkopie, geen echte testdata.

Zie `AGENTS.md` (sectie 2, Stap 5 en sectie 3, regels 5-7) voor de governanceregels hieromheen.
