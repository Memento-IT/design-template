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
with `to`) need it. If this repository is private, the app's CI and its image build need a token
to install it: [When the design repo is private](#when-the-design-repo-is-private).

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

## When the design repo is private

A developer installs it with their own access. Everywhere else the app is installed, its CI (the
PR check, the full suite) and its image build, git needs a token: pnpm fetches a private git
dependency with git.

- **The token** reads this repository and nothing else: *Contents: read* on it alone, a
  fine-grained token of a service identity or a GitHub App's, never a person's.
- **It is a CI secret of the app**, in the app's folder of Infisical's `ci` environment
  (`DESIGN_REPO_TOKEN` in `ci:/<the app's repo>`), as the handbook's `deploy.md` keeps every CI
  secret: GitHub stores none. A job reads it with its GitHub OIDC token (`id-token: write`); the
  identity's claims must allow the app's pull requests too (`repo:<owner>/<app>:pull_request`),
  since the PR check installs.
- **Git takes it through a URL rewrite** for this repository's address only, so nothing else the
  app installs changes hands. Two steps before `pnpm install`:

```yaml
- name: CI secrets from Infisical
  uses: Infisical/secrets-action@d2e351f16c6ca20d17c85e6c992e04bdeb64e87d # v1.0.18
  with:
    method: oidc
    identity-id: ${{ vars.INFISICAL_IDENTITY_ID }}
    domain: ${{ vars.INFISICAL_URL }}
    project-id: ${{ vars.INFISICAL_PROJECT_ID }}
    env-slug: ci
    secret-path: /<the app's repo>
- name: Read access to the design repo
  run: |
    url="https://x-access-token:${DESIGN_REPO_TOKEN}@github.com/Example/design"
    git config --global "url.${url}.insteadOf" "https://github.com/Example/design"
    git config --global --add "url.${url}.insteadOf" "ssh://git@github.com/Example/design"
```

- **In the image build it is a BuildKit secret**, never a build argument: an argument is kept in
  the image's history. The image job reads it from the same folder before the build and hands it
  to `build-push-action` (`secret-envs`):

```yaml
image:
  runs-on: ubuntu-latest
  permissions: { contents: read, packages: write, id-token: write }
  steps:
    # … checkout, GHCR login, Buildx, as in release.yml
    - name: CI secrets from Infisical
      uses: Infisical/secrets-action@d2e351f16c6ca20d17c85e6c992e04bdeb64e87d # v1.0.18
      with:
        method: oidc
        identity-id: ${{ vars.INFISICAL_IDENTITY_ID }}
        domain: ${{ vars.INFISICAL_URL }}
        project-id: ${{ vars.INFISICAL_PROJECT_ID }}
        env-slug: ci
        secret-path: /<the app's repo>
    - uses: docker/build-push-action@v7
      with:
        push: true
        tags: ${{ env.IMAGE }}:ci-${{ github.sha }}
        secret-envs: design_repo_token=DESIGN_REPO_TOKEN
```

The build stage has git, and the rewrite lives for the one `RUN` that installs, through git's
environment, so no layer keeps it:

```dockerfile
RUN apk add --no-cache git
RUN --mount=type=secret,id=design_repo_token \
    url="https://x-access-token:$(cat /run/secrets/design_repo_token)@github.com/Example/design" && \
    GIT_CONFIG_COUNT=2 \
    GIT_CONFIG_KEY_0="url.${url}.insteadOf" GIT_CONFIG_VALUE_0="https://github.com/Example/design" \
    GIT_CONFIG_KEY_1="url.${url}.insteadOf" GIT_CONFIG_VALUE_1="ssh://git@github.com/Example/design" \
    pnpm install --frozen-lockfile
```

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
