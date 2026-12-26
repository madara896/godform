# Godform Roadmap

Godform's free gallery is — and will remain — free, open source (MIT) and dependency-free. This page records where the project is heading. Dates are deliberately absent: this is a small volunteer project, and things ship when they are good.

Have an idea that is not here? Open an issue with the **Style request** or **Bug report** form, or start a discussion on a relevant issue.

---

## Shipped — Vol. 01 (v1.1.0)

- [x] 50 design directions across 10 categories
- [x] 12 live HTML/CSS layout archetypes
- [x] Self-contained copy-paste prompts, palettes and *Why it works* notes
- [x] Search, category filters, Surprise me, style sheets and back to top
- [x] Lazy preview rendering, DOM reuse, reduced-motion support and rAF-throttled scrolling
- [x] Deep links (`#/style/<id>` and `?style=<id>`), Copy link and native Share
- [x] Local shortlist with filter chip and Markdown export
- [x] Keyboard shortcuts and the `?` shortcuts panel
- [x] MIT license, CI validation, issue forms, security policy and launch kit

---

## Next — community and reach

- [ ] **Style packs / Vol. 02** — community-submitted directions reviewed through a public nomination and voting process
- [ ] **Shareable shortlist links** — encode a set of style IDs in the URL so a shortlist can be sent to a teammate without a backend
- [ ] **Prompt variants** — a short "one-paragraph" version and a detailed version for each direction
- [ ] **Accessibility and device matrix** — document tested browsers, screen readers, keyboard-only passes and low-end Android timings
- [ ] **Translations** — community translations of the interface chrome, keeping prompts in English first
- [ ] **More formats** — downloadable Markdown/JSON packs of the catalogue for offline use

---

## Next — Godform Studio (planned paid product)

The free gallery is the top of the funnel. Studio is the planned paid layer for people who want the styles turned into a working site without copy-pasting prompts themselves. **The 50-style library, this repository and the live gallery stay free and MIT-licensed.**

Planned scope:

- [ ] **Accounts** — email and Google sign-in
- [ ] **Synced shortlist and saved projects** — keep working across devices
- [ ] **AI Website Creator** — enter brand name, what you do and a preferred direction (or let Studio pick one); the server generates a complete single-file site using that style's prompt
- [ ] **Live preview, regenerate and edit** — iterate on sections without starting over
- [ ] **Export** — download the generated HTML, clean and self-contained
- [ ] **Paid plans** — a generous free tier and a Pro subscription with more generations, all 50 directions and unlimited projects, billed through a merchant of record
- [ ] **Trust pages** — pricing, terms, privacy and refund policy

Planned stack, chosen to keep fixed costs near zero until there is revenue: **Supabase** (auth, Postgres, edge functions) and **Google Gemini** for generation. No payment details are handled by Godform itself.

Studio is not in this repository yet. Any code, pricing or launch date will be announced in issues and release notes before it ships.

---

## Later — experiments worth exploring

- [ ] Style recommender quiz ("describe your brand in three words") that runs entirely client-side
- [ ] Side-by-side compare mode for two directions
- [ ] An exportable Figma/design-token JSON per style
- [ ] Community showcase of sites built from Godform prompts (opt-in, no tracking)
- [ ] Integration snippets for popular AI builders and no-code tools

---

## Non-goals

- Paywalling, gating or removing styles from the free, MIT-licensed library
- Analytics, advertising, trackers or selling user data
- Requiring an account, build step, framework or CDN to view the free gallery
- Runtime network calls from the free single-file page
- Chasing a star count with gimmicks — the goal is to be genuinely useful and well made
