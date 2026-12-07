<script setup lang="ts">
// Places an Excalidraw export (SVG, transparent background) or any image.
// The slide supplies the paper, so exports should have their background turned off.
// In dark mode the image is inverted so dark ink becomes light ink; set :invert="false" for photos.
withDefaults(defineProps<{
  src: string
  alt?: string
  caption?: string
  captionStyle?: 'plain' | 'hand'
  framed?: boolean
  invert?: boolean
  treatment?: 'none' | 'warm' | 'duotone' | 'screenshot'
}>(), { alt: '', captionStyle: 'plain', framed: false, invert: true, treatment: 'none' })
</script>

<template>
  <figure class="kl-figure" :class="{ 'kl-figure--framed': framed, 'kl-figure--invert': invert }">
    <div class="kl-figure-frame">
      <img :src="src" :alt="alt" :class="treatment !== 'none' ? `kl-img-${treatment}` : ''">
    </div>
    <figcaption v-if="caption" :class="{ 'kl-figure-caption--hand': captionStyle === 'hand' }">{{ caption }}</figcaption>
  </figure>
</template>
