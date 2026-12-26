# Godform Launch Kit

Everything you need to introduce Godform to the world without spamming anyone. Adapt the drafts to your own voice, follow each community's rules, and reply to people like a human.

- **Live site:** https://madara896.github.io/godform/
- **Repository:** https://github.com/madara896/godform
- **Social preview image:** `docs/og.png` (1200×630, already wired into `og:image` and `twitter:image`)
- **Screenshots:** `docs/screenshot-desktop.png`, `docs/screenshot-modal.png`, `docs/screenshot-mobile.png`

---

## The pitch

**One-liner:** 50 god-tier web design directions — each rendered live in your browser, explained like a recipe, and packed into a copy-paste prompt you can hand to any AI builder.

**Short version:** Most AI site builders give you the same generic landing page. Godform gives you taste first: browse 50 distinct directions as real, living previews, read why each one works, then copy a self-contained prompt and build your own version in minutes. One HTML file, zero dependencies, no signup, no tracking.

**What makes it different (lead with these, not adjectives):**

1. **The previews are real.** Every card, and the full-screen sheet, is live HTML and CSS — no screenshots, no stock images, no libraries.
2. **The prompts are the product.** Each one is 600–750 characters covering layout, six named palette colours, type pairing, signature details, motion and what to avoid.
3. **One self-contained file.** The whole site is a single `index.html` (~162 KB, zero external requests) that you can open offline or host anywhere.
4. **Made to be used, not just liked.** Deep links per style, a shortlist you can export as Markdown, keyboard shortcuts and native sharing.

---

## Pre-launch checklist

- [ ] Repo description, homepage URL and topics are set on GitHub
- [ ] README renders cleanly on GitHub (screenshots visible, badges live)
- [ ] CI is green on `main` and `node scripts/validate-styles.mjs` passes locally
- [ ] Live site matches local `index.html` (byte-for-byte), and `docs/og.png` loads at https://madara896.github.io/godform/docs/og.png
- [ ] Open the live URL on a phone and a laptop: previews load, sheet opens, deep link works, share/copy works
- [ ] Social preview looks right in a card validator (OpenGraph.xyz, `opengraphcheck.com`, X Card Validator)
- [ ] README has a "Star on GitHub" link and the site footer does too
- [ ] You have cleared time to answer comments for 2–3 hours after posting

---

## Hacker News — Show HN

Post as a link submission with the URL https://madara896.github.io/godform/, then add the first comment immediately.

**Title (under 80 chars):**

> Show HN: Godform – 50 web design directions you can preview and prompt

**First comment:**

> Hi HN — I built Godform because I kept collecting "design inspiration" that was just screenshots, and AI prompts that were just "make it modern and clean".
>
> Godform is a gallery of 50 web design directions. Each one is rendered live in your browser as real HTML/CSS (12 layout archetypes underneath), with a short note on why it works, a 6-colour palette, a type pairing, and a self-contained prompt that describes layout, palette, typography, details, motion and what to avoid. Copy the prompt into the AI builder of your choice, swap in your brand, and you get something close to the preview.
>
> It is one self-contained `index.html`: no build step, no dependencies, no images, no fonts to download, no analytics, no network calls at runtime, MIT licensed. The whole thing works offline.
>
> Things I had fun with: previews render lazily so the first paint stays light, every style has a deep link (e.g. /#/style/vogue-noir), and there is a local shortlist you can export as Markdown.
>
> I would love feedback on two things: whether the prompts actually produce good results in your favourite AI builder, and which direction you would add next. Happy to answer anything about the implementation.
>
> Site: https://madara896.github.io/godform/ · Source: https://github.com/madara896/godform

**Notes:**

- Do not ask for upvotes or coordinate votes — HN detects it and it kills launches.
- Post on a weekday morning (US Eastern time) and stay around to answer.
- If the title gets edited by mods, let it be. Be straightforward about being the maker.
- If a comment asks "is this just AI slop prompts?", answer concretely: the prompts are hand-written, the previews are hand-built, and the value is the art direction, not generated text.

---

## Reddit

Rules differ by community and change often. Read the sidebar and recent posts first, participate before posting, and **do not paste the same text everywhere**. Where self-promotion is restricted, use a weekly self-promo thread or share the process instead of the link.

### r/web_design (or r/webdev)

Best as a text post with the image attached, or a "Showoff Saturday"-style thread if required. Focus on craft and what you learned.

**Title:** I built 50 distinct web design directions as live HTML/CSS previews in a single 162 KB file

**Body:**

> Over the past weeks I put together Godform, a gallery of 50 design directions — Editorial, Minimal, Maximal, Brutalist, Luxury, Retro, Organic, Tech, Playful, Cinematic — each rendered live from 12 layout archetypes.
>
> Every style opens into a sheet with the full preview, a note on why the direction works, a 6-colour palette, the type pairing and a copy-paste prompt that describes how to rebuild it for another brand.
>
> The constraints I set myself: one HTML file, no libraries, no images, no web fonts, no network requests. Previews scale with container query units, off-screen cards render lazily, and everything respects `prefers-reduced-motion`. There is also a shortlist (saved locally) that exports to Markdown.
>
> Live: https://madara896.github.io/godform/ — Code (MIT): https://github.com/madara896/godform
>
> Curious what the designers here think of the archetypes and where the previews cut corners. Happy to share the CSS tricks if useful.

### r/SideProject

**Title:** I made a free gallery of 50 web design directions with copy-paste AI prompts — one HTML file, no signup

**Body:**

> I like playing with AI site builders, but the output usually looks the same. So I collected 50 very different design directions as live previews and wrote a detailed prompt for each one.
>
> You can browse them, open any style, copy the prompt, and paste it into whatever AI tool you use. The preview is real HTML/CSS, not a screenshot, so what you see is what the prompt aims at.
>
> No account, no email, no tracking. It is one HTML file under 162 KB and MIT licensed.
>
> Try it: https://madara896.github.io/godform/
>
> I would love to know which of the 50 you would actually use for a real project, and what is missing.

### r/InternetIsBeautiful

Link post (check the subreddit rules for posting day and title style).

**Title:** A single HTML file with 50 live web design styles and prompts to recreate them

### r/PromptEngineering, r/ArtificialInteligence, r/ChatGPTPro or similar

Lead with the prompt anatomy rather than the gallery.

**Title:** I wrote 50 self-contained website prompts — each pins down layout, a 6-colour palette, type, details, motion and what to avoid

**Body:**

> Sharing a free library of 50 web design prompts I wrote for AI site builders. Each prompt follows the same skeleton:
>
> 1. One-line brief and named style
> 2. Concrete layout structure
> 3. Named palette with hex codes (six colours, role by role)
> 4. Type pairing and real typefaces
> 5. Signature details that make the style recognisable
> 6. Motion, kept restrained
> 7. An explicit "Avoid ..." list
>
> Each style also has a live preview so you can see what the prompt is describing: https://madara896.github.io/godform/
>
> Would love feedback on what to add to the skeleton to make the output more reliable.

### r/coolgithubprojects

**Title:** Godform — 50 web design directions with live previews and prompts, zero dependencies, MIT

**Body:** Short paragraph + live link + repo link + note that the validator runs with `node scripts/validate-styles.mjs` and no install.

---

## Product Hunt

- **Name:** Godform
- **Tagline (60 chars max):** 50 god-tier web design directions with copy-paste AI prompts
- **Topics:** Design Tools, Web Design, Artificial Intelligence, Developer Tools, Open Source
- **Gallery assets:** `docs/og.png` as the thumbnail; `docs/screenshot-desktop.png`, `docs/screenshot-modal.png`, `docs/screenshot-mobile.png` in that order
- **Pricing:** Free (open source, MIT)

**Maker's first comment:**

> Hey Product Hunt! I built Godform because "let AI design my site" usually produces the same tidy landing page with a purple gradient.
>
> Godform is a free gallery of 50 distinct design directions. Each one is a real live preview (not a screenshot), with a short explanation of why it works, a 6-colour palette, type pairing and a detailed prompt you can paste into your favourite AI builder to build your own version.
>
> The whole site is one self-contained HTML file with no dependencies, no signup and no tracking. You can shortlist the directions you like, export them as Markdown, or share a direct link to any style.
>
> It is open source under MIT. I would love to hear which direction is your favourite — and what you would want next.

**Notes:** Product Hunt needs a personal account and scheduling; follow its current rules (no incentivised upvotes, no vote-exchange groups). A launch without an audience is mostly a learning exercise — treat it as one channel, not the whole plan.

---

## X / Twitter

**Single post:**

> 50 web design directions. Every one live in your browser, explained like a recipe, and packed into a copy-paste prompt.
>
> One HTML file. Zero dependencies. No signup. No tracking. MIT.
>
> https://madara896.github.io/godform/

**Thread:**

1. I collected 50 web design directions in one place. They are not screenshots — every preview is live HTML/CSS running in your browser. Pick one, copy its prompt, build your own version in minutes. Free + open source. https://madara896.github.io/godform/
2. 50 directions across 10 moods: Editorial, Minimal, Maximal, Brutalist, Luxury, Retro, Organic, Tech, Playful and Cinematic. Under the hood: 12 layout archetypes, from a newsprint broadsheet to a terminal dashboard to an IMAX poster.
3. Every style has a prompt that actually specifies things: layout, a named 6-colour palette with hex codes, type pairing, signature details, motion, and an explicit "Avoid ..." list. That is the difference between "make it modern" and something that looks art-directed.
4. The whole site is a single 162 KB `index.html`. No build step, no framework, no images, no web fonts, no network calls. Works offline, hosts anywhere.
5. Small things I care about: deep links for every style, a local shortlist you can export as Markdown, keyboard shortcuts (`?`), native share, reduced-motion support, and lazy preview rendering so phones stay smooth.
6. Try one: pick a style, hit Copy prompt, paste it into your favourite AI builder, replace [Brand], and see what comes out. If you make something good (or terrible), share it. Code is MIT: https://github.com/madara896/godform

**Image suggestion:** attach `docs/og.png` to post 1 and `docs/screenshot-modal.png` to post 3 when posting images natively.

---

## LinkedIn

> Most AI-generated websites look the same. The model is not the bottleneck — the brief is.
>
> I built Godform: a free, open-source gallery of 50 web design directions. Each one is a live preview in the browser (real HTML/CSS, not a screenshot), with a short note on why it works, its palette and type pairing, and a self-contained prompt that describes how to build it for any brand.
>
> The whole gallery is one self-contained HTML file: no build step, no libraries, no images, no trackers. 50 directions, 12 layout archetypes, MIT licensed.
>
> If you work with AI builders, designers or founders, I would love to know which direction you would try first: https://madara896.github.io/godform/
>
> #webdesign #ai #opensource #htmlcss

---

## Communities and timing

- **Best first channels:** a Show HN post, one or two well-matched subreddits, and an X/LinkedIn thread.
- **Timing:** Tuesday–Thursday, morning in US Eastern time tends to give a post more hours of attention. Avoid posting and disappearing.
- **Do not:** buy stars, join vote-exchange groups, mass-DM people, post the same blurb in ten subreddits the same day, or claim "viral" results you do not have.
- **Do:** answer every substantive comment in the first few hours, thank people for criticism, turn good suggestions into issues, and follow up with a "what I learned / what shipped" post a week or two later.

---

## After launch

Check and record these weekly in a private note (Godform itself tracks nothing):

| Metric | Where |
| --- | --- |
| Stars, forks, watchers, referrers | GitHub Insights |
| Unique visitors | GitHub Pages traffic insights (or a privacy-friendly host analytics tool if you add one to `docs/`) |
| Issues and PRs opened | GitHub |
| Which styles people share | Inbound messages, social mentions, issues |

**What "working" looks like early on:** a handful of thoughtful comments, a few stars a day from real profiles, at least one person saying they used a prompt on a real project, and one concrete improvement idea you did not think of. Stars compound through usefulness and launch moments — not through a single post.

If a launch does not take off, that is normal. Improve the first screen, publish a "how I built this" write-up, add a Vol. 02 style pack, and try another channel in a few weeks. Slow, honest distribution beats a burst that nobody remembers.
