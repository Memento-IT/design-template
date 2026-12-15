# The design site (docs/): VitePress builds it, oauth2-proxy serves it behind a sign-in. One
# container, no nginx: oauth2-proxy serves the static files itself (deploy/oauth2-proxy.cfg).
# GitHub Actions builds this after the full suite and pushes it to GHCR (.github/workflows/
# release.yml); Dokploy only pulls the image, never builds it (the handbook's deploy.md).
#
# A licensed face is not in the repository. When the company has one, a stage before the build
# copies its files in from where the company keeps them (aadalen-design's FONTS_IMAGE: a private
# image named by a build argument, which release.yml passes to publish-image.yml as `build-args`),
# into a folder .gitignore refuses.
FROM node:26.12.1-alpine AS build
WORKDIR /app
RUN npm install -g "pnpm@12.16.1"
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm docs:build

# The Alpine build of the same release: the default one is distroless, with nothing to run a health
# check with. It starts as root, so the user is set back to the distroless one's.
FROM quay.io/oauth2-proxy/oauth2-proxy:v7.15.6-alpine AS runtime
COPY --from=build /app/docs/.vitepress/dist /srv/design
COPY deploy/oauth2-proxy.cfg /etc/oauth2-proxy.cfg
USER 65532:65532
EXPOSE 4180
# Swarm keeps the old container serving until the new one answers (deploy.md, «Redeploying
# without downtime»). /ping is oauth2-proxy's own, answered before any sign-in.
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:4180/ping || exit 1
CMD ["--config=/etc/oauth2-proxy.cfg"]
