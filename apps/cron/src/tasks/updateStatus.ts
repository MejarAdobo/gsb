import { updateStation } from "@gsb/db-services/station/mutations";
import { getAllStations } from "@gsb/db-services/station/queries";
import { fetchAPI } from "../fetchApi";
import { fetchHTML } from "../fetchHtml";
import { parseAPI } from "../parseApi";
import { parseHTML } from "../parseHtml";

import type { Station } from "@gsb/db/schema/station";

const checkIfOnline = async (station: Station): Promise<boolean> => {
  const html: string = await fetchHTML(station.id);
  const status: "Online" | "Offline" = parseHTML(html);
  return status === "Online";
};

export const checkStationsOnlineStatus = async () => {
  try {
    const stations: Station[] = await getAllStations();
    await Promise.allSettled(
      stations.map(async (station: Station) => {
        const isOnline: boolean = await checkIfOnline(station);
        await updateStation(station.id, station.name, station.starStatus, isOnline);
      }),
    );
  } catch (error) {
    throw new Error("Failed to check station online status", { cause: error });
  }
};

export const updateStarStatus = async () => {
  try {
    const stations: Station[] = await getAllStations();
    await Promise.allSettled(
      stations.map((station: Station) =>
        fetchAPI(station.id).then((apiData) => {
          const { starStatus } = parseAPI(apiData.pws, apiData.observation);
          updateStation(station.id, station.name, starStatus, station.isOnline).catch(
            (error) => {
              console.error(`Failed to update status for station ${station.id}:`, error);
            },
          );
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update status", { cause: error });
  }
};
