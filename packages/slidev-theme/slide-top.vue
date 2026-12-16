<script setup lang="ts">
// Corner ornaments, drawn on every slide from the `ornaments` frontmatter.
//
//   ornaments:
//     top-right: Who          # any other text → a handwritten label
//     bottom-right: stack     # built-in: stack (default), kolam, sprout, seedling
//     bottom-left: /logo.svg  # an image path
//
// A slide that sets `ornaments` replaces the whole set, and it carries forward to later slides
// until another slide sets it again. `ornaments: none` clears them.
// punch, turn, figure and figure-note never show ornaments: they need the space.
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
type Entry = string | { name?: string, src?: string, text?: string, size?: number }

const CORNERS: Corner[] = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
const BARE_LAYOUTS = ['punch', 'turn', 'figure', 'figure-note']
const BIG_LAYOUTS = ['cover', 'section', 'end']
const BUILT_INS = ['stack', 'kolam', 'sprout', 'seedling']

const { $page, $frontmatter } = useSlideContext()
const { slides } = useNav()

function normalise(value: unknown): Partial<Record<Corner, Entry>> {
  if (!value || value === 'none') return {}
  if (typeof value !== 'object') return {}
  const out: Partial<Record<Corner, Entry>> = {}
  for (const c of CORNERS) {
    const v = (value as Record<string, Entry>)[c]
    if (v && v !== 'none') out[c] = v
  }
  return out
}

const items = computed(() => {
  if (BARE_LAYOUTS.includes($frontmatter.layout)) return []
  let set: Partial<Record<Corner, Entry>> = {}
  for (let i = $page.value - 1; i >= 0; i--) {
    const fm = slides.value[i]?.meta?.slide?.frontmatter
    if (fm && 'ornaments' in fm) { set = normalise(fm.ornaments); break }
  }
  const big = BIG_LAYOUTS.includes($frontmatter.layout)
  return (Object.entries(set) as [Corner, Entry][]).map(([corner, entry]) => {
    const e = typeof entry === 'string' ? { name: entry } : entry
    const ref = e.src ?? e.name ?? ''
    const kind = e.text ? 'text' : BUILT_INS.includes(ref) ? 'builtin' : /^(\/|\.\/|https?:)|\.(svg|png|jpe?g|webp)$/.test(ref) ? 'image' : 'text'
    const top = corner.startsWith('top')
    const size = e.size ?? (top ? 56 : big ? 140 : 72)
    return { corner, kind, ref, text: e.text ?? ref, size }
  })
})
</script>

<template>
  <div v-if="items.length" class="kl-corners" aria-hidden="true">
    <template v-for="o in items" :key="o.corner">
      <span v-if="o.kind === 'text'" class="kl-corner kl-corner--text" :class="`kl-corner--${o.corner}`">{{ o.text }}</span>
      <div v-else class="kl-corner" :class="`kl-corner--${o.corner}`" :style="{ width: `${o.size}px`, height: `${o.size * 1.25}px` }">
        <KlOrnament v-if="o.kind === 'builtin'" :name="o.ref" inline />
        <img v-else :src="o.ref" alt="">
      </div>
    </template>
  </div>
</template>

<style>
.kl-corners { position: absolute; inset: 0; pointer-events: none; z-index: 10; }
.kl-corner { position: absolute; }
.kl-corner img { display: block; width: 100%; height: 100%; object-fit: contain; }
.kl-corner--top-left { left: 24px; top: 14px; }
.kl-corner--top-right { right: 24px; top: 14px; }
.kl-corner--bottom-left { left: 40px; bottom: 24px; }
.kl-corner--bottom-right { right: 40px; bottom: 24px; }
.kl-corner--top-left.kl-corner--text, .kl-corner--top-right.kl-corner--text { top: 12px; }
.kl-corner--text {
  font-family: var(--kl-font-family-hand);
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--kl-annotate);
  transform: rotate(-2deg);
}
</style>
