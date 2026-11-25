# 16 — Business email

**Status:** 🔵 Ready · waiting for the customer's choice
**Depends on:** 15
**Milestone:** M4

## Goal

`info@solegal.lv` and the firm's personal mailboxes work, and mail from them is not treated as spam.

## Scope

- A neutral comparison of Google Workspace and Microsoft 365 as a shareable private page, in English, ending with our questions to the customer
- Sign-up together on a screen-share call; the developer does the rest of the setup
- DNS records in Cloudflare: MX, SPF, DKIM, DMARC
- `info@` as a shared inbox rather than a paid user
- A short guide for the chosen provider: phones, computers, 2FA

**Out of scope:** moving old mail, unless the customer asks; removing the developer's admin role (step 21).

## Tasks

- [x] Compare the providers: [Choosing your email](https://claude.ai/artifact/BZ94tBozMWzYgXoQZZMEay) (private), with a [Markdown copy](../guides/choosing-email.md)
- [ ] Clear the list in *To verify* and update the comparison (page and Markdown copy)
- [ ] Share the comparison with the customer
- [ ] The customer answers: provider, people (name, address, recovery contact), readers of `info@`, storage requirements
- [ ] Sign-up call: the customer enters firm and card details and accepts the terms, and is the owner and first admin; the developer gets a named admin account with 2FA
- [ ] Verify the domain (TXT record)
- [ ] Mailboxes and shared `info@` created; 2FA on for everyone; a second person at the firm is backup admin
- [ ] MX, SPF, DKIM and DMARC (`p=none`) records added; test both ways
- [ ] Write and share the device guide, with a Markdown copy in `docs/guides/`
- [ ] Export the DNS records again (step 15)
- [ ] After about 2 weeks of passing mail: DMARC `p=quarantine`, then test again

## To verify

Before the customer chooses or pays:

- [ ] Microsoft prices: about €7 and €14 come from one press article, because Microsoft's price pages timed out. Whether they include VAT is unclear, although the comparison says "without VAT".
- [ ] Google prices: are €6.80 and €13.60 annual-commitment or monthly prices?
- [ ] Google group inbox: can people reply as `info@`?
- [ ] Desktop Word and Outlook: that row of the comparison is from general knowledge, not a page we read.
- [ ] The comparison page has not been checked in a browser (phone and desktop).

## Records

Values come from the provider's admin console.

- One SPF TXT record only: Google `v=spf1 include:_spf.google.com ~all` or Microsoft `v=spf1 include:spf.protection.outlook.com -all`
- Microsoft's DKIM CNAMEs are DNS only, not proxied
- `_dmarc`: `v=DMARC1; p=none; rua=mailto:<report mailbox>`

## Done when

- `info@solegal.lv` sends to and receives from an outside mailbox
- Every reader of `info@` receives its mail and can reply as `info@`
- A received message shows SPF, DKIM and DMARC as passing, also after `p=quarantine`
- 2FA is on for every user and admin, and a backup admin exists

## Open questions for discussion

- Google Workspace or Microsoft 365, and which plan? (the customer decides)
- Names of the 2–5 people, and who reads `info@`? (the customer answers)
- Any requirements on where mail is stored (client confidentiality, GDPR)? (the customer answers)

## Decisions log

Discussion (2026-11-25):

- The customer chooses the provider from a neutral comparison. We recommend no default.
- 2–5 people. Several read `info@`, so it is a shared inbox, not an alias.
- Sign-up happens together on a call: the customer enters payment and accepts the terms, the developer drives. The sign-up call may happen before step 15 finishes, but mail works only after the records are in Cloudflare.
- The developer does the email setup and the DNS, with the information the customer provides. Own named admin account, no shared passwords.
- The developer's admin role is removed at handover (step 21). Until then they can technically reach the firm's mail; the customer is told and checks whether a confidentiality or data processing agreement is needed.
- Admin recovery email and phone are never on `@solegal.lv`.
- DMARC starts at `p=none` and moves to `p=quarantine` after about 2 weeks. The step stays open until then.
- Google facts: Starter €6.80 and Standard €13.60 per user and month, before tax (official page; the page did not clearly separate annual from monthly prices). Data regions are not listed for Starter; Standard can choose the EU. Groups for Business is in Starter after domain verification; outside senders must be allowed in the group, off by default. Not found: replying as the group.
- Microsoft facts: prices rose on 1 July 2026; Basic about €7 and Standard about €14 (secondary source, VAT unclear; Microsoft's price pages timed out). EU Data Boundary covers customers with an EU sign-up location, Latvia included. Shared mailbox: no licence, 50 GB, up to 25 users, works in Outlook mobile.
