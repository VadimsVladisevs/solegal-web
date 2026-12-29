# Master Plan — solegal-web

## Goal

Build a static, multilingual (`en`, `lv`, `ru`) one-page law-firm website, responsive and mobile-first, that presents the firm, its practice areas and its contacts, with a Partners section later. A demo runs on GitHub Pages. The customer chose design D (2026-11-25), and the goal now is a production site the customer owns: `solegal.lv`, business email, their GitHub, Cloudflare hosting and Sanity CMS.

## Scope

**Done (demo):** project setup, design system, i18n, content layer with local content, core pages, SEO, CI/CD to GitHub Pages.

**In scope (now):** domain, DNS, email and GitHub accounts with guides for the customer, final design D, real content, Cloudflare Workers hosting, Sanity CMS, go-live.

**Cross-cutting requirement:** mobile compatibility. Every step that touches UI must work on phones, tablets and desktops; see [design.md](../design.md#mobile--responsive).

**Out of scope:** database, authentication, user accounts, server-side logic.

See [architecture.md](../architecture.md) for the stack and design decisions.

## Status

Legend: 📝 Draft (needs discussion) · 🔵 Ready · 🟡 In progress · ✅ Done

| # | Step | Status | Depends on | Milestone |
|---|---|---|---|---|
| 01 | [Project setup](01-project-setup.md) | ✅ Done | — | M1 |
| 02 | [Design discussion](02-design-discussion.md) | ✅ Done | — (parallel with 01) | M1 |
| 03 | [i18n & content layer](03-i18n-content-layer.md) | ✅ Done | 01 | M1 |
| 04 | [Layout & design system](04-layout-design-system.md) | ✅ Done | 02, 03 | M2 |
| 05 | [Core pages](05-core-pages.md) | ✅ Done | 04 | M2 |
| 06 | [SEO & metadata](06-seo-metadata.md) | ✅ Done | 05 | M2 |
| 07 | [CI/CD → GitHub Pages](07-ci-cd-github-pages.md) | 🟡 In progress | 01 (pipeline), 05 (live site) | M2 |
| 12 | [Services section](12-services-section.md) | ✅ Done | 05 | M2 |
| 13 | [Modern redesign: variants D and E](13-modern-redesign.md) | ✅ Done | 05 | M2 |
| 14 | [Domain](14-domain.md) | 🟡 In progress · with customer | — | M4 |
| 15 | [Cloudflare account and DNS](15-cloudflare-dns.md) | 🔵 Ready | 14 | M4 |
| 16 | [Business email](16-business-email.md) | 🔵 Ready · waiting for customer | 15 | M4 |
| 17 | [GitHub organization and production repo](17-github-organization.md) | 📝 Draft | 16 | M4 |
| 18 | [Design D: feedback and mockup approval](18-design-d-approval.md) | 🟡 In progress · customer reviews the live demo | — | M5 |
| 11 | [Final design variant: keep only D](11-final-design-variant.md) | ✅ Done | 05 | M5 |
| 19 | [Implement the approved design](19-design-d-implementation.md) | 🟡 In progress · photo choice open | 11, 18 | M5 |
| 22 | [UI refinement](22-ui-refinement.md) | 🟡 In progress | 11 | M5 |
| 23 | [Design option C](23-design-option-c.md) | 🟡 In progress · customer chooses | 22 | M5 |
| 20 | [Content and legal texts](20-content-legal.md) | 📝 Draft | 18 | M5 |
| 09 | [Cloudflare hosting](09-cloudflare-pages.md) | 📝 Draft | 11, 15, 17 | M5 |
| 10 | [Sanity CMS](10-sanity-cms.md) | 📝 Draft | 09, 19 | M6 |
| 21 | [Testing, go-live and handover](21-testing-go-live.md) | 📝 Draft | 09, 10, 16, 19, 20 | M6 |
| 08 | [Partners section](08-partners-section.md) | 📝 Draft · backlog (ask in 18) | 05 | M3 |

The account steps (14–17) and the design steps (18, 11, 19) run in parallel. Step 11 was merged into `main`, where work and plans continue until step 17. The `concept` branch keeps all variants.

## Milestones

- **M1 — Foundation & design** (01–03): a working project skeleton, an approved design, and i18n + content layer in place.
- **M2 — Demo site live** (04–07, 12, 13): all core pages in 3 locales, SEO-ready, auto-deployed to GitHub Pages.
- **M3 — Partners** (08): Partners section added.
- **M4 — Accounts** (14–17): the customer owns the domain and email; Cloudflare DNS and the GitHub organization exist, run by the developer until the handover in M6.
- **M5 — Production site** (18, 11, 19, 20, 09): the approved design with real content, hosted on Cloudflare Workers.
- **M6 — CMS and launch** (10, 21): content in Sanity, site live on `solegal.lv`, handover done.

## How to use this plan

1. Pick the next step whose dependencies are ✅ Done.
2. If it is 📝 Draft, discuss it with the user first and record the decisions in its *Decisions log*, then set it to 🔵 Ready.
3. Set it to 🟡 In progress while you implement it, and tick the task checkboxes as you go.
4. When every *Done when* criterion is verified, set it to ✅ Done, both here and in the sub-plan file.
5. Track new work as a new numbered sub-plan with its own row in this table.
