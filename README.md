# @example/design

<!-- TODO(design-repo): the company's name and its site's address. Example is the template's
     placeholder company: see «Starting a company's repo» below. -->

Example's design repo: its brand profile, its theme over Memento IT's Vue kit
[`@memento/ui`](https://github.com/Memento-IT/design), and a small site that shows both. It holds
**no component code**: every Example app uses the one kit, and Example is a theme over it.

- **The profile**: `profil/tokens.json` is the source (the palette, the faces, the theme's three
  values and the theme apps start in, the logos); `profil/tokens.css` is generated from it; the
  logo files are in `logo/` as delivered; the font files the licence allows to share are in
  `fonts/`.
- **The theme**: `theme.css`, which an app imports after the kit's own. It sets the kit's
  `--brand-hue`, `--brand-chroma` and `--brand-primary` (every colour the kit draws is worked out
  from them) and the company's faces.
- **The design site**: `docs/`, the profile and the kit in this theme, at
  `https://design.example.com` behind the company's sign-in.

## Taking the theme in an app

Both packages are git dependencies pinned to a tag; they ship source, the app compiles them.

```sh
pnpm add github:Memento-IT/design#v0.2.3 github:Example/design#v0.1.0
pnpm add openvue tailwindcss tw-animate-css vue
```

```css
/* the app's stylesheet: the kit's theme, then the company's over it */
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@memento/ui/theme.css';
@import '@example/design/theme.css';
@source '../node_modules/@memento/ui/src';
```

```ts
// main.ts: the theme the app starts in is the profile's (`brand.defaultMode`).
import { configureTheme, type ThemeMode } from '@memento/ui';
import tokens from '@example/design/profil/tokens.json';
configureTheme({ storageKey: 'orders-theme', defaultMode: tokens.brand.defaultMode as ThemeMode });
```

The rest (OpenVue, `@memento/ui/vite`, the `<head>` script) is the kit's own setup: its README,
and this site's Install page, which has it all in order. A FilmStudio brand pack's
`studio.theme` is `brand`'s `hue`, `chroma` and `primary`, as they are.

## Releases

A release is a tag (`v0.2.0`) and the version in `package.json`; apps pin the tag and move it
when they want the change. A push to `main` publishes the site and reaches no app. A release that
moves the kit (`@memento/ui`'s tag in `package.json`) says so: an app moves both pins together.

## Fonts

`fonts/` holds a face only when its licence allows it to be shared (OFL and the like), with the
licence file beside it; `font.*.files` in `profil/tokens.json` names the files and `theme.css`
declares them. A licensed face is never committed, in a public repository or a private one: the
profile names its family, each app serves the files itself, and the site's build fetches them from
where the company keeps them (aadalen-design's way: a private image named by a Dokploy build
argument, copied into a folder `.gitignore` refuses), falling back to the kit's face without them.

## Starting a company's repo

A company's design repo starts from this template, never from an empty folder, and the
`design-repo` skill fills it in from the company's brand manual and logo pack:

```sh
gh repo create <owner>/design --template Memento-IT/design-template
```

Every placeholder is marked `TODO(design-repo)` (`grep -rn "TODO(design-repo)" --exclude-dir=node_modules .`)
or carries the name `Example` (`grep -rnw Example --exclude-dir=node_modules .`):

| Where | The placeholder | The company's |
| --- | --- | --- |
| `package.json` | `"name": "@example/design"`, its `description` | `@<company>/design` |
| `profil/tokens.json` | every value: `source`, the palette, `font`, `logo`, `defaultMode` | from the manual; `brand` from `pnpm brand <main colour> --write`, then `pnpm tokens` |
| `profil/tokens.css` | generated | `pnpm tokens` |
| `logo/example-logo-on-*.svg` | a rounded rectangle saying LOGO, for light and dark grounds | the logo pack's files, as delivered; listed in `tokens.json` `logo` |
| `fonts/` | empty: Example uses the kit's Inter (`"files": null`) | the faces the licence allows to share, with their licence |
| `theme.css` | `--font-sans` names the kit's Inter; the `@font-face` is a comment | the company's family, and its `@font-face` when the files are here |
| `docs/.vitepress/site.ts` | `COMPANY`, `REPO` | the company's name and repository |
| `docs/.vitepress/config.ts`, `docs/public/favicon.svg` | a placeholder icon | the pack's icons |
| `docs/**/*.md` | `::: warning TODO(design-repo)` blocks, each saying what the section must hold | the company's words, then the block removed |
| `docs/demos/HomeHero.vue`, `docs/kit/demos/*.vue` | examples from a made-up trading company | the company's own world |
| `docs/profile/demos/LogoClearSpace.vue`, `LogoDont.vue` | a quarter of the height; three generic don'ts | the manual's clear space and don'ts |
| `docs/kit/install.md`, this README | `github:Example/design`, `design.example.com` | the repository and the site's address |
| `CLAUDE.md` | the site's address, the Dokploy server, project and app, the sign-in, the consumers | the company's |
| `deploy/oauth2-proxy.cfg` | Entra ID | as it is; the environment (CLAUDE.md, «Deploy») holds the company's values |

## Commands

```sh
pnpm install
pnpm brand '#0F766E' --write   # the theme for a main colour, its checks, written to profil/tokens.json
pnpm brand --check             # check the theme in profil/tokens.json against the kit
pnpm tokens                    # after editing profil/tokens.json: regenerate profil/tokens.css
pnpm check                     # lint + typecheck + tests
pnpm docs:dev                  # the site on http://localhost:5393
pnpm docs:build && pnpm test:gates   # the site as deployed, then axe on every page
```
