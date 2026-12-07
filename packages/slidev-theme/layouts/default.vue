<script setup lang="ts">
// Title + content. The workhorse for bullets, code and short prose.
defineProps<{ kicker?: string, badge?: string, noPage?: boolean, ornament?: string }>()
</script>

<template>
  <div class="slidev-layout kl-default">
    <KlMeta :kicker="kicker" :badge="badge" :no-page="noPage" />
    <div class="kl-body"><slot /></div>
    <KlOrnament v-if="ornament" :name="ornament" :size="110" />
  </div>
</template>
