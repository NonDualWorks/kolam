#!/usr/bin/env node
// kolam-skill: copies the assistant-director skill into the current talk repo, where agents look for skills.
//
//   npx kolam-skill            # → .claude/skills/assistant-director and .github/skills/assistant-director
//
// Harnesses that don't load skills can follow AGENTS.md, which points at the same SKILL.md.
import { cp, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'assistant-director')
const targets = ['.claude/skills/assistant-director', '.github/skills/assistant-director']

for (const t of targets) {
  await mkdir(dirname(t), { recursive: true })
  await cp(source, t, { recursive: true, force: true })
  console.log(`kolam: assistant-director skill → ${t}`)
}
