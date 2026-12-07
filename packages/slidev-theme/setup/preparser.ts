// Turns `marks` in a slide's frontmatter into <KlMark> tags, so marks can be set without touching the text.
//
//   marks:
//     lever: circle        # the first "lever" in the slide gets a hand-drawn circle
//     property: highlight  # highlight | underline | circle
//
// Only the first match of each phrase is marked, and never inside code blocks or HTML tags.
// (Plain function, no imports, so the theme loads anywhere.)

const KINDS = ['highlight', 'underline', 'circle']

function escapeRe(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function markOnce(content: string, phrase: string, kind: string): string {
  const parts = content.split(/(```[\s\S]*?```)/g)
  const re = new RegExp(escapeRe(phrase))
  for (let i = 0; i < parts.length; i += 2) {
    const part = parts[i]
    let from = 0
    while (from <= part.length) {
      const m = re.exec(part.slice(from))
      if (!m) break
      const at = from + m.index
      const before = part.slice(0, at)
      const insideTag = before.lastIndexOf('<') > before.lastIndexOf('>')
      const insideMark = before.lastIndexOf('<KlMark') > before.lastIndexOf('</KlMark>')
      if (!insideTag && !insideMark) {
        parts[i] = `${before}<KlMark kind="${kind}">${phrase}</KlMark>${part.slice(at + phrase.length)}`
        return parts.join('')
      }
      from = at + phrase.length
    }
  }
  return content
}

export default function setupPreparser() {
  return [
    {
      name: 'kolam-marks',
      async transformSlide(content: string, frontmatter: any) {
        const marks = frontmatter?.marks
        if (!marks) return undefined
        const entries: [string, string][] = Array.isArray(marks)
          ? marks.map((m: any) => typeof m === 'string' ? [m, 'highlight'] : [m.text, m.kind ?? 'highlight'])
          : Object.entries(marks).map(([text, kind]) => [text, String(kind ?? 'highlight')])
        let out = content
        for (const [text, kind] of entries) {
          if (!text) continue
          out = markOnce(out, String(text), KINDS.includes(kind) ? kind : 'highlight')
        }
        return out
      },
    },
  ]
}
