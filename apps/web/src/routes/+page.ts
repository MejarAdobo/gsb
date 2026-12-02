import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

export const load: PageLoad = async ({ fetch }) => {
  const URL = "https://api.momoy.ca";
  const [statRes, stationRes] = await Promise.all([
    fetch(`${URL}/stat`),
    fetch(`${URL}/station`),
  ]);

  if (!statRes.ok || !stationRes.ok) {
    const failedEndpoint = !statRes.ok ? "/stat" : "/station";
    const status = !statRes.ok ? statRes.status : stationRes.status;
    error(502, `Failed to fetch ${failedEndpoint} (${status})`);
  }

  const [statData, stationData]: [Stat[], Station[]] = await Promise.all([
    statRes.json(),
    stationRes.json(),
  ]);

  if (!Array.isArray(statData) || !Array.isArray(stationData)) {
    error(502, "Invalid response format from API");
  }

  const statById = new Map<string, Stat>(statData.map((s) => [s.id, s]));

  // oxlint-disable-next-line no-map-spread
  const stations = stationData.map((station) => ({
    ...station,
    stat: statById.get(station.id),
  }));

  return { stations };
};
