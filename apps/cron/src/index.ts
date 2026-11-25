import { createStationsDailyData } from "@tasks/createDailyData";
import { grantAwards } from "@tasks/grantAwards";
import { updateRanking } from "@tasks/updateRanking";
import { updateStatus } from "@tasks/updateStatus";
import { getWeatherData } from "@tasks/updateWeatherData";

Bun.cron("@hourly", async () => {
  try {
    await updateStatus();
  } catch (error) {
    console.error("Failed to update status", error);
  }
});

Bun.cron("50 6 * * *", async () => {
  try {
    await createStationsDailyData();
  } catch (error) {
    console.error("Failed to create stations daily data", error);
  }
});

Bun.cron("55 6 * * *", async () => {
  try {
    await updateRanking();
  } catch (error) {
    console.error("Failed to update ranking", error);
  }
});

Bun.cron("@hourly", async () => {
  try {
    await getWeatherData();
  } catch (error) {
    console.error("Failed to update weather data", error);
  }
});

Bun.cron("45 23 31 12 *", async () => {
  try {
    await grantAwards();
  } catch (error) {
    console.error("Failed to grant awards", error);
  }
});
