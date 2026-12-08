FROM oven/bun:alpine AS pruner
WORKDIR /app
ENV TURBO_TELEMETRY_DISABLED=1
RUN bun add -g turbo
COPY . .
RUN turbo prune cron --docker

FROM oven/bun:alpine AS runner
WORKDIR /app

ENV FORCE_COLOR=1
ENV TZ=America/Vancouver

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock* ./

RUN bun install --production --no-cache

COPY --from=pruner /app/out/full/ .

CMD ["bun", "apps/cron/src/index.ts"]
