# The design site (docs/): VitePress builds it; one of the two stages below serves it, as the
# company chose who may see it (CLAUDE.md, «Deploy»), and release.yml names that stage
# (`target`). A company's repo keeps the stage it uses and deletes the other, with its file in
# deploy/. GitHub Actions builds this after the full suite and pushes it to GHCR
# (.github/workflows/release.yml); Dokploy only pulls the image, never builds it (the handbook's
# deploy.md).
#
# A licensed face is not in the repository. When the company has one, a stage before the build
# copies its files in from where the company keeps them (aadalen-design's FONTS_IMAGE: a private
# image named by a build argument, which release.yml passes to publish-image.yml as `build-args`),
# into a folder .gitignore refuses.
FROM node:26.12.1-alpine AS build
WORKDIR /app
RUN npm install -g "pnpm@12.16.1"
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# --trust-lockfile: the suite checks this lockfile against minimumReleaseAge in the same run, and
# nothing publishes unless it passed.
RUN pnpm install --frozen-lockfile --trust-lockfile
COPY . .
RUN pnpm docs:build

# Anyone may see the site: nginx serves the files (deploy/nginx.conf), port 80. No env.
FROM nginx:1-alpine AS public
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/docs/.vitepress/dist /usr/share/nginx/html
EXPOSE 80
# Swarm keeps the old container serving until the new one answers (deploy.md, «Redeploying
# without downtime»). 127.0.0.1, not localhost: nginx listens on IPv4 only. Checked every 2 s while
# it starts, so it takes traffic as soon as it answers (Docker Engine 25+; older ones ignore it).
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --start-interval=2s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

# Only the company's people: oauth2-proxy signs them in and serves the files itself, one
# container, no nginx (deploy/oauth2-proxy.cfg), port 4180. The Alpine build of the same release:
# the default one is distroless, with nothing to run a health check with. It starts as root, so
# the user is set back to the distroless one's. Last, so a build without a target is the closed
# one.
FROM quay.io/oauth2-proxy/oauth2-proxy:v7.15.6-alpine AS signed-in
COPY --from=build /app/docs/.vitepress/dist /srv/design
COPY deploy/oauth2-proxy.cfg /etc/oauth2-proxy.cfg
USER 65532:65532
EXPOSE 4180
# /ping is oauth2-proxy's own, answered before any sign-in. Every 2 s while it starts, as above.
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --start-interval=2s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:4180/ping || exit 1
CMD ["--config=/etc/oauth2-proxy.cfg"]
