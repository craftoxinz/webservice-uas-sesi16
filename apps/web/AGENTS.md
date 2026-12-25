# AGENTS.md

## Overview

`apps/web` (`web`) is a **React 19 + Vite 8** SPA using Tailwind CSS v4, shadcn/ui (`base-rhea`), TanStack Router, TanStack Query, TanStack Form, Axios, Zod, and Vitest.

- Always use **`pnpm --filter web <cmd>`** (never `npm` or `yarn`).

## Runtime & React Compiler

- **Pure SPA (`rsc: false`):** No Next.js and no React Server Components. **Do not** add `'use client'` directives.
- **React Compiler is enabled** (`react({ compiler: true })` in `vite.config.ts`). Avoid manual `useMemo`, `useCallback`, or `React.memo` unless profiling proves it is needed.

## TypeScript & Path Alias

- **TypeScript 7** with `strict: true`, `verbatimModuleSyntax: true`, and `erasableSyntaxOnly: true`.
  - Use `import type` for type-only imports.
  - Avoid non-erasable syntax (e.g. runtime `enum` or `namespace`).
- Use the **`@/*`** path alias (`./src/*`, resolved natively by Vite `resolve.tsconfigPaths: true`).

## TanStack Router & Query

- **File-based routing** lives in `src/routes/` with `autoCodeSplitting: true` via `@tanstack/router-plugin`.
  - **Do not** edit `src/routeTree.gen.ts` manually, and let the plugin manage route paths in `createFileRoute()`.
  - Rely on TanStack Router's type inference — avoid casting route params, search params, or loader data.
- `RouterContext` (`src/routes/__root.tsx` & `src/router.tsx`) provides `queryClient` with `defaultPreload: 'intent'`, `defaultPreloadStaleTime: 0`, and `scrollRestoration: true`.
  - Prefer `queryOptions()` + `context.queryClient.query({ ...opts, staleTime: 'static' })` in route loaders with `useSuspenseQuery(opts)` in components over fetching inside `useEffect`.
- Official TanStack agent skills (`react-router`, `router-plugin`, `router-query`) are linked into root `.agents/skills/` via `pnpm` (`pnpm-workspace.yaml` → `permissions`).

## TanStack Form & Validation (Zod)

- Use **`@tanstack/react-form`** with **`zod`** (`catalog:`).
- Let TypeScript infer form types from `defaultValues` (or `formOptions`) instead of passing manual generics to `useForm()`.
- Subscribe to form state selectively with `form.Subscribe` (with a `selector`) or selector hooks rather than subscribing to the entire form store.
- Standard Schema (Zod) validators only validate input and do not pass transformed output into `onSubmit`; re-parse with the Zod schema inside `onSubmit` when you need transformed values.
- On submit, always call `e.preventDefault(); e.stopPropagation(); form.handleSubmit()`. Wire `aria-invalid` / `data-invalid` to shadcn `Field` / `FieldError` (`src/components/ui/field.tsx`).

## HTTP Client & Environment

- Use the centralized Axios instance `api` in `src/lib/api.ts` (configured via `import.meta.env.VITE_API_URL`).
- When adding new `VITE_*` env vars, declare them in `src/vite-env.d.ts` and document them in `apps/web/.env.example`.

## UI, Styling & Theme

- **shadcn/ui** (`components.json`: `style: "base-rhea"`, `rsc: false`, `iconLibrary: "lucide"`, `@base-ui/react` primitives — no Radix).
- Always run shadcn CLI commands scoped to `apps/web` via `pnpm --filter web exec shadcn <cmd>` (e.g. `info --json`, `docs <component>`, `add <component> --dry-run`) instead of running bare `shadcn` from the monorepo root, so `apps/web/components.json` and the local `shadcn` package are resolved.
- After running `shadcn add`, remove any generated `'use client'` directives. Keep `shadcn/ui` generated `cn` imports in `src/components/ui/` as produced by the CLI (`import { cn } from 'cn';`). In app code, you can import `cn` from `@/lib/utils` or `'cn'`.
- **Tailwind CSS v4** via `@tailwindcss/vite`: use v4 utilities (e.g., `bg-primary/50`, `shrink-*`, `grow-*`, not deprecated v3 `*-opacity-*` or `flex-shrink-*`), and keep custom base styles inside `@layer base` in `src/index.css` so utility classes are not overridden. Oxfmt automatically runs `sortTailwindcss`.
- Dark mode is managed via `src/hooks/use-appearance.ts` (`useAppearance`, `initializeTheme`), synced with the inline anti-FOUC script in `index.html` using `localStorage` key `'appearance'`. Use semantic CSS variable tokens from `src/index.css` for surfaces, text, borders, and repeated status colors (add new tokens in `:root`, `.dark`, and `@theme inline` only when reused across the app); reserve raw Tailwind colors with `dark:` for one-off or decorative accents.

## Testing & Linting

- **Vitest + `jsdom` + Testing Library** (`vitest.config.ts` merges `vite.config.ts`; global setup and shared test helpers live in `src/test/`).
- **Test placement (`src/**/*.test.{ts,tsx}`):**
  - **Unit & component tests:** Colocate beside the source file (e.g., `src/lib/utils.test.ts`, `src/components/ui/button.test.tsx`).
  - **Integration tests** (multi-component, form, or route flows): Colocate beside the feature/route inside `src/` (e.g., `src/routes/**/*.test.tsx`), because `vitest.config.ts` only discovers tests under `src/`.
- **Commands:**
  - `pnpm --filter web test` — Run all web tests once (`vitest run`).
  - `pnpm --filter web test:watch` — Run tests in watch mode.
  - `pnpm --filter web test <path>` — Run a specific test file (e.g., `pnpm --filter web test src/components/ui/button.test.tsx`).
- Use `.toThrow()` (not deprecated `.toThrowError()`).
- Keep `src/routeTree.gen.ts` in Oxlint `ignorePatterns`. Remember that setting `plugins` inside an Oxlint `overrides` entry replaces the base `plugins` array.
