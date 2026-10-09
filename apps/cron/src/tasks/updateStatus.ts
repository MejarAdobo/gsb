import { updateStation } from "@gsb/db-services/station/mutations";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchHTML } from "../fetchHtml";
import { checkStationStatus } from "../parseHtml";

import type { Station } from "@gsb/db/schema/station";

export const updateStatus = async () => {
  try {
    const stations = await getAllStations();
    await Promise.allSettled(
      stations.map((station: Station) =>
        fetchHTML(station.id).then((html) =>
          updateStation(station.id, station.name, checkStationStatus(html)),
        ),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update status", { cause: error });
  }
};
