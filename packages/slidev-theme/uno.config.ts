import { defineConfig } from 'unocss'
import kolam from '@nondualworks/kolam-tokens/uno'

// Utilities such as `text-kl-accent`, `bg-kl-accent-soft`, `font-hand` resolve to kolam
// CSS variables, so they follow light and dark mode automatically.
export default defineConfig({
  theme: {
    colors: kolam.colors,
    fontFamily: kolam.fontFamily,
    borderRadius: kolam.borderRadius,
  },
})
