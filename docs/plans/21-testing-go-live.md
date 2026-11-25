# 21 — Testing, go-live and handover

**Status:** 📝 Draft
**Depends on:** 09, 10, 16, 19, 20
**Milestone:** M6

## Goal

The approved site is live on `solegal.lv`, and the customer can run it.

## Scope

- Full automated checks (lint, typecheck, unit, e2e, axe) on the production build
- Customer acceptance on a preview URL; real-phone check
- Launch: domain, HTTPS, redirects, indexing on, search console, link previews
- Handover: account owners, recovery contacts, renewal dates, costs

## Tasks

- [ ] Agree on the acceptance checklist
- [ ] Automated and manual checks
- [ ] Customer acceptance recorded
- [ ] Launch, then check the live site
- [ ] Rollback tried once
- [ ] Cloudflare: the domain contact and a backup person are Super Administrators with their own logins, 2FA and backup codes; the developer is reduced to Administrator (step 15)
- [ ] Email: the firm's admin and backup admin can sign in; the developer's admin account is removed (step 16)
- [ ] GitHub: the firm's people own the organization, with 2FA and recovery codes (step 17)
- [ ] Handover document

## Done when

- `https://solegal.lv` serves the accepted site in 3 locales and can be indexed
- The customer edits and publishes one change without help
- The firm owns the Cloudflare account and the GitHub organization
- The handover document is delivered

## Open questions for discussion

- Acceptance criteria, and who signs off?
- `www` redirect? Analytics?
- Support after launch? What happens to the demo site?

## Decisions log

_Empty — fill in during discussion._
