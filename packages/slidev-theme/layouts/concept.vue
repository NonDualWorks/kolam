<script setup lang="ts">
// A few named ideas in a row: lenses, pillars, principles. Two to four items read best.
// Markdown body: h1 + optional line. Items come from frontmatter so any agent can fill them.
defineProps<{
  kicker?: string
  badge?: string
  items?: { label?: string, title: string, text?: string }[]
}>()
</script>

<template>
  <div class="slidev-layout kl-concept-layout">
    <KlMeta :kicker="kicker" :badge="badge" />
    <div><slot /></div>
    <div class="kl-concepts" :style="{ gridTemplateColumns: `repeat(${items?.length || 1}, minmax(0, 1fr))` }">
      <div v-for="(item, i) in items" :key="i" class="kl-concept">
        <span v-if="item.label" class="kl-concept-label">{{ item.label }}</span>
        <span class="kl-concept-title">{{ item.title }}</span>
        <span v-if="item.text" class="kl-concept-text">{{ item.text }}</span>
      </div>
    </div>
  </div>
</template>
