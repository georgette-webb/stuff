---
name: game-design-doc
description: Scaffolds a Game Design Document (GDD) appropriate to project stage — one-pager, vertical-slice doc, or full GDD. Use when the user says "game design doc", "GDD for", "design doc for my game", "game pitch", "concept doc for a game", "scope my game". Picks the right doc for the stage, structures it tight, avoids the 100-page-no-game trap.
when_to_use: user says "game design doc", "GDD", "design doc", "game pitch", "concept doc for a game", "game one-pager", "game vertical slice doc", "game scope doc"
argument-hint: <game concept>
---

# game-design-doc

There are three useful GDDs at three stages. Most teams write the wrong one. Most solo devs write nothing. The right doc is *short and current* — not big and aspirational.

## Step 1 — Pick the stage

| Stage | Doc | Length | Purpose |
|---|---|---|---|
| **Concept** (you have an idea) | One-pager | 1 page | Pitch / decide whether to build |
| **Pre-prototype** (you're starting to build) | Vertical slice doc | 5–10 pages | Define what's IN the slice |
| **Production** (you're scaling content) | Living GDD (or wiki) | many pages | Source of truth for the team |

Default if unsure: **One-pager first**. You can extend later. A team that can't fit the game on one page often can't ship the game.

## The one-pager

A single page that someone unfamiliar with the project can read in 90 seconds and know:
- What the game is
- Who plays it
- Why it's interesting
- How big it is

```md
# <Game name>

**Logline:** <One sentence: <verb-driven concept>. "Solve crimes by interviewing the dead in a Victorian boarding house.">

**Genre:** <one or two genre tags + reference: "Investigation puzzle game (Return of the Obra Dinn × Disco Elysium)">

**Platform / target:** <e.g. "PC + Switch, 6–10 hours, single-player">

**Core hook (the fantasy):**
<2–3 sentences naming the feeling the player will have, in their words.>

**Core loop:**
<3–5 sentences describing what the player does for 10 seconds, then 10 minutes, then 10 hours.>
1. <verb-led action>
2. <consequence / payoff>
3. <progression / unlock>

**Win / Lose / Resolve:**
<What does winning look like? Are there fail states?>

**One-of-a-kind feature:**
<The single mechanic or idea no other game has. If you can't name it in one sentence, the game isn't differentiated yet.>

**Comparable titles:**
<2–3 games that share DNA. Used to position, not pitch.>

**Tone / aesthetic:**
<3–5 words. "Quiet, melancholic, hand-drawn, warm." NOT "fun and addictive.">

**Scope:**
<One sentence. Hours of content. Number of levels/chapters/characters. Realistic.>

**Risk:**
<The single biggest unknown — technical, design, market. Be honest.>

**Team / time:**
<Who's making it; rough timeline.>
```

Stop here for the one-pager.

## The vertical slice doc

Once you decide to build, write a 5–10 page doc that defines what the **vertical slice** (a polished 5–15 minutes of gameplay representing the final product) will contain.

### Vertical slice doc structure

```md
# <Game name> — Vertical Slice Doc

## Pitch
<1 paragraph. Includes the logline.>

## Core loop (with timing)

### 10 seconds
<What is the player doing right now?>

### 10 minutes
<What does a typical session in the early game look like?>

### 10 hours
<What does endgame engagement look like? If shorter game, scale down.>

## Mechanics (only the IN-slice ones)

### Mechanic 1: <name>
- **What it does:** <plain description>
- **Player input:** <buttons / clicks / drags>
- **Feedback:** <visual / audio / haptic>
- **Why it's fun:** <one sentence — the moment of joy>
- **Rules / edge cases:** <list>

### Mechanic 2: ...

## Player progression (in-slice)
<What does the player unlock / improve / discover during the slice?>

## Failure & friction
- **How does the player fail?**
- **What does failure feel like?** (Punishment vs. setback vs. replayable)
- **Where is friction intentional?** (Difficulty as design)

## Story / framing (if any)
<One paragraph if linear; structure ref to beat-sheet skill if narrative.>

## Art direction
- **Visual signature:** <one paragraph; reference moodboard skill if needed>
- **Palette:** <ink/paper/accent or named refs>
- **Camera:** <2D / 2.5D / 3D fixed / 3D free / first-person>
- **UI style:** <diegetic / floating / minimal / dense>

## Audio direction
- **Music:** <era + instrumentation + tempo>
- **SFX:** <signal vs ambient ratio; chunky or subtle>
- **VO:** <full / barks / silent>

## Controls
<Per-platform mapping. Even at concept stage, prove the controls fit.>

## Technical
- **Engine:** <Unity / Unreal / Godot / custom>
- **Target framerate:** <30 / 60 / 120>
- **Networking:** <single / co-op / online>
- **Save / persistence:** <how is state saved>

## Slice scope
<What is IN the slice; what is explicitly OUT.>

### IN
- <feature>
- <feature>
- <one level / one zone / one boss>

### OUT (parking lot — don't lose, but don't build)
- <feature>
- <feature>

## Scope budget
- **Total dev time for slice:** <weeks>
- **Art assets needed:** <count>
- **Audio assets needed:** <count>
- **Code surfaces:** <list>

## Open questions
<Things the slice will answer. Frame as questions, not tasks.>

## Reference / inspiration
<3–5 games or non-game references with what to take from each — use the moodboard discipline.>
```

The vertical slice doc is the most important document in early game dev. Writing it forces you to **scope** before you build.

## The living GDD

Once production is underway, the GDD is no longer a single doc but a wiki / Notion / Confluence space.

Key principles:
1. **Each system gets a page.** Combat, economy, progression, dialogue, save/load.
2. **Each page has an owner.** When the system changes, the owner updates the page.
3. **A monthly sweep deletes stale pages.** Most GDD wikis rot because no one cleans them.
4. **Version it.** GDDs evolve; old decisions are useful when relitigating.
5. **Use diagrams.** Arrow flow, state machines, screen flows. Diagrams age better than prose.
6. **Don't centralize EVERYTHING.** Lore goes in the world bible (use `world-loom`); narrative goes in narrative tools (use `interactive-fiction` for branching). The GDD covers *systems*.

## Step 2 — Pull the brief

Whichever doc, you need:
- **The fantasy** — what does the player *want to feel*? Powerful? Cunning? Cozy? Dread?
- **The verb** — what does the player *do*? "Solve", "build", "race", "negotiate", "survive".
- **The hook** — what makes this different from the 50 other games in the same genre?
- **The constraint** — solo dev / 4-person team / publisher? 6 months / 3 years?

If any of these is missing, ask one question and proceed with confident defaults.

## Step 3 — Write the core loop in 3 layers

The core loop is the soul of the game. Write it at three timescales:

- **10 seconds:** the moment-to-moment input/feedback. *Tap → enemy flashes → coin pops out → score ticks up.*
- **10 minutes:** the session unit. *Run a dungeon → die or extract → upgrade → next run.*
- **10 hours:** the long arc. *Climb 50 floors of difficulty → unlock new class → meta-progression milestone.*

If the 10-second loop isn't fun, no amount of 10-hour structure will save the game. Stress-test the inner loop first.

## Step 4 — Define the win condition (or anti-win)

Some games end. Some games loop forever. Some games are about *why you keep playing despite there being no win*. State the design intent.

- "The game ends when the player completes the case."
- "The game has no end; success is a personal record."
- "Each run ends; meta-progression continues across runs."
- "The game ends emotionally; mechanically you can keep playing."

## Step 5 — The one-of-a-kind move

Genre is shorthand. The OOAK is your lever. State it clearly:

- *Hades:* a roguelite where every death advances the story.
- *Outer Wilds:* a 22-minute time loop where knowledge is the only thing that persists.
- *Slay the Spire:* a deckbuilder structured as a roguelike map.

If you can't name yours in that shape, the OOAK isn't strong enough yet — keep iterating the design before writing more doc.

## Step 6 — Be honest about scope

The most common GDD failure mode is over-scoping.

Useful exercise: list every level, character, mechanic, item, ending you currently want. Now cut it in half. The remaining half is more realistic. (Cut in half again for solo dev.)

A finished small game beats an unfinished big one. The doc should reflect what you *will* ship, not what you'd like to ship.

## Step 7 — Iterate the doc

The GDD is **a living document**. Update it after every prototype build:

- Mechanics that didn't work get cut from the doc, not just from the build.
- Scope that grew gets reflected in budget / timeline updates.
- Discovered design moves get written down.

A GDD that's been "frozen" for 3 months is rotting.

## Genre quick-tweaks

### Action / platformer
Spend extra time on **camera**, **controls**, and **moveset**. Each move gets its own row in a moves table.

### Strategy / 4X
Spend extra time on **economy**, **AI**, and **win conditions** at multiple time-scales (turn / era / game).

### Roguelike / roguelite
Spend extra time on **run structure**, **meta-progression**, **content variety budget** (how many enemies / items / rooms / etc.).

### Narrative-heavy
Use the `beat-sheet` skill for structure; `char-bible` for cast; `interactive-fiction` for branching. The GDD covers *systems supporting the narrative*.

### Multiplayer
Add: networking architecture, matchmaking, anti-cheat, monetization, live-ops cadence. These usually triple the doc.

### Sim / cozy
Spend extra time on **economic balance** and **friction-vs-flow**. Cozy games are often hardest to design — their mechanics are subtle.

### Game jam (≤72h)
Skip the vertical slice doc. Use only the one-pager. Write it in 20 minutes. Build the rest.

## What not to do

- ❌ Don't write a 100-page GDD before any prototype. The doc will be wrong, and you'll have lost the time.
- ❌ Don't put the lore in the GDD. Lore goes in the world bible.
- ❌ Don't pad with "Inspirations: ..." for 4 pages. Three references with what-to-take is enough.
- ❌ Don't include placeholder art mockups that no one will update.
- ❌ Don't write your dream sequel in the parking lot. Park *adjacent* features, not future games.
- ❌ Don't use the GDD as a wishlist. Every line in IN should be on the build plan.
- ❌ Don't claim 10x scope ambitions ("60 hours of content") in concept stage. Investors and collaborators discount immediately.
- ❌ Don't skip the one-pager because "the team already knows". Write it. Disagreements always surface.
- ❌ Don't ignore the 10-second loop. Players feel that loop minute one; if it's flat, nothing else matters.
- ❌ Don't put pricing / monetization in the design doc unless it shapes design (free-to-play does).
