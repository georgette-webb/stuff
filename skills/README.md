# Skills Farm

A working farm of [Claude Code Skills](https://code.claude.com/docs/en/skills.md) — curated to fill gaps the official skills don't cover, designed for daily use, and built to ship real products.

> 12 skills · zero dependencies · install in one command

## What's in here

Each skill is a folder with a `SKILL.md` and any reference/helper files. Drop the folder into `~/.claude/skills/` (personal) or `<repo>/.claude/skills/` (project) and Claude Code picks them up automatically.

| Skill | What it does | When it fires |
|---|---|---|
| **[commit-poet](./commit-poet/)** | Writes excellent git commit messages from staged diffs | "commit this", "git commit", "rewrite this commit" |
| **[pr-portrait](./pr-portrait/)** | Drafts PR descriptions with summary + test plan + risk | "open a PR", "summarize this branch", "PR description" |
| **[spec-to-app](./spec-to-app/)** | One-paragraph idea → runnable scaffold (Vite/Next/Hono/CLI) | "build me an app for", "scaffold", "spin up", "prototype" |
| **[ship-it](./ship-it/)** | Detects stack, picks platform, deploys, returns URL | "deploy", "ship it", "preview URL", "push to prod" |
| **[landing-launch](./landing-launch/)** | One-line pitch → opinionated single-page landing | "landing page", "launch page", "marketing site" |
| **[brand-kit](./brand-kit/)** | Logo, palette, type pair, voice, OG card from a description | "brand kit", "logo for", "color palette", "name this" |
| **[ui-polish](./ui-polish/)** | Strips the AI-generated look, applies a chosen visual signature | "looks generic", "make it prettier", "polish the UI" |
| **[test-shield](./test-shield/)** | Writes golden-path + edge + regression tests, runs them | "add tests", "test this", "guard this", "regression for" |
| **[refactor-surgeon](./refactor-surgeon/)** | Multi-file rename/extract/move with verify-after-each-step | "rename", "extract function", "move this", "split this" |
| **[env-doctor](./env-doctor/)** | Triages "works on prod, not local" / "module not found" / EADDRINUSE | "doesn't work locally", "module not found", "port in use" |
| **[prompt-forge](./prompt-forge/)** | Production prompts and Claude API patterns (caching, tools, models) | "system prompt", "Claude API", "tool use", "improve this prompt" |
| **[tweet-thread](./tweet-thread/)** | Launch threads / build-in-public posts that don't sound AI | "draft a tweet", "thread for the launch", "post about this" |
| **[agent-forge](./agent-forge/)** | Scaffolds new skills and subagents (the meta-skill) | "make a skill for", "create a subagent", "new slash command" |

## Why these specifically

Big-name skill collections cover most of the obvious lanes — frontend-design, Remotion, document handlers (docx/pdf/pptx/xlsx), DuckDB, integration platforms, full-SDLC frameworks like Superpowers. This farm is deliberately *adjacent*:

- **Daily git/PR ergonomics** that you do every single day
- **The full idea→ship pipeline** as composable steps
- **Viral artifact production** — landing pages, brand kits, launch threads
- **Code-quality power tools** — surgical refactors, real tests, env triage
- **Meta** — prompt-forge for any AI feature you build, agent-forge to extend the farm

## Install

### Quick (personal, all projects)

```bash
./install.sh        # symlinks every skill into ~/.claude/skills/
```

### Per-project

```bash
mkdir -p .claude/skills
cp -r skills/* .claude/skills/
```

### One skill at a time

```bash
ln -s "$(pwd)/skills/commit-poet" ~/.claude/skills/commit-poet
```

After installing, start a fresh Claude Code session — skills load on session start.

## Authoring your own

Use the **agent-forge** skill itself:

> "Make me a skill that <does the thing>"

It will scaffold a new folder under `skills/` with the right frontmatter, structure, and "what not to do" patterns.

## Compatibility

Built against the spec at https://code.claude.com/docs/en/skills.md. Should also work with other agentic CLIs that consume `SKILL.md` files (Codex CLI, Cursor, Gemini CLI) since the format is convergent — only Claude-specific frontmatter (`disable-model-invocation`, etc.) is ignored elsewhere.

## License

Use, fork, ship. No attribution required, but a star on this repo means a lot.
