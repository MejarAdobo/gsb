import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";

export const stations = p.pgTable("stations", {
  id: p.varchar({ length: 25 }).primaryKey(),
  name: p.varchar({ length: 255 }).notNull(),
  starStatus: p.boolean("star_status").notNull(),
  isOnline: p.boolean("is_online").notNull().default(false),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const stationSelectSchema = createSelectSchema(stations);
export type Station = typeof stations.$inferSelect;
