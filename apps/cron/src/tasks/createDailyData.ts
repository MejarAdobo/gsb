import { createDailyData } from "@gsb/db-services/dailyData/mutations";
import { getStationRecentDailyData } from "@gsb/db-services/dailyData/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchHTML } from "../fetchHtml";
import { checkStar } from "../parseHtml";

import type { Station } from "@gsb/db/schema/station";

const makeDailyData = async (station: Station, html: string) => {
  const yesterdayData = await getStationRecentDailyData(station.id);
  const starStatus = checkStar(html);
  let todayStarStatus: "gain" | "loss" | "maintain" | "none" | null = null;
  let yesterdayStatus: "gain" | "loss" | "maintain" | "none" | null = null;

  if (yesterdayData) {
    yesterdayStatus = yesterdayData.starStatus;
  }

  console.log(yesterdayStatus);

  if (starStatus) {
    // For station that does not have any daily data
    if (todayStarStatus === null) {
      todayStarStatus = "gain";
    }

    if (yesterdayStatus === "gain" || yesterdayStatus === "maintain") {
      todayStarStatus = "maintain";
    }
    if (yesterdayStatus === "loss" || yesterdayStatus === "none") {
      todayStarStatus = "gain";
    }
  } else {
    if (todayStarStatus === null) {
      todayStarStatus = "none";
    }

    if (yesterdayStatus === "gain" || yesterdayStatus === "maintain") {
      todayStarStatus = "loss";
    }
    if (yesterdayStatus === "loss" || yesterdayStatus === "none") {
      todayStarStatus = "none";
    }
  }

  console.log(todayStarStatus);
  await createDailyData(station.id, todayStarStatus);
};

export const createStationsDailyData = async () => {
  try {
    const stations = await getAllStations();
    await Promise.all(
      stations.map((station: Station) =>
        fetchHTML(station.id).then((html) => makeDailyData(station, html)),
      ),
    );
  } catch (error) {
    throw new Error("Failed to create daily data for stations", { cause: error });
  }
};
