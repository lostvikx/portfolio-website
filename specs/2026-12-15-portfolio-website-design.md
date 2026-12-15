# Portfolio Website — Design Spec

**Status:** Approved plan (confirmed by owner, 2026-12-15)
**Owner:** Vikram S. Negi (`lostvikx`)
**Canonical project list:** `docs/links.txt` (17 GitHub repos)
**Theme reference:** `docs/90s_christmas_ui.png`

## 1. Intent and goal

Build a portfolio website showcasing the 17 projects in `docs/links.txt`.

Primary audience is **recruiters / employers**. A visitor landing on the site should, within seconds and at most two clicks, be able to:

1. See who Vikram is and what he is good at.
2. Open a live demo or read a project's case study.
3. Download the résumé.
4. Make contact by email.

Secondary audiences (peers, open-source community, curious visitors) must not be able to break the primary recruiter read.

"Unreasonably ambitious" applies to craft — typography, motion, coherence, and detail. It does not mean feature bloat, novel infrastructure, or a heavy runtime.

## 2. Verified context

Facts below were verified against the GitHub API, the live blog, and local files on 2026-12-15. Re-verify demo availability and repo metadata at build time; do not treat this spec as a substitute for reading each repo.

- Identity: **Vikram S. Negi**, Mumbai, India. GitHub bio: *"I'm just a guy learning the beauty of computers."*
- Data-science degree in progress (corroborated by IIT Madras course projects in the list: `se-project`, `mad-2-project`).
- Interests corroborated by the existing blog: Linux, AI, programming, retro games, anime.
- Existing contact surface:
  - Email: `vikram.s.negi@proton.me`
  - GitHub: `https://github.com/lostvikx`
  - X: `https://x.com/lostvikx`
  - Résumé: hosted on the existing blog at `https://lostvikx.github.io/personal-blog/assets/resume.pdf`
- Existing web presence: Eleventy blog at `https://lostvikx.github.io/personal-blog/`; demos on GitHub Pages (`twideo`, `breakout-game`, `guess-the-word`).
- GitHub profile has 56 public repositories; `docs/links.txt` is a curated subset of 17. All 17 appear on the site; none are silently dropped.
- Metadata is thin for most repos (few topics, 0–3 stars). GitHub's "primary language" is misleading for some repos (e.g. `.dotfiles` reports TypeScript but also contains Lua, GLSL, Shell, and Vim Script). Use actual repo contents, not the headline language alone.
- Demo verification status at spec time:
  - Verified HTTP 200: `https://lostvikx.github.io/twideo/`, `https://lostvikx.github.io/breakout-game/`, `https://lostvikx.github.io/guess-the-word/`, `https://movie-grid-hyb8.onrender.com/`
  - Unconfirmed (timed out / redirect loop on cold fetch): `workshop-ml-production` (Render), `anime-finder` (Streamlit). Link these as live demos only after confirming they respond; otherwise present them code-first with an honest note.
- Local tooling available: Node 26, npm 12, Bun 1.4.5, Python 3.14. No pnpm.
- The repository is not yet a git repository. The `impeccable` frontend-design skill is installed under `.agents/skills/impeccable/` and may be used for design passes; it adds no runtime dependency by itself.

### Project inventory (from `docs/links.txt`, verified 2026-12-15)

| Repo | Primary language(s) | Live demo (`homepage`) | Last push |
|---|---|---|---|
| `scripts` | Python, Shell | — | 2026-12 |
| `.dotfiles` | GLSL, Lua, Python, Shell, TypeScript, Vim Script | — | 2026-12 |
| `scam-call-analysis` | Python | — | 2026-12 |
| `twideo` | CSS, HTML, JavaScript | `lostvikx.github.io/twideo/` | 2026-12 |
| `breakout-game` | HTML, TypeScript | `lostvikx.github.io/breakout-game/` | 2026-12 |
| `personal-blog` | CSS, HTML, JavaScript, Nunjucks, Shell | `lostvikx.github.io/personal-blog/` | 2026-10 |
| `se-project` | CSS, HTML, JavaScript, Python, TypeScript | — | 2026-12 |
| `workshop-ml-production` | CSS, HTML, JavaScript, Python | `workshop-ml-production.onrender.com/` (unconfirmed) | 2026-12 |
| `movie-grid` | CSS, Dockerfile, HTML, Python, TypeScript | `movie-grid-hyb8.onrender.com/` | 2026-12 |
| `naive-rag` | Python | — | 2026-03 |
| `opencv-bootcamp` | Python | — | 2026-02 |
| `img-classification-game` | CSS, HTML, JavaScript | — | 2026-02 |
| `anime-finder` | Python, Shell | `anime-finder.streamlit.app` (unconfirmed) | 2026-01 |
| `llm-autolysis` | Python | — | 2025-05 |
| `mad-2-project` | HTML, JavaScript, Python, Vue | — | 2024-12 |
| `guess-the-word` | CSS, HTML, JavaScript, Python | `lostvikx.github.io/guess-the-word/` | 2022-04 |
| `reddisyte` | Python | — | 2022-08 |

## 3. Goals, non-goals, anti-goals

### Goals

- Every one of the 17 projects has a case-study page whose factual claims trace to its repo (README and/or GitHub API metadata), read *before* any copy is written.
- Recruiter path (résumé, email, GitHub) reachable in ≤2 clicks from the landing page.
- A distinctive, coherent retro-OS visual identity (Section 4) that never obscures content or fails accessibility.
- Static deployment on GitHub Pages that a fresh clone can rebuild from the README alone.

### Non-goals

- No blog (one already exists — link to it, do not duplicate it).
- No CMS, admin, accounts, or database.
- No contact-form backend; `mailto:` plus résumé is the conversion path.
- No visitor analytics requirement.
- No screenshots per project unless a source already exists in the repo (capturing 17 visuals is out of scope for v1).

### Anti-goals (failure even if it "works")

- Invented metrics, users, testimonials, employer names, or "production" claims for repos that do not support them.
- A desktop metaphor that hides content behind drag-only or JS-only interactions.
- Christmas/seasonal content (see Section 4) or copied assets from the reference image.
- Visual regression: 2026 work presented as equal in weight to 2022 work.

## 4. Theme: reference translation

The reference (`docs/90s_christmas_ui.png`, 1504×1128) depicts a fictional 1992 desktop OS, `holidayOS`. Carry over its design language; do not copy its content or assets.

### Carry over

| Reference element | Portfolio adaptation |
|---|---|
| Dark-green patterned outer frame (sampled ≈ `#233c2f`) containing an inset desktop | Deep-green page frame with a subtle generic pixel-sparkle pattern (not snowflakes), containing a cream "desktop" |
| Cream menu bar (sampled ≈ `#dcd4be`): OS name, menus, date/time readout | `vikOS` menu bar: wordmark, Projects / About / Blog / Contact, and a **real live clock** (working time, not the reference's frozen 1992 date) |
| Faded, low-contrast photographic desktop backdrop on aged paper (cream ≈ `#e7e2d4`) | Cream desktop surface with subtle paper grain and a faint backdrop treatment at very low contrast; content must remain AA-readable over it |
| Pixel-art desktop icons with grey label chips | **Original** pixel-style icons (folder, terminal, gamepad, document, envelope) built for this site: About, Projects, Résumé, Blog, Email/GitHub. No assets traced or copied from the reference image. |
| Modal window: title bar, close box, 1px black border, hard offset shadow; pixel-bold headline; monospace body; CTA button with hard shadow | The core component system: welcome window, project windows, about window. Hard offset shadows and 1px borders throughout; no soft blur shadows as the primary elevation |
| Pixel display type for headings/logo/clock; monospace for body/labels | Same pairing: a pixel/display face for headings and the clock, a clean monospace for body, labels, and metadata |

Approximate palette (sampled from the reference, to be refined as design tokens): frame green `#233c2f`, menu-bar cream `#dcd4be`, desktop/modal cream `#e7e2d4`, near-black borders, muted grey label chips, red/gold reserved for small pixel-icon accents.

The OS name `vikOS` is a proposal in the approved plan and may be renamed by the owner at build time.

### Explicitly dropped

- All Christmas/seasonal content: holiday copy, trees, snowflakes, the hidden-tree hunt mechanic, and the reference's photo.
- The reference's branding, copy, and any pixel art from the image itself.

The theme is the metaphor and the visual language — a year-round portfolio, not a seasonal piece.

## 5. Site structure

1. **Landing = the desktop.** Menu bar across the top; icon rail on the left (About, Projects, Résumé, Blog); a central welcome window containing a one-line identity statement, the strongest/active projects with demo links, and persistent résumé + email calls to action. Contact shortcuts may also appear as bottom-right desktop icons, mirroring the reference layout.
2. **Projects index.** All 17 projects from `docs/links.txt`, filterable at minimum by type (AI/ML, web, games, tooling) and language. Recency is signalled honestly: recent (2026) work carries more visual weight than older (2022) work.
3. **Case study per project (all 17).** Depth proportional to substance — a small bootcamp repo gets a tight page, not padded filler. Each case study contains:
   - What it is, in one or two honest sentences.
   - Why it exists / what problem it addresses, per the repo README.
   - How it is built: real stack and languages from the repo.
   - What a visitor can do with it: live-demo link only where verified; otherwise code-first.
   - Code link (always).
   - Any notable constraint stated plainly (e.g. slow/cold demo hosting, prototype status).
4. **Icons path.** Icon labels in a nav block for keyboard/touch, with About, Projects, Résumé, Blog, Email/GitHub as the desktop icons. Canvas icons are decorative/permitted duplicates; no content exists only as a canvas icon.

## 6. Interaction model

- On desktop widths, case studies and sections open **as windows** in the OS metaphor. Windows may be closable and optionally movable as garnish.
- Every window has a **plain-URL page equivalent**. Case-study URLs are shareable and indexable. Nothing essential depends on dragging or on JavaScript.
- Content is fully readable with JavaScript disabled.
- **Mobile collapses the metaphor:** the icon rail becomes a grid/list, windows become stacked full-width pages/cards, and the menu bar condenses. The desktop metaphor is a layer, never a trap.
- Motion: window open/close and hover effects are welcome but must respect `prefers-reduced-motion` (static rendering for those users), meet AA contrast inside the retro palette, and be fully keyboard-operable with visible focus states.

## 7. Technical constraints

- **Static site, GitHub Pages deployment**, correct under a project sub-path (e.g. `/portfolio-website/`). No assumed root domain; no custom domain unless the owner supplies one.
- No backend, database, accounts, or undisclosed tracking.
- Stack within those constraints (Astro, Eleventy, or vanilla are all acceptable candidates) is the builder's call, to be decided and recorded in the README at build start. Preference order given existing owner patterns: a low-build static approach matching the existing Eleventy blog and `github.io` demos, unless rich window interaction clearly justifies a framework.
- Keep the build boring: documented commands, no novel infrastructure. Ambition lives in design, motion, and copy.
- The `impeccable` skill under `.agents/skills/impeccable/` should be used for design passes during the build.

## 8. Content rules

- Read each repo's README and GitHub API metadata before writing its case study. Claims must be traceable to the repo.
- Where a repo has no demo, metrics, or users, say what it is; never fabricate impact.
- Known traps:
  - `.dotfiles`: reports TypeScript as headline language; the real story is a whole Linux system configuration (Lua, GLSL, Shell, Vim Script, Python).
  - `scripts`: Python + Shell utilities for the owner's Linux machine.
  - `workshop-ml-production` and `anime-finder`: demo links unconfirmed at spec time (Section 2).
- Identity copy uses only the verified facts in Section 2. No photo, employer, or credential that is not sourced.

## 9. Acceptance criteria

1. Site builds cleanly from a fresh clone using the documented command and deploys to GitHub Pages; all asset paths work under a project sub-path.
2. All 17 projects from `docs/links.txt` are present, each with a case-study page and a working code link; every demo link is either verified live at build time or explicitly denoted unverified/code-first.
3. Spot-checkable factual accuracy: case-study claims match each repo's README/API data; zero invented metrics, users, or outcomes.
4. Recruiter path works in ≤2 clicks from the landing page to: résumé (existing hosted PDF), email (`mailto:vikram.s.negi@proton.me`), and GitHub profile.
5. Accessibility and responsiveness: semantic HTML; AA contrast including the retro palette; visible focus states; full keyboard navigation; `prefers-reduced-motion` honoured; usable at mobile widths with the collapsed (non-desktop) layout.
6. Core content readable with JavaScript disabled; every window reachable via a plain URL.
7. A link-check pass over the built site (internal routes plus external code/demo links) is run and reported in the handover, naming the two known-slow demos (`workshop-ml-production`, `anime-finder`) explicitly.
8. `README.md` documents: how to run locally, how to add or update a project entry, the chosen stack and why, and how to deploy.

## 10. Deliverables and handover

- Site source in this repository, deployable to GitHub Pages as above.
- `README.md` per criterion 8.
- A short handover summary listing:
  - Stack chosen and why.
  - Which demo links were verified live, and which could not be.
  - Any repo whose README contradicted its GitHub metadata.
  - The link-check results.

## 11. Approaches considered (recorded for the builder)

- **Audience:** recruiters/employers chosen over clients/freelance, peers/community, and mixed-general. Consequence: credibility and proof first; playful styling serves, never leads.
- **Hosting/stack family:** GitHub Pages + static chosen over Vercel/Netlify and local-only. Matches the owner's existing blog and demos; least maintenance.
- **Project depth:** full case studies for all 17 chosen over curated cards alone, screenshots, and a featured-few-plus-archive split. Consequence: largest writing/verification load; mitigated by depth-proportional pages (Sections 3, 5).
- **Visual direction:** playful retro/game, refined by the reference image into the 1990s-desktop-OS metaphor (Section 4), chosen over terminal-inspired, minimal-editorial, and concept-mockup-first routes.
- **Rejected from the reference:** the Easter-egg hunt mechanic (delightful once, a liability for recruiters scanning fast) and all seasonal content.

## 12. Left to the builder

- Final stack choice within Section 7, recorded in the README.
- Exact design tokens (typefaces, final palette values) refined from Section 4's sampled starting points, subject to AA contrast.
- Whether windows are draggable on desktop (optional garnish), provided Section 6 holds.
- Final OS name if the owner renames `vikOS`.
- Per-project case-study copy, written from each repo at build time per Section 8.

## 13. Post-launch amendments (2026-12-15, owner-requested)

After the initial deploy, three changes were requested and implemented:

1. **No em dashes in rendered site copy.** All em dashes in `src/` (templates and `projects.json`) were rewritten per-string (parentheses, colons, commas, or full stops as grammar required; `<title>` and window-bar separators use `·`/`:`). Verified zero occurrences in source and built HTML.
2. **No hardcoded project counts.** `src/_data/stats.js` computes the total project count and live-demo count from `projects.json`; templates render those computed values everywhere a count appears, so adding projects needs no copy edits.
3. **README hero images on case studies.** For repos whose README contains an image, the single best screenshot is downloaded into `src/assets/projects/`, resized to at most 1200px wide, and encoded as WebP (diagrams may stay PNG; an animated GIF whose optimized form exceeded 600 KB is represented by a representative still frame). Alt text comes from the README. Case studies for repos without a README image show a pixel-icon fallback tile in the same hero slot. Cards and index pages are unchanged (no thumbnails), superseding the "no screenshots unless already available" non-goal in Section 3 for case-study heroes only. Follow-up: the Anime Finder Streamlit demo, initially flagged unavailable (Section 2) because it redirects through Streamlit's authorisation handshake, was subsequently verified reachable (HTTP 200 after the redirect, with cookies) and re-linked as a live demo at the owner's supplied URL. The hero images from point 3 were subsequently removed at the owner's request after local review (mixed source quality clashed with the OS chrome); case studies returned to the icon-headed design with no per-project imagery.
