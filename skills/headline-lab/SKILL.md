---
name: headline-lab
description: Generates and tests headline variants for landing pages, articles, blog posts, ads, emails, and tweets. Use when the user says "headline for", "title for", "subject line for", "rewrite this headline", "A/B test variants", "make this catchier". Produces a small set across known frameworks with reasoning, not 50 forgettable lines.
when_to_use: user says "headline", "title for", "subject line", "hook for", "make this catchier", "A/B variants", "ad copy headline", "blog title"
argument-hint: <topic or piece>
---

# headline-lab

A great headline is one of three things: a clear promise, a sharp surprise, or a specific image. Most AI-written headlines are zero of the three. This skill writes through frameworks and tests against the bar.

## Steps

### 1. Get the brief

Need:
- **What is being headlined?** (article, landing page, email, ad, tweet)
- **Who reads it?** (Audience taste — what would land vs. eye-roll)
- **The single takeaway** if they read nothing else
- **Voice** (formal? friendly? terse? earnest?)
- **Length cap** if any (Google ad headline = 30 chars; email subject = 50 chars; landing hero = 60–90)

### 2. Write to frameworks (mix, don't pick all)

The 8 frameworks that produce real headlines:

#### A. **Specific outcome**
Pattern: `<verb> <noun> in <constraint>`
- "Ship apps in a weekend"
- "Read 30 books a year on your lunch break"
- "Cut your AWS bill in half by Friday"

Why it works: specificity is its own credibility.

#### B. **Counter-position**
Pattern: `Everyone says X. We did Y. <Result>.`
- "Everyone says you need a CDN. We launched without one. 200ms global."
- "I'm 31 and I quit my dream job. Best year of my life."

Why it works: signals an inside view.

#### C. **Specific number**
Pattern: `<N> <plural noun> <verb phrase>`
- "12 questions every founder dodges"
- "I rewrote the CSS engine in 1,400 lines"
- "Three rules that doubled our retention"

Why it works: numbers commit the writer to specificity downstream. Avoid round numbers — "47" beats "50".

#### D. **The category-of-one**
Pattern: `The <category> for <specific audience>`
- "The CRM for solo lawyers"
- "The newsletter for people who hate newsletters"
- "Email for engineers"

Why it works: positions inside the reader's mental shelf instantly.

#### E. **Curiosity gap (used carefully)**
Pattern: `<unexpected fact + hint at why>`
- "I deleted half my code. Performance got worse."
- "We're hiring four people. None of them are engineers."
- "The best feature in our product is 14 lines of code."

Why it works: makes you click for the resolution. Easy to abuse — if the body doesn't pay off, you trained your reader to distrust you.

#### F. **Tension between two truths**
Pattern: `<X is true>. But <Y is also true>.`
- "Everyone is using AI. Most of it is making them slower."
- "We built a great product. Nobody bought it."

Why it works: signals a non-obvious thinker.

#### G. **One-word hook + colon**
Pattern: `<Punchy single word>: <expansion>`
- "Boring: how I shipped 42 features in a year"
- "Rejected: a love letter to the deals I didn't get"

Why it works: rhythm. The colon is the door.

#### H. **The direct address**
Pattern: `<imperative or you-statement>`
- "Stop using Postman"
- "You don't need a VC"
- "Your tests are too slow because of this one prop"

Why it works: friction. Either you agree or argue — both cause engagement.

### 3. Generate 6–10 candidates

Across at least 4 frameworks. Don't generate 30 — quality drops a cliff.

For each candidate, label the framework so the user can see the spread:

```
Specific outcome
- "Ship a Cloudflare Worker in 90 seconds"

Counter-position  
- "We launched without a database. 22 days, 4k users."

Specific number
- "Six APIs we replaced with 200 lines of TypeScript"

Curiosity gap
- "Our most-used button is hidden by default"
```

### 4. Run the variants through the gate

Each candidate must pass:

- [ ] **Could a competitor truthfully use the same headline?** If yes, it's too generic.
- [ ] **Read aloud — does it sound like a human?** If it has "leverage", "comprehensive", "robust" — cut it.
- [ ] **First word — is it doing work?** "The", "Our", "How" are weak openers. Try a verb or a noun.
- [ ] **Does it fit the channel's character cap?**
- [ ] **Does it match voice?** A playful brand can't run a stiff headline.
- [ ] **Specific enough?** If you can replace a noun with "stuff" and it still parses, it's too vague.

### 5. Recommend the top 2

Don't dump 10 and walk. Pick the strongest two with reasoning:

> **Picks:**
> 1. **"Ship a Cloudflare Worker in 90 seconds"** — concrete time, named platform, action verb.
> 2. **"We launched without a database. 22 days, 4k users."** — counter-position with numbers, invites curiosity.

> Save the rest for A/B testing or social variants.

## Channel notes

| Channel | Cap | Tone |
|---|---|---|
| Google ad headline | 30 chars | Sharpest specificity |
| Email subject | ~50 chars (mobile cuts at 35) | Front-load the curiosity |
| Tweet hook | 250 chars | Short + image > long + no image |
| LinkedIn post | first 200 chars before "see more" | Lead with the unexpected |
| Landing hero | 60–90 chars | Promise + specificity |
| Article title | flexible | Front-load the noun |
| Newsletter subject | ~40 chars | Personal, lower-case okay |

## A/B testing

If the user is running ads or emails:
1. Pick one **variable** to test per round (length OR framework OR specificity, not all three).
2. Generate 3 variants holding the variable.
3. Run, measure, ship the winner, iterate.

Don't test "everything different" variants — you can't learn anything.

## What not to do

- ❌ Don't use "Unlock", "Master", "Discover", "Boost", "Supercharge". They're empty.
- ❌ Don't write "10 Ways to..." or "How to ...in 2026". Listicle SEO is a tell.
- ❌ Don't write headlines that need a subhead to make sense.
- ❌ Don't ALL CAPS or use exclamation points unless that IS the brand.
- ❌ Don't pile on three adjectives ("powerful, fast, easy") — pick one verb instead.
- ❌ Don't use the word "introducing" — readers always finish that sentence in their head with a yawn.
- ❌ Don't write 50 variants. 6–10, then iterate.
- ❌ Don't reference your team in the headline ("We built X"). The reader's "we" is themselves.
