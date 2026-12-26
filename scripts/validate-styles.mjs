#!/usr/bin/env node
/**
 * Godform validator — zero dependencies, Node 18+.
 *
 *   node scripts/validate-styles.mjs            # validate the repo
 *   node scripts/validate-styles.mjs --quiet    # only print problems + summary
 *   node scripts/validate-styles.mjs --file docs/example.html
 *
 * Checks:
 *   1. Every style record in index.html (ids, names, categories, palettes, fonts, templates, tags, why, prompt)
 *   2. Catalogue health — at least the 50 styles / 12 templates of Vol. 01, every template used, no duplicates
 *   3. The single-file, zero-external-asset rule and required meta tags
 *   4. Runtime wiring: $('id') targets, #icon references, JSON-LD
 *   5. Repo packaging (when validating this repo's own index.html): LICENSE, README, docs media, robots.txt, sitemap.xml, CI
 *
 * Adding a style? Record-level rules are what CI enforces. If your PR grows the catalogue past 50
 * directions, also update the copy that says "50" (the validator prints a reminder).
 *
 * Exits with code 1 if anything fails.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const argv = process.argv.slice(2);
const quiet = argv.includes('--quiet');
const fileArg = argv.indexOf('--file');
const htmlPath = fileArg !== -1 && argv[fileArg + 1] ? path.resolve(argv[fileArg + 1]) : path.join(root, 'index.html');
const checkingRepo = path.dirname(htmlPath) === root;

const errors = [];
const warnings = [];
const fail = msg => errors.push(msg);
const warn = msg => warnings.push(msg);

const EXPECTED = {
  styles: 50,      // Vol. 01 baseline — the catalogue may grow, never shrink below this
  categories: 10,  // baseline
  templates: 12,   // baseline
  palette: 6,
  tagCount: 3,
  ogWidth: 1200,
  ogHeight: 630,
};
const SITE = 'https://madara896.github.io/godform/';
const RECORD_KEYS = new Set(['id', 'name', 'cat', 'tag', 'pal', 'fd', 'fb', 'fonts', 'tpl', 'tags', 'why', 'prompt', 'line', 'hours']);
const HEX = /^#[0-9a-f]{6}$/;
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

let html;
try {
  html = fs.readFileSync(htmlPath, 'utf8');
} catch (e) {
  console.error(`Could not read ${htmlPath}: ${e.message}`);
  process.exit(1);
}

/* ------------------------------------------------------------------ */
/* 1. Extract the catalogue data out of index.html                     */
/* ------------------------------------------------------------------ */
function extractStyles(source) {
  const m = source.match(/const STYLES = \[\];\s*STYLES\.push\(\s*([\s\S]*?)\s*\);/);
  if (!m) return null;
  try {
    return vm.runInNewContext('[' + m[1] + ']', Object.create(null), { timeout: 2000 });
  } catch (e) {
    fail(`STYLES data is not valid JS: ${e.message}`);
    return null;
  }
}
function extractObjectLiteral(source, name) {
  const m = source.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n\\});`));
  if (!m) return null;
  try {
    return vm.runInNewContext('(' + m[1] + ')', Object.create(null), { timeout: 2000 });
  } catch (e) {
    fail(`${name} is not valid JS: ${e.message}`);
    return null;
  }
}

const STYLES = extractStyles(html) || [];
const FONTS = extractObjectLiteral(html, 'FONTS');
if (!FONTS) fail('Could not read the FONTS map from index.html');
const templates = [...html.matchAll(/^T\.([a-zA-Z0-9_]+)\s*=\s*s\s*=>/gm)].map(m => m[1]);

/* ------------------------------------------------------------------ */
/* 2. Validate the catalogue                                           */
/* ------------------------------------------------------------------ */
const seenIds = new Set();
const seenNames = new Map();
const str = v => typeof v === 'string';
const len = v => (str(v) ? v.trim().length : 0);

if (STYLES.length < EXPECTED.styles) fail(`catalogue: found ${STYLES.length} styles, Vol. 01 needs at least ${EXPECTED.styles}`);
if (templates.length < EXPECTED.templates) fail(`templates: found ${templates.length} T.* renderers, Vol. 01 needs at least ${EXPECTED.templates} (${templates.join(', ')})`);
if (templates.length !== new Set(templates).size) fail('templates: duplicate T.* renderer names');

STYLES.forEach((s, i) => {
  const at = `style[${i}] ${s && s.id ? s.id : '(no id)'}`;
  if (!s || typeof s !== 'object') { fail(`${at}: record is not an object`); return; }

  for (const k of Object.keys(s)) if (!RECORD_KEYS.has(k)) fail(`${at}: unknown field "${k}"`);

  // id / name
  if (!str(s.id) || !ID_RE.test(s.id) || s.id.length < 3 || s.id.length > 40) fail(`${at}: id must be kebab-case, 3-40 chars`);
  if (seenIds.has(s.id)) fail(`${at}: duplicate id`);
  seenIds.add(s.id);
  if (!str(s.name) || len(s.name) < 3 || len(s.name) > 40) fail(`${at}: name must be 3-40 chars`);
  const nameKey = String(s.name).toLowerCase();
  if (seenNames.has(nameKey)) fail(`${at}: duplicate name (also used by ${seenNames.get(nameKey)})`);
  seenNames.set(nameKey, s.id);
  if (!str(s.tag) || len(s.tag) < 20 || len(s.tag) > 120) fail(`${at}: tag must be 20-120 chars (got ${len(s.tag)})`);

  // category
  if (!str(s.cat) || len(s.cat) < 3) fail(`${at}: cat is required`);

  // palette
  if (!Array.isArray(s.pal) || s.pal.length !== EXPECTED.palette) {
    fail(`${at}: pal must contain exactly ${EXPECTED.palette} hex colours`);
  } else {
    s.pal.forEach((c, ci) => { if (!HEX.test(c)) fail(`${at}: pal[${ci}] "${c}" is not a lowercase #rrggbb hex colour`); });
    // Note: two slots may intentionally share a colour (e.g. ink used twice for accent and text).
  }

  // fonts
  if (!FONTS || !Object.prototype.hasOwnProperty.call(FONTS, s.fd)) fail(`${at}: fd "${s.fd}" is not a key of FONTS`);
  if (!FONTS || !Object.prototype.hasOwnProperty.call(FONTS, s.fb)) fail(`${at}: fb "${s.fb}" is not a key of FONTS`);
  if (!str(s.fonts) || len(s.fonts) < 5 || len(s.fonts) > 60) fail(`${at}: fonts must be 5-60 chars`);
  else if (!s.fonts.includes(' + ') && !s.fonts.includes(' / ')) warn(`${at}: fonts "${s.fonts}" does not look like a pair`);

  // template
  if (!templates.includes(s.tpl)) fail(`${at}: tpl "${s.tpl}" has no matching T.${s.tpl} renderer`);

  // tags
  if (!Array.isArray(s.tags) || s.tags.length !== EXPECTED.tagCount) fail(`${at}: tags must contain exactly ${EXPECTED.tagCount} entries`);
  else {
    if (new Set(s.tags.map(t => String(t).toLowerCase())).size !== s.tags.length) fail(`${at}: duplicate tags`);
    s.tags.forEach((t, ti) => {
      if (!str(t) || !/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(t) || t.length > 20) fail(`${at}: tags[${ti}] "${t}" must be a short keyword (letters, digits, hyphens; max 20 chars)`);
    });
  }

  // why
  if (!str(s.why) || len(s.why) < 60 || len(s.why) > 400) fail(`${at}: why must be 60-400 chars (got ${len(s.why)})`);
  else if (!/[.!?]$/.test(s.why.trim())) fail(`${at}: why must end with a full stop`);

  // prompt
  if (!str(s.prompt)) { fail(`${at}: prompt is missing`); return; }
  const p = s.prompt;
  const pl = p.toLowerCase();
  if (p.length < 450 || p.length > 1200) fail(`${at}: prompt must be 450-1200 chars (got ${p.length})`);
  if (p !== p.trim()) fail(`${at}: prompt has leading/trailing whitespace`);
  if (/[\r\n\t]/.test(p)) fail(`${at}: prompt must be a single line of text`);
  if (!/^Design and build\b/.test(p)) fail(`${at}: prompt should start with "Design and build"`);
  if (!p.includes('Palette:')) fail(`${at}: prompt is missing the "Palette:" section`);
  if (!/Avoid\b/.test(p)) fail(`${at}: prompt is missing the "Avoid ..." section`);
  if (!/[.]$/.test(p)) fail(`${at}: prompt must end with a full stop`);
  if (Array.isArray(s.pal) && s.pal.every(c => HEX.test(c))) {
    const missing = s.pal.filter(c => !pl.includes(c));
    if (missing.length) fail(`${at}: prompt does not mention palette colour(s) ${missing.join(', ')}`);
  }
  if (pl.includes('lorem ipsum')) fail(`${at}: prompt contains lorem ipsum filler`);
  if (/<script|javascript:/i.test(p)) fail(`${at}: prompt contains script-like content`);

  // optional fields
  if ('line' in s && (!str(s.line) || len(s.line) < 3 || len(s.line) > 90)) fail(`${at}: optional "line" must be 3-90 chars`);
  if ('hours' in s && (!str(s.hours) || len(s.hours) < 3 || len(s.hours) > 60)) fail(`${at}: optional "hours" must be 3-60 chars`);

  // single-file safety: nothing that could close the inline <script>
  const blob = JSON.stringify(s).toLowerCase();
  if (blob.includes('</script')) fail(`${at}: contains "</script" and would break the single-file page`);
  if (blob.includes('<!--')) warn(`${at}: contains "<!--"`);
});

const categoryCounts = {};
const tplCounts = {};
for (const s of STYLES) {
  categoryCounts[s.cat] = (categoryCounts[s.cat] || 0) + 1;
  tplCounts[s.tpl] = (tplCounts[s.tpl] || 0) + 1;
}
const categories = Object.keys(categoryCounts);
if (categories.length < EXPECTED.categories) fail(`catalogue: found ${categories.length} categories, Vol. 01 needs at least ${EXPECTED.categories} (${categories.join(', ')})`);
for (const t of templates) if (!tplCounts[t]) fail(`templates: T.${t} is never used by a style`);
if (STYLES.length > EXPECTED.styles) warn(`catalogue now has ${STYLES.length} styles — update every place the page/meta/README says "50" before shipping`);
if (templates.length > EXPECTED.templates) warn(`catalogue now has ${templates.length} templates — update every place the page says "12 archetypes" before shipping`);

/* ------------------------------------------------------------------ */
/* 3. Single-file page + meta checks                                   */
/* ------------------------------------------------------------------ */
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const runtimeScripts = scripts.filter(m => !/type\s*=\s*["']application\/ld\+json["']/i.test(m[1]));
const ldScripts = scripts.filter(m => /type\s*=\s*["']application\/ld\+json["']/i.test(m[1]));

if (runtimeScripts.length !== 1) fail(`index.html: expected exactly 1 runtime <script>, found ${runtimeScripts.length}`);
const js = runtimeScripts.map(m => m[2]).join('\n');
if (runtimeScripts.some(m => /\bsrc\s*=/i.test(m[1]))) fail('index.html: runtime <script> must be inline (no src)');
if (ldScripts.length !== 1) fail(`index.html: expected 1 JSON-LD <script>, found ${ldScripts.length}`);
try {
  new vm.Script(js, { filename: 'index.html#inline-script' });
} catch (e) {
  fail(`index.html: inline script has a syntax error: ${e.message}`);
}

if (/<script\b[^>]*\bsrc\s*=/i.test(html)) fail('index.html: external <script src> found');
if (/<link\b[^>]*\brel\s*=\s*["']?stylesheet/i.test(html)) fail('index.html: external stylesheet <link> found');
if (/<link\b(?![^>]*\brel\s*=\s*["']?(?:canonical|icon)\b)[^>]*\bhref\s*=\s*["']https?:/i.test(html)) fail('index.html: external <link href> found (only canonical + icon are allowed)');
if (/<img\b/i.test(html)) fail('index.html: <img> tags are not allowed — previews are real HTML/CSS');
if (/<(iframe|video|audio|source|embed|object)\b/i.test(html)) fail('index.html: embedded media tags are not allowed');
if (/@import\b/i.test(html)) fail('index.html: CSS @import is not allowed');
if (/@font-face\b/i.test(html)) fail('index.html: @font-face is not allowed');
if (/url\(\s*["']?(?:https?:)?\/\//i.test(html)) fail('index.html: remote CSS url(...) reference found');
if (/\b(?:src|poster)\s*=\s*["']https?:/i.test(html)) fail('index.html: remote src/poster attribute found');

// No runtime network calls from the inline script.
const networkPatterns = [
  [/\bfetch\s*\(/, 'fetch()'],
  [/\bXMLHttpRequest\b/, 'XMLHttpRequest'],
  [/\bnew\s+WebSocket\b/, 'WebSocket'],
  [/\bEventSource\b/, 'EventSource'],
  [/\bsendBeacon\b/, 'sendBeacon'],
  [/\bimport\s*\(/, 'dynamic import()'],
  [/\bimportScripts\b/, 'importScripts'],
];
for (const [re, name] of networkPatterns) if (re.test(js)) fail(`index.html: runtime script uses ${name} — the page must stay zero-network`);

// Required meta.
const metas = {
  'charset': /<meta\s+charset=["']?utf-8/i,
  'viewport': /<meta\s+name=["']viewport["']\s+content=["'][^"']*width=device-width/i,
  'description': /<meta\s+name=["']description["']\s+content=["'][^"']{60,}/i,
  'theme-color': /<meta\s+name=["']theme-color["']\s+content=["']#[0-9a-f]{6}["']/i,
  'og:title': /<meta\s+property=["']og:title["']\s+content=["'][^"']{10,}/i,
  'og:description': /<meta\s+property=["']og:description["']\s+content=["'][^"']{40,}/i,
  'og:url': new RegExp(`<meta\\s+property=["']og:url["']\\s+content=["']${SITE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'),
  'og:image': new RegExp(`<meta\\s+property=["']og:image["']\\s+content=["']https://madara896\\.github\\.io/godform/docs/og\\.png["']`, 'i'),
  'og:image:width': /<meta\s+property=["']og:image:width["']\s+content=["']1200["']/i,
  'og:image:height': /<meta\s+property=["']og:image:height["']\s+content=["']630["']/i,
  'twitter:card': /<meta\s+name=["']twitter:card["']\s+content=["']summary_large_image["']/i,
  'twitter:image': /<meta\s+name=["']twitter:image["']\s+content=["']https:\/\/madara896\.github\.io\/godform\/docs\/og\.png["']/i,
  'canonical': new RegExp(`<link\\s+rel=["']canonical["']\\s+href=["']${SITE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'),
};
for (const [name, re] of Object.entries(metas)) if (!re.test(html)) fail(`index.html: missing or malformed ${name} meta tag`);

// JSON-LD.
if (ldScripts.length === 1) {
  try {
    const ld = JSON.parse(ldScripts[0][2]);
    if (ld['@type'] !== 'WebSite') fail('JSON-LD: @type should be "WebSite"');
    if (ld.url !== SITE) fail(`JSON-LD: url should be ${SITE}`);
    if (ld.license !== 'https://opensource.org/license/mit') fail('JSON-LD: license should point at MIT');
  } catch (e) {
    fail(`JSON-LD is not valid JSON: ${e.message}`);
  }
}

// Wire-up: every literal $('id') / getElementById('id') must exist in the markup.
const markupIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const wantedIds = new Set();
for (const m of js.matchAll(/\$\(\s*'([A-Za-z][\w-]*)'\s*\)/g)) wantedIds.add(m[1]);
for (const m of js.matchAll(/getElementById\(\s*'([A-Za-z][\w-]*)'\s*\)/g)) wantedIds.add(m[1]);
for (const id of wantedIds) if (!markupIds.has(id)) fail(`index.html: script references #${id}, but no element has id="${id}"`);
if (markupIds.size < 20) fail(`index.html: expected the full page markup, found only ${markupIds.size} ids`);

// Icons: every #i-* reference resolves to a <symbol>.
const symbols = new Set([...html.matchAll(/<symbol\s+id="(i-[\w-]+)"/g)].map(m => m[1]));
const usedIcons = new Set([...html.matchAll(/#(i-[\w-]+)/g)].map(m => m[1]));
for (const icon of usedIcons) if (!symbols.has(icon)) fail(`index.html: icon #${icon} is used but has no <symbol id="${icon}">`);
for (const sym of symbols) if (!usedIcons.has(sym)) warn(`index.html: symbol #${sym} is defined but never used`);

// Anchors / scripts must not sneak in inline event handlers.
if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) fail('index.html: inline on* event handler attribute found');

/* ------------------------------------------------------------------ */
/* 4. Repo packaging (only when validating the repo's own index.html)  */
/* ------------------------------------------------------------------ */
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function read(rel) { try { return fs.readFileSync(path.join(root, rel), 'utf8'); } catch { return ''; } }

if (checkingRepo) {
  const pkg = read('package.json');
  if (!pkg) fail('repo: package.json is missing');
  else { try { const p = JSON.parse(pkg); if (p.license !== 'MIT') fail('repo: package.json license should be MIT'); } catch (e) { fail('repo: package.json is not valid JSON'); } }

  const license = read('LICENSE');
  if (!license) fail('repo: LICENSE is missing');
  else if (!/MIT License/.test(license) || !/Copyright \(c\) \d{4}/.test(license)) fail('repo: LICENSE should be the MIT license text');

  for (const f of ['README.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'CHANGELOG.md', 'ROADMAP.md', 'robots.txt', 'sitemap.xml', '.nojekyll', '.github/workflows/ci.yml', '.github/pull_request_template.md', 'docs/LAUNCH.md', 'docs/og.png']) {
    if (!exists(f)) fail(`repo: ${f} is missing`);
  }
  const readme = read('README.md');
  if (readme && !readme.includes('docs/screenshot-desktop.png')) fail('repo: README.md should embed docs/screenshot-desktop.png');
  if (readme && !/MIT/.test(readme)) fail('repo: README.md should mention the MIT license');
  const sitemap = read('sitemap.xml');
  if (sitemap && !sitemap.includes(`<loc>${SITE}</loc>`)) fail(`repo: sitemap.xml should list ${SITE}`);
  const robots = read('robots.txt');
  if (robots && !robots.includes('Sitemap: ' + SITE + 'sitemap.xml')) fail('repo: robots.txt should point at the sitemap');
  const ci = read('.github/workflows/ci.yml');
  if (ci && !ci.includes('validate-styles.mjs')) fail('repo: CI workflow should run scripts/validate-styles.mjs');

  // OG image: PNG signature + IHDR dimensions.
  const ogPath = path.join(root, 'docs/og.png');
  if (fs.existsSync(ogPath)) {
    const buf = fs.readFileSync(ogPath);
    const sig = buf.subarray(0, 8).toString('hex');
    if (sig !== '89504e470d0a1a0a') fail('repo: docs/og.png is not a PNG file');
    else {
      const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
      if (w !== EXPECTED.ogWidth || h !== EXPECTED.ogHeight) fail(`repo: docs/og.png must be ${EXPECTED.ogWidth}x${EXPECTED.ogHeight}, got ${w}x${h}`);
      if (buf.length > 1_000_000) warn(`repo: docs/og.png is ${(buf.length / 1024).toFixed(0)} KB — aim for under 1 MB so social crawlers fetch it fast`);
    }
  }
  for (const shot of ['docs/screenshot-desktop.png', 'docs/screenshot-modal.png', 'docs/screenshot-mobile.png']) {
    const p = path.join(root, shot);
    if (!fs.existsSync(p)) fail(`repo: ${shot} is missing`);
    else if (fs.readFileSync(p).subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') fail(`repo: ${shot} is not a PNG file`);
  }
}

/* ------------------------------------------------------------------ */
/* 5. Report                                                           */
/* ------------------------------------------------------------------ */
if (!quiet) {
  console.log('Godform validation');
  console.log(`  file        ${path.relative(root, htmlPath).replace(/\\/g, '/')} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
  console.log(`  catalogue   ${STYLES.length} styles · ${categories.length} categories · ${templates.length} templates · ${EXPECTED.palette}-colour palettes · ${STYLES.filter(s => str(s.prompt)).length} prompts`);
  console.log(`  records     every id unique · every prompt complete · every template wired`);
  console.log(`  categories  ${Object.entries(categoryCounts).map(([c, n]) => `${c} ${n}`).join(' · ')}`);
  console.log(`  templates   ${Object.entries(tplCounts).map(([t, n]) => `${t} ${n}`).join(' · ')}`);
  console.log(`  wiring      ${wantedIds.size} element ids · ${usedIcons.size} icon references · ${scripts.length} script blocks`);
  if (checkingRepo) console.log('  packaging   LICENSE · README · docs/og.png · docs/screenshots · robots.txt · sitemap.xml · CI');
  console.log('');
}
for (const w of warnings) console.log(`  warn  ${w}`);
if (errors.length) {
  for (const e of errors) console.log(`  FAIL  ${e}`);
  console.log(`\n✗ ${errors.length} error${errors.length === 1 ? '' : 's'}${warnings.length ? `, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}` : ''}`);
  process.exit(1);
} else {
  console.log(`✓ Godform is valid — ${STYLES.length} styles, ${templates.length} templates, zero external assets${warnings.length ? `, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}` : ''}.`);
  process.exit(0);
}
