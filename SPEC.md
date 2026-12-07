# kolam — specification

kolam is Phanidhar's design system for talks and writing. It gives slides, the digital-garden blog and Excalidraw diagrams one family look, and it lets any agent (Copilot, Grok, Claude Code) produce on-style slides by following files in this repo instead of prompts.

Version 0.2 · December 2026

## 1. Goals

1. **One family, many surfaces.** Slides, blog and diagrams share colour, type and voice, while each keeps the layout that suits it.
2. **Agent-proof.** Style lives in tokens, layouts and written rules. An agent picks layouts and fills slots; it never invents styling.
3. **Swap, don't fork.** Anything talk-specific (ornaments, motifs, figures) is a slot, not baked-in decoration.
4. **Calm by default.** Warm paper, generous space, one accent, one aside per slide. Hand-drawn touches support the content, never carry it.

Non-goals for 0.1: a component library for apps, presentation tools other than Slidev, animation primitives (GSAP clips are recorded and placed as video).

## 2. Look and feel

The "Garden" direction, chosen from taste rounds on 4–6 December 2026.

- **Paper and ink.** Warm off-white ground (`paper-100 #F7F3EA`), near-black green ink (`ink-900 #1F2D28`).
- **Green and amber.** Forest green is the accent; amber is for handwriting and the highlighter.
- **Three voices of type.** Fraunces for headlines and statements (a soft editorial serif), IBM Plex Sans for reading and labels, Kalam for handwritten asides. IBM Plex Mono for code and kickers.
- **Hand-drawn, lightly.** Wobbly double-stroked boxes, hatching for repeated things, a highlighter stroke on one key word.
- **Growth stages.** Seedling, budding, evergreen badges, borrowed from digital gardens, mark how settled an idea is.
- **Dark mode** is a forest at night (`night-900 #14201B`), same roles, lighter ink.

Inspirations: Maggie Appleton's digital garden, wizard zines, Pragmatic Engineer, Refactoring; for the editorial hero treatment, Anthropic and JetBrains.

This is the same sketch-hybrid style planned for the writing (Substack and the blog): rough.js-style wobbly boxes, IBM Plex lettering, Kalam hand annotations, green and amber, with a clean editorial hero.

## 3. Architecture: three layers

```
tokens  ──►  blocks  ──►  layouts
(values)     (pieces)     (slide / page shapes)
```

### 3.1 Tokens — `packages/tokens`

One DTCG JSON file is the source of truth. Style Dictionary builds it into every format a consumer needs.

| Group | Examples | Notes |
|---|---|---|
| `color.palette` | paper, ink, green, amber, night scales | Raw values. Not used directly by components. |
| `color.role` | bg, surface, well, text, text-muted, rule, stroke, accent, accent-strong, accent-soft, annotate, highlight, warm-soft, warm-text | What components use. Dark mode overrides roles only. |
| `font.family` | display, body, mono, hand | |
| `font.size.slide` | punch 64, hero 56, statement 46, title 36, body 20, note 24, label 15, kicker 13 | For a 980 × 551 canvas. |
| `font.size.prose` | h1 2.6rem … body 1.125rem | For reading. |
| `space` | 4 → 64 px scale, slide margin, prose measure 68ch | |
| `radius`, `stroke` | sm/md/pill; hair/sketch/bold | |

Contrast: text and muted text pass 4.5:1 on paper in both modes. Amber handwriting is 24 px and up on slides so it passes 3:1 as large text.

### 3.2 Blocks — `packages/css/blocks.css` + Slidev components

Small named pieces that work anywhere.

| Block | Purpose |
|---|---|
| Kicker | Small mono label above a title |
| Badge | Growth stage (seedling, budding, evergreen) or short label |
| Mark | A key word or phrase: highlight, underline or circle; set in the slide header (`marks:`) |
| Note | Handwritten aside, with an optional arrow |
| Punchline | The one line to remember, with a hand-drawn underline |
| SketchBox | Wobbly double-stroked box: surface, sage, warm or hatched fill |
| Figure | A diagram or image, with caption; inverts in dark mode |
| Ornaments | Up to four corner motifs per slide: built-in drawing, image or handwritten label; set in the header (`ornaments:`), carried forward |

### 3.3 Layouts — per platform

**Slides** (`packages/slidev-theme`): eleven layouts in three gaits, remembered as **OWL**: *Open* (cover, section, end), *Wander* (default, concept, compare, figure, figure-note) and *Land* (statement, turn, punch). The index with mnemonics and prompts is `packages/slidev-theme/INDEX.md`. Every slot is optional, so a slide never has to carry a subtitle or punchline it doesn't need. Full catalogue: `packages/slidev-theme/AUTHORING.md`.

**Blog** (`packages/css/prose.css`): article (`.kl-prose`), post meta with growth badge and dates, margin notes, wide figures, callouts. The blog keeps its own templates (essay, note, garden index) in the blog repo; kolam supplies the styles.

### 3.4 The assistant-director skill — `packages/slidev-theme/skills/assistant-director`

An agent skill that works with any harness that loads skills (and with any other agent through `AGENTS.md`). The director brings the story; the AD runs four stages: **Story** (intent interview), **Screenplay** (shape, sections, landings), **Cinematography** (the slide picker: every option offered as a choice, read from `INDEX.md`) and **Wrap** (timing, taste check, recording checklist). It keeps `talk.md` (brief, outline, progress) and writes `slides.md` as it goes, so any answer can be changed later. Speaker notes are written as the recording transcript. For recorded talks it keeps a 2–3 minute guideline between landings, shown by `kolam-timing`, never enforced.

kolam is the only theme, so the AD never asks about themes or light/dark mode.

## 4. Platform outputs

| Platform | Consumes | How |
|---|---|---|
| Slidev decks | `slidev-theme-kolam` | `theme: kolam` in the deck's frontmatter |
| Astro blog (deployed on Vercel) | `@nondualworks/kolam-tokens/tokens.css`, `@nondualworks/kolam-css` | Import in the base layout; see `packages/css/README.md` |
| Excalidraw | `excalidraw-palette.json`, `docs/excalidraw.md` | Custom colours + export settings |
| UnoCSS / Tailwind | `@nondualworks/kolam-tokens/uno` | Spread into the theme; utilities resolve to CSS variables |
| Substack | Exported images only | Substack takes no custom CSS. Use kolam for header images and Excalidraw figures (export PNG at 2×, paper background on), and let Substack's own type carry the text |
| Anything else | `tokens.css`, `tokens.js`, `tokens.json` | Plain CSS variables or values |
| Agents | `AUTHORING.md`, `example.md` | Linked from each deck repo's `AGENTS.md` |

## 5. Rules for agents

Agents writing slides follow `packages/slidev-theme/AUTHORING.md`. The short form:

1. Use a listed layout; never write CSS, colours or font sizes.
2. One idea per slide; at most three bullets.
3. At most one `KlMark` and one `KlNote` per slide.
4. Diagrams are Excalidraw SVG exports, background off, via `figure` / `figure-note`.
5. Copy patterns from `example.md`.

Agents changing kolam itself follow `AGENTS.md` at the repo root.

## 6. Figures and motion

- Excalidraw is the diagram tool. Exports carry no background; the surface supplies paper. Dark mode inverts figures (opt out per figure for photos).
- pe-visual-kit primitives should use the Excalidraw palette so they need no adjustment.
- GSAP animations are recorded to video and placed in slides with `<video>`; kolam does not run animation code.

## 7. Versioning and releases

- Semver per package. Token renames or removals are breaking; new tokens are minor.
- `npm run build` must pass and the reference deck must build before a release.
- Packages publish under the `@nondualworks` npm scope, plus `slidev-theme-kolam` (Slidev finds themes by that prefix).

## 8. Roadmap

| Version | Scope |
|---|---|
| 0.1 | Tokens, blocks, eleven slide layouts, prose styles, Excalidraw palette, reference deck |
| 0.2 | Corner ornaments, underline and circle marks, the assistant-director skill, `kolam-timing` (this release) |
| 0.2.x | First real talk built on it (*Making work visible*); adjust from that experience |
| 0.3 | Ornament set per topic (Wardley marker, team shapes, bounded-context outline) |
| 0.4 | Blog starter in Astro using the prose styles; garden index and note templates |
| later | Excalidraw library file of kolam-styled primitives; a Wardley rail block |

## 9. Open questions

1. Self-host fonts in the blog as well, or use a font CDN there?
2. Should growth badges appear on talk slides, or stay a blog-only idea?
3. Publish to npm now, or consume from GitHub until the first talk proves it?
