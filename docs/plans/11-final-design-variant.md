# 11 — Final design variant: keep only D

**Status:** 📝 Draft
**Depends on:** 05
**Milestone:** M5

## Goal

In a separate production copy of the code, keep only design D (see [design.md](../design.md#design-variants-pending-customer-choice)) and remove everything that exists only to compare the variants.

## Scope

- Work in a separate local folder (its own Git repo, pushed in step 17); this repo keeps all variants as the demo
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
- [ ] Create the production copy
- [ ] Make D the only treatment
- [ ] Move D's texts and photos into the content layer
- [ ] Delete the extra routes, the switcher and the `variant` prop
- [ ] Update docs and tests

## Done when

- Only `/{lang}/` exists per locale, and it renders design D from the content layer
- No code references `variant` or the removed routes
- Lint, typecheck, unit and e2e tests pass

## Open questions for discussion

- Folder name and location of the production copy?

## Decisions log

Discussion (2026-11-25):

- The customer chose design D. Adjustments are collected in step 18.
- The customer's repo gets only option D, so the cleanup happens in a separate copy and this repo stays the A–E demo.
