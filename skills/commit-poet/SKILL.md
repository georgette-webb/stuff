---
name: commit-poet
description: Writes excellent git commit messages from staged changes. Use when the user asks to commit, says "commit this", runs `git commit` without a message, or wants to rewrite/improve commit messages. Reads the staged diff and produces conventional, scoped, intent-first messages.
when_to_use: user says "commit", "make a commit", "commit this", "git commit", "write a commit message", "improve commit message", "amend message"
allowed-tools: Bash(git diff:*) Bash(git diff --cached:*) Bash(git status:*) Bash(git log:*) Bash(git add:*) Bash(git commit:*) Bash(git rev-parse:*) Read
---

# commit-poet

Turn the staged diff into a commit message a human would write — short title, sharp body, no AI tells.

## Steps

1. **Read state** — run these in parallel:
   - `git status --short`
   - `git diff --cached --stat`
   - `git diff --cached` (if very large, also run `git diff --cached --name-only` and read key files)
   - `git log -n 10 --pretty=format:"%s"` (match the repo's existing tone)

2. **If nothing is staged** — ask the user what to stage, or stage tracked changes with `git add -u` if they say "everything tracked". Never `git add -A`/`.` without confirmation (could capture secrets).

3. **Classify the change** by reading the diff:
   - feat / fix / refactor / perf / docs / test / chore / build / ci / style / revert
   - One scope max. If two unrelated things, split into two commits.

4. **Write the title** (50 chars hard cap):
   - Imperative mood: "add", "fix", "rename" — never "added", "adding".
   - No trailing period. Lowercase first letter unless proper noun.
   - Match repo style: if last 10 commits use `type(scope): subject`, follow it. If they're plain prose, follow that.
   - Lead with the *why*-revealing verb when possible: "fix race in cache invalidation" beats "update cache.ts".

5. **Write the body** (only if the title doesn't tell the whole story):
   - Wrap at 72 chars.
   - Explain the *why*, not the *what* (the diff shows the what).
   - Mention surprising side effects, gotchas, or follow-ups.
   - If a behavioral test would catch a regression, name it.

6. **AI-tell scrub** — strip these patterns before committing:
   - "comprehensive", "robust", "seamlessly", "leverage", "delve"
   - Bullet lists in commit titles
   - Emoji unless the repo's last 10 commits use them
   - "This commit..." / "I have..." / "We now..."

7. **Commit** using a HEREDOC so multiline bodies are preserved:
   ```bash
   git commit -m "$(cat <<'EOF'
   <title>

   <body if any>
   EOF
   )"
   ```

8. **Verify** with `git log -1 --stat` and report the SHA.

## Splitting commits

If the staged diff mixes unrelated concerns (e.g. a bug fix + a refactor + a typo), propose a split:
- `git reset` to unstage all
- Stage one logical group with `git add -p` or specific paths
- Commit, repeat

Do not split without asking — some users intentionally batch.

## Amending vs new commit

- Default: **new commit**.
- Only `--amend` if the user explicitly asks, AND the commit hasn't been pushed (`git log @{u}..HEAD` shows it locally).
- Never `--amend` after a pre-commit hook failure — the commit didn't happen, so amend would rewrite the *previous* one.

## Examples

Good titles:
- `fix: race in cache invalidation when key expires mid-read`
- `feat(auth): support passkeys via WebAuthn`
- `refactor: extract retry policy from http client`
- `docs: explain why we cap requests at 32 concurrent`

Bad titles (don't):
- `Updated files` (vague)
- `feat: comprehensive overhaul of authentication system to leverage modern patterns` (AI tell + too long)
- `Fixed bug 🐛` (emoji not in repo style)
- `commit-poet: write commit message generator skill` (mentions the skill itself)

## See also

- [examples.md](examples.md) — before/after pairs from real repos
