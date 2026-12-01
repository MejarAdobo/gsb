import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { stations } from "./station";

export const stats = p.pgTable("stats", {
  id: p
    .varchar()
    .primaryKey()
    .references(() => stations.id, { onDelete: "cascade" }),
  star: p.integer().default(0).notNull(),
  hotStreak: p.integer("hot_streak").default(0).notNull(),
  coldStreak: p.integer("cold_streak").default(0).notNull(),
  totalStars: p.integer("total_stars").default(0).notNull(),
  maxHotStreak: p.integer("max_hot_streak").default(0).notNull(),
  maxColdStreak: p.integer("max_cold_streak").default(0).notNull(),
  annualMaxHotStreak: p.integer("annual_max_hot_streak").default(0).notNull(),
  annualMaxColdStreak: p.integer("annual_max_cold_streak").default(0).notNull(),
  lastStarDate: p.date("last_star_date", { mode: "string" }),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const statsSelectSchema = createSelectSchema(stats);
export type Stat = typeof stats.$inferSelect;
