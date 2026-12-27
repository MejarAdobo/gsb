import { statsSelectSchema } from "@gsb/db/schema/stat";
import { createRoute, type RouteConfig } from "@hono/zod-openapi";
import { errorResponse } from "@utils/errorResponse";
import { z } from "zod";

export const list: RouteConfig = createRoute({
  method: "get",
  path: "/stat",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(statsSelectSchema),
        },
      },
    },
    404: errorResponse("Stats not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getOne: RouteConfig = createRoute({
  method: "get",
  path: "/stat/{id}",
  request: {
    params: z.object({
      id: z.string(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: statsSelectSchema,
        },
      },
    },
    404: errorResponse("Stat not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export type ListRoute = typeof list;
export type GetOneRoute = typeof getOne;
