FROM oven/bun:alpine AS pruner
WORKDIR /app
ENV TURBO_TELEMETRY_DISABLED=1
RUN bun add -g turbo@2.11.17
COPY . .
RUN turbo prune cron --docker

FROM oven/bun:alpine AS runner
WORKDIR /app

ENV FORCE_COLOR=1

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock* ./

# Keep the downloaded packages between builds
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --production

COPY --from=pruner /app/out/full/ .

CMD ["bun", "apps/cron/src/index.ts"]
