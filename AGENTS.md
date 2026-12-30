# AGENTS.md

How to work in this repo. Product facts, status, and decisions live in `PROJECT.MD`. Update that file in the same change when those facts move. Do not invent audience, voice, content, or brand details that are still blank there.

The nearest `AGENTS.md` applies while you edit that app. This file wins on anything the app file contradicts.

| When you edit     | Also read                  |
| ----------------- | -------------------------- |
| `apps/frontend`   | `apps/frontend/AGENTS.md`  |
| `apps/studio`     | `apps/studio/AGENTS.md`    |
| `packages/sanity` | This file and `PROJECT.MD` |

## Commands

Run from the repo root unless noted. Package manager is pnpm `12.31.0`. Frontend needs Node `>=22.23.4`.

```sh
pnpm install
pnpm dev                              # Turbo: frontend + studio
pnpm --filter frontend dev
pnpm --filter betty-bangs dev         # Studio
pnpm build
pnpm lint
pnpm format
```

Frontend dev server, from `apps/frontend`:

```sh
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

Default site URL is `http://localhost:4321`.

## Where code goes

```text
apps/frontend/src       pages, layouts, components
packages/sanity/src     Sanity defineConfig and schema
apps/studio             Studio shell only (sanity.config.ts, sanity.cli.ts)
```

- Schema types go in `packages/sanity/src/schema` and are exported from that package. Do not add types to `apps/studio/schemaTypes/` (empty starter leftover). The Studio `AGENTS.md` section that says `schemaTypes/` is the Sanity starter default; ignore it.
- `projectId` is `4x762fub` and the dataset is `production`. Do not change either unless asked.
- Studio config is still copied in `apps/studio/sanity.config.ts` and `packages/sanity/src/index.ts`. New config goes through `@repo/sanity`. When you touch Studio wiring, make Studio consume that package instead of growing the copy.
- GROQ and generated types do not exist yet. Put queries with the frontend (or a path set in the Sanity CLI). From `apps/studio`, run `npx sanity schema extract && npx sanity typegen generate` after the schema changes.
- Pages and UI stay in `apps/frontend`. The home page is still the Astro starter (`Welcome.astro`, layout title “Astro Basics”). Replace it only when the task is to build real pages.
- Match the style of the file you are editing. Studio’s `package.json` sets Prettier to single quotes, no semicolons, and a print width of 100. Root `pnpm format` uses Prettier defaults until a root config exists.

## Sanity

Before Sanity work, check whether Sanity MCP tools are available. If they are not, offer `npx sanity@latest mcp configure` and wait for a yes.

- Run Studio CLI commands from `apps/studio`.
- Keep `SANITY_AUTH_TOKEN` in `.env.local` only. Never copy it into the frontend or into git.
- If the project is still unclaimed, follow `apps/studio/AGENTS.md` and ask the user to claim it before deploy.
- Deploy Studio (`pnpm deploy` in `apps/studio`) only when asked.
- Consult the Sanity best-practices skill before schema, GROQ, TypeGen, or Studio structure work.

## Frontend

- Consult [Astro docs](https://docs.astro.build) before routing, components, content, or styling work. The guides linked from `apps/frontend/AGENTS.md` are the right starting points.
- Do not add React, Tailwind, or another UI framework unless the task asks for it.
- After a user-visible change, verify the flow in the browser (click and navigate, not a single screenshot). If you cannot, say what you could not verify.

## Working rules

- Change only what the task needs. Do not scaffold a design system, content model, or extra apps alongside the requested fix.
- Prefer existing packages and scripts over new dependencies.
- Do not commit, push, or deploy unless asked.
- Do not put secrets in source, frontend env files, or commits (`.env`, `.env.local`, tokens, keys).
- Do not edit `pnpm-lock.yaml` by hand. It is gitignored in this repo; leave that policy alone unless asked.
- When a task is done, run the narrowest check that covers it (`pnpm --filter <pkg> build` or `lint`). Say what you ran and what you did not run.
