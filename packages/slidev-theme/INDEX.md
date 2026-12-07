# kolam index

Everything kolam offers, on one page, arranged so you can remember it and prompt from memory.
Full details for each item live in [AUTHORING.md](AUTHORING.md); the reference deck [example.md](example.md) shows every one.

---

## The one mnemonic: **OWL**

A talk moves in three gaits. Every layout belongs to exactly one.

| | Gait | What it does | Layouts |
|---|---|---|---|
| **O** | **Open** | Doors in and out of the talk | `cover` · `section` · `end` |
| **W** | **Wander** | Zoom out, explore, explain | `default` · `concept` · `compare` · `figure-note` · `figure` |
| **L** | **Land** | Make the point hit | `statement` · `turn` · `punch` |

> **Open the door, wander the garden, land the line.**

### The rhythm

Open happens twice, once at each end. Wander and Land repeat for every section:

```
cover
  section → wander · wander · wander → land
  section → wander · wander → land
  section → wander · wander · wander → land
end
```

Every few minutes the audience gets a clear takeaway, because every section lands on one line.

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

Five ways to show something, on a slider from all words to all picture. Remember them as **"Words, Ideas, Versus, Picture-and-words, Picture."** Pick whichever ones a section needs; you rarely use all five.

| Layout | Mnemonic | Use it when | Prompt |
|---|---|---|---|
| `default` | **words** | One thought: a title and a few lines or bullets, or code | "A default slide: *title*, three bullets: …" |
| `concept` | **ideas in a row** | Several parallel thoughts, two to four cards side by side | "A concept slide with four items: Wardley, DDD, Team Topologies, Platform." |
| `compare` | **versus** | Two things against each other: before / after, A / B | "Compare slide, before vs after: …" |
| `figure-note` | **picture + words** | A diagram, plus a sentence on what to notice in it | "Figure-note slide: `/figures/eks.svg` on the right, three bullets on the left." |
| `figure` | **picture** | A diagram that speaks for itself, filling the slide | "Figure slide with `/figures/eks.svg`, title *Inside the cluster*." |

Two pairs people mix up:

- **default vs concept:** default is *one* thought; concept is *several* thoughts you want seen together.
- **figure vs figure-note:** figure is the picture *alone*; figure-note adds the takeaway *beside* it.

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

## Images: what to bring

One rule for all of them: **no pure white or pure black backgrounds.** They break the paper.
Slides and the Astro blog are both web pages, so the same files work in both; only Substack needs the paper colour baked into the image.

| Kind | Format | Size | On a slide | On the blog |
|---|---|---|---|---|
| Diagrams (Excalidraw or any tool) | SVG, background off | any (vector) | `figure` / `figure-note`; inverts in dark mode | `<figure class="kl-sketch">`, or inline SVG so it picks up `--kl-*` colours |
| Diagrams that only export bitmaps | PNG, transparent | 2× display: ~2000 px wide for a full slide | as above | ~1400 px wide for the reading column |
| Photos | JPG or WebP | 1920 × 1080 for full bleed | `invert: false`, `treatment: warm` or `duotone` | Astro `<Image>` makes WebP/AVIF sizes; add `kl-img-warm` or `kl-img-duotone` |
| Screenshots | PNG | 2× display | `invert: false`, `treatment: screenshot` (thin border, soft shadow) | `kl-img-screenshot` |
| GSAP recordings | MP4 (H.264) | 1920 × 1080, recorded on paper `#F7F3EA` | `<video>` in `default` or `figure-note`, from `public/media/` | `<video>` with a poster frame |
| Substack | PNG | 2× display | — | paper background **on**, since Substack loads no kolam styles |

Always write `alt` text: one sentence saying what the picture shows, not what it looks like.

---

## Worked example: "Not every problem is an AI problem"

A talk on why leaders' blanket advice to "leverage AI" for every problem doesn't help. Three sections; each one wanders and then lands.

| # | Gait | Layout | Prompt |
|---|---|---|---|
| 1 | Open | `cover` | "Cover slide. Title: *Not every problem is an AI problem*. Kicker: *a platform view*." |
| 2 | Open | `section` | "Section 1: *Where the advice comes from*." |
| 3 | Wander | `concept` | "Concept slide, three items: *the mandate*, *the hype*, *the metrics leaders are measured on*." |
| 4 | Wander | `default` | "Default slide: *What 'leverage AI' usually means in practice*, three bullets: …" |
| 5 | Land | `statement` | "Statement: *Advice without a problem attached is a slogan.* Mark *slogan*." |
| 6 | Open | `section` | "Section 2: *Where AI fits, and where it doesn't*." |
| 7 | Wander | `compare` | "Compare slide. Left, *fits*: boilerplate, search, first drafts. Right, *doesn't*: unclear ownership, slow approvals, missing context." |
| 8 | Wander | `figure-note` | "Figure-note with `/figures/delivery-flow.svg`. Takeaway: *the bottleneck is a handoff, not typing speed.*" |
| 9 | Land | `turn` | "Turn slide. Setup: *If you think AI can't solve real problems, you haven't used it enough.* Twist: *If you think it solves every problem, you haven't used it enough either.*" |
| 10 | Open | `section` | "Section 3: *Finding the lever*." |
| 11 | Wander | `figure` | "Figure slide with `/figures/value-stream.svg`, title *Where the time actually goes*." |
| 12 | Land | `punch` | "Punch slide: *Leverage needs a lever. Find the lever first.*" |
| 13 | Open | `end` | "End slide: *Thank you*, with my handle." |

---

## A prompt that builds a whole deck

> Using kolam (follow `node_modules/slidev-theme-kolam/INDEX.md` and `AUTHORING.md`), make a 12-slide talk on *X*.
> Rhythm: cover → statement → section → 3 wander slides → turn → section → 3 wander slides → punch → end.
> Diagrams: use `/figures/a.svg` and `/figures/b.svg`. Ornament: `sprout`. Voice: causal, no slogans.
