---
name: prompt-forge
description: Designs and ships production-grade prompts and Claude API integrations. Use when the user is writing system prompts, building an LLM feature, calling the Anthropic SDK, designing tools/function-calling schemas, choosing models, setting up prompt caching, or debugging hallucinations. Encodes the patterns that ship reliable AI features.
when_to_use: user says "system prompt", "prompt for", "design a prompt", "improve this prompt", "Claude API", "Anthropic SDK", "tool use", "function calling", "prompt caching", "model picker", "few-shot examples"
---

# prompt-forge

Production prompts, not tutorial prompts. The difference is failure modes.

> If you're writing Anthropic SDK code, also use the `claude-api` skill — it's the canonical reference for caching, thinking, tool use, models. This skill is the *prompt design* layer on top.

## When you're writing a system prompt

### The five-section template

```
<role>
You are a <specific role>. <One sentence about the audience and the goal>.
</role>

<context>
<What the model needs to know that's stable across all turns: domain facts, repo conventions, schemas. This is your prompt-cache target — keep it stable.>
</context>

<rules>
<Hard constraints. Numbered. Phrased as "Never X" or "Always Y". Keep it short — long lists get diluted.>
1. Never <thing>.
2. Always <thing>.
3. When <case>, <action>.
</rules>

<format>
<The exact output format. Use real examples, not descriptions.>
</format>

<examples>
<2–4 input/output pairs covering typical and edge cases. The model learns format from examples better than from rules.>
</examples>
```

### Prompt-design rules

1. **Lead with the role and the one outcome.** First 3 sentences set the model's posture.
2. **Show, don't describe.** "Output JSON shaped like `{x: 1, y: 2}`" beats "Output JSON with x and y fields."
3. **Examples > rules.** 3 examples replace 30 lines of rules.
4. **Negative examples are powerful.** "Don't do X — example: ❌ <thing>". Models pattern-match on the bad example as much as the good one.
5. **Keep the immutable parts at the top.** They cache better.
6. **Variables go at the bottom**, in the user message — not interpolated into the system prompt mid-text.

## When you're building an LLM feature

### Decision tree

| Need | Approach |
|---|---|
| Single transform of input → output | One-shot prompt, no tools |
| Multi-step reasoning | Use thinking (extended thinking on Sonnet 4.6+ / Opus 4.7) |
| Calls external systems | Tool use (function calling) |
| Reads documents at runtime | Files API + prompt caching on the doc |
| Long context, repeated queries | Prompt caching on the context block |
| Massive parallel jobs (>1000) | Message Batches API |
| Real-time streaming UI | `stream: true` |
| Structured output | JSON mode or tool-use with a typed schema |

### Tool design

A good tool has:
- A **specific** name (verb_noun): `get_weather`, `search_inventory`, `send_email_to_user`
- A **plain-English description** that says *when* to call it, not just what it does
- A **strict input schema**: `required` fields, enums where possible, no `Any`
- A **predictable output**: if it can fail, define the error shape

Bad: `helper(args)` — `Helper that does various things. args is an object.`

Good: `search_orders(customer_id, status?)` — `Use this when the user asks about a customer's order history. Returns up to 50 most recent orders. Call with the customer's email or ID.`

### Few-shot examples

- Match the distribution of real inputs.
- Cover the dimensions you care about (length, language, sentiment, edge values).
- Inputs and outputs both go in the prompt — XML-tagged.
- 3–5 is the sweet spot. More than 8 → diminishing returns, more cost.

```xml
<examples>
<example>
<input>I want to cancel my order from yesterday</input>
<output>{"intent": "cancel_order", "timeframe": "yesterday"}</output>
</example>
<example>
<input>Where is my package??</input>
<output>{"intent": "track_order", "tone": "frustrated"}</output>
</example>
</examples>
```

### Prompt caching cheat sheet

Cache anything stable:
- System prompt with rules + style guide
- Long retrieved documents reused across turns
- Few-shot example block
- Tool schemas (cached automatically)

```python
client.messages.create(
    model="claude-sonnet-4-6",
    system=[
        {"type": "text", "text": SYSTEM_PROMPT, "cache_control": {"type": "ephemeral"}},
    ],
    messages=[...],
)
```

Hits = 90% cheaper, 10× faster. Worth it for any prompt >1024 tokens that gets reused.

### Model picker (2026)

| Job | Model |
|---|---|
| Hard reasoning, code, planning | `claude-opus-4-7` |
| Fast and capable, default | `claude-sonnet-4-6` |
| Cheap, lightweight, sub-tasks | `claude-haiku-4-5-20251001` |

Default to Sonnet 4.6. Promote to Opus 4.7 when reasoning depth matters and latency is OK.

## When the prompt isn't working

Diagnosis order:

1. **Read the actual model output.** Don't assume — read 5–10 real outputs.
2. **What's the failure shape?**
   - Wrong format → add a tighter example, use tool-use for structure.
   - Hallucinated facts → add the facts to the system prompt or a tool, explicitly say "If you don't know, say `unknown`".
   - Verbose / preamble-y → "Output only the X. No preamble." + show an example output that has none.
   - Off-task → role line is too vague. Tighten role + first sentence.
   - Inconsistent → too few examples, or examples don't match the dimension that varies.
3. **Try the next model up.** Sometimes the prompt is fine and the task is just hard.
4. **Add thinking** (extended thinking) for multi-step reasoning failures.

## Anti-patterns

- ❌ "You are a helpful AI assistant." (Useless. Be specific.)
- ❌ Putting variables in the system prompt (kills caching, harder to audit).
- ❌ One giant rule list with no examples.
- ❌ "Be creative", "Think step by step" → use the actual extended thinking feature.
- ❌ JSON output via "respond in JSON" instead of tool-use or JSON mode.
- ❌ Dynamic system prompts that change every turn ("today is X, the user's name is Y") — put dynamic stuff in the user message.
- ❌ Catching all model errors generically. Each error type has a different fix.

## Eval before ship

Before declaring a prompt done:
1. Curate 10–20 real inputs (or realistic synthetic ones).
2. Run them. Read every output.
3. Score: pass / fail / borderline.
4. Iterate prompt. Re-run. The score should monotonically improve.
5. Save the eval set as a regression suite.

A prompt without an eval set is a vibes-based feature. Vibes don't scale.

## See also

- The official `claude-api` skill (built-in, triggers on Anthropic SDK code) — exhaustive API reference.
- Anthropic prompt library: https://docs.anthropic.com/en/prompt-library
- [recipes.md](recipes.md) — paste-ready prompts for common jobs
