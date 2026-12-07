<script setup lang="ts">
// The per-talk motif. Use a built-in name, an image path, or your own SVG in the slot.
// Built-ins: 'sprout', 'seedling', 'none'. Anything else is treated as an image path.
withDefaults(defineProps<{
  name?: string
  position?: 'bottom-right' | 'top-right' | 'bottom-left'
  size?: number
}>(), { name: 'sprout', position: 'bottom-right', size: 140 })
</script>

<template>
  <div v-if="name !== 'none' || $slots.default" class="kl-ornament" :class="`kl-ornament--${position}`" :style="{ width: `${size}px`, height: `${size * 1.25}px` }" aria-hidden="true">
    <slot>
      <svg v-if="name === 'sprout'" viewBox="0 0 160 200" style="fill: none; stroke: var(--kl-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
        <path d="M80 152 C78 122 84 96 80 60" />
        <path d="M80 112 C60 102 45 87 42 72 C62 74 76 90 80 112 Z" style="fill: var(--kl-accent-soft)" />
        <path d="M81 90 C100 78 116 64 120 46 C98 50 85 66 81 90 Z" style="fill: var(--kl-accent-soft)" />
        <path d="M80 60 C70 45 72 28 80 16 C88 28 90 45 80 60 Z" style="fill: var(--kl-accent-soft)" />
        <path d="M48 152 C70 150 92 153 112 151 L104 194 C88 196 72 195 56 194 Z" style="fill: var(--kl-warm-soft); stroke: var(--kl-annotate)" />
      </svg>
      <svg v-else-if="name === 'seedling'" viewBox="0 0 160 200" style="fill: none; stroke: var(--kl-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
        <path d="M80 190 C79 165 82 140 80 120" />
        <path d="M80 138 C60 134 48 120 48 104 C66 106 78 120 80 138 Z" style="fill: var(--kl-accent-soft)" />
        <path d="M80 124 C98 118 110 104 112 88 C94 92 82 104 80 124 Z" style="fill: var(--kl-accent-soft)" />
        <path d="M30 190 C70 186 110 192 140 188" style="stroke: var(--kl-text-muted)" />
      </svg>
      <img v-else :src="name" alt="">
    </slot>
  </div>
</template>
