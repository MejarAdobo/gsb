import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { timestamps } from "../utils";
import { stations } from "./station";

export const awards = p.pgTable("awards", {
  id: p.integer().primaryKey().generatedByDefaultAsIdentity(),
  stationId: p.varchar().references(() => stations.id, { onDelete: "cascade" }),
  year: p
    .integer()
    .notNull()
    .default(sql`EXTRACT(YEAR FROM CURRENT_DATE)::integer`),
  rank: p.integer().notNull(),
  score: p.integer().notNull(),
  ...timestamps(),
});

export const awardSelectSchema = createSelectSchema(awards);
export type Award = typeof awards.$inferSelect;
