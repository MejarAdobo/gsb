import { defineConfig } from "drizzle-kit";

const dbURL = process.env["DB_URL"]!;

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dbCredentials: {
    url: dbURL,
  },
});
