---
name: tweet-thread
description: Writes launch tweet threads, changelog tweets, and "build in public" updates from a project, PR, or release notes. Use when the user says "draft a tweet", "thread for the launch", "post about this", "build-in-public update", or wants social copy from technical work. Outputs ready-to-paste tweets that don't sound like AI marketing copy.
when_to_use: user says "tweet", "thread", "launch post", "build in public", "share this on X", "Twitter/Bluesky/LinkedIn copy", "social post for"
argument-hint: <project, PR url, or topic>
---

# tweet-thread

The thread that gets shared sounds like *one specific person* shipped *one specific thing*. AI copy fails because it sounds like everyone shipped everything.

## Steps

### 1. Get the source material

Ask which input you have:
- a project / repo (read the README, recent commits, demo URL)
- a PR (`gh pr view <n>` or fetch via GitHub MCP)
- a release / changelog (read the release notes)
- a feature description (just a paragraph from the user)

If it's a repo, also read 1–2 representative source files so you can talk specifically about what changed, not in marketing abstractions.

### 2. Pick the thread shape

| Goal | Shape |
|---|---|
| Launch (first time public) | **Hook → demo → why-this-exists → how-it-works → CTA** |
| Build-in-public progress | **What I shipped today → screenshot → small lesson → what's next** |
| Technical write-up | **One-line claim → 3-step explanation → code snippet → trade-off → CTA** |
| Roast-yourself / lessons | **Failure → diagnosis → fix → what I'd do differently** |
| Single tweet (no thread) | **One sentence + one image + one link** |

Default for a launch: 5–7 tweets. More than that, people drop off.

### 3. Tweet 1 — the hook

The hardest one. Optimize ruthlessly. Patterns that work:

- **Specific outcome:** "Built X in 4 hours over coffee. Here's how."
- **Counter-position:** "Everyone says you need <thing>. I shipped without it. <Result>."
- **Curiosity gap:** "I rewrote my <X> in one weekend. I expected pain. I got the opposite."
- **Number:** "Cut our <metric> by <N>%. Three changes. Here they are:"
- **Show, don't tell:** Lead with a screenshot/GIF as the centerpiece, the tweet text just frames it.

Hard rules for tweet 1:
- Under 250 chars (room for retweet quote)
- No emoji unless the user uses emoji elsewhere
- No "🧵" or "thread below 👇" — readers know
- Start with a noun or a verb, never a self-introduction ("Hi! I'm...")
- No questions ("Have you ever wondered..."). Make a claim.

### 4. Tweets 2–N — the body

Rules per tweet:
- One idea per tweet
- Lead with the strongest sentence
- Concrete > abstract: numbers, names, screenshots
- Code snippets in tweets work — keep them <8 lines and a fenced block
- Links that aren't the final CTA go on their own line at the end of the tweet so they preview cleanly
- Each tweet should make sense if someone landed on it cold (someone retweeting tweet 4 is your best case)

### 5. Last tweet — the CTA

One ask. Examples:
- "Try it: <url>"
- "Star the repo if you'd use this: <url>"
- "Sign up for the beta: <url>"
- "RT if you've felt this pain"

Don't stack CTAs ("star + sign up + follow me + read the blog"). Pick one.

### 6. Variants

Offer the user 2–3 hook variants for tweet 1 — that's where iteration pays off. Don't do 3 variants of the whole thread.

## AI tells to scrub

These instantly out the thread as AI:
- ❌ "I'm thrilled to announce..."
- ❌ "🚀 Excited to share..."
- ❌ "In today's fast-paced world..."
- ❌ "Game-changer", "revolutionary", "next-level", "unlock", "supercharge"
- ❌ Three-emoji-bullets (✅ this, ✅ that, ✅ the other)
- ❌ "Here's the thing:" followed by a generic insight
- ❌ Hashtag spam at the end (`#AI #ML #BuildInPublic #SaaS`)
- ❌ "Let me know what you think!" closer
- ❌ Em-dashes everywhere (one or two is fine; ten is a tell)

## Voice rules

- Read each tweet aloud. If you wouldn't say it to a friend, rewrite.
- One sentence per thought. Periods over commas. Active voice.
- Numbers and proper nouns over adjectives. "$30/mo Hetzner box" beats "an affordable VPS."
- Self-deprecation > self-promotion. "I broke this 3 times before it worked" lands; "I crushed it" doesn't.
- Show the receipts. Screenshots, code, metrics. A thread without a single image rarely travels.

## Cross-platform

- **X/Twitter** — 280 chars per tweet, threads work natively
- **Bluesky** — 300 chars, similar shape
- **LinkedIn** — single post, longer (1500–2000 chars), more "lesson learned" framing, line breaks every 1–2 sentences
- **Mastodon** — 500 chars, less performative tone

If the user wants multiple platforms, write the X version first, then adapt down (Bluesky) or out (LinkedIn).

## Output format

Print as:
```
[1/N]
<tweet 1 text>
[image: <description if any>]

[2/N]
<tweet 2 text>

...

[N/N]
<final tweet>
```

So the user can copy/paste and queue them in their tool of choice (Typefully, Buffer, native).
