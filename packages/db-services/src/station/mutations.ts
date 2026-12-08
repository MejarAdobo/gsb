import { db } from "@gsb/db/client";
import { stats } from "@gsb/db/schema/stat";
import { stations } from "@gsb/db/schema/station";
import { eq } from "drizzle-orm";

// Create a station
export const createStation = async (
  id: string,
  name: string,
  starStatus: boolean,
  isOnline: boolean,
) => {
  await db.transaction(async (tx) => {
    await tx.insert(stations).values({
      id,
      name,
      starStatus,
      isOnline,
    });

    await tx.insert(stats).values({ id });
  });
};

// Update a station
export const updateStation = async (
  id: string,
  name: string,
  starStatus: boolean,
  isOnline: boolean,
) =>
  db
    .update(stations)
    .set({ name, starStatus, isOnline })
    .where(eq(stations.id, id))
    .returning();

// Delete a station
export const deleteStation = async (id: string) =>
  db.delete(stations).where(eq(stations.id, id)).returning();

// Delete all stations
export const deleteAllStations = async () => db.delete(stations).returning();
