---
name: landing-launch
description: Generates a beautiful single-page landing site from a one-line product pitch. Use when the user says "make a landing page", "I need a launch page", "build a marketing page for", or "splash page for X". Output is a runnable Vite + Tailwind v4 site with hero, features, social proof slot, FAQ, and CTA.
when_to_use: user says "landing page", "launch page", "splash page", "marketing site", "homepage for", "one-pager"
argument-hint: <product pitch>
---

# landing-launch

Ship a landing page that doesn't look AI-generated. The visual signature is the whole game.

## Steps

### 1. Extract the product

From the user's pitch, fill in:
- **Name** — the product
- **One-liner** — 8–14 words, hero subhead
- **Audience** — who buys/uses
- **Three benefits** — outcomes, not features ("ship in a weekend" not "Vite-powered")
- **Proof** — testimonial, metric, or "logo soup" slot (placeholder if none)
- **CTA** — primary action (waitlist, sign up, buy, GitHub star)

If the pitch is missing benefits or audience, make confident drafts and label them `// TODO: confirm with founder`. Don't ask 5 questions before generating — ship the v1 and iterate.

### 2. Pick the visual signature

Default to **one** strong opinion. Mix-and-match makes it look like a template.

**Signature options** (pick one based on vibe):
- **Editorial** — serif headlines, generous whitespace, single accent color, photography-forward
- **Brutalist** — heavy borders, monospace, wild colors, on-purpose ugly
- **Soft tech** — gradient meshes, glassmorphism *used sparingly*, rounded everything
- **Terminal** — dark green-on-black, monospace everywhere, ASCII art logo
- **Maximalist** — 3 fonts, 5 colors, animated everything, but executed with taste
- **Monochrome zine** — black/white/one-spot-color, asymmetric grid

**Defaults that scream "AI generated" — avoid:**
- Purple-to-blue gradient hero
- Three feature cards with emoji and a faint border
- "Trusted by leading teams" with 5 grayed-out logos
- "Built with ❤️ in San Francisco" footer
- shadcn/ui defaults straight out of the box

### 3. Generate the structure

Single `index.html` + `src/main.tsx` + `src/App.tsx` + `src/index.css`. Use Vite + React 19 + Tailwind v4 unless the user has another stack in scope.

Sections, in order:
1. **Nav** — logo + 2–3 links + CTA button. Skip if it's a one-time launch page.
2. **Hero** — headline (the one-liner, polished), subhead (1 sentence), primary CTA, secondary CTA. Optional: product screenshot or hero illustration.
3. **Social proof** — testimonial OR metric OR logo strip. One only.
4. **Three benefits** — not features. One sentence + small icon/number.
5. **How it works** — 3 steps. Numbered.
6. **FAQ** — 4–6 questions, accordion. Use `<details>` for zero-JS.
7. **CTA repeat** — same CTA as hero, different framing.
8. **Footer** — copyright + 2 links. Don't bloat.

### 4. Write the copy

Voice rules:
- **Specific over comprehensive**. "Save 4 hours a week" beats "Streamline your workflow."
- **Show, don't sell.** A real screenshot beats a paragraph of marketing.
- **Cut every "powerful", "robust", "comprehensive", "seamlessly", "leverage".**
- **Read it aloud.** If you wouldn't say it to a friend in a bar, rewrite.
- **One CTA per page.** Two = zero.

Headlines: borrow these patterns when stuck:
- `<verb> <noun> in <constraint>` → "Ship apps in a weekend"
- `The <category> for <audience>` → "The CRM for solo lawyers"
- `<surprising claim>. <proof>.` → "Your inbox, in 3 minutes a day. 12,000 humans agree."

### 5. Make it fast

- Inline critical CSS, lazy-load below-fold images
- Use `<img loading="lazy">` everywhere except hero
- One web font max, `font-display: swap`
- No analytics on launch day — add Plausible/Umami later
- Lighthouse 95+ is the bar

### 6. Make it deployable

End with one line: "Run `npm install && npm run dev`. To ship, invoke the **ship-it** skill (defaults to Cloudflare Pages)."

### 7. Capture leads

If the CTA is a waitlist, default to one of:
- `<form action="https://formspree.io/f/<id>">` (5-min setup)
- A Plausible/Tally form embed
- Resend + a `/api/waitlist` endpoint (only if the stack supports it)

Never write a waitlist form that posts to a fake endpoint.

## What not to do

- ❌ Don't use the purple→blue gradient.
- ❌ Don't add 7 sections "for SEO".
- ❌ Don't use Lorem Ipsum — write real copy or label `// TODO`.
- ❌ Don't use stock illustrations of diverse teams pointing at laptops.
- ❌ Don't ship a Carousel / Slider unless asked. They're hostile.
- ❌ Don't auto-add a cookie banner.

## Tooling escape hatches

- For type-set hero typography: **Inter Tight**, **Geist**, **Söhne** (paid), **Berkeley Mono** (paid), **Funnel Display** (free, recent).
- For icons: Lucide. Don't mix icon sets.
- For one-color hero illustration: have Claude write inline SVG. Don't import a 200kb illustration library.

## See also

- [signatures.md](signatures.md) — concrete CSS for each signature option
