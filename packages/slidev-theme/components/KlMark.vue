<script setup lang="ts">
// Marks one word or short phrase, three ways:
//   highlight (default): a highlighter stroke behind it
//   underline: a hand-drawn line under it, in the accent colour
//   circle: a hand-drawn loop around it, in the annotation colour
// Usually set from frontmatter (`marks: { lever: circle }`); the theme wraps the words for you.
withDefaults(defineProps<{
  kind?: 'highlight' | 'underline' | 'circle'
}>(), { kind: 'highlight' })
</script>

<template>
  <span v-if="kind === 'highlight'" class="kl-mark"><slot /></span>
  <span v-else class="kl-mark-ink" :class="`kl-mark-ink--${kind}`">
    <slot />
    <svg v-if="kind === 'underline'" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path vector-effect="non-scaling-stroke" d="M1 6 C20 3 45 8 70 5 C82 4 92 6 99 4" />
    </svg>
    <svg v-else viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <path vector-effect="non-scaling-stroke" d="M58 4 C82 3 98 10 97 21 C96 33 72 38 48 37 C22 36 3 30 3 19 C3 8 24 3 46 4 C56 4.5 66 6 72 9" />
    </svg>
  </span>
</template>
