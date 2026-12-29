# 23 — Design option D

**Status:** 🟡 In progress · customer chooses
**Depends on:** 22
**Milestone:** M5

## Goal

The customer compares every option on one page and picks: Riga A/B/C, Columns A/B, or design D.

## Scope

- The bar at the bottom of the home page (`photo-switcher.tsx`): Riga A/B/C and Columns A/B change the photos of the classic design; D shows the new design
- Design D (`option-d-page.tsx`): plain headline, left-aligned sections, services as a list, a Riga roofs photo band, contacts on green, no "why us" section
- The choice survives a language change and a legal page

**Out of scope:** other changes to the classic design.

## Tasks

- [x] Bring back the photo switcher and add option D to it
- [ ] Native speakers check option D's Latvian and Russian hero texts
- [ ] Customer's choice recorded in the Decisions log
- [ ] Remove the switcher and the losing options (see also step 19)
  - if D wins: `option-d-page.tsx` replaces `home-page.tsx`; its hero texts move to `heroTitle` / `heroPlaces`; Spectral replaces EB Garamond everywhere
  - if a photo pair wins: remove `option-d-page.tsx`, `optionD`, `contact.map`, the font package and the `display` / `headline` tokens; then fix the items below

## Known problems in the classic design

- EB Garamond draws the Latvian "ī" with both a dot and a macron.
- The "Clear fees" icon shows a dollar sign.
- Columns A is a US courthouse and has a dark mark on one column.
- On small phones the Russian headline covers the skyline.

## Done when

- The customer has chosen, only one design is left, and all checks pass

## Decisions log

- 2026-12-29: the user asked to add the new design to the code, so the customer can decide. [Mockup](https://claude.ai/artifact/2yWc85fAgfniowBMHwQhJH) (private), where it is called option C.
- 2026-12-29: one page with one bar. The first version had the new design on its own URL (`/{lang}/option-c/`) and no photo buttons; the user wants Riga A/B/C, Columns A/B and D together.
