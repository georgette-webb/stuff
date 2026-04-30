---
name: ui-polish
description: Applies a distinctive visual signature to an existing UI so it stops looking AI-generated. Use when the user says "make this prettier", "the UI looks generic", "add some polish", "doesn't feel finished", "make it not look like an AI built this", or when reviewing a fresh scaffold. Edits Tailwind theme, typography, spacing, micro-interactions.
when_to_use: user says "make this prettier", "looks generic", "polish the UI", "doesn't feel finished", "looks AI-generated", "feels like shadcn", "needs personality"
---

# ui-polish

The fastest way to make a UI feel handmade is to make 5 deliberate decisions and stick to them everywhere. This skill makes those decisions explicit.

## The "AI-generated UI" smell

You can spot it from a mile away:
- Card with `rounded-2xl` border and a faint shadow on every surface
- Three feature blocks with emoji icons and `text-muted-foreground`
- shadcn defaults untouched: `bg-background`, `text-foreground`, the same indigo
- Inter at 14px for everything
- Big purple→blue gradient hero
- "Get started" buttons identical to every other button
- No vertical rhythm — random margins everywhere
- No micro-interaction beyond hover:bg-accent

Your job: replace each of these with something opinionated.

## Steps

### 1. Pick a signature (only one)

Confirm with the user — show them three options inline:

> Pick a vibe:
> 1. **Editorial** — serif headlines, single spot color, generous whitespace
> 2. **Brutalist** — heavy borders, no shadows, monospace, surprising color
> 3. **Soft physical** — chunky shadows, rounded corners, warm palette
> 4. **Terminal** — dark, monospace, single accent, ASCII flourishes
> 5. **Monochrome zine** — black/white + one spot color, asymmetric grid

If they don't answer, default to **Editorial**. It's the safest path to "doesn't look generic" without going weird.

### 2. Inventory the current UI

In parallel:
- `find src -name "*.tsx" -o -name "*.jsx" -o -name "*.vue" -o -name "*.svelte" -o -name "*.astro"`
- Read the main `App.tsx`, layout files, and 2–3 representative components
- Read `index.css` / `globals.css` and `tailwind.config.*` if present

Note what's used everywhere: button styles, card patterns, headings, the hero.

### 3. Make 5 decisions and bake them into the theme

Don't sprinkle one-off styles on every component. Update **`@theme`** in the entry CSS once, then let cascade do the work.

The 5 decisions:

1. **Type pair** — one display, one body. Set in `@theme`.
2. **Color** — ink, paper, *one* accent, muted, surface. Use OKLCH.
3. **Radius scale** — `--radius-sm` / `--radius-md` / `--radius-lg`. Pick a personality:
   - Soft: 8 / 16 / 24
   - Sharp: 0 / 2 / 4
   - Mixed: 4 / 12 / 28 (asymmetric — feels handmade)
4. **Shadow** — at most two:
   - Subtle: `0 1px 0 rgb(0 0 0 / 0.04), 0 4px 16px -4px rgb(0 0 0 / 0.06)`
   - Chunky brutalist: `4px 4px 0 currentColor`
   - None: just borders
5. **Motion** — pick one default transition (`200ms cubic-bezier(0.16, 1, 0.3, 1)`) and apply it to interactive elements. Don't animate everything.

Drop these into `@theme` and let Tailwind v4 generate utilities.

### 4. Replace the signature components

#### Buttons
Make the primary button visually distinct from text. If everything else is round, the button is square. If the page is monochrome, the button is the spot color. Add a *single* micro-interaction:
- Press-down: `active:translate-y-px`
- Brutalist: `active:translate-x-1 active:translate-y-1 active:shadow-none`
- Glow: `hover:shadow-[0_0_0_3px_var(--color-accent)/0.2]`

#### Headlines
Make the largest headline use the display font with **negative letter-spacing** (`tracking-tight` or `letter-spacing: -0.03em`). 90% of "AI generic" is fixed by tightening h1.

#### Inputs
Pick a single input style and use it everywhere. Avoid the shadcn-default border + ring. Try:
- Editorial: `border-b-2` only, no fill
- Brutalist: heavy border, no rounded
- Soft: `bg-surface` with no border, focus ring on focus

#### Surfaces
Replace generic `<div className="rounded-xl border bg-card p-6 shadow-sm">` cards with surfaces that have a reason to exist. Sometimes "surface" should just be space.

### 5. Add ONE delightful detail

A single moment that says "a human shipped this":
- Animated cursor on the hero CTA
- Custom scrollbar in the brand color
- A footer easter egg (`view source` ASCII art)
- Hover state on the logo that flips, wiggles, or color-shifts
- A pull-quote with a hand-drawn underline (SVG)
- Number tickers that animate up on first paint
- A loading state that's actually charming (not a spinner)

**Just one.** Three is too many.

### 6. Strip the AI tells

Search for and remove/replace:
- `from-purple-500 to-blue-500` (or any indigo/violet/blue gradient)
- `text-muted-foreground` next to "feature" copy — bump contrast
- `rounded-2xl` on every card — vary radius
- 3 emoji + bold + line of text feature lists — write real copy or kill the section
- `lucide-react` icons used decoratively — only icons that *do* things

### 7. Verify

Run `npm run dev`, screenshot the hero, the form, and the empty state. Confirm with the user before declaring done.

## What not to do

- ❌ Don't add 17 design tokens you'll never use.
- ❌ Don't combine signatures (editorial + brutalist = chaos).
- ❌ Don't add Framer Motion to every component. Motion costs attention.
- ❌ Don't ship "Material UI vibes + glassmorphism + neumorphism".
- ❌ Don't auto-install shadcn unless the user asked. It's the most-pattern-matched look in 2026.

## See also

- [checklist.md](checklist.md) — quick visual audit
- The Anthropic frontend-design skill for deeper philosophy
