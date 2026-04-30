---
name: moodboard
description: Builds a structured creative brief — image references, anti-references, palette, type, textures, sound, and a one-line manifesto. Use when the user says "mood board for", "creative direction for", "art direction brief", "vibe doc", or before starting any visual project. Outputs a single doc the team can react to.
when_to_use: user says "mood board", "vibe doc", "creative brief", "art direction", "visual brief", "reference doc", "before we start designing", "set the tone for"
argument-hint: <project or vibe>
---

# moodboard

Most "mood boards" are 30 random images on a Pinterest URL. A useful brief is *narrow* — opinionated about what's IN, more opinionated about what's OUT.

## Output structure

Generate a single `MOODBOARD.md` (or as a chat response) with these sections:

```md
# <Project> — Visual brief

## One-line manifesto
<One sentence the team can disagree with. "We are not Apple. We are a punk band's tour van.">

## Three adjectives
<Three words that disqualify alternatives. "Warm. Cluttered. Slow." NOT "modern, clean, professional".>

## What it is NOT
<3–5 things this is explicitly not. The anti-references are louder than references.>
- Not <thing>
- Not <thing>
- Not <thing>

## References (5 max)
<Five references with one sentence on what to *take* from each — not just "love this".>
1. **<reference>** — take: <the specific quality>; leave: <what to avoid>
2. ...

## Palette
<Named colors with hex/oklch values, plus the role of each.>
- **Ink** — `oklch(...)` — primary text, dominant
- **Paper** — `oklch(...)` — backgrounds
- **Spot** — `oklch(...)` — used sparingly for emphasis
- **Muted** — `oklch(...)` — secondary
- **Hot** — `oklch(...)` — alerts/highlights only

## Type
- **Display** — <font name>, <weights>, <use>
- **Body** — <font name>, <weights>, <use>
<Why this pair, in one line.>

## Textures and motion
<2–4 lines: paper grain? glassy? jittery hand-set? smooth dolly? snap?>

## Sound (if applicable)
<For motion/film/podcast work: tempo, instrumentation, vocal qualities.>

## Don't list
<3–7 visual tropes that are off-limits.>
- No purple-to-blue gradients
- No three-emoji feature lists
- No glassmorphism
```

## How to build it (steps)

### 1. Read the project

Need at minimum:
- What is being made (landing page / film / album cover / brand / event poster / pitch deck)
- The audience
- The thing the user wants you to *avoid*

If they don't know what to avoid, ask: "What's the first thing that comes to mind that this should NOT be?" The answer reveals more than asking what they want.

### 2. Distill the manifesto

A one-line manifesto names the project's *posture*. It's a contradiction or a stance.

- "Confident but not loud."
- "Handmade in a future where handmade is rare."
- "The opposite of clean."
- "Like a paperback you find in a hostel."
- "A bank for people who hate banks."

If you can't write the manifesto, the brief isn't ready — ask one more question.

### 3. Three adjectives that disqualify

Adjectives only do work if they exclude alternatives. "Modern" excludes nothing. "Damp" excludes a lot.

Strong: *Damp. Patient. Honest.*  
Weak: *Modern, clean, premium.*

If two of your three adjectives could appear on any brand's homepage, rewrite.

### 4. The anti-references

The most useful column. List 3–5 things this project explicitly is not. The team will reach for these defaults; name them now.

### 5. Five references max

A 30-image board is no longer a brief; it's an inspiration dump. Five references with prose:

> **Saul Leiter color photography** — take: muted dense palette through reflective surfaces; leave: nostalgia. We aren't doing nostalgia.

> **Deutsche Grammophon record covers (1960s)** — take: yellow band locked-in identity; leave: classical-music gravitas.

The "leave" column is mandatory. Without it you get a Frankenstein.

### 6. Palette

Always a *small* palette. 4–6 named colors with roles. Use OKLCH for perceptual uniformity. Define light + dark mode if the work has both.

### 7. Type

One display + one body. Optionally one mono. Each has a *job*. State the weights you'll use (max 2 per font). Why this pair: one sentence.

### 8. Don't list

The single most read section by every executor. List the tropes that are off-limits for this project specifically. Not generic "don't do bad design" — name the specific defaults this project's executor is most likely to fall into.

## Per-medium tweaks

### Brand / product
Include: logo direction, button style direction, photography style, motion vocabulary.

### Film / video
Include: camera move vocabulary, edit pace, color grade, sound design notes, blocking style.

### Album / song
Include: instrumentation, era, tempo, vocal character, mix character, cover art direction.

### Pitch deck
Include: slide grid (centered? edge-aligned?), data viz style, photography vs illustration vs none, font weight policy.

### Event / poster
Include: poster format, composition pattern, expected reproduction (screen / risograph / billboard), distance read.

## What not to do

- ❌ Don't make a Pinterest collage. Make a brief.
- ❌ Don't include a reference without telling me what to take from it.
- ❌ Don't use generic adjectives (modern, clean, fresh, premium, sleek).
- ❌ Don't skip the anti-references.
- ❌ Don't include 14 fonts "to consider" — pick the pair.
- ❌ Don't mood-board with the brand colors of three competitors.
- ❌ Don't spell out "elegant minimalism" — describe the specific moves that make something feel that way (whitespace, type weight, shadow restraint).
