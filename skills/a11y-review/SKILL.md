---
name: a11y-review
description: Use before shipping or publishing a web page or template, to review it against WCAG 2.2 AA and fix the issues found.
---

# Accessibility Review (WCAG 2.2 AA)

Review the page, report issues grouped by severity, then fix them. Do not just list problems.

## 1. Automated pass

If a browser or Node is available, run axe-core or Lighthouse accessibility and record the results. Automated tools catch roughly a third of issues; continue with the manual checks.

## 2. Manual checklist

**Structure**
- [ ] One `h1`; headings never skip levels
- [ ] Landmarks: `header`, `nav`, `main`, `footer`
- [ ] `lang` attribute on `<html>`
- [ ] Links say where they go (no bare "Learn more" without context)

**Images and media**
- [ ] Meaningful images have `alt`; decorative ones have `alt=""`
- [ ] Background videos are muted, have no essential info, and can be paused
- [ ] Captions for any video with speech

**Colour and contrast**
- [ ] Body text ≥ 4.5:1, large text (≥ 24 px or 19 px bold) ≥ 3:1
- [ ] UI components and focus indicators ≥ 3:1 against neighbours
- [ ] Information is never conveyed by colour alone
- [ ] Text over images/video has an overlay or scrim that guarantees contrast

**Keyboard**
- [ ] Every interactive element reachable with Tab, in a logical order
- [ ] Visible focus style on everything (never `outline: none` without replacement)
- [ ] Focus not hidden behind sticky headers (WCAG 2.4.11)
- [ ] Menus and modals trap and restore focus; Esc closes them

**Pointer and touch**
- [ ] Targets at least 24 × 24 CSS px (WCAG 2.5.8)
- [ ] Drag interactions have a single-pointer alternative (WCAG 2.5.7)
- [ ] Custom cursors and magnetic effects never move the actual click target away

**Motion**
- [ ] `prefers-reduced-motion` respected (see `motion-system` skill)
- [ ] Nothing flashes more than 3 times per second

**Forms**
- [ ] Every input has a visible `<label>`
- [ ] Errors are announced and explain how to fix them

## 3. Report format

```
Critical  – blocks some users entirely (keyboard trap, missing labels)
Serious   – major difficulty (low contrast body text, no focus style)
Moderate  – friction (small targets, vague link text)
```

For each: location, WCAG criterion, fix applied.
