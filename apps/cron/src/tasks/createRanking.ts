import { createRanking } from "@gsb/db-services/ranking/mutations";
import { getLatestRanking } from "@gsb/db-services/ranking/queries";
import { getAllStats } from "@gsb/db-services/stat/queries";
import { logger } from "../utils/logger";
import { rankStations } from "../utils/rankStation";

import type { Metric } from "../utils/rankStation";
import type { NewRanking, RankedStation } from "@gsb/db/schema/ranking";
import type { Stat } from "@gsb/db/schema/stat";

type RankingColumn = Exclude<keyof NewRanking, "id">;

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

    const rank = (metric: Metric, column: RankingColumn) =>
      makeRanking(stats, metric, previousRanking?.[column]);

    await createRanking({
      id,
      starRanking: await rank("totalStars", "starRanking"),
      hotStreakRanking: await rank("currentHotStreak", "hotStreakRanking"),
      coldStreakRanking: await rank("currentColdStreak", "coldStreakRanking"),
      annualStarRanking: await rank("annualStars", "annualStarRanking"),
      allTimeHotStreakRanking: await rank("allTimeHotStreak", "allTimeHotStreakRanking"),
      allTimeColdStreakRanking: await rank("allTimeColdStreak", "allTimeColdStreakRanking"),
    });
    logger.info(`Created ranking ${id} for ${stats.length} stations`);
  } catch (error) {
    throw new Error("Failed to create ranking", { cause: error });
  }
};
