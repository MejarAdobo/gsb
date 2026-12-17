import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";

type RankedStation = {
  station: string;
  rank: number;
  status: "up" | "maintain" | "down";
};

export const ranking = p.pgTable("ranking", {
  id: p
    .integer()
    .primaryKey()
    .default(sql`to_char(current_date, 'DDMMYYYY')::integer`),
  starRanking: p.jsonb("star_ranking").$type<RankedStation[]>(),
  hotStreakRanking: p.jsonb("hot_streak_ranking").$type<RankedStation[]>(),
  coldStreakRanking: p.jsonb("cold_streak_ranking").$type<RankedStation[]>(),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const rankingDataSelectSchema = createSelectSchema(ranking);
export type RankingData = typeof ranking.$inferSelect;
