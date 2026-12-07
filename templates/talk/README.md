# Talk starter

Copy this folder next to your kolam checkout to start a new talk.

```bash
# expects ~/projects/kolam to exist
mkdir -p ~/projects/talks
cp -r ~/projects/kolam/templates/talk ~/projects/talks/my-talk
cd ~/projects/talks/my-talk
npm install
npm run dev
```

The three kolam packages are linked from your local checkout (`file:../../kolam/...`), so a token change shows up in every talk after `npm run build` in kolam.
Once the packages are published to npm, replace the three `file:` entries with `"slidev-theme-kolam": "^0.1.0"`.
