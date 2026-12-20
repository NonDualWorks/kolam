# Writing a kolam deck

Start with [INDEX.md](INDEX.md): every layout and block on one page, with mnemonics and prompts.

To build a talk by answering questions instead, use the assistant-director skill from [assistant-director](https://github.com/NonDualWorks/assistant-director).

Rules for anyone writing slides with `slidev-theme-kolam`: you, Copilot, Grok, Claude Code, any agent.
Point your deck repo's `AGENTS.md` (or `CLAUDE.md`, or `.github/copilot-instructions.md`) at this file.

The theme owns the look. A deck only picks a **layout**, fills its **slots**, and drops in **blocks**.
If a slide seems to need custom CSS, a colour, or a font size, use a different layout or split the slide.

## Voice

The same register as the writing:

- Punchy, structural lines, with at most one short explanatory beat where the audience needs the why.
- Causal claims, not slogans. "Teams move as fast as their slowest dependency", not "Unleash your teams!"
- No pep talk, no motivational framing, no exclamation marks.
- Show the real artefact (the file, the config, the diagram) rather than describing it.

## Hard rules

1. Every slide uses one of the layouts below. Never write `<style>` blocks, inline colours or font sizes.
2. One idea per slide. A title, then at most three bullets or two short sentences.
3. Titles are short statements, not topics: "One way in", not "Load balancing overview".
4. Colour only through blocks: marks for key words (set in the slide's `marks:` header), `<KlNote>` for an aside. One or two of each per slide at most.
5. Diagrams are Excalidraw SVG exports with the background off, placed with the `figure` or `figure-note` layout. Never redraw a diagram in HTML.
6. Handwriting (`KlNote`, captions in `hand` style) is for asides only, never for content the audience must read to follow.
7. Ornaments live in the corners and are set with `ornaments:` in a slide's header; they carry forward until changed. Set the talk's default in the first header and change them per section, not per slide.
8. Use `punch` at most once per section; it only lands because the slides around it are calm.
9. Use the reference deck (`example.md`) as the pattern to copy, slide for slide.

## Layouts

Every layout accepts `kicker` (small mono label, top left) and `badge` (growth stage or short label) unless noted.
The page number shows by default.

| Layout | Use it for | Frontmatter | Body |
|---|---|---|---|
| `cover` | Opening slide | `author`, `event`, `date` | `# Title` and one subtitle line |
| `section` | Chapter divider | `number` | `# Section title` |
| `statement` | One big idea | `note` (handwritten line), `noteArrow` (`up` default) | One paragraph; mark the key word with `marks:` |
| `turn` | A two-beat line: setup, then the twist on the next click | — | Setup line, then `::twist::` and the twist line |
| `punch` | One stark line on empty paper; no badge, ornament, note or page number | — | One short paragraph; one mark at most |
| `default` | Bullets, code, short prose | `noPage` | `# Title`, then content |
| `concept` | Two to four named ideas side by side | `items: [{ label, title, text }]` | `# Title` and an optional line |
| `figure` | A diagram that needs the whole slide | `figure` (path), `alt`, `caption`, `captionStyle` (`hand` default, or `plain`), `framed`, `invert`, `treatment` (`warm`, `duotone`, `screenshot`) | `# Short title` only |
| `figure-note` | A diagram beside its takeaway | `figure`, `alt`, `caption`, `figureSide` (`right` default), `framed`, `invert` | `# Title` + up to three bullets; optional `::note::` slot |
| `compare` | Before / after, option A / option B | `leftLabel`, `rightLabel` | `# Title`, then `::left::` and `::right::` |
| `end` | Closing slide | `links: [{ label, href }]` | `# One line` |

`figure` is the frontmatter key for the image path. (`src` is reserved by Slidev for importing slides.)

## Blocks

| Block | What it is | Example |
|---|---|---|
| Marks | Highlight, underline or circle a word or phrase | Header: `marks: { property: highlight, lever: circle }`. Inline: `<KlMark kind="underline">first</KlMark>` |
| `<KlNote>` | Handwritten aside, optional arrow | `<KlNote arrow="up">defaults are decisions</KlNote>` (`arrow`: `up`, `down`, `left`, `right`, `none`; `tone`: `annotate` amber or `accent` green; `tilt` in degrees) |
| `<KlBadge>` | Growth stage or short label | `<KlBadge stage="budding" />` (`seedling`, `budding`, `evergreen`, or any text) |
| `<KlKicker>` | Small mono label | `<KlKicker>Part two</KlKicker>` |
| `<KlPunchline>` | The line to remember, with a hand-drawn underline | `<KlPunchline>Teams move as fast as their slowest dependency.</KlPunchline>` |
| `<KlSketchBox>` | Wobbly box for a callout | `<KlSketchBox fill="sage">…</KlSketchBox>` (`surface`, `sage`, `warm`, `hatch`, `none`) |
| `<KlFigure>` | A figure inside any layout | `<KlFigure src="/figures/x.svg" alt="…" caption="…" />` |
| Ornaments | Corner motifs: built-in, image or handwritten label | Header: `ornaments: { top-right: Who, bottom-right: stack }`. `<KlOrnament>` only to place a motif outside a corner |

UnoCSS utilities resolve to tokens and follow dark mode: `text-kl-accent`, `bg-kl-accent-soft`, `font-hand`, `font-display`, `rounded-md`.
Use them only for spacing and small arrangements (`mt-6`, `grid grid-cols-2 gap-8`), not to restyle text.

## Figures from Excalidraw

1. Draw with the kolam palette (see `docs/excalidraw.md` in the kolam repo).
2. Export → SVG, **Background off**, **Embed scene on** (so you can reopen and edit the SVG later).
3. Save to the deck's `public/figures/` folder and reference it as `/figures/name.svg`.
4. Dark mode inverts the figure so ink stays readable. Set `invert: false` for photos or screenshots.

Recorded GSAP animations go in `public/media/` and are placed with a plain `<video>` inside a `default` or `figure-note` slide.

## Ornaments

The plant is only the default. Each talk chooses its own motif, and sections can add their own markers.

```md
ornaments:
  top-right: Who            # text → handwritten label
  bottom-right: stack       # built-ins: stack (default), kolam, sprout, seedling
  bottom-left: /ornaments/wardley-marker.svg
```

- Setting `ornaments` replaces the whole set and carries forward; `ornaments: none` clears it.
- `punch`, `turn`, `figure` and `figure-note` never show ornaments.
- Top corners take small labels and markers; drawings go at the bottom.

Keep ornaments line-drawn in `var(--kl-accent)` with `var(--kl-accent-soft)` fills so they change with dark mode.

## Presenting

- Light mode is the default. Press `d` (or use the toolbar) to switch to dark for dim rooms.
- Fonts are bundled through Fontsource, so decks work offline at a venue.
- Export with `slidev export` for PDF; the PDF keeps the paper colour.
