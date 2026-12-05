# Claude Design Toolkit

An open-source collection of **Claude Code skills** and **dependency-free UI motion components** for designers who build real web experiences with AI.

This toolkit comes out of a production workflow: designing and shipping cinematic landing pages and website templates with Claude Code for template platforms such as [Enter](https://convergeai.com/enter/templates) and [Framer](https://www.framer.com/@daniel-yu/). The goal is to turn the repeatable parts of that workflow — art direction, design tokens, motion rules, accessibility checks — into reusable pieces anyone can drop into their own projects.

## What's inside

```
skills/                       Claude Code skills (copy into .claude/skills/)
  cinematic-landing-page/     Art-directed landing pages, section by section
  design-tokens/              Generate a token system (colour, type, space, motion)
  motion-system/              Consistent, performant, reduced-motion-safe animation
  a11y-review/                WCAG 2.2 AA review of a page before shipping

components/                   Vanilla JS + CSS, no build step, no dependencies
  scroll-reveal/              Reveal elements on scroll (IntersectionObserver)
  split-text/                 Split headings into words/chars for staggered entry
  magnetic-button/            Pointer-following "magnetic" buttons

demo/index.html               All components on one page
```

## Using the skills

Skills are folders with a `SKILL.md` file that Claude Code loads when a task matches.

```bash
# in your project
mkdir -p .claude/skills
cp -r path/to/claude-design-toolkit/skills/* .claude/skills/
```

Then ask Claude Code naturally, e.g. *"Build a cinematic landing page for an electric motorbike brand"* or *"Review this page for accessibility before I ship it."*

Each skill is plain Markdown — read it, edit it, make it yours.

## Using the components

Every component is a single `.js` + `.css` pair. Include them and add a data attribute:

```html
<link rel="stylesheet" href="components/scroll-reveal/scroll-reveal.css">
<script src="components/scroll-reveal/scroll-reveal.js" defer></script>

<h2 data-reveal>Fades up when scrolled into view</h2>
```

All components:

- respect `prefers-reduced-motion`
- only animate `transform` and `opacity`
- work without JavaScript (content stays visible)

Open `demo/index.html` in a browser to see them together.

## Design principles

1. **Taste is explicit.** Skills spell out art-direction decisions instead of leaving them to chance.
2. **Motion serves content.** Every animation has a purpose, a duration budget and a reduced-motion fallback.
3. **Accessible by default.** Contrast, focus states and semantics are checked, not assumed.
4. **No lock-in.** Plain HTML/CSS/JS and Markdown. Works with any framework or none.

## Contributing

Issues and pull requests are welcome — new skills, new components, fixes, translations. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Daniel Yu
