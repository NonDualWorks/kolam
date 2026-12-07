# Stage 2 · Screenplay: shape and outline

Goal: turn the raw thinking into sections and beats the director recognises as theirs, each section ending on a landing.

## 1. Offer two or three shapes

Look at the raw thinking and suggest the shapes that fit, recommended one first, each with one line on why. Common ones:

| Shape | Use when | Sections |
|---|---|---|
| **Who · What · Where** (the director's own) | Explaining a system or a set of capabilities | Who (people, workloads, agents) → What (what exists) → Where (where they meet) |
| **Sparkline** (Duarte) | Persuading: changing how people see something | Alternate *what is* / *what could be*, end on the new normal |
| **SCQA** (Minto) | A decision or a recommendation | Situation → Complication → Question → Answer |
| **Problem · Cause · Fix** | A pain everyone feels | The pain → why it really happens → what to do |
| **Before · After · Bridge** | A change people must adopt | Today → tomorrow → how we get there |

If the director already described an order, use it and say so. Don't sell a framework they didn't ask for.

## 2. Draft the outline

For each section: a title, three to six beats (one beat ≈ one slide) in the director's words, and **one landing line**.

Pick the landing's volume from kolam's Land layouts: `statement` (say it), `turn` (twist it: setup, then twist), `punch` (strike it: one stark line). Save `punch` for the strongest one or two lines of the talk.

Add the opening and closing: `cover`, an optional cold-open `statement` or `turn` right after it, and `end` carrying the take-away.

## 3. The clip guideline (recorded talks only)

If the brief says *recorded as short clips*, aim for a landing every **2–3 minutes** of speech (about 300–400 words of notes). This is a guideline, not a rule: if a stretch needs five minutes, say so and keep it. Show estimated minutes per section in the outline. Never split a thought to hit the number.

## 4. Write it down

Append to `talk.md`:

```md
## Outline
Shape: Who · What · Where

1. cover: Making work visible
2. turn (cold open): Too many channels? / No. It's one map, read top to bottom.

### Section 1 · The channels you already see  (~2.5 min)
3. section
4. figure: screenshot of the channel list
5. concept: Orientation · Who · What · Where
→ land (statement): Every status meeting is a missing page.

### Section 2 · …
```

Then write a **skeleton** `slides.md`: deck headmatter plus one slide per beat with its layout and a `TODO` body, so `preview` already works.

Read the outline back section by section and ask **"Shall we stage it?"** Update `## Progress` to `Stage 2 done · next: slides`.
