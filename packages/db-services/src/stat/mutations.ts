import { db } from "@gsb/db/client";
import { stats } from "@gsb/db/schema/stat";
import { eq } from "drizzle-orm";

// Create a stat
export const createStat = async (id: string) =>
  db
    .insert(stats)
    .values({
      id,
    })
    .returning();

// Update a stat
export const updateStat = async (
  id: string,
  star: number,
  hotStreak: number,
  coldStreak: number,
  totalStars: number,
  maxHotStreak: number,
  maxColdStreak: number,
  annualMaxHotStreak: number,
  annualMaxColdStreak: number,
  lastStarDate: string | null,
) =>
  db
    .update(stats)
    .set({
      star,
      hotStreak,
      coldStreak,
      totalStars,
      maxHotStreak,
      maxColdStreak,
      annualMaxHotStreak,
      annualMaxColdStreak,
      lastStarDate,
    })
    .where(eq(stats.id, id))
    .returning();

// Delete a stat
export const deleteStat = async (id: string) =>
  db.delete(stats).where(eq(stats.id, id)).returning();

// Delete all stats
export const deleteAllStats = async () => db.delete(stats).returning();
