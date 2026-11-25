# 19 — Implement the approved design

**Status:** 📝 Draft
**Depends on:** 11, 18
**Milestone:** M5

## Goal

The production code matches the mockup approved in step 18, in all 3 locales.

## Scope

- The changes agreed in step 18, on top of the D-only code from step 11
- The current stack stays: React 19, React Router prerender, Tailwind, TypeScript
- Responsive per [Mobile & responsive](../design.md#mobile--responsive)

**Out of scope:** real content (step 20), CMS (step 10).

## Tasks

- [ ] Break down the approved changes
- [ ] Implement them
- [ ] Update tests and docs

## Done when

- Every approved change is visible on the built site, on mobile and desktop
- Lint, typecheck, unit and e2e tests pass

## Open questions for discussion

- Filled in after step 18.

## Decisions log

- 2026-11-25: keep the chosen stack. Only the hosting target (Workers instead of Pages) and the CMS are new.
