<script setup lang="ts">
// An ornament drawing: a built-in ('stack', 'kolam', 'sprout', 'seedling'), an image path, or your own SVG in the slot.
// Usually you don't place this yourself: set `ornaments` in a slide's frontmatter and the corners are drawn for you.
// Use it directly only to put a motif somewhere other than a corner; `inline` makes it fill its parent.
withDefaults(defineProps<{
  name?: string
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  size?: number
  inline?: boolean
}>(), { name: 'sprout', position: 'bottom-right', size: 140, inline: false })
</script>

<template>
  <div v-if="name !== 'none' || $slots.default" :class="inline ? 'kl-ornament-inline' : ['kl-ornament', `kl-ornament--${position}`]" :style="inline ? undefined : { width: `${size}px`, height: `${size * 1.25}px` }" aria-hidden="true">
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
      <svg v-else-if="name === 'stack'" viewBox="0 0 160 200" style="fill: none; stroke: var(--kl-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
        <path d="M22 159 L80 144 L139 158 L81 174 Z M22 159 L22 168 L81 183 L139 167 L139 158 M81 174 L81 183" style="fill: var(--kl-surface); stroke: var(--kl-text-muted)" />
        <path d="M20 119 L80 102 L141 118 L79 134 Z M20 119 L20 128 L79 143 L141 127 L141 118 M79 134 L79 143" style="fill: var(--kl-accent-soft)" />
        <path d="M22 79 L80 64 L139 78 L81 94 Z M22 79 L22 88 L81 103 L139 87 L139 78 M81 94 L81 103" style="fill: var(--kl-warm-soft); stroke: var(--kl-annotate)" />
      </svg>
      <svg v-else-if="name === 'kolam'" viewBox="0 0 160 200" style="fill: none; stroke: var(--kl-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
        <path d="M130.0 104.0 L129.1 106.6 L126.2 108.9 L121.8 110.6 L116.9 111.8 L112.4 112.7 L109.2 113.5 L107.8 114.7 L108.6 116.7 L111.2 119.9 L115.2 124.3 L119.6 129.7 L123.6 135.7 L126.2 141.5 L127.0 146.3 L125.6 149.6 L122.1 150.8 L117.1 149.8 L111.2 147.0 L105.2 142.8 L99.8 138.3 L95.4 134.2 L92.3 131.6 L90.3 130.9 L89.2 132.4 L88.5 135.8 L87.8 140.6 L86.6 145.8 L84.9 150.5 L82.6 153.7 L80.0 154.8 L77.4 153.7 L75.1 150.5 L73.4 145.8 L72.2 140.6 L71.5 135.8 L70.8 132.4 L69.7 130.9 L67.7 131.6 L64.6 134.2 L60.2 138.3 L54.8 142.8 L48.8 147.0 L42.9 149.8 L37.9 150.8 L34.4 149.6 L33.0 146.3 L33.8 141.5 L36.4 135.7 L40.4 129.7 L44.8 124.3 L48.8 119.9 L51.4 116.7 L52.2 114.7 L50.8 113.5 L47.6 112.7 L43.1 111.8 L38.2 110.6 L33.8 108.9 L30.9 106.6 L30.0 104.0 L31.3 101.4 L34.6 99.2 L39.3 97.6 L44.5 96.4 L49.1 95.7 L52.4 95.0 L53.6 93.9 L52.7 91.8 L49.8 88.6 L45.5 84.1 L40.7 78.5 L36.4 72.3 L33.4 66.3 L32.4 61.2 L33.6 57.6 L37.0 56.2 L41.9 57.0 L47.9 59.8 L54.0 63.9 L59.5 68.5 L64.1 72.8 L67.4 75.7 L69.5 76.7 L70.8 75.6 L71.6 72.6 L72.4 68.2 L73.6 63.3 L75.3 58.9 L77.5 55.9 L80.0 54.8 L82.5 55.9 L84.7 58.9 L86.4 63.3 L87.6 68.2 L88.4 72.6 L89.2 75.6 L90.5 76.7 L92.6 75.7 L95.9 72.8 L100.5 68.5 L106.0 63.9 L112.1 59.8 L118.1 57.0 L123.0 56.2 L126.4 57.6 L127.6 61.2 L126.6 66.3 L123.6 72.3 L119.3 78.5 L114.5 84.1 L110.2 88.6 L107.3 91.8 L106.4 93.9 L107.6 95.0 L110.9 95.7 L115.5 96.4 L120.7 97.6 L125.4 99.2 L128.7 101.4 Z" style="fill: var(--kl-accent-soft)" />
        <circle cx="44" cy="68" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="80" cy="68" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="116" cy="68" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="44" cy="104" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="80" cy="104" r="4.5" style="fill: var(--kl-annotate); stroke: none" />
        <circle cx="116" cy="104" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="44" cy="140" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="80" cy="140" r="3.5" style="fill: var(--kl-text); stroke: none" />
        <circle cx="116" cy="140" r="3.5" style="fill: var(--kl-text); stroke: none" />
      </svg>
      <img v-else :src="name" alt="">
    </slot>
  </div>
</template>
