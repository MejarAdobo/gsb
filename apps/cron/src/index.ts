import { createStationsDailyData } from "@tasks/createDailyData";
import { grantAwards } from "@tasks/grantAwards";
import { updateStationStats, resetAllStationStats } from "@tasks/updateStationStats";
import { updateStarStatus, checkStationsOnlineStatus } from "@tasks/updateStatus";
import { getWeatherData } from "@tasks/updateWeatherData";

// This task check if a station have star every hour
Bun.cron("@hourly", async () => {
  try {
    await updateStarStatus();
  } catch (error) {
    console.error("Failed to update status", error);
  }
});

// This task get the observation data from every station every 10 minutes
Bun.cron("*/10 * * * *", async () => {
  try {
    await getWeatherData();
  } catch (error) {
    console.error("Failed to update weather data", error);
  }
});

// This task check if each station are online or not every 15 mins
Bun.cron("*/15 * * * *", async () => {
  try {
    await checkStationsOnlineStatus();
  } catch (error) {
    console.error("Failed to check stations online status", error);
  }
});

// This task create daily data for each station at 11:50PM UTC
Bun.cron("50 23 * * *", async () => {
  try {
    await createStationsDailyData();
  } catch (error) {
    console.error("Failed to create stations daily data", error);
  }
});

// This task update station stats every day at 11:55PM UTC
Bun.cron("55 23 * * *", async () => {
  try {
    await updateStationStats();
  } catch (error) {
    console.error("Failed to update station stats", error);
  }
});

// This task grant the annual award at December 31 at 11:45PM
Bun.cron("45 23 31 12 *", async () => {
  try {
    await grantAwards();
  } catch (error) {
    console.error("Failed to grant awards", error);
  }
});

// This task reset the data that only valid for one year at January 1 every year
Bun.cron("@annually", async () => {
  try {
    await resetAllStationStats();
  } catch (error) {
    console.error("Failed to reset station stats", error);
  }
});
