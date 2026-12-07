<script setup lang="ts">
// A diagram beside its takeaway. Markdown body: h1 + one to three short lines or bullets.
// Put a handwritten note in the `::note::` slot if you want one under the takeaway.
withDefaults(defineProps<{
  figure: string
  alt?: string
  caption?: string
  figureSide?: 'left' | 'right'
  framed?: boolean
  invert?: boolean
  treatment?: 'none' | 'warm' | 'duotone' | 'screenshot'
  kicker?: string
  badge?: string
}>(), { figureSide: 'right', framed: false, invert: true })
</script>

<template>
  <div class="slidev-layout kl-figure-note">
    <KlMeta :kicker="kicker" :badge="badge" />
    <div class="kl-figure-note-grid" :class="{ 'kl-figure-note-grid--left': figureSide === 'left' }">
      <div class="kl-figure-note-text">
        <slot />
        <div v-if="$slots.note" class="kl-figure-note-hand"><slot name="note" /></div>
      </div>
      <KlFigure :src="figure" :alt="alt" :caption="caption" :framed="framed" :invert="invert" :treatment="treatment" />
    </div>
  </div>
</template>

<style>
.kl-figure-note-grid { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: minmax(0, 0.42fr) minmax(0, 0.58fr); gap: var(--kl-space-7); align-items: center; }
.kl-figure-note-grid--left { grid-template-columns: minmax(0, 0.58fr) minmax(0, 0.42fr); }
.kl-figure-note-grid--left .kl-figure-note-text { order: 2; }
.kl-figure-note-grid .kl-figure { height: 100%; }
.kl-figure-note-hand { margin-top: var(--kl-space-6); }
</style>
