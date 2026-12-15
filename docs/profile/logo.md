---
title: Logo
description: Example's logo, which file goes where, the room it needs, and what never to do with it.
---

<script setup>
import { data as profile } from "./profile.data";
import LogoSet from "./demos/LogoSet.vue";
import LogoClearSpace from "./demos/LogoClearSpace.vue";
import LogoDont from "./demos/LogoDont.vue";
</script>

<Demo flush>
  <div class="p-4"><LogoSet /></div>
</Demo>

Every file of the logo, each on the ground it is made for. Click a file's button to download it.

**Which file**

- On white or a light ground: the logo for light grounds.
- On a dark ground or a photo: the logo for dark grounds.

::: warning TODO(design-repo)
These are placeholders, not a logo. The company's version shows its logo files as delivered (never
redrawn), says which shape is the default and where each other one goes, and which to use on a
light and on a dark ground.
:::

## Clear space

<Demo>
  <LogoClearSpace />
</Demo>

Leave room around the logo: nothing closer than {{ profile.clearSpace }}. Never place it smaller
than it can be read.

::: warning TODO(design-repo)
The company's version gives its manual's clear space and smallest size, in words a reader can
measure.
:::

## Don't

<Demo>
  <LogoDont />
</Demo>

- Never stretch or squash it: scale it as a whole.
- Never recolour it: use the file made for the ground.
- Never type the name instead, or redraw it in another font.

::: warning TODO(design-repo)
The company's version keeps the don'ts its manual gives, and only those.
:::

::: details For developers

The files are in the package, under `logo/`, and listed in `profil/tokens.json` (`logo.files`),
which this page reads:

```ts
import logo from "@example/design/logo/example-logo-on-light.svg";
```

<table>
  <thead><tr><th>File</th><th>Ground</th><th>Used</th></tr></thead>
  <tbody>
    <tr v-for="logo in profile.logos" :key="logo.file">
      <td><code>{{ logo.file }}</code></td>
      <td>{{ logo.ground }}</td>
      <td>{{ logo.use }}</td>
    </tr>
  </tbody>
</table>

In an app that has a dark theme, show the light-ground file in light and the dark-ground one in
dark (`dark:hidden` / `hidden dark:block`), as this site's menu does. A logo is a file as
delivered: a missing variant comes from the company, never from a redraw.

<<< ./demos/LogoSet.vue

:::
