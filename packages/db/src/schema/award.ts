import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { stations } from "./station";

export const awards = p.pgTable("awards", {
  id: p.integer().primaryKey().generatedByDefaultAsIdentity(),
  stationId: p
    .varchar("station_id")
    .references(() => stations.id, { onDelete: "cascade" }),
  year: p
    .integer()
    .notNull()
    .default(sql`EXTRACT(YEAR FROM CURRENT_DATE)::integer`),
  awardType: p
    .varchar("award_type", {
      enum: ["star", "maxHotStreak", "maxColdStreak"],
    })
    .notNull(),
  rank: p.integer().notNull(),
  score: p.integer().notNull(),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const awardSelectSchema = createSelectSchema(awards);
export type Award = typeof awards.$inferSelect;
