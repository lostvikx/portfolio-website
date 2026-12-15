---
name: vikOS Portfolio
description: "A 1990s desktop-OS portfolio — deep-green frame, cream desktop, hard-bordered windows, pixel type."
colors:
  frame-green: "#233c2f"
  frame-dot: "#31523f"
  menu-cream: "#dcd4be"
  desktop-cream: "#ece4cf"
  window-cream: "#efe8d2"
  paper: "#f4efe0"
  ink: "#191713"
  hard-shadow: "#8f8a76"
  label-chip: "#5f5b4f"
  signal-red: "#b33a2b"
  gold: "#e0aa3e"
  white: "#ffffff"
  meta-grey: "#454138"
  footer-hover: "#7a2013"
typography:
  display:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "clamp(2.7rem, 6vw, 4.1rem)"
    fontWeight: 400
    lineHeight: 1.05
  headline:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "clamp(2rem, 4vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.05
  clock:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body-bold:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.55
  window-title:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  case-display:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "clamp(2.4rem, 5vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.05
  page-display:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "clamp(2.4rem, 5vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.05
  subsection:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1.05
  specs-title:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1.05
  nav-link:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.55
  featured-name:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "1.08rem"
    fontWeight: 700
    lineHeight: 1.55
  body-sm:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.99rem"
    fontWeight: 400
    lineHeight: 1.55
  body-xs:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.25
  button-small-text:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.92rem"
    fontWeight: 700
    lineHeight: 1.3
  demo-state:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1.3
  meta:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.3
  badge:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.3
  lede:
    fontFamily: "Ubuntu Mono, ui-monospace, Courier New, monospace"
    fontSize: "1.16rem"
    fontWeight: 400
    lineHeight: 1.55
  clock-sm:
    fontFamily: "VT323, Courier New, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  square: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "36px"
components:
  button-primary:
    backgroundColor: "{colors.frame-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "8px 16px"
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 16px"
  button-small:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "5px 11px"
  window:
    backgroundColor: "{colors.window-cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
  badge-category:
    backgroundColor: "{colors.frame-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
  badge-year:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
---

# Design System: vikOS Portfolio

## Overview

**Creative North Star: "The Little Desktop OS"**

The whole site is one fictional 1990s desktop operating system, vikOS: a deep-green sparkle frame holds a cream desktop where every section — welcome, projects, about, contact, each case study — is a bordered application window with a title bar, a close box, and a hard offset shadow. The metaphor is the identity; the content stays plainly readable underneath it.

The world is pinned by the owner's approved spec and reference image (`docs/90s_christmas_ui.png`): carry over the OS chrome, palette, pixel type, and hard-shadow window language; carry over none of the reference's seasonal content, branding, photography, or assets. Recruiter comprehension always outranks decoration — every window has a plain-URL page equivalent and works without JavaScript.

**Key Characteristics:**

- Deep-green pixel-dot frame around a cream desktop; sticky cream menu bar with a live clock
- Every surface is a square-cornered window: 2px ink border, hard offset shadow, title bar with icon, name, rules, and close box
- Original 16×16 pixel icons (crisp-edged SVG) with grey label chips on the desktop icon rail
- Pixel display type (VT323) for names and headings; Ubuntu Mono for all body text and controls
- Red and gold appear only as small accents: focus rings, hover states, year badges, icon details

## Colors

A field-and-paper palette: dark green carries the frame, warm creams carry every working surface, near-black ink draws every border, and red/gold only punctuate.

### Primary

- **Frame Green** (#233c2f): The outer page frame and dark buttons — the one saturated field, present on every screen as the containing border.
- **Signal Red** (#b33a2b): Reserved for focus rings, hover inversions, and unavailable-demo state. Never a background field.
- **Gold** (#e0aa3e): Year badges and button hover. Small-area accent only.

### Neutral

- **Menu Cream** (#dcd4be): Menu bar, title bars, and note boxes — the "chrome" cream, one step darker than the desktop.
- **Desktop Cream** (#ece4cf): The desktop canvas behind the windows.
- **Window Cream** (#efe8d2): Window bodies.
- **Paper** (#f4efe0): Cards, buttons, inputs — the lightest surface.
- **Ink** (#191713): All borders, text, and button shadows.
- **Hard Shadow** (#8f8a76): The grey offset shadow cast by windows and cards onto the desktop.
- **Label Chip** (#5f5b4f): Desktop-icon labels, with white text.

### Named Rules

**The Frame Rule.** The green frame is the site's constant border; content never breaks out of the desktop, and the frame pattern is pixel dots only — no seasonal imagery anywhere.

## Typography

**Display Font:** VT323 — a pixel bitmap face, used for the wordmark, clock, window titles, and every heading. It must be set large (its glyphs run small) and is never used for body copy.
**Body Font:** Ubuntu Mono (400/700, self-hosted WOFF2) — the OS's terminal voice; carries all paragraphs, labels, buttons, and metadata.

### Hierarchy

- **Display** (VT323, clamp 2.7–4.1rem, line-height 1.05): The owner's name on the landing window.
- **Headline** (VT323, clamp 2–2.8rem): Section headings inside windows.
- **Title** (VT323, 1.75rem): Project names on cards.
- **Clock** (VT323, 1.45rem, tabular nums): Live menu-bar time.
- **Body** (Ubuntu Mono 400, 17px/1.55): Paragraphs, measure capped at 62–68ch.
- **Label** (Ubuntu Mono 700, 0.85–0.95rem): Badges, icon chips, meta labels.

## Layout

One centred desktop column (max-width 1240px) inside the green frame (page padding clamp(10px, 2.6vw, 30px)). The sticky menu bar spans the desktop top. On the landing page the hero is a 118px icon rail beside the welcome window; below it, windows stack full-width with clamp(22px, 4vw, 44px) separation. Project grids use `repeat(auto-fill, minmax(288px, 1fr))` with 24px gaps. Breakpoints: at 920px the hero stacks and the icon rail becomes a wrapping row; at 600px the menu bar compacts, the meta table narrows, and shadows step down. Windows are never the only path to content — the grid, anchors, and URLs carry the same information.

## Elevation & Depth

Flat-color layering with one structural shadow device: the hard offset shadow, which belongs to this pinned retro-OS world. No blur, no glass, no gradients as decoration.

**Shadow Vocabulary:**

- Window shadow (`6px 6px 0 #8f8a76`): every application window on the desktop.
- Card shadow (`4px 4px 0 #8f8a76`, growing to 6px on hover with a −2px lift): project cards.
- Button shadow (`3px 3px 0 #191713`, shrinking to 1px with a 2px press on active): all buttons — the press is the feedback.
- Desktop drop shadow (`8px 8px 0 rgba(0,0,0,0.35)`): the whole desktop against the green frame.

## Shapes

Zero border radius everywhere — windows, cards, buttons, badges, and inputs are square, as befits 1992 window chrome. Borders are a uniform 2px solid ink; hairlines (1px) appear only inside tables and lists. Pixel icons are authored 16×16 grids rendered as crisp-edged SVG rects.

## Components

**Menu Bar.** Sticky cream bar: pixel wordmark with star icon, text nav (hover inverts to ink-on-paper), and the live VT323 clock right-aligned. **Window.** Title bar (icon, pixel title, triple-rule stretch, square close box that collapses the body), cream body, hard shadow; the welcome window is draggable on fine pointers as garnish only.

**Buttons.** Square, 2px ink border, hard ink shadow, press-on-active. Primary is frame-green with paper text (hover turns the text gold); default is paper (hover turns gold). Small variant for card actions. Filter buttons show state via `aria-pressed` inversion.

**Badges.** 2px-bordered chips: category (green/paper), year (gold/ink; older years drop to cream), live-demo (paper). **Project Cards.** Paper surface, category icon, badge row, pixel title linking to the case study, blurb, mono meta line (languages · updated), and Read case study / Live demo / Code actions. Unavailable demos render as red text state, never a dead button.

**Case Hero.** Framed README screenshot at the top of a case study: 2px ink border, card hard shadow, paper background, natural aspect ratio (explicit width/height, lazy-loaded). Small sources (under 400px wide) display at intrinsic width, centered, never upscaled. Projects without a README image get the fallback tile instead: menu-cream field with the enlarged category pixel icon, decorative (`aria-hidden`). One hero per project maximum; grids and cards never carry photos.

**Inputs & Search.** Paper field, 2px border, mono text; filtering is progressive enhancement — all cards are visible without JavaScript.

**Desktop Icon.** 52px pixel icon over a `label-chip` grey label with white text; hover paints the label signal-red. Labels are real links with text, never icon-only targets.

## Do's and Don'ts

### Do:

- **Do** keep every surface inside the frame-and-desktop structure with square corners and 2px ink borders.
- **Do** set display type in VT323 at the recorded sizes and body text in Ubuntu Mono at 17px/1.55.
- **Do** give every window a plain-URL equivalent and keep content readable with JavaScript disabled.
- **Do** reserve signal-red for focus, hover, and unavailable states, and gold for year badges and button hover.
- **Do** draw any new icon as an original 16×16 pixel map in the existing palette.

### Don't:

- **Don't** add border radius, soft/blurred shadows, glass effects, or gradient washes — none exist in this world.
- **Don't** copy the reference image's artwork, photography, branding, or seasonal content; the metaphor transfers, the assets do not.
- **Don't** use VT323 below the recorded label sizes or for body copy — it becomes illegible.
- **Don't** hide content behind dragging, canvas icons, or JavaScript-only rendering.
- **Don't** invent project metrics or demo links; availability follows the verified data in `src/_data/projects.json`.
