# Stage 3 · Draft: the post, the master copy

Goal: write the piece as a rich post, beat by beat, with the visuals placed as you go. The post is the master copy. Slides, speaker notes, the recording and every other destination are cut from it, so this is where the thinking gets finished.

Writing finds the gaps a slide can hide: a beat you can't write a sentence for isn't ready.

## 1. Where the post lives

If the brief names the post file, use it. A writing repo usually has its own place for it (for example `concepts/<slug>/v1.md`) and its own front matter: follow that repo's rules. Otherwise write `post.md` beside `talk.md`. Ask once, only if neither is clear.

## 2. Write it beat by beat, in outline order

Announce: **"Section 1 · beat: the channel list."** Then:

1. **Draw it out.** Ask the director to say the beat in their own words (free text; they often speak it). Never invent a claim, example or opinion.
2. **Shape it.** Offer the passage back, tightened into short paragraphs in their voice. Their words win; offer edits as a choice.
3. **Place the visual, if the beat has one.** Ask: *figure · animation · punchline · none*, recommended first. Take the menu from the writing repo's component list if it has one, and from kolam (`packages/css`: `.kl-punchline`, `.kl-margin-note`, sketch figures). Write a clearly named placeholder; never draw it.
4. **Land it.** End each section on its landing line from the outline. If the director rewrites the line, update the outline too.

The site has no limits, so place what the idea needs. Other destinations take what they can carry later.

## 3. Placeholders

One line each, on its own paragraph, so a later step can find and replace it:

```md
<!-- figure: figures/windows.svg · a building facade; each user sees one lit window -->
<!-- clip: pe-visual-kit/clips/arrivals · arrows converge on one team, DM arrow heaviest -->
<!-- punchline: Everyone looks through their own window. -->
```

A **picture-first beat**, one the visual explains better than words (an animation, a map), gets its sketch agreed now, before the passage around it. The post still leads.

## 4. Each passage carries its slide id

Tag every section and landing with the outline's slide numbers in an HTML comment (`<!-- slides: 3-6 -->`). Cinematography cuts each slide from its passage, and Wrap uses the tags to spot slides that no longer match the post.

## 5. Read back

Read the post back section by section: the landing line, one sentence per beat, and the visuals placed. Ask **"Is that the piece?"** Fix what they correct.

Update `## Progress` to `Stage 3 done · post at <path> · next: slides`.
