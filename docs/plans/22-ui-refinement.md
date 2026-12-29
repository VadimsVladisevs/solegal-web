# 22 — UI refinement

**Status:** 🟡 In progress

## Decisions log
- 2026-12-20: User approved the preview plan. Use Riga B and Columns A locally, keep attribution and defer customer sign-off to step 18.

## Tasks
- [x] Refine the layout and localize provisional copy
- [x] Verify checks and responsive preview

## Done when
Lint, typecheck, unit and browser tests pass and all three locales are reviewed locally.

## Verification
Typecheck and 42 unit tests passed. Reviewed 15 viewport and locale combinations under /solegal-web/. Browser tests at BASE_PATH=/ passed (94 passed, 2 skipped). App and e2e lint and formatting passed. Still open: repository lint reports errors in local tooling and the default build hit Windows EPERM during the directory rename.
