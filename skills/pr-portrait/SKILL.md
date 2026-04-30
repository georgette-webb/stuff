---
name: pr-portrait
description: Writes a great pull request description from the branch diff. Use when the user asks to open a PR, write a PR description, or summarize what's on this branch for review. Produces a tight Summary, Test Plan, and Risk section based on the actual commits and diff.
when_to_use: user says "open a PR", "create pull request", "PR description", "write the PR", "summarize this branch", "what's on this branch", "review-ready summary"
allowed-tools: Bash(git log:*) Bash(git diff:*) Bash(git status:*) Bash(git rev-parse:*) Bash(git remote:*) Bash(gh pr:*) Read
---

# pr-portrait

A PR description that a senior reviewer is glad to receive: clear scope, runnable test plan, honest risks.

## Steps

1. **Find the base branch** — usually `main` or `master`. Check with `git remote show origin | grep "HEAD branch"` or look at the repo's default branch via the GitHub MCP tools.

2. **Gather material** in parallel:
   - `git log --oneline <base>..HEAD` — commits on this branch
   - `git diff <base>...HEAD --stat` — surface area
   - `git diff <base>...HEAD` — full diff (paginate if huge)
   - `git diff <base>...HEAD --name-only` — touched files

3. **Group commits into themes**, not a chronological list. The reviewer cares about *what changed in the world*, not your dev journey. Three messy commits adding+reverting+fixing the same feature = one bullet.

4. **Write the description** using this skeleton:

   ```md
   ## Summary
   <1–3 bullets. What this PR does and why. Lead with the user-visible change.>

   ## Changes
   <Optional: only if there are 3+ distinct themes worth calling out.>
   - **<area>**: <what changed>
   - **<area>**: <what changed>

   ## Test plan
   - [ ] <golden path — copy-pasteable steps or commands>
   - [ ] <one edge case>
   - [ ] <one regression check on adjacent code>
   - [ ] `npm test` (or detected test command) passes

   ## Risk
   <One sentence. Be honest. "Touches the auth middleware — if this regresses, every request 401s." If risk is genuinely low, say "Low — isolated to <module>, covered by existing tests.">

   ## Screenshots
   <Only for UI changes. Otherwise omit the section entirely.>

   ## Notes for reviewers
   <Optional: a flagged area you want extra eyes on, or a deliberate non-goal.>
   ```

5. **AI-tell scrub** — same hit list as commit-poet:
   - Cut "comprehensive", "robust", "seamlessly", "leverage"
   - No "This PR ✨ enhances..." openings
   - No emoji unless the repo's recent PRs use them (check with `gh pr list --state merged --limit 5 --json title`)
   - No closing "Let me know if you have questions!" — reviewers know how to leave comments

6. **Title** — 70 chars max, imperative, scoped. Same rules as a great commit title. If the branch is one commit, reuse that title.

7. **Open the PR** — only if the user asked. Otherwise output the description and let them paste it.
   ```bash
   gh pr create --title "<title>" --body "$(cat <<'EOF'
   <description>
   EOF
   )"
   ```
   If using GitHub MCP, prefer `mcp__github__create_pull_request` (it's authenticated and respects repo scoping).

8. **Never** auto-create a PR if the user only asked to draft a description. Ask first.

## Test plan: how to write a useful one

A test plan is *what a reviewer can run in 60 seconds to gain confidence*. Not a TODO list of testing you'd theoretically do.

- ✅ `npm run dev`, click "Sign in with passkey", verify redirect to `/dashboard`
- ✅ `curl -X POST localhost:3000/api/foo -d '{"x":1}'` returns `{"y":2}`
- ✅ With `FF_DARK_MODE=0`, page renders light theme
- ❌ "Test that authentication works"
- ❌ "Verify edge cases are handled"

## Risk: how to write an honest one

Pretend you're the on-call engineer at 2am. What part of this PR would you swear at?

- ✅ "Changes the SQL query that powers the homepage. If the new query is slow on production data, the homepage is slow."
- ✅ "Adds a migration that backfills 12M rows. Runs in batches but has no kill switch."
- ❌ "All edge cases handled."

## Drafts vs ready

If the branch has uncommitted work, TODO comments, or a commit titled "WIP", suggest opening as a **draft** PR:
```bash
gh pr create --draft --title "..." --body "..."
```

## See also

- [skeleton.md](skeleton.md) — paste-ready PR template
