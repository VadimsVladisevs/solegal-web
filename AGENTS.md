# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, etc.) working in this repository.

## Project

**solegal-web** is a static, multilingual, one-page website for a law firm. It presents:

- company information (About)
- the team
- contacts (email, phone)
- a **Partners** section (planned for later)

The site is **mobile-first and responsive**: it must work on phones, tablets and desktops.

The customer chose design D. This repository has two long-lived branches:

- `main` is the **demo** with design variants A–E. Every push deploys it to GitHub Pages.
- `production` has only design D and the current plans. New work happens here. **Never merge it into `main`**: that would replace the demo.

In step 17 the `production` code moves to the customer's private repo. It will run on **Cloudflare Workers** (static files) with **Sanity CMS** (see [architecture](docs/architecture.md) and the [master plan](docs/plans/00-master-plan.md)).

## Stack (summary)

- React 19 + TypeScript (strict)
- React Router v8 (framework mode) on Vite, prerendered to static HTML (`ssr: false` + `prerender`)
- Tailwind CSS v4
- i18n: `en` (default), `lv`, `ru`; all routes are locale-prefixed (`/en/...`)
- Vitest + React Testing Library, Playwright
- ESLint + Prettier

Full details and rationale: [docs/architecture.md](docs/architecture.md).

## Repository layout (planned)

```
app/
  routes/            # route modules, under the :lang segment
  components/        # shared UI components
  content/{en,lv,ru}/  # local typed content (demo content source)
  lib/content/       # content access layer (ContentSource interface + implementations)
  lib/i18n/          # locale config, dictionaries, useT()
public/              # static assets, _redirects/_headers (Cloudflare)
e2e/                 # Playwright tests
docs/
  architecture.md    # stack and architecture
  design.md          # design tokens and look & feel (created in step 02)
  plans/             # master plan + numbered sub-plans
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the prerendered static site into `build/client` |
| `npm run preview` | Serve the built site locally under `BASE_PATH` |
| `npm run test` | Unit/component tests (Vitest) |
| `npm run test:e2e` | E2E smoke tests (Playwright, Chromium); builds and serves the site first |
| `npm run lint` | ESLint + Prettier check |
| `npm run typecheck` | Route typegen + `tsc` |
| `npm run format` | Format code with Prettier (Markdown is hand-formatted and ignored) |

Node 24 (`.nvmrc`), npm. A husky pre-commit hook runs lint-staged (ESLint `--fix` + Prettier on staged files). Set `BASE_PATH` from PowerShell or CMD; Git Bash rewrites `/` into a Windows path.

## Planning workflow

All work is driven by plans in [docs/plans/](docs/plans/).

1. **Start from [docs/plans/00-master-plan.md](docs/plans/00-master-plan.md).** It lists every step and its status.
2. **Work on one sub-plan at a time**, in order, unless the master plan says steps can run in parallel.
3. **Discuss before you build.** A sub-plan with status 📝 Draft must be discussed with the user and refined first. Record decisions in its *Decisions log*, then set it to 🔵 Ready. Do not implement a Draft sub-plan.
4. **Keep the status current while working.**
   - When you start a sub-plan, set it to 🟡 In progress, both in the sub-plan file and in the master table.
   - Tick task checkboxes as you finish them.
5. **Finish only after verifying.** When every *Done when* criterion is verified (commands run, output checked), set ✅ Done in the sub-plan and in the master table.
6. **Track new work as a sub-plan.** Add a new numbered file in `docs/plans/` and a row to the master table. Do not grow an existing sub-plan beyond its goal.

Status legend: 📝 Draft (needs discussion) · 🔵 Ready · 🟡 In progress · ✅ Done

## Conventions

- **No hardcoded user-visible strings.** All text goes through i18n dictionaries or localized content.
- **Every page exists in all three locales** (`en`, `lv`, `ru`).
- **Pages get content only through the content access layer** (`app/lib/content/`). Never import content files directly from routes or components, so Sanity can replace the local source later.
- **Mobile-first and responsive.** Every page works from 320px wide with no horizontal scroll, and touch targets are at least 44 × 44px. Check mobile and desktop viewports (see [design](docs/design.md#mobile--responsive)).
- **Colors, fonts and spacing come only from design tokens** (Tailwind theme), never as ad-hoc values.
- **The base path is never hardcoded.** It comes from `BASE_PATH`, because the site is served under `/solegal-web/` on GitHub Pages and at `/` on Cloudflare.
- TypeScript strict mode; avoid `any`.
- Make small, surgical changes; match the existing style.
- Before claiming work is done, run `lint`, `typecheck` and `test` (and `test:e2e` when routes or layout changed).
