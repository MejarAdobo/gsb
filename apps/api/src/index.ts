import { OpenAPIHono } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";
// import { rateLimiter } from "hono-rate-limiter";
import { cors } from "hono/cors";
import award from "./routes/award";
import dailyData from "./routes/dailyData";
import ranking from "./routes/ranking";
import stat from "./routes/stat";
import station from "./routes/station";
import weatherData from "./routes/weatherData";

const app = new OpenAPIHono();

// Cors, allowing origin to all
app.use(
  "*",
  cors({
    origin: "*",
  }),
);

// Rate limiting
// IDK why I put this even thou this will never have more a few request every hour
// if (process.env["NODE_ENV"] === "prod") {
//   app.use(
//     rateLimiter({
//       windowMs: 30 * 60 * 1000, // 30 mins
//       limit: 50,
//       keyGenerator: (c) => c.req.header("cf-connecting-ip") ?? "",
//       message: { error: "Too many requests", retryAfter: "30 minutes" },
//       statusCode: 429,
//       skipFailedRequests: true,
//     }),
//   );
// }

// Documentation
app.doc("/doc", {
  openapi: "3.0.0",
  info: {
    title: "GSB API",
    version: "1.0.0",
  },
});

// Scalar
app.get(
  "/",
  Scalar({
    url: "/doc",
    theme: "laserwave",
    layout: "modern",
    pageTitle: "GSB API",
    title: "GSB API",
    slug: "gsb-api",
    telemetry: false,
  }),
);

// Routes
const routes = [stat, station, dailyData, award, weatherData, ranking] as const;

routes.forEach((route) => {
  app.route("/", route);
});

export default {
  port: process.env["PORT"],
  host: process.env["HOST"],
  fetch: app.fetch,
};
