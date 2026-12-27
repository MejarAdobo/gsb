import { dailyDataSelectSchema } from "@gsb/db/schema/dailyData";
import { createRoute, type RouteConfig } from "@hono/zod-openapi";
import { errorResponse } from "@utils/errorResponse";
import { z } from "zod";

export const list: RouteConfig = createRoute({
  method: "get",
  path: "/daily-data",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(dailyDataSelectSchema),
        },
      },
    },
    404: errorResponse("Daily data not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getOne: RouteConfig = createRoute({
  method: "get",
  path: "/daily-data/{id}",
  request: {
    params: z.object({
      id: z.coerce.number().int(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: dailyDataSelectSchema,
        },
      },
    },
    404: errorResponse("Daily data not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getAllByStation: RouteConfig = createRoute({
  method: "get",
  path: "/daily-data/station/{id}",
  request: {
    params: z.object({
      id: z.string(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(dailyDataSelectSchema),
        },
      },
    },
    404: errorResponse("Station daily data not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export type ListRoute = typeof list;
export type GetOneRoute = typeof getOne;
export type GetAllByStationRoute = typeof getAllByStation;
