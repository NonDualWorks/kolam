<script setup lang="ts">
// The one line the audience should leave with, with a hand-drawn underline.
withDefaults(defineProps<{ underline?: boolean }>(), { underline: true })
</script>

<template>
  <span class="kl-punchline">
    <slot />
    <svg v-if="underline" class="kl-punchline-underline" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 8 C80 3 160 10 240 6 C300 3 360 8 398 5" vector-effect="non-scaling-stroke" />
    </svg>
  </span>
</template>
