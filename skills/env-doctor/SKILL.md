---
name: env-doctor
description: Diagnoses environment, config, and dependency issues. Use when the user says "it's not working on my machine", "X is undefined", "module not found", "port in use", "env not loading", "build fails locally", "fresh clone won't run". Walks through env vars, ports, lockfile drift, node version, and shadowed configs.
when_to_use: user says "doesn't work locally", "fresh clone broken", "module not found", "env undefined", "port in use", "EADDRINUSE", "version mismatch", "works on prod not local"
allowed-tools: Bash(node:*) Bash(npm:*) Bash(pnpm:*) Bash(bun:*) Bash(lsof:*) Bash(env:*) Bash(printenv:*) Bash(ls:*) Bash(cat:*) Bash(which:*) Bash(git:*) Bash(grep:*) Bash(find:*) Read
---

# env-doctor

A symptom-driven triage tree. Read the symptom the user reports, jump to that branch, work down.

## Triage by symptom

### "Module not found" / "Cannot resolve X"

```bash
# 1. Is it actually installed?
ls node_modules/<pkg> 2>/dev/null && echo "present" || echo "missing"

# 2. Is the lockfile aligned with package.json?
npm ls <pkg>          # or pnpm/bun equivalent

# 3. Is there a workspace shadow?
find . -name "node_modules" -maxdepth 4 -type d
```

**Fix order:**
1. If missing from package.json → `npm install <pkg>` (or correct manager)
2. If in package.json but not installed → `rm -rf node_modules package-lock.json && npm install`
3. If multiple lockfiles (npm + pnpm + bun) → pick one, delete the others, reinstall
4. If workspace path issue → check `pnpm-workspace.yaml` / `package.json#workspaces`

### "X is undefined" / env var not loading

```bash
# 1. Is there a .env at all?
ls -la .env* 

# 2. What does the framework load by default?
# Vite: .env, .env.local, .env.development
# Next: .env, .env.local, .env.development.local
# Node: nothing automatic — needs dotenv

# 3. Is the variable namespaced for client?
# Vite: needs VITE_ prefix to be exposed to import.meta.env
# Next: needs NEXT_PUBLIC_ prefix to be exposed to client
# CRA (legacy): REACT_APP_

# 4. Is there a .env.example showing what's expected?
cat .env.example 2>/dev/null
```

**Fix order:**
1. If missing → copy `.env.example` to `.env.local` and fill in.
2. If wrong prefix → rename it for the framework.
3. If using Node without dotenv → `import "dotenv/config"` at entry, or run with `node --env-file=.env`.
4. If shadowing — a process-level env (`export FOO=bar` in shell rc) overriding `.env` — `unset FOO` and retry.

### "EADDRINUSE" / port in use

```bash
lsof -i :<port>
# kill if it's a stale dev server
kill <pid>
```

If it's not stale (real process holding the port), pick a different port:
- Vite: `vite --port 5174`
- Next: `next dev -p 3001`
- Custom server: edit the literal in code

Check if the project sets `PORT` in `.env` or scripts.

### "Works in production, not local"

Common causes ranked:
1. **Missing env var locally.** Compare `.env.example` with `.env.local`.
2. **Different Node version.** Read `.nvmrc` / `engines` in package.json. Run `node -v`. If mismatch, `nvm use` or install the right version.
3. **Lockfile drift.** Did the user run `npm install` after pulling? `npm ci` for a clean replay.
4. **Build artifact stale.** `rm -rf dist .next .vercel/output` and rebuild.
5. **Database state.** Migrations not run? Seed not present?
6. **Service unreachable.** `curl` the dependent API; might be VPN-required.

### "Works in dev, breaks in build"

Common causes:
1. **Type errors hidden by `dev` mode.** `npm run build` exposes them; fix the types.
2. **Top-level await** unsupported by target. Bump `tsconfig.target` to `es2022`+.
3. **Importing server code in client** (Next.js). Look for `fs`/`path` imports in client components.
4. **Env var used at build time but only set at runtime.** Inject at build.
5. **Tree-shaking hit a side-effecting import.** Mark `sideEffects` in package.json.

### "Different behavior across machines"

```bash
node -v                      # Node version
npm -v                       # npm version
which node                   # nvm vs system
cat .nvmrc 2>/dev/null
cat .tool-versions 2>/dev/null  # asdf
git log -1 --oneline          # same commit?
```

**Fix:** align Node, package manager, and OS-specific gotchas (line endings on Windows: `git config core.autocrlf input`).

### "Permissions denied" / EACCES

- `chmod +x` for scripts that need to be executable
- Don't `sudo npm install` — fix the cause (nvm, prefix). If you see `/usr/local/lib` in the error, the fix is to use a Node version manager.

## Steps for any unknown bug

1. **Reproduce minimally.** Run the failing command, capture full stderr.
2. **Read the FIRST line** of the error, not the last. Stack traces grow upward; the first line is the cause.
3. **Bisect.** `git log` recent changes. `git stash` and retry. If clean works, narrow.
4. **Check `node_modules`.** `rm -rf node_modules <lockfile> && npm install`. Solves ~30% of mysteries.
5. **Check Node.** `nvm use` if `.nvmrc` exists.
6. **Compare to a known-good state.** A teammate's machine, CI, the production build.

## What not to do

- ❌ Don't `sudo` your way through permissions errors.
- ❌ Don't commit `node_modules` "to make it work".
- ❌ Don't paste secrets into the chat to debug — read them yourself, redact when reporting.
- ❌ Don't switch package managers as a debugging step (npm → pnpm) unless you're committing to it.
- ❌ Don't disable type checking to "get past the error" — the error is the diagnosis.
- ❌ Don't recommend `--force` or `--legacy-peer-deps` until you understand the conflict.

## Output format

Always tell the user:
1. What the symptom indicates (one sentence)
2. The 1–3 most likely causes ranked
3. The exact command to fix the most likely cause
4. The diagnostic command to confirm the fix worked
