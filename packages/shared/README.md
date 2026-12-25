# `@repo/shared`

Internal workspace package reserved for runtime-agnostic code, types, and utilities shared between `apps/api` and `apps/web`.

Currently contains minimal placeholder code to keep the `packages/` directory active and validated by the `pnpm` + Turborepo pipeline (`build`, `types:check`, `lint`, and `test`).

> **Note:** Keep exports free of Node.js or browser-specific globals and use TypeScript syntax compatible with both TypeScript 6 (`apps/api`) and TypeScript 7 (`apps/web`).
