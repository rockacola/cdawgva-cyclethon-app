# 0002: Data audit layer and `/data` pages

## Status

Accepted, then partly superseded on 2026-12-25: the `/data` pages were removed while the approach is rethought. The audit layer and its tests remain. See the last addendum.

## Context

Content for the app is spread across several places: `src/lib/journey-data.ts` (bilingual fields inline), `src/messages/en.json` and `ja.json`, `src/lib/editionContent.ts` (per-year optional narrative content, currently empty for 2022-2025), `src/lib/cyclethonHistory.ts`, `src/lib/editions.ts`, and the R2 JSON files (`donations-full.json`, `donations-stats.json`, per-day snapshots).

There is no single place to see what data exists, what is missing, or whether it is correct. Gaps are tracked as prose in planning notes, and UI design decisions get made before it is clear what content will exist to fill them. That mixes UI and data concerns and makes the project hard to finish.

Needs:

- See the data without any UI design attached: a sitemap and a coverage view of what each edition has and lacks.
- Find weaknesses: untranslated or empty Japanese strings, mismatched keys, broken URLs, inconsistent day counts, stale or missing live data.
- Let other people (reviewers, translators) inspect the content, and let the operator check live data health during an event.

Constraints:

- The repository is public and donation data carries real donor names and comments.
- Translation quality and "reads like generated text" cannot be judged reliably by code.

## Decision

**Two layers, kept apart.**

- **Audit layer:** pure TypeScript under `src/lib/audit/`. Functions take data and return findings of the shape `{ severity, area, where, message }`. No React, no Chakra, no browser APIs, unit-tested. The same functions can later run in CI or a CLI as well as feeding the pages.
- **Render layer:** `/data/*` pages in the app that display audit output and raw content as plain tables. Plain and readable: a system font, tables, tinted flagged rows, light and dark by `prefers-color-scheme`, no app theme, no edition chrome. Styling is one CSS module scoped to `/data` (`src/app/data/data.module.css`). These pages are not a design surface and must not use Chakra or the app theme.

**Routing.** `/data` lives at the app root, outside `/${year}/...`, so it carries no edition chrome and no `EditionProvider`. This is an exception to ADR 0001's rule that routes live under a year, because the pages describe all editions at once.

**Why in the app rather than a generated static file.** The audit imports the same modules the UI uses, so there is no second copy of the data to drift. Live health needs the R2 and stream access the app already has, and a hosted page can be used by others. A locally generated report remains possible later since the audit layer has no UI dependency.

**Views.**

1. Coverage matrix: editions (2022 to 2026) by content slot (stats, full ledger, daily snapshots, recap video, route map, news, highlights, photos, per-day journey), each cell present, partial or missing with a count. Derived from data, not hand-maintained.
2. Content browser: journey days as a table; message strings as key with EN and JA side by side.
3. Automated checks, objective only: EN/JA key parity and empty values; JA identical to EN; missing `*Ja` fields in `journey-data`; JA text with no Japanese characters; placeholder mismatches; length-ratio outliers; URL reachability for `mapEmbedUrl` and `websiteUrl`; registry consistency (`dayCount` vs journey entries vs `daily_totals` rows).
4. Review aids, subjective: surface candidates (repeated phrases, stock openers, sentence-length uniformity) and track a persistent per-string reviewed or needs-work flag, so a review pass has an end point. The tool does not claim to detect low-quality or generated text.
5. Live health: age of `generated_at` per R2 file, donation count, time since last donation, gaps in `daily_totals`, currency mix, stats total vs ledger sum, stream up or down.

**Privacy rules.**

- `/data` shows aggregates only: counts, totals, timestamps, key names. It never renders ledger rows, donor names or donor comments.
- Pages send `noindex`.
- The live-health view may sit behind a light gate, to be decided when it is built.
- Audit findings quote content strings (translations, journey text) but never donation data.

**Data origin is shown.** Journey data and messages are compiled in, so their checks reflect the deployed build. R2 data is fetched at request time. Each view states which kind it is.

## Consequences

- UI work can start from a visible inventory of what content exists.
- The audit layer is testable and reusable outside the pages.
- The `/data` pages become a small public surface, so finding messages must stay factual and the privacy rules above are a hard constraint, not a preference.
- URL reachability checks make outbound requests, so they run on demand or cached, not on every page load.
- The review-flag store adds persisted state. Starting point is a JSON file in the repo, which means reviewers need repo access until a better store is chosen.

## Alternatives considered

- **Locally generated static HTML report.** Simpler and no hosting risk, but no live health, not usable by others, and risks a second copy of the data logic. Not rejected for later, enabled by the audit layer split.
- **Fold the checks into the UI pages** (banners, dev overlays). Rejected: it keeps UI and data concerns mixed, which is the problem being solved.
- **Automated "AI slop" detection.** Rejected as a feature. Only cheap surface heuristics are offered, as review aids.

## Addendum: what the first build taught

- **Content comes first.** The first `/data` page showed audit results only, and was not what was needed: the aim is to read the content and judge it. `/data` is now the content view with each item's gaps flagged inline, and the health summary (coverage matrix, R2 freshness, findings by area, sitemap) moved to `/data/health`.
- **`daily_totals` is not one row per event day.** It has one row per day that had donations, and donations continue for months after an event (2022 has 23 rows spanning 2022-08-28 to 2022-11-05 for an 8-day event). The stats audit therefore does not compare the row count with `dayCount` or flag date gaps. It reports structural problems (empty, duplicate, out of order) and an info line with the span. Per-day snapshot files are expected for each row, not for each event day.
- **`cyclethonHistory` series are padded with null** to a shared length, so the registry check compares the last day with a value, not the array length.
- **Readable styling, still plain.** The first build was unstyled HTML and too hard to read. `/data` now has a scoped CSS module (width limit, zebra rows, sticky nav, flag badges, tinted rows for errors and warnings, dark mode). It is deliberately separate from Chakra and the app theme.
- **`/data` pages removed (2026-12-25).** `src/app/data/`, the server-side collector `collect.ts` and the CSS module were deleted. `src/lib/audit/` and its tests stay, with no renderer for now. How content and data health get verified (pages, a command-line check, or a check in CI) is to be decided, possibly together with the 2027 `/live` and `/mission-control` pages. The decisions above about privacy (aggregates only, no donor rows) still apply to whatever replaces them.
