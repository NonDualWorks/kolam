# @nondualworks/kolam-css

Platform-neutral CSS on top of kolam tokens.

- `blocks.css`: the shared blocks as plain classes (`.kl-kicker`, `.kl-badge`, `.kl-mark`, `.kl-note`, `.kl-punchline`, `.kl-sketchbox`). The Slidev theme uses these; so can the blog.
- `prose.css`: long-form reading styles for the digital garden (`.kl-prose`, `.kl-post-meta`, `.kl-margin-note`, wide and sketch figures).

## In an Astro blog

```bash
npm i @nondualworks/kolam-tokens @nondualworks/kolam-css @fontsource/fraunces @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono @fontsource/kalam
```

```astro
---
// src/layouts/Post.astro
import '@fontsource/fraunces/400.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/kalam/700.css'
import '@nondualworks/kolam-tokens/tokens.css'
import '@nondualworks/kolam-css/blocks.css'
import '@nondualworks/kolam-css/prose.css'
const { title, stage, planted, tended } = Astro.props.frontmatter
---
<html lang="en" class="kl-page">
  <body>
    <article class="kl-prose">
      <div class="kl-post-meta">
        <span class={`kl-badge ${stage === 'evergreen' ? 'kl-badge--green' : 'kl-badge--warm'}`}>{stage}</span>
        <span>Planted {planted}</span><span>Last tended {tended}</span>
      </div>
      <h1>{title}</h1>
      <slot />
    </article>
  </body>
</html>
```

In Markdown or MDX:

```md
It's a <span class="kl-mark">property</span>, not a feature.

<span class="kl-margin-note">this is the whole essay, really</span>

<figure class="kl-sketch kl-wide">
  <img src="/figures/eks.svg" alt="A load balancer feeding two pods through a Service">
  <figcaption>One way in.</figcaption>
</figure>
```

Dark mode: set `data-theme="dark"` (or the `dark` class) on `<html>`; every role colour switches.
