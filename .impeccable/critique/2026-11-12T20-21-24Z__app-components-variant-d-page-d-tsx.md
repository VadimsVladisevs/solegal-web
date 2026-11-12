---
target: variant D
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:D:\\solegal-web\\app\\components\\variant-d\\page-d.tsx"
target_fingerprint: "sha256:b89038d2018440e142be3778a86d622274fed5baaba30ae976bf500012174e3a"
target_path: "D:\\solegal-web\\app\\components\\variant-d\\page-d.tsx"
timestamp: 2026-11-12T20-21-24Z
slug: app-components-variant-d-page-d-tsx
---
Method: dual-agent (A: design review · B: detector and browser)

# Critique: Variant D "Classic" (`/{lang}/d`)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | The header goes solid on scroll (good), but focus moves behind the open menu without being visible, and there is no current-section state |
| 2 | Match System / Real World | 2 | The "Clear fees" icon is a receipt with a **$** for a firm that bills in euros; an Award ribbon hints at awards that don't exist |
| 3 | User Control and Freedom | 3 | Escape and Close work, and focus returns to Menu |
| 4 | Consistency and Standards | 2 | Service cards lift and fill green on hover but aren't links; D drops the system's 56px horizontal rule for a 40px vertical rule |
| 5 | Error Prevention | 2 | The menu isn't a modal dialog: Tab leaves it and lands on hero links hidden behind it |
| 6 | Recognition Rather Than Recall | 2 | On desktop every section link sits behind "Menu"; the header has no direct path to Contact |
| 7 | Flexibility and Efficiency | n/a | A one-page landing site; nobody repeats a task here |
| 8 | Aesthetic and Minimalist Design | 2 | Polished, but padded: 3 hero buttons, a decorative photo band, rotated squares, icons everywhere; about 10 screens long on a phone |
| 9 | Error Recovery | 3 | Little can go wrong; email and phone values are real links |
| 10 | Help and Documentation | n/a | Nothing to document; the contact section is the help |
| **Total** | | **18/32** | **Acceptable (56%)** |

## Design Specificity Verdict

**Design review:** mostly a generic law-firm template. D follows rutan.com closely by design, and so carries that site's generic pieces:
- A tagline any firm could use ("Clarity. Integrity. Commitment.")
- A night skyline, three buttons and a scroll-mouse cue
- An icon grid, a "why choose us" band and stock classical columns

Only a few things belong to SO Legal: the greens, the logo, and the line naming the three languages. The chevron plate is the one authored move, and on phones it clips the logo. EB Garamond with wide-tracked Montserrat reads "established firm", but it leans "big and old", while the firm's position is "small and personal".

**Automated scan:**
- **Source scan:** 0 findings, both on `app/components/variant-d` and `home-d.tsx` and on the shared team card, language switcher and logo.
- **Rendered page (4 views: EN and RU, desktop and 375px):**
  - `kicker-above-heading`, 5 in every view: the label-above-H2 pattern. It's the house section signature (DESIGN.md), so this is intended, not a defect.
  - `heading-rhythm`, 2 at 375px (About, Practice areas): 64px above the H2 against 92–108px below. The 40px vertical rule inflates the "below" measurement, so this is a borderline false positive.
  - `straggler`: single words alone on the last line of a paragraph ("invoice.", "labore.", "лично.").
- **Extra checks:**
  - No horizontal scroll at 320 or 375.
  - The heading outline is valid.
  - Every image has alt text.
  - Contrast over the hero photo can't be measured automatically; it needs a visual check.
  - The detector caught one thing the design review missed: **the Menu button is 40 × 44px on phones**. Its label is screen-reader-only below `sm`, so the button is the icon plus padding.

**Visual overlays:** the [Human] tab in Chrome (`/en/d/`, desktop) has the detector overlay injected.

## Overall Impression

The first screen is the best moment on the page: Riga at night, a serif line and the deep green. After that, D works against the firm's own positioning. It looks big, old and generic. The partners are about six screens down on a phone, and the contact close is the weakest section. The biggest opportunity is to **put the people and a one-tap contact up front** and cut the template padding.

## What's Working

- **Disciplined color.** The greens carry the brand without noise. The hero button (light green on the photo, dark green text) has strong contrast, and the sage contact band is a calm last surface.
- **Solid accessibility basics:**
  - A skip link, and focus outlines that switch to white on green
  - All motion behind `motion-safe:`, and focus returns to Menu when the menu closes
  - LV and RU fit at 320px with no overflow
- **A real voice.** The serif display face sets D apart from A–C and renders Latvian diacritics and Cyrillic cleanly. The RU tagline balances to three lines at 320.

## Priority Issues

**[P1] The chevron plate clips the logo on phones**
- **Why:** the logo is the firm's only confirmed brand asset. At 320–360px the plate's angled sides (`header-d.tsx:110`, clip-path side points at 52%) cut into "LEGAL", which reads "LEGAI" or "EGAL". Every phone visit sees this first.
- **Fix:** keep the plate tall enough on phones, or move the side points down (about 70%) so the point sits below the wordmark. Verify at 320.
- **Command:** /impeccable adapt

**[P1] The full-screen menu isn't a modal, and its button is too small on phones**
- **Why:** keyboard and screen-reader users Tab out of the open menu onto hero links they can't see (WCAG 2.4.3 / 2.4.11 risk). On phones the Menu button is 40px wide, below the 44px minimum in AGENTS.md.
- **Fix** (`header-d.tsx:80` and `:118–152`):
  - Give the button `min-w-11`.
  - Give the panel `role="dialog" aria-modal="true"` and a label.
  - While the menu is open, make `main` and the footer `inert`.
- **Command:** /impeccable harden

**[P1] Contact is buried; the page isn't phone-first**
- **Why:** PRODUCT.md promises contact one tap away. On a phone the contact section is about 6,500px down. Neither the header nor the menu has `tel:` or `mailto:`. The only shortcut is a hero button that disappears once you scroll.
- **Fix:**
  - Show a call/contact action in the scrolled header on phones; its right side is empty there.
  - Add the phone and email to the menu.
  - Cut the hero to one primary button plus at most one quiet text link.
- **Command:** /impeccable layout

**[P2] Invented claims and misleading icons in "Why clients choose us"**
- **Why:** "Every matter is led by a partner", "an estimate before work starts" and "no surprises on the invoice" are promises the customer hasn't confirmed, and PRODUCT.md forbids made-up claims. A client may quote them back to the firm. The $ receipt icon is wrong for Latvia, and the Award icon implies awards.
- **Fix:** mark the points visibly as placeholders, or drop the band until the customer supplies real ones. Use neutral icons (no currency, no award). If the band stays, its text moves into the content layer.
- **Command:** /impeccable clarify

**[P2] Service cards look clickable but aren't**
- **Why:** on hover a card fills green and lifts (`page-d.tsx:297`), which signals a link that goes nowhere. The lift isn't behind `motion-safe:` and breaks the Flat Paper rule.
- **Fix:** remove the hover state, or make each card link to real content.
- **Command:** /impeccable quieter

## Persona Red Flags

**Jordan (first-timer):**
- Three equal hero buttons and no obvious right one. "Learn more" leads to a lorem About.
- On desktop the header shows only "Menu" and the languages, so the site's scope is invisible.

**Casey (one-handed, on a phone):**
- Menu is top-left and Close is top-right, both out of thumb reach.
- No sticky call action, and about 9 screens of scrolling to reach the phone number.
- The design switcher pill covers the scroll cue.

**Riley (stress tester):**
- The chevron clips the logo in every locale.
- In RU at 320 the temporary design switcher is clipped ("ДИЗАЙН").
- The "Riga, Latvia · English / Latviešu / Русский" line breaks mid-list and leaves dangling slashes.
- Without JS, Menu does nothing. On phones the header languages are hidden (`max-sm:hidden`), so only the footer offers a language switch.

**Ilze (Riga business owner checking a firm before a contract dispute):**
- She wants to know who she'll deal with, what it costs, and where the firm is. She gets "Riga, Latvia": no street address, no map.
- The team cards have no direct contact.
- The skyline and columns read "big firm", and no human face appears above the fold.

## Minor Observations

- Tab order: Menu, the languages, then the logo, although the logo sits visually in the middle.
- D's vertical 40px rule and serif team names (H2 size) aren't listed among D's extras in DESIGN.md.
- The footer repeats the languages but has no contact details, a missed last reassurance.
- In each contact card only the value text is tappable, not the whole card.
- The hero leaves a large empty band under the buttons on tall desktop screens (`pb-32` with `min-h` of up to 54rem).
- Single words alone on the last line of a paragraph: adding `text-wrap: pretty` to small paragraphs fixes it.
- Lorem placeholders appear in RU too (demo content; expected for now).

## Questions to Consider

- If the partners are the product, why is the first and largest image a skyline rather than the people?
- Would a desktop visitor miss the menu if four section links and a phone number simply sat in the header?
- Strip out the rutan.com pieces (three buttons, the why-us band, the photo band, icons): what's left that only SO Legal could have made, and is that enough to be D?
