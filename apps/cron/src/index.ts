import { createStationsDailyData } from "@tasks/createDailyData";
import { updateRanking } from "@tasks/updateRanking";
import { updateStatus } from "@tasks/updateStatus";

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
