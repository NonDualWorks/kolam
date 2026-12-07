---
theme: ./
title: Designing for Adaptiveness
layout: cover
kicker: Reference deck
badge: evergreen
author: Phanidhar
event: kolam · every layout and block
---

# Designing for Adaptiveness

Wardley maps, domains, team shapes and platforms: four lenses on one question.

---
layout: statement
kicker: Designing for Adaptiveness
badge: evergreen
note: honestly, this is the whole talk
---

Adaptiveness isn’t a feature you add. It’s a <KlMark>property</KlMark> of how software, teams and business fit together.

---
layout: turn
---

If you think AI can’t solve real problems, you haven’t used it enough.

::twist::

If you think it can solve every problem, you haven’t used it <KlMark>enough either</KlMark>.

---
layout: punch
---

Your platform is a product, whether you run it like one or not.

---
layout: section
number: 1
kicker: Part one
---

# Seeing the landscape

---
layout: concept
kicker: Designing for Adaptiveness
items:
  - label: the landscape
    title: Wardley Mapping
    text: Where is each part on its path from novel to commodity?
  - label: the boundaries
    title: Domain-Driven Design
    text: Where should the boundaries in the software sit?
  - label: the teams
    title: Team Topologies
    text: Which team owns each part, and how do teams interact?
  - label: the paved road
    title: Platform Engineering
    text: What should be made easy, so teams can move faster?
---

# Four lenses, one question

How does the whole system keep up when the world moves?

---
layout: figure
figure: /figures/eks-sample.svg
alt: A load balancer sends traffic to a Service in an EKS cluster, which spreads it across two checkout-api pods.
caption: one way in, spread across healthy pods
kicker: Platform
badge: budding
---

# Inside the cluster

---
layout: figure-note
figure: /figures/eks-sample.svg
alt: A load balancer sends traffic to a Service in an EKS cluster, which spreads it across two checkout-api pods.
kicker: Platform
---

# One way in

- The load balancer is a commodity: rent it.
- The Service is the contract teams code against.
- Pods come and go; nobody should care which one answers.

::note::

<KlNote arrow="right">the platform’s promise lives here</KlNote>

---
layout: compare
kicker: Team Topologies
leftLabel: before
rightLabel: after
---

# From tickets to a paved road

::left::

- Every team files a ticket for a cluster
- Waits days, gets something slightly different
- Knowledge lives in one person’s head

::right::

- Teams pick a golden path and self-serve
- Same shape every time, minutes not days
- The platform team improves the path, not the tickets

---
kicker: Blocks
---

# Building blocks

<div class="grid grid-cols-2 gap-8 mt-6">
<KlSketchBox fill="sage">

**KlSketchBox** for callouts and quick in-slide shapes.

</KlSketchBox>
<KlSketchBox fill="hatch">

Hatched fill, like a pod in your diagrams.

</KlSketchBox>
</div>

<div class="mt-8 flex gap-6 items-center">
  <KlBadge stage="seedling" /> <KlBadge stage="budding" /> <KlBadge stage="evergreen" /> <KlKicker>a kicker</KlKicker>
</div>

<div class="mt-8"><KlPunchline>Teams move as fast as their slowest dependency.</KlPunchline></div>

---
kicker: Code
---

# Code sits on paper too

```ts
// a golden path is just a default someone cared about
export const service = definePlatformService({
  name: 'checkout-api',
  replicas: 2,
  ingress: 'public',
})
```

<KlNote arrow="up" class="mt-6">defaults are decisions</KlNote>

---
layout: end
links:
  - label: Slides
    href: https://github.com/NonDualWorks/kolam
---

# Teams move as fast as their slowest dependency.
