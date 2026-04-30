---
name: suno-prompt
description: Writes Suno, Udio, and other music-generation prompts that produce songs with character instead of generic loops. Use when the user says "Suno prompt", "Udio prompt", "make a song about", "generate music for", or wants AI music with a real arrangement. Composes genre, era, instrumentation, vocal style, structure, and lyrics.
when_to_use: user says "Suno", "Udio", "AI song", "music prompt", "generate a track", "song for", "jingle", "lyrics for"
argument-hint: <song concept>
---

# suno-prompt

Suno/Udio default to mid: a confident-sounding mid-tempo pop-rock track with smoothed-out vocals. Every detail you don't specify pulls the output toward that center. Specifying pulls it elsewhere.

## The Suno-style tag prompt

Suno (and similar) split into two boxes:
1. **Style of music** (tags + descriptors)
2. **Lyrics** (text with section markers)

### Style box — what to fill in

Stack tags in this order, comma-separated:

1. **Era + genre + subgenre** — `1973 art rock, prog`
2. **Tempo + feel** — `mid-tempo, swung, lazy 16ths`
3. **Instrumentation** — `Wurlitzer, fretless bass, brushed drums, mellotron pads`
4. **Production / engineering** — `analog tape, plate reverb, slightly off-mic vocal`
5. **Vocal character** — `male tenor, smoky, wide vibrato, no autotune`
6. **Mood** — `wistful, late-night, unhurried`
7. **Reference vibe** (be careful) — `Steely Dan-adjacent, but less smooth` or `Phoebe Bridgers if she made a country record`

The order matters because Suno reads it as a stack of priors. Era + genre first is the strongest move.

### Specificity ladder — pick the rung

Vague → concrete:

| Rung | Example |
|---|---|
| ❌ Useless | `pop, upbeat, fun` |
| 🟡 Weak | `90s pop, female vocals, upbeat` |
| ✅ Strong | `1996 brit-pop, female vocals, fuzzy power chords, glockenspiel motif, half-step modulation in final chorus` |
| 🟢 Surgical | `1996 brit-pop, female lead, harmonized backing in 3rds, jangly Rickenbacker, Mellotron flute pads, saturated drum bus, baggy mid-tempo, hooky 4-bar chorus, slightly sharp tuning, vocal compressed and bright` |

You want surgical. Suno will follow more than you'd expect.

## Lyrics box — section markers

Suno reads section markers and arranges accordingly. Use them.

```
[Intro]
<instrumental intent: "harpsichord arpeggio, 4 bars">

[Verse 1]
<lyrics — short lines, 4 lines per verse>

[Pre-Chorus]
<lift line — 2 lines>

[Chorus]
<the hook — 4 lines, repeat the title in line 1 or 4>

[Verse 2]
<lyrics — return to story>

[Chorus]
<repeat>

[Bridge]
<departure — change rhythm, key, or perspective>

[Final Chorus]
<modulate up or strip back to vocal-only>

[Outro]
<instrumental fade or hard stop>
```

Suno also responds to inline meta-tags inside lyrics:
- `[whispered]`, `[shouted]`, `[falsetto]`, `[spoken word]`
- `[guitar solo]`, `[piano outro]`, `[breakdown]`, `[drop]`
- `[female vocal]`, `[male vocal]`, `[duet]`, `[choir]`

Use sparingly. Three meta-tags > ten.

## Lyric writing rules

The biggest cause of "AI song" is generic lyrics. Your lyrics should:

1. **Have a specific image in line 1.** Not "I'm feeling free" — "Got my first speeding ticket on the way to your funeral."
2. **Use proper nouns.** Streets, drinks, names, weather. "Memphis", "merlot", "October", "Aunt Carol".
3. **Avoid abstract nouns** like *love, dream, freedom, journey, soul, heart, eternity* — every other AI song has them.
4. **Rhyme schemes that aren't AABB.** Try ABAB, ABCB, or near-rhyme/slant rhyme.
5. **Have a turn or twist somewhere** — pre-chorus, bridge, or final line.
6. **Earn the title.** The title should appear as the strongest line in the chorus.

## Genre quick-reference

Each genre has signal words that reliably steer Suno. Pick a few:

**Indie folk:** fingerpicked acoustic, brushed drums, room mic, soft tenor, capo on 5, hushed dynamics, John Prine-adjacent storytelling

**Synthwave:** 1984, gated reverb, DX7, Linn drum, monophonic lead, side-chain compression, 110bpm, vintage VHS hiss

**Lo-fi hip-hop:** dusty 4-bar piano loop, MPC swing, vinyl crackle, muffled drums, no vocals, jazz chord changes

**Drum & bass:** 174bpm, Reece bass, amen breaks, atmospheric pads, chopped vocal stab, Photek-adjacent

**90s alt-rock:** quiet/loud dynamics, drop-D guitar, 90s grunge production, bass mids forward, female alto, punk energy with melody

**Trap:** 808s, Triangle hi-hats with rolls, 140bpm half-time, dark minor key, tape-stop transitions

**Country:** pedal steel, Telecaster, brushed snare, 6/8 ballad, mournful baritone, named place in line one

**Bedroom pop:** lo-fi production, drum machine, wobbly tape detune, intimate close-mic vocal, slacker tempo

## Workflow

1. Write the **title** first. The title constrains the whole song.
2. Draft 8 lines of **chorus**. Make them *feel* like a chorus (repetition, lift, hook).
3. Draft **verse 1** as a story setup. Specific image in line 1.
4. Draft a **bridge** that changes perspective or rhythm.
5. Build the **style tag stack**. Be surgical.
6. Generate 4 takes. Don't fall in love with the first.
7. Edit lyrics, regenerate, refine. Iteration matters more than the first prompt.

## What not to do

- ❌ Don't say "in the style of <Living Artist>". Use "<Era> <Genre> reminiscent of <subgenre>" instead.
- ❌ Don't write lyrics that are generic feelings ("I feel alive again", "we'll dance forever"). The model can't add specificity you didn't give.
- ❌ Don't pile on 20 instruments. 4–6 is a band.
- ❌ Don't use AABBCCDD lyric rhyme everywhere. Boring.
- ❌ Don't ask for "professional studio quality". The model has its own idea of that and it's bad.
- ❌ Don't copy a real song's lyrics with one word changed. Copyright + bad output.
- ❌ Don't skip section markers. Without them you get 60 seconds of vibing into nothing.

## Lyric template (fill in the blanks)

```
[Verse 1]
<concrete image involving a place, time, object>
<continue setup>
<turn — what do you want or fear>
<hint at the chorus>

[Chorus]
<TITLE LINE>
<emotional / sensory line>
<repeat or echo title>
<the punch>

[Verse 2]
<new image — same world, different angle>
<...>
<...>
<set up the bridge>

[Bridge]
<change perspective or address someone directly>
<the song's secret>

[Final Chorus]
<title line, possibly modified>
<...>
```
