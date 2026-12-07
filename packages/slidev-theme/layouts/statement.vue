<script setup lang="ts">
// One big idea. Markdown body: a single paragraph (use <KlMark> on the key word).
// `note` adds a handwritten annotation under it.
withDefaults(defineProps<{
  kicker?: string
  badge?: string
  note?: string
  noteArrow?: 'up' | 'down' | 'left' | 'right' | 'none'
  ornament?: string
}>(), { noteArrow: 'up' })
</script>

<template>
  <div class="slidev-layout kl-statement">
    <KlMeta :kicker="kicker" :badge="badge" />
    <div class="kl-body kl-center">
      <div class="kl-statement-text"><slot /></div>
      <div v-if="note" class="kl-statement-note"><KlNote :arrow="noteArrow">{{ note }}</KlNote></div>
    </div>
    <KlOrnament v-if="ornament" :name="ornament" :size="120" />
  </div>
</template>

<style>
.kl-statement-text { max-width: 700px; font-family: var(--kl-font-family-display); font-size: var(--kl-font-size-slide-statement); line-height: var(--kl-font-line-height-snug); letter-spacing: var(--kl-font-tracking-display); }
.kl-statement-text p { margin: 0; }
.kl-statement-note { margin-top: var(--kl-space-6); }
</style>
