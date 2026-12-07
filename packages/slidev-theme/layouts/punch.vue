<script setup lang="ts">
// The stark one: a single line on empty paper. No badge, no ornament, no handwriting, no page number.
// This is where the calm breaks. Markdown body: one short paragraph; <KlMark> at most once.
</script>

<template>
  <div class="slidev-layout kl-punch">
    <div class="kl-body kl-center">
      <div class="kl-punch-text"><slot /></div>
    </div>
  </div>
</template>

<style>
.kl-punch { padding: 72px 88px; }
.kl-punch-text { max-width: 820px; font-family: var(--kl-font-family-display); font-size: var(--kl-font-size-slide-punch); line-height: var(--kl-font-line-height-tight); letter-spacing: -0.015em; }
.kl-punch-text p { margin: 0; }
</style>
