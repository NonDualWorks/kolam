<script setup lang="ts">
import { computed } from 'vue'

// A growth-stage badge (seedling, budding, evergreen) or any short label.
// Stages pick their own icon and tone; any other text gets the green tone and no icon.
const props = defineProps<{
  stage: string
  tone?: 'green' | 'warm'
}>()

const key = computed(() => props.stage.toLowerCase())
const label = computed(() => props.stage.charAt(0).toUpperCase() + props.stage.slice(1))
const tone = computed(() => props.tone ?? (key.value === 'evergreen' ? 'green' : ['seedling', 'budding'].includes(key.value) ? 'warm' : 'green'))
</script>

<template>
  <span class="kl-badge" :class="`kl-badge--${tone}`">
    <svg v-if="key === 'seedling'" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 13 L7 8" /><path d="M7 10 C4.8 10 3.5 8.6 3.5 6.5 C5.7 6.5 7 7.9 7 10" /></svg>
    <svg v-else-if="key === 'budding'" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 13 L7 6" /><path d="M7 9 C4.5 9 3 7.5 3 5 C5.5 5 7 6.5 7 9" /><path d="M7 7.5 C9.3 7.5 10.8 6.2 10.8 4 C8.5 4 7 5.3 7 7.5" /></svg>
    <svg v-else-if="key === 'evergreen'" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 13 L7 6" /><path d="M7 8 C4 8 2.5 6 2.5 3.5 C5 3.5 7 5 7 8" /><path d="M7 6.5 C9.5 6.5 11.5 4.8 11.5 2 C8.5 2 7 4 7 6.5" /><path d="M7 4.5 C6 3.5 6 2 7 1 C8 2 8 3.5 7 4.5" /></svg>
    {{ label }}
  </span>
</template>
