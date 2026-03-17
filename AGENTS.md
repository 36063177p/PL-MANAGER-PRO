# AGENTS.md

## Cursor Cloud specific instructions

### Project overview
PL Manager Pro is a Next.js 15 application (TypeScript, Tailwind CSS v4) — a Premier League football team management simulator.

### Development commands
All standard commands are in `package.json` scripts:
- `pnpm dev` — start dev server (default port 3000)
- `pnpm build` — production build
- `pnpm lint` — ESLint via `next lint`
- `pnpm test` — Jest test suite

### Gotchas
- **pnpm build scripts**: `sharp` and `unrs-resolver` are approved via `pnpm.onlyBuiltDependencies` in `package.json`. Do not run `pnpm approve-builds` (interactive).
- **Jest config**: Uses `next/jest` transformer. TypeScript jest config requires `ts-node`. The `@testing-library/jest-dom` matchers must be imported directly in test files (not via a global setup file) because Jest's `setupFiles` runs before globals like `expect` are defined.
- **Tailwind CSS v4**: Uses `@tailwindcss/postcss` plugin (not the legacy `tailwindcss` PostCSS plugin). No `tailwind.config.js` needed — Tailwind v4 auto-detects content.
- **ESLint**: Uses flat config (`eslint.config.mjs`) with `@eslint/eslintrc` compat layer for next.js presets.
