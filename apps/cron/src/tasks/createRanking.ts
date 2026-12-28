import { createRanking } from "@gsb/db-services/ranking/mutations";
import { getLatestRanking } from "@gsb/db-services/ranking/queries";
import { getAllStats } from "@gsb/db-services/stat/queries";
import { logger } from "../utils/logger";
import { rankStations } from "../utils/rankStation";

import type { RankedStation } from "@gsb/db/schema/ranking";
import type { Stat } from "@gsb/db/schema/stat";

type Metric =
  | "totalStars"
  | "currentHotStreak"
  | "currentColdStreak"
  | "annualStars"
  | "allTimeHotStreak"
  | "allTimeColdStreak";

// The ranking id is the date as DDMMYYYY
const toId = (date: Date) =>
  Number(
    String(date.getDate()).padStart(2, "0") +
      String(date.getMonth() + 1).padStart(2, "0") +
      date.getFullYear(),
  );

const getStatus = (rank: number, previousRank: number): RankedStation["status"] => {
  if (rank < previousRank) return "up";
  if (rank > previousRank) return "down";
  return "maintain";
};

// Rank the stations and compare each one to its previous rank
const makeRanking = async (
  stats: Stat[],
  metric: Metric,
  previousRanking: RankedStation[] | null | undefined,
): Promise<RankedStation[]> => {
  const rankedStats = await rankStations(stats, metric);

  return rankedStats.map(({ id, rank }) => {
    const previous = previousRanking?.find(({ station }) => station === id);
    // A station with no previous rank counts as maintain
    return { station: id, rank, status: getStatus(rank, previous?.rank ?? rank) };
  });
};

export const createDailyRanking = async () => {
  try {
    const id = toId(new Date());
    const [stats, previousRanking] = await Promise.all([
      getAllStats(),
      getLatestRanking(),
    ]);

    const [
      starRanking,
      hotStreakRanking,
      coldStreakRanking,
      annualStarRanking,
      allTimeHotStreakRanking,
      allTimeColdStreakRanking,
    ] = await Promise.all([
      makeRanking(stats, "totalStars", previousRanking?.starRanking),
      makeRanking(stats, "currentHotStreak", previousRanking?.hotStreakRanking),
      makeRanking(stats, "currentColdStreak", previousRanking?.coldStreakRanking),
      makeRanking(stats, "annualStars", previousRanking?.annualStarRanking),
      makeRanking(stats, "allTimeHotStreak", previousRanking?.allTimeHotStreakRanking),
      makeRanking(stats, "allTimeColdStreak", previousRanking?.allTimeColdStreakRanking),
    ]);

    await createRanking({
      id,
      starRanking,
      hotStreakRanking,
      coldStreakRanking,
      annualStarRanking,
      allTimeHotStreakRanking,
      allTimeColdStreakRanking,
    });
    logger.info(`Created ranking ${id} for ${stats.length} stations`);
  } catch (error) {
    throw new Error("Failed to create ranking", { cause: error });
  }
};
