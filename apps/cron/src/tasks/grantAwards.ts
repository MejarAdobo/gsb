import { createAward } from "@gsb/db-services/award/mutations";
import { getAllStats } from "@gsb/db-services/stat/queries";
import { rankStations } from "../utils/rankStation";

import type { Stat } from "@gsb/db/schema/stat";

type StatWithRank = Stat & { rank: number };

const grantAward = async (
  stat: StatWithRank,
  metric: "star" | "hotStreak" | "coldStreak",
) => {
  const currentYear = new Date().getFullYear();

  let score = 0;

  if (metric === "star") {
    score = stat.star;
  } else if (metric === "hotStreak") {
    score = stat.hotStreak;
  } else if (metric === "coldStreak") {
    score = stat.coldStreak;
  }

  await createAward(stat.id, currentYear, stat.rank, score);
};

export const grantAwards = async () => {
  const stats = await getAllStats();

  const [starStats, hotStreakStats, coldStreakStats] = await Promise.all([
    rankStations(stats, "star"),
    rankStations(stats, "hotStreak"),
    rankStations(stats, "coldStreak"),
  ]);

  const statGroups = [
    { rankedStats: starStats, metric: "star" },
    { rankedStats: hotStreakStats, metric: "hotStreak" },
    { rankedStats: coldStreakStats, metric: "coldStreak" },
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
