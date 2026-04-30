---
name: beat-sheet
description: Builds the structural skeleton of a story — beats, turns, page/scene targets — for fiction, screenplays, talks, novels, pitches. Use when the user says "beat sheet for", "outline this story", "story structure for", "Save the Cat for", "structure my talk", "narrative arc for". Picks the right structure (Save the Cat, Hero's Journey, Story Circle, 3-act, 5-act) and fills it.
when_to_use: user says "beat sheet", "story structure", "outline", "Save the Cat", "Hero's Journey", "story circle", "3-act", "narrative arc", "structure my talk", "structure my novel", "structure my pitch"
argument-hint: <story concept>
---

# beat-sheet

A story without structure is a vibe. Beats turn vibes into something you can write to.

## Step 1 — Pick the right structure

| Structure | Best for | Beats |
|---|---|---|
| **Save the Cat** | Feature film, novel | 15 beats including Catalyst, Theme Stated, Break into 2, Midpoint, Dark Night of the Soul |
| **Hero's Journey** | Mythic, fantasy, sci-fi | 12 stages from Ordinary World to Return |
| **Story Circle (Harmon)** | TV episode, short story | 8 simple steps in a circle (you, need, go, search, find, take, return, change) |
| **3-Act** | Default for film/novel | Setup / Confrontation / Resolution |
| **5-Act (Freytag)** | Drama, classical | Exposition / Rising / Climax / Falling / Resolution |
| **In Media Res + Flashback** | Thrillers, mysteries | Open at climax, rewind, return |
| **Kishōtenketsu** | Slice-of-life, no-conflict story | Introduction / Development / Twist / Reconciliation |
| **TED talk arc** | Conference talk | Hook / Stakes / Reveal / Implications / Call |
| **Pixar pitch** | Pitch, micro-fiction | "Once upon a time / Every day / Until / Because of that / Until finally" |
| **Pyramid (Minto)** | Business pitch, persuasion | Answer first, then supporting reasons, then evidence |

If unsure, default to:
- Feature film / novel: **Save the Cat**
- TV episode / short story / sketch: **Story Circle**
- Talk / pitch: **TED talk arc** (or **Pixar pitch** for a 60-second version)

## Step 2 — Pull the brief

Extract:
- **Genre + tone** (drama / comedy / thriller / literary)
- **Length** (90 min film? 4 min talk? 350-page novel?)
- **Protagonist** (one sentence — who they are at the start)
- **The change** (what's different about them at the end)
- **The world** (one sentence)
- **Theme** (the abstract idea — "what does this story argue about life?")

If the user can't name the change, the story isn't ready. Ask: "What is the protagonist wrong about at the start that they're right about at the end?" — that's almost always the spine.

## Step 3 — Fill the beats

### Save the Cat (feature film, ~110 pages)

| # | Beat | Page | What goes here |
|---|---|---|---|
| 1 | Opening Image | 1 | Visual — the protagonist's "before" snapshot |
| 2 | Theme Stated | 5 | Someone says the theme to the hero, who ignores it |
| 3 | Set-Up | 1–10 | Protagonist's flawed life. Three things wrong. |
| 4 | Catalyst | 12 | The inciting incident — life is interrupted |
| 5 | Debate | 12–25 | Protagonist resists / can I do this? |
| 6 | Break into Two | 25 | They commit. New world. |
| 7 | B Story | 30 | The relationship that carries the theme |
| 8 | Fun and Games | 30–55 | "Promise of the premise" — the trailer scenes |
| 9 | Midpoint | 55 | False victory or false defeat |
| 10 | Bad Guys Close In | 55–75 | Things tighten externally + internally |
| 11 | All Is Lost | 75 | Whiff of death — biggest setback |
| 12 | Dark Night of the Soul | 75–85 | They sit with the loss |
| 13 | Break into Three | 85 | New idea — usually fusing A+B story |
| 14 | Finale | 85–110 | Five-point finale, in escalating stakes |
| 15 | Final Image | 110 | Visual mirror of opening — the "after" |

### Story Circle (Harmon, ~22min episode)

1. **You** — character in zone of comfort
2. **Need** — but they want something
3. **Go** — they enter unfamiliar territory
4. **Search** — adapt to it
5. **Find** — get what they wanted
6. **Take** — pay a price for it
7. **Return** — back to familiar
8. **Change** — having changed

Each step is roughly equal. Step 6 (the cost) is where amateurs underwrite.

### TED talk arc (12–18 minutes)

1. **Hook** (0:00–0:30) — concrete moment that makes the audience lean in
2. **Stakes** (0:30–2:00) — why this matters and to whom
3. **The wrong story** (2:00–5:00) — what people *think* is true
4. **The reveal** (5:00–10:00) — what's actually true, and how you came to know
5. **Implications** (10:00–14:00) — what this means for the audience
6. **Call** (14:00–end) — what to do differently starting tomorrow

### Pixar pitch (any length, especially 60s)

```
Once upon a time, there was <protagonist + situation>.
Every day, <status quo>.
Until one day, <inciting incident>.
Because of that, <consequence>.
Because of that, <next consequence>.
Until finally, <climax + resolution>.
```

## Step 4 — Stress-test the beat sheet

Before declaring it done, check:
- [ ] **Stakes escalate.** Each major beat should be harder than the last.
- [ ] **The midpoint flips something.** A win becomes pyrrhic, or a loss becomes a clue.
- [ ] **The protagonist makes the choice at the climax.** Not luck, not a side character.
- [ ] **The theme is earned by the action.** They learn it through what happens, not because someone explains it.
- [ ] **The opening and closing images mirror.** The contrast tells the change.
- [ ] **Each beat survives "so what?"** If you can drop a beat without anything downstream changing, it's not a beat — it's filler.

## Step 5 — Output format

Print as a table or numbered list with:
- Beat name
- One-sentence summary of *what happens*
- Page/time target (if applicable)

Save it to `BEATS.md` if working in a project.

## Anti-patterns

- ❌ Don't write 30 beats for a short story. Story circle (8) is plenty.
- ❌ Don't fill beats with abstract description ("The hero faces challenges"). Each beat is an *event*.
- ❌ Don't restate the same beat three times across "Set-Up", "Fun and Games", "Bad Guys Close In". Beats are distinct.
- ❌ Don't skip the Dark Night. Every story has one — comedy and tragedy alike.
- ❌ Don't tie beats too tightly to page numbers. They're targets, not laws.
- ❌ Don't use Hero's Journey for a story that isn't mythic. Most contemporary fiction is Save the Cat or Story Circle.
