# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Goldstarboard (GSB) is a leaderboard for personal weather stations on Weather Underground. WU gives a station a "gold star" when its data is accurate; GSB tracks who has a star each day and ranks stations by most stars, longest hot streak (consecutive days with a star) and longest cold streak (consecutive days without). Production: https://gsb.momoy.ca (web), https://api.momoy.ca (API and docs).

## Commands

Bun workspaces + Turborepo. Run from the repo root:

```sh
bun install
bun run dev                          # all apps (Turbo TUI)
bun run dev --filter=web             # one app: web | api | cron
bun run lint                         # oxlint, type-aware, whole repo (not run through Turbo)
bun run lint:fix
bun run check-types                  # all packages
bun run check-types --filter=cron    # one package
bun run build                        # only web has a build step; api and cron run from TypeScript source
docker compose up --build            # all three apps as deployed
```

There is no test suite. `.oxfmtrc.json` configures oxfmt (90 columns, sorted imports with type imports in a separate last group), but oxfmt is not a dependency.

Drizzle Kit has no package script; run it from `packages/db`, where its config and `.env` are. No migrations are committed.

Env files are per package (see each `.env.example`): `DB_URL` for `packages/db`, `api` and `cron`; `API_KEY` (weather.com) for `cron`; `PORT` and `HOST` for `api`. Running `cron` in dev writes to whatever database `DB_URL` points to.

## Architecture

```
weather.com API / wunderground.com HTML -> apps/cron -> Postgres -> apps/api -> apps/web
```

- **`packages/db`**: Drizzle client, tables, relations, plus the zod select schemas and row types derived from each table. New tables must be exported from `schema/index.ts`, which feeds both `relations.ts` and Drizzle Kit.
- **`packages/db-services`**: all database access, as `<entity>/queries.ts` and `<entity>/mutations.ts`. Apps import from here instead of using `db` directly. A new entity folder also needs an `exports` entry in its `package.json`. Update functions take long positional argument lists, so check the order.
- **`apps/cron`**: the only writer. `index.ts` holds the schedule; each task goes `fetch/` -> `parse/` -> db-services. Star status and weather come from the JSON API; online status is scraped from the dashboard HTML.
- **`apps/api`**: read-only Hono + zod-openapi. Each `routes/<entity>/` has `*Routes.ts` (OpenAPI definitions), `*Handlers.ts` and `index.ts` (wiring); routers are registered in the `routes` array in `src/index.ts`. Scalar docs are at `/`, the spec at `/doc`. Most routes need the `: RouteConfig` annotation, because the inferred type of a drizzle-derived schema fails with TS2883. It hides handler type mismatches, so make sure `params` match the column type: `z.coerce.number().int()` for row ids, `z.string()` for station ids.
- **`apps/web`**: SvelteKit 3 (adapter-node), Svelte 5 with runes forced on, `#lib` alias instead of `$lib`. It gets data over HTTP from the API, with the production URL hardcoded in `routes/+page.ts`, so local dev reads production data. Import only types from `@gsb/db`. Global styles live in `routes/layout.css`. HTML comments at the bottom of pages are the author's to-do lists; keep them.

### Data model

- `stations.id` is the WU station ID. `stats` and `weather_data` are one-to-one with stations and share that ID. `createStation` inserts all three rows; the stats and weather tasks only update rows that already exist.
- `stats` streaks: `current*Streak` is the ongoing streak, `annualMax*Streak` the longest this year (a streak carried over from last year only counts its days since Jan 1), `allTime*Streak` the longest ever. Stars: `annualStars` for the year, `totalStars` forever.
- `daily_data` has one row per station per day, with `starStatus` as a transition from the previous row: `gain`, `maintain`, `loss`, `none`.
- `ranking.id` is the date as a `DDMMYYYY` integer (no leading zero), so it does not sort chronologically.
- Ranking uses competition ranking (ties share a rank: 1, 1, 3). The logic is duplicated in `apps/cron/src/utils/rankStation.ts` and `apps/web/src/routes/+page.ts`.

### Cron ordering and time zones

Daily data is created at 23:40 and stats update at 23:45; neither reads the other's output. `lastStarDate` is the last local day with a star, so it is today's date while a station has one. The daily ranking is created at 23:50 from `totalStars`, `currentHotStreak` and `currentColdStreak` (the web leaderboard still ranks by the all-time streaks), with `status` comparing each station to the most recent row (sorted by `createdAt`, since `id` is not chronological). Awards are granted on Dec 31 at 23:55, after that day's stats update. Awards rank by `annualStars`, `annualMaxHotStreak` and `annualMaxColdStreak`, stored with `awardType` `star`, `maxHotStreak` and `maxColdStreak`. On Jan 1 only the `annual*` columns reset (including `annualStars`). `awardType` values are category names, not `stats` columns.

`Bun.cron` and the date code in the tasks use the system's local time zone. The cron Dockerfile sets no `TZ`, so in Docker that is UTC (23:45 UTC is 16:45 in Vancouver); running cron locally uses your machine's time zone.

## Conventions

- File names are camelCase or PascalCase (enforced by oxlint).
- In api, cron and packages, `noPropertyAccessFromIndexSignature` is on: write `process.env["DB_URL"]`, not `process.env.DB_URL`.
- Drizzle queries are lazy: they only execute when awaited or returned to a caller that awaits them.
