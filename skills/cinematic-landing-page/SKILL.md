---
name: cinematic-landing-page
description: Use when building a high-impact, art-directed landing page or website template (product launch, brand showcase, concept experience) where visual storytelling and motion matter.
---

# Cinematic Landing Page

Build landing pages that feel art-directed rather than templated. Work in this order and do not skip steps.

## 1. Art direction first (before any code)

Write a short brief and confirm it with the user if they are present:

- **Concept in one line** — e.g. "Industrial steel meets quiet luxury."
- **Mood words (3)** — e.g. heavy, precise, calm.
- **Palette** — 1 background, 1 surface, 1 text, 1 accent. Name each role.
- **Type pairing** — one display face, one text face. Max two families.
- **Signature moment** — the single interaction or visual people will remember (a hero reveal, a scroll-driven product rotation, a text mask). Only one.

## 2. Page narrative

Structure the page as a story, not a feature list:

1. **Hook** — hero with the signature moment. One headline (≤ 8 words), one supporting line, one primary action.
2. **Tension / context** — why this matters. Large type, lots of space.
3. **Proof** — product details, specs or features. This is where grids live.
4. **Immersion** — full-bleed imagery or video break.
5. **Resolution** — final call to action that echoes the hero.

## 3. Layout rules

- Use a 12-column grid with generous outer margins (≥ 5vw on desktop).
- Alternate dense and sparse sections; never two dense sections in a row.
- Display type uses `clamp()` so it scales fluidly, e.g. `clamp(3rem, 8vw, 9rem)`.
- Tight letter-spacing on large display text (−0.02em to −0.04em); default on body text.
- Body text line length 55–75 characters.

## 4. Motion

Follow the `motion-system` skill. In short: one entrance pattern for the whole page, stagger ≤ 80 ms, nothing longer than 1.2 s, and every effect has a reduced-motion fallback.

## 5. Build

- Semantic HTML first (`header`, `main`, `section` with headings, `footer`).
- Design tokens as CSS custom properties (see `design-tokens` skill).
- Images: explicit `width`/`height`, `loading="lazy"` below the fold, modern formats.
- No layout shift in the hero.

## 6. Before handing over

Run the `a11y-review` skill, then check:

- [ ] Hero readable in under 3 seconds
- [ ] Works at 375 px, 768 px, 1440 px and 1920 px
- [ ] Lighthouse performance ≥ 90 on desktop
- [ ] The signature moment still makes sense with reduced motion
