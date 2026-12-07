# Working on kolam

This file is for agents and people changing kolam itself. To write slides *with* kolam, follow `packages/slidev-theme/AUTHORING.md` instead.

## Ground rules

1. `packages/tokens/src/tokens.json` is the only place values live. Never hard-code a colour, font, size or spacing anywhere else; use a `--kl-*` variable.
2. After changing tokens, run `npm run build`. Commit `src/` and `dist/` together.
3. Components use **role** colours (`--kl-accent`, `--kl-text-muted`), never palette colours (`--kl-green-600`), so dark mode keeps working.
4. Shared, platform-neutral styles go in `packages/css/blocks.css`. Slide-only styles go in `packages/slidev-theme/styles/`.
5. Every new layout or block needs: a row in `AUTHORING.md`, a slide in `example.md`, and a line in `SPEC.md`.
6. Keep text contrast at 4.5:1 or better on `--kl-bg` in both modes. Handwritten amber needs 24 px or more.
7. Don't add a slot or prop that only one talk needs. Use the ornament slot or the talk's own components.

## Checks before a commit

```bash
npm run build        # tokens
npm run deck:build   # reference deck must build
```

Look at the reference deck in light and dark mode (`d` toggles) after any visual change.

## Layout of the repo

```
packages/tokens         DTCG tokens → dist/ (css, js, json, uno theme, excalidraw palette)
packages/css            blocks.css (shared), prose.css (blog)
packages/slidev-theme   layouts/, components/, styles/, setup/, example.md, AUTHORING.md
templates/talk          starter for a new talk repo
docs/                   excalidraw guide, decisions
```
