# Decisions

Short records of choices that shape kolam. Newest last.

## 1. A personal speaker style, separate from the Nondual Works brand
**Dec 2026.** Talks and writing are Phanidhar's voice, not the product suite's. kolam can borrow from the brand later, but it doesn't depend on it.

## 2. The "Garden" direction
**Dec 2026.** Chosen after three taste rounds (Paper, Terminal, Swiss, Sketchbook, Survey map, Nondual, Riso print, Garden). Garden matches the planned blog (Maggie Appleton–style digital garden) and sits naturally beside Excalidraw diagrams. Swiss was rejected outright; Paper and Terminal survive as the light and dark modes.

## 3. Tokens in DTCG JSON, built with Style Dictionary
**Dec 2026.** DTCG is the emerging standard format and Style Dictionary reads it natively. One source builds CSS, JS, JSON, an UnoCSS theme and the Excalidraw palette, so no surface drifts.

## 4. Role colours, with dark mode as role overrides
**Dec 2026.** Components only use roles (`--kl-accent`, `--kl-text-muted`). Dark mode redefines roles and nothing else, so every component gets dark mode for free.

## 5. Three layers: tokens, blocks, layouts
**Dec 2026.** Templates with fixed fields (title, subtitle, punchline) were the starting idea. Every slot is optional instead, and small blocks compose into layouts, so slides aren't forced into a shape they don't need.

## 6. Ornaments are slots, not decoration
**Dec 2026.** The plant in the taste round was a placeholder. Each talk picks its own motif; the theme ships a few built-ins and accepts an image or inline SVG.

## 7. Diagrams come from Excalidraw, not HTML
**Dec 2026.** Diagrams are drawn in Excalidraw (and pe-visual-kit), exported as SVG with no background, and placed in a figure slot. The theme supplies paper, frame and caption; in dark mode it inverts the figure.

## 8. Fonts bundled with Fontsource
**Dec 2026.** Venue wifi can't be trusted. The Slidev theme bundles Fraunces, IBM Plex Sans, IBM Plex Mono and Kalam so a deck renders correctly offline.

## 9. `figure`, not `src`, for the image key
**Dec 2026.** Slidev reserves `src` in slide frontmatter for importing other slide files, so the figure layouts take `figure`.

## 10. One monorepo
**Dec 2026.** Tokens, shared CSS, the Slidev theme, docs and the talk template live together so a token change, its outputs and the reference deck move in one commit.

## 11. Named kolam
**Dec 2026.** First drafted as "trellis". Renamed to kolam: the hand-drawn South Indian threshold patterns, redrawn each morning around a fixed grid of dots. The fixed dots are the tokens; each talk or essay is a fresh pattern drawn around them. It also fits the sketchy, hand-drawn look.

## 12. Substack gets images, not styles
**Dec 2026.** Substack can't load custom CSS, so kolam reaches it only through exported images: header art and Excalidraw figures in the kolam palette. The full system applies on the Astro blog.

## 13. Two rhythms: wander, then land
**Dec 2026.** The talks zoom out and explore, then land a short, often contrarian line. The garden layouts carry the exploring. Two stark layouts were added for landing: `turn` (setup, then the twist on click) and `punch` (one line on empty paper). The calm around them is what makes them hit.

## 14. An index with mnemonics
**Dec 2026.** `INDEX.md` lists everything on one page so a deck can be prompted from memory. Layouts group into OWL (Open, Wander, Land); blocks into Louder, Softer, Name, Box, Motif; colours into Paper, Ink, Leaf, Ember; type into Speak, Read, Scribble, Code.

## 15. One theme, so no theme machinery
**Dec 2026.** A theme manifest, registry and discovery skill were considered so the AD could work across themes. kolam is the only theme, so all of that waits until a second one exists. The AD reads kolam's `INDEX.md` directly.

## 16. The AD: a picker, not a prompt
**Dec 2026.** The director shouldn't have to remember what properties exist or what values they take. The AD offers every choice as a short list, reads its menu from `INDEX.md`, writes each answer straight into `slides.md` (so `back` and "change slide 3" just edit the file), and ships with the theme as a skill so any harness can use it. Named for the assistant director on a film set, who runs the departments while the director makes the calls.

## 17. Notes are the transcript; clips are a guideline
**Dec 2026.** Talks are mostly recorded and cut into short clips. Speaker notes are written to be read aloud and to serve as captions and cut points. A 2–3 minute stretch between landings is shown as a guide (`kolam-timing`), never enforced: the narrative decides where the cuts go.

## 18. Corner ornaments, carried forward
**Dec 2026.** Ornaments moved from a per-layout prop to four corners set in any slide's header. A setting carries forward until changed, so a section marker (Who, What, Where) is set once on its section slide. Stark and figure layouts never show them.

## 19. Marks in the header
**Dec 2026.** Highlight, underline and circle are set as `marks:` in the slide header, and a preparser wraps the first match. The text stays clean, and the AD can write marks without editing prose.

## 20. Named assistant-director
**Dec 2026.** "AD" alone reads as "advert" and is hard to search for. The skill is `assistant-director`; in conversation it's still "the AD".

## 21. Diagram roles live in kolam; pe-visual-kit reads them
**Dec 2026.** pe-visual-kit colours mean ownership (platform, app, mesh) and state (pending, passed, blocked). kolam's tokens gained a `color.diagram` group with those roles in kolam's colours (plum for app, dusty blue for mesh, a passed green brighter than platform green). pe-visual-kit keeps its classic palette and builds a kolam palette from these roles at build time, with identical shapes, so the two repos stay separate and never copy colours.

## 22. A separate wash for the mesh boundary
**Dec 2026.** The mesh boundary is drawn see-through (hatched, 45% opacity), and kolam's pale mesh blue vanished into the paper at that opacity. Solid mesh parts need a light fill, so one colour can't do both. `diagram.mesh.wash` (`#7FB0DE`) is used only by the boundary; solid parts keep a light fill (`#C9DCEC`), and mesh text deepened to `#2B5D88`.

## 23. Post first
**Dec 2026.** The AD gained a Draft stage between Screenplay and Cinematography. The piece is written as a rich post first (figures, animations and punchlines placed while writing), and that post is the master copy: slides are cut from its passages, speaker notes are those passages adapted for speaking, and other destinations take what they can carry. Writing finds the gaps a slide can hide. A beat that a picture explains better than words still gets its sketch early, inside the Draft stage.

## 24. The assistant director moves out
**Dec 2026.** The skill is a workflow, not part of the look, and it should serve any project (a personal post, a work deck) without dragging in one project's layout. It moved to its own repo, `NonDualWorks/assistant-director`, with an installer (`assistant-director`) that a talk's postinstall runs. Paths come from each project; kolam keeps the layouts, and the skill reads `INDEX.md` as its menu. A skill that drives one tool lives with that tool (pe-visual-kit's storyboard-artist).

## 25. Dark mode is charcoal, not forest
**Dec 2026.** On the site, the old dark ground (forest green near-black, with green panels and green accents) read as green on green over a long post. Dark mode is now a warm charcoal, the paper at night: ground `night.900` #242320 (lifted from #1C1B19 the same night, to sit a little lighter, closer to Maggie Appleton's site), surface `night.800`, neutral fill `night.700`, rules `night.600`. Green stays only where it means something: the accent, and `accent-soft` (`night.500`, a muted green) for the green boxes such as self-service. Pure black was ruled out: harsh for long reading. Slides follow, since they share the tokens.


## 26. Annotations pass contrast at small sizes
**Dec 2026.** The site's contrast check flagged amber annotations (`amber.600` #A9671C) on paper and soft fills at 3.5 to 4.3:1. They're used at note size, not only large, so `amber.600` is now #8F5515 (4.7:1 or better on paper, surface and soft fills). Dark-mode muted text moved to #B4AEA4 to pass on the green fill.

## 27. Two colour roles: accent and point
**Dec 2026.** On the site, links went brick while the figures' slices and punchline underlines needed to stay green, so one accent couldn't carry both jobs. kolam gained `point`, `point-strong` and `point-soft`: "this is the point" (the slice, the platform band, a punchline underline). `accent` stays "you can act on this" (links, focus, search). In kolam both are leaf green, so slides look the same; a surface can retune one without the other, as the site does with a brick accent. Never swap the two.

## 28. Stone paper and soft ink
**Dec 2026.** The site settled its look over long reads (after studying Maggie Appleton's garden for its style, not its pixels): a neutral stone paper instead of a yellow cream, a soft warm charcoal instead of near-black green ink, and in dark mode a deeper charcoal ground with softer text. Those values move into kolam's palette, so slides and the site share one paper and one ink: `paper` 50/100/200 #FDFCFA / #F6F5F1 / #EEECE6, `ink` 900/600 #33322F / #66635B, `night` 900/800/100 #1C1B18 / #24221F / #D6D3CC. Accent and point stay leaf green in kolam (decision 27), so slides keep their green; the site alone retunes accent to brick. Fonts are unchanged.
