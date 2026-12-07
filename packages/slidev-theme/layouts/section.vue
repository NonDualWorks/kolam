<script setup lang="ts">
// A chapter divider. Markdown body: an h1, optionally a line under it.
defineProps<{ number?: string | number, kicker?: string, ornament?: string }>()
</script>

<template>
  <div class="slidev-layout kl-section">
    <KlMeta :kicker="kicker" no-page />
    <div class="kl-body kl-center">
      <span v-if="number !== undefined" class="kl-section-number">{{ String(number).padStart(2, '0') }}</span>
      <slot />
    </div>
    <KlOrnament v-if="ornament" :name="ornament" :size="120" />
  </div>
</template>

<style>
.kl-section-number { font-family: var(--kl-font-family-hand); font-size: 40px; font-weight: 700; line-height: 1; color: var(--kl-annotate); margin-bottom: var(--kl-space-3); }
.kl-section h1 { font-size: var(--kl-font-size-slide-hero); line-height: var(--kl-font-line-height-tight); max-width: 720px; }
</style>
