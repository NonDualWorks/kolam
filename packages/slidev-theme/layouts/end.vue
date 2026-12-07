<script setup lang="ts">
// Closing slide. Markdown body: a short h1 (thanks, or the one-line takeaway).
withDefaults(defineProps<{
  links?: { label: string, href: string }[]
  ornament?: string
}>(), { ornament: 'seedling' })
</script>

<template>
  <div class="slidev-layout kl-end">
    <div class="kl-body kl-center">
      <slot />
      <ul v-if="links?.length" class="kl-end-links">
        <li v-for="l in links" :key="l.href"><span class="kl-kicker">{{ l.label }}</span> <a :href="l.href">{{ l.href.replace(/^https?:\/\//, '') }}</a></li>
      </ul>
    </div>
    <KlOrnament :name="ornament" :size="140" />
  </div>
</template>

<style>
.kl-end h1 { font-size: var(--kl-font-size-slide-hero); line-height: var(--kl-font-line-height-tight); max-width: 680px; }
.kl-end-links { list-style: none; padding: 0; margin-top: var(--kl-space-6); }
.kl-end-links li::marker { content: none; }
.kl-end-links .kl-kicker { display: inline-block; min-width: 90px; }
</style>
