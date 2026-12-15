# vikOS — Portfolio of Vikram S. Negi

A portfolio website for [Vikram S. Negi](https://github.com/lostvikx) (`lostvikx`), styled as a fictional 1990s desktop OS: deep-green frame, cream desktop, application windows, original pixel icons, and a live menu-bar clock. It showcases 17 GitHub projects, each with a factual case-study page.

Built with [Eleventy](https://www.11ty.dev/) (static, no framework runtime), hosted on GitHub Pages. Spec: [`specs/2026-12-15-portfolio-website-design.md`](specs/2026-12-15-portfolio-website-design.md). Design system: [`DESIGN.md`](DESIGN.md). Product truth: [`PRODUCT.md`](PRODUCT.md).

## Run locally

Requires Node.js (developed on Node 26):

```bash
npm install
npm start        # dev server with live reload (Eleventy --serve)
```

## Build

```bash
npm run build    # output to dist/ (paths relative to root)
```

### GitHub Pages (sub-path) build

Deploys under `https://lostvikx.github.io/portfolio-website/`, so asset and page URLs are prefixed with the repo name:

```bash
npm run build:pages   # eleventy --pathprefix=/portfolio-website/
```

All internal URLs in templates go through Eleventy's `| url` filter, which is what makes the sub-path build work. Never hardcode `href="/..."` without the filter.

### Deploying

A GitHub Actions workflow is committed at [`.github/workflows/pages.yml`](.github/workflows/pages.yml): on push to `main` it installs dependencies, runs `npm run build:pages`, uploads `dist/` as the Pages artifact, and deploys.

To go live:

1. `git init` this folder, commit, and push to a GitHub repo named `portfolio-website` under the `lostvikx` account (default branch `main`).
2. In the repo settings → Pages → Source: **GitHub Actions**.
3. Push to `main` (or run the workflow manually) — the site will be live at `https://lostvikx.github.io/portfolio-website/`.

Note: the default `npm run build` output uses root-absolute URLs and will break if uploaded as-is to the `/portfolio-website/` sub-path — always deploy the `build:pages` output, which is what the workflow does.

## Project structure

```
src/
  _data/
    projects.json     ← THE project list: one entry per project (see below)
    site.json         ← owner name, email, GitHub/X/blog/résumé links
    categories.json   ← ai / web / games / tooling / blog labels
    stats.js          ← computed counts (total projects, live demos) used in copy
  _includes/
    base.njk          ← frame, menu bar (live clock), footer, CSS/JS wiring
    window-bar.njk    ← OS window title bar (icon, title, rules, close box)
    project-card.njk  ← project card used on landing + projects index
  index.njk           ← landing: desktop icon rail, welcome window, featured, all projects, about, contact
  projects/
    index.njk         ← /projects/ — all projects, filterable + searchable
    project.njk       ← case-study template (one page per project, paginated over projects.json)
  css/style.css       ← the whole vikOS design system (tokens at the top)
  js/main.js          ← clock, filters/search, window collapse/drag (progressive enhancement)
  assets/
    fonts/            ← self-hosted VT323 + Ubuntu Mono (woff2, fetched via impeccable font-fetch)
    icons/            ← original 16×16 pixel icons as crisp-edged SVG (star, folder, gamepad, chip, globe, terminal, book, film, camera, chart, user, doc, envelope)
    projects/         ← per-project hero images for case studies (optimized copies of README screenshots)
docs/
  links.txt           ← canonical list of the 17 repo URLs
  90s_christmas_ui.png← theme reference image (metaphor only — no assets copied from it)
specs/                ← approved design spec
```

## Adding or updating a project

Projects are data-driven. To add one:

1. Append an entry to `src/_data/projects.json` (keep featured/newest entries toward the top — order is display order). Required fields:

   | Field | Meaning |
   |---|---|
   | `slug` | URL segment: `/projects/<slug>/` (e.g. `twideo`) |
   | `title` | Display title (HTML allowed) |
   | `repo` | `owner/name`, e.g. `lostvikx/twideo` — the Code button links here |
   | `category` | One of `ai`, `web`, `games`, `tooling`, `blog` |
   | `icon` | A filename stem from `src/assets/icons/` (without `.svg`) |
   | `featured` | `true` to appear in the landing "Featured right now" list |
   | `blurb` | One–two sentence card summary |
   | `what` / `why` | Case-study paragraphs |
   | `how` | Array of bullet strings: how it was built |
   | `stack` | Array of technologies (shown in the meta table) |
   | `languages` | Array of languages (card meta line) |
   | `updated` / `year` | e.g. `"Dec 2026"` / `2026` — drives the year badge |
   | `demo` | `{ "url": "...", "status": "live" }`, or `{ "url": "...", "status": "unavailable", "note": "..." }`, or `null` |
   | `license` | SPDX id or `null` |
   | `note` | Optional honest caveat shown in the "Good to know" box |
   | `image` | Optional hero for the case study: `{ "src": "/assets/projects/<slug>.webp", "alt": "...", "width": 1200, "height": 675 }`. Omit when the repo README has no suitable image; the template then shows a pixel-icon fallback tile. |

2. **Hero image (optional):** if the repo README contains a representative screenshot, download it to `src/assets/projects/<slug>.<ext>`, resize to max 1200px wide and save as WebP (quality ~82; keep diagrams as PNG if text stays sharpest). Never hotlink. Use the README's own alt text (trimmed) as `alt`, and record the final pixel dimensions in `width`/`height`. Animated GIFs: use a representative still frame unless the optimized animation stays small.

3. **Verify before writing copy:** read the repo's README and check the demo URL actually responds. Only set `demo.status` to `"live"` for a URL verified HTTP 200 at build time. Unverified/unreachable demos use `"unavailable"` (card shows a red "Demo unavailable" state; the case-study note explains).
4. Run `npm run build` and confirm `/projects/<slug>/` appears. Project and live-demo counts in copy are computed by `src/_data/stats.js` from `projects.json`, so they update automatically; do not hardcode them.

**Content rule (from the spec):** case-study claims must trace to the repo README/API metadata. No invented metrics, users, or outcomes.

## Design notes

- **World:** "The Little Desktop OS" — see `DESIGN.md` for tokens, components, and do's/don'ts. Palette sampled from the reference image: frame green `#233c2f`, menu cream `#dcd4be`, paper `#f4efe0`, ink `#191713`, signal red `#b33a2b`, gold `#e0aa3e`.
- **Type:** VT323 (display/clock/headings, self-hosted) + Ubuntu Mono (body) — no CDN fonts at runtime.
- **Accessibility:** content-complete without JavaScript; plain URLs for every window; AA contrast; visible dashed focus; `prefers-reduced-motion` honoured (no transforms/animations); mobile (≤920px / ≤600px) collapses the desktop metaphor into a stacked layout.
- **Honest states at last verification (Dec 2026):** live demos — Twideo, Neon Breakout, Guess the Word, personal blog, Movie Grid, Workshop ML in Production. Unavailable demo — Anime Finder (Streamlit deployment redirects to an authorisation page; presented code-first). Render free-tier demos may take a while to wake on first load.

## Verification performed at build time

- `npm run build` clean (19 pages: landing, `/projects/`, 17 case studies); `npm run build:pages` sub-path build checked (all URLs correctly prefixed). Deployment is wired via `.github/workflows/pages.yml` (runs `build:pages` on push to `main`).
- Independent finish review (FIX verdict) addressed: mobile meta-table/window-title/grid overflow, per-project `<title>`/meta description via `eleventyComputed`, JS-gated window/filter controls, language filter on `/projects/`, skip link, footer hover contrast, demo count (six live), newest-first ordering, and the `.dotfiles` case-study slug renamed to `dotfiles` (the repo name is unchanged) so the URL has no leading-dot segment.
- Internal link crawl over `dist/`: zero broken internal links; every case study has its code link.
- Demo URLs re-checked with `curl` (statuses above).
- Desktop (1440×900) and mobile (390×844) screenshots inspected (`impeccable shot`); `impeccable detect` returned no findings.
- Post-launch update (same day): all em dashes removed from rendered site copy (verified zero in `src/` and built HTML); project/demo counts computed via `src/_data/stats.js` (no hardcoded totals in templates); hero images added to 9 case studies from repo READMEs (downloaded, resized to ≤1200px, WebP; the breakout GIF's optimized animation ballooned past 600 KB so a representative still frame is used). The other 8 case studies show a pixel-icon fallback tile. Full hero set: ~334 KB.

## License

MIT — see `package.json`. Project content (READMEs' facts) remains the author's under each repo's own license.
