# Project Status — [Klantnaam]

- **Live domein:** `https://www.klantnaam.nl`
- **Actieve LIVE-variant:** `Variant B` (WordPress + CrocoBuilder)
- **Laatste sync met Basis 0:** 2026-11-28

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Astro / HTML5 | `STANDBY` | `https://a-klantnaam.pages.dev` |
| **Variant B** | WordPress + CrocoBuilder | `LIVE` | `https://www.klantnaam.nl` |
| **Variant C** | Next.js / Sanity | `STANDBY` | `https://app-klantnaam.vercel.app` |

## Kort wissel-overzicht (maximaal 1 variant LIVE)
1. Controleer of de doelvariant synchroon loopt met `basis-0/` en `CHANGELOG.md`.
2. Test op staging/preview en zet de DNS/Cloudflare-route om.
3. Zet de vorige live-variant direct op `STANDBY` en update `STATUS.md`.
