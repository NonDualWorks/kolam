<script setup lang="ts">
// Two things side by side. Markdown body: an h1, then `::left::` and `::right::` slots.
defineProps<{ kicker?: string, badge?: string, leftLabel?: string, rightLabel?: string }>()
</script>

<template>
  <div class="slidev-layout kl-compare-layout">
    <KlMeta :kicker="kicker" :badge="badge" />
    <div><slot /></div>
    <div class="kl-compare">
      <div>
        <div v-if="leftLabel" class="kl-compare-label"><KlNote tone="accent" :tilt="-1">{{ leftLabel }}</KlNote></div>
        <slot name="left" />
      </div>
      <div>
        <div v-if="rightLabel" class="kl-compare-label"><KlNote :tilt="-1">{{ rightLabel }}</KlNote></div>
        <slot name="right" />
      </div>
    </div>
  </div>
</template>
