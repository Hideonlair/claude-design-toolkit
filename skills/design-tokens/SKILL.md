---
name: design-tokens
description: Use when starting a new site or template, or when an existing codebase has scattered hard-coded colours, font sizes and spacing that should become a consistent token system.
---

# Design Tokens

Produce a small, opinionated token system as CSS custom properties. Fewer tokens used consistently beat a large unused scale.

## Output

A single `tokens.css` with a `:root` block, plus a short table explaining each role.

## Colour

Define **roles**, not raw hues:

```css
--color-bg:        /* page background */
--color-surface:   /* cards, panels */
--color-text:      /* primary text */
--color-text-muted:/* secondary text */
--color-accent:    /* actions, highlights */
--color-border:
--color-focus:     /* focus ring, must contrast with bg and surface */
```

Rules:
- `--color-text` on `--color-bg` and `--color-surface` ≥ 4.5:1 contrast.
- `--color-text-muted` ≥ 4.5:1 on `--color-bg` (it is still body text).
- Accent used for at most ~10% of the screen.
- If a dark theme is needed, redefine the same roles under `[data-theme="dark"]` — never add new names.

## Typography

Use a modular scale (ratio 1.25 for product UI, 1.333–1.5 for expressive marketing pages) and fluid sizes for the top steps:

```css
--font-display: "Display Face", serif;
--font-text: "Text Face", system-ui, sans-serif;
--step--1: 0.875rem;
--step-0: 1rem;
--step-1: 1.25rem;
--step-2: 1.563rem;
--step-3: clamp(1.95rem, 3vw, 2.5rem);
--step-4: clamp(2.44rem, 5vw, 4rem);
--step-5: clamp(3rem, 8vw, 7rem);
```

## Space

A 4 px-based scale, named by size not by use:

```css
--space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
--space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
--space-9: 96px; --space-10: 144px;
```

Section padding should use the top of the scale (`--space-9`, `--space-10`) so layouts breathe.

## Motion

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--dur-fast: 160ms;
--dur-base: 320ms;
--dur-slow: 800ms;
```

## Migrating an existing codebase

1. Search for hard-coded hex values, `px` font sizes and margins.
2. Map each to the nearest token; list any that do not fit and ask before adding a token.
3. Replace in one pass, then visually diff key pages.
