<div align="center">

# ✦ Godform

**50 god-tier web design directions — live in your browser, explained like a recipe, and packed into copy-paste prompts for any AI builder.**

[![Live site](https://img.shields.io/badge/live-madara896.github.io%2Fgodform-f7471a?style=flat-square&labelColor=11100e)](https://madara896.github.io/godform/)
[![License: MIT](https://img.shields.io/badge/license-MIT-d8f651?style=flat-square&labelColor=11100e)](LICENSE)
[![Dependencies: 0](https://img.shields.io/badge/dependencies-0-d8f651?style=flat-square&labelColor=11100e)](package.json)
[![One HTML file](https://img.shields.io/badge/size-~162%20KB%20%C2%B7%20one%20file-11100e?style=flat-square)](index.html)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-d8f651?style=flat-square&labelColor=11100e)](CONTRIBUTING.md)

[**Open the live gallery**](https://madara896.github.io/godform/) · [Add a style](#add-a-style-in-5-minutes) · [Keyboard shortcuts](#keyboard-shortcuts) · [Contributing](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

</div>

![Godform landing page — 50 ways to make the web feel alive](docs/screenshot-desktop.png)

---

## What is Godform?

Most AI site builders give you the same tidy landing page. **Godform gives you taste first.**

Browse **50 distinct web design directions** as real, living previews. Open any direction to see it at full size, read *why it works*, grab its palette, and copy a self-contained prompt that describes the layout, colours, typography, signature details, motion and pitfalls. Paste that prompt into your favourite AI builder, swap in your brand, and ship something that looks art-directed instead of auto-generated.

And because the whole product is **one self-contained `index.html`** — no build step, no dependencies, no images, no web fonts, no analytics, no network requests at runtime — it opens offline, hosts anywhere and loads fast on a phone.

> **Live:** [madara896.github.io/godform](https://madara896.github.io/godform/) · **License:** MIT · **Runtime dependencies:** zero

---

## Highlights

- **50 directions across 10 categories** — Editorial, Minimal, Maximal, Brutalist, Luxury, Retro, Organic, Tech, Playful and Cinematic (five each).
- **12 live layout archetypes** rendered from real HTML and CSS — editorial, Swiss, pop, zine, brutal, luxe, poster, terminal, glass, organic, bento and cinematic. No screenshots, no image files, no libraries.
- **Prompts that actually specify things** — each 600–750 character prompt covers layout, a named 6-colour palette with hex codes, type pairing, signature details, motion and an explicit *Avoid …* list.
- **Style sheets** — full-size live preview, *Why it works*, click-to-copy palette chips, type pairing, category, tags, and the prompt with one-click copy.
- **Browsing that feels instant** — search across names, moods, colours, fonts and tags; category chips with live counts; *Surprise me*; Prev/Next wrap-around; Back to top.
- **Deep links for every style** — share `#/style/vogue-noir` (or `?style=vogue-noir` to keep campaign parameters); Copy link and native Share buttons included.
- **Shortlist + Markdown export** — star the directions you like, filter to them, and download them as `godform-shortlist.md` with links, palettes and full prompts. Stored locally; no account needed.
- **Keyboard-first** — `/` to search, `R` for random, `S` for shortlist, arrows to step through styles, `C` to copy the prompt, `?` for the shortcut panel.
- **Engineered to stay smooth** — card DOM is built once, previews render lazily as you scroll, scroll work is `requestAnimationFrame`-throttled, and `prefers-reduced-motion` is fully respected.
- **Accessible by default** — AA-checked palette pairs, visible focus rings, focus-trapped dialogs, background `inert`, live regions and pressed-state semantics.

---

## Screenshots

| Style sheet | Shortlist in action |
| --- | --- |
| ![Vogue Noir style sheet with live preview, palette, prompt and Copy link / Shortlist / Share actions](docs/screenshot-modal.png) | ![Shortlist filter showing four saved directions with an Export shortlist button](docs/screenshot-shortlist.png) |

<img src="docs/screenshot-mobile.png" width="300" align="right" alt="Godform on a phone: hero headline, stats, search and category chips" />

**On a phone** (right): the hero collapses to a single column, the stats become a 2×2 grid, the hero stack is skipped entirely, category chips become a swipeable strip, and the search field plus chips stay reachable right under the sticky nav. Cards run one per row and previews render only as they approach the viewport.

On tablets the grid is two columns; on desktop it is three, with a sticky search-and-filter bar above the collection. The page is tested from **320 px to 1920 px** with no horizontal overflow.

<br clear="right" />

---

## Try it

**Online:** open [madara896.github.io/godform](https://madara896.github.io/godform/) — nothing to install.

**Offline, in one file:**

```bash
curl -O https://madara896.github.io/godform/index.html
# double-click index.html — that's the entire product
```

**From source:**

```bash
git clone https://github.com/madara896/godform.git
cd godform
# open index.html directly, or serve the folder:
python3 -m http.server 8080      # http://localhost:8080
```

There is no install step. Node.js 18+ is only needed if you want to run the validator (`node scripts/validate-styles.mjs`), and even that has zero dependencies.

---

## Use a prompt in 4 steps

1. Open any style card (or hit **Surprise me** until something clicks).
2. Hit **Copy prompt** — or press `C` while the sheet is open.
3. Paste it into your favourite AI builder: Claude, ChatGPT, Gemini, Cursor, v0, Lovable, Bolt, or anything else that writes HTML/CSS.
4. Replace `[Brand]` and the sample copy with your own, then ship it.

Every prompt is self-contained, so the result should feel like the preview without needing the preview's code. Prompts are yours to use, remix and ship freely — no attribution required.

---

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus the search box |
| `R` | Open a random style (never repeats the one already open) |
| `S` | Toggle the shortlist filter |
| `?` | Open the keyboard shortcuts panel |
| `←` / `→` | Previous / next style while a style sheet is open |
| `C` | Copy the prompt while a style sheet is open |
| `L` | Copy a direct link to the open style |
| `S` | Toggle the open style in your shortlist |
| `Tab` | Cycle the controls inside the open dialog |
| `Esc` | Close the sheet or panel; clear search when the search box is focused |

Shortcuts are ignored while you are typing in the search box, and when a modifier key (`Ctrl`, `Alt`, `Cmd`) is held.

---

## Add a style in 5 minutes

The catalogue is data, not markup. Add one object to `STYLES.push(...)` in `index.html` and the card, search, chips, counter, sheet, deep link, Markdown export and validator all pick it up automatically.

1. **Fork and clone** the repo, then search `index.html` for `STYLES.push`.
2. **Copy a nearby record** and make it yours:

   ```js
   {
     id: 'paper-and-ink',                       // unique, kebab-case, 3–40 chars
     name: 'Paper & Ink',                       // unique, 3–40 chars
     cat: 'Editorial',                          // existing or new category
     tag: 'One sentence on the mood — 20–120 chars.',
     pal: ['#f4efe4', '#fffdf8', '#16130f', '#6f685d', '#1f4bd8', '#f2c94c'],
     //     bg         panel      ink        soft       accent 1   accent 2
     fd: 'serif', fb: 'sans',                   // keys of the FONTS map
     fonts: 'Iowan Old Style + Segoe UI',
     tpl: 'editorial',                          // one of the T.* archetypes
     tags: ['paper', 'ink', 'classic'],         // exactly 3 short keywords
     why: 'Why this direction works — 60–400 chars, ends with a full stop.',
     prompt: 'Design and build a single-page ... Palette: ... Type: ... Signature details: ... Motion: ... Avoid ... .'
   },
   ```

   The prompt is the product: 450–1200 characters on one line, starting with `Design and build`, naming all six palette hex values after `Palette:`, and closing with an `Avoid ...` sentence. No lorem ipsum, no real brands, no scripts.
3. **Validate:**

   ```bash
   node scripts/validate-styles.mjs
   ```

   It checks every record, template, prompt, palette, icon and wiring rule, parses the inline script for syntax errors, and enforces the single-file/zero-external-asset contract. The same command runs in CI on every pull request.
4. **Open `index.html`**, find your card, open its sheet, try its deep link (`#/style/paper-and-ink`), and check it on mobile and desktop. Then open a pull request with a screenshot.

**Want a brand-new layout?** Add a `T.yourTemplate = s => { ... }` function next to the other twelve. Full rules, prompt anatomy and the review checklist are in [CONTRIBUTING.md](CONTRIBUTING.md).

> Adding a 51st direction? Update the copy that says "50" in `index.html` and this README too — the validator prints a reminder when the catalogue grows. Bug fixes, accessibility work, docs improvements and new style ideas are all equally welcome.

---

## How it works

```
index.html               ← the whole product: markup + CSS + inline JS (single file)
├─ <style>               hand-written CSS; container query units scale every preview
├─ SVG sprite            7 inline icons; nothing is fetched
├─ <script> (inline)
│  ├─ FONTS              8 system font stacks, no downloads
│  ├─ T.*                12 pure functions: style record → live HTML/CSS preview
│  ├─ STYLES             50 data records (palette, type, template, why, prompt)
│  └─ app                search, filters, lazy render, modal, deep links, shortlist, keys
├─ JSON-LD               WebSite schema, canonical, Open Graph + Twitter cards
└─ favicon               data-URI inline SVG

scripts/validate-styles.mjs   zero-dependency Node validator (also parses the inline script)
.github/                      CI workflow, issue forms, PR template
docs/                         screenshots, social preview (og.png) and launch kit (LAUNCH.md)
```

A few details that make it feel faster than a 162 KB file has any right to:

- **Lazy preview fill.** Only cards within ~600 px of the viewport get their preview DOM built, via `IntersectionObserver`. At 1440×900 that is **6 previews at load instead of 50**; the rest fill in as you scroll.
- **Build once, toggle forever.** Cards are created once and cached by style id. Searching, filtering by category or toggling the shortlist only flips `hidden` and updates counts.
- **`content-visibility: auto`** with an intrinsic block size lets the browser skip layout and paint for off-screen cards without collapsing the scrollbar.
- **Deep-link history that behaves.** Opening a sheet pushes one history entry; Prev/Next *replaces* it; closing goes back. Landing directly on a deep link uses `replaceState`, so Back still leaves the site and closing cleans the URL in place.
- **No external anything.** No `fetch`, no XHR, no fonts, no trackers, no third-party code. The only stored data is your shortlist, in `localStorage` under `godform:shortlist:v1`; invalid IDs are filtered on load.
- **Motion is optional.** Under `prefers-reduced-motion: reduce`, the ticker, shimmer, entrance animations, smooth scrolling and transitions are switched off.

### Project structure

```
godform/
├── index.html                      # the entire site (single file, zero runtime assets)
├── README.md
├── LICENSE                         # MIT
├── CONTRIBUTING.md                 # setup, add-a-style guide, template rules, PR checklist
├── CODE_OF_CONDUCT.md              # Contributor Covenant 2.1
├── SECURITY.md                     # private vulnerability reporting
├── CHANGELOG.md
├── ROADMAP.md
├── package.json                    # no dependencies; `npm test` → validator
├── robots.txt · sitemap.xml · .nojekyll
├── scripts/
│   └── validate-styles.mjs         # zero-dependency validator used locally and in CI
├── docs/
│   ├── og.png                      # 1200×630 social preview (used by og:image / twitter:image)
│   ├── screenshot-desktop.png
│   ├── screenshot-modal.png
│   ├── screenshot-shortlist.png
│   ├── screenshot-mobile.png
│   └── LAUNCH.md                   # launch kit: HN, Reddit, Product Hunt, X, LinkedIn
└── .github/
    ├── workflows/ci.yml
    ├── ISSUE_TEMPLATE/{bug_report,style_request,config}.yml
    └── pull_request_template.md
```

---

## Quality gates

Run everything CI runs with:

```bash
node scripts/validate-styles.mjs
```

The validator checks:

- **Every record** — unique kebab-case `id`, unique `name`, category, tag length, exactly 6 lowercase hex colours, valid `fd`/`fb` font keys, 3 unique tags, a complete `why`, and a prompt that starts with `Design and build`, includes `Palette:` and `Avoid`, mentions all six hex values, stays on one line, ends with a full stop and contains no script-like content.
- **Every template** — at least 12 `T.*` renderers, no duplicate names, and no orphan template that no style uses.
- **The single-file rule** — exactly one inline runtime script, no external scripts/styles/images/frames/fonts, no `@import`, no remote `url(...)`, no `fetch`/XHR/WebSocket/beacon, no inline `on*` handlers. It also parses the inline script with Node's VM to catch syntax errors.
- **Markup wiring** — every `$('id')` target exists, every `#i-*` icon reference has a symbol, every `id` and anchor stays consistent, JSON-LD is valid.
- **Meta and packaging** — description, canonical, theme colour, Open Graph, Twitter card, 1200×630 `docs/og.png` with real PNG dimensions, screenshots, README, license, community docs, robots, sitemap and CI workflow.
- **Catalogue floor** — never fewer than the 50 styles, 10 categories and 12 templates of Vol. 01.

Manual checks before a release: Chrome/Brave, Edge, Firefox and Safari at 390 / 800 / 1440 px; keyboard-only pass; `prefers-reduced-motion`; no console errors; Lighthouse best-practices and accessibility.

---

## Browser support, privacy and notes

- **Browsers:** current Chrome, Edge, Brave, Firefox and Safari. Previews rely on container query units (`cqw`), `aspect-ratio` and modern CSS nesting-free syntax.
- **Fonts:** type pairings use fonts already on your system (Iowan Old Style, Palatino, Segoe UI, Georgia, Bahnschrift, Trebuchet…), so exact letterforms vary slightly by OS. Nothing is downloaded.
- **Privacy:** no analytics, no cookies, no fingerprinting, no network requests at runtime. The shortlist never leaves your browser unless you export or share it yourself.
- **Demo content:** every brand, offer, review and line of copy inside the previews is **fictional sample content**. The prompts instruct the builder to swap in your own `[Brand]` and copy. Nothing is a real product, price or testimonial.
- **Accessibility:** AA-checked palette pairs, 2.5 px focus-visible rings, labelled icon buttons, focus-trapped sheets with `inert` backgrounds, skip-safe scroll margins under the sticky nav, live-region counts and toasts, and full reduced-motion support.

---

## Roadmap, contributing and security

- **[ROADMAP.md](ROADMAP.md)** — what is shipped, what is next for the free gallery, and the plan for **Godform Studio** (a separate, planned paid layer with accounts and an AI website creator). The 50-style library and this repository stay free and MIT-licensed.
- **[CONTRIBUTING.md](CONTRIBUTING.md)** — how to add a style or a template in minutes, code and design guidelines, and the PR checklist.
- **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)** — Contributor Covenant 2.1. Be kind; we are all here to make better websites.
- **[SECURITY.md](SECURITY.md)** — report vulnerabilities privately through GitHub's Security tab. Please do not open public issues for security problems.
- **[CHANGELOG.md](CHANGELOG.md)** — everything that changed in v1.1.0, the flagship pass.
- **[docs/LAUNCH.md](docs/LAUNCH.md)** — ready-to-adapt launch posts for Hacker News, Reddit, Product Hunt, X and LinkedIn.

If Godform helped you make something you are proud of, **star the repo** so more people find it — and send a screenshot. That is the whole growth plan.

---

## License

[MIT](LICENSE) © 2026 Godform contributors. Use it, remix it, ship it, sell what you build with it. Attribution is appreciated but not required.

<div align="center">

**There are only 50 — steal responsibly.** ✦

</div>
