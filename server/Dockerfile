FROM node:24-slim AS base
ENV PNPM_HOME="/pnpm" \
    PATH="${PNPM_HOME}:${PATH}"
RUN corepack enable
WORKDIR /app

# --- Production deps only ---
FROM base AS prod-deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

# --- Build (dev deps + compile) ---
FROM base AS build
ENV NODE_ENV=development
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

# --- Runtime (final image) ---
FROM node:24-slim AS runner
ENV NODE_ENV=production
WORKDIR /app
USER node

COPY --chown=node:node --from=prod-deps  /app/node_modules   ./node_modules
COPY --chown=node:node --from=build      /app/dist           ./dist
COPY --chown=node:node                   package.json        ./package.json
COPY --chown=node:node --from=build      /app/public         ./public

EXPOSE 8080
ENV PORT=8080
CMD ["node","dist/index.js"]
