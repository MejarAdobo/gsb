import { rankingDataSelectSchema } from "@gsb/db/schema/ranking";
import { createRoute } from "@hono/zod-openapi";
import { errorResponse } from "@utils/errorResponse";
import { z } from "zod";

const rankedStations = z
  .array(
    z.object({
      station: z.string(),
      rank: z.number().int(),
      status: z.enum(["up", "maintain", "down"]),
    }),
  )
  .nullable();

const rankingSelectSchema = rankingDataSelectSchema.extend({
  starRanking: rankedStations,
  hotStreakRanking: rankedStations,
  coldStreakRanking: rankedStations,
  annualStarRanking: rankedStations,
  allTimeHotStreakRanking: rankedStations,
  allTimeColdStreakRanking: rankedStations,
});

export const list = createRoute({
  method: "get",
  path: "/ranking",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(rankingSelectSchema),
        },
      },
    },
    404: errorResponse("Ranking not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export const getLatest = createRoute({
  method: "get",
  path: "/ranking/latest",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: rankingSelectSchema,
        },
      },
    },
    404: errorResponse("Ranking not found"),
    500: errorResponse("Internal server error"),
  },
});

export const getOne = createRoute({
  method: "get",
  path: "/ranking/{id}",
  request: {
    params: z.object({
      id: z.coerce.number().int(),
    }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: rankingSelectSchema,
        },
      },
    },
    404: errorResponse("Ranking not found"),
    400: errorResponse("Invalid request"),
    500: errorResponse("Internal server error"),
  },
});

export type ListRoute = typeof list;
export type GetLatestRoute = typeof getLatest;
export type GetOneRoute = typeof getOne;
