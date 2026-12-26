# Changelog

All notable changes to Godform are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] — 2026-12-26

The flagship release: shareable, fast, accessible and packaged as a proper open-source project. The catalogue is unchanged — still 50 directions, 12 live archetypes and 10 categories.

### Added

- **Deep links for every style** — `#/style/<id>` and `?style=<id>` open the sheet directly. Links stay clean when stepping Prev/Next with the arrow keys or buttons, and closing returns to the gallery. Unknown IDs fail quietly.
- **Copy link and native Share** — a direct link button in every style sheet, plus a native Share button when `navigator.share` is available.
- **Shortlist** — save styles from a card or from the sheet; the Shortlist chip filters the collection, counts update live, and the list survives reloads in `localStorage`.
- **Markdown export** — download the shortlist as `godform-shortlist.md`, with names, categories, deep links, palettes, fonts and full prompts.
- **Keyboard shortcuts panel** — press `?` (or use the footer's Shortcuts button) for a focus-trapped cheat sheet.
- **New shortcuts** — `R` opens a random style, `S` toggles the shortlist filter, and inside a sheet `C` copies the prompt, `L` copies the link and `S` toggles the shortlist. Shortcuts are ignored while typing.
- **Improved Surprise me** — a random pick never repeats the style that is already open.
- **Empty states** — distinct copy for "nothing matches your search/filters" and "your shortlist is empty", each with a one-click reset.
- **Flagship repository packaging** — MIT license, contributing guide, code of conduct, security policy, changelog, roadmap, issue forms, pull-request template, CI workflow, `robots.txt`, `sitemap.xml`, social preview image and launch kit.
- **Zero-dependency validator** (`scripts/validate-styles.mjs`) — validates all 50 records, templates, palettes, prompts, inline-script syntax, runtime wiring, single-file rules, meta tags and packaging on every pull request.
- **Docs media** — desktop, sheet and mobile screenshots plus a 1200×630 social preview image in `docs/`.

### Changed

- **Card DOM is built once** and reused. Search, category chips and the shortlist now only toggle visibility and counts instead of rebuilding 50 previews.
- **Off-screen previews render lazily** with `IntersectionObserver`, and cards use `content-visibility: auto` with an intrinsic block size. The initial page renders only the previews near the viewport (6 instead of 50 at 1440×900) and fills the rest as you scroll.
- **The favourite control moved into each card's meta row** as a 30 px round star button so it never covers preview content.
- **Sheet footer and header** were reorganised: copy link, shortlist and share actions sit beside Prev/Next, and the palette is laid out as a tidy 3×2 grid.
- **"The 50", category links and "Browse the 50"** now land with the search and chips visible beneath the sticky nav at every width.
- **Hero stack previews** are only initialised on wide screens where the stack is actually shown, and the back-to-top visibility check is throttled with `requestAnimationFrame`.
- **Styling and meta** — footer call-to-action with Star on GitHub, shortcuts button, SVG icon sprite additions, canonical link, `og:site_name`, `og:image` / Twitter large-image meta pointing at `docs/og.png`, and `WebSite` JSON-LD.
- **README** rewritten with badges, screenshots, contribute-in-5-minutes guide, shortcuts table and project structure.
- **Repository metadata** — description, homepage and topics refreshed.

### Fixed

- **Tablet and mobile navigation** — jumping to the library from the hero or nav no longer hides the search field and category chips behind the sticky navigation.
- **Horizontal overflow on small phones** — `contain-intrinsic-size` interacted badly with single-column grids and produced a 500 px track at ≤640 px; replaced with `contain-intrinsic-block-size` and a `minmax(0, 1fr)` grid track.
- **Shortlist + filter edge case** — removing the last visible item while the shortlist filter is active now shows the shortlist-specific empty state immediately.
- **Deep-link history** — landing directly on a deep link no longer traps Back or adds phantom history entries; query-string deep links keep unrelated parameters such as `utm_source`.
- **Copy state** — the sheet's Copy prompt button resets correctly when navigating between styles.
- **Reduced motion** — the ticker, skeleton shimmer, card entrance, smooth scrolling, chip transitions and modal motion are all disabled under `prefers-reduced-motion: reduce`.

### Accessibility

- Focus is trapped in both dialogs, sent to the close button on open, and restored to the opener on close.
- Background regions are made `inert` while any dialog is open.
- `aria-pressed` reflects chip, shortlist and filter state; `#libCount` and the toast are live regions.
- The shortcuts panel behaves as a labelled modal dialog and closes on `Esc`, backdrop click or its close button.

### Performance

- Preview DOM created at load at 1440×900: **50 → 6** (plus three hero stack previews).
- Card DOM rebuilt on every filter/search query: **eliminated**.
- Scroll listener work: **rAF-throttled**.
- Zero external requests, zero dependencies; the whole product remains one self-contained `index.html`.

## [1.0.0] — first public release

### Added

- 50 web design directions across 10 categories (Editorial, Minimal, Maximal, Brutalist, Luxury, Retro, Organic, Tech, Playful, Cinematic).
- 12 layout archetypes rendered live as real HTML/CSS: editorial, Swiss, pop, zine, brutal, luxe, poster, terminal, glass, organic, bento and cinematic.
- Style sheets with full-size preview, *Why it works*, copyable 6-colour palette, type pairing, tags and a self-contained prompt.
- Instant search, category chips, Surprise me, Prev/Next navigation and Back to top.
- Single self-contained `index.html` with zero images, fonts, libraries, trackers or runtime requests.
