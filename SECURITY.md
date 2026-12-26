# Security Policy

## What Godform is (and is not)

Godform is a **static, single-file website**. There is no server, no account system, no database, no cookies, no analytics and no runtime network access. At runtime the page only reads its own inline data and stores one optional value in `localStorage` (`godform:shortlist:v1`, a list of style IDs).

That keeps the attack surface small — but the repository, the inline script and the deployment workflow still deserve careful handling. We appreciate responsible reports.

## Supported versions

| Version | Supported |
| --- | --- |
| `main` branch / live site at <https://madara896.github.io/godform/> | Yes |
| Older commits, forks and third-party copies | No |

## Reporting a vulnerability

**Please do not report security issues through public GitHub issues, pull requests or discussions.**

Use GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab: <https://github.com/madara896/godform/security>
2. Click **Report a vulnerability**.
3. Describe the issue, the affected file or URL, and the steps to reproduce.

If private reporting is unavailable, open a minimal issue asking the maintainer to enable a private channel — do not include exploit details in that issue.

Helpful reports include:

- A short description of the impact and who could be affected
- Exact reproduction steps or a proof of concept (URL, payload, viewport/browser)
- Affected commit, if you can identify it
- Any suggested fix or mitigation

## What to expect

- We aim to acknowledge reports within a few days and will keep you updated on the assessment and fix.
- Please give us reasonable time to ship a fix before public disclosure.
- We will credit reporters in the release notes unless you prefer to stay anonymous.

This is a volunteer-run project with no bug bounty program. We cannot offer payment for reports, but we are grateful for every responsible disclosure.

## In scope

- Script injection, DOM XSS or prototype pollution through deep-link parameters (`#/style/…`, `?style=…`), search input, `localStorage` data, or style records
- Ways a style record or template can break out of the single-file page (for example closing the inline `<script>`, injecting event handlers, or pulling in remote resources)
- Supply-chain weaknesses in the GitHub Actions workflow or repository automation
- Exposure of secrets or credentials in the repository, its history or build artifacts
- Vulnerabilities in `scripts/validate-styles.mjs` when run on untrusted pull requests or files

## Out of scope

- Missing security headers on GitHub Pages that the repository cannot control (for example HSTS preload) — report those to GitHub
- Browser-extension or compromised-device attacks
- Clickjacking against a static page with no authenticated actions
- Spam, social engineering or denial-of-service against GitHub's infrastructure
- Reports produced only by automated scanners without a plausible, reproducible impact
- Issues in third-party forks, mirrors or modified copies of the site

## Safe harbour

We will not pursue or support legal action against researchers who act in good faith, avoid privacy violations and data destruction, only test against their own local copy or the public site without degrading it for others, and give us reasonable time to fix the issue before disclosure.

## Hardening already in place

- No third-party scripts, styles, fonts, frames or trackers
- All preview content is generated from static, reviewed records in `index.html`
- Deep links are resolved through a style-ID lookup; unknown IDs are ignored
- Every pull request runs a zero-dependency validation script that rejects external resources, inline event handlers, script-closing content and broken wiring
- GitHub Actions workflow tokens are read-only (`contents: read`)
