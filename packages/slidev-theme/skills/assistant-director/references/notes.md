# Speaker notes are the transcript

Talks are usually recorded, read from the presenter view, and cut into clips in an editor. So the notes are not reminders; they are the script, the captions and the cut points.

## Write them to be read aloud

- **Start from the post.** Each slide's notes are its passage in the post, reworked for speaking: shorter sentences, no headings or links, `[pause]` where the post has a paragraph break before a landing. Same claims, same words where they work aloud.

- **Every slide gets notes.** Even a punch slide: one line, or the line itself plus a beat of silence marked `[pause]`.
- **The director's voice.** Use their phrasing from the raw thinking. Short sentences. Plain words. No "so basically", no filler they wouldn't say.
- **Causal, not sloganeering.** Explain *why* in one beat, then move on.
- **Say what the slide shows,** don't re-read it. The slide has the line; the notes carry the why.
- **One idea per paragraph.** A paragraph break is a natural breath and a possible cut.
- **Mark screen switches** in brackets so the editor can find them: `[switch to terminal]`, `[back to slides]`, `[demo: create the channel]`.
- **End each landing slide cleanly.** The last sentence before a landing should finish a thought, so a clip can end there.

## Length

About 140 words a minute. A typical wander slide is 40–120 words; a landing is 10–40.
`npx kolam-timing slides.md` totals it per slide and per stretch (a stretch ends at each landing) and flags stretches over the clip target.

## Format

Notes are the last thing on the slide, inside an HTML comment:

```md
<!--
Here's the channel list everyone sees today. Thirty-odd channels, and the first reaction is: too many.

[pause]

But read it top to bottom. It isn't a list. It's a map.
-->
```
