import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

export const load: PageLoad = async ({ fetch }) => {
  const URL = "http://localhost:8080";
  const statRes = await fetch(`${URL}/stat`);
  const stationRes = await fetch(`${URL}/station`);
  const statData: Stat[] = await statRes.json();
  const stationData: Station[] = await stationRes.json();

  if (!statData || !stationData) {
    error(404, "Not Found");
  }

  const statById = new Map<string, Stat>(statData.map((s) => [s.id, s]));

  // oxlint-disable-next-line no-map-spread
  const stations = stationData.map((station) => ({
    ...station,
    stat: statById.get(station.id),
  }));

  return {
    stations,
  };
};
