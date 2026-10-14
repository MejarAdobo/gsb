import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  dailyData: {
    station: r.one.stations({
      from: r.dailyData.stationId,
      to: r.stations.id,
    }),
  },
  awards: {
    station: r.one.stations({
      from: r.awards.stationId,
      to: r.stations.id,
    }),
  },
  weatherData: {
    station: r.one.stations({
      from: r.weatherData.id,
      to: r.stations.id,
    }),
  },
  stations: {
    stat: r.one.stats({
      from: r.stations.id,
      to: r.stats.id,
    }),
    dailyData: r.many.dailyData({
      from: r.stations.id,
      to: r.dailyData.stationId,
    }),
    awards: r.many.awards({
      from: r.stations.id,
      to: r.awards.stationId,
    }),
    weatherData: r.one.weatherData({
      from: r.stations.id,
      to: r.weatherData.id,
    }),
  },
}));
