# ✦ Godform — 50 god-tier design directions

A gallery of fifty web-design directions, each rendered **live** in your browser, explained like a recipe, and packed into a **copy-paste prompt** you can hand to any AI builder.

**Live site:** https://madara896.github.io/godform/

No build step, no dependencies, no images, no fonts to download, no tracking. Everything lives in one `index.html` — open it directly or serve it from anywhere.

---

## What's inside

- **50 design directions** across 10 categories — Editorial, Minimal, Maximal, Brutalist, Luxury, Retro, Organic, Tech, Playful and Cinematic (five styles each).
- **12 layout archetypes** rendered live from real HTML/CSS: editorial, Swiss, pop, zine, brutal, luxe, poster, terminal, glass, organic, bento and cinematic. No screenshots, no image files, no libraries.
- **Every style opens a sheet with:**
  - the live preview at full size,
  - *Why it works* — the reasoning behind the look,
  - a 6-colour palette (click a hex chip to copy it),
  - the type pairing and category,
  - a self-contained **prompt** covering layout, palette, typography, signature details, motion and what to avoid.
- **Browsing tools:** instant search, category chips with counts (they wrap so every category stays visible on tablet and desktop, and become a swipeable, fade-edged strip on phones), *Surprise me* (random style), Prev/Next arrows, Back-to-top.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus the search box |
| `Esc` | Close the sheet, or clear the search |
| `←` / `→` | Previous / next style while the sheet is open |
| `Tab` | Cycle through the sheet's controls while it is open |

---

## Four ways to use a prompt

1. Open any style card.
2. Hit **Copy prompt**.
3. Paste it into your favourite AI builder.
4. Replace `[Brand]` and the sample copy with your own, then ship it.

The prompts are written to be self-contained, so the result should feel like the preview without needing the preview's code.

---

## How it's built

`index.html` is a single self-contained page (about 145 KB):

- **CSS** — hand-written, including container-query units (`cqw`) so each preview scales fluidly from a 300 px card to a 900 px sheet. No framework, no reset library.
- **SVG sprite** — five inline icons (search, copy, check, spark, arrow). Nothing is fetched.
- **`T`** — twelve template functions, one per layout archetype. Each turns a style record into a live DOM preview.
- **`STYLES`** — fifty records pushed with `STYLES.push(...)`. Each record looks like:

  ```js
  {
    id: 'sunlit-editorial',
    name: 'Sunlit Editorial',
    cat: 'Editorial',
    tag: 'Warm paper, cobalt ink and morning-light optimism.',
    pal: ['#f2ede2', '#faf7f0', '#15130f', '#6d665c', '#2440e6', '#d9f25a'], // bg, panel, ink, soft, accent 1, accent 2
    fd: 'serif', fb: 'sans',            // display + body font keys (see FONTS)
    fonts: 'Iowan Old Style + Segoe UI',
    tpl: 'editorial',                   // which layout archetype to render
    tags: ['light', 'warm', 'serif'],
    why: 'Why this direction works…',
    prompt: 'The full copy-paste prompt…'
  }
  ```

### Adding your own direction

1. Copy any existing record inside `index.html` (search for `STYLES.push`).
2. Give it a new `id`, name, palette, tags, `why` and `prompt`.
3. Pick one of the twelve `tpl` values or write a new `T.yourTpl` function.
4. Reload. The card, search index, category count and sheet update automatically.

---

## Notes

- **Demo content:** every brand, offer, review and line of copy inside the previews is fictional sample content. The prompts tell the builder to swap in your own `[Brand]` and copy.
- **Privacy:** no analytics, no cookies, no network requests at runtime. Nothing is tracked; prompts are yours to use freely.
- **Browser support:** current Chrome, Edge, Brave, Firefox and Safari (uses container query units and `aspect-ratio`).
- **Responsive:** three columns on desktop, two on tablet, one on mobile, down to 320 px.
- **Accessibility:** AA-checked text contrast, visible keyboard focus rings, a focus-trapped sheet with the page behind it made inert, and a live region on the result count.

---

Made as a design demo — steal responsibly. ✦
