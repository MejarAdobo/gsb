import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { timestamps } from "../utils";
import { stations } from "./station";

export const stats = p.pgTable("stats", {
  id: p.integer().primaryKey().generatedByDefaultAsIdentity(),
  stationId: p.varchar().references(() => stations.id, { onDelete: "cascade" }),
  star: p.integer().default(0).notNull(),
  hotStreak: p.integer("hot_streak").default(0).notNull(),
  coldStreak: p.integer("cold_streak").default(0).notNull(),
  totalStars: p.integer("total_stars").default(0).notNull(),
  maxHotStreak: p.integer("max_hot_streak").default(0).notNull(),
  maxColdStreak: p.integer("max_cold_streak").default(0).notNull(),
  lastStarDate: p.date("last_star_date", { mode: "string" }),
  ...timestamps(),
});

export const statsSelectSchema = createSelectSchema(stats);
export type Stats = typeof stats.$inferSelect;
