---
name: spec-to-app
description: Turns a one-paragraph product idea into a working scaffolded app you can run with `npm run dev`. Use when the user describes an idea, says "scaffold", "spin up", "build me", "let's start with", or "make a quick prototype of X". Picks a stack, generates a runnable repo, and ships a smoke test.
when_to_use: user says "build me a", "scaffold", "spin up", "let's prototype", "I want an app that", "quick MVP of", "starter for"
argument-hint: <one-line idea>
---

# spec-to-app

From idea → running app in one pass. The output is *runnable*, not a TODO list.

## Steps

### 1. Read the idea, then read it again

The user's prompt is the spec. Extract:
- **Noun** — what is the thing? (todo app, expense tracker, daily journal, link shortener)
- **Audience** — who uses it? (me only, a small team, public)
- **Surface** — web, CLI, API-only, mobile-web, browser extension
- **Persistence** — none / localStorage / SQLite / Postgres / external API
- **Auth** — none / passkey-only / email magic link / OAuth

If any of those are ambiguous and the user hasn't given hints, ask **one** question max, then proceed with sensible defaults.

### 2. Pick the stack

Default tech choices for 2026 (override only if user specifies):

| Surface | Default stack |
|---|---|
| Web app, single page, no backend | Vite + React 19 + TypeScript + Tailwind v4 |
| Web app, with backend | Next.js 15 (App Router) + TypeScript + Tailwind v4 |
| API-only / backend service | Hono + TypeScript on Cloudflare Workers or Node |
| CLI | TypeScript + commander + tsx |
| Browser extension | WXT + React + TypeScript |
| Static landing | Vite + React + Tailwind (no SSR overhead) |

**Persistence defaults:**
- Local-only: `localStorage` with a typed wrapper.
- Simple shared: SQLite via `better-sqlite3` (Node) or D1 (Cloudflare).
- Real shared: Postgres + Drizzle ORM.

**Auth defaults:**
- Need login? Use `lucia-auth` for Node, or magic-link via Resend.
- For "me only", skip auth entirely.

### 3. Generate the project

Create the file tree directly with Write/Edit. Don't use `npm create` interactively — just write `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, and `src/` files yourself. Faster and deterministic.

Bundle these by default:
- `.gitignore` — at minimum `node_modules`, `dist`, `.env*`, `.DS_Store`
- `README.md` — title, one-line pitch, **Run** section, **Tech** section
- `.env.example` — every env var the app reads, with a `# what this is` comment
- `tsconfig.json` with `"strict": true`
- ESLint config (flat) with `eslint-plugin-react-hooks` if React
- `package.json` with `dev`, `build`, `lint`, and `test` scripts

### 4. Wire one real feature, not five stubs

The single most viral move: ship **one** end-to-end working feature, not a dashboard of placeholders. If the idea is "expense tracker": ship the form that saves an expense and the list that shows it. Skip categories, charts, filters — those come next.

The user's first impression is `npm run dev` working and them being able to *do the thing*. Optimize for that.

### 5. Smoke test

After writing files:
1. `npm install`
2. `npm run build` (catches type errors)
3. `npm run lint` if a lint script exists
4. If there's a test runner, `npm test`

Fix anything that breaks before declaring done. Don't skip this — a "working scaffold" that doesn't compile is worse than no scaffold.

### 6. Hand off

Print a short summary:
- ✅ What's working (the one feature you wired)
- 🔜 What's stubbed (next 3 features, ranked by user value)
- ▶️ How to run (`npm install && npm run dev`)
- 🚀 How to deploy (one line — invoke `ship-it` skill or platform name)

## What not to do

- ❌ Don't pick a heavy framework when a tiny one fits. A 200-row todo app does not need Next.js, NestJS, Redux, and a Postgres container.
- ❌ Don't write a 2,000-line README before the app runs.
- ❌ Don't add `.env` (only `.env.example`). Never commit secrets.
- ❌ Don't ship dead code "for later".
- ❌ Don't add ten dependencies you don't use.
- ❌ Don't use Create React App or webpack. It's 2026.
- ❌ Don't add Husky, lint-staged, commitlint, semantic-release on a fresh prototype. Add them when there's a team.

## Visual signature

If the app has UI, hand off to the [frontend-design skill](https://code.claude.com) (Anthropic official, 277k+ installs) or invoke `ui-polish` for a visual signature. **Default scaffold UI should not look like a generic shadcn dashboard** — give it one opinionated touch (a hero color, a custom font, a unique layout) so it feels handmade.

## See also

- [stacks.md](stacks.md) — concrete stack templates ready to write
