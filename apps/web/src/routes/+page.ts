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

  const [statData, stationData]: [Stat[], Station[]] = await Promise.all([
    statRes.json(),
    stationRes.json(),
  ]);

  if (!statRes.ok || !stationRes.ok) {
    error(502, "Failed to fetch stat or station data");
  }

  if (!statData || !stationData) {
    error(404, "Not Found");
  }

  const statById = new Map<string, Stat>(statData.map((s) => [s.id, s]));

  // oxlint-disable-next-line no-map-spread
  const stations = stationData.map((station) => ({
    ...station,
    stat: statById.get(station.id),
  }));

  return { stations };
};
