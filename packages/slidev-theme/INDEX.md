# kolam index

Everything kolam offers, on one page, arranged so you can remember it and prompt from memory.
Full details for each item live in [AUTHORING.md](AUTHORING.md); the reference deck [example.md](example.md) shows every one.

---

## The one mnemonic: **OWL**

A talk moves in three gaits. Every layout belongs to exactly one.

| | Gait | What it does | Layouts |
|---|---|---|---|
| **O** | **Open** | Doors in and out of the talk | `cover` · `section` · `end` |
| **W** | **Wander** | Zoom out, explore, explain | `default` · `concept` · `compare` · `figure` · `figure-note` |
| **L** | **Land** | Make the point hit | `statement` · `turn` · `punch` |

> **Open the door, wander the garden, land the line.**

A typical rhythm: *Open → Wander, Wander, Wander → Land → Wander… → Land → Open (end).*

---

## O · Open: the doors

Think of a building: front door, inner doors, exit.

| Layout | Mnemonic | Use it when | Prompt |
|---|---|---|---|
| `cover` | **front door** | The first slide | "Make a cover slide titled *X*, event *Y*." |
| `section` | **inner door** | A new part begins | "Add a section slide, number 2, *Seeing the landscape*." |
| `end` | **exit** | The last slide | "End slide with the takeaway *X* and a link to the repo." |

---

## W · Wander: the garden

Five ways to show something, from just words to just a picture. Remember them as **"Words, Ideas, Versus, Picture, Picture-and-words."**

| Layout | Mnemonic | Use it when | Prompt |
|---|---|---|---|
| `default` | **words** | A title and a few bullets, or code | "A default slide: *title*, three bullets: …" |
| `concept` | **ideas in a row** | Two to four named ideas side by side | "A concept slide with four items: Wardley, DDD, Team Topologies, Platform." |
| `compare` | **versus** | Before / after, A / B | "Compare slide, before vs after: …" |
| `figure` | **picture** | A diagram that needs the whole slide | "Figure slide with `/figures/eks.svg`, title *Inside the cluster*." |
| `figure-note` | **picture + words** | A diagram beside its takeaway | "Figure-note slide: `/figures/eks.svg` on the right, three bullets on the left." |

---

## L · Land: the strike

Three volumes, quiet to loud. Remember **"Say it, twist it, strike it."**

| Layout | Volume | Mnemonic | Use it when | Prompt |
|---|---|---|---|---|
| `statement` | 🔉 → quiet | **say it** | A reflective idea, with room for a handwritten aside | "Statement slide: *…*, mark the word *property*, note: *this is the whole talk*." |
| `turn` | 🔊 → building | **twist it** | A two-beat line: setup, then the twist on click | "Turn slide. Setup: *If you think AI can't…* Twist: *…enough either*." |
| `punch` | 📢 → loud | **strike it** | One stark line on empty paper. Nothing else. | "Punch slide: *Your platform is a product, whether you run it like one or not.*" |

Rule of thumb: **one punch per section, at most.** It only works because the slides around it are calm.

---

## Blocks: the small pieces, **"Louder, Softer, Name, Box, Motif"**

| Group | Block | What it does | Prompt |
|---|---|---|---|
| **Louder** | `KlMark` | Highlighter stroke behind one word | "Mark the word *property*." |
| | `KlPunchline` | One line with a hand-drawn underline | "End with a punchline: *…*" |
| **Softer** | `KlNote` | Handwritten aside, optional arrow | "Add a handwritten note pointing up: *defaults are decisions*." |
| **Name** | `KlKicker` | Small mono label above a title | "Kicker: *Part two*." |
| | `KlBadge` | Growth stage: seedling, budding, evergreen | "Badge it *budding*." |
| **Box** | `KlSketchBox` | Wobbly box: surface, sage, warm, hatch | "Put that in a sage sketch box." |
| | `KlFigure` | An image or Excalidraw export inside any slide | "Place `/figures/x.svg` with the caption *…*" |
| **Motif** | `KlOrnament` | The talk's motif, on cover and end only | "Use `/ornaments/map.svg` as this talk's ornament." |

Limits, so nothing shouts: **one Mark and one Note per slide; one ornament per talk.**

---

## Settings you can put in any slide's header

| Key | Where | What |
|---|---|---|
| `kicker` | most layouts | Small label, top left |
| `badge` | most layouts | Growth stage or short label |
| `ornament` | cover, section, statement, default, end | `sprout`, `seedling`, `none`, or an image path |
| `note` | statement | Handwritten line under the statement |
| `figure`, `alt`, `caption` | figure, figure-note | The diagram and its words |
| `items` | concept | `[{ label, title, text }]` |
| `leftLabel`, `rightLabel` | compare | The two headings |
| `noPage` | default | Hide the page number |

---

## Colours, by name: **"Paper, Ink, Leaf, Ember"**

| Name | Role | Use |
|---|---|---|
| **Paper** | `--kl-bg`, `--kl-surface`, `--kl-well` | Backgrounds |
| **Ink** | `--kl-text`, `--kl-text-muted`, `--kl-stroke` | Text and outlines |
| **Leaf** (green) | `--kl-accent`, `--kl-accent-soft` | Emphasis, areas, the ornament |
| **Ember** (amber) | `--kl-annotate`, `--kl-highlight` | Handwriting and the highlighter |

Dark mode is the same four, at night. Press `d` while presenting.

---

## Type, by voice: **"Speak, Read, Scribble, Code"**

| Voice | Font | Used for |
|---|---|---|
| **Speak** | Fraunces | Titles, statements, turns, punches |
| **Read** | IBM Plex Sans | Bullets, labels, captions |
| **Scribble** | Kalam | Handwritten notes only |
| **Code** | IBM Plex Mono | Code and kickers |

---

## A prompt that builds a whole deck

> Using kolam (follow `node_modules/slidev-theme-kolam/INDEX.md` and `AUTHORING.md`), make a 12-slide talk on *X*.
> Rhythm: cover → statement → section → 3 wander slides → turn → section → 3 wander slides → punch → end.
> Diagrams: use `/figures/a.svg` and `/figures/b.svg`. Ornament: `sprout`. Voice: causal, no slogans.
