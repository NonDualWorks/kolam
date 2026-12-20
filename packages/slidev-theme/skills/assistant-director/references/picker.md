# Stage 4 · Cinematography: the slide picker

Goal: the director never has to remember a property or a value. You ask; they pick; you write the markdown.

Always take the menu from `INDEX.md` (layouts, blocks, the property catalogue and allowed values). If `INDEX.md` and this file disagree, `INDEX.md` wins.

## A. Deck settings (once, at the top of `slides.md`)

Ask only what differs per talk. Never ask about theme or light/dark.

1. **Title** (free text; suggest from the brief)
2. **Subtitle line** (free text; skip allowed)
3. **Author**, **event**, **date** (free text; skip allowed)
4. **Talk ornaments**: the motif in the corners for the whole talk. Options: *stack bottom-right* (the default: a layer stack, for platform talks) · *kolam bottom-right* (the dot grid) · *sprout bottom-right* · *seedling bottom-right* · *a handwritten label* · *an image of mine* · *none*. If a label or image, ask which corner (top-left, top-right, bottom-left, bottom-right).

Write the headmatter (it is also slide 1, the cover):

```md
---
theme: kolam
title: Making work visible
layout: cover
author: Phanidhar
ornaments:
  bottom-right: stack
---

# Making work visible

Why our channels, tickets and pages are one map.
```

## B. Each slide, in outline order

Announce: **"Slide 4 of 16 · Section 1 · beat: the channel list."** Then:

1. **Gait, then layout.** Suggest the layout the outline planned. If the director wants another, ask the gait first (*Open · Wander · Land*), then offer that gait's layouts from `INDEX.md` with their one-line mnemonics.
2. **Content.** Ask only for the fields that layout uses (from INDEX's property catalogue), in this order: title or line → body (bullets, items, left/right) → figure path and alt text → caption.
   - `concept`: ask how many items (2–4), then label, title and text for each.
   - `compare`: left label, right label, then each side's lines.
   - `turn`: the setup, then the twist.
   - `figure` / `figure-note`: the file path (offer the material listed in the brief), then one-sentence alt text.
3. **Marks** (skip allowed). "Mark a word?" If yes: which word or phrase (free text), then *highlight · underline · circle*. Write them to the slide's `marks:` frontmatter, not inline.
4. **Extras** (skip allowed), only those the layout supports: kicker, badge (*seedling · budding · evergreen*), handwritten `note` (statement), caption style.
5. **Ornaments** (skip allowed). "Keep the corners as they are?" Options: *keep* · *change for this section onward* · *none from here*. Remember: a slide that sets `ornaments` replaces the whole set and it carries forward; punch, turn, figure and figure-note never show them.
6. **Notes: the transcript** (required; see `notes.md`). Adapt them from this slide's passage in the post (its `<!-- slides: … -->` tag); the director edits or dictates. Content and figures come from the same passage: the slide carries the line, the notes carry the why.
7. **Review in one breath**, then move on: "Slide 4: figure, channel list screenshot, caption *what people see today*, notes 85 words. Next?"

Write each slide to `slides.md` as soon as it's answered. Mark the beat ✓ in the outline.

## C. Writing rules

- Use only layouts, properties and blocks listed in `INDEX.md`. No CSS, colours, font sizes or inline styles.
- Frontmatter keys go between the slide's `---` lines; body below; notes last as an HTML comment:

```md
---
layout: statement
kicker: Section 1
marks:
  missing page: circle
---

Every status meeting is a missing page.

<!--
Every time we hold a status meeting, it's because someone couldn't find the answer on a page.
So the fix isn't a better meeting. It's the missing page.
-->
```

- `back`: restore the previous value in `slides.md` and re-ask.
- `change slide N …`: edit only that slide, confirm in one line, return to the current question.
