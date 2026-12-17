# design (@example/design) — agent notes

<!-- TODO(design-repo): the company's names throughout (Example is the template's placeholder),
     the site's address, the Dokploy server, project and app, who may see the site («Deploy»:
     the way it is served, and the other deleted), the sign-in (and, for a Google sign-in,
     .github/env-required.json without the issuer), and «Who uses it». -->

Example's brand profile (`profil/`, `logo/`, `fonts/`), its theme over Memento IT's kit
`@memento/ui` (`theme.css`) and the design site (`docs/`). The README says what each part is and
how an app takes the theme.

It started from `Memento-IT/design-template`, which is `Memento-IT/design` (memento-design)
without the kit: the same tooling (Node and pnpm versions, the lint config, the PR check,
`atlas.json`), a profile, a stylesheet and a static site; no API, database or worker. Stack and
CI conventions are otherwise the handbook's (`~/repos/handbook`).

One thing deploys: **the design site**, at `design.example.com`, behind the company's sign-in or
open to anyone («Deploy»).
**A push to `main` releases it** (`.github/workflows/release.yml`): the full suite, then the
site's image to GHCR, then a Dokploy redeploy that pulls it. Apps take the theme by tag, so a
release of the site reaches no app.

## Deploy

As the handbook's `deploy.md` has it: GitHub Actions builds and tests, Dokploy runs the image and
never builds on the server.

**Who may see the site** is the company's choice, made once:

- **Its people only** (`signed-in`, the template's default): oauth2-proxy signs them in and
  serves the files (`deploy/oauth2-proxy.cfg`, port 4180). The site's env holds the sign-in's
  settings («The sign-in», below).
- **Anyone** (`public`): nginx serves the files (`deploy/nginx.conf`, port 80), with no env.

`release.yml`'s `target` names the Dockerfile's stage. A company's repo keeps the one it uses: a
public one deletes the `signed-in` stage, `deploy/oauth2-proxy.cfg`, `.github/env-required.json`,
the deploy step's seven env lines and «The sign-in» below; a signed-in one deletes the `public`
stage and `deploy/nginx.conf`.

- **The suite** (`suite.yml`): `pnpm check`, the site's build and its UI gates. Nothing deploys
  unless it passed; a PR runs it too when labelled `full-ci`.
- **The image**: `ghcr.io/<owner>/<repo>/site` (lower case), built from the `Dockerfile`'s stage
  beside the suite and pushed as `ci-<sha>`; once the suite passed, the deploy job tags it
  `latest` and the commit (a re-tag, not a rebuild). Its health check
  (oauth2-proxy's `/ping`, nginx's index page) has Swarm keep the old container serving until the
  new one answers.
- **The Dokploy app** (server *TODO*, project *Example*, app «Design»): source *Docker*, image
  `ghcr.io/<owner>/<repo>/site:latest`, registry credentials of a service identity (never a
  person's login), *Autodeploy* off, port 4180 signed in or 80 public. The deploy job's
  `Dr-Wade/dokploy-deploy-action` triggers the redeploy and waits for its result. Until `DOKPLOY_URL` is set, a push stops after the suite.

The workflow's Actions variables, identifiers only:

| Variable | What |
| --- | --- |
| `DOKPLOY_URL` | the Dokploy instance; unset, nothing publishes |
| `DOKPLOY_APP_ID` | the «Design» application |
| `INFISICAL_URL`, `INFISICAL_PROJECT_ID` | the company's Infisical project |
| `INFISICAL_IDENTITY_ID` | the machine identity the workflow logs in as, with its GitHub OIDC token; its claims must name this repository and `main` |
| `DOKPLOY_VAULT_PROVIDER` | signed in only: the Dokploy secrets provider that reads the project's `production` environment |

**The values live in Infisical, never in GitHub or by hand in Dokploy**: `ci:/` holds
`DOKPLOY_TOKEN`, and, for a signed-in site, `production:/<repo>` the sign-in's settings below. Each
deploy writes them into the app's env as vault references (names only, never values) and stops
before redeploying, naming it, when one listed in `.github/env-required.json` is missing. Change a
value in Infisical, then redeploy. A repository not on Infisical yet sets the Actions secret
`DOKPLOY_TOKEN` instead and keeps the env in Dokploy until it moves.

### The sign-in

oauth2-proxy (`deploy/oauth2-proxy.cfg`, Entra ID by default). The file names no tenant, domain,
address or secret; the env does:

| Variable | What |
| --- | --- |
| `OAUTH2_PROXY_OIDC_ISSUER_URL` | Entra: `https://login.microsoftonline.com/<tenant id>/v2.0`; any OIDC provider: its issuer |
| `OAUTH2_PROXY_CLIENT_ID` | the app registration for the site («Design (design.example.com)») |
| `OAUTH2_PROXY_CLIENT_SECRET` | its client secret (it expires) |
| `OAUTH2_PROXY_COOKIE_SECRET` | 32 random bytes, base64 (`openssl rand -base64 32 \| tr -- '+/' '-_'`) |
| `OAUTH2_PROXY_REDIRECT_URL` | `https://design.example.com/oauth2/callback` |
| `OAUTH2_PROXY_PROVIDER_DISPLAY_NAME` | the company's name, on the sign-in button |
| `OAUTH2_PROXY_PROVIDER` | only without Entra: `google` (Google Workspace, no issuer URL) or `oidc` (any OpenID Connect provider) |
| `OAUTH2_PROXY_EMAIL_DOMAINS` | optional: the company's own domains, to let all of them in |

The first five are the ones the proxy cannot start without, `.github/env-required.json`; a Google
sign-in takes the issuer out of it. Who may sign in: the addresses in
`/etc/oauth2-proxy/emails.txt`, one per line, a file Dokploy mounts (never in the repo). Without it
the proxy does not start: closed, not open.

## Who uses it

| Consumer | Takes | Since |
| --- | --- | --- |
| *TODO(design-repo): the company's apps* | `theme.css`, `profil/`, `logo/` | — |

## Rules

- **No component code.** Every app in the company's name uses `@memento/ui`; the company is a
  theme over it. A part the apps need and the kit lacks is a release of `Memento-IT/design`,
  never a copy here. The site's demos and theme compose the kit's parts; they add none.
- **`profil/tokens.json` is the source** of the brand; `profil/tokens.css` is generated
  (`pnpm tokens`) and `test/tokens.spec.ts` fails when it is stale. The theme's three values
  (`brand`: hue, chroma, primary) come from `pnpm brand <main colour> --write`, never typed by
  hand: it keeps the kit's lightnesses, darkens a primary too light for white text and lowers the
  chroma where the dark theme needs it. `pnpm brand --check` must pass (a test runs it too).
  `brand.defaultMode` is the theme the apps and the site start in.
- **The logo is a file, as delivered**: never drawn, traced or typed. Missing variants (a mark
  alone, a white version) come from the company, not from a redraw. Every file is listed in
  `tokens.json` `logo`, which the site reads.
- **Fonts are committed only when their licence allows it**, with the licence file beside them.
  A licensed face is never committed: the profile names its family, the apps serve the files,
  and the site's build fetches them (README, «Fonts»).
- **Colours are the kit's tokens** in anything built (`bg-primary`, `text-link`; ESLint's `ui`
  block fails on a raw colour). The profile's palette (`--profil-*`) is for things outside the
  kit: mail, print, slides.
- **The site is written for people who make things in the company's name, and for developers**
  (`docs/WRITING.md`): the picture first, plain rules, code in a «For developers» fold. How each
  part of the kit is used is on the kit's site (https://design.mementoit.no), linked, not copied.
- **A push to `main` publishes the site**, once its full suite passed (`release.yml`); apps take
  the theme by tag (a release is a tag and the version in `package.json`).
- **The kit is pinned** (`@memento/ui` in `package.json`). Moving it re-runs the theme's checks
  against the new kit's `theme.css` (`pnpm brand --check`, `pnpm test`, `pnpm test:gates`); the
  release that moves it says so, since an app moves both pins together.

## Commands

```sh
pnpm brand '<main colour>' --write   # the theme for the company's colour, checked, into tokens.json
pnpm brand --check                   # the theme in tokens.json against the kit
pnpm tokens       # regenerate profil/tokens.css after editing tokens.json
pnpm check        # lint + typecheck + tests, before every commit
pnpm docs:dev     # the site, http://localhost:5393 (PORT=… for another port)
pnpm docs:build   # what the image build runs
pnpm test:gates   # after docs:build: axe on every page, light and dark, desktop and 390 px
```
