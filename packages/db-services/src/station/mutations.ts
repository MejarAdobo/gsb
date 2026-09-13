import { db } from "@gsb/db/client";
import { stations } from "@gsb/db/schema/station";
import { eq } from "drizzle-orm";

// Create a station
export const createStation = async (id: string, name: string, status: boolean) => db.insert(stations).values({
  id,
  name,
  status,
}).returning();

// Delete a station
export const deleteStation = async (id: string) => db.delete(stations).where(eq(stations.id, id)).returning();

// Delete all stations
export const deleteAllStations = async () => db.delete(stations).returning();
