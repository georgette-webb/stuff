# commit-poet examples

Before / after pairs. Left is what a tired human or naive LLM writes; right is what commit-poet produces.

---

**Diff:** Added retry-with-backoff to the Stripe webhook handler.

- ❌ `Updated webhook handler to add retries`
- ✅ `fix(webhooks): retry stripe events with backoff to survive 502s`

---

**Diff:** Changed three component files to use the new design tokens.

- ❌ `feat: comprehensive migration of UI components to leverage new design system tokens for improved consistency`
- ✅ `refactor(ui): switch button, card, input to design tokens`

---

**Diff:** Bumped Next.js from 14.2 to 15.1 and fixed the resulting type errors.

- ❌ `chore: update deps`
- ✅ `chore: upgrade next to 15.1`
   ```
   Type errors in app/api/* are from the new RouteHandler signature
   (params is now async). Updated all handlers to await params.
   ```

---

**Diff:** Two unrelated changes — a typo fix in README and a new feature flag.

- ❌ One commit titled `misc fixes`
- ✅ Two commits:
  1. `docs: fix typo in README quickstart`
  2. `feat(flags): add EXPERIMENTAL_DARK_MODE gate`

---

**Diff:** Removed dead code path nobody calls.

- ❌ `cleanup`
- ✅ `chore: remove unused legacyAuthFallback (last call removed in #482)`

---

**Diff:** A subtle correctness fix.

- ❌ `fix bug`
- ✅ `fix: off-by-one in pagination cursor when total is exactly pageSize`
   ```
   When total == pageSize, cursor logic returned hasMore=true and a
   cursor pointing past the end. Next page request 404'd. Reproduced
   with the new pagination boundary test.
   ```
