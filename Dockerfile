# The design site (docs/): VitePress builds it, oauth2-proxy serves it behind a sign-in, as
# memento-design and aadalen-design do. One container, no nginx: oauth2-proxy serves the static
# files itself (deploy/oauth2-proxy.cfg). Dokploy builds this from main on every push.
#
# A licensed face is not in the repository. When the company has one, a stage before the build
# copies its files in from where the company keeps them (aadalen-design's FONTS_IMAGE: a private
# image named by a Dokploy build argument), into a folder .gitignore refuses.
FROM node:26.12.1-alpine AS build
WORKDIR /app
RUN npm install -g "pnpm@12.16.1"
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm docs:build

FROM quay.io/oauth2-proxy/oauth2-proxy:v7.15.6 AS runtime
COPY --from=build /app/docs/.vitepress/dist /srv/design
COPY deploy/oauth2-proxy.cfg /etc/oauth2-proxy.cfg
EXPOSE 4180
CMD ["--config=/etc/oauth2-proxy.cfg"]
