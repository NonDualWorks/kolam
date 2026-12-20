# slidev-theme-kolam

The kolam speaker style for [Slidev](https://sli.dev): warm paper, ink, forest green and amber, with handwritten asides and slots for your Excalidraw diagrams.

## Use it in a deck

```bash
npm i -D slidev-theme-kolam
```

```md
---
theme: kolam
layout: cover
author: Phanidhar
---

# Designing for Adaptiveness
```

Until the packages are on npm, link them from a local checkout: see `templates/talk/package.json`.

Then add one line to your deck repo's `AGENTS.md` so every agent follows the same rules:

```md
Slides use slidev-theme-kolam. Follow node_modules/slidev-theme-kolam/AUTHORING.md exactly.
```

## What's inside

- `INDEX.md`: everything on one page, with mnemonics (OWL: Open, Wander, Land) and ready prompts
- `layouts/`: cover, section, end · default, concept, compare, figure, figure-note · statement, turn, punch
- `components/`: KlMark, KlNote, KlBadge, KlKicker, KlPunchline, KlSketchBox, KlFigure, KlOrnament, KlMeta
- `slide-top.vue`: draws the corner ornaments on every slide from the `ornaments` header
- `setup/preparser.ts`: turns the `marks` header into highlights, underlines and circles
- `skills/assistant-director/`: the assistant-director skill (assistant director): interview → outline → post draft → slide picker → wrap
- `bin/`: `kolam-timing` (speaking time from notes) and `kolam-skill` (installs the assistant-director skill into a talk repo)
- `styles/`: fonts (bundled), base slide styles, slide-only blocks
- `setup/shiki.ts`: Everforest code highlighting, light and dark
- `uno.config.ts`: utilities mapped to kolam tokens
- `example.md`: the reference deck that shows every layout and block

## Develop

From the repo root:

```bash
npm install
npm run deck        # builds tokens, then opens example.md
npm run deck:build  # static build of the reference deck
```
