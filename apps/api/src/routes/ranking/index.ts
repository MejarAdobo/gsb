import { OpenAPIHono } from "@hono/zod-openapi";
import * as handlers from "./rankingHandlers";
import * as routes from "./rankingRoutes";

const router = new OpenAPIHono()
  .openapi(routes.list, handlers.list)
  // Keep this before getOne or "latest" will be read as an id
  .openapi(routes.getLatest, handlers.getLatest)
  .openapi(routes.getOne, handlers.getOne);

export default router;
