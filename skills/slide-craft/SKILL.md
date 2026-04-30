---
name: slide-craft
description: Designs slides that don't look like Keynote/PowerPoint defaults. Use when the user says "slides for", "presentation deck", "design my slides", "make these slides better", "talk slides", "pitch slides", "rework these slides". Picks a slide system (typography, grid, palette, restraint) and produces the structure + per-slide direction.
when_to_use: user says "slides", "deck design", "presentation design", "slide layout", "talk slides", "slides for my talk", "rework these slides", "make slides not look generic"
argument-hint: <talk topic or paste outline>
---

# slide-craft

The default look of every presentation tool is a bullet list under a top-aligned title in 18pt Calibri. This is why slides are boring. Designing slides means making **5 deliberate choices** and applying them everywhere.

## The 5 decisions

Make these once, before drawing any slide:

### 1. Type
- **One display font** for slide titles + big-idea slides
- **One body font** for everything else (often the same family at lighter weights)
- Sizes: think in **two big** (title 80–120pt, body 40–60pt) and **one supporting** (28–36pt for citations/dates). Anything below 28pt won't read from row 12.

Defaults that work in 2026:
- *Editorial:* Spectral (display) + Inter Tight (body)
- *Tech:* Geist (everything; vary weight)
- *Quiet:* Söhne (paid) or Inter (free), one weight
- *Punk:* Funnel Display + Berkeley Mono

### 2. Grid
Pick **one** grid logic, apply it across the deck:

- **Center axis** — every element centered on a vertical line. Apple-style. Great for one-idea slides.
- **Edge-aligned** — content hugs left or right; large margin. Editorial. Quiet.
- **Asymmetric** — diagonal pull, content lower-left + image upper-right. Energetic.
- **Strict 12-column** — engineering-feel. Use this if you'll show data/screenshots.

If different slides use different grids, the deck looks like a Frankenstein. Pick one.

### 3. Palette
Three to five colors, named, with roles:

- **Ink** — primary text on light bg
- **Paper** — primary background
- **Accent** — *one* color used sparingly (highlights, the conclusion line, the pull-quote)
- **Muted** — for citations, page numbers
- Optional: **Surface** for boxed examples

Decide **dark or light deck** at this step and commit. Mixed-mode decks read inconsistent.

### 4. Restraint policy
Write down three things you will NOT do:
- **No bullets** (replace with one statement per slide, or a numbered list of three short fragments)
- **No corporate stock photos**
- **No drop shadows or 3D effects**

Defaults that scream "AI deck": gradient backgrounds, three-icon-feature blocks, "Trusted by" logo soup with grayed logos, bullet salad under a title. Forbid them up front.

### 5. Cadence
The deck has a *tempo*. Pick:
- **Even** — every slide gets ~30 seconds
- **Drumbeat + breath** — alternating dense + sparse
- **Crescendo** — slide weight grows toward the end

Cadence affects how dense each slide can be.

## The slide types

Use these as your library. Most decks need 5–7 of these total — not one of each.

### Title
- Just the title. Maybe author + venue + date in muted 24pt below.
- Centered or extreme-left.
- This is the slide that's up while you wait to start. Make it good.

### Big idea (the punch line)
- One sentence in display font, 80–120pt, on a near-empty slide.
- This is the slide your audience photographs.
- Use sparingly — 4–6 in a 30-min talk.

### Two-up
- Idea on one side, evidence/image on the other.
- 50/50 or 60/40 split. Don't put text directly on top of imagery — bleed image to edge, lock text in clean negative space.

### Quote
- Quote in display font, attribution in body in muted color.
- Skip quote marks if the quote is set off — the layout is the quotation mark.
- Use real quotes only. Don't AI-fabricate.

### Data
- One chart per slide. The takeaway in the title.
- Title says the *finding*, not the *category*. ❌ "Q4 Revenue" → ✅ "Q4 revenue grew 22% on flat headcount"
- Strip everything not on the takeaway: gridlines, legend (label series directly), redundant axes.

### Screenshot
- One screenshot, large. Annotate with 1–3 callouts in accent color.
- Strip browser chrome unless the URL matters. Strip dev tools.
- Don't drop a shadow on it. The slide's restraint sells it.

### Image-led
- Edge-to-edge image. No text overlay, or one short line in a high-contrast block.
- Photo must be license-cleared or your own.

### List of three
- Three short noun phrases, each on its own line, no bullets.
- Only when there really are exactly three. Two = use a two-up. Five = pick the strongest three.

### Transition / chapter
- A single word or short phrase that signals "we're entering a new section."
- Generous whitespace. Nothing else.

### Code
- Monospace. Big enough to read from the back row (28–36pt).
- Strip non-essential lines. Highlight the line that matters.
- Never paste 40 lines of code on a slide. Refactor for the audience.

### "And"
- The slide that exists for verbal continuity. Often just the next big idea, or a single image.
- Use to slow tempo deliberately.

## Steps

### 1. Outline the talk first, slides second
A deck-driven talk reads like Tetris. Write the *talk* — beats, transitions, the moment you get a laugh. Then ask: where does a slide help? Where does it distract?

The best talks have fewer slides than you'd guess. A 30-minute talk often needs 12–25 slides, not 60.

### 2. Find the 3 keystones
Three slides the audience must remember. The big-idea moments. Make those *photographable*.

### 3. Storyboard on paper / sticky notes
One sticky per slide, the whole deck on a wall. You'll see redundancy and gaps faster than in software.

### 4. Build to the system
Once the system is set (the 5 decisions) and the storyboard is done, **the slides should be fast to make**. If a slide takes 20 minutes, your system isn't decided.

### 5. The "title-only test"
Hide all body content. Read just the slide titles in order. Does the talk's argument come through? If not, the titles aren't doing their job.

The slide title should be the **takeaway**, not the **topic**.

### 6. The "row 12 test"
Project the deck and step 30 feet back (or zoom out to 50%). Anything you can't read is a problem. Type, charts, screenshots — all must survive that distance.

### 7. The "naked rehearse"
Run the talk *without slides*. If you can't tell the story, slides won't save you. If you can, slides will sing.

## Tools

- **Keynote** — best typography of the big three. Default presets are still bad — override them.
- **PowerPoint** — most flexible animation; templates are still bad. Use a blank theme.
- **Google Slides** — collaborative; weakest defaults. Build from blank, not template.
- **Pitch** — better defaults than the big three.
- **Slidev / RevealJS** — for technical talks; markdown + code, real animations.
- **Figma** — surprising option for high-craft decks; export to PDF.
- **Tome / Beautiful.ai / Gamma** — auto-design decks. They produce a *consistent* look that is currently the most-pattern-matched "AI deck" aesthetic. Use them for first drafts only, then reskin.

## Speaker-deck conventions vs reading-deck

Slides for a **speaker** can be sparse — the speaker carries the content.

Slides for a **send-around** must carry themselves. Use more text per slide, denser data, footnotes. Different deck shape.

If a single deck has to do both, build a speaker version and a reading version. The reading version often becomes a memo.

## Pitch deck

If the user is making an investor pitch deck, use the **pitch-deck** skill instead — it has the 10-slide structure with content rules. This skill handles the *visual design* of any deck.

## What not to do

- ❌ Don't put your logo, slide number, and date in the footer of every slide. Pick one or none.
- ❌ Don't use the "subtitle" in the master template. Your title should stand alone.
- ❌ Don't animate slide-to-slide transitions. Cut, dissolve at most. Never "cube" or "page peel".
- ❌ Don't fly text in. Static reveal is fine; movement should be reserved for charts and demos.
- ❌ Don't use an image as a background with text floating on top of it. Either the image bleeds and there's text in negative space, or it's an image-only slide.
- ❌ Don't put 8 bullets on a slide. If you have 8 ideas, you have 8 slides.
- ❌ Don't read the slides aloud. The audience can read.
- ❌ Don't show appendix slides during the talk. Hide them.
- ❌ Don't use the "thank you" closing slide. End on the keystone.
