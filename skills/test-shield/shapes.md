# Test shapes — paste templates

## Pure function (Vitest)

```ts
import { describe, it, expect } from "vitest";
import { fn } from "./fn";

describe("fn", () => {
  it("happy path", () => {
    expect(fn(input)).toBe(expected);
  });

  it.each([
    [edge1, expected1],
    [edge2, expected2],
  ])("edge: %j -> %j", (input, expected) => {
    expect(fn(input)).toEqual(expected);
  });
});
```

## Async with fetch mock

```ts
import { vi, beforeEach } from "vitest";

beforeEach(() => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(JSON.stringify({ ok: true }), { status: 200 })
  );
});

it("returns parsed body on 200", async () => {
  const result = await loadUser("u1");
  expect(result).toEqual({ ok: true });
});

it("throws on 4xx", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(new Response("nope", { status: 404 }));
  await expect(loadUser("u1")).rejects.toThrow(/404/);
});
```

## React component (RTL)

```tsx
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Counter } from "./Counter";

it("increments on click", async () => {
  const user = userEvent.setup();
  render(<Counter initial={0} />);
  await user.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByRole("status")).toHaveTextContent("1");
});
```

## Reducer

```ts
import { reducer } from "./reducer";

const init = { count: 0 };

it.each([
  [init, { type: "inc" }, { count: 1 }],
  [{ count: 5 }, { type: "reset" }, { count: 0 }],
  [init, { type: "noop" as never }, init], // unknown action
])("%j + %j -> %j", (state, action, next) => {
  expect(reducer(state, action)).toEqual(next);
});
```

## pytest

```python
import pytest
from app import format_money

@pytest.mark.parametrize("n,currency,expected", [
    (1299, "USD", "$12.99"),
    (0, "USD", "$0.00"),
    (1, "JPY", "¥1"),
])
def test_format_money(n, currency, expected):
    assert format_money(n, currency) == expected

def test_negative():
    assert format_money(-1299, "USD") == "-$12.99"
```

## Go

```go
func TestFormatMoney(t *testing.T) {
    cases := []struct {
        n        int
        currency string
        want     string
    }{
        {1299, "USD", "$12.99"},
        {0, "USD", "$0.00"},
        {1, "JPY", "¥1"},
    }
    for _, c := range cases {
        t.Run(c.want, func(t *testing.T) {
            got := FormatMoney(c.n, c.currency)
            if got != c.want { t.Errorf("got %q want %q", got, c.want) }
        })
    }
}
```
