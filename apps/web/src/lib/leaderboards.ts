import type { RankedStation, RankingData } from "@gsb/db/schema/ranking";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

// Every leaderboard in the order it shows on the page:
// - metric is the stats column it ranks by
// - ranking is the ranking column with its up and down arrows
// - kind picks its icon and colour
export const leaderboards = [
  {
    title: "Total Stars",
    metric: "totalStars",
    ranking: "starRanking",
    kind: "star",
  },
  {
    title: "Current Hot Streak",
    metric: "currentHotStreak",
    ranking: "hotStreakRanking",
    kind: "hot",
  },
  {
    title: "Current Cold Streak",
    metric: "currentColdStreak",
    ranking: "coldStreakRanking",
    kind: "cold",
  },
  {
    title: "Stars This Year",
    metric: "annualStars",
    ranking: "annualStarRanking",
    kind: "star",
  },
  {
    title: "Longest Hot Streak",
    metric: "allTimeHotStreak",
    ranking: "allTimeHotStreakRanking",
    kind: "hot",
  },
  {
    title: "Longest Cold Streak",
    metric: "allTimeColdStreak",
    ranking: "allTimeColdStreakRanking",
    kind: "cold",
  },
] as const satisfies {
  title: string;
  metric: keyof Stat;
  ranking: keyof RankingData;
  kind: "star" | "hot" | "cold";
}[];

export type Metric = (typeof leaderboards)[number]["metric"];
export type Kind = (typeof leaderboards)[number]["kind"];

export type StationWithStat = Station & { stat: Stat };
export type LeaderboardStation = StationWithStat & {
  rank: number;
  status: RankedStation["status"] | undefined;
};
