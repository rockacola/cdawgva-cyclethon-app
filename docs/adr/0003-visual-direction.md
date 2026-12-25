# 0003: Visual direction

## Status

Proposed. To be accepted once the first visual change (new tokens and fonts) is reviewed.

## Context

The app's look is the "Ledger" style: cream paper, a serif display font, monospace uppercase labels, 1px rules and 2px corners, with a heavy inverted footer. It is distinctive but dense and formal for a fan-made charity tracker, and much of it is written as inline props repeated across files (monospace uppercase labels in 33 component files, serif headings in 21, small radii and rules in 18 places) rather than in the theme.

The wish is a friendlier, lighter, more modern look, using a public marketing site (family.co, listed in the designtaste.wtf gallery) as a reference for proportions, shapes and type behaviour. That site's font and illustrations are proprietary, so nothing can be copied from it beyond general principles.

## Decision

A hybrid: adopt the reference's shapes, type behaviour and spacing, keep a warm accent and this app's data-first layouts.

- **Colour:** warm neutrals (white page, `#fbfaf8` cards, `#f4f2ee` pills, near-black text) and a warm dark mode. Orange stays the accent, with a darker variant for text because the current orange fails the 4.5:1 text contrast rule on white (4.24:1). Semantic token names (`bg`, `fg`, `border`, `accent`) stay.
- **Type:** open fonts via `next/font/google`: Inter Tight for headings, Inter for body and interface, Noto Sans JP for Japanese. Sentence-case labels replace uppercase monospace; figures use tabular numbers.
- **Shape and space:** pill buttons and chips, borderless soft cards (20px radius), a 1072px container, generous vertical rhythm, floating shadows only on menus and tooltips, 0.2s ease-out transitions that respect reduced motion.
- **Structure:** the repeated inline styles move into named theme text styles, layer styles and a button recipe first, with no visible change, so the later look change is a token change.
- **Not changed:** copy, content, images, routes, data, and the EN and JA language handling. No assets are copied from the reference.

## Consequences

- Most of the site changes by replacing theme tokens, because the code already uses semantic tokens almost everywhere (269 uses against 2 raw palette colours). Only 9 files hard-code hex colours, and they are mostly charts.
- Removing the serif and monospace fonts and adding Inter Tight and Noto Sans JP changes the page weight and the Japanese rendering, which need checking.
- The section component loses its side label column for a label above the content, and sections become full-width bands, so page files stop wrapping everything in one container.
- The work is split into phases that can each be shipped or stopped: named styles, tokens, primitives, pages, motion, QA.
