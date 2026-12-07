<script setup lang="ts">
// The top row every kolam layout shares: badge + kicker left, page number right.
defineProps<{
  badge?: string
  kicker?: string
  noPage?: boolean
}>()
</script>

<template>
  <div v-if="badge || kicker || !noPage" class="kl-meta">
    <KlBadge v-if="badge" :stage="badge" />
    <KlKicker v-if="kicker">{{ kicker }}</KlKicker>
    <span v-if="!noPage" class="kl-meta-page">{{ String($slidev.nav.currentPage).padStart(2, '0') }}</span>
  </div>
</template>
