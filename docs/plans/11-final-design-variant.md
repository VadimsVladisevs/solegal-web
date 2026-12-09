# 11 — Final design variant: keep only D

**Status:** ✅ Done
**Depends on:** 05
**Milestone:** M5

## Goal

On a separate `production` branch, keep only design D (see [design.md](../design.md)) and remove everything that exists only to compare the variants.

## Scope

- Work on the branch `production` in this repo, then merge it into `main`; the `concept` branch keeps all variants
- Design D is rendered at `/{lang}/` for every locale
- Delete the `/{lang}/b` … `/{lang}/e` routes and their prerender entries
- Move `variant-d` to the main components; remove variants A, B, C and E, with the fonts, tokens and photos only they use
- Move D's texts and photos (dictionaries, `app/lib/demo-images.ts`) into the content layer, so the CMS can edit them (step 10)
- Remove the `variant` prop and the unused styling branches from section components
- Remove the floating design switcher and the variant handling in the language switcher
- Update `docs/design.md` (drop the variants section, describe the final look) and `docs/architecture.md`
- Update tests that cover variants
- Remove the variant `noindex` / canonical handling in the SEO meta (step 06)

**Out of scope:** further design changes the customer may request; they are in steps 18 and 19. Final brand assets are in step 20.

## Tasks

- [x] Record the customer's choice in the Decisions log
- [x] Create the `production` branch
- [x] Make D the only treatment
- [x] Move D's texts and photos into the content layer
- [x] Delete the extra routes, the switcher and the `variant` prop
- [x] Update docs and tests

## Done when

- Only `/{lang}/` exists per locale, and it renders design D from the content layer
- No code references `variant` or the removed routes
- Lint, typecheck, unit and e2e tests pass

## Open questions for discussion

- None.

## Decisions log

Discussion (2026-11-25):

- The customer chose design D. Adjustments are collected in step 18.
- The customer's repo gets only option D, so the cleanup happens in a separate copy and this repo stays the A–E demo.

Discussion (2026-12-09):

- No separate folder: the work happens in this repo on a new branch, `production`. `main` stays the demo, and `production` is never merged into it. Step 17 exports the branch into the customer's repo with a clean first commit.
- All docs stay on the branch, including plans and guides. Plans are kept current on `production`; the copies on `main` are no longer updated.

Later the same day, this replaced the two points above about `main`: the old `main` was saved as the branch `concept`, and `production` is merged into `main`. GitHub Pages then serves design D, and the demo's `/{lang}/b` … `/{lang}/e` URLs answer 404.

Implementation (2026-12-09):

- Section titles stay in the dictionaries; the tagline, hero buttons, "why us" texts, photos and office are in the content layer. `heroLabel` and `heroLead` are gone because D doesn't show them, so `metaDescription` is now required.
- The 404 page used variant A's look, so it was restyled to match D.
- The e2e checks now run on D and found its Menu button was 40px wide on phones; fixed to 44px.
- Verified: lint of the project's files, typecheck, 44 unit and 72 e2e tests pass. Screenshots of the home page and menu at 360, 768 and 1280px in all locales match the demo's `/{lang}/d/`, apart from the removed switcher.
