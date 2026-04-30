---
name: interactive-fiction
description: Designs branching narratives — Choose Your Own Adventure books, Twine games, Ink scripts, visual novels, RPG dialogue trees. Use when the user says "branching story", "interactive fiction", "choose your own adventure", "Twine", "Ink", "dialogue tree", "visual novel script". Picks the right branching structure, scaffolds nodes, manages state, and avoids combinatorial explosion.
when_to_use: user says "branching story", "interactive fiction", "choose your own adventure", "Twine", "Ink", "dialogue tree", "visual novel", "branching narrative", "CYOA"
argument-hint: <story concept or genre>
---

# interactive-fiction

Branching narrative is a craft of *constraints*: every choice the writer offers, the writer must also write. The skill is in choosing where branches matter and where they only feel like they matter.

## Step 1 — Pick the branching shape

The single biggest design decision. Most beginners pick "true branching" and get crushed by the combinatorial explosion. The proven shapes:

| Shape | Story-graph | Use when |
|---|---|---|
| **Time Cave** | Pure tree, every choice cascades | Short stories (≤30 nodes); resource: writer time |
| **Gauntlet** | Linear spine; choices = die or continue | Tutorials, ironic comedy ("you died"), small stories |
| **Branch and Bottleneck** | Branches that re-converge at key beats | Most professional CYOA; respects writer time |
| **Open Map** | Hub + spokes; revisit nodes with new state | RPG-likes, mystery games, locations |
| **Sorting Hat** | Early choices sort into 2–4 paths to one ending each | Personality games, light replay |
| **Parallel** | Multiple threads run concurrently; player switches | Ensemble fiction, multi-protagonist |
| **Quality-Based** | No explicit choices; quality stats determine outcomes | StoryNexus / Fallen London style |

**Default for most projects:** Branch and Bottleneck. It gives readers agency without exploding the writer's workload.

## Step 2 — Decide on state

State is everything the player accumulates that affects later content: items, knowledge, relationships, flags.

**Stateless (CYOA-classic):** "Turn to page 47." Every node is independent. No memory.
- Pros: simple authoring; never breaks.
- Cons: no callbacks, no growth.

**Stateful:** the engine tracks variables; nodes condition on them.
- Pros: relationships, item discovery, true reactivity.
- Cons: many more bugs; "in scope" testing is harder.

Pick *just enough* state. A common mistake: tracking 30 variables that affect only 2 lines of text. If a flag isn't used in at least 3 places, drop it.

## Step 3 — Choose the engine / format

| Engine | Best for | Format |
|---|---|---|
| **Twine** | Beginners, short web-based games | Visual node editor; HTML output |
| **Ink** (inkle) | Professional novel-grade IF | Plain text scripts; embeds in Unity/web |
| **ChoiceScript** | Choice of Games style | Linear-ish branching with stats |
| **Ren'Py** | Visual novels | Python-flavored script |
| **Tracery** | Generative text, not branching | Grammar-based |
| **Custom (CYOA print book)** | Numbered passages | Markdown / docx |
| **JSON / hand-rolled** | Dialogue trees in games | Engine-specific |

If unsure: **Ink** for serious work, **Twine** for fast iteration, **Markdown numbered passages** for print CYOA.

## Step 4 — Plan the spine, then branch

Even branching stories have a spine. Plan it first.

1. Write the **beat sheet** for the canonical playthrough (use the `beat-sheet` skill — Save the Cat or Story Circle works fine).
2. Identify **3–5 bottleneck nodes** the canonical path passes through.
3. Plan **branches between bottlenecks**, not branches that try to escape the spine.
4. Decide which choices are **real** (different content / outcome) vs **flavor** (different prose, same destination).

Real choices : flavor choices ratio is usually 1:3. That's not cheating — it's craft. Most "choices" in great IF are flavor; the few that are real carry weight.

## Step 5 — Write the nodes

Each node has:

```md
### node_id

[Optional: state condition — only show this if X]

<Prose — usually 50–250 words. Shorter than print fiction; the reader is browsing.>

<Implicit cue: who's talking, where you are, what just changed.>

**Choices:**
- [Verb-led label][→ next_node] {requires: optional condition} {sets: optional state change}
- [Verb-led label][→ next_node]
```

### Node-writing rules

- **One scene per node.** Multiple scenes in one node = the player can't pause between them.
- **End on the choice, not after it.** Last sentence of prose should set up the choice.
- **Choice labels are verbs from the player's POV.** "Trust him" not "He's trustworthy". "Run" not "You run".
- **Make the second-best option visible.** If only the "right" choice is interesting, the others are filler.
- **No more than 4 choices.** 3 is the sweet spot. 2 is fine. 5+ paralyzes.
- **Avoid timer-based choices** unless the engine supports them well (most Twine doesn't).
- **Show consequence within 1–2 nodes.** Long-delayed consequences feel arbitrary.

## Step 6 — Flow control

### Bottlenecks
Plan them deliberately. "By spread 8, every path arrives at the funeral." The bottleneck reconciles state — different players arrive carrying different baggage; the bottleneck reflects that in flavor without changing the spine.

### Convergence
A convergence is a soft bottleneck — multiple branches funnel into one node. Use them to keep the story manageable.

### Cul-de-sacs
Sometimes a branch dead-ends (you die, you fail). Cul-de-sacs are fine if:
- They're earned by the choice
- The reader gets a satisfying ending, not just "GAME OVER"
- They're roughly proportionate (don't make 80% of paths end in death unless that's the point)

### Loops
A loop returns the player to a previous node, often with new state available. Use sparingly — readers feel manipulated.

## Step 7 — Manage the explosion

If you've written 20 nodes and have 200 unwritten branches in the queue, you've over-branched.

Tactics:
- **Bottleneck more.** Reduce divergence between key beats.
- **Demote real choices to flavor.** Some choices change wording, not destination.
- **Cap choices per node at 3.**
- **Reuse nodes via state.** A scene "at the inn" can be one node that conditions on whether you've been there before.
- **Cut entire branches.** A path no one will read isn't worth writing.

The Choice of Games rule of thumb: ~30,000 words *per playthrough*; total wordcount 100k–300k. The ratio of "what one player reads" to "total content" is rarely better than 1:3.

## Step 8 — Test by playing

For each playthrough:
1. Walk through with a single emotional intent (the noble path, the cynical path, the curious path).
2. Note where pacing drags or accelerates wrongly.
3. Note where state references break ("you remember the locket" — but did this player ever see the locket?).
4. Note where choices feel pointless.

Test all 3 main paths. Test 2 weird paths. Test the speedrun (always-pick-first-option).

## Engine-specific cheat sheets

### Ink

```ink
=== farmhouse ===
The farmhouse looks abandoned, but the door is ajar.

* [Push the door open]
    -> inside
* [Knock first]
    Polite. The wind takes your knock and scatters it.
    -> inside
* [Walk away] -> back_path

=== inside ===
{old_man_met: He's there again, by the fire.|The room smells of woodsmoke.}
~ old_man_met = true
+ [Speak to him] -> conversation
+ [Look around] -> search
```

### Twine (SugarCube)

```twee
:: Farmhouse
The farmhouse looks abandoned.

[[Push the door open|Inside]]
[[Knock first|Inside][$polite = true]]
[[Walk away|BackPath]]

:: Inside
<<if $polite>>You wait, but no one comes. You step inside.<</if>>
<<set $visited = true>>
[[Speak to him|Conversation]]
[[Look around|Search]]
```

### Print CYOA

```md
**42.**
The farmhouse looks abandoned, but the door is ajar.

→ Push the door open. Turn to **57**.
→ Knock first. Turn to **63**.
→ Walk away. Turn to **18**.
```

## Genre tweaks

### Romance / dating sim
Track relationship stats per character. Bottleneck at major beats (date 1, date 2, confession). End in 4–6 endings keyed to highest-stat character.

### Mystery / detective
Open-map structure. State = clues collected. The "solve" node conditions on having seen 3+ key clues. Reward investigation.

### Horror
Gauntlet works well — choices increase or decrease tension. Death endings are part of the genre. Player expects to die a few times.

### Comedy
Each choice reveals character. Often more flavor choices than real. The voice carries.

### Choose Your Own Adventure (kids' style print book)
50–150 numbered passages. Stateless. ~5–10 endings. Two choices per passage. Short prose (60–150 words).

### Dialogue tree (in a game)
Tighter scope: 3–7 nodes per conversation. Choices reveal player character; NPC reactions branch out and back to a hub. State = relationship + flags.

## What not to do

- ❌ Don't write "true" branching at scale. The math kills you.
- ❌ Don't make every choice a real choice. Flavor is a feature.
- ❌ Don't punish reading: "Read carefully or you'll miss the clue" is hostile.
- ❌ Don't write 5-page nodes. The reader is browsing.
- ❌ Don't title choices in third person ("She runs"). Use second-person commands ("Run").
- ❌ Don't reveal consequences too late. Within 1–2 nodes is the contract.
- ❌ Don't gate critical content behind obscure stat checks. Make the path to the *good* ending discoverable.
- ❌ Don't write "GAME OVER" without ceremony. Even bad endings are endings.
- ❌ Don't track 30 variables for a 30-node story.
- ❌ Don't put the protagonist's gender / name / pronouns in the prose without checking they're configurable (or fixed by author choice).
