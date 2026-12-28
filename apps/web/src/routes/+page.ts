import { browser } from "$app/env";
import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";
import type { RankedStation, RankingData } from "@gsb/db/schema/ranking";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

type StationWithStat = Station & { stat: Stat };
type Metric =
  | "totalStars"
  | "currentHotStreak"
  | "currentColdStreak"
  | "annualStars"
  | "allTimeHotStreak"
  | "allTimeColdStreak";

// This rank the stations based on the metric, have Claude Sonnet 5.5 rework my function
const rankStations = (
  stations: StationWithStat[],
  metric: Metric,
  ranking: RankedStation[] | null | undefined,
) => {
  const statusById = new Map(ranking?.map((r) => [r.station, r.status]));
  const sorted = stations.toSorted((a, b) => b.stat[metric] - a.stat[metric]);
  let rank = 1;

  return sorted.map((station, index) => {
    if (index > 0 && station.stat[metric] !== sorted[index - 1].stat[metric])
      rank = index + 1;
    return Object.assign({}, station, { rank, status: statusById.get(station.id) });
  });
};

// The rank icons are only extra, so the page still loads without them if this fails
const getLatestRanking = async (
  fetch: typeof globalThis.fetch,
  url: string,
): Promise<RankingData | undefined> => {
  try {
    const res = await fetch(`${url}/ranking/latest`);
    return res.ok ? await res.json() : undefined;
  } catch {
    return undefined;
  }
};

const getRanked = async (fetch: typeof globalThis.fetch) => {
  const URL = "https://api.momoy.ca";
  const [statRes, stationRes, ranking] = await Promise.all([
    fetch(`${URL}/stat`),
    fetch(`${URL}/station`),
    getLatestRanking(fetch, URL),
  ]);

  if (!statRes.ok || !stationRes.ok) {
    const failedEndpoint = !statRes.ok ? "/stat" : "/station";
    const status = !statRes.ok ? statRes.status : stationRes.status;
    error(502, `Failed to fetch ${failedEndpoint} (${status})`);
  }

  const [statData, stationData]: [Stat[], Station[]] = await Promise.all([
    statRes.json(),
    stationRes.json(),
  ]);

  if (!Array.isArray(statData) || !Array.isArray(stationData)) {
    error(502, "Invalid response format from API");
  }

  const statById = new Map<string, Stat>(statData.map((s) => [s.id, s]));

  // oxlint-disable-next-line no-map-spread
  const stations = stationData.flatMap((station) => {
    const stat = statById.get(station.id);
    return stat ? [{ ...station, stat }] : [];
  });

  return {
    totalStars: rankStations(stations, "totalStars", ranking?.starRanking),
    currentHotStreak: rankStations(
      stations,
      "currentHotStreak",
      ranking?.hotStreakRanking,
    ),
    currentColdStreak: rankStations(
      stations,
      "currentColdStreak",
      ranking?.coldStreakRanking,
    ),
    annualStars: rankStations(stations, "annualStars", ranking?.annualStarRanking),
    allTimeHotStreak: rankStations(
      stations,
      "allTimeHotStreak",
      ranking?.allTimeHotStreakRanking,
    ),
    allTimeColdStreak: rankStations(
      stations,
      "allTimeColdStreak",
      ranking?.allTimeColdStreakRanking,
    ),
  };
};

let cache: Awaited<ReturnType<typeof getRanked>> | undefined;

export const load: PageLoad = async ({ fetch }) => {
  if (!browser) return getRanked(fetch);
  cache ??= await getRanked(fetch);
  return cache;
};
