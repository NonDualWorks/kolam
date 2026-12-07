<script setup lang="ts">
// A wobbly, double-stroked box in the rough.js spirit, for callouts and quick in-slide diagrams.
// For real diagrams, draw in Excalidraw and use <KlFigure>.
withDefaults(defineProps<{
  fill?: 'surface' | 'sage' | 'warm' | 'hatch' | 'none'
}>(), { fill: 'surface' })
</script>

<template>
  <div class="kl-sketchbox" :class="fill !== 'none' ? `kl-sketchbox--${fill}` : ''">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path vector-effect="non-scaling-stroke" d="M2 3 C30 1.5 70 2.5 98 2 C98.5 35 97.5 65 98 97.5 C70 98.5 30 97 2.5 98 C1.5 65 2.5 35 2 3" />
      <path vector-effect="non-scaling-stroke" d="M3 1.5 C35 3 65 1 97.5 3 C97 30 99 70 97 98.5 C65 97 35 99 3.5 97 C3 70 1 30 3 1.5" />
    </svg>
    <div class="kl-sketchbox-body"><slot /></div>
  </div>
</template>
