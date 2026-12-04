FROM oven/bun:alpine AS pruner
WORKDIR /app
ENV TURBO_TELEMETRY_DISABLED=1
RUN bun add -g turbo
COPY . .
RUN turbo prune web --docker

FROM oven/bun:alpine AS runner
WORKDIR /app

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock* ./

RUN bun install --no-cache

COPY --from=pruner /app/out/full/ .

RUN bun run build

RUN bun add -g serve

ENV PORT=3400
ENV HOST=0.0.0.0

CMD ["bun", "apps/web/build"]
