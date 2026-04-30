---
name: brand-kit
description: Generates a brand kit — logo (SVG), color palette, type pair, voice/tagline, and social cards — from a product description. Use when the user says "brand", "name this", "give me a logo", "make a color palette", "pick fonts", or wants visual identity for a project. Outputs files into a brand/ folder.
when_to_use: user says "brand kit", "logo for", "color palette", "pick fonts", "brand identity", "name and logo", "make this look like a real product"
argument-hint: <product description>
---

# brand-kit

A brand in 90 seconds. Not perfect, but coherent — enough to ship a real-feeling product.

## Output structure

Create a `brand/` folder at the project root:

```
brand/
├── logo.svg            # primary, monochrome, scales to favicon
├── logo-mark.svg       # icon-only mark (for app icons, favicons)
├── wordmark.svg        # text-only
├── palette.css         # CSS custom props ready to drop into Tailwind v4 @theme
├── palette.json        # same colors as JSON for Figma/non-CSS contexts
├── type.md             # font pair + sizing rules
├── voice.md            # tagline, vibe, do/don'ts, sample copy
├── social-card.svg     # 1200x630 OG image template
└── README.md           # how to use the kit
```

## Steps

### 1. Distill the product

From the user's prompt, decide:
- **Category** — productivity / dev tool / creator / fintech / wellness / fun-tech
- **Vibe pole** — pick two opposite traits and weight them: *(serious ↔ playful)*, *(bold ↔ subtle)*, *(retro ↔ futuristic)*, *(warm ↔ cool)*
- **Audience taste** — engineers want monospace and dark mode; artists want serifs and color; finance wants navy and confidence

### 2. Logo (SVG)

Constraints:
- Single color (black `currentColor`), so it works on any background
- Readable at 16×16 (favicon test)
- One concept, not three (a wordmark + an icon is fine; a wordmark + icon + tagline + flourish is not)
- No 3D, no gradients, no drop shadows in the primary mark

Logo families that work:
- **Monogram** — first letter or two in a custom-tweaked sans (Daily → `D.`, Linear → `L`)
- **Wordmark** — full name in a distinctive type, one micro-tweak (a custom letter, a ligature)
- **Geometric mark** — a single shape that pays off the metaphor (Tailwind's wave, Vercel's triangle)
- **Lettermark + dot** — `name.` (Notion-style), `name/` (terminal), `▲ name`

Write the SVG by hand, inlining text-as-path only if you've genuinely modified glyphs. Otherwise use `<text>` with the chosen font and document the dependency.

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="currentColor">
  <text x="0" y="48" font-family="Geist" font-weight="600" font-size="48" letter-spacing="-0.04em">
    daily<tspan fill="#b91c1c">.</tspan>
  </text>
</svg>
```

### 3. Color palette

Default to **OKLCH** for perceptually uniform lightness (Tailwind v4 supports it natively).

Provide:
- `--color-ink` — primary text
- `--color-paper` — primary background
- `--color-accent` — one bold spot color, used sparingly
- `--color-muted` — secondary text/borders
- `--color-surface` — cards/panels
- `--color-success` / `--color-warn` / `--color-danger` — semantic

Two modes — light and dark. Don't ship a brand without dark mode in 2026.

Example `palette.css`:
```css
@theme {
  --color-ink: oklch(15% 0 0);
  --color-paper: oklch(99% 0 0);
  --color-accent: oklch(58% 0.21 25);
  --color-muted: oklch(50% 0 0);
  --color-surface: oklch(97% 0 0);
}

@media (prefers-color-scheme: dark) {
  @theme {
    --color-ink: oklch(96% 0 0);
    --color-paper: oklch(13% 0 0);
    --color-surface: oklch(18% 0 0);
    --color-muted: oklch(60% 0 0);
  }
}
```

Pick the accent **last** and pick it with intent — it's the one color users will remember. Avoid the AI-purple (`oklch(60% 0.2 270)`) unless the brief actually asks for it.

### 4. Type pair

Defaults that work in 2026:

| Vibe | Headline | Body |
|---|---|---|
| Editorial | Spectral, GT Sectra | Inter Tight |
| Tech-modern | Geist | Geist Mono |
| Playful | Funnel Display | Inter |
| Serious / fintech | Söhne (paid) or Inter | Inter |
| Retro | VC Honey, Editorial New (paid) or Spectral | Inter Tight |

One headline font + one body font. Maximum two weights per font (e.g. 400 + 600). Don't ship 9 weights — kills the page weight and shows lack of restraint.

Provide the import line and a 4-step type scale:
```css
--text-xs: 0.8125rem;
--text-base: 1rem;
--text-lg: 1.25rem;
--text-2xl: 1.875rem;
--text-display: clamp(2.5rem, 6vw, 5rem);
```

### 5. Voice

Write `voice.md` with:
- **Tagline** — 4–8 words. Specific, not aspirational. "Daily 60-second journaling" beats "Reflect deeper, every day."
- **Vibe** — three adjectives with one example sentence each
- **Do** — 3 examples of on-brand copy
- **Don't** — 3 examples of off-brand copy
- **Names** — for the product, the company (if different), the canonical user-facing nouns

### 6. Social card (OG image)

1200×630 SVG that uses the wordmark, the tagline, and the accent color. Keep it readable at 600px wide (Twitter scales it down). Write the SVG by hand — don't pull in a heavy lib.

### 7. README

A short `brand/README.md` explaining:
- How to import `palette.css` into Tailwind v4
- Where the logo files go (favicon, header, OG)
- The two-line voice rule

## What not to do

- ❌ Don't generate "10 logo concepts" — pick the strongest and ship it. Iterate after feedback.
- ❌ Don't use AI-generated raster logos. SVG only.
- ❌ Don't pick more than 3 named colors + 4 grays.
- ❌ Don't pair Inter with Inter Display and call it a "type pair".
- ❌ Don't use the AI-purple accent.
