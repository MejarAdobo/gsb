import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { stations } from "./station";

export const dailyData = p.pgTable("daily_data", {
  id: p.integer().primaryKey().generatedByDefaultAsIdentity(),
  stationId: p
    .varchar("station_id")
    .references(() => stations.id, { onDelete: "cascade" }),
  starStatus: p.varchar("star_status", { enum: ["gain", "loss", "maintain", "none"] }),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const dailyDataSelectSchema = createSelectSchema(dailyData);
export type DailyData = typeof dailyData.$inferSelect;
