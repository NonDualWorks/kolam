<script setup lang="ts">
// Opening slide. Markdown body: an h1 title and an optional line of subtitle.
withDefaults(defineProps<{
  kicker?: string
  badge?: string
  author?: string
  event?: string
  date?: string
  ornament?: string
}>(), { ornament: 'sprout' })
</script>

<template>
  <div class="slidev-layout kl-cover">
    <KlMeta :kicker="kicker" :badge="badge" no-page />
    <div class="kl-body kl-center kl-cover-body"><slot /></div>
    <div v-if="author || event || date" class="kl-cover-byline">
      <span v-if="author">{{ author }}</span>
      <span v-if="event">{{ event }}</span>
      <span v-if="date">{{ date }}</span>
    </div>
    <KlOrnament :name="ornament" :size="150" />
  </div>
</template>

<style>
.kl-cover-body { max-width: 720px; }
.kl-cover-body h1 { font-size: var(--kl-font-size-slide-hero); line-height: var(--kl-font-line-height-tight); }
.kl-cover-body h1 + p { font-size: 22px; max-width: 620px; }
.kl-cover-byline { display: flex; gap: var(--kl-space-5); font-size: var(--kl-font-size-slide-label); color: var(--kl-text-muted); }
</style>
