---
name: motion-system
description: Use when adding animation or scroll effects to a web page, so motion stays consistent, performant and safe for people who prefer reduced motion.
---

# Motion System

Motion should explain hierarchy and give feedback. Decoration comes last.

## Budget

| Type | Duration | Easing |
| --- | --- | --- |
| Hover / press feedback | 120–200 ms | `--ease-out` |
| UI state change (menu, modal) | 200–350 ms | `--ease-in-out` |
| Section entrance on scroll | 500–900 ms | `--ease-out` |
| Hero / signature moment | ≤ 1200 ms | custom, but only once |

- Stagger children by 40–80 ms; cap total stagger at ~400 ms.
- Distance: entrances move 16–40 px, never more than 10% of viewport height.

## Performance rules

- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin` or `filter: blur()` on large areas.
- Use `IntersectionObserver` for scroll-triggered entrances, not scroll listeners.
- For scroll-linked effects prefer CSS `animation-timeline: view()` with a JS fallback.
- Add `will-change` only during an animation, then remove it.
- Pause off-screen video and canvas loops.

## Reduced motion

Always include:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

and in JS check `matchMedia('(prefers-reduced-motion: reduce)').matches` before starting pointer-following, parallax or autoplay effects. Reduced motion means **instant final state**, not missing content.

## Consistency

- Pick **one** entrance pattern for the page (e.g. fade-up 24 px) and reuse it.
- Hover effects on the same element type behave the same everywhere.
- Never auto-play motion longer than 5 s without a pause control (WCAG 2.2.2).

## Components in this repo

`components/scroll-reveal`, `components/split-text` and `components/magnetic-button` already follow these rules — prefer them over writing new effects.
