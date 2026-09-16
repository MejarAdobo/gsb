FROM oven/bun:alpine AS pruner
WORKDIR /app
ENV TURBO_TELEMETRY_DISABLED=1
RUN bun add -g turbo
COPY . .
RUN turbo prune api --docker

FROM oven/bun:alpine AS runner
WORKDIR /app

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock* ./

RUN bun install --production --no-cache

COPY --from=pruner /app/out/full/ .

CMD ["bun", "apps/api/src/index.ts"]
