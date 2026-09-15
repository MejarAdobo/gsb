import { createStationsDailyData } from "@tasks/createDailyData";
import { updateRanking } from "@tasks/updateRanking";
import { updateStatus } from "@tasks/updateStatus";

Bun.cron("@hourly", async () => {
  await updateStatus();
});

Bun.cron("50 6 * * *", async () => {
  await createStationsDailyData();
});

Bun.cron("55 6 * * *", async () => {
  await updateRanking();
});
