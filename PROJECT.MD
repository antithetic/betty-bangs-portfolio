# Betty Bangs Portfolio

Living brief for people and coding agents. How to work in the repo is in the root `AGENTS.md`. Read this file before changing architecture, schema, routing, or content. Update **Status**, **Decisions**, and **Open questions** in the same change when those facts move. Do not invent product, brand, or content facts that are still blank below.

## Product

|          |                                                                            |
| -------- | -------------------------------------------------------------------------- |
| Name     | Betty Bangs                                                                |
| Kind     | Portfolio site, content edited in Sanity and rendered by Astro             |
| Audience | _Fill in: who the site is for_                                             |
| Goal     | _Fill in: what a visit should accomplish_                                  |
| Voice    | _Fill in: tone, words to use, words to avoid_                              |
| Launch   | Not started. Frontend is the Astro basics starter. Schema types are empty. |

## Stack

| Piece             | Choice                                                                     |
| ----------------- | -------------------------------------------------------------------------- |
| Monorepo          | pnpm `12.31.0` workspaces + Turborepo `2`                                  |
| Frontend          | `apps/frontend` — Astro `7`, Node `>=22.23.4`                              |
| Studio            | `apps/studio` — Sanity Studio `7` (npm name `betty-bangs`)                 |
| Shared CMS config | `packages/sanity` — `@repo/sanity`                                         |
| Language          | TypeScript in Studio and `@repo/sanity`. Astro components in the frontend. |
| Sanity project    | `4x762fub` / dataset `production`                                          |
| Studio plugins    | Structure, Vision                                                          |

Root scripts: `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm format`.

Frontend dev server (from `apps/frontend`, per its `AGENTS.md`): `astro dev --background`, then `astro dev stop`, `astro dev status`, `astro dev logs`. Default URL is `http://localhost:4321`.

Studio (from `apps/studio`): `pnpm dev` runs `sanity dev`. Deploy only when asked: `pnpm deploy`.

## Repo map

```text
apps/frontend/          Astro site. Pages, layouts, components.
apps/studio/            Sanity Studio shell (sanity.config.ts, sanity.cli.ts).
packages/sanity/        Shared Sanity defineConfig + schema export.
apps/*/AGENTS.md        Tooling notes for that app. Do not duplicate them here.
```

Workspace globs are `apps/*` and `packages/*` (`pnpm-workspace.yaml`).

## Where code goes

- **Pages and UI** live in `apps/frontend/src`. Replace the starter (`Welcome.astro`, layout title “Astro Basics”) when building real pages. Do not add CMS schema there.
- **Content model** belongs in `packages/sanity/src/schema`. Both apps depend on `@repo/sanity`. `apps/studio/schemaTypes/index.ts` is an empty leftover; do not add types there.
- **Studio wiring** (`projectId`, dataset, plugins) is duplicated today: `apps/studio/sanity.config.ts` and `packages/sanity/src/index.ts`. New schema and config changes go through `@repo/sanity`, then Studio should consume that package instead of a second copy. Do not change `projectId` or `dataset` unless asked.
- **GROQ and generated types** do not exist yet. When queries are added, keep them next to the frontend (or a path set in the Sanity CLI), then run schema extract and typegen from the Studio app. See `apps/studio/AGENTS.md`.
- **Secrets** stay in `.env` / `.env.local` (gitignored). Never put `SANITY_AUTH_TOKEN` in the frontend or in git.

## Status

- [x] Monorepo, Astro app, Studio app, `@repo/sanity` package
- [ ] Studio uses `@repo/sanity` as its only config (still a parallel `sanity.config.ts`)
- [ ] Content types
- [ ] Frontend reads Sanity
- [ ] Real pages (home is the Astro starter)
- [ ] Deploy target for the site
- [ ] Studio deploy

## Decisions

| Date       | Decision                                                               | Why                                                |
| ---------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| 2026-12-29 | Sanity content is edited in Studio and rendered by Astro in this repo. | One portfolio, two apps.                           |
| 2026-12-29 | Shared Sanity config lives in `packages/sanity`.                       | Frontend and Studio both depend on `@repo/sanity`. |

Add a row when a choice should stick (content types, styling system, hosting, image pipeline).

## Open questions

- Who is Betty Bangs, and what work should the portfolio show?
- Which content types are needed (projects, pages, site settings, media)?
- Visual direction: type, color, motion, references.
- Where the Astro site and Studio are hosted.
- Public vs. draft content, and whether preview or visual editing is required.

## Commands cheat sheet

```sh
pnpm install          # repo root
pnpm dev              # frontend + studio via Turbo
pnpm --filter frontend dev
pnpm --filter betty-bangs dev
pnpm build
pnpm lint
pnpm format
```
