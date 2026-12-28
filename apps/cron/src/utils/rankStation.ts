import type { Stat } from "@gsb/db/schema/stat";

export type Metric =
  | "totalStars"
  | "annualStars"
  | "currentHotStreak"
  | "currentColdStreak"
  | "allTimeHotStreak"
  | "allTimeColdStreak"
  | "annualMaxHotStreak"
  | "annualMaxColdStreak";

export const rankStations = async (stats: Stat[], metric: Metric) => {
  const sortedStats = [...stats].toSorted((a, b) => b[metric] - a[metric]);
  let rank = 1;

  return sortedStats.map((stat, index) => {
    if (index > 0 && stat[metric] !== sortedStats[index - 1]![metric]) rank = index + 1;
    return Object.assign({}, stat, { rank });
  });
};
