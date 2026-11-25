# 09 — Cloudflare hosting (Workers)

**Status:** 📝 Draft
**Depends on:** 11, 15, 17
**Milestone:** M5

## Goal

Run the production site on Cloudflare Workers (static files) in the firm's Cloudflare account (step 15), on `solegal.lv`.

## Already prepared (by earlier steps)

- Static build output (`build/client`), deployable as-is
- The base path is configurable via `BASE_PATH` (`/` on Cloudflare)
- Drafted `public/_headers`

## Scope

- Create the Worker (static files only, no server code) connected to the production repo
- Build settings: build command, output directory, Node version, `BASE_PATH=/`, `SITE_URL=<production origin>`, `SITE_INDEXABLE=true`
- Verify `_headers`, the 404 page and the browser-language redirect at `/`
- Content-Security-Policy (left over from step 07)
- Custom domain + HTTPS (DNS from step 15); the public launch is step 21
- Preview deployments per PR
- Deploy hook URL, for Sanity in step 10

## Tasks

- [ ] Create the Worker
- [ ] Configure build settings and env variables
- [ ] Verify headers, 404 and the `/` redirect
- [ ] Set up the custom domain
- [ ] Enable preview deploys
- [ ] Create a deploy hook
- [ ] Update `docs/architecture.md` and AGENTS.md

## Done when

- The production domain serves the site over HTTPS, not indexed until step 21
- `/` redirects by browser language; security headers are present
- A failing check blocks a deploy
- PRs get preview URLs

## Open questions for discussion

- How do failed checks block a deploy, also for builds triggered by the CMS?
- Keep the site private (e.g. Cloudflare Access) until launch?
- Cloudflare Web Analytics?

## Decisions log

From step 06 (2026-10-26):

- Production must set `SITE_URL` and `SITE_INDEXABLE=true`; the demo defaults keep every page `noindex`.
- Analytics was deferred here; Cloudflare Web Analytics is the candidate (no cookies, no consent banner).

Discussion (2026-11-25):

- Workers with static files instead of Pages: Cloudflare's docs say "Start new projects with Workers", and Workers supports `_headers`, Git builds, deploy hooks and preview URLs. The file keeps its old name so links still work.
- Production repo: a new private one (step 17). The account and DNS moved to step 15.
- The planned 302 from `/` to `/en/` is dropped. It contradicted step 07, which keeps the browser-language redirect.
