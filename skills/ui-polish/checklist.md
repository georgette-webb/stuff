# ui-polish quick audit

Walk a fresh UI through these. If 3+ checks fail, it looks AI-generated.

## Type
- [ ] Is the largest headline a different font from the body?
- [ ] Does the largest headline have tightened letter-spacing?
- [ ] Are there at most 2 weights per font?
- [ ] Is body text 16px+ on desktop?

## Color
- [ ] Exactly one accent color used?
- [ ] Is the accent used sparingly (CTAs, focus, key affordances — not decoration)?
- [ ] Does dark mode exist and have its own palette (not just inverted)?
- [ ] No purple→blue gradient?

## Layout
- [ ] Is there one consistent radius personality (all soft, all sharp, or intentional asymmetric)?
- [ ] Is whitespace generous and *consistent* (a known scale, not random margins)?
- [ ] Do sections breathe — at least 6rem between major sections on desktop?
- [ ] Is there a max content width (~65–75ch) for prose?

## Components
- [ ] Are buttons visually distinct from links and other interactive surfaces?
- [ ] Do inputs have a single, deliberate style across the app?
- [ ] Do cards exist for a reason (not just to wrap content)?
- [ ] Are icons consistent in size and style (one icon library)?

## Motion
- [ ] Is there at most one default transition curve?
- [ ] Does the primary button have a press state (translate or shadow change)?
- [ ] Are there any unnecessary entrance animations? (Cut them.)

## Personality
- [ ] Is there one "delightful detail" — and only one?
- [ ] Could a user describe the visual identity in 3 words?
- [ ] Would the visual signature still be recognizable in grayscale?

## Tells to scrub
- [ ] No `text-muted-foreground` in marketing/landing copy
- [ ] No `lucide` icons used purely for decoration
- [ ] No "Made with ❤️" in the footer
- [ ] No three-emoji-feature-blocks
- [ ] No untouched shadcn defaults
