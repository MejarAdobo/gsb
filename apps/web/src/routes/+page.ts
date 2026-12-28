import { browser } from "$app/env";
import { error } from "@sveltejs/kit";
import { leaderboards } from "#lib/leaderboards.ts";

import type { PageLoad } from "./$types";
import type { RankedStation, RankingData } from "@gsb/db/schema/ranking";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";
import type { LeaderboardStation, Metric, StationWithStat } from "#lib/leaderboards.ts";

// This rank the stations based on the metric, have Claude Sonnet 5.5 rework my function
const rankStations = (
  stations: StationWithStat[],
  metric: Metric,
  ranking: RankedStation[] | null | undefined,
): LeaderboardStation[] => {
  const statusById = new Map(ranking?.map((r) => [r.station, r.status]));
  const sorted = stations.toSorted((a, b) => b.stat[metric] - a.stat[metric]);
  let rank = 1;

  return sorted.map((station, index) => {
    if (index > 0 && station.stat[metric] !== sorted[index - 1].stat[metric])
      rank = index + 1;
    return Object.assign({}, station, { rank, status: statusById.get(station.id) });
  });
};

// The rank icons are only extra, so the page still loads without them if this fails or is slow
const getLatestRanking = async (
  fetch: typeof globalThis.fetch,
  url: string,
): Promise<RankingData | undefined> => {
  try {
    const res = await fetch(`${url}/ranking/latest`, {
      signal: AbortSignal.timeout(2000),
    });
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
    leaderboards: leaderboards.map(({ title, metric, ranking: column, kind }) => ({
      title,
      metric,
      kind,
      stations: rankStations(stations, metric, ranking?.[column]),
    })),
  };
};

// How long to reuse the data before getting it again
const MAX_AGE = 5 * 60 * 1000;

let cache: Awaited<ReturnType<typeof getRanked>> | undefined;
let cachedAt = 0;

export const load: PageLoad = async ({ fetch }) => {
  if (!browser) return getRanked(fetch);
  if (cache && Date.now() - cachedAt < MAX_AGE) return cache;

  try {
    cache = await getRanked(fetch);
    cachedAt = Date.now();
  } catch (e) {
    // Keep showing the old data if the refresh fails
    if (!cache) throw e;
  }
  return cache;
};
