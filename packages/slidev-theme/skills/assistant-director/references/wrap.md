# Stage 5 · Wrap: before you record

Run these, report in a few lines each, and offer fixes as choices. Never fix silently.

1. **Timing.** `npx kolam-timing slides.md`. Report the total and any stretch over the clip target (recorded talks), with one suggestion each: land earlier, split the stretch, or keep it.
2. **Notes.** List slides with no notes, or notes under 10 words on a wander slide.
3. **Taste check** against `AUTHORING.md`:
   - more than three bullets on a slide
   - more than one punch in a section
   - more than two handwritten notes on a slide
   - a section with no landing
   - a title that is a topic, not a statement
   - marks on more than a short phrase
4. **Post and slides in step.** Compare each slide with its passage in the post (the `<!-- slides: … -->` tags). List any slide whose line or claims the post no longer holds, and any passage with no slide. Offer to fix the slide, or carry the change back into the post.
5. **Figures.** List every figure path, and say which files are missing so the director can export them (SVG, background off).
6. **Preview.** Start `npx slidev slides.md` if it isn't running; suggest checking dark mode (`d`) on figure slides.
7. **Hand-off to recording.** One line per stretch, slide range plus its landing line, as a recording checklist. Remind the director that the presenter view (`/presenter`) shows the notes as the script.

Update `## Progress` to `Ready to record`.
