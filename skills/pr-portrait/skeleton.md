# PR description skeleton

Copy, fill, ship.

```md
## Summary
- <user-visible change in one line>
- <why now / what unblocks>

## Test plan
- [ ] <command or click path that proves the golden path>
- [ ] <one edge case>
- [ ] tests pass: `<test command>`

## Risk
<one sentence — what would break and how loudly>
```

## When to add sections

- **Changes** — only if 3+ distinct themes. Otherwise the Summary covers it.
- **Screenshots** — UI changes only. Use `<details>` to hide if many.
- **Migration / Rollout** — if there's a DB migration, feature flag, or staged rollout.
- **Notes for reviewers** — if you want eyes on a specific area.

## What to never include

- "This PR comprehensively..."
- A copy of every commit message — group into themes.
- "Let me know if you have any questions!" — assume they do.
- Emoji-heavy headers — unless the repo's PR culture is that.
