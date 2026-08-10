import pg from "pg";
import * as schema from "./schema";

type DrizzleModule = typeof import("drizzle-orm/node-postgres");

let drizzle: DrizzleModule["drizzle"] | null = null;

try {
  const drizzleModule = require("drizzle-orm/node-postgres") as DrizzleModule;
  drizzle = drizzleModule.drizzle ?? null;
} catch {
  drizzle = null;
}

// Make database connection optional for static builds
const connectionString = process.env.DATABASE_URL;

// Only create pool if DATABASE_URL is available
const pool = connectionString ? new pg.Pool({ connectionString }) : null;

// Export db as potentially null for environments without database
export const db = pool && drizzle ? drizzle(pool, { schema }) : null;
