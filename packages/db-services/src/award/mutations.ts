import { db } from "@gsb/db/client";
import { awards } from "@gsb/db/schema/award";
import { eq } from "drizzle-orm";

// Create an award
export const createAward = async (
  stationId: string,
  awardType: "star" | "maxHotStreak" | "maxColdStreak",
  year: number,
  rank: number,
  score: number,
) =>
  db
    .insert(awards)
    .values({
      stationId,
      awardType,
      year,
      rank,
      score,
    })
    .returning();

// Delete an award
export const deleteAward = async (id: number) =>
  db.delete(awards).where(eq(awards.id, id)).returning();

// Deleta all award of this station
export const deleteStationAwards = async (stationId: string) =>
  db.delete(awards).where(eq(awards.stationId, stationId)).returning();

// Delete all awards
export const deleteAllAwards = async () => db.delete(awards).returning();
