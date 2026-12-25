# Getting Started

Fan-made donation tracker for CDawgVA Cyclethon, built with Next.js 15 and React 19.

---

## Prerequisites

- **Node.js** — version is pinned in `.tool-versions` at the project root. Install via [nodejs.org](https://nodejs.org) or a version manager like `nvm`.
- **npm** — bundled with Node.js.

Check your versions:

```bash
node --version
npm --version
```

---

## Running the project

```bash
# Install dependencies (only needed once, or after package.json changes)
npm install

# Start the local development server
npm run dev
```

Open `http://localhost:3000`. Next.js hot-reloads on file save.

### All commands

```bash
npm run dev             # local development server
npm run build           # production build
npm run start           # serve the production build locally
npm run test            # unit tests for the data audit layer (node:test, no extra dependency)
npm run typecheck       # check TypeScript types without building
npm run typecheck:cy    # check Cypress TypeScript types
npm run lint            # report ESLint issues
npm run lint:fix        # auto-fix ESLint issues
npm run format          # auto-format all files with Prettier
npm run format:check    # check formatting without writing
npm run check           # format + lint:fix + typecheck + typecheck:cy + test (run before committing)
npm run cy:open         # open Cypress Test Runner
npm run cy:run          # run Cypress tests
npm run cy:run:headless # run Cypress tests headless
npm run snapshot        # full-page screenshots of every route, archived to snapshots/<timestamp>/
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the required values before running locally.

---

## Tech stack

### Next.js 15 (App Router)

Next.js is the React framework. The App Router uses React Server Components by default — pages render on the server and ship zero JavaScript unless you opt in with `'use client'`.

### React 19

Standard hooks (`useState`, `useEffect`, `useRef`) plus the new concurrent features. Server-Sent Events are consumed via custom hooks in `src/hooks/`.

### TypeScript

Configured with `strict: true`, `noUnusedLocals`, and `noUnusedParameters` for maximum signal-to-noise.

### Chakra UI v3

Component and colour-mode system. Theme is defined in `src/lib/theme.ts`. Colour mode is powered by `next-themes` via the custom snippet in `src/components/ui/color-mode.tsx` (not imported from `@chakra-ui/react` directly).

### Recharts

Used for donation charts (`DailyDonationsChart`, `DonationActivityChart`, `DonationBarChart`, `EditionsByRaiseChart`).

### Vercel

Deployed to Vercel. Push to `main` triggers a production deploy automatically.

### Cypress

End-to-end tests live in `cypress/`. Visual regression uses `cypress-image-diff-js`.

### Playwright

Used only for `npm run snapshot`. Not wired into the test suite — just a Node script (`scripts/snapshot.js`) that launches Chromium, visits every route, and saves full-page PNGs to `snapshots/<timestamp>/`.

---

## Project structure

```
src/
  app/                          # Next.js App Router
    (site)/                     # Route group (adds nothing to the URL): the two about pages, which belong to no edition
      layout.tsx                # Header + Footer
      about-site/               # About this site
      about-cyclethon/          # About the Cyclethon series
    2022/                       # Cyclethon 1 legacy-stats 1-pager (shares LegacyEditionOverview)
      layout.tsx                # Header, ArchivedEditionBanner and Footer
      page.tsx
    2023/                       # Cyclethon 2 legacy-stats 1-pager, same shape as 2022/
    2024/                       # Cyclethon 3 legacy-stats 1-pager, same shape as 2022/
    2025/                       # Cyclethon 4 legacy-stats 1-pager, same shape as 2022/
    2026/                       # This edition's real implementation of every route
      layout.tsx                # Header, EditionSubNav (second-tier nav) and Footer for this year
      about/                    # Redirects to /about-site
      about-cyclethon/          # Redirects to /about-cyclethon
      donations/
        live/                   # Redirects to search (page removed)
        search/
        top/
      en/                       # Locale entry point
      ja/                       # Locale entry point
      finish-line/
      journey/
        [day]/
      page.tsx                  # Homepage
    about/                      # Redirects to /about-site
    page.tsx                    # Redirects to /${year}
    api/
      donations/stream/         # SSE route for live donations
      webhooks/tiltify/         # Tiltify webhook receiver
    donations/                  # Redirects to /${year}/donations/search
      live/                     # Redirects to /${year}/donations/search
      search/                   # Redirects to /${year}/donations/search
      top/                      # Redirects to /${year}/donations/top
    en/                         # Redirects to /${year}/en
    finish-line/                # Redirects to /${year}/finish-line
    ja/                         # Redirects to /${year}/ja
    journey/                    # Redirects to /${year}/journey
      [day]/                    # Redirects to /${year}/journey/[day]
    globals.css
    layout.tsx                  # Root layout: fonts, metadata, providers (no Header/Footer: each year's layout and the (site) layout supply those)
  components/
    journey/                    # Journey-specific components
    ui/
      color-mode.tsx            # Chakra colour-mode snippet (uses next-themes)
    ...                         # Shared UI components
  contexts/
    DonationsContext.tsx        # Donations state shared across the app
  hooks/                        # Custom React hooks
  lib/                          # Pure utilities, data, and type definitions
    types.ts
    constants.ts
    editions.ts                 # Registry of Cyclethon years, live flag, structure/theme axes
    editionContent.ts           # Optional dates, videos, route map, news, highlights and photos per legacy year
    editionDates.ts             # Formats an edition's event dates like the 2026 masthead (tested)
    urlHygiene.ts               # Rules for how URLs in the source must look (tested over all source)
    editionVods.ts              # Connor's full stream VODs per finished edition, a YouTube playlist snapshot (tested)
    dailyDonationsChartData.ts  # Builds the pre-event, per-day and post-event bars for the donations chart (tested)
    audit/                      # Pure data audit checks and coverage matrix, with node:test tests (ADR 0002)
    theme.ts                    # Colour tokens, fonts, named text styles, layer styles, radii and the button recipe
    chartColors.ts              # Chart colours as CSS variables of the theme tokens
    journey-data.ts             # Static per-day journey data
    donations-emitter.ts        # In-memory SSE event emitter
    ...
  messages/
    en.json                     # English UI strings
    ja.json                     # Japanese UI strings
  providers/
    AppearanceProvider.tsx
    ChakraProvider.tsx
    EditionProvider.tsx        # Which year a component renders under (scoped per year, not root)
    LocaleProvider.tsx
    TimezoneProvider.tsx
cypress/                        # E2E tests
docs/                           # Documentation
public/
  images/
    2026/                        # This edition's photos/avatars — future years get their own subfolder
scripts/
  snapshot.js                   # Playwright snapshot script (npm run snapshot)
```

---

## Code quality

Three tools enforce consistent code style:

- **Prettier** — formatting (indentation, quotes, line length). Config in `.prettierrc`.
- **ESLint** — bugs and style rules (import ordering, unused vars, type import style). Config in `eslint.config.mjs`.
- **TypeScript** — type checking. Config in `tsconfig.json`.

**Component names:** every file in `src/components` (except `ui/`) puts `data-testid="<FileName>"` on its outermost element, so a component can be pointed at by its file name in DevTools, a pasted snippet or a Cypress test (`[data-testid="VideoCard"]`). A component with no element of its own (a fragment, or a wrapper around another component) gets a `<Box display="contents">` that carries the name without changing the layout. `src/lib/componentTestIds.test.ts` fails if a component is missing its name, or names one that does not exist. Components that render nothing are listed in that test.

**External links** (anything that leaves the site) use the `ExternalLink` component (`src/components/ExternalLink.tsx`), never a hand-written `target="_blank"`. It opens a new tab with `rel="noopener noreferrer"` and adds a small external-site icon after the text; pass `showIcon={false}` for a link that is only a brand icon. ESLint rejects `target="_blank"` anywhere else.

**URL format** is checked by `src/lib/urlHygiene.test.ts`, which reads every URL written into the source: https only, no tracking parameters (`si`, `pp`, `utm_*`, `hl` and similar), YouTube as `https://www.youtube.com/watch?v=ID`, Twitch VODs as `https://www.twitch.tv/videos/ID`, Reddit on `old.reddit.com`, Instagram profiles as `https://www.instagram.com/name/`, and Google My Maps as `/maps/d/viewer` or `/embed` with `?mid=ID` (optionally `&ll=...&z=...`), never an edit link. A handful of sites that could not be confirmed to serve https are listed in `HTTP_ALLOWED_HOSTS` in `src/lib/urlHygiene.ts`.

`npm run check` runs all three (plus Cypress typecheck and the unit tests). A clean `check` is the bar to clear before committing.
