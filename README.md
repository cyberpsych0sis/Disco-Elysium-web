# Revachol Public Archive

An interactive, in-universe archive for **Disco Elysium** (ZA/UM), built with **Astro 5** and **Tailwind CSS v4**. It presents the game's characters, 24 psychological skills, and Thought Cabinet entries as a browsable RCM case ledger, complete with search, category filters, portraits, and cross-referenced detail views.

This is a non-commercial fan project created for educational purposes.

## Features

- **Citizens dossier** — 80 characters with portraits, factions, locations, aliases, and iconic quotes. Live text search plus filtering by 17 narrative categories.
- **Neural skills registry** — all 24 skills grouped by their four governing attributes (Intellect, Psyche, Physique, Motorics), with a case-file dialog for each skill's elevated and depleted effects.
- **Thought Cabinet** — every thought with its problem, resolution, incubation bonus, and permanent effect. Searchable and filterable by category.
- **Case ledger** — Markdown-driven Content Collection rendered as a case list and dynamic detail pages (`/cases/[slug]`), with each file cross-referencing its citizens, skills, and thoughts.
- **Disco Elysium design system** — a dark, weathered Martinaise palette, Space Grotesk / Libre Baskerville typography, and per-attribute accent colors defined as Tailwind v4 `@theme` tokens.
- **Responsive** — mobile-first layouts that adapt from 360px phones to wide desktop screens.

## Pages

| Route | Description |
| --- | --- |
| `/` | Archive overview and case docket |
| `/cases` | Case ledger listing every investigation |
| `/cases/[slug]` | Dynamic case file with linked citizens, skills, and thoughts |
| `/characters` | Searchable citizens dossier with category filters |
| `/characters/[id]` | Dynamic citizen dossier with linked skills, thoughts, and cases |
| `/skills` | Skills grouped by attribute, with detail dialogs |
| `/thoughts` | Searchable Thought Cabinet |

## JSON API

The archive is also exposed as static JSON endpoints, generated at build time:

| Endpoint | Contents |
| --- | --- |
| `/api/characters.json` | All 80 character records |
| `/api/skills.json` | All 24 skills |
| `/api/thoughts.json` | All Thought Cabinet entries |
| `/api/cases.json` | Case frontmatter plus a link to each case page |

## Tech Stack

- [Astro](https://astro.build) 5 — static site generation, layouts, and content collections
- [Tailwind CSS](https://tailwindcss.com) v4 via `@tailwindcss/vite`
- TypeScript
- Plain CSS with `color-mix()` and custom properties for the in-universe effects

## Getting Started

Requirements: **Node.js 18.17+** (20+ recommended) and npm.

```sh
# install dependencies
npm install

# start the development server at http://localhost:4321
npm run dev

# production build into ./dist
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```text
/
├── public/
│   ├── characters/          # character portraits (.webp)
│   └── skills/              # skill portraits (.webp)
├── src/
│   ├── components/          # Header, Footer, cards
│   ├── content/
│   │   └── cases/           # Markdown case records
│   ├── data/                # characters.json, skills.json, thoughts.json
│   ├── layouts/             # Layout.astro (shared shell + <head>)
│   ├── lib/                 # archive.ts — lookups and cross-references
│   ├── pages/               # file-based routes
│   ├── styles/              # global.css (@theme design tokens)
│   ├── types/               # disco.ts data interfaces
│   └── content.config.ts    # Content Collection schema
└── astro.config.mjs
```

## Data Model

The archive is driven by three typed JSON datasets:

- `characters.json` — id, name, category, role, faction, location, description, iconic quote
- `skills.json` — id, name, attribute, color, tagline, description, raised/low effects
- `thoughts.json` — id, name, category, internalization time, problem, temporary and permanent bonuses

`src/lib/archive.ts` exposes typed helpers and lookup maps, and derives relationships between characters, skills, and thoughts so the sections can cross-reference each other.

## Credits

Disco Elysium and all related characters, dialogue, skills, and lore are the intellectual property of **ZA/UM**. The hero artwork in `public/images/revachol-hero.webp` is ZA/UM concept art, used here under the same non-commercial, educational fan-project terms. This site is not affiliated with or endorsed by ZA/UM.
