import type { Stat } from "@gsb/db/schema/stat";

export const rankStations = async (
  stats: Stat[],
  metric: "star" | "maxHotStreak" | "maxColdStreak",
) => {
  const sortedStats = [...stats].toSorted((a, b) => b[metric] - a[metric]);
  const equalStats = sortedStats.every(
    (stat) => stat[metric] === sortedStats[0]![metric],
  );

  if (equalStats) {
    return sortedStats
      .toSorted((a, b) => a.id.localeCompare(b.id))
      .map((stat) => Object.assign({}, stat, { rank: 1 }));
  }

  return sortedStats.map((stat, index) => Object.assign({}, stat, { rank: index + 1 }));
};
