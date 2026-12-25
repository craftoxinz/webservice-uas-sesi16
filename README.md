# webservice-uas-sesi16 — Sports Tournament Manager

Initial **pnpm** + **Turborepo** monorepo foundation for the **Sports Tournament Manager** web service application.

## Monorepo Structure & Tech Stack

| Workspace         | Package        | Stack                                                                                                                                                                                              |
| ----------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/api`        | `api`          | NestJS 12 (ESM), SWC compiler, Mongoose 9 / MongoDB, `@nestjs/config` + Zod v4 (`registerAs()`), `StandardSchemaValidationPipe`, Vitest 5, Oxlint (`typeAware`), TypeScript 6                      |
| `apps/web`        | `web`          | React 19 (React Compiler enabled), Vite 8, Tailwind CSS v4, shadcn/ui (`base-rhea`, `@base-ui/react`), TanStack Router/Query/Form, Axios, Zod v4, Vitest 5 + Testing Library, Oxlint, TypeScript 7 |
| `packages/shared` | `@repo/shared` | Minimal runtime-agnostic TypeScript placeholder (not yet consumed by `apps/api` or `apps/web`), Vitest 5, Oxlint, TypeScript 6                                                                     |

## Prerequisites

- **Node.js** `^24.24.0`
- **pnpm** `12.30.1` (`devEngines.packageManager` enforces `pnpm`)
- **MongoDB** (local instance or remote URI)

## Getting Started

1. **Install dependencies** from the repository root:

   ```bash
   pnpm install
   ```

2. **Configure environment variables** by copying the example files:

   - `apps/api/.env.example` → `apps/api/.env`
   - `apps/web/.env.example` → `apps/web/.env`

   | File            | Variable       | Default / Example                             | Description                                                   |
   | --------------- | -------------- | --------------------------------------------- | ------------------------------------------------------------- |
   | `apps/api/.env` | `NODE_ENV`     | `development`                                 | Application environment (`development`, `production`, `test`) |
   | `apps/api/.env` | `PORT`         | `3000`                                        | HTTP port for the NestJS API                                  |
   | `apps/api/.env` | `CORS_ORIGIN`  | `http://localhost:5173`                       | Allowed CORS origin                                           |
   | `apps/api/.env` | `MONGODB_URI`  | `mongodb://localhost:27017/sports-tournament` | MongoDB connection URI (required)                             |
   | `apps/web/.env` | `VITE_API_URL` | `http://localhost:3000`                       | Backend API base URL                                          |

3. **Start development servers** (requires MongoDB running):

   ```bash
   pnpm dev
   ```

   - **Backend (`apps/api`):** `http://localhost:3000`
   - **Frontend (`apps/web`):** `http://localhost:5173`

## Available Scripts

Run these commands from the repository root:

| Command                      | Description                                                          |
| ---------------------------- | -------------------------------------------------------------------- |
| `pnpm dev`                   | Start all workspace dev servers (`turbo run dev`)                    |
| `pnpm build`                 | Build all workspaces (`turbo run build`)                             |
| `pnpm types:check`           | Type-check all workspaces (`turbo run types:check`)                  |
| `pnpm lint`                  | Lint all workspaces with Oxlint (`turbo run lint`)                   |
| `pnpm format`                | Format files across the repo with root Oxfmt                         |
| `pnpm format:check`          | Verify formatting across the repo with root Oxfmt                    |
| `pnpm test`                  | Run unit tests across all workspaces (`turbo run test`)              |
| `pnpm --filter api test:e2e` | Run backend e2e tests (requires `apps/api/.env` and MongoDB running) |

> **Note:** `apps/api` compiles with SWC without `typeCheck: true` for fast builds. Always run `pnpm types:check` alongside `pnpm build`.

## Documentation & Conventions

See the repository instruction files for contributors and AI coding agents:

- [AGENTS.md](./AGENTS.md) — Monorepo conventions, commands, and tooling rules
- [apps/api/AGENTS.md](./apps/api/AGENTS.md) — NestJS 12 backend conventions
- [apps/web/AGENTS.md](./apps/web/AGENTS.md) — React 19, Vite 8, TanStack, and shadcn/ui conventions
