---
name: refactor-surgeon
description: Performs safe, multi-file refactors with verification at each step. Use when the user says "rename", "extract", "move this", "split this file", "inline", "introduce parameter", or any structural code change. Plans the change, applies it incrementally, and runs typecheck/tests after each step so failures are localized.
when_to_use: user says "rename", "extract function", "extract component", "move this file", "split this", "inline", "consolidate", "rewrite this without changing behavior"
---

# refactor-surgeon

Refactoring without behavior change. The whole game is making the change *visible* and *reversible*.

## Steps

### 1. Confirm the contract

Before any rename/move/extract, write down what should NOT change:
- Public API surface (exported names, signatures)
- Observable behavior (return values, side effects)
- File paths consumers import from (unless the user wants those changed)

If unsure whether the surface is public, **find callers** with grep before deciding.

### 2. Pick the right tool

| Refactor | Best tool |
|---|---|
| Rename symbol (1 file) | Edit with `replace_all` |
| Rename symbol (cross-file) | grep all references, then Edit each. Or use language server via the IDE if available. |
| Move file | `git mv` then update imports |
| Extract function | Read context, Write new function, Edit call site |
| Inline function | Read function body, Edit each call site, delete original |
| Extract React component | Same as extract function but watch for prop drilling |
| Change function signature | Find all callers first, plan migration, edit in dependency order |

**Always grep for usages before editing.** Missing one caller is the most common refactor bug.

### 3. Make the change atomic

Refactors should be a series of small, *individually compiling* commits.

Pattern: **expand → migrate → contract.**

#### Expand
Add the new thing. Old thing still exists. Both work.
- Adding a new function with the new name → keep the old one.
- Adding a new param with a default → no callers break.

#### Migrate
Move callers from old to new, one at a time. Run typecheck after each.

#### Contract
When no callers remain, delete the old thing.

This is slower than "rename and pray" but failures are isolated to one step.

### 4. Verify after every step

After each edit, run in this order (parallel where independent):
1. Typecheck (`tsc --noEmit`, `mypy`, `cargo check`, `go vet`)
2. Lint (`npm run lint`, `ruff`, `golangci-lint`)
3. Tests (`npm test`, `pytest`, `cargo test`, `go test ./...`)

If anything red, **stop**. Don't pile on more refactors. Fix or revert.

### 5. Hold behavior constant

If there are no tests for the symbol you're refactoring, **add one before refactoring** (see test-shield skill). One characterization test that asserts current behavior on a representative input is enough to catch most accidental changes.

For pure functions, a snapshot test of (input, output) pairs is fine.

### 6. Common refactors — recipes

#### Rename symbol cross-file
1. `grep -rn "oldName" src/` to enumerate.
2. Note files using it as a string vs identifier (string usages are rare but possible).
3. Edit each file with `replace_all` on the exact identifier.
4. If the name appears in error messages or logs, decide whether to update those too.
5. Typecheck. Test.

#### Move a file
1. `git mv src/old/path.ts src/new/path.ts` (preserves history).
2. `grep -rn "old/path" src/` to find imports. Update them.
3. Typecheck. Test.

#### Extract function
1. Read the candidate code block + 5 lines on each side for context.
2. Identify the inputs (free variables) and outputs (assigned/returned values).
3. Write the new function above or in a new file.
4. Replace the block with a call.
5. Verify behavior is identical (a test ideally exists; if not, write one first).

#### Extract React component
Same as extract function, but the "inputs" are props and the "output" is JSX. Watch for:
- State that should move into the new component (lift down) vs stay (lift up)
- Refs / portals that don't transplant cleanly
- Memoization boundaries (`React.memo`, `useMemo` deps) shifting

#### Inline
1. Read the function body.
2. For each caller, replace the call with the body (rewrite captured params).
3. Delete the original.
4. If the original had multiple early returns, **don't inline** — leave it. The cleanup isn't worth the risk.

#### Split a file
1. Identify the seams. Group by *responsibility*, not by alphabet.
2. Each new file gets one job.
3. Re-export from the original path *only* if external callers depend on it (avoid backwards-compat hacks otherwise).
4. Typecheck. Test.

### 7. Commit at logical boundaries

Each step in expand → migrate → contract = one commit. PR description: "Refactor X to Y. No behavior change. See commit history for staging."

## What not to do

- ❌ Don't combine "rename" + "fix bug" in one PR. Split.
- ❌ Don't skip the migrate step ("just rename everywhere at once") on a refactor that touches >5 call sites.
- ❌ Don't add a feature inside a refactor.
- ❌ Don't refactor without a way to verify behavior (tests, types, or both).
- ❌ Don't `replace_all` on a common word that also appears in unrelated contexts (`User` in a comment; `id` everywhere). Use unique-enough identifiers.
- ❌ Don't introduce abstractions because "we'll need it later". Three similar lines is better than a wrong abstraction.
