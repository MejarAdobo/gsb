import { getStationYesterdayDailyData } from "@gsb/db-services/dailyData/queries";
import { updateStat } from "@gsb/db-services/stat/mutations";
import { getStat } from "@gsb/db-services/stat/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchAPI } from "../fetch/fetchApi";
import { parseAPI } from "../parse/parseApi";
import { logger } from "../utils/logger";

import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

// This function reset the max hot and cold streak
const resetStationStat = async (station: Station) => {
  const stat: Stat | undefined = await getStat(station.id);
  if (!stat) return;

  logger.info(`Resetting stat for station ${station.id}`);

  await updateStat(
    stat.id,
    stat.star,
    stat.hotStreak,
    stat.coldStreak,
    stat.totalStars,
    stat.maxHotStreak,
    stat.maxColdStreak,
    0,
    0,
    stat.lastStarDate,
  );
};

// Have Google Gemini Neon rework this function
const updateStationStat = async (station: Station, starStatus: boolean) => {
  const ACTIVE_STAR_STATUSES = new Set(["gain", "maintain"]);

  const [stat, yesterdayDailyData] = await Promise.all([
    getStat(station.id),
    starStatus ? null : getStationYesterdayDailyData(station.id),
  ]);

  if (!stat) return;

  const star = (stat.star ?? 0) + (starStatus ? 1 : 0);
  const totalStars = (stat.totalStars ?? 0) + (starStatus ? 1 : 0);
  const hotStreak = starStatus ? (stat.hotStreak ?? 0) + 1 : 0;
  const coldStreak = starStatus ? 0 : (stat.coldStreak ?? 0) + 1;

  const annualMaxHotStreak = Math.max(stat.annualMaxHotStreak ?? 0, hotStreak);
  const maxHotStreak = Math.max(stat.maxHotStreak ?? 0, annualMaxHotStreak);

  const annualMaxColdStreak = Math.max(stat.annualMaxColdStreak ?? 0, coldStreak);
  const maxColdStreak = Math.max(stat.maxColdStreak ?? 0, annualMaxColdStreak);

  const justLostStar =
    !starStatus &&
    yesterdayDailyData?.starStatus != null &&
    ACTIVE_STAR_STATUSES.has(yesterdayDailyData.starStatus);

  const lastStarDate = justLostStar
    ? new Date().toISOString().slice(0, 10)
    : (stat.lastStarDate ?? null);

  await updateStat(
    stat.id,
    star,
    hotStreak,
    coldStreak,
    totalStars,
    maxHotStreak,
    maxColdStreak,
    annualMaxHotStreak,
    annualMaxColdStreak,
    lastStarDate,
  );
  logger.info(
    `Updating stat for station ${station.id}, { star: ${star}, hotStreak: ${hotStreak}, coldStreak: ${coldStreak}, totalStars: ${totalStars}, maxHotStreak: ${maxHotStreak}, maxColdStreak: ${maxColdStreak}, annualMaxHotStreak: ${annualMaxHotStreak}, annualMaxColdStreak: ${annualMaxColdStreak}, lastStarDate: ${lastStarDate} }`,
  );
};

export const updateStationStats = async () => {
  try {
    const stations: Station[] = await getAllStations();
    await Promise.all(
      stations.map((station: Station) =>
        fetchAPI(station.id).then((apiData) => {
          const { starStatus } = parseAPI(apiData.pws, apiData.observation);
          updateStationStat(station, starStatus).catch((error) => {
            logger.error(`Failed to update station stat for ${station.id}:`, error);
          });
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update station stats", { cause: error });
  }
};

export const resetAllStationStats = async () => {
  try {
    const stations: Station[] = await getAllStations();
    await Promise.all(
      stations.map((station: Station) =>
        resetStationStat(station).catch((error) => {
          logger.error(`Failed to reset station stat for ${station.id}:`, error);
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to reset station stats", { cause: error });
  }
};
