# kolam

A design system for talks and writing: warm paper, ink, forest green and amber, with handwritten asides.
One set of tokens feeds Slidev slides, a digital-garden blog and Excalidraw diagrams, so they all look like one family, whichever agent wrote them.

> A kolam is drawn fresh each morning from the same grid of dots: the dots stay, the pattern changes. Here the tokens are the dots, and each talk or essay is a new pattern drawn around them.

## Packages

| Package | What it is |
|---|---|
| [`packages/tokens`](packages/tokens) · `@nondualworks/kolam-tokens` | Design tokens (DTCG JSON), built to CSS variables, JS, JSON, an UnoCSS theme and an Excalidraw palette |
| [`packages/css`](packages/css) · `@nondualworks/kolam-css` | Shared blocks (mark, note, badge, kicker, punchline, sketch box) and long-form prose styles |
| [`packages/slidev-theme`](packages/slidev-theme) · `slidev-theme-kolam` | The Slidev theme: eleven layouts, blocks, corner ornaments, `kolam-timing`, reference deck |

## Docs

- [INDEX.md](packages/slidev-theme/INDEX.md): everything available, with mnemonics and prompts (start here)
- [SPEC.md](SPEC.md): what kolam is, its layers, outputs and roadmap
- [AUTHORING.md](packages/slidev-theme/AUTHORING.md): rules for writing decks (for people and agents)
- [docs/excalidraw.md](docs/excalidraw.md): palette and export settings for diagrams
- [docs/decisions.md](docs/decisions.md): why things are the way they are
- [templates/talk](templates/talk): a starter for a new talk repo

## Building a talk

Copy `templates/talk`, run `npm install`, open your agent there and say **"let's plan a talk"**. The assistant-director skill ([assistant-director](https://github.com/NonDualWorks/assistant-director)) interviews you, writes the post with you, and cuts the slides from it, one choice at a time.

## Quick start

```bash
npm install
npm run deck         # build tokens and open the reference deck
npm run deck:build   # static build of the reference deck
```

Change a colour or size in `packages/tokens/src/tokens.json`, run `npm run build`, and every surface picks it up.

## License

MIT © Nondual Works
