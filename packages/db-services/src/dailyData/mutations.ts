import { db } from "@gsb/db/client";
import { dailyData } from "@gsb/db/schema/dailyData";
import { eq } from "drizzle-orm";

import type { DailyData } from "@gsb/db/schema/dailyData";

// Create daily data
export const createDailyData = async (
  stationId: string,
  starStatus: DailyData["starStatus"],
) => db.insert(dailyData).values({ stationId, starStatus }).returning();

// Delete daily data
export const deleteDailyData = async (id: number) =>
  db.delete(dailyData).where(eq(dailyData.id, id)).returning();

// Delete all daily data of this station
export const deleteStationDailyData = async (stationId: string) =>
  db.delete(dailyData).where(eq(dailyData.stationId, stationId)).returning();

// Delete all daily data
export const deleteAllDailyData = async () => db.delete(dailyData).returning();
