import { OpenAPIHono } from "@hono/zod-openapi";
import * as handlers from "./weatherDataHandlers";
import * as routes from "./weatherDataRoutes";

const router = new OpenAPIHono()
  .openapi(routes.list, handlers.list)
  .openapi(routes.getOne, handlers.getOne);

export default router;
