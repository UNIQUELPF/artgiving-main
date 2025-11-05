# Repository Guidelines

## Project Structure & Module Organization
This Next.js 15 app uses the App Router. Key directories to know:
- `app/` hosts routed pages, layouts, and shared UI; collocate new components alongside their route in subfolders (e.g., `app/(marketing)/hero.tsx`).
- `public/` stores static assets such as favicons or Open Graph images.
- Root config files (`next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`) centralize build, typing, styling, and lint rules.
Keep Tailwind tokens in `app/globals.css`; extract reusable theme values there instead of hard-coding colors in components.

## Build, Test, and Development Commands
Use pnpm (tracked by `pnpm-lock.yaml`).
- `pnpm install` — sync dependencies.
- `pnpm dev` — run the dev server with Turbopack at http://localhost:3000.
- `pnpm build` — create the production bundle; run before merging structural changes.
- `pnpm lint` — lint TypeScript/JSX with the Next core-web-vitals ruleset.

## Coding Style & Naming Conventions
Write TypeScript-first React components and let ESLint surface issues; fix violations instead of disabling rules. Use 2-space indentation and PascalCase component names (e.g., `HeroSection`). Favor server components unless client interactivity requires `use client`. Tailwind utility strings should read from layout to detail; extract repeated combinations into helper components or utilities when reuse emerges.

## Testing Guidelines
Automated tests are not yet configured. When introducing coverage, prefer component tests (Vitest + Testing Library) colocated under `app/**/__tests__` and browser flows (Playwright) under `tests/e2e`. Document new scripts in `package.json` and ensure they run in CI. Until tooling lands, smoke test changes via `pnpm dev` and capture before/after screenshots for UI-heavy updates.

## Commit & Pull Request Guidelines
History currently uses concise imperative sentences (“Initial commit…”); continue that tone or add Conventional Commit prefixes when they add clarity (e.g., `feat: add artist grid`). Each PR should include a short summary, linked issue or task id when available, and testing notes (“Manually tested in Chrome + Safari”). Attach screenshots or recordings for visual changes, and request review only after lint/build succeed locally.
