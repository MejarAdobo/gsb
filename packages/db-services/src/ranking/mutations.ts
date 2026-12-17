import { db } from "@gsb/db/client";
import { ranking } from "@gsb/db/schema/ranking";
import { eq } from "drizzle-orm";

import type { RankedStation } from "@gsb/db/schema/ranking";

export const createRanking = async (
  starRanking: RankedStation[],
  hotStreakRanking: RankedStation[],
  coldStreakRanking: RankedStation[],
) => {
  db.insert(ranking)
    .values({ starRanking, hotStreakRanking, coldStreakRanking })
    .returning();
};

export const deleteRanking = async (id: number) => {
  db.delete(ranking).where(eq(ranking.id, id)).returning();
};

export const deleteAllRankings = async () => {
  db.delete(ranking).returning();
};
