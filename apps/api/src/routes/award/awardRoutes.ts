import { awardSelectSchema } from "@gsb/db/schema/award";
import { createRoute, type RouteConfig } from "@hono/zod-openapi";
import { errorResponse } from "@utils/errorResponse";
import { z } from "zod";

export const list: RouteConfig = createRoute({
  method: "get",
  path: "/award",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(awardSelectSchema),
        },
      },
    },
    404: errorResponse("Award not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getOne: RouteConfig = createRoute({
  method: "get",
  path: "/award/{id}",
  request: {
    params: z.object({
      id: z.coerce.number().int(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: awardSelectSchema,
        },
      },
    },
    404: errorResponse("Award not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getAllByStation: RouteConfig = createRoute({
  method: "get",
  path: "/award/station/{id}",
  request: {
    params: z.object({
      id: z.string(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(awardSelectSchema),
        },
      },
    },
    404: errorResponse("Station award not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export type ListRoute = typeof list;
export type GetOneRoute = typeof getOne;
export type GetAllByStationRoute = typeof getAllByStation;
