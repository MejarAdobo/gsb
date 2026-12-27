import { createStationsDailyData } from "@tasks/createDailyData";
import { createDailyRanking } from "@tasks/createRanking";
import { grantAwards } from "@tasks/grantAwards";
import { updateStationStats, resetAllStationStats } from "@tasks/updateStationStats";
import { updateStarStatus, checkStationsOnlineStatus } from "@tasks/updateStatus";
import { getWeatherData } from "@tasks/updateWeatherData";
import { logger } from "./utils/logger";

// This task check if a station have star every hour
Bun.cron("@hourly", async () => {
  try {
    await updateStarStatus();
  } catch (error) {
    logger.error("Failed to update star status", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task get the observation data from every station every 10 minutes
Bun.cron("*/10 * * * *", async () => {
  try {
    await getWeatherData();
  } catch (error) {
    logger.error("Failed to get weather data", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task check if each station are online or not every 13 mins
Bun.cron("*/13 * * * *", async () => {
  try {
    await checkStationsOnlineStatus();
  } catch (error) {
    logger.error("Failed to check stations online status", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task create daily data for each station at 11:40PM UTC
Bun.cron("40 23 * * *", async () => {
  try {
    await createStationsDailyData();
  } catch (error) {
    logger.error("Failed to create stations daily data", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task update station stats every day at 11:45PM UTC
Bun.cron("45 23 * * *", async () => {
  try {
    await updateStationStats();
  } catch (error) {
    logger.error("Failed to update station stats", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task create the ranking of the day at 11:50PM UTC, after the station stats update
Bun.cron("50 23 * * *", async () => {
  try {
    await createDailyRanking();
  } catch (error) {
    logger.error("Failed to create ranking", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task grant the annual award at December 31 at 11:55PM
Bun.cron("55 23 31 12 *", async () => {
  try {
    await grantAwards();
  } catch (error) {
    logger.error("Failed to grant awards", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// This task reset the data that only valid for one year at January 1 every year
Bun.cron("@annually", async () => {
  try {
    await resetAllStationStats();
  } catch (error) {
    logger.error("Failed to reset station stats", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});
