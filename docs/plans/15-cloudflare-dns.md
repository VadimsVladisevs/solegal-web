# 15 — Cloudflare account and DNS

**Status:** 🔵 Ready
**Depends on:** 14
**Milestone:** M4

## Goal

The firm has its own Cloudflare account, created by the developer, that manages DNS for `solegal.lv`. Email (16) and hosting (09) both need it. Ownership passes to the firm in step 21.

## Scope

- A separate Cloudflare account for the firm (Free plan), created under the developer's existing login with 2FA
- A guide for the customer as a shareable private page, in English, covering only nic.lv: part 1 sets Cloudflare's nameservers, part 2 enters the DS record
- DNSSEC, after the nameservers are active

**Out of scope:** hosting the site (step 09), email records (step 16), transferring ownership (step 21).

## Tasks

- [x] Verify how nic.lv accepts Cloudflare's nameservers and the DS record
- [ ] Create the account with 2FA and backup codes; check that member invites work on the Free plan
- [ ] After step 14: add `solegal.lv` (Free plan), delete any imported nic.lv temporary records, note the two nameservers
- [ ] Write the guide with those two names, share it, and save a Markdown copy in `docs/guides/`
- [ ] The customer changes the nameservers at nic.lv, within 28 days of adding the domain; the zone is active
- [ ] The developer enables DNSSEC; the customer enters the DS record at nic.lv; the developer verifies
- [ ] Export the DNS records and keep a copy; repeat after step 16

## Done when

- The zone is active, and a public NS lookup of `solegal.lv` shows Cloudflare's nameservers
- A validating resolver answers for `solegal.lv` with the `AD` flag
- 2FA is on for the developer's login

## Open questions for discussion

- Which DS fields does nic.lv ask for? The screens could not be seen from outside; adjust the guide if the customer's screens differ.

## Decisions log

Discussion (2026-11-25):

- Split from step 09, because email needs DNS before hosting is ready.
- The customer is the only nic.lv contact (step 14), so they change the nameservers and enter the DS record themselves, following our guide.
- The domain stays registered at nic.lv; only its nameservers point to Cloudflare.
- The customer registers the domain and email; the developer registers Cloudflare and GitHub. This replaces the earlier idea that the customer creates the Cloudflare account.
- The developer uses their own existing login and is the only Super Administrator until handover. An `@solegal.lv` login was rejected: that email needs this DNS first, and recovery mail would depend on the DNS it protects.
- At handover (step 21) the domain contact and a backup person become Super Administrators with their own logins and 2FA, at least one of them not on `@solegal.lv`. The developer keeps the Administrator role for support. No passwords are shared.
- Accepted risk: until handover only the developer can reach the DNS, including for live email. Fallback: the customer changes the nameservers at nic.lv and the records are rebuilt from the exported copy.
- The order stays 15 → 16; signing up for email may start in parallel. Email sign-up is done together on a call, and the customer owns the account (step 16).
- DNSSEC: the developer enables it once the zone is active, the customer enters the DS record.
- nic.lv facts: nameservers changed in the on-line system take effect within 30 minutes (by email, up to 3 working days); at least 2 are required; the holder enters DS records in the on-line system (up to 4); a temporary IP is assigned if none is given. Not found: accepted DS algorithms, automatic DS updates, whether nameservers are checked before the change.
- Cloudflare facts: a pending Free-plan domain is deleted after 28 days; DNSSEC must be off while the nameservers change; only Super Administrators manage members; Administrator has the full account except members and the billing profile. Not found: whether the Free plan limits invites or required 2FA.
