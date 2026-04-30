---
name: voice-print
description: Captures a person's or brand's writing voice as a reusable style guide, then writes new copy in that voice. Use when the user says "in my voice", "match this voice", "sound like me", "voice guide", "ghostwrite as", "match this brand's tone", or wants new copy that doesn't read as AI. Produces a voice-print doc plus drafts.
when_to_use: user says "in my voice", "sound like me", "match this voice", "ghostwrite", "voice guide", "tone of voice", "brand voice", "rewrite in my style", "rewrite in our brand voice"
argument-hint: <writer/brand or paste samples>
---

# voice-print

Voice is the residue of choices someone makes in writing — sentence length, vocabulary, rhythm, what they refuse to say. AI's default voice is the average of all internet writing, which is no voice at all. This skill captures voice and applies it.

## Two modes

### Mode A: Build the voice-print

Use when the user says "make a voice guide" or wants the voice as a *reusable artifact*.

### Mode B: Apply an existing voice

Use when the user already has a voice-print or supplies samples and just wants new copy.

Most sessions are Mode A first, then Mode B uses the artifact.

---

## Mode A: Build the voice-print

### 1. Gather samples

Need 1,500–5,000 words of the target voice. Sources:
- A blog post or three
- A few emails or DMs (with permission)
- Recent tweets (>20)
- A talk transcript
- Existing marketing copy + a few internal Slack messages (for brand voice contrast)

If the user has fewer samples: ask them to write 200 words off the cuff on a topic they care about. Off-the-cuff > polished — voice surfaces in unfiltered writing.

### 2. Analyze along these axes

```md
# Voice-print: <name>

## Sentence
- **Length:** <short / long / mixed-with-rhythm>
- **Cadence:** <how clauses stack — comma-heavy? em-dashes? short stops?>
- **Openers:** <how sentences typically begin — verb? "I"? a noun?>
- **Closers:** <how they end — punchline? trail-off? declarative?>

## Vocabulary
- **Register:** <formal / casual / technical / poetic / vulgar / mixed>
- **Anchor words:** <5–10 words this voice uses unusually often>
- **Avoidances:** <5–10 words/phrases this voice refuses>
- **Rhetorical moves:** <understatement, hyperbole, list-of-three, unexpected metaphor>

## Structure
- **Paragraphs:** <one-sentence punches? long paragraphs? mixed?>
- **Argument shape:** <linear? digressive? builds via examples?>
- **Endings:** <how pieces tend to close — recap? quote? unresolved?>

## Posture
- **Authority:** <hedged / confident / playful>
- **Intimacy:** <addresses reader as friend / colleague / stranger>
- **Self-disclosure:** <mentions self often / rarely / oblique>
- **Stakes:** <ironic distance / earnest / mixed>

## Tells (the quick fingerprint)
<3–5 things present in nearly every piece of theirs — the giveaways an editor would recognize>

## Anti-voice (what they would never write)
<3–5 patterns this voice rejects — phrases, postures, structures>

## Sample paragraphs
<2–3 short paragraphs in this voice on different topics, written by the skill, that pass the "sounds like them" test>
```

### 3. Test it

Before declaring the voice-print done, write **two short paragraphs** in the voice on topics the source hasn't written about. Read them. Ask: would a regular reader of this person/brand believe these came from them?

If no — what's off? Length? Vocabulary? Stance? Iterate.

### 4. Save it

Save as `VOICE.md` in the project, or in a personal `~/voice/` folder if it's a person's voice they'll reuse.

---

## Mode B: Apply the voice

### 1. Load the voice-print

Read `VOICE.md` (or the user supplies it inline). If samples without a voice-print, build a quick mental model from the samples *first*.

### 2. Draft

Write the requested copy holding the voice-print as a checklist:
- Sentence cadence matches?
- Anchor words used naturally?
- Avoided words avoided?
- Posture (authority, intimacy) consistent?
- Tells present?
- Anti-voice patterns absent?

### 3. Self-edit pass

After drafting, re-read with the voice-print open. Strike anything that:
- Reads as a generic phrase the voice wouldn't use
- Hedges where this voice is direct (or vice versa)
- Lists with three when this voice doesn't list
- Em-dashes where this voice doesn't (or doesn't where this voice does)

### 4. Hand off with options

Present the draft and **one** alternate version of the opener (the part that defines tone fastest). Let the user pick.

---

## Common voice patterns

To prime your ear, a few archetypes:

### "The terse expert" (Patrick McKenzie / Paul Graham)
Short paragraphs. Confident. One-line zingers. Numbered observations. No emoji. No preamble. Specific dollar amounts and weeks. Footnotes.

### "The warm essayist" (Mary Oliver / Anne Lamott)
Long sentences with em-dashes. First-person. Sensory details. Plain words doing emotional work. Endings that turn outward.

### "The terminally online" (Twitter natives)
Lowercase. Sentence fragments. References without explanation. Self-deprecation. Em-dashes. Replies without context. "ok but-" openers.

### "The corporate adjacency" (most brand blogs)
Title case. Strong opening sentence followed by 8 paragraphs of weak ones. "Comprehensive solutions". Lists of three benefits. CTA at the end.

### "The dry technical" (Hillel Wayne / Julia Evans)
Drawings or diagrams referenced. Concrete example before abstraction. "I tried X. It didn't work. Here's why." Footnotes for nuance.

These are *targets to study*, not labels to apply. Voice analysis is finer-grained.

---

## Brand voice vs personal voice

The same skill, but brand voice has constraints personal voice doesn't:
- **Consistency across writers.** A voice-print + style guide is the source of truth.
- **Legal / compliance.** Some words trigger disclosure requirements (esp. fintech, health).
- **Stakeholders.** Brand voice often emerges from committee. Resist averaging — averaged voices are no voices.

When building brand voice from scratch, anchor on: *who is the most vivid writer on the team and what would it take to extend their voice across other writers' work?*

---

## What not to do

- ❌ Don't reduce voice to "casual but professional" or "friendly but authoritative". Empty.
- ❌ Don't write voice guides as adjective lists. Show, don't tell — every section should have samples.
- ❌ Don't impersonate someone's voice without their consent if the writing will be published as theirs.
- ❌ Don't use "leverage", "robust", "comprehensive", "seamlessly" if the voice you're trying to capture wouldn't.
- ❌ Don't pile on every voice quirk in one paragraph — voice is consistent, not constant peacocking.
- ❌ Don't skip the anti-voice section. It does as much work as the positive list.
- ❌ Don't write in someone else's voice on a topic where they haven't formed a position. You'll hallucinate their stance.
