# 17 — GitHub organization and production repo

**Status:** 📝 Draft
**Depends on:** 16
**Milestone:** M4

## Goal

The firm has a GitHub organization, created by the developer, with a private production repo that holds only design D. Ownership passes to the firm in step 21.

## Scope

- A free organization for the firm, created under the developer's login with 2FA and recovery codes
- A new private repo with one clean first commit: an export of this repo's `main` branch (after step 11), without its history
- CI checks in the new repo, without the GitHub Pages deploy job

**Out of scope:** hosting (step 09), transferring ownership (step 21). The current repo keeps the A–E variants on the `concept` branch.

## Tasks

- [ ] Create the organization
- [ ] Private repo created
- [ ] D-only code pushed as the first commit (when step 11 is done)
- [ ] CI passes in the new repo

## Done when

- The organization exists with 2FA on the developer's login, and the repo is private
- The developer can push, and CI is green
- No code or images from variants A–C or E are in the repo or its history

## Open questions for discussion

- Is the dependency on step 16 still needed, now that the developer creates the organization?
- Who at the firm becomes owner at handover? Is there a second owner, for recovery?

## Decisions log

Discussion (2026-11-25):

- New private repo with a clean first commit, not a transfer: a transfer would move the demo repo and stop its GitHub Pages URL.
- The current repo is public (since step 07).
- The developer creates the organization on the firm's behalf and hands it over in step 21 (decided with step 15). A customer guide for creating it is no longer needed.

From step 11 (2026-12-09):

- All internal docs, including plans and guides, go into the customer's repo.
- They still describe variants A–E in words (steps 02 and 13); only the code is free of them.
