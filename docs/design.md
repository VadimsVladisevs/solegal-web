# Design

Visual identity and look & feel for solegal-web. The customer chose design D (Classic) on 2026-11-25 from five variants; their comments are collected in step [18](plans/18-design-d-approval.md). The variants A–E and their documentation stay on the `concept` branch.

## Direction

- **Classic.** Follows [rutan.com](https://www.rutan.com/): a photo hero with a centered serif tagline, centered section titles, bordered cards with line icons, and green bands. See [13-modern-redesign](plans/13-modern-redesign.md).
- **Two typefaces.** EB Garamond for the tagline, section titles and names; Montserrat, which matches the logo, for everything else. Small uppercase labels with wide tracking echo the logo's "L E G A L".
- **Sharp, flat.** No rounded corners and no shadows; separation comes from thin borders and background changes.
- **Light theme only.**
- **Mobile-first.** Designed for phones first, then scaled up to tablet and desktop; see [Mobile & responsive](#mobile--responsive).

## Site structure

A **one-page scrolling site** per locale (`en`, `lv`, `ru`). The hero buttons scroll to anchors; there is no menu. The page is `app/components/home-page.tsx`.

| # | Section | Anchor | Content |
|---|---|---|---|
| 1 | Header (fixed) | — | over the hero: the logo on a white chevron plate between diagonal `brand` / `brand-strong` bands of the header height, and the language switcher `EN · LV · RU`. On phones the plate sits on the left. White with a `line` border once scrolled. |
| 2 | Hero | `#top` | full-height daytime photo with a slow zoom, darkened only behind the text; centered serif tagline (H1) below the skyline, a cities/languages line, two buttons (`on-brand-muted` → Contact, `brand` → Services) and a scroll cue |
| 3 | Services | `#services` | cards with a `brand` border and a line icon, which turn `brand-strong` on hover |
| 4 | Why us | — | `brand-strong` band with 4 icon columns and decorative rotated squares, then a full-width photo band |
| 5 | Contact | `#contact` | `tint` background; a card per person (serif name, `mailto:` and `tel:` links) and the office card |
| 6 | Footer | — | `ink` background: white logo, links to the legal pages, language switcher, © year + firm name, photo credit when the license needs one |

**Section title:** label, serif H2 and a short vertical rule, all centered.

**Photo switcher (temporary):** a bar at the bottom of the home page (`photo-switcher.tsx`) that switches the hero and band photo options. It goes when the customer has chosen (step 19).

**Design option C (temporary):** the home page shows option C (`option-c-page.tsx`), `/{lang}/previous/` keeps the design described above (`home-page.tsx`), and a bar at the bottom of both pages (`design-switcher.tsx`) switches between them. See [step 23](plans/23-design-option-c.md).

**Legal pages:** `/{lang}/privacy/` and `/{lang}/cookies/`: serif H1 and a "text is being prepared" line until step 20, `noindex`, white header.

**404 page:** one `404.html` for every unknown URL: label "Error 404", serif H1, short text and a "Back to home" button to `/{lang}/`, centered between the normal header (always white, because there is no photo behind it) and footer. Its locale comes from the URL prefix (`/lv/…`, `/ru/…`, otherwise `en`), picked client-side; without JS it is English.

Partners may come later as a new section (step 08).

### Content fields (for the content layer and the future Sanity schemas)

| Type | Fields |
|---|---|
| `SiteSettings` | `firmName`, `heroTitle`, `heroPlaces`, `heroCta`, `heroMoreCta`, `heroImages`, `whyTitle`, `why: { title, text }[]`, `bandImages`, `metaTitle` (optional; defaults to `firmName`), `metaDescription` |
| `Service` | `title`, `description` |
| `ContactInfo` | `people: { name, email, phone }[]` (`phone` is a display string; the `tel:` link drops its spaces), `office` |

Photos are `{ src, alt, position, credit? }`, where `position` is the CSS `object-position`. `heroImages` and `bandImages` hold the options of the photo switcher and become single photos when it goes. Section labels and titles other than "why us", and fixed UI text ("Office", copyright, legal page names), come from the i18n dictionaries. The icons of services and reasons are assigned by position in `home-page.tsx`. Content is still demo text in all three locales (real content: step 20).

## Color tokens

| Token | Hex | Use |
|---|---|---|
| `brand` | `#2D5703` | brand green (from `docs/images/main-color.jpg`): buttons, green blocks, rules |
| `brand-strong` | `#1F3D02` | hover/active on brand; dark green band |
| `brand-soft` | `#3A6F05` | small labels, icons, focus ring |
| `tint` | `#F2F5EC` | soft green background for sections |
| `surface` | `#FFFFFF` | page background |
| `ink` | `#111111` | headings, logo, footer background |
| `text` | `#2A2A2A` | body text |
| `muted` | `#5B5B5B` | secondary text, contact labels |
| `line` | `#D9DCD3` | dividers, borders |
| `on-brand` | `#FFFFFF` | text on `brand` / `brand-strong` |
| `on-brand-muted` | `#B9CFA0` | labels on green backgrounds |

### Contrast (WCAG 2.x)

Every text/background pair the design uses. AA needs ≥ 4.5:1 for normal text.

| Pair | Ratio | Level |
|---|---|---|
| `text` on `surface` | 14.4:1 | AAA |
| `ink` on `surface` | 18.9:1 | AAA |
| `muted` on `surface` | 6.8:1 | AA |
| `brand-soft` on `surface` | 6.1:1 | AA |
| `brand` on `surface` | 8.5:1 | AAA |
| `text` on `tint` | 13.0:1 | AAA |
| `ink` on `tint` | 17.1:1 | AAA |
| `muted` on `tint` | 6.2:1 | AA |
| `brand-soft` on `tint` | 5.5:1 | AA |
| `brand` on `tint` | 7.7:1 | AAA |
| `on-brand` on `brand` | 8.5:1 | AAA |
| `on-brand` on `brand-strong` | 12.2:1 | AAA |
| `on-brand-muted` on `brand` | 5.0:1 | AA |
| `on-brand-muted` on `brand-strong` | 7.2:1 | AAA |
| `brand-strong` on `on-brand-muted` (hero button) | 7.2:1 | AAA |
| `on-brand` on `ink` (footer) | 18.9:1 | AAA |
| `on-brand-muted` on `ink` (footer) | 11.2:1 | AAA |

Do not use `brand-soft` or `muted` text on `brand` backgrounds.

## Typography

- **Families:** Montserrat (`font-sans`) and EB Garamond (`font-serif`), both OFL and self-hosted via `@fontsource-variable/montserrat` and `@fontsource-variable/eb-garamond`. `unicode-range` loads only the subsets a page needs: `latin`, `latin-ext` (Latvian), `cyrillic` (Russian). No requests to Google.
- **Fallback stacks:** `"Montserrat Variable", "Segoe UI", "Helvetica Neue", Arial, sans-serif` and `"EB Garamond Variable", Georgia, "Times New Roman", serif`.

| Role | Token | Size | Font, weight | Line height | Notes |
|---|---|---|---|---|---|
| Label, hero button | `text-label` | 12px | sans 600 | — | uppercase, tracking 0.2em / 0.14em |
| Nav, languages | `text-nav` | 13px | sans 500 / 600 | — | uppercase, tracking 0.14em |
| Small text, card title | `text-small` | 15px | sans 400 / 600 | 1.65 | |
| Body, contact links | `text-body` | 16px | sans 400 / 500 | 1.65 | |
| Lead | `text-lead` | 18px | sans 400 | 1.65 | |
| Office address | `text-h3` | 20px | sans 500 | 1.3 | |
| Person's name | `text-h2` | 26 → 36px | serif 500 | 1.2 | fluid |
| Section title, 404 H1 | `text-serif-h2` | 32 → 48px | serif 400 | 1.12 | fluid |
| Tagline (H1) | `text-display` | 38 → 76px | serif 400 | 1.08 | fluid |

Headings use `text-wrap: balance`.

## Spacing, layout, shape

- **Spacing:** Tailwind's default 4px scale.
- **Container:** max 1200px; side gutter ≥ 16px.
- **Section padding (vertical):** 96px desktop, 64px at ≤ 720px.
- **Grid gaps:** 20px (service and contact cards), 40px (reasons).
- **Breakpoints:** `sm` > 560px (services and reasons 2 columns, centered logo plate), `md` > 720px (section padding, gutter), `lg` > 900px (services and contact 3 columns, reasons 4).
- **Radius:** 0, except the scroll cue. **Shadows:** none.
- **Rule:** a short vertical divider, 1 × 40px, under section titles.
- **Focus:** 2px `brand-soft` outline (`on-brand` on dark backgrounds), 3px offset, on every interactive element.
- **Motion:** `animate-slow-zoom` (hero photo) and `animate-wheel` (scroll cue), `motion-safe:` only.

## Mobile & responsive

The site must work on phones, tablets and desktops.

- **Mobile-first.** Base styles target small screens. Wider layouts are added at the breakpoints above.
- **Minimum width:** 320px. No horizontal scrolling at any width.
- **Touch targets:** at least 44 × 44px for the language switcher, buttons, footer links and `mailto:`/`tel:` links. Padding can supply the size when the visible text is smaller.
- **Zoom:** never blocked. The viewport meta stays `width=device-width, initial-scale=1`.
- **Safe areas:** the fixed header and the footer respect `env(safe-area-inset-*)` on notched phones.
- **Contact:** email and phone are tap-to-act links (`mailto:`, `tel:`).
- **Reference viewports:** 360 × 800 (phone), 768 × 1024 (tablet), 1280 × 800 (desktop).
- **Testing:** Playwright runs on a desktop project and a mobile project (`devices["Pixel 7"]`, Chromium emulation). A manual check on a real phone (iOS Safari and Android Chrome) happens on the deployed site in step 07.

## Logo

Source: `docs/images/logo.jpg`. Vector versions, rebuilt from Montserrat glyph outlines (SemiBold "SO", Bold "LEGAL") and fitted to the original's proportions:

| File | Color | Use on |
|---|---|---|
| `docs/images/logo.svg` | `ink` `#111111` | white / light backgrounds |
| `docs/images/logo-white.svg` | `#FFFFFF` | `brand`, `brand-strong` backgrounds |
| `docs/images/logo-green.svg` | `brand` `#2D5703` | light backgrounds, when an accent is wanted |

- **Minimum width:** 64px (below this, "LEGAL" is no longer readable).
- **Clear space:** at least the cap height of "LEGAL" on every side.
- Don't stretch, recolor outside these three versions, or add effects.
- These are reconstructions. Replace them with official vector files if the firm has them.

## Imagery

- **Hero and band photos:** set in the content layer (`heroImages`, `bandImages`), stored in `public/images/` as WebP, 1800px wide. No external image hosts. The options are from Wikimedia Commons:

  | File | Source | Author | License |
  |---|---|---|---|
  | `riga-a.webp` | Riga (33844464828).jpg | Jorge Franganillo | CC BY 2.0, needs a credit |
  | `riga-b.webp` | Riga (49883238926).jpg | Jorge Franganillo | CC BY 2.0, needs a credit |
  | `riga-c.webp` | RigaSkyline.jpg | Ikars | Public domain |
  | `columns-a.webp` | Columns, Byron R. White U.S. Courthouse, Denver, Colorado LCCN2010719071.tif | Carol M. Highsmith | Public domain |
  | `columns-b.webp` | Portico northern gallery École Militaire Cour d'Honneur Paris.jpg | Jebulon | CC0 |
- **Icons:** line icons from `lucide-react`.
