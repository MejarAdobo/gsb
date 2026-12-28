# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Goldstarboard (GSB) is a leaderboard for personal weather stations on Weather Underground, which gives a station a "gold star" when its data is accurate. GSB tracks who has a star each day, and ranks stations by stars, hot streak (days in a row with a star) and cold streak (days in a row without).

## Commands

Bun workspaces + Turborepo. Run from the repo root:

```sh
bun run dev --filter=web             # web | api | cron, or no filter for all
bun run lint                         # oxlint, whole repo
bun run check-types                  # add --filter=<package> for one
bun run build                        # only web has a build step
docker compose up --build            # all three apps as deployed
```

There is no test suite. Run Drizzle Kit from `packages/db`; no migrations are committed. Push new columns to the database before deploying `api` or `cron`, or their queries will fail.

Each app and `packages/db` has its own `.env` (see `.env.example`). There is only one database, and it is the live one: running `cron` locally writes to it.

## Architecture

```
Weather Underground -> apps/cron -> Postgres -> apps/api -> apps/web
```

- **`packages/db`**: Drizzle client, tables, relations, zod schemas and row types. Export new tables from `schema/index.ts`.
- **`packages/db-services`**: all queries and mutations, one folder per entity. Apps use these instead of `db`. A new folder needs an `exports` entry in `package.json`. `updateStat` and `updateWeatherData` take long positional argument lists, so check the order.
- **`apps/cron`**: the only writer. `src/index.ts` holds the schedule.
- **`apps/api`**: read-only Hono + zod-openapi, with docs at `/`. Keep the `: RouteConfig` annotation where it is used; removing it fails with TS2883. It also hides type mismatches, so check `params` by hand: `z.coerce.number().int()` for row ids, `z.string()` for station ids.
- **`apps/web`**: SvelteKit with Svelte 5 runes and `#lib` instead of `$lib`. The production API URL is hardcoded in `routes/+page.ts`. Import only types from `@gsb/db`. The HTML comments at the bottom of pages are the author's to-do lists; keep them.
  - All styles are in `routes/layout.css`, using its variables for colours, spacing and fonts.
  - A leaderboard's `metric` is a `stats` column name. Its icon and colour come from how the name ends (`Stars`, `HotStreak`, `ColdStreak`). `routes/+page.ts` pairs each metric with its `ranking` column for the up and down arrows.
  - Phones are `width < 40rem`, repeated in each media query. The phone menu is a fixed element inside `.nav`, so do not put `transform`, `filter` or `backdrop-filter` on `.nav`.

### Data model

- `stats` and `weather_data` have one row per station and share its ID. Cron only updates rows that already exist; `createStation` inserts all three.
- `stats` streaks: `current*` is ongoing, `annualMax*` is the longest this year (counting only days since Jan 1), `allTime*` is the longest ever. The `annual*` columns reset on Jan 1.
- `daily_data.starStatus` is the change from the previous row: `gain`, `maintain`, `loss` or `none`.
- `ranking` has one column per leaderboard. `hotStreakRanking` and `coldStreakRanking` use the `current*` streaks; the all-time ones are `allTime*Ranking`.
- `ranking.id` is the date as a `DDMMYYYY` integer, so sort by `createdAt` instead. `status` compares a station's rank with the latest saved ranking.
- `awards.awardType` values are category names, not `stats` columns. Awards use the `annual*` values.
- Ties share a rank (1, 1, 3). The logic is duplicated in cron's `rankStation.ts` and web's `routes/+page.ts`.

### Nightly order

Daily data (23:40), stats (23:45), ranking (23:50), then awards (23:55, Dec 31 only). Ranking and awards read `stats`, so they must run after it.

## Conventions

- File names are camelCase or PascalCase (enforced by oxlint).
- Outside `apps/web`, write `process.env["DB_URL"]`, not `process.env.DB_URL`.
- Drizzle queries only run when awaited or returned to a caller that awaits them.
