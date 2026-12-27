import { weatherDataSelectSchema } from "@gsb/db/schema/weatherData";
import { createRoute, type RouteConfig } from "@hono/zod-openapi";
import { errorResponse } from "@utils/errorResponse";
import { z } from "zod";

export const list: RouteConfig = createRoute({
  method: "get",
  path: "/weather-data",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(weatherDataSelectSchema),
        },
      },
    },
    404: errorResponse("Weather data not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getOne: RouteConfig = createRoute({
  method: "get",
  path: "/weather-data/{id}",
  request: {
    params: z.object({
      id: z.string(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: weatherDataSelectSchema,
        },
      },
    },
    404: errorResponse("Weather data not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export type ListRoute = typeof list;
export type GetOneRoute = typeof getOne;
