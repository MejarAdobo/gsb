import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { timestamps } from "../utils";

export const stations = p.pgTable("stations", {
  id: p.varchar({ length: 25 }).primaryKey(),
  name: p.varchar({ length: 255 }).notNull(),
  status: p.boolean().notNull(),
  ...timestamps(),
});

export const stationSelectSchema = createSelectSchema(stations);
export type Station = typeof stations.$inferSelect;
