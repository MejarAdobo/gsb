import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { timestamps } from "../utils";
import { stations } from "./station";

export const dailyData = p.pgTable("daily_data", {
  id: p.integer().primaryKey().generatedByDefaultAsIdentity(),
  stationId: p.varchar().references(() => stations.id, { onDelete: "cascade" }),
  starStatus: p.varchar("star_status", { enum: ["gain", "loss", "maintain", "none"] }),
  ...timestamps(),
});

export const dailyDataSelectSchema = createSelectSchema(dailyData);
export type DailyData = typeof dailyData.$inferSelect;
