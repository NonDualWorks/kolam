<script setup lang="ts">
// Two beats: the setup, then the twist on the next click.
// Markdown body: the setup line; then `::twist::` and the twist line.
// When the twist appears the setup steps back to muted, so the eye goes to the twist.
</script>

<template>
  <div class="slidev-layout kl-turn">
    <div class="kl-body kl-center">
      <div class="kl-turn-setup" :class="{ 'kl-turn-setup--past': $clicks >= 1 }"><slot /></div>
      <v-click>
        <div class="kl-turn-twist"><slot name="twist" /></div>
      </v-click>
    </div>
  </div>
</template>

<style>
.kl-turn { padding: 72px 88px; }
.kl-turn-setup, .kl-turn-twist { max-width: 820px; font-family: var(--kl-font-family-display); letter-spacing: -0.015em; }
.kl-turn-setup { font-size: var(--kl-font-size-slide-statement); line-height: var(--kl-font-line-height-snug); transition: color 0.4s ease; }
.kl-turn-setup--past { color: var(--kl-text-muted); }
.kl-turn-twist { margin-top: var(--kl-space-6); font-size: var(--kl-font-size-slide-punch); line-height: var(--kl-font-line-height-tight); }
.kl-turn-setup p, .kl-turn-twist p { margin: 0; }
</style>
