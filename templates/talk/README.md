# Talk starter

Copy this folder next to your kolam checkout to start a new talk.

```bash
# expects ~/projects/kolam and ~/projects/assistant-director to exist
mkdir -p ~/projects/talks
cp -r ~/projects/kolam/templates/talk ~/projects/talks/my-talk
cd ~/projects/talks/my-talk
npm install          # also installs the assistant-director skill into .claude/skills and .github/skills
npm run dev          # live preview
```

Then open your agent in this folder and say **"let's plan a talk"**. The assistant-director skill interviews you, drafts the outline, and builds `slides.md` slide by slide.

- `npm run timing`: speaking time per slide and per stretch, from the speaker notes
- `npm run export`: PDF

The three kolam packages are linked from your local checkout (`file:../../kolam/...`). Once they're on npm, replace the three `file:` entries with `"slidev-theme-kolam": "^0.2.0"`.
