---
name: agent-forge
description: Scaffolds new Claude Code Skills, subagents, and slash commands. Use when the user says "make a skill for", "create a new skill", "scaffold a subagent", "add a slash command", or wants to build their own Claude Code customization. Generates the SKILL.md/agent file with correct frontmatter, validates it, and stages it in the right location.
when_to_use: user says "make a skill", "new skill for", "create a subagent", "scaffold a skill", "add a slash command", "skill that does", "custom command for"
argument-hint: <what the skill should do>
---

# agent-forge

The meta-skill: build skills, subagents, and slash commands that Claude Code actually invokes correctly.

## Steps

### 1. Pick the right primitive

| Need | Primitive |
|---|---|
| Reusable instructions Claude should auto-invoke when relevant | **Skill** (`.claude/skills/<name>/SKILL.md`) |
| A separate agent with its own tool permissions and context | **Subagent** (`.claude/agents/<Name>.md`) |
| User-typed `/<name>` to run a workflow with side effects | **Skill** with `disable-model-invocation: true` (slash commands are deprecated in favor of skills) |
| Org-wide standards across many repos | **Plugin** (skills + agents in a versioned package) |

Default to **Skill**. Subagents are heavier and only worth it when the work needs isolated context or different tool permissions.

### 2. Pick the location

| Scope | Path | Use when |
|---|---|---|
| Project | `.claude/skills/<name>/SKILL.md` | Conventions specific to this repo |
| Personal | `~/.claude/skills/<name>/SKILL.md` | Your daily-use skills across all projects |
| Plugin | `<plugin>/skills/<name>/SKILL.md` | Sharing with a team or publishing |

If the user is in this `stuff` repo's `skills/` folder, the skills are *templates*, not active. Tell them to symlink or copy into one of the active locations (or use `install.sh`).

### 3. Generate the SKILL.md

Use this exact frontmatter shape:

```yaml
---
name: <kebab-case-name>          # max 64 chars, lowercase + hyphens only
description: <one sentence: what it does AND when to use it. Lead with the use case. This is what Claude reads to decide whether to invoke.>
when_to_use: <comma-separated trigger phrases the user might say>
argument-hint: <placeholder shown in autocomplete, e.g. "<filename>" or "<idea>">
allowed-tools: <space-separated, optional — pre-approves these tools without permission prompts>
disable-model-invocation: true   # add ONLY if the skill has side effects (deploys, sends, deletes)
---

# <name>

<one-sentence pitch — what makes this skill different from "Claude doing this on its own">

## Steps

### 1. <first concrete action>
<...>

### 2. <next>
<...>

## What not to do

- ❌ <anti-pattern>
- ❌ <anti-pattern>

## See also

- [<reference>.md](<reference>.md) — <what's in it>
```

### 4. Description rules (the most important field)

Claude decides whether to invoke a skill based almost entirely on the description. Get this right.

**Strong descriptions:**
- Lead with the *use case*, not the *mechanism*. "Generates a brand kit from a product description" beats "A skill for brand kit generation."
- Include trigger phrases in plain language. "Use when the user says 'commit', 'make a commit', or runs git commit without a message."
- Stay specific. "Scaffolds a new TypeScript app" beats "Helps with TypeScript projects."
- Stay under ~300 chars for the description itself; put more triggers in `when_to_use`.

**Weak descriptions:**
- "A helpful skill for working with code"
- "Various utilities for developers"
- "Tools for productivity"

### 5. Structure rules

- SKILL.md under 500 lines. Move long reference material to sibling `.md` files and link them.
- Lead with **Steps**, not background.
- Use checklists and tables where they help; not for decoration.
- Include **What not to do** — anti-patterns shape behavior as much as positive examples.
- Include concrete code snippets, command lines, file paths. Vague skills get vague behavior.

### 6. Bundle support files

A skill can include:
- Templates (e.g. `template.tsx`)
- Examples (`examples.md` with before/after)
- Helper scripts (`scripts/foo.sh`) the skill instructs Claude to run
- Reference docs (`reference.md` for deep dives)

Reference them from SKILL.md so Claude knows to read them when relevant:
```markdown
## See also
- [reference.md](reference.md) — full API surface
```

### 7. Validate

After writing the skill, check:
- [ ] `name` is lowercase-with-hyphens, max 64 chars, matches the folder name
- [ ] `description` leads with the use case and includes trigger language
- [ ] SKILL.md is under 500 lines
- [ ] No frontmatter typos (YAML lint passes)
- [ ] If `allowed-tools` is set, the patterns are valid (`Bash(git *) Read`)
- [ ] Steps are numbered and concrete
- [ ] At least one "What not to do" item
- [ ] Helper files (if any) are linked from SKILL.md

### 8. Test it

In the active install location:
1. Start a fresh Claude Code session in a relevant project.
2. Phrase the user request the way a real user would.
3. Verify Claude invokes the skill (look for the skill name in the response).
4. If it doesn't fire, the description isn't matching — rewrite the first sentence.

## For subagents (`.claude/agents/<Name>.md`)

Use this when you need:
- Isolated context (long research task, won't fit in main convo)
- Different tool permissions (read-only "reviewer", scoped "deployer")
- Concurrent work (parallel agents on independent subtasks)

Frontmatter:
```yaml
---
name: ReviewerBot
description: <when to use this subagent>
tools: Bash Read Glob Grep    # subset of available tools
skills: [api-conventions]      # skills preloaded into the subagent
model: claude-sonnet-4-6        # optional override
---

You are <role>. <task and constraints>.
```

## What not to do

- ❌ Don't make a skill for something Claude already does well by default. (Don't make `read-files`.)
- ❌ Don't write a 1,200-line SKILL.md. Split into reference files.
- ❌ Don't use vague descriptions ("Helps with code"). Claude won't know when to fire it.
- ❌ Don't put `allowed-tools: Bash(*)` — too broad, prompts every time anyway. Be specific.
- ❌ Don't add `disable-model-invocation: true` to read-only skills. That's only for side-effecting workflows.
- ❌ Don't create a skill *and* a slash command for the same thing. Skill wins.

## Naming

Good skill names are verbs or compact noun-phrases:
- `commit-poet`, `ship-it`, `landing-launch`, `test-shield`, `ui-polish`

Bad:
- `helper`, `utils`, `tools`, `my-skill`, `project-helper-v2`

## See also

- Official skills docs: https://code.claude.com/docs/en/skills.md
- The other skills in this farm — they're all examples of the patterns above.
