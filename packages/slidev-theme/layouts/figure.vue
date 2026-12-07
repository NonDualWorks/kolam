<script setup lang="ts">
// A diagram that needs the whole slide. Markdown body: a short h1 (and nothing else, ideally).
// `figure` points at an Excalidraw SVG export with its background turned off.
withDefaults(defineProps<{
  figure: string
  alt?: string
  caption?: string
  captionStyle?: 'plain' | 'hand'
  framed?: boolean
  invert?: boolean
  treatment?: 'none' | 'warm' | 'duotone' | 'screenshot'
  kicker?: string
  badge?: string
}>(), { captionStyle: 'hand', framed: false, invert: true })
</script>

<template>
  <div class="slidev-layout kl-figure-layout">
    <KlMeta :kicker="kicker" :badge="badge" />
    <div class="kl-figure-head"><slot /></div>
    <KlFigure :src="figure" :alt="alt" :caption="caption" :caption-style="captionStyle" :framed="framed" :invert="invert" :treatment="treatment" />
  </div>
</template>

<style>
.kl-figure-layout .kl-meta { margin-bottom: var(--kl-space-4); }
.kl-figure-head { margin-bottom: var(--kl-space-4); }
</style>
