# Contributing

Thanks for helping improve the toolkit.

## Adding a skill

1. Create `skills/<skill-name>/SKILL.md` with YAML front matter (`name`, `description`).
2. Keep the description to one sentence that says *when* Claude should use it.
3. Write concrete rules and checklists rather than vague advice.
4. Test it in a real Claude Code session and describe the result in your PR.

## Adding a component

1. Create `components/<name>/<name>.js` and `<name>.css`.
2. No dependencies and no build step.
3. Animate only `transform` and `opacity`.
4. Respect `prefers-reduced-motion` and keep content visible without JavaScript.
5. Add it to `demo/index.html`.

## Pull requests

- One topic per PR.
- Include a screenshot or short clip for visual changes.
- Be kind in reviews.
