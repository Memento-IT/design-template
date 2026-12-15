---
title: Colours
description: Example's colours with their codes, and the kit's colours as Example's apps draw them, in light and dark.
---

<script setup>
import { data as profile } from "./profile.data";
import KitColours from "./demos/KitColours.vue";
</script>

## The palette

<div class="not-doc grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
  <Swatch v-for="c in profile.colours" :key="c.key" :color="c.hex" :name="c.name" :use="c.use" :values="[{ label: 'HEX', value: c.hex }, { label: 'RGB', value: c.rgb }]" />
</div>

The colours for anything made in Example's name outside its apps: slides, documents, mail, print.
Click a code to copy it.

::: warning TODO(design-repo)
The company's version shows its manual's palette, each colour named and with what it is for in
the manual's words, and says which one is the brand's own colour and where it may go.
:::

## The kit's colours in this theme

<Demo>
  <KitColours />
</Demo>

The apps do not use the codes above. They use the kit's colours, worked out from Example's main
colour and tuned so text stays readable in the light theme and the dark one. Colour has three
meanings in them and no others, so a page needs no legend:

- **The brand's colour** is the product at work, and what you can act with.
- **Orange** waits on you.
- **Red** is broken or urgent.

Done and fine are grey, not green. A colour never says it alone: a mark and a word go with it.

::: details For developers

The palette is `profil/tokens.json` (`color`), which this page reads; `pnpm tokens` writes it to
`profil/tokens.css` as `--profil-*` custom properties, for a mail template or a page outside the
kit that wants the exact hexes.

An app draws only with the kit's tokens (`bg-primary`, `text-link`, `text-muted-foreground`, …),
never a hex: ESLint's design-system rule fails on a colour typed in place. The kit works them out
from three values, `brand` in `profil/tokens.json`:

| Value | What it sets | Example's |
| --- | --- | --- |
| `--brand-hue` | The hue the kit's blues sit on and its neutrals lean to | `{{ profile.brand.hue }}` |
| `--brand-chroma` | How saturated they are, against the kit's tuned values (1 = as tuned) | `{{ profile.brand.chroma }}` |
| `--brand-primary` | The light theme's exact primary | `{{ profile.brand.primary }}` |

They come from `pnpm brand <main colour> --write`, never typed: it keeps every lightness the
kit's (tuned for WCAG AA), darkens a primary too light for white text and lowers the chroma where
the dark theme needs it, then checks every pair the kit draws. `pnpm brand --check` checks the
profile's. Every token, with its value in each theme, is on
[the kit's Tokens page](https://design.mementoit.no/foundations/tokens.html).

<<< ./demos/KitColours.vue

:::
