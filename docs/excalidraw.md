# Drawing for kolam in Excalidraw

Your diagrams carry the talk, so they should arrive already in the family: same ink, same greens and amber, same paper.
The values below come from `packages/tokens/dist/excalidraw-palette.json`; rebuild the tokens and this stays true.

## Palette

Add these as custom colours in Excalidraw (stroke and background pickers).

| Use | Name | Hex |
|---|---|---|
| Stroke: everything by default | ink | `#1F2D28` |
| Stroke: emphasis, boundaries | accent | `#2F6B4F` |
| Stroke: annotations | annotate | `#A9671C` |
| Stroke: secondary labels | muted | `#5C665F` |
| Fill: areas, clusters, groups | sage | `#DCE6D9` |
| Fill: the thing you're talking about | warm | `#F6E3BF` |
| Fill: cards on paper | raised | `#FCFAF5` |
| Fill: highlight | highlight | `#F2D48A` |

Canvas background while drawing: `#F7F3EA` (paper). It is not exported.

## Fonts for touch-ups

IBM Plex Sans and Kalam are installed in Pixelmator Pro, so surgical edits to an exported diagram (relabelling, nudging an arrow) keep the same lettering.

## Settings

- Sloppiness: **Artist** (one step of wobble). Not Cartoonist: it fights the type.
- Stroke width: **thin** for boxes, **bold** for arrows and boundaries.
- Fill: **hachure** for repeated things (pods, instances), **solid** for the one thing in focus.
- Font: **Normal** (or IBM Plex Sans if you use a custom font build) for labels; **Hand-drawn** only for asides.
- Edges: round.

## Export

- Export image → **SVG**
- **Background: off** (the slide or page supplies the paper)
- **Embed scene: on** (you can reopen the SVG in Excalidraw and keep editing)
- Dark mode: off. kolam inverts figures in dark mode for you.

Save to `public/figures/` in the deck (or the blog's `public/figures/`) and use `layout: figure` / `figure-note`, or `<figure class="kl-sketch">` on the blog.

## Diagram roles

For diagrams with meaning in their colours (who owns a thing, what state it's in), use the `diagram` roles in `color.diagram` (also in `excalidraw-palette.json` and as `--kl-diagram-*` CSS variables):

| Role | Stroke | Fill | Means |
|---|---|---|---|
| platform | `#2F6B4F` leaf | `#DCE6D9` sage | platform-owned |
| app | `#6B4E8C` plum | `#E8E0EF` | app-owned |
| mesh | `#2B5D88` dusty blue | `#C9DCEC`; the see-through mesh boundary uses `#7FB0DE` (wash) | mesh-owned |
| neutral | `#5C665F` | `#EFE9DC` | shared |
| pending | `#A9671C` amber | `#F2D48A` | waiting |
| passed | `#3F8F4F` | `#D3EBCB` | done, ok (brighter than platform green on purpose) |
| blocked | `#B4432F` brick | `#F4D3C9` | stopped |
| surface | | `#FCFAF5` | anything that would be white |

## pe-visual-kit

pe-visual-kit builds its Excalidraw libraries in two palettes: **classic** (Excalidraw's colours) and **kolam**. The kolam libraries (`pe-kit-sketchy-kolam.excalidrawlib`, `pe-kit-clean-kolam.excalidrawlib`) read these diagram roles from kolam's built `excalidraw-palette.json`; nothing is copied. Change a role here, run `npm run build` in kolam, then `npm run build` in pe-visual-kit, and every component picks it up.
