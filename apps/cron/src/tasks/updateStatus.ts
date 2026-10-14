import { updateStation } from "@gsb/db-services/station/mutations";
import { getAllStations } from "@gsb/db-services/station/queries";
import { parseAPI } from "../parseApi";
import { fetchAPI } from "../fetchApi";


import type { Station } from "@gsb/db/schema/station";

export const updateStatus = async () => {
  try {
    const stations = await getAllStations();
    await Promise.allSettled(
      stations.map((station: Station) =>
        fetchAPI(station.id).then((apiData) => {
          const { starStatus } = parseAPI(apiData.pws, apiData.observation);
          updateStation(station.id, station.name, starStatus).catch((error) => {
            console.error(`Failed to update status for station ${station.id}:`, error);
          });
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update status", { cause: error });
  }
};
