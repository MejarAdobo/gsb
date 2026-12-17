import { getRanking, getAllRanking } from "@gsb/db-services/ranking/queries";

import type { GetOneRoute, ListRoute } from "./rankingRoutes";
import type { RouteHandler } from "@hono/zod-openapi";

export const list: RouteHandler<ListRoute> = async (c) => {
  const rankings = await getAllRanking();
  return c.json(rankings, 200);
};

export const getOne: RouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const ranking = await getRanking(id);

  if (!ranking) {
    return c.json({ error: "Ranking not found" }, 404);
  }

  return c.json(ranking, 200);
};
