# Architecture Overview

## Purpose

Fan-made donation tracker for CDawgVA Cyclethon — a charity cycling event that raises money via Tiltify. The app shows live donation feeds, per-day journey logs, leaderboards, and campaign stats. It is bilingual (English and Japanese).

---

## Routes

Every route's real implementation lives under `/${year}/...`. The unprefixed paths below are thin redirects to whichever year `editions.ts` marks `isLive` — they exist so `/journey`, `/donations/live`, etc. keep working as stable, year-independent links, but they hold no content of their own.

| Route                    | Component                                 | Notes                                                                                                                                 |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                      | `src/app/page.tsx`                        | Redirects to `/${year}` (the current edition)                                                                                         |
| `/en`                    | `src/app/en/page.tsx`                     | Redirects to `/${year}/en`                                                                                                            |
| `/ja`                    | `src/app/ja/page.tsx`                     | Redirects to `/${year}/ja`                                                                                                            |
| `/about`                 | `src/app/about/page.tsx`                  | Redirects to `/about-site`                                                                                                            |
| `/about-site`            | `src/app/(site)/about-site/page.tsx`      | About this site (site-level, not part of any edition)                                                                                 |
| `/about-cyclethon`       | `src/app/(site)/about-cyclethon/page.tsx` | About the Cyclethon series (site-level)                                                                                               |
| `/donations`             | `src/app/donations/page.tsx`              | Redirects to `/${year}/donations/search`                                                                                              |
| `/donations/live`        | `src/app/donations/live/page.tsx`         | Redirects to `/${year}/donations/search` (the live page was removed)                                                                  |
| `/donations/search`      | `src/app/donations/search/page.tsx`       | Redirects to `/${year}/donations/search`                                                                                              |
| `/donations/top`         | `src/app/donations/top/page.tsx`          | Redirects to `/${year}/donations/top`                                                                                                 |
| `/journey`               | `src/app/journey/page.tsx`                | Redirects to `/${year}/journey`                                                                                                       |
| `/journey/[day]`         | `src/app/journey/[day]/page.tsx`          | Redirects to `/${year}/journey/[day]`                                                                                                 |
| `/finish-line`           | `src/app/finish-line/page.tsx`            | Redirects to `/${year}/finish-line`                                                                                                   |
| `/2022`                  | `src/app/2022/page.tsx`                   | Cyclethon 1 (2022) legacy-stats 1-pager                                                                                               |
| `/2023`                  | `src/app/2023/page.tsx`                   | Cyclethon 2 (2023) legacy-stats 1-pager                                                                                               |
| `/2024`                  | `src/app/2024/page.tsx`                   | Cyclethon 3 (2024) legacy-stats 1-pager                                                                                               |
| `/2025`                  | `src/app/2025/page.tsx`                   | Cyclethon 4 (2025) legacy-stats 1-pager                                                                                               |
| `/2026`                  | `src/app/2026/page.tsx`                   | Homepage — hero, cause, body sections                                                                                                 |
| `/2026/ja`, `/2026/en`   | `src/app/2026/{ja,en}/page.tsx`           | Locale entry points                                                                                                                   |
| `/2026/about`            | `src/app/2026/about/page.tsx`             | Redirects to `/about-site`                                                                                                            |
| `/2026/about-cyclethon`  | `src/app/2026/about-cyclethon/page.tsx`   | Redirects to `/about-cyclethon`                                                                                                       |
| `/2026/finish-line`      | `src/app/2026/finish-line/page.tsx`       | Post-event finish line page                                                                                                           |
| `/2026/donations`        | `src/app/2026/donations/page.tsx`         | Redirects to `/2026/donations/search`                                                                                                 |
| `/2026/donations/live`   | `src/app/2026/donations/live/page.tsx`    | Redirects to `/2026/donations/search`. The live feed page was removed after the event, its components are kept for a future live page |
| `/2026/donations/search` | `src/app/2026/donations/search/page.tsx`  | Donation search                                                                                                                       |
| `/2026/donations/top`    | `src/app/2026/donations/top/page.tsx`     | Top donors leaderboard                                                                                                                |
| `/2026/journey`          | `src/app/2026/journey/page.tsx`           | Journey overview with layout wrapper                                                                                                  |
| `/2026/journey/[day]`    | `src/app/2026/journey/[day]/page.tsx`     | Per-day log: map, stats, donations, guests                                                                                            |
| `/api/donations/stream`  | `src/app/api/donations/stream/route.ts`   | Server-Sent Events stream for live donations                                                                                          |
| `/api/webhooks/tiltify`  | `src/app/api/webhooks/tiltify/route.ts`   | Tiltify webhook receiver                                                                                                              |

Right now `/2026/...` fetches the same live R2/Tiltify data as any current year's pages would — nothing is frozen yet. When 2026's campaign ends (see `docs/adr/0001-year-scoped-editions.md`, Phase 3), its data-fetching switches to a frozen snapshot and `isLive` flips to `false`; only then does `/2026/...` become a true archive, and a future year (e.g. 2027) takes over the unprefixed redirects.

---

## Data flow

1. **Tiltify webhook** (`/api/webhooks/tiltify`) receives donation events and pushes them to an in-memory emitter (`src/lib/donations-emitter.ts`).
2. **SSE stream** (`/api/donations/stream`) fans out those events to connected clients.
3. **Client hooks** (`useDonationsPolling`, `useDailyTotals`, `useCampaignFactPoll`) subscribe to the stream or poll Cloudflare R2 for aggregated stats.
4. **R2 stats file** (`donations-stats.json`) is a pre-aggregated JSON blob; see `docs/donations-stats-schema.md` for its schema.

---

## Editions

`src/lib/editions.ts` is the registry of which Cyclethon years exist, which one is currently live, and each one's day count, `structure`, and `theme`. `structure` and `theme` are independent axes: `structure` is the page shape (`legacy-stats`'s 1-pager vs. `full-2026`'s live-interactive tree), `theme` is the visual skin, split out so a year can share one without being forced to share the other. Every route's real implementation lives at `/${year}/...` (see the Routes table above); the unprefixed paths are redirects to whichever year is live, read from this registry rather than hardcoded, so promoting a new year to live is a one-line change here. `DonationsProvider` (`src/contexts/DonationsContext.tsx`) takes an optional `sourceUrl` (default: the live R2 URL) so a year's layout can later be pointed at that year's frozen snapshot once it's archived, see `docs/adr/0001-year-scoped-editions.md`.

`/2022`-`/2025` are `legacy-stats` years and share one parameterized component, `LegacyEditionOverview` (`src/components/LegacyEditionOverview.tsx`), rather than each forking its own tree, per the ADR, that sharing is specific to these four years, not a default every year inherits. It renders real donation data (amount raised vs. goal, a cumulative daily chart) from each edition's own R2 stats, plus a set of optional narrative sections (recap video, route map, news, highlights, photos) sourced from `src/lib/editionContent.ts`, one entry per year, every field optional. Every legacy page is laid out like the 2026 home page and has the same parts in the same order: a masthead ("CDawgVA Cyclethon N", the event dates, and a region-level route where one is known), a stats row (days, distance when known, donations and money raised, from the edition's R2 stats), then a Videos section, a Journey section and a Donations section. Videos shows the recap videos (ConnorDawg's, and Abroad in Japan's where one exists) as large YouTube thumbnails, then Connor's full stream VODs as a grid of small thumbnails with their day, title and length (`EditionVideos`, `VideoCard`, `YouTubeThumbnail`; the VOD list is a snapshot in `src/lib/editionVods.ts`). The 2026 home page has a Videos section built from the same component, with its recap video. Thumbnails try the largest YouTube size and fall back to a smaller one when it does not exist. Journey shows the pre-event, per-day and post-event donations chart (`DonationsPerDayChart`, built from the edition's dates and day count), the route map when the edition has an embeddable Google My Map, and nothing where the map is missing (the route map, news, highlights and photos sections appear only when an edition has that content, with no placeholder). Donations shows the latest donations (`LatestDonations`, from `donations-latest-100.json`, with no link to a search page since these years have none). A part with no content is simply left out, so there are no placeholders on these pages. There is no hero image, no archived-edition banner, and no cause or cast section.

There is one `Header` on every page, with no knowledge of any year: Home, About Cyclethon, About Site and an Editions menu (a dropdown on desktop that opens on hover or click, a plain list in the mobile drawer). An edition with its own sections adds a second-tier nav below it, `EditionSubNav`, centred like the first tier, which today only `/2026` uses (Overview, Search donations, Top donors, Journey, Finish Line). `Footer` is the same on every page: the cause (the Immune Deficiency Foundation, Ironmouse's story, and a donate link while an edition is live) and the site links (the newest edition, About Cyclethon, About Site). Each year's `layout.tsx` still wraps its children in `<EditionProvider year={...}>` (`src/providers/EditionProvider.tsx`) so components such as `DayNav` can read the year. The donate button shows only while an edition is live. The root layout (`src/app/layout.tsx`) renders no chrome. See the addenda in `docs/adr/0001-year-scoped-editions.md`.

---

## Data audit

`src/lib/audit/` holds pure TypeScript checks over the app's data: EN/JA message parity (`translation.ts`), journey translation and structure plus three data-slip checks, an implausible wind speed (a km/h value stored in the m/s field), a day whose stats copy the previous day, and a link field that points at the wrong platform (`journey.ts`; `journeyData.test.ts` runs them over the real data with a short list of known open days), registry and R2 stats consistency (`registry.ts`), and the coverage matrix of editions by content slot (`coverage.ts`). Each returns findings (`{ area, severity, where, message }`) and takes plain data, with no React and no value imports from the rest of the app, so `npm run test` runs them under `node:test` without a bundler. Nothing renders them at the moment: the `/data` pages that did were removed on 2026-12-25 while the approach is rethought, see `docs/adr/0002-data-audit-and-data-pages.md`.

---

## Provider tree

The root layout wraps the app in four providers (innermost first):

- `TimezoneProvider` — selected timezone preference
- `LocaleProvider` — selected display language (en/ja)
- `AppearanceProvider` — colour mode and display settings
- `ChakraProvider` — Chakra UI theming (wraps everything)

`EditionProvider` is not one of these — it's scoped inside each year's own layout (`src/app/2026/layout.tsx`), not the root, since which year a component belongs to is a property of where it's rendered, not a global app setting. See Editions, above.

---

## Styling

Chakra UI v3 (with `next-themes`) provides the component and colour-mode system. Design tokens, named text styles (`textStyle="label"`, `"display"`, `"caption"`, ...), layer styles (`layerStyle="card"`, `"panel"`, `"chip"`) and radius tokens (`card`, `control`, `media`, `pill`, ...) are defined in `src/lib/theme.ts`. Components use the names rather than repeating font, size, tracking and radius props inline, see `docs/adr/0003-visual-direction.md`. Pages are stacks of full-width bands: `Section` (a plain or subtle band with a small label above its content) and `PageHeader` each bring their own `PageContainer` (1072px), so a page does not wrap them in one. Content that is neither (for example the journey pages, which still use `PageHeader bare`) wraps itself in `PageContainer`. Fonts (`Inter Tight` for headings, `Inter` for body and interface, `Noto Sans JP` for Japanese) are loaded via `next/font/google` in the root layout, which self-hosts them, so no request goes to Google at runtime. Chart colours are theme tokens read as CSS variables from `src/lib/chartColors.ts`.

---

## i18n

Two JSON message files live in `src/messages/` (`en.json`, `ja.json`). The `useTranslations` hook (`src/hooks/useTranslations.ts`) reads the active locale from `LocaleProvider` and returns the matching strings. No external i18n library is used.

---

## Deployment

Deployed to Vercel. `APP_VERSION` is injected at build time from `package.json` via `next.config.ts`. YouTube thumbnails are proxied through `img.youtube.com`.
