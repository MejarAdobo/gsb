import {
  getDailyData,
  getStationDailyData,
  getAllDailyData,
} from "@gsb/db-services/dailyData/queries";

import type { GetAllByStationRoute, GetOneRoute, ListRoute } from "./dailyDataRoutes";
import type { RouteHandler } from "@hono/zod-openapi";

export const list: RouteHandler<ListRoute> = async (c) => {
  const dailyDatas = await getAllDailyData();
  return c.json(dailyDatas);
};

export const getOne: RouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const dailyData = await getDailyData(id);

  if (!dailyData) {
    return c.json({ error: "Daily data not found" }, 404);
  }

  return c.json(dailyData);
};

export const getAllByStation: RouteHandler<GetAllByStationRoute> = async (c) => {
  const { id: stationId } = c.req.valid("param");
  const dailyData = await getStationDailyData(stationId);

  if (!dailyData) {
    return c.json({ error: "Daily data not found" }, 404);
  }

  return c.json(dailyData, 200);
};
