# 14 — Domain (`solegal.lv`)

**Status:** 🟡 In progress
**Depends on:** —
**Milestone:** M4

## Goal

The customer owns `solegal.lv`, bought at [nic.lv](https://www.nic.lv/en/domain-name-registration) with a step-by-step guide we give them.

## Scope

- A guide as a shareable private page, in English: check the name, register, pay, confirm, renew
- The firm is the domain holder; the contact email is one they already use, never `@solegal.lv` (they could not receive recovery mail if the domain breaks)

**Out of scope:** DNS and nameservers (step 15).

## Tasks

- [x] Verify nic.lv's rules, login method and price
- [x] Write the guide: [Buying solegal.lv](https://claude.ai/artifact/1EctmtMjN3abtgKJkng2cC) (private), with a [Markdown copy](../guides/buying-solegal-lv.md)
- [ ] Share the guide with the customer
- [ ] The customer registers and pays (5 years)
- [ ] Confirm the holder in WHOIS and the contact email; record the end date

## Done when

- WHOIS shows `solegal.lv` registered to the firm
- The customer can log in to nic.lv, and the renewal date is recorded

## Open questions for discussion

- Which person at the firm does the purchase, and which existing email is the contact? (the customer decides)
- nic.lv's registration form could not be seen from outside; adjust the guide if the customer's screens differ.

## Decisions log

Discussion (2026-11-25):

- Buy directly at nic.lv. It listed €12.00/year without VAT, payable by card or bank transfer.
- `solegal.lv` was free in the nic.lv WHOIS on 2026-11-25.
- The firm is registered, so it is the holder from day one.
- The customer takes every role (login, administrative and technical contact).
- 5 years: €46.00 + VAT. Only `solegal.lv`; `so-legal.lv` and `solegal.eu` were also free, `solegal.com` is taken.
- Technical details stay empty at registration and are set in step 15.
- nic.lv facts: the activation link expires in 48 hours; pay the prepayment invoice within 14 days; invoice details can't change after payment; a renewal invoice comes one month before expiry, and no automatic renewal was found; company contact data is public in WHOIS; a holder change needs a signed request. The Policy and FAQ disagree on what happens after a missed payment.
- Guides for the customer (steps 14–16 and the editor guide in 10) are shareable private pages in English.
