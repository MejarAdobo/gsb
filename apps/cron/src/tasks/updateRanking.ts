import { getStationYesterdayDailyData } from "@gsb/db-services/dailyData/queries";
import { updateStat } from "@gsb/db-services/stat/mutations";
import { getStat } from "@gsb/db-services/stat/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchAPI } from "../fetchApi";
import { parseAPI } from "../parseApi";

import type { Station } from "@gsb/db/schema/station";

const updateStationStat = async (station: Station, starStatus: boolean) => {
  const yesterdayDailyData = await getStationYesterdayDailyData(station.id);
  const stationStat = await getStat(station.id);

  if (!stationStat) return;

  let star = stationStat.star;
  let totalStars = stationStat.totalStars;
  let hotStreak = stationStat.hotStreak;
  let coldStreak = stationStat.coldStreak;
  let maxHotStreak = stationStat.maxHotStreak;
  let maxColdStreak = stationStat.maxColdStreak;
  let lastStarDate = stationStat.lastStarDate;

  if (starStatus) {
    star += 1;
    totalStars += 1;
    hotStreak += 1;
    coldStreak = 0;
  } else {
    coldStreak += 1;
    hotStreak = 0;

    if (
      yesterdayDailyData?.starStatus === "gain" ||
      yesterdayDailyData?.starStatus === "maintain"
    ) {
      const today = new Date().toISOString().split("T")[0];
      lastStarDate = today ?? null;
    }
  }

  if (hotStreak > maxHotStreak) {
    maxHotStreak = hotStreak;
  }

  if (coldStreak > maxColdStreak) {
    maxColdStreak = coldStreak;
  }

  await updateStat(
    stationStat.id,
    star,
    hotStreak,
    coldStreak,
    totalStars,
    maxHotStreak,
    maxColdStreak,
    lastStarDate,
  );
};

export const updateRanking = async () => {
  try {
    const stations = await getAllStations();
    await Promise.all(
      stations.map((station: Station) =>
        fetchAPI(station.id).then((apiData) => {
          const { starStatus } = parseAPI(apiData.pws, apiData.observation);
          updateStationStat(station, starStatus).catch((error) => {
            console.error(`Failed to update station stat for ${station.id}:`, error);
          });
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update ranking", { cause: error });
  }
};
