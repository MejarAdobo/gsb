import {
  getStationRecentDailyData,
  getStationYesterdayDailyData,
} from "@gsb/db-services/dailyData/queries";
import { updateStat } from "@gsb/db-services/stat/mutations";
import { getStat } from "@gsb/db-services/stat/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchHTML } from "../fetchHtml";
import { checkStar } from "../parseHtml";

import type { Station } from "@gsb/db/schema/station";

const updateStationStat = async (station: Station, html: string) => {
  const starStatus = checkStar(html);
  const recentDailyData = await getStationRecentDailyData(station.id);
  const yesterdayDailyData = await getStationYesterdayDailyData(station.id);
  const dailyDataStatus = recentDailyData?.starStatus;
  const stationStat = await getStat(station.id);

  if (starStatus) {
    stationStat.star += 1;
    stationStat.totalStars += 1;

    if (dailyDataStatus === "gain" || dailyDataStatus === "maintain") {
      stationStat.hotStreak += 1;
    }
  } else {
    if (dailyDataStatus === "loss" || dailyDataStatus === "none") {
      stationStat.coldStreak += 1;
    }

    if (
      yesterdayDailyData?.starStatus === "gain" ||
      yesterdayDailyData?.starStatus === "maintain"
    ) {
      const today = new Date().toISOString().split("T")[0];
      stationStat.lastStarDate = today;
    }
  }

  if (stationStat.hotStreak > stationStat.maxHotStreak) {
    stationStat.maxHotStreak = stationStat.hotStreak;
  }

  if (stationStat.coldStreak > stationStat.maxColdStreak) {
    stationStat.maxColdStreak = stationStat.coldStreak;
  }

  await updateStat(
    stationStat.id,
    stationStat.star,
    stationStat.hotStreak,
    stationStat.coldStreak,
    stationStat.totalStars,
    stationStat.maxHotStreak,
    stationStat.maxColdStreak,
    stationStat.lastStarDate,
  );
};

export const updateRanking = async () => {
  try {
    const stations = await getAllStations();
    await Promise.all(
      stations.map((station: Station) =>
        fetchHTML(station.id).then((html) => updateStationStat(station, html)),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update ranking", { cause: error });
  }
};
