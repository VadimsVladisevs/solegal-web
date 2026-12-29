# 23 — Design option C

**Status:** 🟡 In progress · customer chooses
**Depends on:** 22
**Milestone:** M5

## Goal

The customer compares option C with the previous design on the demo and picks one.

## Scope

- The home page `/{lang}/` shows option C: plain headline, left-aligned sections, services as a list, a Riga roofs photo band, contacts on green, no "why us" section
- `/{lang}/previous/` keeps the previous design
- A bar on both pages that switches between the designs and keeps the language

**Out of scope:** changes to the previous design, apart from room for the bar.

## Tasks

- [x] Add the option C page and the design switcher
- [ ] Native speakers check the new Latvian and Russian hero texts
- [ ] Customer's choice recorded in the Decisions log
- [ ] Remove the switcher (component, dictionary keys, spacing token, test) and the losing design
  - if C wins: remove the `previous` route and its prerender paths; `option-c-page.tsx` replaces `home-page.tsx`; its hero texts move to `heroTitle` / `heroPlaces`; Spectral replaces EB Garamond everywhere
  - if the previous design wins: `home.tsx` renders `HomePage` again; remove the `previous` route, its prerender paths, `option-c-page.tsx`, `optionC`, `contact.map`, `bandCredit`, the font package and the `display` / `headline` tokens; then fix the items below

## Known problems in the previous design

- EB Garamond draws the Latvian "ī" with both a dot and a macron.
- The "Clear fees" icon shows a dollar sign.
- The column photo is a US courthouse and has a dark mark on one column.
- On small phones the Russian headline covers the skyline.

## Done when

- The customer has chosen, only one design is left, and all checks pass

## Decisions log

- 2026-12-29: the user asked to add option C to the code, so the customer can decide. [Mockup](https://claude.ai/artifact/2yWc85fAgfniowBMHwQhJH) (private).
- 2026-12-29: option C has its own URL instead of page state, so it can be sent as a link.
- 2026-12-29: option C moves to the home page, because the customer opens that one first. The previous design moves to `/{lang}/previous/`.
