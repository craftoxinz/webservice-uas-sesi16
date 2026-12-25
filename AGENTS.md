# AGENTS.md

## Monorepo Overview

This repository (`webservice-uas-sesi16`) is a **pnpm** + **Turborepo** monorepo targeting **Node.js 24**.

### Workspaces (`pnpm-workspace.yaml`)

> **Nested `AGENTS.md`:** Always read a workspace's own `AGENTS.md` before planning or editing code inside it.

- `apps/api` (`api`) — **NestJS 12** backend (ESM, SWC compiler, centralized Zod-validated config in `apps/api/src/config/` via `registerAs()`, CORS from `appConfig`, global `StandardSchemaValidationPipe`, graceful shutdown via `app.enableShutdownHooks()`, Vitest unit & e2e tests, TypeScript 6, Oxlint with `options.typeAware: true`) — see `apps/api/AGENTS.md` (ignore its `npm` examples and always use `pnpm` instead).
- `apps/web` (`web`) — **React 19 + Vite 8** frontend (`@vitejs/plugin-react` with React Compiler enabled, Tailwind CSS v4 via `@tailwindcss/vite`, shadcn/ui `base-rhea`, TanStack Router/Query/Form, TypeScript 7 with `strict: true`, Oxlint with `react` & `jsx-a11y`, Vitest + Testing Library) — see `apps/web/AGENTS.md`.
- `packages/shared` (`@repo/shared`) — Minimal runtime-agnostic TypeScript placeholder for shared code between `apps/api` and `apps/web` (not yet consumed by either app; Vitest, TypeScript 6, Oxlint without `node`/browser globals).

## Package Manager & Dependencies

- **Always use `pnpm`** (never `npm` or `yarn`); `devEngines.packageManager` enforces `pnpm` (`onFail: "error"`).
- Scope workspace commands with `--filter`, e.g. `pnpm --filter api <cmd>` or `pnpm --filter web <cmd>`.
- **Shared dependency versions use `catalog:`** in `pnpm-workspace.yaml` (currently `@types/node`, `oxlint`, `vite`, `vitest`, `zod`). Reference shared tooling as `"catalog:"` in workspace `package.json` files instead of duplicating version ranges.
- Native build scripts are controlled via `allowBuilds` in `pnpm-workspace.yaml` (currently `@swc/core`).
- Package-bundled agent skills are controlled via `permissions` in `pnpm-workspace.yaml` (currently `@tanstack/react-router` and `@tanstack/router-plugin`); `pnpm` links them into `.agents/skills/` and ignores them via `.agents/skills/.gitignore`.
- **TypeScript version split:** `apps/api` uses TypeScript 6 for NestJS decorator metadata compatibility, while `apps/web` uses TypeScript 7. Do not force them onto one major version in `catalog:`. When adding shared code in `packages/*`, use TypeScript syntax compatible with both.

## Root Commands & Verification

Run commands from the repository root:

- `pnpm dev` — Start all workspace dev servers (`turbo run dev`, persistent, uncached).
- `pnpm build` — Build all workspaces (`turbo run build`, cached `dist/**` outputs; `inputs` includes `.env*`).
- `pnpm types:check` — Type-check all workspaces (`turbo run types:check`).
- `pnpm lint` — Lint all workspaces via Oxlint (`turbo run lint`).
- `pnpm format` / `pnpm format:check` — Format or verify formatting across the whole repo via root Oxfmt.
- `pnpm test` — Run unit tests across workspaces (`turbo run test`; `apps/api`, `apps/web`, and `packages/shared` Vitest).
- `pnpm --filter api test:e2e` — Run backend e2e tests (not wired into `turbo.json`).

### Important Build Caveat

`apps/api` compiles with SWC (`apps/api/nest-cli.json`) without `typeCheck: true` for fast builds. `pnpm build` alone does **not** type-check `apps/api` — always run `pnpm types:check` alongside `pnpm build`.

Before wrapping up changes, run the relevant verification suite (`pnpm format:check`, `pnpm lint`, `pnpm types:check`, `pnpm build`, `pnpm test`).

## Formatting, Linting & Repo Conventions

- **Formatting (`.oxfmtrc.json`, `.editorconfig`, `.gitattributes`):**
  - Formatting is centralized at the root with `oxfmt` (do not add `oxfmt` or duplicate `format:check` scripts inside `apps/*`).
  - Style rules: single quotes (`jsxSingleQuote: false`), 2-space indent, semicolons, trailing commas (`all`), `printWidth: 100`, `sortImports: {}`.
  - In `apps/web/**`, Oxfmt runs `sortTailwindcss` against `apps/web/src/index.css` (recognizing `cn`, `clsx`, `cva`). Keep custom base rules inside `@layer base` in `apps/web/src/index.css` so Tailwind v4 utility classes are not overridden.
  - `.oxfmtrc.json` intentionally ignores `**/dist/**`, `**/.turbo/**`, `**/.tanstack/**`, `**/coverage/**`, `**/.github/**`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `**/package.json`, `**/tsconfig*.json`, `**/routeTree.gen.ts`, and `**/.agents/skills/**`.
  - Line endings are LF everywhere (`.editorconfig`, root `.gitattributes`), except `*.bat`/`*.cmd` (CRLF).
- **Linting (`apps/*/.oxlintrc.json`, `packages/*/.oxlintrc.json`):**
  - Each workspace owns its own `.oxlintrc.json` matching its runtime (`node` + `vitest` override in `apps/api`; `browser` + `node` override for `*.config.*` in `apps/web`; runtime-agnostic + `vitest` override in `packages/shared`).
  - In Oxlint, setting `plugins` inside an `overrides` entry **replaces** the base `plugins` array — list the full plugin set whenever overriding `plugins`.
- **Git & Environment Files:**
  - A single root `.gitignore` and root `.gitattributes` govern the whole monorepo; avoid duplicating them inside `apps/*` unless a workspace has truly unique artifacts.
  - `.env` and `.env.*` are ignored everywhere; add or update `.env.example` when introducing new environment variables.
