---
name: ship-it
description: Deploys the current project to a public URL with one command. Use when the user says "deploy", "ship it", "push to production", "get a preview URL", or asks how to put their app online. Detects the stack, picks the right platform, runs the deploy, and reports the URL.
when_to_use: user says "deploy", "ship it", "ship this", "put online", "preview URL", "get a URL", "push to prod", "production deploy"
disable-model-invocation: true
allowed-tools: Bash(npm:*) Bash(npx:*) Bash(pnpm:*) Bash(bun:*) Bash(vercel:*) Bash(wrangler:*) Bash(netlify:*) Bash(fly:*) Bash(gh:*) Bash(git:*) Bash(cat:*) Bash(ls:*) Read
---

# ship-it

Production deploys are scary because they're rarely the same shape twice. This skill collapses the decision tree.

> ⚠️ This skill has side effects (deploys to a public URL on the user's account). It is **manual-only** (`disable-model-invocation: true`). Always confirm with the user before running the deploy command.

## Steps

### 1. Detect the project shape

Read in parallel: `package.json`, `wrangler.toml`/`wrangler.jsonc`, `next.config.*`, `vite.config.*`, `astro.config.*`, `vercel.json`, `netlify.toml`, `fly.toml`, `Dockerfile`.

Build a fingerprint:
- **Static SPA** — has `vite.config.*`, no `app/`/`pages/`/SSR config, no server routes.
- **Next.js** — has `next.config.*` or `next` in deps.
- **Astro** — has `astro.config.*`.
- **SvelteKit** — has `svelte.config.*`.
- **Cloudflare Worker / Pages** — has `wrangler.*`.
- **Hono / generic Node service** — has `hono` in deps and a server entrypoint, no SSR framework.
- **Containerized** — has a `Dockerfile`.

### 2. Pick the platform

Decision matrix (override if user specifies):

| Project shape | Default | Why |
|---|---|---|
| Static SPA | **Cloudflare Pages** via Wrangler | Fastest, generous free tier |
| Next.js (any version) | **Vercel** | First-party, zero-config |
| Astro / SvelteKit static | **Cloudflare Pages** | Free, fast |
| Astro / SvelteKit SSR | **Vercel** or **Netlify** | First-class adapters |
| Hono on Workers | **Cloudflare Workers** | Native runtime |
| Hono on Node / Express | **Fly.io** or **Railway** | Long-running |
| Dockerfile present | **Fly.io** | Best DX for containers |
| Static landing only | **Cloudflare Pages** | Cheap and fast |

If `vercel.json` / `netlify.toml` / `fly.toml` exists, **honor it** — the user already chose. Just run the deploy.

### 3. Confirm with the user

Before any deploy command, print:
```
Detected: <shape>
Will deploy to: <platform>
Project name: <name from package.json>
Production URL (estimate): https://<name>.<platform-domain>
Continue? (y/n)
```

Wait for explicit confirmation. **Never deploy silently.**

### 4. Run the deploy

#### Cloudflare Pages (static)
```bash
npm run build
npx wrangler pages deploy dist --project-name=<name>
```
First-time? `npx wrangler login` (opens browser). Stash the project name in `wrangler.jsonc` for next time.

#### Cloudflare Workers (Hono / API)
```bash
npx wrangler deploy
```

#### Vercel (Next.js / SSR)
```bash
npx vercel --prod
```
First-time? `npx vercel login`, then link with `npx vercel link`.

#### Netlify
```bash
npx netlify deploy --build --prod
```

#### Fly.io (containers / Node services)
```bash
fly launch --no-deploy   # first time, generates fly.toml
fly deploy
```

### 5. Report the URL

After deploy, parse the platform's output for the URL and print:
```
✅ Live at: <url>
   Dashboard: <platform dashboard URL>
   Logs: <command to tail logs>
```

Open the URL with `open <url>` (macOS), `xdg-open <url>` (Linux), or `start <url>` (Windows) **only if the user asked**. Otherwise just print it.

### 6. Smoke check

`curl -fsS <url> > /dev/null && echo "✅ 200 OK"` to confirm the site is actually serving.

## Pre-deploy gates

Before deploying, verify:
- [ ] Build succeeds locally (`npm run build`)
- [ ] No uncommitted changes that should be on the production version (warn, don't block)
- [ ] `.env` is in `.gitignore` (don't ship secrets)
- [ ] `package.json` has a meaningful `name` (don't deploy as `vite-react-app`)

## Custom domain

After first deploy, ask if they want a custom domain. If yes:
- Cloudflare: `wrangler pages deployment create-alias`
- Vercel: `vercel domains add`
- Netlify: dashboard
- Fly: `fly certs create`

Don't auto-attach domains — DNS changes are not reversible in seconds.

## Rollback

Print the rollback command at the end so it's in the user's scrollback:
- Cloudflare: dashboard → previous deployment → "Rollback"
- Vercel: `vercel rollback`
- Netlify: `netlify rollback`
- Fly: `fly releases` then `fly deploy --image <previous>`

## What not to do

- ❌ Don't run `git push` as part of "deploy" unless the user asked.
- ❌ Don't commit a `.env` file ever.
- ❌ Don't add a CI workflow without asking — that's a different decision.
- ❌ Don't deploy from a dirty working tree without warning.
