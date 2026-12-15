---
title: Install
description: For developers. How an app takes the kit and Example's theme over it, in five steps.
---

<script setup>
import { data as profile } from "../profile/profile.data";
import BrandPack from "./demos/BrandPack.vue";
</script>

An Example app is built from Memento IT's kit, `@memento/ui`, drawn in this repository's theme.
Both ship as source, as git dependencies pinned to a release tag: the app compiles them with its
own Vue, Tailwind and TypeScript. The kit's own [Install](https://design.mementoit.no/foundations/install.html)
page has the detail; this one adds the theme.

## 1. Add the packages

```sh
pnpm add github:Memento-IT/design#v0.2.3 github:Example/design#v0.1.0
pnpm add openvue tailwindcss tw-animate-css vue
```

`vue-router` is optional: only the parts that take a route (`Breadcrumb`, `DropdownMenu` items
with `to`) need it.

## 2. The stylesheet

```css
/* the app's stylesheet */
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@memento/ui/theme.css';
@import '@example/design/theme.css';
@source '../node_modules/@memento/ui/src';
```

The kit's `theme.css` brings its tokens, Inter, the base styles and the `dark` variant; Example's,
after it, sets the three values the kit's colours are worked out from and Example's faces.
`@source` lets Tailwind find the classes the kit's components use. The app's Vite config needs
`@tailwindcss/vite`, and the kit's `optimizeDeps`:

```ts
// vite.config.ts: the kit is source, compiled by the app's own plugins.
import { mementoUiOptimizeDeps } from '@memento/ui/vite';

export default defineConfig({ plugins: [vue(), tailwindcss()], optimizeDeps: mementoUiOptimizeDeps });
```

## 3. OpenVue

```ts
// main.ts: OpenVue gives the behaviour, unstyled; overlays stack on the kit's scale.
import OpenVue from 'openvue/config';
app.use(OpenVue, { unstyled: true, ripple: false, zIndex: { modal: 50, overlay: 60, menu: 60, tooltip: 70 } });
```

## 4. Light and dark

Example's apps start in **{{ profile.brand.defaultMode }}** (`defaultMode` in
`profil/tokens.json`) until the reader picks a theme. Read it from the profile, so the app follows
it when it changes:

```ts
// main.ts, once, before anything calls useTheme()
import { configureTheme, type ThemeMode } from '@memento/ui';
import tokens from '@example/design/profil/tokens.json';

configureTheme({ storageKey: 'orders-theme', defaultMode: tokens.brand.defaultMode as ThemeMode });
```

The same key and default go in the `<head>` script that applies the stored theme before the first
paint, `themeScript({ storageKey, defaultMode })`, as the kit's
[Light and dark](https://design.mementoit.no/foundations/light-and-dark.html) page shows.

## 5. Import what you use

```vue
<script setup lang="ts">
import { Button } from '@memento/ui/button';
import logo from '@example/design/logo/example-logo-on-light.svg';
</script>
```

One subpath per part of the kit (`@memento/ui/button`, `@memento/ui/dialog`, …); the logos,
fonts and profile from this package (`@example/design/logo/…`, `/fonts/…`, `/profil/…`).
Colours are the kit's tokens, never the profile's hexes: those are for things outside the kit.

## FilmStudio

A FilmStudio instance for Example gets a brand pack: a folder with `brand.json` and the files it
names (FilmStudio's `brand/README.md`). Its `studio.theme` is this profile's `brand`, the three
values as they are:

<BrandPack />

Its `logo` and `darkLogo` are the files in `logo/` for a light and a dark ground, and its `font`
the profile's face; a pack without a font uses the kit's. A licensed face stays out of a public
repository there too.

## Updating

A release of this repository is a tag (`v0.2.0`). An app moves its pin, and moves the kit's when
the release says so:

```sh
pnpm add github:Example/design#v0.2.0
```
