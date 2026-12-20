# kolam index

Everything kolam offers, on one page, arranged so you can remember it and prompt from memory.
Full details for each item live in [AUTHORING.md](AUTHORING.md); the reference deck [example.md](example.md) shows every one.

> **Easiest way in:** open your agent in a talk folder and say *"let's plan a talk"*. The **assistant-director** skill asks the questions and picks from this page for you, so you don't have to remember any of it. See [The assistant director](#the-assistant-director) at the end. In Claude Code you can also type `/assistant-director`.

---

## The one mnemonic: **OWL**

Every layout is one slide, and every layout belongs to one of three gaits, by the job it does.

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

**OWL is a map of what exists, not a fixed order.** Any layout can go anywhere the story needs it. A common example is the *cold open*: a `statement` or `turn` straight after the cover, to hook people before the first section.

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
| **Louder** | Marks | A word or phrase, marked three ways: **highlight**, **underline**, **circle** | "Circle the word *lever*." |
| | `KlPunchline` | One line with a hand-drawn underline | "End with a punchline: *…*" |
| **Softer** | `KlNote` | Handwritten aside, optional arrow | "Add a handwritten note pointing up: *defaults are decisions*." |
| **Name** | `KlKicker` | Small mono label above a title | "Kicker: *Part two*." |
| | `KlBadge` | Growth stage: seedling, budding, evergreen | "Badge it *budding*." |
| **Box** | `KlSketchBox` | Wobbly box: surface, sage, warm, hatch | "Put that in a sage sketch box." |
| | `KlFigure` | An image or Excalidraw export inside any slide | "Place `/figures/x.svg` with the caption *…*" |
| **Motif** | Ornaments | Up to four corners: built-in drawing, your image, or a handwritten label | "From this section on, put *Who* top-right." |

Marks remember as **"highlight it, underline it, circle it"**: quiet, firmer, loudest.

Taste, not technical limits: keep it to **one or two marks and one or two handwritten notes per slide**, and **one or two ornaments at a time**.

### Marks

Set them in the slide's header; the theme finds the words and marks the first match.

```md
---
layout: statement
marks:
  lever: circle
  first: underline
---

Leverage needs a lever. Find the lever first.
```

Inline also works: `<KlMark kind="circle">lever</KlMark>` (`kind`: `highlight` default, `underline`, `circle`).

### Ornaments: the four corners

```md
---
layout: section
ornaments:
  top-right: Who            # any text → a handwritten label
  bottom-right: stack       # built-in: stack (default), kolam, sprout, seedling
  bottom-left: /logo.svg    # an image path
---
```

- A slide that sets `ornaments` **replaces the whole set**, and it **carries forward** until another slide sets it again. That makes per-section markers easy: set them once on the section slide.
- `ornaments: none` clears them from that slide onward.
- Put the talk's default in the deck's first header.
- `punch`, `turn`, `figure` and `figure-note` never show ornaments; they need the space.
- Top corners are for small labels and markers; big drawings belong at the bottom.

---

## Every property, by layout

Any property can be left out.

| Property | Values | Layouts |
|---|---|---|
| `kicker` | short text | all except `punch`, `turn`, `end` |
| `badge` | `seedling` · `budding` · `evergreen` · any short text | all except `section`, `punch`, `turn`, `end` |
| `ornaments` | `{ top-left, top-right, bottom-left, bottom-right }`: `stack` · `kolam` · `sprout` · `seedling` · image path · text · `none` | any (carries forward) |
| `marks` | `{ "phrase": highlight · underline · circle }` | any |
| `author`, `event`, `date` | text | `cover` |
| `number` | 1, 2, 3… | `section` |
| `note` | text (handwritten, under the statement) | `statement` |
| `noteArrow` | `up` (default) · `down` · `left` · `right` · `none` | `statement` |
| `items` | list of `{ label, title, text }`, 2–4 items | `concept` |
| `leftLabel`, `rightLabel` | text | `compare` |
| `figure` | path, e.g. `/figures/flow.svg` | `figure`, `figure-note` |
| `alt` | one sentence: what the picture shows | `figure`, `figure-note` |
| `caption` | text | `figure`, `figure-note` |
| `captionStyle` | `hand` (default) · `plain` | `figure` |
| `figureSide` | `right` (default) · `left` | `figure-note` |
| `framed` | `true` · `false` | `figure`, `figure-note` |
| `invert` | `true` (default; dark mode inverts the figure) · `false` (photos, screenshots) | `figure`, `figure-note` |
| `treatment` | `none` · `warm` · `duotone` · `screenshot` | `figure`, `figure-note` |
| `links` | list of `{ label, href }` | `end` |
| `noPage` | `true` | `default` |

Body slots, written in the slide's markdown: `::twist::` (`turn`), `::left::` and `::right::` (`compare`), `::note::` (`figure-note`).

Speaker notes go last on every slide, inside `<!-- … -->`. They are the recording transcript.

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
> Diagrams: use `/figures/a.svg` and `/figures/b.svg`. Ornaments: `bottom-right: stack`. Voice: causal, no slogans.

---

## The assistant director

The assistant director ("the AD") is a skill in its own repo, [assistant-director](https://github.com/NonDualWorks/assistant-director); a talk repo installs it with `npm install`. Start it by saying *"let's plan a talk"*, or in Claude Code with `/assistant-director`. You bring the story; it asks the questions, writes the post with you, and cuts the slides from it.

| Stage | What it asks | What it writes |
|---|---|---|
| **Story** | What it's about, your raw thinking, the audience, the one take-away, live or recorded | `talk.md` brief |
| **Screenplay** | Which shape (your Who · What · Where, sparkline, SCQA…), the sections, each section's landing line | `talk.md` outline, skeleton `slides.md` |
| **Draft** | Each beat in your words, and where a figure, animation or punchline goes | the post, the master copy |
| **Cinematography** | Deck title and ornaments once; then each slide, cut from its passage in the post: layout, content, marks, extras, ornaments, notes | `slides.md` |
| **Wrap** | Timing, taste check, post and slides in step, missing figures, recording checklist | a short report |

Every choice comes as a short list to pick from. At any time say **back**, **change slide 3's layout to figure**, **review**, **outline**, **preview**, **timing** or **pause**.

For recorded talks it keeps a gentle **2–3 minute** target between landings, a guideline it shows, never a rule it enforces. `npx kolam-timing slides.md` gives the numbers from your notes.
