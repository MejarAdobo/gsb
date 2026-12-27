import { db } from "@gsb/db/client";
import { ranking } from "@gsb/db/schema/ranking";
import { eq } from "drizzle-orm";

import type { RankedStation } from "@gsb/db/schema/ranking";

// Create a ranking, the id is the date as DDMMYYYY
export const createRanking = async (
  id: number,
  starRanking: RankedStation[],
  hotStreakRanking: RankedStation[],
  coldStreakRanking: RankedStation[],
) =>
  db
    .insert(ranking)
    .values({ id, starRanking, hotStreakRanking, coldStreakRanking })
    .returning();

// Delete a ranking
export const deleteRanking = async (id: number) =>
  db.delete(ranking).where(eq(ranking.id, id)).returning();

// Delete all rankings
export const deleteAllRankings = async () => db.delete(ranking).returning();
