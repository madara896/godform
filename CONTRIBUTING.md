# Contributing to Godform

Thanks for wanting to make Godform better. Every style, bug fix, accessibility improvement and documentation tweak helps — and because the whole site is one dependency-free `index.html`, you can go from clone to first change in under a minute.

By participating you agree to our [Code of Conduct](CODE_OF_CONDUCT.md). For security issues, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

---

## The 60-second setup

There is no build step, no package install and no framework.

```bash
git clone https://github.com/madara896/godform.git
cd godform
# just open index.html in your browser — or serve the folder:
python3 -m http.server 8080      # http://localhost:8080
# or: npx serve .
```

To run the same checks CI runs, you need **Node.js 18 or newer** (no `npm install`):

```bash
node scripts/validate-styles.mjs      # full report
node scripts/validate-styles.mjs -q   # --quiet: problems + result only
npm test                              # same, if you prefer npm scripts
```

You can also validate a copy elsewhere: `node scripts/validate-styles.mjs --file path/to/index.html`.

---

## Ways to contribute

| You want to… | Start here |
| --- | --- |
| Add a design direction | [Add a style in 5 minutes](#add-a-style-in-5-minutes) |
| Add a new layout archetype | [Add a template](#add-a-template) |
| Fix a bug or rough edge | Open an issue or a PR with a clear before/after |
| Improve accessibility, performance or copy | PRs welcome — include measurements or screenshots |
| Improve these docs or the launch kit | Edit the Markdown directly |
| Report a security problem | Privately via [SECURITY.md](SECURITY.md) |

For anything larger than a style record or a small fix, **open an issue first** so we can agree on the direction before you spend time. New to the repo? Issues tagged `good first issue` are a good place to start.

---

## Add a style in 5 minutes

Every direction is one object inside `STYLES.push(...)` in `index.html` (search for `const STYLES = []`). The card, search index, category chips, counter, modal, deep link, Markdown export and validator all pick it up automatically.

1. **Fork and clone** the repo (or edit a local copy).
2. **Copy an existing record** that is close to your idea.
3. **Change the fields** so every one is yours. A minimal example:

   ```js
   {
     id: 'paper-and-ink',                       // kebab-case, unique, 3–40 chars
     name: 'Paper & Ink',                       // unique, 3–40 chars
     cat: 'Editorial',                          // any existing or new category name
     tag: 'One sentence on the mood — 20–120 chars.',
     pal: ['#f4efe4', '#fffdf8', '#16130f', '#6f685d', '#1f4bd8', '#f2c94c'],
     //     bg         panel      ink        soft       accent 1   accent 2   (lowercase #rrggbb)
     fd: 'serif', fb: 'sans',                   // keys of the FONTS map in index.html
     fonts: 'Iowan Old Style + Segoe UI',       // display + body, as humans read it
     tpl: 'editorial',                          // one of the existing T.* templates
     tags: ['paper', 'ink', 'classic'],         // exactly 3 short keywords
     why: 'One or two sentences on why this direction works. End with a full stop.',
     prompt: 'Design and build a single-page ... Palette: ... Type: ... Signature details: ... Motion: ... Avoid ... .'
   },
   ```

   Optional fields `line` (3–90 chars) and `hours` (3–60 chars) are used by the event and film templates — check whether your chosen `tpl` reads them.

4. **Write a real prompt.** This is the product. Follow the house structure:

   - Starts with `Design and build a single-page … website in the <Name> style.`
   - Covers **Layout**, **Palette** (name + every hex from `pal`), **Type**, **Signature details**, **Motion**, and closes with **Avoid …**
   - 450–1200 characters, one line, ends with a full stop.
   - Self-contained: someone should get "the preview, but for my brand" without seeing the preview.
   - No `lorem ipsum`, no script tags, no real trademarks or real people's testimonials.

5. **Validate and look at it.**

   ```bash
   node scripts/validate-styles.mjs
   ```

   Open `index.html`, find your card, click it, step through Prev/Next, try its deep link (`#/style/<your-id>`) and resave it on desktop and mobile widths.

6. **Open a pull request** using the template. Include a screenshot of the card and the open sheet.

> **Growing past 50?** Vol. 01 is numbered at 50 directions. If your PR adds a 51st, update the copy that says "50" in `index.html` (title, meta/OG/Twitter, JSON-LD, hero heading, stats, ticker, collection hint) and `README.md`. The validator prints a reminder when the count no longer matches. If you would rather not touch the copy, open a **Style request** issue first and we will decide whether it belongs in the next volume or replaces a slot.

### What the validator enforces on every record

| Field | Rule |
| --- | --- |
| `id` | Unique, kebab-case, 3–40 chars |
| `name` | Unique (case-insensitive), 3–40 chars |
| `cat` | Non-empty; feeds the category chips and counts |
| `tag` | 20–120 chars |
| `pal` | Exactly 6 lowercase `#rrggbb` colours; slot order is bg, panel, ink, soft, accent 1, accent 2 |
| `fd`, `fb` | Must be keys of `FONTS` |
| `fonts` | 5–60 chars, display + body pair |
| `tpl` | Must have a matching `T.<tpl>` renderer |
| `tags` | Exactly 3 short keywords (letters, digits, hyphens; max 20 chars; unique) |
| `why` | 60–400 chars, ends with a full stop |
| `prompt` | 450–1200 chars on one line, starts `Design and build`, contains `Palette:` and `Avoid`, mentions all 6 palette hex values, ends with a full stop |
| Record | No unknown keys; nothing that closes the inline `<script>` early |

The catalogue must never shrink below The 50 / 12 templates / 10 categories baseline, every `T.*` template must be used by at least one style, and the page must stay a single self-contained file.

---

## Add a template

Templates are pure functions in the same inline script — search for `T.editorial = s => {`. Each one receives a style record and returns an **HTML string** for the preview.

```js
T.yourTpl = s => {
  const { bg, panel, ink, soft, a1, a2, D, B } = P(s); // palette + font stacks
  return `<div style="position:absolute;inset:0;background:${bg};color:${ink};font-family:${B};overflow:hidden">
    <!-- real HTML/CSS only: no scripts, no images, no external URLs -->
  </div>`;
};
```

Rules of the road:

- **Real HTML and CSS only.** No `<script>`, `<img src>`, `<iframe>`, inline event handlers, external fonts, `url(http…)` or `@import`.
- **Scale with container query units (`cqw`).** Previews are rendered inside a container and must look right from a 300 px card to the full sheet.
- **Use the palette.** `P(s)` returns `{ bg, panel, ink, soft, a1, a2, D, B }`; use `contrast()` from the script if you need to choose accessible ink for a badge.
- **Fictional demo copy only.** No real brands, real reviews, real people or copied marketing lines.
- **Keep it light.** A few dozen elements is plenty. Avoid huge blurs, looping heavy animations and anything that fights `prefers-reduced-motion`.
- The function name must match `tpl` in the style record. That is the only registration needed; the validator discovers `T.name = s =>` automatically.

A new template is a bigger change than a style record — please include screenshots at 390 px, 800 px and 1440 px in your PR.

---

## Design and code guidelines

**Single-file rule.** `index.html` must remain the whole product: one file, no external stylesheets, scripts, fonts, images, trackers or runtime network calls. CSS and JS are inline. Inline SVG symbols are fine; data-URI favicons are fine. Marketing screenshots live in `docs/` and are never loaded by the page runtime.

**Performance.** The gallery must stay smooth on mid-range phones and old laptops:

- Do not render preview DOM for off-screen cards eagerly — `IntersectionObserver` handles lazy fill.
- Build the card DOM once; filtering/searching should only toggle `hidden` and update counts.
- Throttle scroll work with `requestAnimationFrame`.
- Honour `prefers-reduced-motion: reduce` for any new animation or scroll behaviour.

**Accessibility.** Keep the page usable with a keyboard alone: visible focus rings (`:focus-visible`), correct button/link semantics, a focus trap and background `inert` while a dialog is open, `aria-pressed` on toggles, labels on icon-only controls, and text contrast at WCAG AA or better. Colour alone should never carry meaning.

**State and privacy.** Only the shortlist is persisted, in `localStorage` under `godform:shortlist:v1`. No analytics, cookies, fingerprinting or third-party calls. Never send prompt text or user input anywhere.

**Copy and content.** Demo previews use fictional brands and sample copy. `why` and `prompt` should be specific, practical and free of hype. Spelling: British/American is mixed in existing copy; match the surrounding page.

**JavaScript style.** Plain ES2015+ in one inline script with `'use strict'`, no modules or bundler. Keep functions small and named after what they do; follow the conventions already in the file. Do not add dependencies.

**Commits and PRs.** Small, focused commits in the imperative mood are appreciated (`fix: keep search visible on tablet`, `feat(style): add Paper & Ink`). Keep unrelated refactors out of feature PRs.

---

## Pull request checklist

- [ ] `node scripts/validate-styles.mjs` passes locally
- [ ] I opened `index.html` in a browser and checked my change at mobile (≈390 px), tablet (≈800 px) and desktop (≈1440 px)
- [ ] I checked the browser console for errors or hydration/layout warnings
- [ ] No external assets, fonts, trackers or runtime network calls were added
- [ ] New or changed UI is keyboard accessible and respects reduced motion
- [ ] Screenshots are attached for visual changes (light and dark previews count as visual!)
- [ ] If the style/template count changed, the page copy, meta tags and README were updated
- [ ] All preview brands, offers and copy I added are fictional
- [ ] My contribution is licensed under the project's [MIT License](LICENSE)

---

## Reporting bugs and requesting styles

Use the issue forms:

- **Bug report** — what you saw, what you expected, browser/OS and viewport width, and steps to reproduce. Screenshots or a screen recording help a lot.
- **Style request** — describe the mood, colours, type pairing, one or two real-world references (not to copy, just to pin down the feel) and what would make it useful for your project.
- **Security issue** — please do **not** open a public issue; follow [SECURITY.md](SECURITY.md).

---

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE) and that you have the right to submit them. You keep copyright of your own work; the project is © Godform contributors.
