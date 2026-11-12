# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business and private clients, served about equally. The site must not favor one group. They come to judge whether SO Legal is credible and the right fit, then make contact by email or phone. They read in Latvian, English or Russian, mostly on their phones.

## Product Purpose

A one-page, multilingual (`lv`, `en`, `ru`) website for SO Legal, a law firm in Riga, Latvia. It presents the firm (About), its practice areas (Services), its team and its contacts, and later its partners. It succeeds when a prospective client trusts the firm enough to get in touch.

The site is currently a **prototype** (a demo on GitHub Pages). The customer has not yet chosen between the design variants A–E (see [docs/design.md](docs/design.md) and step 11).

## Positioning

**Small and personal.** SO Legal is a small team, and clients deal directly with the partners. Expertise is deep, but the firm is not large. Don't present it as a big full-service firm.

## Operating Context

- Visitors usually arrive by referral or search, check the team and the practice areas, then tap to email or call (`mailto:`, `tel:`).
- The customer will manage the content: Sanity CMS is planned (step 10), with hosting on Cloudflare Pages (step 09). Every text, photo and list must therefore come from the content layer, never be hardcoded.

## Capabilities and Constraints

- Sections: Header, Hero, About, Services, Team, Contact, Footer. Partners will follow later (step 08).
- Every page exists in all three locales. Copy length differs a lot between LV, EN and RU, so layouts must handle it.
- Static and prerendered. No accounts, no forms, no server-side logic.
- The base path depends on the host (`/solegal-web/` on GitHub Pages, `/` on Cloudflare).
- Stack and conventions: see [AGENTS.md](AGENTS.md) and [docs/architecture.md](docs/architecture.md).
- **Undecided:** the final design variant, the final copy, and whether stock photos stay or are replaced by the customer's own photos.

## Brand Commitments

- Name: **SO Legal**. Its logo is the only confirmed brand asset (`docs/images/logo.jpg`, with vector reconstructions in `docs/images/logo*.svg`), together with the brand green taken from it (`docs/images/main-color.jpg`).
- The voice is not defined yet. The current hero line ("Clear legal advice for business and private clients") is demo copy.

## Evidence on Hand

- **Real now:** the logo and the brand color.
- **Coming from the customer:** the real team (names, roles, photos, bios), contact details, the list of practice areas, and the list of partners.
- **Demo only:** all body copy (lorem ipsum), team members, contacts, the numbers in variant E, and the "why clients choose us" points in variant D.
- Do not invent testimonials, client names, case results, awards, years in practice or statistics. Leave a visible placeholder until the customer supplies the fact.

## Product Principles

1. **Trust before persuasion.** The site's job is to make a careful client comfortable getting in touch, not to hard-sell.
2. **Personal, not corporate.** Show the people. The partners are the product.
3. **Equal in three languages.** LV, EN and RU are first-class. No locale is a degraded translation or layout.
4. **Customer-owned content.** Everything visible is editable content, ready for the CMS.
5. **Phone first.** Contact is one tap away on a phone.

## Accessibility & Inclusion

WCAG 2.x AA contrast; at least 44 × 44px touch targets; works from 320px wide with zoom never blocked; respects reduced motion (see [docs/design.md](docs/design.md#mobile--responsive)).
