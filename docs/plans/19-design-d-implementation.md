# 19 — Implement the approved design

**Status:** 🟡 In progress · photo choice open
**Depends on:** 11, 18
**Milestone:** M5

## Goal

The production code has every change agreed in step 18, in all 3 locales.

## Scope

- The changes agreed in step 18, on top of the D-only code from step 11
- The current stack stays: React 19, React Router prerender, Tailwind, TypeScript
- Responsive per [Mobile & responsive](../design.md#mobile--responsive)

**Out of scope:** real content (step 20), CMS (step 10).

## Tasks

- [x] Header: no menu, full-height bands, languages centered in them, logo plate left on phones
- [x] Remove About and Team; immigration law replaces real estate
- [x] Contact: a card per person and the office
- [x] Privacy policy and cookies pages, linked from the footer
- [x] Day photos of Riga and new column photos, with a temporary photo switcher
- [x] Update tests and docs
- [ ] After the customer's choice: remove the switcher and the other photos
  - delete `photo-switcher.tsx`, its dictionary keys, its tests and `--spacing-photo-switcher`
  - `heroImages` / `bandImages` become single photos; `lang.tsx` drops its state and outlet context
  - drop the footer credit if Riga C wins

## Done when

- The customer has chosen both photos and the switcher is gone
- Every approved change is visible on the built site, on mobile and desktop
- Lint, typecheck, unit and e2e tests pass

## Open questions for discussion

- See step 18: photos, the photo credit, the two names, "Why clients choose us", Partners.

## Decisions log

- 2026-11-25: keep the chosen stack. Only the hosting target (Workers instead of Pages) and the CMS are new.
- 2026-12-09: implemented before the written approval, so the customer can review the live demo.
- 2026-12-09: photos are WebP instead of JPEG, for a better picture at the same size.
- 2026-12-09: the legal pages have no content type until step 20, because they only show a placeholder.
- 2026-12-09: JSON-LD uses the first person's email and phone until the firm has a shared address (step 16).
