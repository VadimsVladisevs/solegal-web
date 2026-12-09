# 18 — Design D: feedback and mockup approval

**Status:** 🟡 In progress · the customer reviews the live demo (step 19)
**Depends on:** —
**Milestone:** M5

## Goal

The customer approves a mockup of the final site, based on design D and their comments, before we implement it.

## Scope

- Record the customer's comments and turn each into a concrete change
- A mockup as a shareable private page, for mobile and desktop
- Feedback rounds until written approval

**Out of scope:** code changes (step 19).

## Customer's comments (received 2026-12-09)

| # | Comment | Change |
|---|---|---|
| 1 | Riga by day, a good photo | New hero photo; the overlay is light over the sky and dark only behind the text, which moves below the skyline |
| 2 | Remove the top menu | No Menu button and no full-screen menu |
| 3 | Widen the green strip, or center the 3 languages in it | The strip grows from 48px to the header height (80px), with the languages vertically centered |
| 4 | Remove About | The section and every link to it go |
| 5 | Real estate → immigration | "Immigration law" / "Migrācijas tiesības" / "Миграционное право", globe icon |
| 6 | Column photo is fine as an idea, but this one has a crack | New band photo |
| 7 | Remove the staff | The Team section and every link to it go |
| 8 | 2 names in Contacts | Two person cards (name, own email, own phone) and the office card |
| 9 | Links to the privacy policy and cookies | Footer links to two pages per locale |

## Mockup

[SO Legal design review](https://claude.ai/artifact/G9QJWRLeyxzhaCBAhEh5px) (private; share it from its Share menu). It switches between photos, languages and desktop / phone.

| Photo | Source (Wikimedia Commons) | Author | License |
|---|---|---|---|
| Riga A | Riga (33844464828).jpg | Jorge Franganillo | CC BY 2.0, needs a credit |
| Riga B | Riga (49883238926).jpg | Jorge Franganillo | CC BY 2.0, needs a credit |
| Riga C | RigaSkyline.jpg | Ikars | Public domain |
| Columns A | Columns, Byron R. White U.S. Courthouse, Denver, Colorado LCCN2010719071.tif | Carol M. Highsmith | Public domain |
| Columns B | Portico northern gallery École Militaire Cour d'Honneur Paris.jpg | Jebulon | CC0 |

## Tasks

- [x] Record the comments here
- [x] Discuss them and agree on the changes
- [x] Build the mockup
- [ ] Customer review, on the live demo with the photo switcher
- [ ] Written approval recorded in the Decisions log

## Done when

- The customer has approved the design in writing, with their photo choice

## Open questions for discussion

- Which Riga photo and which column photo?
- Is the photo credit in the footer acceptable (Riga A and B)?
- The two names, with emails and phones, spelled for each language
- Does "Why clients choose us" stay? The comments don't mention it.
- Partners section (step 08): now or later?

## Decisions log

- 2026-11-25: the customer chose design D (Classic); comments to follow.
- 2026-12-09: mockup first, then code (step 19).
- 2026-12-09: each person in Contacts has their own email and phone.
- 2026-12-09: the privacy and cookies pages show a "text is being prepared" note until step 20.
- 2026-12-09: on phones the logo plate moves left and the languages sit on the right of the strip.
- 2026-12-09: proposed in the mockup: the hero keeps two buttons, Contact us and Learn more (to Services).
- 2026-12-09: the customer reviews the real site on GitHub Pages instead of the mockup, with every photo option switchable.
