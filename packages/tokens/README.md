# @nondualworks/kolam-tokens

The single source of truth for kolam: colours, type, spacing, radii and strokes, in the [Design Tokens (DTCG)](https://www.designtokens.org/) format.

Edit `src/tokens.json` (and `src/tokens.dark.json` for dark-mode role colours), then:

```bash
npm run build
```

## Outputs (`dist/`)

| File | Import | For |
|---|---|---|
| `tokens.css` | `@nondualworks/kolam-tokens/tokens.css` | Everything: `--kl-*` variables, light on `:root`, dark on `html.dark` / `[data-theme="dark"]` |
| `tokens.js` | `@nondualworks/kolam-tokens` | Resolved values in JS (light) |
| `tokens.json` | `@nondualworks/kolam-tokens/json` | Resolved values as nested JSON |
| `uno-theme.js` | `@nondualworks/kolam-tokens/uno` | UnoCSS or Tailwind theme that points at the CSS variables |
| `excalidraw-palette.json` | `@nondualworks/kolam-tokens/excalidraw` | Colours and fonts to set up Excalidraw |

## Naming

- Role colours are short: `--kl-bg`, `--kl-text`, `--kl-text-muted`, `--kl-accent`, `--kl-accent-soft`, `--kl-annotate`, `--kl-highlight`, `--kl-stroke`. Use these in components; they switch with dark mode.
- Palette colours keep their scale: `--kl-green-600`, `--kl-amber-300`. Use these only when defining new roles.
- Everything else follows its path: `--kl-font-family-display`, `--kl-font-size-slide-title`, `--kl-space-5`, `--kl-radius-md`.
