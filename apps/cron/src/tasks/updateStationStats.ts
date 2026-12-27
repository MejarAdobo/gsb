import { updateStat } from "@gsb/db-services/stat/mutations";
import { getStat } from "@gsb/db-services/stat/queries";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchAPI } from "../fetch/fetchApi";
import { parseAPI } from "../parse/parseApi";
import { logger } from "../utils/logger";

import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

// This function reset the annual stars and the annual max hot and cold streak
const resetStationStat = async (station: Station) => {
  const stat: Stat | undefined = await getStat(station.id);
  if (!stat) return;

  logger.info(`Resetting stat for station ${station.id}`);

  await updateStat(
    stat.id,
    stat.currentHotStreak,
    stat.currentColdStreak,
    stat.totalStars,
    stat.allTimeHotStreak,
    stat.allTimeColdStreak,
    0,
    0,
    0,
    stat.lastStarDate,
  );
};

const getDayOfYear = () => {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.ceil((now.getTime() - startOfYear.getTime()) / msPerDay);
};

// Have Google Gemini Neon rework this function
const updateStationStat = async (station: Station, starStatus: boolean) => {
  const stat: Stat | undefined = await getStat(station.id);
  if (!stat) return;

  const totalStars = (stat.totalStars ?? 0) + (starStatus ? 1 : 0);
  const annualStars = (stat.annualStars ?? 0) + (starStatus ? 1 : 0);
  const currentHotStreak = starStatus ? (stat.currentHotStreak ?? 0) + 1 : 0;
  const currentColdStreak = starStatus ? 0 : (stat.currentColdStreak ?? 0) + 1;

  const allTimeHotStreak = Math.max(stat.allTimeHotStreak, currentHotStreak);
  const allTimeColdStreak = Math.max(stat.allTimeColdStreak, currentColdStreak);

  // A streak that started last year only counts its days in this year
  const dayOfYear = getDayOfYear();
  const annualHotStreak = Math.min(currentHotStreak, dayOfYear);
  const annualColdStreak = Math.min(currentColdStreak, dayOfYear);
  const annualMaxHotStreak = Math.max(stat.annualMaxHotStreak, annualHotStreak);
  const annualMaxColdStreak = Math.max(stat.annualMaxColdStreak, annualColdStreak);

  // en-CA formats the local date as YYYY-MM-DD
  const today = new Date().toLocaleDateString("en-CA");
  const lastStarDate = starStatus ? today : stat.lastStarDate;

  await updateStat(
    stat.id,
    currentHotStreak,
    currentColdStreak,
    totalStars,
    allTimeHotStreak,
    allTimeColdStreak,
    annualStars,
    annualMaxHotStreak,
    annualMaxColdStreak,
    lastStarDate,
  );
  logger.info(
    `Updating stat for station ${station.id}, { currentHotStreak: ${currentHotStreak}, currentColdStreak: ${currentColdStreak}, totalStars: ${totalStars}, allTimeHotStreak: ${allTimeHotStreak}, allTimeColdStreak: ${allTimeColdStreak}, annualStars: ${annualStars}, annualMaxHotStreak: ${annualMaxHotStreak}, annualMaxColdStreak: ${annualMaxColdStreak}, lastStarDate: ${lastStarDate} }`,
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
