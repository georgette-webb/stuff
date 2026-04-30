# Visual signatures — concrete CSS

Pick one, paste, tweak.

## Editorial (NYT vibes)

```css
@import "tailwindcss";

@theme {
  --font-serif: "Spectral", "Iowan Old Style", Georgia, serif;
  --font-sans: "Inter Tight", system-ui, sans-serif;
  --color-ink: #0e0e0e;
  --color-paper: #fafaf7;
  --color-accent: #b91c1c;
}

body {
  font-family: var(--font-sans);
  background: var(--color-paper);
  color: var(--color-ink);
}
h1, h2 { font-family: var(--font-serif); letter-spacing: -0.02em; }
h1 { font-size: clamp(2.5rem, 6vw, 5.5rem); line-height: 1.05; }
```

## Brutalist

```css
@theme {
  --color-bg: #fef9c3;
  --color-fg: #18181b;
  --color-accent: #2563eb;
  --font-mono: "JetBrains Mono", monospace;
}

body { font-family: var(--font-mono); background: var(--color-bg); }
.btn {
  border: 3px solid var(--color-fg);
  box-shadow: 6px 6px 0 var(--color-fg);
  padding: .75rem 1.5rem;
  font-weight: 700;
}
.btn:active { transform: translate(3px, 3px); box-shadow: 3px 3px 0 var(--color-fg); }
```

## Terminal

```css
@theme {
  --color-bg: #0a0a0a;
  --color-fg: #00ff66;
  --font-mono: "Berkeley Mono", "JetBrains Mono", monospace;
}

body { background: var(--color-bg); color: var(--color-fg); font-family: var(--font-mono); }
.cursor::after { content: "▊"; animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
```

## Soft tech (use sparingly)

```css
@theme {
  --color-bg: #fafafa;
  --color-card: #ffffff;
  --color-accent: oklch(67% 0.18 270);
  --shadow-card: 0 1px 0 rgb(0 0 0 / 0.04), 0 8px 32px -12px rgb(0 0 0 / 0.08);
}
.card {
  background: var(--color-card);
  border-radius: 1.25rem;
  box-shadow: var(--shadow-card);
  border: 1px solid rgb(0 0 0 / 0.04);
}
```
Use ONE gradient on the page, max. Resist the urge.

## Monochrome zine

```css
@theme {
  --color-ink: #000;
  --color-paper: #fff;
  --color-spot: #ff3d00;
  --font-display: "Funnel Display", system-ui, sans-serif;
}

body { font-family: var(--font-display); }
.spot { color: var(--color-spot); }
```

Use the spot color for *one* thing per section. Underline links by hand.
