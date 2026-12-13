# Warframe Arsenal — Spy Speedrun & Verified Builds Hub

[![Bilingual IT / EN](https://img.shields.io/badge/Language-IT%20%2F%20EN-c5a059?style=flat-square)](#bilingual-support-it--en)
[![Vite + React 19](https://img.shields.io/badge/Stack-React%2019%20%2B%20Vite%208%20%2B%20Tailwind%20v4-00e5ff?style=flat-square)](#tech-stack)
[![GitHub Pages Ready](https://img.shields.io/badge/Deploy-GitHub%20Pages%20Static-00ff88?style=flat-square)](#deploying-to-github-pages)

**Warframe Arsenal** is a bilingual (Italian / English) technical showcase and speedrun build archive built with authentic in-game Warframe Arsenal UI fidelity — featuring chamfered 45° SVG Mod Cards, low-investment **1-Forma** builds against *Endgame Inflation*, interactive **Item Inspector** sheets (*What It Does & Where To Get It*), YouTube video guide references, drop-probability math, and compact **A4 Carousel PDF** exports in both **Void Dark** and **Orokin Light** themes.

---

## Key Features

- **Verified Builds Catalog (`#/home`)**: Filterable and searchable Warframe builds (Titania Prime Spy, Khora Prime Loot, Saryn Prime ESO, Wukong Prime Fissures, Volt Prime Eidolon, Mesa Prime Steel Path) indexed by Forma budget, Reactor capacity, and Helminth infusion.
- **Titania Spy Complete Speedrun Dossier (`#/build`)**: Frame-accurate showcase covering **Titania Prime (1 Forma)**, **Twin Basolk (Rift Strike + Amar Set 30m glass blink)**, **MOA Oloro (`Security Override` auto-hack via `Master's Summons`)**, **Parazon Config**, Gear Wheel failsafes, raycast glass-bypass diagrams, and **Spy Drop Rotation tables** (Pavlov Lua, Pago Kuva Fortress, Kelpie Sedna, Oceanum Pluto, Dione Saturn) with a statistical drop-confidence calculator.
- **Interactive Item Inspector**: Click any Mod Card, Arcane, Gear item, or Drop row to inspect its exact stats, build synergy, acquisition source, and 30-day rolling Platinum median.
- **Compact A4 Carousel PDF Export**:
  - **4-Page A4 Carousel** dedicated to the full Titania Spy guide (`TitaniaPrintCarousel.tsx`).
  - **2-Page A4 Carousel** auto-generated for any catalog or AI-imported build (`BuildPrintDossier.tsx`), preserving the user's active theme (Void Dark / Orokin Light) and selected language (`IT` / `EN`), plus clickable deep-links.
- **Dual Theme & Bilingual Support (`IT` / `EN`)**:
  - Instant header switch between **Void Dark** (`#080c12`) and high-contrast **Orokin Light** (`#f1f3f7`), persisted in `localStorage`.
  - Automatic browser language detection (`navigator.language`), instant IT/EN switcher, and shareable `?lang=en` / `?lang=it` hash deep-links.
- **AI Build Importer Prototype (`#/import-prototype`)**: Interactive UX prototype demonstrating structured parsing from YouTube/Overframe links or natural-language prompts into 1:1 Warframe Arsenal mod layouts.
- **Zero Tracking Privacy**: No cookies, no analytics, no profiling scripts. Only theme (`warframe_theme`) and language (`warframe_lang`) preferences are stored locally in your browser's `localStorage`.

---

## Tech Stack

- **UI Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 (`base: './'` for root or subpath static hosting)
- **Styling**: Tailwind CSS v4 + custom Warframe Arsenal design tokens (`src/styles/warframeDesignSystem.ts`)
- **Icons**: Lucide React + official WFCD Warframe Items CDN artwork (`raw.githubusercontent.com/wfcd/warframe-items`)
- **Unit Testing**: Native Node test runner (`node:test` + `tsx`)

---

## Local Development

### Prerequisites

- Node.js 20+ and npm (or Bun)

### Commands

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev

# Type-check without emitting files
npm run lint

# Build production static bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

### Running Unit Tests

All pure logic (build catalog filtering/routing, drop probability math, mod resolver, YouTube URL parser, IT/EN translation completeness, and item acquisition catalog) is covered by deterministic unit tests:

```bash
npx --yes tsx --test \
  src/utils/calculator.test.ts \
  src/utils/buildCatalog.test.ts \
  src/utils/modResolver.test.ts \
  src/utils/videoUtils.test.ts \
  src/i18n/i18n.test.ts \
  src/data/itemAcquisitionCatalog.test.ts
```

---

## Deploying to GitHub Pages

The app is 100% static-host ready:

- `vite.config.ts` sets `base: './'` so all assets resolve cleanly from either a user root (`username.github.io`) or a project subpath (`username.github.io/repo-name/`).
- Navigation uses **Hash Routing** (`#/home`, `#/build`, `#/import-prototype`, `#/progetto`, `#/privacy`), avoiding 404 errors on browser refresh without server rewrites.
- Relative icon paths (`./favicon.ico`) ensure icons resolve on nested Pages paths.

To build and publish `dist/` via GitHub Pages (e.g., GitHub Actions or `gh-pages`):

```bash
npm run lint
npm run build
# Deploy the generated dist/ folder to GitHub Pages
```

> **Note on Internal Documentation**: Any internal planning/governance folder (`private-docs/`) sits outside `src/` and `public/` and is excluded from the `dist/` production bundle. If you mirror from a private repository to a public GitHub repository, remove `private-docs/` before pushing publicly.

---

## Author & Privacy Contact

- **Author Portfolio**: [cd95-folio.github.io](https://cd95-folio.github.io/)
- **Privacy / GDPR Contact**: `daniele.celestino.1995@gmail.com`

---

## Disclaimer & Attribution

*Warframe*, related trademarks, mod cards, polarity icons, and in-game item names are the property of **Digital Extremes Ltd.** Artwork assets are referenced from the community **WFCD (`warframe-items`)** repository and 30-day market medians from **Warframe.market**. This is an independent, non-commercial educational & theorycrafting project released under Fair Use.
