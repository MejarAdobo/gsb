import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./relations";

const dbURL = process.env["DB_URL"]!;

const db = drizzle(dbURL, { relations });

export { db };
