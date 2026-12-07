#!/usr/bin/env node
// kolam-skill: copies the AD skill into the current talk repo, where agents look for skills.
//
//   npx kolam-skill            # → .claude/skills/ad and .github/skills/ad
//
// Harnesses that don't load skills can follow AGENTS.md, which points at the same SKILL.md.
import { cp, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'ad')
const targets = ['.claude/skills/ad', '.github/skills/ad']

for (const t of targets) {
  await mkdir(dirname(t), { recursive: true })
  await cp(source, t, { recursive: true, force: true })
  console.log(`kolam: AD skill → ${t}`)
}
