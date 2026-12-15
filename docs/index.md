---
title: Example design
description: The logo, the colours and the type, and the kit Example's apps are built from, each part shown in Example's look.
---

<script setup>
import HomeHero from "./demos/HomeHero.vue";
import HomeParts from "./demos/HomeParts.vue";
</script>

<Demo>
  <HomeHero />
</Demo>

This is how Example looks, on paper and on screen: the logo, the colours and the type, and the
parts its apps are built from.

::: warning TODO(design-repo)
Example is the template's placeholder. The company's version names the company in the title and
the line above, and says in one sentence what it does, so a reader knows whose site this is.
:::

## Who it is for

- **Anyone making something in Example's name**: a presentation, a proposal, a post, a sign.
  Start with the [profile](./profile/logo.html): the files and codes are ready to copy, and each
  page says the few rules that keep them right.
- **Developers building an Example app**: start with [Install](./kit/install.html), then the
  [gallery](./kit/gallery.html). The apps use Memento IT's kit in Example's colours and type;
  how each part is used is on [the kit's own site](https://design.mementoit.no).

## What is where

<HomeParts class="not-doc" />

::: details For developers

The site is VitePress, in `docs/` of this repository, built with the kit itself: its pages run in
a theme made of the kit's parts, drawn in this repository's `theme.css`, and every example is a
Vue file that imports `@memento/ui` as an app does. `pnpm docs:dev` serves it on port 5393. The
profile pages read `profil/tokens.json`, so a change there shows here on the next build.

:::
