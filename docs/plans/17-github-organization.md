# 17 — GitHub organization and production repo

**Status:** 📝 Draft
**Depends on:** 16
**Milestone:** M4

## Goal

The firm has a GitHub organization, created by the developer, with a private production repo that holds only design D. Ownership passes to the firm in step 21.

## Scope

- A free organization for the firm, created under the developer's login with 2FA and recovery codes
- A new private repo with one clean first commit: the result of step 11
- CI checks in the new repo, without the GitHub Pages deploy job

**Out of scope:** hosting (step 09), transferring ownership (step 21). The current repo stays as the A–E demo.

## Tasks

- [ ] Create the organization
- [ ] Private repo created
- [ ] D-only code pushed as the first commit (when step 11 is done)
- [ ] CI passes in the new repo

## Done when

- The organization exists with 2FA on the developer's login, and the repo is private
- The developer can push, and CI is green
- Nothing from variants A–C or E is in the repo or its history

## Open questions for discussion

- Is the dependency on step 16 still needed, now that the developer creates the organization?
- Who at the firm becomes owner at handover? Is there a second owner, for recovery?
- Which internal docs (`docs/plans`, `AGENTS.md`) go into the customer's repo?

## Decisions log

Discussion (2026-11-25):

- New private repo with a clean first commit, not a transfer: a transfer would move the demo repo and stop its GitHub Pages URL.
- The current repo is public (since step 07).
- The developer creates the organization on the firm's behalf and hands it over in step 21 (decided with step 15). A customer guide for creating it is no longer needed.
