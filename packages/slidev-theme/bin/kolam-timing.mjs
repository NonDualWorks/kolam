#!/usr/bin/env node
// kolam-timing: estimates how long each slide and each stretch of a deck takes to say,
// from the speaker notes (your transcript).
//
//   npx kolam-timing slides.md            # 140 words a minute
//   npx kolam-timing slides.md --wpm 150
//
// A "stretch" runs up to and including each landing slide (statement, turn, punch).
// Stretches over the clip target (3 minutes by default, --target 3) are flagged, never blocked.
import { readFile } from 'node:fs/promises'
import { parse } from '@slidev/parser'

const args = process.argv.slice(2)
const file = args.find((a) => !a.startsWith('--')) ?? 'slides.md'
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? Number(args[i + 1]) : fallback
}
const wpm = opt('wpm', 140)
const target = opt('target', 3)
const LANDINGS = ['statement', 'turn', 'punch']

const md = await readFile(file, 'utf8')
const { slides } = await parse(md, file)

const words = (text) => (text ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
const fmt = (min) => {
  const s = Math.round(min * 60)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
const titleOf = (s) => {
  const h = (s.content ?? '').match(/^#\s+(.+)$/m)
  if (h) return h[1]
  const line = (s.content ?? '').split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('::') && !l.startsWith('<'))
  return (line ?? '').slice(0, 48)
}

let stretch = { from: 1, min: 0 }
let total = 0
const stretches = []
const missing = []

console.log(`\n${file}  ·  ${wpm} words/min  ·  clip target ${target} min\n`)
console.log(' #  layout        time   slide')
slides.forEach((s, i) => {
  const no = i + 1
  const layout = s.frontmatter?.layout ?? (no === 1 ? 'cover' : 'default')
  const n = words(s.note)
  if (!n) missing.push(no)
  const min = n / wpm
  total += min
  stretch.min += min
  console.log(`${String(no).padStart(2)}  ${layout.padEnd(12)}  ${fmt(min).padStart(5)}  ${titleOf(s)}`)
  if (LANDINGS.includes(layout) || no === slides.length) {
    stretches.push({ ...stretch, to: no })
    stretch = { from: no + 1, min: 0 }
  }
})

console.log('\nStretches (each ends on a landing):')
for (const st of stretches) {
  const flag = st.min > target ? `  ← over ${target} min; consider landing earlier` : ''
  console.log(`  slides ${st.from}–${st.to}: ${fmt(st.min)}${flag}`)
}
console.log(`\nTotal: ${fmt(total)}`)
if (missing.length) console.log(`No notes yet on slides: ${missing.join(', ')}`)
console.log()
