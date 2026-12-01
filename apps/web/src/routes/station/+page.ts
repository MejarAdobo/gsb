import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";
import type { Award } from "@gsb/db/schema/award";
import type { Stat } from "@gsb/db/schema/stat";
import type { Station } from "@gsb/db/schema/station";

export const load: PageLoad = async ({ fetch }) => {
  const URL = "https://api.momoy.ca";
  const [statRes, stationRes, awardRes] = await Promise.all([
    fetch(`${URL}/stat`),
    fetch(`${URL}/station`),
    fetch(`${URL}/award`),
  ]);

  const [statData, stationData, awardData]: [Stat[], Station[], Award[]] =
    await Promise.all([statRes.json(), stationRes.json(), awardRes.json()]);

  if (!statRes.ok || !stationRes.ok || !awardRes.ok) {
    error(502, "Failed to fetch stat or station or award data");
  }

  if (!statData || !stationData || !awardData) {
    error(404, "Not Found");
  }

  const statById = new Map<string, Stat>(statData.map((s) => [s.id, s]));
  const awardsByStationId = Map.groupBy(awardData, (a) => a.stationId);

  // oxlint-disable-next-line no-map-spread
  const stations = stationData.map((station) => ({
    ...station,
    stat: statById.get(station.id),
    awards: awardsByStationId.get(station.id) ?? [],
  }));

  return { stations };
};
