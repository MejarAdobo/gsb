import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-orm/zod";
import { stations } from "./station";

export const weatherData = p.pgTable("weather_data", {
  id: p
    .varchar()
    .primaryKey()
    .references(() => stations.id, { onDelete: "cascade" }),
  temp: p.real("temp"),
  humidity: p.real("humidity"),
  heatIndex: p.real("heat_index"),
  dewPoint: p.real("dew_point"),
  windSpeed: p.real("wind_speed"),
  windChill: p.real("wind_chill"),
  windGust: p.real("wind_gust"),
  windDir: p.real("wind_dir"),
  pressure: p.real("pressure"),
  precipRate: p.real("precip_rate"),
  precipAccum: p.real("precip_accum"),
  uv: p.real("uv"),
  createdAt: p
    .timestamp("created_at", { mode: "string" })
    .notNull()
    .default(sql`now()`),
});

export const weatherDataSelectSchema = createSelectSchema(weatherData);
export type WeatherData = typeof weatherData.$inferSelect;
