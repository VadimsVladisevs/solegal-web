# 10 — Sanity CMS

**Status:** 📝 Draft
**Depends on:** 09, 19
**Milestone:** M6

## Goal

Content editors manage all site content in Sanity. Publishing content triggers a rebuild, and the deployed site stays fully static.

## Already prepared (by earlier steps)

- Content access layer with a `ContentSource` interface (step 03)
- Content types designed to map 1:1 to Sanity schemas
- Loaders run at build time (prerender), so Sanity is queried only during the build

## Scope

- Sanity project + dataset; Sanity Studio setup
- Schemas mirroring `SiteSettings`, `Service`, `TeamMember`, `ContactInfo`, `Partner`, with localization for `en` / `lv` / `ru`
- "UI strings" singleton (localized, one field per `Dictionary` key) served via `getDictionary`, with a build-time check for empty/missing keys (fail the build or fall back to `en`, to be decided)
- `sanitySource` implementing `ContentSource` (GROQ, build-time fetch)
- Source selection via `CONTENT_SOURCE` env
- Migrate the demo content into Sanity
- Webhook on publish → Cloudflare Workers deploy hook
- Images via the Sanity image CDN (or downloaded at build time)
- Editor guide as a shareable private page, in English

## Tasks

- [ ] Create the Sanity project and dataset
- [ ] Set up Studio (location to be decided)
- [ ] Define schemas with localization
- [ ] Implement `sanitySource` with typed GROQ queries
- [ ] Wire env-based source selection and add Sanity variables to `.env.example`
- [ ] Content migration script
- [ ] Publish webhook → deploy hook
- [ ] Tests: content source contract tests run against both sources
- [ ] Editor guide
- [ ] Update docs

## Done when

- A production build with `CONTENT_SOURCE=sanity` renders identically to the local content
- Publishing in Sanity triggers a rebuild, and the change is live
- No Sanity token is exposed in the client bundle

## Open questions for discussion

- Localization: document-level or field-level?
- Studio: a folder in this repo, a separate repo, or Sanity-hosted?
- Free or paid plan: are editors as administrators acceptable?
- Who are the editors, and what may they edit?
- Are unpublished drafts hidden on a public dataset? (verify)
- Image handling: Sanity CDN or local copies?

## Decisions log

Discussion (2026-11-25):

- Sanity stays. Studio hosting leans to Sanity-hosted; start on the Free plan.
- Free plan per sanity.io/pricing: 20 seats, only Administrator and Viewer roles, 2 public datasets, 10k documents. The Editor role needs a paid plan (Growth, about $15 per seat per month).
