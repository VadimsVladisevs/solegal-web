---
name: SO Legal
description: A quiet, letterhead-like one-page site for a small Riga law firm.
colors:
  brand: "#2D5703"
  brand-strong: "#1F3D02"
  brand-soft: "#3A6F05"
  tint: "#F2F5EC"
  surface: "#FFFFFF"
  surface-alt: "#F7F8F4"
  ink: "#111111"
  text: "#2A2A2A"
  muted: "#5B5B5B"
  line: "#D9DCD3"
  on-brand: "#FFFFFF"
  on-brand-muted: "#B9CFA0"
  photo-bg: "#E3E8DA"
  photo-fg: "#C6D1B6"
typography:
  display:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.5455rem + 2.2727vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 1.3977rem + 1.1364vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  contact:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.0682rem + 0.9091vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  nav:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  label:
    fontFamily: "Montserrat Variable, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.2em"
rounded:
  none: "0px"
spacing:
  gutter: "16px"
  gutter-md: "32px"
  card-gap: "32px"
  column-gap: "64px"
  contact-column-gap: "48px"
  section-y: "64px"
  section-y-md: "96px"
  header: "80px"
  rule: "56px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.brand-strong}"
  button-on-brand:
    backgroundColor: "{colors.on-brand}"
    textColor: "{colors.brand}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "44px"
  button-on-brand-hover:
    backgroundColor: "{colors.tint}"
  label:
    textColor: "{colors.brand-soft}"
    typography: "{typography.label}"
  rule:
    backgroundColor: "{colors.brand}"
    width: "56px"
    height: "2px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.brand}"
  service-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "24px 0 0"
  team-photo:
    backgroundColor: "{colors.photo-bg}"
    rounded: "{rounded.none}"
---

# Design System: SO Legal

## Overview

**Creative North Star: "The Quiet Letterhead"**

The site reads like a well-set firm letterhead. White paper, the logo, a thin rule, small capitals with wide letter-spacing, and one deep green. The design takes its whole vocabulary from the logo: a geometric sans (Montserrat), a short horizontal rule, and widely tracked uppercase ("L E G A L"). Seriousness comes from restraint. Nothing is lifted, rounded or decorated without a reason.

Density is calm. Sections breathe (96px of vertical padding on desktop, 64px on phones), text columns stay near 65 characters, and separation comes from hairline borders and changes of surface tone, never from shadows. The green is a voice, not a wash. It marks actions, eyebrows and rules, and fills an entire band only where a section needs weight.

This file documents the **shared system** that every design variant (A–E) builds on. The customer has not yet picked a variant (step 11). Treatment-level detail, site structure and content fields live in [docs/design.md](docs/design.md). The extras that only D and E use are provisional and noted at the end of each section.

**Key Characteristics:**
- One typeface (Montserrat) in three weights: 400 body, 500 nav/values, 600 headings/labels/buttons
- One accent family (forest greens); everything else is near-black ink on white or off-white
- Flat and square: 0px radius, no shadows
- Thin rules and tracked uppercase labels, echoing the logo
- Mobile-first, from 320px wide; 44 × 44px touch targets

## Colors

A single deep forest green carries the brand against warm-neutral white paper and near-black ink.

### Primary
- **Riga Forest** (`brand`): buttons, the heading rule, full green bands, and hovered nav links. It is the logo's own color.
- **Deep Pine** (`brand-strong`): hover and active state on Riga Forest; dark green bands (contact in B, D's "why us", E's contact).
- **Moss Ink** (`brand-soft`): small text in green on light surfaces, such as eyebrow labels and team roles, and the focus ring. AA contrast on every light surface.

### Neutral
- **Letter White** (`surface`): the page.
- **Linen** (`surface-alt`): alternate bands and C's hero text panel.
- **Sage Wash** (`tint`): a soft green band (team in A, contact in C and D) and the hover on a white button.
- **Press Black** (`ink`): headings, logo, nav, contact values.
- **Body Graphite** (`text`): running text.
- **Slate** (`muted`): secondary text, bios, contact labels, inactive languages.
- **Hairline** (`line`): every divider and border.
- **On-green White** (`on-brand`) and **Lichen** (`on-brand-muted`): text and labels on green bands.
- **Placeholder Sage** (`photo-bg` / `photo-fg`): the placeholder team silhouette only, never text.

### Named Rules
**The One Voice Rule.** Green is the only hue. There is no second accent, no red or blue, and no gradients between greens.

**The Green-Band Rule.** On `brand` or `brand-strong` backgrounds, text is only `on-brand` or `on-brand-muted`. Never `muted` or `brand-soft` on green. Interactive elements there switch to their `onBrand` form, including a white focus outline.

**The Token-Only Rule.** Colors come only from the Tailwind theme (`app/styles/app.css` resets Tailwind's defaults). An ad-hoc hex is a bug.

## Typography

**Display Font:** Montserrat Variable (with Segoe UI, Helvetica Neue, Arial)
**Body Font:** Montserrat Variable
**Label Font:** Montserrat Variable, uppercase and widely tracked

**Character:** a single geometric sans, as in the logo. Hierarchy comes from size and weight, plus the contrast between quiet uppercase labels and plain sentence-case headings. Self-hosted (Latin, Latin Extended, Cyrillic), so Latvian and Russian render in the same face.

### Hierarchy
- **Display** (600, 32 → 52px fluid, 1.12, −0.01em): the hero H1 only.
- **Headline** (600, 26 → 36px fluid, 1.2): section H2.
- **Title** (600, 20px, 1.3): team names, service titles.
- **Contact** (500, 20 → 28px fluid, 1.3): email and phone values; long values wrap anywhere.
- **Lead** (400, 18px, 1.65): hero paragraph.
- **Body** (400, 16px, 1.65): running text, max ~65ch.
- **Small** (400, 15px, 1.65): bios, service descriptions.
- **Nav** (500 / 600 for buttons, 13px, 0.14em, uppercase): navigation, buttons, language switcher.
- **Label** (600, 12px, 0.2em, uppercase): section eyebrows, roles, contact labels.

Headings use `text-wrap: balance`. Fluid sizes scale linearly between 320px and 1200px viewports.

### Named Rules
**The Letterspaced Caps Rule.** Uppercase text is always small (12–13px) and widely tracked (0.12–0.2em). Large type is never uppercase.

**Provisional (D/E only):** EB Garamond Variable as `font-serif` for D's display and H2, and the sizes `display`, `serif-h2`, `slide`, `row` and `stat`. Keep or remove them in step 11.

## Layout

Mobile-first, one column by default. Wider layouts switch on at three breakpoints: `sm` 561px, `md` 721px (where the nav collapses), `lg` 901px.

- **Container:** max 1200px, centered. The side gutter is 16px (32px from `md`) and grows to the safe-area inset on notched phones.
- **Sections:** full-width bands, 64px vertical padding (96px from `md`). A section is separated by a tone change or a `line` top border.
- **Section head:** a stack of label, H2 and rule, 24px apart; content starts 48px below.
- **Grids:** team and services go 1 → 2 (`sm`) → 3 (`lg`) columns with 32px gaps; about (64px column gap) and contact (48px) go 1 → 2 (`md`) columns.
- **Header:** sticky, 80px tall. Anchors scroll with `scroll-padding-top` so headings land below it.
- **Floating elements** sit clear of notches and home bars (`corner-safe`).

## Elevation & Depth

The system is flat. There are no shadows anywhere. Depth comes from tonal layering (white → linen → sage wash → forest → deep pine) and from 1px `line` borders. A green band is the strongest emphasis the system has.

**The Flat Paper Rule.** Nothing floats. Whenever a surface needs separating, use a border or a tone change, never a `box-shadow`.

**Provisional (D/E only):** E's cards lift slightly on hover, and its hero uses a translucent disc and a dark scrim over photos.

## Shapes

Square. Corners are 0px everywhere (2px is allowed for form inputs, if they ever appear). The recurring forms all come from the logo: the 56 × 2px rule, hairline dividers, and the 4:5 portrait photo frame. A 3px `brand` bottom border on team photos is the strongest edge treatment (C, D).

**Provisional (D/E only):** D's diagonal bands, chevron logo plate and rotated squares; E's circles (disc, round photo, dot navigation, round icon buttons). These are the only exceptions to square corners.

## Components

### Buttons
Flat, square and uppercase. A plate, not a pill.
- **Shape:** square (0px).
- **Primary:** `brand` fill, `on-brand` text, nav type in 600, 12px × 24px padding, at least 44px tall.
- **Hover:** fills `brand-strong`; only the color changes, with no movement.
- **On green:** a white fill with `brand` text; it turns `tint` on hover, with a white focus outline.
- **Focus:** a 2px `brand-soft` outline with a 3px offset (global `:focus-visible`).

### Label and Rule
The section signature. A **label** is a 12px uppercase eyebrow in `brand-soft` (`on-brand-muted` on green). The **rule** is a 56 × 2px `brand` bar under the heading (`on-brand-muted` on green).

### Cards / Containers
- **Service card:** no box, only a `line` top border with 24px above the title, then a 20px title and 15px `muted` description.
- **Team card:** a 4:5 photo frame on `photo-bg` (or a sage silhouette), a role label, a name title and a short `muted` bio. No border and no shadow.
- **Contact item:** a `line` top border, a `muted` label and a large `ink` value that is a `mailto:` / `tel:` link, underlined on hover.

### Navigation
- **Desktop (from `md`):** anchor links in uppercase nav type, `ink` turning `brand` on hover, 24px apart, each at least 44px tall. The language switcher `EN · LV · RU` follows: the current locale is 600 `ink` and the others are 500 `muted`.
- **Mobile:** a "Menu" button with a line icon opens a panel under the header: the same links in a column, then the language switcher. A `line` top border separates it from the page, which a 40% `ink` scrim dims. It respects safe areas.
- **On green headers (B):** white links with a `on-brand-muted` hover.

### Design switcher (temporary)
A white floating pill bottom-right with a `line` border and five 44px links; the current one is filled `brand`. It exists only until step 11.

## Do's and Don'ts

### Do:
- **Do** open every section with a label, a heading and a rule.
- **Do** separate sections with a tone change or a 1px `line` border.
- **Do** keep every interactive element at least 44 × 44px, with padding when the text is smaller.
- **Do** switch components to their `onBrand` form on `brand` / `brand-strong` bands.
- **Do** test long Latvian and Russian strings; titles must balance and wrap without overflowing at 320px.
- **Do** gate all motion behind `motion-safe:` / `prefers-reduced-motion`.

### Don't:
- **Don't** add shadows, rounded corners or gradients to the shared system.
- **Don't** introduce a second accent hue or any color outside the theme tokens.
- **Don't** set large text in uppercase or use weights outside 400 / 500 / 600 (700 only for B's decorative watermark).
- **Don't** put `muted` or `brand-soft` text on green backgrounds.
- **Don't** hardcode visible text; every string comes from the dictionaries or the content layer.
