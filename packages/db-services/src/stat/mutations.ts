import { db } from "@gsb/db/client";
import { stats } from "@gsb/db/schema/stat";
import { eq } from "drizzle-orm";

// Create a station
export const createStation = async (stationId: string) => db.insert(stats).values({
  stationId,
}).returning();

// Delete a station
export const deleteStation = async (id: number) => db.delete(stats).where(eq(stats.id, id)).returning();

// Delete all stations
export const deleteAllStations = async () => db.delete(stats).returning();
