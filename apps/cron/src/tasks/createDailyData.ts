import { createDailyData } from "@gsb/db-services/dailyData/mutations";
import { getStationRecentDailyData } from "@gsb/db-services/dailyData/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { parseAPI } from "../parseApi";
import { fetchAPI } from "../fetchApi";

import type { Station } from "@gsb/db/schema/station";

const makeDailyData = async (station: Station, starStatus: boolean) => {
  const yesterdayData = await getStationRecentDailyData(station.id);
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
        fetchAPI(station.id).then((apiData) => {
          const { starStatus } = parseAPI(apiData.pws, apiData.observation);
          makeDailyData(station, starStatus).catch((error) => {
            console.error(`Failed to update status for station ${station.id}:`, error);
          });
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to create daily data for stations", { cause: error });
  }
};
