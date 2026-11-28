# Migration recipe: existing site to Basis 0

This file is the English translation of `MIGRATIE.md`. The Dutch version (`MIGRATIE.md`) is canonical; in case of conflict, the Dutch version prevails.

## 1. Core rule
Every migration runs through **Basis 0**. Never convert directly from one variant to another, and never modify the live source site during the migration. The existing site is read-only input (work on a copy/staging); all output lands in `basis-0/` first with a `CHANGELOG.md` entry, and only then are variants generated or updated.

## 2. Difficulty per source type
| Source | Difficulty | Notes |
| :--- | :--- | :--- |
| Static HTML/CSS (or code variant A/C) | low | Structure and styles live in the code; extracting them into `pages.json` and `tokens.json` is reading work. |
| Headless (e.g. Sanity) | medium | Content is already structured; export as JSON and map it field by field onto `pages.json`. The work is in section-type mapping. |
| WordPress (CrocoBuilder/Elementor) | high | Content lives in the database plus builder widget trees; styles and sections must be remodelled page by page. |

## 3. Fixed step plan
### Step 0 — Audit first (report only)
The audit round inventories the source site and only reports: page overview, sections per page, texts, media, links, forms, styles used (colours, fonts, spacing) and dependencies (plugins, embeds, external scripts). A migration/fix round only starts after explicit approval by the project owner.

### Step 1 — Determine section types
Compare the inventoried sections against the allowed `sections[].type` values in `pages.schema.json`. If a type is missing, extend the schema first: new type in `pages.schema.json` + the table in `basis-0/content/README.md` + a `CHANGELOG.md` entry, before any renderer uses it.

### Step 2 — Reverse the design into tokens
Normalise colours, fonts, spacing and breakpoints into `basis-0/tokens/tokens.json` (the only source) and regenerate `tokens.css` with `node scripts/generate-tokens-css.mjs`. Never carry over hardcoded values where a token exists.

### Step 3 — Normalise content
Convert texts and structure into `basis-0/content/pages.json`: only the whitelist `navigation`, `cta` and `pages`; every other top-level key gets `"visibility": "internal"`. Every `navigation` slug points to an existing page in `pages[]`. Validate against `pages.schema.json` and run the validators locally (`validate-content.mjs`, `validate-governance.mjs`).

### Step 4 — Source first, then fan out
Record everything in `basis-0/` with a `CHANGELOG.md` entry (date, author, reason; sync checkboxes). Only then fan out to the requested variant(s): A and C via tokens/content sync, B via the CrocoBuilder/Novamira workflow on staging. Direct source-variant to target-variant conversion without Basis 0 is forbidden.

### Step 5 — Test and wrap up
Test on staging (desktop/mobile, links, forms, console errors; `noindex`). Report per change which layer and files were changed and whether the LIVE variant is still in sync with Basis 0. If the migration results in a live switch, the canonical switch overview in `STATUS.md` applies (status commit before DNS).

## 4. Agreements
- One migration phase or finding per issue/prompt; one GitHub issue with acceptance criteria and a definition of done per phase.
- One AI tool at a time on the same repo (`AGENTS.md`, section 5); the builder delivers branch + PR.
- Client copy: placeholders and DNS-neutral domains (`.example`/`.invalid`) until client provisioning; the migration runs on a copy/staging, never on the live source site.
