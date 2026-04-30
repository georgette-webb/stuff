---
name: test-shield
description: Generates focused, high-signal tests for code that doesn't have them. Use when the user says "add tests", "test this", "test coverage", "tests for this function", or after a feature is built and needs guarding. Detects the test runner, writes golden-path + edge-case + regression tests, and runs them.
when_to_use: user says "add tests", "test this", "write tests for", "test coverage", "guard this", "regression test for", "I just fixed this bug, lock it"
---

# test-shield

Tests that catch real bugs, not coverage theater.

## Steps

### 1. Detect the runner

In parallel: read `package.json` (look at `scripts.test`, `devDependencies` for vitest/jest/mocha/node:test/playwright), check for `vitest.config.*`, `jest.config.*`, `playwright.config.*`, `pyproject.toml`, `pytest.ini`, `go.mod`, `Cargo.toml`.

If no runner exists, **ask** before installing one. Default suggestions by stack:
- TS/JS app: **Vitest** (fastest, ESM-native)
- Node lib: **node:test** (zero deps)
- Python: **pytest**
- Go: built-in `testing`
- Rust: built-in `#[test]`

### 2. Read the unit under test

Find the file. Read the symbol carefully. Look at:
- **Inputs** — types, ranges, optional fields, falsy values
- **Outputs** — return shape, side effects, thrown errors
- **Dependencies** — what does it call? (those are mocking candidates)
- **Branches** — every `if`, `?:`, `??`, `||`, `try/catch`, early return is a test row

### 3. Write tests at three levels

For most functions, this is the right shape:

#### Golden path (1–2 tests)
The single happiest input → expected output. The test a future engineer reads to learn what the function *does*.

```ts
it("formats a positive amount as USD", () => {
  expect(formatMoney(1299, "USD")).toBe("$12.99");
});
```

#### Edge cases (3–6 tests)
Boundaries, falsy inputs, max/min, unicode, empty collections, nulls, zero. One per row of the table:

```ts
it.each([
  [0,         "USD", "$0.00"],
  [-1299,     "USD", "-$12.99"],
  [1,         "JPY", "¥1"],          // no decimals
  [99_999_99, "USD", "$99,999.99"],  // separators
])("formats %i %s as %s", (n, c, expected) => {
  expect(formatMoney(n, c)).toBe(expected);
});
```

#### Regression (1+ test, only if there's a known bug)
If the user said "I just fixed this", lock the fix:

```ts
it("regression: empty array no longer throws (#482)", () => {
  expect(() => sumAll([])).not.toThrow();
  expect(sumAll([])).toBe(0);
});
```

### 4. Mock surgically, never broadly

- Mock the **boundary** (the network, the clock, the random source), not the **internals**.
- For dates: `vi.setSystemTime(new Date("2026-04-30"))`.
- For randomness: pass a seed or stub `Math.random`.
- For HTTP: `msw` if there's already a setup, else `vi.spyOn(globalThis, "fetch")` for one-offs.
- **Never** mock the function under test itself.

### 5. Run them

```bash
npm test
```

Don't declare done until they pass. If a test fails:
- Is the test wrong? Fix the test.
- Is the code wrong? Tell the user — they may have wanted to know.

### 6. Coverage as a sanity check, not a goal

Coverage tells you what *isn't* tested. It doesn't tell you what's tested *well*.

After the test pass, run coverage if available (`npm test -- --coverage`) and report:
- The top 3 untested branches
- Whether the user wants those covered too

Don't chase 100%. 80% with thoughtful tests is much stronger than 100% via `expect(true).toBe(true)`.

## Test shapes by code shape

### Pure function
Table-driven tests. Inputs in, outputs out. No mocks.

### Async function calling external service
Mock the service at the network boundary. Test:
- Happy path
- Service returns 4xx
- Service returns 5xx
- Service times out
- Malformed response

### React component
Use `@testing-library/react`. Test from the user's perspective:
- Renders with required props
- Click handler fires
- Loading state shows
- Error state shows
- Accessibility: roles and names are correct (`getByRole`)

Don't test implementation details (state, refs, internal handlers).

### Reducer / state machine
Each transition gets a test. Each invalid transition gets a test that asserts no-op.

### CLI
Run the binary with args. Assert on stdout/stderr/exit code. Use `execa` or `child_process` + a fixture dir.

## What not to do

- ❌ Don't write tests that just assert the function was called.
- ❌ Don't test private internals that have no contract.
- ❌ Don't add 50 tests for trivial getters/setters.
- ❌ Don't snapshot whole component trees — they break on every refactor.
- ❌ Don't `expect(thing).toBeTruthy()` — be specific.
- ❌ Don't write tests in Chinese-room style ("verify that the function correctly performs the operation").
- ❌ Don't add tests that depend on the system clock without freezing it.
- ❌ Don't add tests that talk to the real internet or real DB.

## See also

- [shapes.md](shapes.md) — copy-paste templates per code shape
