# Project Status — [Klantnaam]

> Template-stand: in de starter is nog **geen** variant `LIVE`. Bij de eerste livegang wordt in de klantkopie exact **één** variant (A, B of C) aangewezen als `LIVE` — maximaal 1 live.

- **Live domein:** `https://www.klantnaam.nl` (placeholder — in te vullen in de klantkopie)
- **Actieve LIVE-variant:** geen (template) — kies A, B of C bij de eerste livegang
- **Laatste sync met Basis 0:** n.v.t. (template)

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Astro / HTML5 | `STANDBY` | `https://a-klantnaam.pages.dev` (placeholder) |
| **Variant B** | WordPress + CrocoBuilder | `STANDBY` | `https://www.klantnaam.nl` (placeholder) |
| **Variant C** | Next.js / Sanity | `STANDBY` | `https://app-klantnaam.vercel.app` (placeholder) |

## Kort wissel-overzicht (maximaal 1 variant LIVE)
1. Controleer of de doelvariant synchroon loopt met `basis-0/` en `CHANGELOG.md`.
2. Test op staging/preview: desktop/mobiel, links, formulieren, console-fouten — en controleer dat previewpagina's `noindex` zijn en geen ruwe bron-, meta- of debug-JSON tonen (zie `AGENTS.md`, Stap 5).
3. Zet de DNS/Cloudflare-route om naar de doelvariant.
4. Zet de vorige live-variant direct op `STANDBY` en update `STATUS.md` — er mag nooit meer dan één variant `LIVE` staan.
