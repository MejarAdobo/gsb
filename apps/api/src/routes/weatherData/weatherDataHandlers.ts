import { getWeatherData, getAllWeatherData } from "@gsb/db-services/weatherData/queries";

import type { GetOneRoute, ListRoute } from "./weatherDataRoutes";
import type { RouteHandler } from "@hono/zod-openapi";

export const list: RouteHandler<ListRoute> = async (c) => {
  const weatherData = await getAllWeatherData();
  return c.json(weatherData);
};

export const getOne: RouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const weatherData = await getWeatherData(id);

  if (!weatherData) {
    return c.json({ error: "Weather data not found" }, 404);
  }

  return c.json(weatherData);
};
