import {
  getRanking,
  getAllRanking,
  getLatestRanking,
} from "@gsb/db-services/ranking/queries";

import type { GetLatestRoute, GetOneRoute, ListRoute } from "./rankingRoutes";
import type { RouteHandler } from "@hono/zod-openapi";

export const list: RouteHandler<ListRoute> = async (c) => {
  const rankings = await getAllRanking();
  return c.json(rankings, 200);
};

export const getLatest: RouteHandler<GetLatestRoute> = async (c) => {
  const ranking = await getLatestRanking();

  if (!ranking) {
    return c.json({ error: "Ranking not found" }, 404);
  }

  return c.json(ranking, 200);
};

export const getOne: RouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const ranking = await getRanking(id);

  if (!ranking) {
    return c.json({ error: "Ranking not found" }, 404);
  }

  return c.json(ranking, 200);
};
