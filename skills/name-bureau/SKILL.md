---
name: name-bureau
description: Names things with taste — products, features, startups, projects, characters, bands. Use when the user says "name this", "what should I call", "need a name for", "rename this product", or wants brand names that aren't AI slop. Generates a small set of strong candidates with rationale, sound, availability checks, and tradeoffs.
when_to_use: user says "name this", "what should I call", "need a name", "naming for", "product name", "startup name", "project name", "rename this", "domain name"
argument-hint: <thing to name>
---

# name-bureau

Most AI-generated names are bad in the same way: portmanteaus of two adjectives, suffixed with `-ly`, `-io`, `-fy`, `-r`, or `-able`. This skill avoids that.

## Steps

### 1. Interrogate the brief

Before generating, extract:
- **What is the thing?** (1 sentence — product, feature, character, band)
- **Who is it for?** (audience and their taste)
- **What does it feel like?** (3 adjectives — "quiet", "punk", "warm", "exact")
- **What does it absolutely NOT feel like?** (banishes whole categories)
- **Constraints** (length, must-avoid words, language preferences, .com required?)

If these aren't clear, ask **one** clarifying question max, then proceed with confident defaults.

### 2. Pick your patterns (mix, don't pick all)

Strong naming patterns that work in 2026:

| Pattern | Examples | Vibe |
|---|---|---|
| **Real word, recontextualized** | Apple, Square, Stripe, Slack, Notion, Linear | Confident, memorable, weird-on-purpose |
| **Old word, new use** | Substack (postal substation + stack), Figma (figment), Vercel (vertical) | Distinctive, easy to pronounce |
| **Compressed compound** | Airbnb, Mailchimp, Postmark, Github, Cloudflare | Functional, descriptive |
| **Personal/proper** | Linear, Tesla, Hopper, Ramp | Quietly authoritative |
| **One-syllable punch** | Notch, Tap, Ramp, Loom, Glow, Bolt | Fast, modern |
| **Mythological / literary** | Mercury, Atlas, Sentinel, Hermes, Arc | Big-feeling, classic |
| **Foreign-but-readable** | Spotify, Klarna, Sonos, Lyft (almost), Nokia | Distinct, internationalish |
| **Action verb (imperative)** | Pivot, Drift, Sprint, Loop, Pause | Punchy, command-mode |
| **Letterform play** | x.ai, t3, v0, hop.io | Insider feel |

**Patterns to avoid (the AI tells):**
- Adjective + `-ly`, `-ify`, `-able`, `-ist`, `-ster` — "Optimizely" was 2014
- Two-syllable portmanteaus of trait + noun ("Brightly", "Smartify", "Easyhub")
- "AI" or "GPT" in the name (dates immediately)
- Random vowel-drop ("Flickr"-style was 2007)
- "Get-" prefix (`GetReal`, `GetStarted`)

### 3. Generate 8–12 candidates spanning patterns

Don't generate 50. Curators trust short lists.

Spread across 3+ patterns so the user sees the range. Group by pattern with a header so they can identify their taste.

For each, include:
- The name (exactly as it would be written)
- One line of rationale (the *idea*, not "evokes innovation")
- Pronunciation if non-obvious
- A tradeoff (why someone would *not* pick it)

### 4. Sanity checks

For each top candidate, flag concerns the user should verify:
- **Domain availability** — `.com` is the bar; `.ai` / `.io` / `.dev` are fine for tech but not consumer
- **Trademark** — quick search for major US/EU marks in the same class
- **Translation traps** — does it mean something cursed in another language?
- **Saying it on the phone** — would you have to spell it?
- **Search overlap** — does it google-collide with an existing brand?

You don't have to *do* all the checks — but call out the ones that matter most for this name.

### 5. Pick the recommended top 3

A bureau gives an opinion. End with:

> **My picks:**
> 1. **<Name>** — <one-line why it's strongest>
> 2. **<Name>** — <one-line why>
> 3. **<Name>** — <one-line why>
>
> If forced to one: **<Name>**.

The user can disagree — but they need a starting point with a stake in the ground.

## Special cases

### Naming a feature inside a product

Constraints: must coexist with the product name without confusing it. Default to short verb-noun or single-word patterns that read naturally in sentences ("Stripe Atlas", "GitHub Actions", "Linear Cycles").

### Naming a band / album / song

Lean harder into **mythology**, **place names**, **single evocative words**, and **sentence-fragments**. Bands sustain longer names than products ("The National", "Father John Misty", "Red Hot Chili Peppers"). Don't over-optimize for spelling — pronounceable matters more than google-able.

### Naming a character

Match the **world**. Sci-fi gets clipped phonetics; fantasy gets archaic + invented; literary fiction gets specific-sounding ordinary names. **Read the name aloud in dialogue** — does it survive being said by another character? "Hey, Ekkozzar." vs "Hey, Sarah."

### Naming an open-source project

Keep it short, easy to type, lowercase-friendly. Avoid trademarks. A vegetable, a small animal, or a Greek letter is a long-respected default (`celery`, `koa`, `tau`).

### Renaming an existing product

Treat the existing name as data — what are people already calling it informally? Sometimes the nickname already won.

## What not to do

- ❌ Don't pad output with 30 mediocre names. 8 strong > 30 average.
- ❌ Don't say "evokes innovation/trust/efficiency" in rationale. Empty.
- ❌ Don't suggest names that require explanation to pronounce on first read (unless that's the point).
- ❌ Don't pick a name that's a common typo of a famous brand.
- ❌ Don't name a thing after yourself unless you ARE the brand (Patagonia is fine, "JohnSmith Inc." for a SaaS isn't).
- ❌ Don't ignore the "say it on the phone" test.
