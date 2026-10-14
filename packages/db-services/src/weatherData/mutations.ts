import { db } from "@gsb/db/client";
import { weatherData } from "@gsb/db/schema/weatherData";
import { eq } from "drizzle-orm";

// Create weather data
export const createWeatherData = async (id: string) =>
  db.insert(weatherData).values({ id }).returning();

// Update weather data
export const updateWeatherData = async (
  id: string,
  temp: number | null,
  humidity: number | null,
  heatIndex: number | null,
  dewPoint: number | null,
  windSpeed: number | null,
  windChill: number | null,
  windGust: number | null,
  windDir: number | null,
  pressure: number | null,
  precipRate: number | null,
  precipAccum: number | null,
  uv: number | null,
) =>
  db
    .update(weatherData)
    .set({
      temp,
      humidity,
      heatIndex,
      dewPoint,
      windSpeed,
      windChill,
      windGust,
      windDir,
      pressure,
      precipRate,
      precipAccum,
      uv,
    })
    .where(eq(weatherData.id, id))
    .returning();

// Delete a weather data
export const deleteWeatherData = async (id: string) =>
  db.delete(weatherData).where(eq(weatherData.id, id)).returning();

// Delete all weather data
export const deleteAllWeatherData = async () => db.delete(weatherData).returning();
