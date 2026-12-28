FROM oven/bun:alpine AS pruner
WORKDIR /app
ENV TURBO_TELEMETRY_DISABLED=1
RUN bun add -g turbo@2.11.17
COPY . .
RUN turbo prune web --docker

FROM oven/bun:alpine AS builder
WORKDIR /app

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock* ./

# Keep the downloaded packages between builds
RUN --mount=type=cache,target=/root/.bun/install/cache bun install

COPY --from=pruner /app/out/full/ .

RUN bun run build

# Only the built site goes in the final image
FROM oven/bun:alpine AS runner
WORKDIR /app

COPY --from=builder /app/apps/web/build ./apps/web/build

CMD ["bun", "apps/web/build"]
