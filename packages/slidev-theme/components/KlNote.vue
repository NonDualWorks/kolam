<script setup lang="ts">
// A handwritten annotation, optionally with a small hand-drawn arrow.
withDefaults(defineProps<{
  arrow?: 'up' | 'down' | 'left' | 'right' | 'none'
  tilt?: number
  tone?: 'annotate' | 'accent'
}>(), { arrow: 'none', tilt: -2, tone: 'annotate' })
</script>

<template>
  <span class="kl-note" :class="{ 'kl-note--accent': tone === 'accent' }" :style="{ transform: `rotate(${tilt}deg)` }">
    <svg v-if="arrow === 'up'" viewBox="0 0 36 36" aria-hidden="true"><path d="M8 33 C6 22 12 12 27 6" /><path d="M19 4.5 L28 5.5 L24 13.5" /></svg>
    <svg v-else-if="arrow === 'left'" viewBox="0 0 36 36" aria-hidden="true"><path d="M33 26 C22 28 12 24 5 14" /><path d="M4 22 L4.5 13 L13 15" /></svg>
    <slot />
    <svg v-if="arrow === 'right'" viewBox="0 0 36 36" aria-hidden="true"><path d="M3 26 C14 28 24 24 31 14" /><path d="M23 14 L31.5 13 L32 22" /></svg>
    <svg v-else-if="arrow === 'down'" viewBox="0 0 36 36" aria-hidden="true"><path d="M8 3 C6 14 12 24 27 30" /><path d="M19 31.5 L28 30.5 L24 22.5" /></svg>
  </span>
</template>
