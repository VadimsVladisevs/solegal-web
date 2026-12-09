# Design

Visual identity and look & feel for solegal-web. The customer chose design D (Classic) on 2026-11-25 from five variants; their comments are collected in step [18](plans/18-design-d-approval.md). The variants A–E and their documentation stay on the `main` branch (the demo).

## Direction

- **Classic.** Follows [rutan.com](https://www.rutan.com/): a photo hero with a centered serif tagline, centered section titles, bordered cards with line icons, and green bands. See [13-modern-redesign](plans/13-modern-redesign.md).
- **Two typefaces.** EB Garamond for the tagline, section titles and names; Montserrat, which matches the logo, for everything else. Small uppercase labels with wide tracking echo the logo's "L E G A L".
- **Sharp, flat.** No rounded corners and no shadows; separation comes from thin borders and background changes.
- **Light theme only.**
- **Mobile-first.** Designed for phones first, then scaled up to tablet and desktop; see [Mobile & responsive](#mobile--responsive).

## Site structure

A **one-page scrolling site** per locale (`en`, `lv`, `ru`). The menu scrolls to anchors. The page is `app/components/home-page.tsx`.

| # | Section | Anchor | Content |
|---|---|---|---|
| 1 | Header (fixed) | — | over the hero: the logo on a white chevron plate between diagonal `brand` / `brand-strong` bands, a "Menu" button, and the language switcher `EN · LV · RU` (on phones it is only in the menu and footer). White with a `line` border once scrolled. The menu is a full-screen `brand-strong` panel at every width. |
| 2 | Hero | `#top` | full-height photo with a slow zoom and a dark green overlay; centered serif tagline (H1), a cities/languages line, three buttons (`on-brand-muted` → Contact, `brand` → Team, outline → About) and a scroll cue |
| 3 | About | `#about` | centered title, centered paragraphs |
| 4 | Services | `#services` | cards with a `brand` border and a line icon, which turn `brand-strong` on hover |
| 5 | Why us | — | `brand-strong` band with 4 icon columns and decorative rotated squares, then a full-width photo band |
| 6 | Team | `#team` | centered cards: photo (4:5) with a 3px `brand` bottom border, serif name, role, short bio |
| 7 | Contact | `#contact` | `tint` background; three cards: email (`mailto:`), phone (`tel:`), office |
| 8 | Footer | — | `ink` background: white logo, © year + firm name, language switcher |

**Section title:** label, serif H2 and a short vertical rule, all centered.

**404 page:** one `404.html` for every unknown URL: label "Error 404", serif H1, short text and a "Back to home" button to `/{lang}/`, centered between the normal header (always white, because there is no photo behind it) and footer. Its locale comes from the URL prefix (`/lv/…`, `/ru/…`, otherwise `en`), picked client-side; without JS it is English.

Partners may come later as a new section (step 08).

### Content fields (for the content layer and the future Sanity schemas)

| Type | Fields |
|---|---|
| `SiteSettings` | `firmName`, `heroTitle`, `heroPlaces`, `heroCta`, `heroTeamCta`, `heroMoreCta`, `heroImage`, `aboutLabel`, `aboutTitle`, `aboutBody: string[]`, `whyTitle`, `why: { title, text }[]`, `bandImage`, `metaTitle` (optional; defaults to `firmName`), `metaDescription` |
| `Service` | `title`, `description` |
| `TeamMember` | `name`, `role`, `bio`, `photo` (optional → placeholder) |
| `ContactInfo` | `email`, `phone` (display string; `tel:` link derived without spaces), `office` |

Images are `{ src, alt }`. Section labels and titles other than About and "why us", and fixed UI text (nav, "Email", "Phone", "Office", copyright), come from the i18n dictionaries. The icons of services and reasons are assigned by position in `home-page.tsx`. Content is still demo text in all three locales (real content: step 20).

## Color tokens

| Token | Hex | Use |
|---|---|---|
| `brand` | `#2D5703` | brand green (from `docs/images/main-color.jpg`): buttons, green blocks, rules |
| `brand-strong` | `#1F3D02` | hover/active on brand; dark green band |
| `brand-soft` | `#3A6F05` | small labels, role names, focus ring |
| `tint` | `#F2F5EC` | soft green background for sections |
| `surface` | `#FFFFFF` | page background |
| `ink` | `#111111` | headings, logo, footer background |
| `text` | `#2A2A2A` | body text |
| `muted` | `#5B5B5B` | secondary text, contact labels |
| `line` | `#D9DCD3` | dividers, borders |
| `on-brand` | `#FFFFFF` | text on `brand` / `brand-strong` |
| `on-brand-muted` | `#B9CFA0` | labels on green backgrounds |
| `photo-bg` / `photo-fg` | `#E3E8DA` / `#C6D1B6` | placeholder photo only (decorative, no text) |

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
| Small / bio, card title | `text-small` | 15px | sans 400 / 600 | 1.65 | |
| Body | `text-body` | 16px | sans 400 | 1.65 | |
| Lead | `text-lead` | 18px | sans 400 | 1.65 | |
| Contact value | `text-h3` | 20px | sans 500 | 1.3 | |
| Member name | `text-h2` | 26 → 36px | serif 500 | 1.2 | fluid |
| Section title, 404 H1 | `text-serif-h2` | 32 → 48px | serif 400 | 1.12 | fluid |
| Tagline (H1), menu links | `text-display` | 38 → 76px | serif 400 | 1.08 | fluid |

Headings use `text-wrap: balance`.

## Spacing, layout, shape

- **Spacing:** Tailwind's default 4px scale.
- **Container:** max 1200px; side gutter ≥ 16px.
- **Section padding (vertical):** 96px desktop, 64px at ≤ 720px.
- **Grid gaps:** 20px (service and contact cards), 40px (team, reasons).
- **Breakpoints:** `sm` > 560px (services, team and reasons 2 columns), `md` > 720px (section padding, gutter), `lg` > 900px (services, team and contact 3 columns, reasons 4).
- **Radius:** 0, except the scroll cue. **Shadows:** none.
- **Rule:** a short vertical divider, 1 × 40px, under section titles.
- **Focus:** 2px `brand-soft` outline (`on-brand` on dark backgrounds), 3px offset, on every interactive element.
- **Motion:** `animate-slow-zoom` (hero photo) and `animate-wheel` (scroll cue), `motion-safe:` only.

## Mobile & responsive

The site must work on phones, tablets and desktops.

- **Mobile-first.** Base styles target small screens. Wider layouts are added at the breakpoints above.
- **Minimum width:** 320px. No horizontal scrolling at any width.
- **Touch targets:** at least 44 × 44px for nav links, the menu button, the language switcher, buttons and `mailto:`/`tel:` links. Padding can supply the size when the visible text is smaller.
- **Zoom:** never blocked. The viewport meta stays `width=device-width, initial-scale=1`.
- **Safe areas:** the fixed header and the menu respect `env(safe-area-inset-*)` on notched phones.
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

- **Team photos:** 4:5 portrait. Neutral or light background, consistent framing (head and shoulders). Should work when converted to grayscale.
- **Demo team photos:** a placeholder silhouette (`photo-bg` / `photo-fg`).
- **Hero and band photos:** set in the content layer (`heroImage`, `bandImage`), stored in `public/images/`. No external image hosts. The current ones are neutral demo photos from Wikimedia Commons:

  | File | Source | Author | License |
  |---|---|---|---|
  | `riga.jpg` (hero) | Riga center 2020-03.jpg | Svetlov Artem | CC0 |
  | `columns.jpg` (band) | Courtroom columns, U.S. Courthouse, Tallahassee, Florida | Carol M. Highsmith | Public domain |
- **Icons:** line icons from `lucide-react`.
