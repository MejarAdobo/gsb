import { createAward } from "@gsb/db-services/award/mutations";
import { getAllStats } from "@gsb/db-services/stat/queries";
import { logger } from "../utils/logger";
import { rankStations } from "../utils/rankStation";

import type { Stat } from "@gsb/db/schema/stat";

type StatWithRank = Stat & { rank: number };

const grantAward = async (
  stat: StatWithRank,
  metric: "star" | "maxHotStreak" | "maxColdStreak",
) => {
  const currentYear: number = new Date().getFullYear();

  let score = 0;

  if (metric === "star") {
    score = stat.annualStars;
  } else if (metric === "maxHotStreak") {
    score = stat.annualMaxHotStreak;
  } else if (metric === "maxColdStreak") {
    score = stat.annualMaxColdStreak;
  }

  await createAward(stat.id, metric, currentYear, stat.rank, score);
  logger.info(
    `Granting award for station ${stat.id}, category ${metric}, rank ${stat.rank}, score ${score}`,
  );
};

export const grantAwards = async () => {
  const stats: Stat[] = await getAllStats();

  const [starStats, hotStreakStats, coldStreakStats] = await Promise.all([
    rankStations(stats, "annualStars"),
    rankStations(stats, "annualMaxHotStreak"),
    rankStations(stats, "annualMaxColdStreak"),
  ]);

  const statGroups = [
    { rankedStats: starStats, metric: "star" },
    { rankedStats: hotStreakStats, metric: "maxHotStreak" },
    { rankedStats: coldStreakStats, metric: "maxColdStreak" },
  ] as const;

  const promises: Promise<unknown>[] = [];

  for (const { rankedStats, metric } of statGroups) {
    for (const stat of rankedStats) {
      if (stat.rank > 3) break;
      promises.push(grantAward(stat, metric));
    }
  }

  await Promise.all(promises);
};
