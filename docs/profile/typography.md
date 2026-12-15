---
title: Typography
description: Example's faces, where to get them, and how they look.
---

<script setup>
import { data as profile } from "./profile.data";
import TypeSpecimen from "./demos/TypeSpecimen.vue";
</script>

<Demo surface="card">
  <TypeSpecimen />
</Demo>

Example writes in **{{ profile.faces.find(face => face.key === "sans")?.family }}**: one family for headings, text and numbers.
It is free (SIL Open Font License), so anyone may install it, from
[Google Fonts](https://fonts.google.com/specimen/Inter) or [rsms.me/inter](https://rsms.me/inter/).

**Weights**

- Regular for text.
- Medium for labels, buttons and the name of a thing in a list.
- Semibold for headings.

::: warning TODO(design-repo)
The company's version names its faces as its manual does, says where a person gets them (a
download, a licence the company holds, a system font) and which weights it uses for what.
:::

## The faces

<table>
  <thead><tr><th>Face</th><th>For</th><th>Licence</th><th>Files</th></tr></thead>
  <tbody>
    <tr v-for="face in profile.faces" :key="face.key">
      <td :style="{ fontFamily: face.css }">{{ face.family }}</td>
      <td>{{ face.use }}</td>
      <td>{{ face.license }}</td>
      <td>{{ face.files.length ? "In the package, under fonts/" : "Not in this repository" }}</td>
    </tr>
  </tbody>
</table>

The apps set the main face as everything else does, so a slide and a screen read alike. Sizes
and weights in the apps are the kit's.

::: warning TODO(design-repo)
The company's version says, for a licensed face, that its files are not here and who to ask
for them.
:::

::: details For developers

The faces are `profil/tokens.json` (`font`), which this page reads, each with what it is for.
The kit reads two: `theme.css` sets its `--font-sans` (and `--font-mono` when the profile has a
`mono`) in an `@theme inline` block after the kit's, so Tailwind's `font-sans` and the body take
the company's face, and sets nothing else. Any other face (a display or on-air face) is
`--profil-font-<name>` in `profil/tokens.css`, for what is made outside the kit. `theme.css`
declares each face's `@font-face` from `fonts/` when the files are there.

Fonts are committed only when their licence allows them to be shared, with the licence file
beside them. A licensed face is never committed: the apps serve its files themselves (fetched at
build time from where the company keeps them), under the family name `theme.css` gives.

Example uses the kit's own Inter (`files: null`): `@memento/ui/theme.css` already declares it, as
`Inter Variable`, from the kit's `fonts/`. The kit's sizes and weights are on
[its Typography page](https://design.mementoit.no/profile/typography.html).

<<< ./demos/TypeSpecimen.vue

:::
