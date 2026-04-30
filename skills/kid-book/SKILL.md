---
name: kid-book
description: Writes children's books with page-by-page text and art direction. Use when the user says "children's book", "picture book", "kids book", "bedtime story", "board book", "early reader", "chapter book for kids", or wants to make a book for a specific child. Picks the right format for the age, structures the spreads, writes read-aloud-tested copy, and directs the art per page.
when_to_use: user says "children's book", "kids book", "picture book", "bedtime story", "board book", "early reader", "story for my kid", "book for ages X"
argument-hint: <book idea or child age + concept>
---

# kid-book

Picture books are short, but they are not easy. Every word is on stage. Every page turn is a beat. The art does half the storytelling. This skill respects all three.

## Step 1 — Pick the format

Format follows reader age. Pick wrong and the book doesn't work, no matter how good the writing is.

| Format | Age | Words | Pages | Notes |
|---|---|---|---|---|
| **Board book** | 0–3 | 0–100 | 12–16 (no jacket) | Concept books, repetition, durable. Often wordless. |
| **Picture book** | 3–7 | 200–600 (cap ~800) | 32 (industry standard) | The classic. Story + art equal partners. |
| **Early reader** | 5–7 | 1,000–2,500 | 32–64 | Larger type, simpler vocab, short chapters. |
| **Chapter book** | 7–10 | 5,000–15,000 | 80–120 | Real chapters, occasional spot art. |
| **Middle grade** | 8–12 | 25,000–60,000 | 150–300 | Novels with covers; usually no interior art. |

**Default:** if the user says "children's book" without qualifying, assume **picture book, age 3–7, 32 pages, ~500 words**.

## Step 2 — The 32-page picture book grid

Picture books are almost always 32 pages because the printing press signature is 16 pages. Plan around it.

| Page | Standard use |
|---|---|
| 1 | Half-title (just the title) |
| 2–3 | Title page (title + author + illustrator + dedication) — sometimes a quiet opening illustration |
| 4 | Copyright (often combined with the dedication) |
| 5–32 | The actual story — **28 pages = 14 spreads** |

So you have **14 spreads** of story to work with. Sometimes pages 4–5 are art only, leaving 13 spreads. Treat 14 as the upper bound.

A spread = two facing pages. The page-turn between spreads is the most powerful tool in the book — every turn should reward.

## Step 3 — Pick the heart-line

A picture book has a *heart-line* — the emotional truth in one sentence.

- "Even the smallest creature has a story to tell." (*The Very Hungry Caterpillar*)
- "Love can find a way through anything, even loss." (*The Heart and the Bottle*)
- "Sometimes you have to leave to know what home is." (*The Snail and the Whale*)

If you can't write the heart-line, the book isn't ready. Ask one question: *what does the child feel at the last page that they didn't feel at the first?*

## Step 4 — Pick the structure

Common picture book structures (all proven, pick one):

| Structure | Example | Best for |
|---|---|---|
| **Cumulative** | The House That Jack Built; *Dragons Love Tacos* | Repetition, read-aloud joy |
| **Quest** | *Where the Wild Things Are*; *The Snail and the Whale* | Journey + return |
| **Day-in-life** | *Goodnight Moon* | Younger ages, ritual |
| **Problem-solution** | *Click Clack Moo* | 4–7, gentle stakes |
| **Mystery / hide-and-seek** | *Where's Spot?*; *Dear Zoo* | Younger; lift-the-flap |
| **Pattern + break** | Most "this is X, this is X, this is X… and this is something else" | Concept books |
| **Lyric / mood** | *The Snowy Day*; *Last Stop on Market Street* | Quieter, atmospheric |

If unsure: **Quest** or **Problem-solution** for 4–7. **Cumulative** or **Day-in-life** for 2–4.

## Step 5 — Write spread by spread

Each spread is a *unit*. Plan all 14 before writing any. For each:

```md
### Spread 7 (pages 18–19)

**Text** (read aloud):
"But the rain wouldn't stop. Pip pulled her coat tighter. Just keep walking, she said. Just keep walking."

**Art direction:**
- Wide composition, Pip small in lower-third left
- Heavy rain, slate gray overhead
- Distant warm window light upper-right (not yet visible — hint)
- Mood: persistence + tiny hope

**Page turn promise:**
The reader expects to find what's behind that warm window.
```

Each spread bundles three things: **text, image direction, page-turn hook**. The hook is what pulls the child to turn the page. If a spread doesn't earn its turn, cut or merge.

## Step 6 — Read-aloud rules

Picture books are **read aloud**. The page must work in a parent's voice at bedtime.

- **Test every sentence by saying it.** If you stumble, rewrite.
- **Repeat for rhythm.** "Just keep walking. Just keep walking." Children love patterns.
- **Pick words for sound, not meaning alone.** *Whisper* and *whirl* feel different from *say* and *spin*.
- **Vary sentence length.** Short. Then longer for breathing. Then short again to land.
- **Avoid tongue-twisters unless that's the point.** ("She sells seashells" works; accidental clusters don't.)
- **Avoid heavy adjective stacks.** Concrete nouns + strong verbs do more work.

## Step 7 — Vocabulary by age

| Age | Vocab principle |
|---|---|
| 0–3 | Single objects, repeated. *Bus. Bus. Bus.* |
| 3–5 | Concrete words, action verbs, occasional rich word the child can decode from context |
| 5–7 | Slightly more complex syntax; tolerate 1–2 unfamiliar words per spread if context carries |
| 7–10 | Full sentences, more abstraction, but still concrete imagery |

A useful test: a 4-year-old shouldn't need to ask what 80% of the words mean. The other 20% should be guessable from picture + context. Words a child encounters but doesn't yet know are how vocabulary grows — don't over-simplify.

## Step 8 — Rhyme: only if you're really good at it

Most rhyming picture books fail because:
- The rhyme forces an awkward word
- The meter is uneven, breaking the read-aloud
- It rhymes but doesn't *scan*

If you're going to rhyme, commit to consistent meter (anapestic tetrameter is *Cat in the Hat*; iambic tetrameter is *The Gruffalo*). Read every line aloud and beat it out. If even one line stumbles, the whole book stumbles.

When in doubt: **prose**. Excellent prose beats mediocre rhyme every time.

## Step 9 — Art direction principles

You're directing the illustrator (even if that's an AI tool or yourself).

- **Don't redundantly describe what the picture shows.** If text says "Pip walked to the door", don't add "she has brown shoes". Let the art show that.
- **Vary composition across spreads** — wide / close / aerial / ground-level. Sameness reads boring.
- **Plan one wordless spread.** A picture book without at least one image-only beat is missing a gear.
- **Color story across the book.** Cold opening → warmer ending is a classic structure for stories about finding home or comfort.
- **Don't give every spread the same character pose.** Vary expressions, action, framing.
- **Anchor the protagonist's silhouette.** Children recognize characters by silhouette more than face — give the protagonist one distinctive shape (a hat, a tail, a striped shirt).

## Step 10 — The ending

The last spread is where the book lives forever in a child's mind. Earn it.

Strong endings:
- **The mirror** — the last spread visually echoes the first, but with the change applied.
- **The exhale** — quieter than what came before. Wide composition. Few words. Resolve.
- **The wink** — a small detail that rewards the careful reader (a re-read trigger).
- **The cliffhanger of comfort** — leaves the child asking "and then?" but feeling safe.

Avoid: a moral spelled out in the last line. Children feel patronized; adults wince.

## Special cases

### Bedtime book
Tempo descends across the book — louder/busier at start, quieter at end. Last spread should feel like an exhale. Keep the language gentle in the second half.

### Concept book (numbers, colors, letters)
Pick a *narrative spine* even if the surface is concept. *One Fish Two Fish* has a structure inside the counting.

### Personalized for a specific child
Use the child's name once, maybe twice. More than that and the book becomes a souvenir, not a story.

### Bilingual
Don't translate sentence-by-sentence — write each language's text to be read aloud in that language. Sometimes one language gets one less word, that's fine.

## Output format

Print:
1. **Title** (workshopped — see name-bureau if needed)
2. **Heart-line** (one sentence)
3. **Format + age** (board / picture book / etc.)
4. **The 14 spreads** with text + art direction + page-turn hook
5. **A read-aloud pass** (re-read top-to-bottom, flag stumbles)

## What not to do

- ❌ Don't write a moral as a sentence. Children resist being lectured to.
- ❌ Don't write "Once upon a time, in a faraway land…" — it's the AI-default storytime opener.
- ❌ Don't make the protagonist an adult unless there's a strong reason. Children read about children.
- ❌ Don't write a 2,000-word picture book. Cut.
- ❌ Don't use 7-syllable words that don't earn their pageprint.
- ❌ Don't describe the art in the text — let the picture do it.
- ❌ Don't have the child solve their problem by waiting for an adult. Agency matters.
- ❌ Don't end on a question to the reader ("And what would YOU do?"). Patronizing.
- ❌ Don't introduce more than 2–3 named characters in a picture book. The audience can't track more.
- ❌ Don't pad spreads to hit 32 pages. If the story is 8 spreads long, it's a short book — adjust format.
